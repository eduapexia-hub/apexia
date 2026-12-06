"""Failure-injection and replay tests for the offline B2G-5.5 batch protocol model."""
import hashlib
import pathlib
import sys
import unittest
from concurrent.futures import ThreadPoolExecutor
from dataclasses import replace

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "_watch"))
from batch_manifest import (
    BatchError, BatchState, InMemoryBatchLedger, SimulatedCrash, build_batch_manifest,
)


def digest(label):
    return hashlib.sha256(label.encode("utf-8")).hexdigest()


def rows():
    return [
        {"identity": "item-b", "revision_hash": digest("rev-2"), "title": "B"},
        {"identity": "item-a", "revision_hash": digest("rev-1"), "title": "A"},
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
        changed = [{"identity": "item-a", "revision_hash": digest("new-revision")}]
        conflicting, changed_rows = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", changed)
        self.assertEqual(conflicting.batch_id, manifest.batch_id)
        with self.assertRaises(BatchError):
            ledger.prepare(conflicting, changed_rows)

    def test_manifest_metadata_tampering_and_boolean_counts_fail_closed(self):
        manifest, records = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()
        for tampered in (
            replace(manifest, record_count=True),
            replace(manifest, source_id=" source-a"),
            replace(manifest, records_sha256="z" * 64),
        ):
            with self.subTest(tampered=tampered), self.assertRaises(BatchError):
                ledger.prepare(tampered, records)
        for invalid_hash in ("rev-1", "A" * 64, " " + digest("rev-1"), "z" * 64):
            with self.subTest(revision_hash=invalid_hash), self.assertRaises(BatchError):
                build_batch_manifest("source-a", "poll-2", "COMPLETE_ITEMS",
                                     [{"identity": "item-a", "revision_hash": invalid_hash}])

    def test_recovery_can_resume_after_interruption_between_batches(self):
        ledger = InMemoryBatchLedger()
        first, first_rows = build_batch_manifest("source-a", "poll-a", "COMPLETE_ITEMS", rows())
        second, second_rows = build_batch_manifest("source-b", "poll-b", "COMPLETE_ITEMS", rows())
        ledger.prepare(first, first_rows)
        ledger.prepare(second, second_rows)
        later_id = max(first.batch_id, second.batch_id)
        with self.assertRaises(SimulatedCrash):
            ledger.recover(fail_before_batch_id=later_id)
        self.assertEqual(ledger.batch_state(later_id), BatchState.PREPARED)
        self.assertEqual(len(ledger.visible_records()), 2)
        self.assertEqual(ledger.recover(), (later_id,))
        self.assertEqual(len(ledger.visible_records()), 4)

    def test_visible_records_do_not_expose_mutable_ledger_state(self):
        manifest, records = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()
        ledger.prepare(manifest, records)
        ledger.commit(manifest.batch_id)
        visible = ledger.visible_records()
        visible[0]["title"] = "mutated by caller"
        self.assertNotEqual(ledger.visible_records()[0].get("title"), "mutated by caller")

    def test_concurrent_same_process_prepare_commit_replay_is_idempotent(self):
        manifest, records = build_batch_manifest("source-a", "poll-concurrent", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()

        def prepare_and_commit(_):
            ledger.prepare(manifest, records)
            return ledger.commit(manifest.batch_id)

        with ThreadPoolExecutor(max_workers=8) as pool:
            results = list(pool.map(prepare_and_commit, range(32)))
        self.assertEqual(results, [BatchState.COMMITTED] * 32)
        self.assertEqual(ledger.batch_state(manifest.batch_id), BatchState.COMMITTED)
        self.assertEqual(len(ledger.visible_records()), 2)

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

    def test_public_ledger_lookup_and_fault_injection_arguments_fail_closed(self):
        manifest, records = build_batch_manifest("source-a", "poll-1", "COMPLETE_ITEMS", rows())
        ledger = InMemoryBatchLedger()
        ledger.prepare(manifest, records)
        for malformed in (None, "", " batch-id", [], {}, True):
            with self.subTest(batch_id=malformed), self.assertRaises(BatchError):
                ledger.commit(malformed)
            with self.subTest(state_batch_id=malformed), self.assertRaises(BatchError):
                ledger.batch_state(malformed)
        with self.assertRaises(BatchError):
            ledger.recover(fail_before_batch_id=[])
        with self.assertRaises(BatchError):
            ledger.commit(manifest.batch_id, fail_before_visibility="yes")
        self.assertEqual(ledger.batch_state(manifest.batch_id), BatchState.PREPARED)
        self.assertEqual(ledger.visible_records(), ())


if __name__ == "__main__":
    unittest.main()
