"""Offline vertical-slice tests across identity, diff, batch and human review.

No network, persistent database, scheduler or publication endpoint is invoked.
"""
import pathlib
import sys
import unittest

WATCH = pathlib.Path(__file__).resolve().parents[2] / "_watch"
sys.path.insert(0, str(WATCH))

from identity_contract import (PollState, capture_identity_from_record, item_identity, poll_state_from_family_reader, revision_hash, source_identity, validate_poll)
from snapshot_diff import SnapshotItem, compare_snapshots
from source_capture import build_capture_record
from contract import verify_stage1
from family_reader import build_cards
from batch_manifest import BatchState, InMemoryBatchLedger, SimulatedCrash, build_batch_manifest
from review_lifecycle import ReviewLifecycle, ReviewState


def transition(flow, target, **kwargs):
    defaults = {
        "actor": "reviewer-1",
        "reason": "offline integration fixture",
        "occurred_at": "2026-12-06T00:00:00Z",
    }
    defaults.update(kwargs)
    return flow.transition(target, **defaults)


class B2G5OfflinePipelineTests(unittest.TestCase):
    def test_complete_snapshot_to_committed_batch_then_human_publication(self):
        source = source_identity("registry:authority-a", "jobs.example.org")
        item = item_identity(source.value, detail_url="https://jobs.example.org/career/notice-1")
        listing_url = "https://jobs.example.org/career/list"
        capture_record = build_capture_record(
            listing_url, 200, {"Content-Type": "text/html"}, b"<html>listing</html>",
            captured_at="2026-12-06T00:00:00Z", final_url=listing_url,
        )
        capture_id = capture_identity_from_record(source.value, capture_record)
        source_item = {
            "title": "Junior Engineer",
            "description": "Recruitment notice",
            "start_raw": None,
            "start_date": None,
            "end_raw": "15 January 2027",
            "end_date": "2027-01-15",
            "attachments": [],
            "source_url": "https://jobs.example.org/career/notice-1",
        }
        reader_batch = build_cards(
            {
                "state": "ITEMS",
                "listing_url": listing_url,
                "items": [source_item],
                "pagination_complete": True,
            },
            authority_slug="authority-a",
            host="jobs.example.org",
            capture=capture_record,
            origin="fixture",
            reader_family="table",
        )
        self.assertEqual(reader_batch["state"], "ITEMS")
        self.assertEqual(reader_batch["reason_code"], "COMPLETE_BATCH_EMITTED")
        self.assertEqual(reader_batch["emitted_count"], 1)
        stage1 = reader_batch["stage1_cards"][0]
        stage2 = reader_batch["stage2_records"][0]
        self.assertTrue(verify_stage1(stage1))
        revision = revision_hash(stage1)
        poll_state = poll_state_from_family_reader(reader_batch)
        self.assertEqual(poll_state, PollState.COMPLETE_ITEMS)
        self.assertEqual(validate_poll(poll_state, reader_batch["emitted_count"]), PollState.COMPLETE_ITEMS)
        malformed_reader_batch = dict(reader_batch)
        malformed_reader_batch["emitted_count"] = True
        self.assertEqual(poll_state_from_family_reader(malformed_reader_batch), PollState.MALFORMED)

        diff = compare_snapshots(
            None, (), "COMPLETE_ITEMS",
            (SnapshotItem(item.value, revision),),
        )
        self.assertTrue(diff.baseline)
        self.assertEqual([event.kind for event in diff.events], ["BASELINE_OBSERVED"])

        manifest, records = build_batch_manifest(
            source.value, "poll:2026-12-06T00:00:00Z", poll_state.value,
            [{"identity": item.value, "revision_hash": revision,
              "capture_id": capture_id, "stage1_card": stage1, "stage2": stage2}],
        )
        ledger = InMemoryBatchLedger()
        self.assertEqual(ledger.prepare(manifest, records), BatchState.PREPARED)
        self.assertEqual(ledger.visible_records(), ())
        with self.assertRaises(SimulatedCrash):
            ledger.commit(manifest.batch_id, fail_before_visibility=True)
        self.assertEqual(ledger.visible_records(), ())
        self.assertEqual(ledger.batch_state(manifest.batch_id), BatchState.PREPARED)
        self.assertEqual(ledger.recover(), (manifest.batch_id,))
        self.assertEqual(ledger.prepare(manifest, records), BatchState.COMMITTED)
        self.assertEqual(ledger.commit(manifest.batch_id), BatchState.COMMITTED)
        self.assertEqual(len(ledger.visible_records(source.value)), 1)

        review = ReviewLifecycle(item.value, source.value, item.value, revision)
        self.assertEqual(review.state, ReviewState.DISCOVERED)
        transition(review, ReviewState.READY_FOR_REVIEW, actor="submitter-1")
        transition(review, ReviewState.IN_REVIEW, actor="reviewer-1")
        approval_event = transition(
            review, ReviewState.APPROVED,
            evidence_ref=f"evidence://capture/{capture_id}",
        )
        self.assertEqual(approval_event.evidence_ref, f"evidence://capture/{capture_id}")
        self.assertEqual(approval_event.revision_hash, revision)
        self.assertEqual(review.state, ReviewState.APPROVED)
        publication_event = transition(review, ReviewState.PUBLISHED, actor="publisher-1")
        self.assertEqual(publication_event.revision_hash, revision)
        self.assertEqual(review.state, ReviewState.PUBLISHED)
        self.assertEqual(review.audit_trail()[-1].to_state, "PUBLISHED")

    def test_missing_from_complete_snapshot_is_candidate_not_automatic_withdrawal(self):
        source = source_identity("registry:authority-a", "jobs.example.org")
        item = item_identity(source.value, detail_url="https://jobs.example.org/career/notice-1")
        old_hash = "a" * 64
        diff = compare_snapshots(
            "COMPLETE_ITEMS", (SnapshotItem(item.value, old_hash),),
            "COMPLETE_EMPTY", (),
        )
        self.assertEqual([event.kind for event in diff.events],
                         ["MISSING_FROM_COMPLETE_SNAPSHOT"])
        candidate = ReviewLifecycle(item.value, source.value, item.value, old_hash)
        # Diff output is only a review candidate; it does not mutate lifecycle state.
        self.assertEqual(candidate.state, ReviewState.DISCOVERED)
        self.assertFalse(any(event.to_state == "WITHDRAWN" for event in candidate.audit_trail()))

    def test_changed_revision_requires_correction_review_before_republication(self):
        source = source_identity("registry:authority-a", "jobs.example.org")
        item = item_identity(source.value, detail_url="https://jobs.example.org/career/notice-1")
        old_card = {"title": "Junior Engineer", "closing_date": "2027-01-15"}
        new_card = {"title": "Junior Engineer", "closing_date": "2027-01-20"}
        old_hash, new_hash = revision_hash(old_card), revision_hash(new_card)
        diff = compare_snapshots(
            "COMPLETE_ITEMS", (SnapshotItem(item.value, old_hash),),
            "COMPLETE_ITEMS", (SnapshotItem(item.value, new_hash),),
        )
        self.assertEqual([event.kind for event in diff.events], ["CONTENT_CHANGED_CANDIDATE"])
        flow = ReviewLifecycle(item.value, source.value, item.value, old_hash)
        transition(flow, ReviewState.READY_FOR_REVIEW, actor="submitter-1")
        transition(flow, ReviewState.IN_REVIEW, actor="reviewer-1")
        transition(flow, ReviewState.APPROVED, evidence_ref="evidence://approval/old")
        transition(flow, ReviewState.PUBLISHED, actor="publisher-1")
        transition(flow, ReviewState.CORRECTION_REVIEW, revision_hash=new_hash)
        correction_capture_record = build_capture_record(
            "https://jobs.example.org/career/list", 200,
            {"Content-Type": "text/html"}, b"<html>corrected listing</html>",
            captured_at="2026-12-06T00:05:00Z",
        )
        correction_capture = capture_identity_from_record(source.value, correction_capture_record)
        correction_event = transition(
            flow, ReviewState.CORRECTION_APPROVED,
            evidence_ref=f"evidence://capture/{correction_capture}",
        )
        self.assertEqual(correction_event.evidence_ref, f"evidence://capture/{correction_capture}")
        self.assertEqual(correction_event.revision_hash, new_hash)
        correction_publication = transition(flow, ReviewState.PUBLISHED, actor="publisher-1")
        self.assertEqual(correction_publication.revision_hash, new_hash)
        self.assertEqual(flow.original_revision_hash, new_hash)

    def test_complete_empty_family_reader_result_is_an_explicit_empty_batch(self):
        source = source_identity("registry:authority-empty", "jobs.example.org")
        listing_url = "https://jobs.example.org/career/list"
        capture_record = build_capture_record(
            listing_url, 200, {"Content-Type": "text/html"}, b"<html>no notices</html>",
            captured_at="2026-12-06T00:10:00Z",
        )
        empty_result = build_cards(
            {
                "state": "EMPTY",
                "listing_url": listing_url,
                "items": [],
                "pagination_complete": True,
            },
            authority_slug="authority-empty",
            host="jobs.example.org",
            capture=capture_record,
            origin="fixture",
            reader_family="table",
        )
        self.assertEqual(empty_result["state"], "EMPTY")
        self.assertEqual(empty_result["reason_code"], "COMPLETE_EMPTY_LISTING")
        empty_poll_state = poll_state_from_family_reader(empty_result)
        self.assertEqual(empty_poll_state, PollState.COMPLETE_EMPTY)
        self.assertEqual(validate_poll(empty_poll_state, 0), PollState.COMPLETE_EMPTY)
        malformed_empty = dict(empty_result)
        malformed_empty["emitted_count"] = True
        self.assertEqual(poll_state_from_family_reader(malformed_empty), PollState.MALFORMED)
        manifest, records = build_batch_manifest(
            source.value, "poll:empty:2026-12-06T00:10:00Z", "COMPLETE_EMPTY", [],
        )
        ledger = InMemoryBatchLedger()
        self.assertEqual(ledger.prepare(manifest, records), BatchState.PREPARED)
        self.assertEqual(ledger.commit(manifest.batch_id), BatchState.COMMITTED)
        self.assertEqual(ledger.visible_records(source.value), ())

    def test_incomplete_poll_cannot_generate_events_or_a_batch(self):
        source = source_identity("registry:authority-a", "jobs.example.org")
        item = item_identity(source.value, detail_url="https://jobs.example.org/career/notice-1")
        previous = (SnapshotItem(item.value, "a" * 64),)
        diff = compare_snapshots(
            "COMPLETE_ITEMS", previous, "FETCH_ERROR", (),
        )
        self.assertEqual(diff.events, ())
        self.assertFalse(diff.baseline)
        with self.assertRaises(ValueError):
            build_batch_manifest(source.value, "poll:failed", "FETCH_ERROR", [])
        self.assertEqual(diff.reason, "current poll is not a complete baseline")
        self.assertEqual(validate_poll(PollState.FETCH_ERROR, 0), PollState.FETCH_ERROR)
        with self.assertRaises(ValueError):
            validate_poll(PollState.FETCH_ERROR, 1)
        rejected_reader_batch = build_cards(
            {
                "state": "ITEMS",
                "listing_url": "https://jobs.example.org/career/list",
                "items": [{"title": "Incomplete pagination"}],
                "pagination_complete": False,
            },
            authority_slug="authority-a",
            host="jobs.example.org",
            capture={"body_sha256": "a" * 64},
            origin="fixture",
            reader_family="table",
        )
        self.assertEqual(rejected_reader_batch["state"], "PARTIAL")
        self.assertEqual(rejected_reader_batch["stage1_cards"], [])
        self.assertEqual(rejected_reader_batch["reason_code"], "PAGINATION_NOT_COMPLETE")
        self.assertEqual(poll_state_from_family_reader(rejected_reader_batch), PollState.PARTIAL)


if __name__ == "__main__":
    unittest.main()
