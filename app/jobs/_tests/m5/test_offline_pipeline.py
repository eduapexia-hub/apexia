"""Offline vertical-slice tests across identity, diff, batch and human review.

No network, persistent database, scheduler or publication endpoint is invoked.
"""
import pathlib
import sys
import unittest

WATCH = pathlib.Path(__file__).resolve().parents[2] / "_watch"
sys.path.insert(0, str(WATCH))

from identity_contract import item_identity, revision_hash, source_identity
from snapshot_diff import SnapshotItem, compare_snapshots
from batch_manifest import BatchState, InMemoryBatchLedger, build_batch_manifest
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
        card = {"title": "Junior Engineer", "closing_date": "2027-01-15"}
        revision = revision_hash(card)

        diff = compare_snapshots(
            None, (), "COMPLETE_ITEMS",
            (SnapshotItem(item.value, revision),),
        )
        self.assertTrue(diff.baseline)
        self.assertEqual([event.kind for event in diff.events], ["BASELINE_OBSERVED"])

        manifest, records = build_batch_manifest(
            source.value, "poll:2026-12-06T00:00:00Z", "COMPLETE_ITEMS",
            [{"identity": item.value, "revision_hash": revision, "card": card}],
        )
        ledger = InMemoryBatchLedger()
        self.assertEqual(ledger.prepare(manifest, records), BatchState.PREPARED)
        self.assertEqual(ledger.visible_records(), ())
        self.assertEqual(ledger.commit(manifest.batch_id), BatchState.COMMITTED)
        self.assertEqual(len(ledger.visible_records(source.value)), 1)

        review = ReviewLifecycle(item.value, source.value, item.value, revision)
        self.assertEqual(review.state, ReviewState.DISCOVERED)
        transition(review, ReviewState.READY_FOR_REVIEW, actor="submitter-1")
        transition(review, ReviewState.IN_REVIEW, actor="reviewer-1")
        transition(review, ReviewState.APPROVED, evidence_ref="evidence://fixture/approval")
        self.assertEqual(review.state, ReviewState.APPROVED)
        transition(review, ReviewState.PUBLISHED, actor="publisher-1")
        self.assertEqual(review.state, ReviewState.PUBLISHED)
        self.assertEqual(review.audit_trail()[-1].to_state, "PUBLISHED")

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


if __name__ == "__main__":
    unittest.main()
