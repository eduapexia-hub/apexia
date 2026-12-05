"""Failure-injection and replay tests for the offline B2G-5.5 batch protocol model."""
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "_watch"))
from batch_manifest import (
    BatchError, BatchState, InMemoryBatchLedger, SimulatedCrash, build_batch_manifest,
)


def rows():
    return [
        {"identity": "item-b", "revision_hash": "rev-2", "title": "B"},
        {"identity": "item-a", "revision_hash": "rev-1", "title": "A"},
    ]


class BatchManifestTests(unittest.TestCase):
    def test_manifest_is_deterministic_and_records_are_sorted(self):
        first, normalized = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        second, normalized_again = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS",
                                                         list(reversed(rows())))
        self.assertEqual(first, second)
        self.assertEqual(normalized, normalized_again)
        self.assertEqual([r["identity"] for r in normalized], ["item-a", "item-b"])

    def test_incomplete_polls_and_invalid_records_never_stage(self):
        for state in ("PARTIAL", "FETCH_ERROR", "BLOCKED_ROBOTS"):
            with self.subTest(state=state), self.assertRaises(BatchError):
                build_batch_manifest("source-a", "poll-1", state, [])
        with self.assertRaises(BatchError):
            build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", [])
        with self.assertRaises(BatchError):
            build_batch_manifest("source-a", "poll-1", "COMPLETE_EMPTY", rows())
        with self.assertRaises(BatchError):
            build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", [rows()[0], rows()[0]])

    def test_prepared_batch_is_invisible_until_whole_commit(self):
        manifest, records = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()
        self.assertEqual(ledger.prepare(manifest, records), BatchState.PREPARED)
        self.assertEqual(ledger.visible_records(), ())
        self.assertEqual(ledger.batch_state(manifest.batch_id), BatchState.PREPARED)
        self.assertEqual(ledger.commit(manifest.batch_id), BatchState.COMMITTED)
        self.assertEqual(ledger.visible_records(), records)
        self.assertIsNone(ledger.batch_state("not-a-batch"))

    def test_injected_precommit_crash_exposes_no_partial_rows_and_recovers(self):
        manifest, records = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()
        ledger.prepare(manifest, records)
        with self.assertRaises(SimulatedCrash):
            ledger.commit(manifest.batch_id, fail_before_visibility=True)
        self.assertEqual(ledger.visible_records(), ())
        self.assertEqual(ledger.batch_state(manifest.batch_id), BatchState.PREPARED)
        self.assertEqual(ledger.recover(), (manifest.batch_id,))
        self.assertEqual(ledger.visible_records(), records)
        self.assertEqual(ledger.recover(), ())

    def test_replay_is_idempotent_and_conflicting_reuse_fails_closed(self):
        manifest, records = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()
        ledger.prepare(manifest, records)
        ledger.commit(manifest.batch_id)
        self.assertEqual(ledger.prepare(manifest, records), BatchState.COMMITTED)
        self.assertEqual(ledger.commit(manifest.batch_id), BatchState.COMMITTED)
        self.assertEqual(len(ledger.visible_records()), 2)
        changed = [{"identity": "item-a", "revision_hash": "new-revision"}]
        conflicting, changed_rows = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", changed)
        self.assertEqual(conflicting.batch_id, manifest.batch_id)
        with self.assertRaises(BatchError):
            ledger.prepare(conflicting, changed_rows)

    def test_empty_complete_poll_is_an_idempotent_batch_record(self):
        manifest, records = build_batch_manifest("source-a", "poll-empty", "COMPLETE_EMPTY", [])
        ledger = InMemoryBatchLedger()
        self.assertEqual(ledger.prepare(manifest, records), BatchState.PREPARED)
        ledger.commit(manifest.batch_id)
        self.assertEqual(ledger.batch_state(manifest.batch_id), BatchState.COMMITTED)
        self.assertEqual(ledger.visible_records(), ())

    def test_manifest_tampering_is_rejected(self):
        manifest, records = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()
        with self.assertRaises(BatchError):
            ledger.prepare(manifest, records[:1])


if __name__ == "__main__":
    unittest.main()
