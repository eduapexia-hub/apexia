"""Deterministic fixtures for complete/incomplete snapshot diff semantics."""
import hashlib
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "_watch"))
from snapshot_diff import SnapshotError, SnapshotItem, compare_snapshots


def digest(label):
    return hashlib.sha256(label.encode("utf-8")).hexdigest()


def items(*pairs):
    return [SnapshotItem(identity, digest(label)) for identity, label in pairs]


class SnapshotDiffTests(unittest.TestCase):
    def test_first_complete_poll_is_baseline_not_new_notice_claim(self):
        result = compare_snapshots(None, [], "COMPLETE_ITEMS", items(("a", "h1")))
        self.assertTrue(result.baseline)
        self.assertEqual([(e.kind, e.identity) for e in result.events],
                         [("BASELINE_OBSERVED", "a")])

    def test_unchanged_changed_added_and_missing_are_distinct(self):
        result = compare_snapshots("COMPLETE_ITEMS", items(("a", "h1"), ("b", "h2"), ("d", "h5")),
                                   "COMPLETE_ITEMS", items(("a", "h1"), ("b", "h3"), ("c", "h4")))
        self.assertEqual([(e.kind, e.identity) for e in result.events], [
            ("UNCHANGED", "a"), ("CONTENT_CHANGED_CANDIDATE", "b"),
            ("FIRST_SEEN_CANDIDATE", "c"), ("MISSING_FROM_COMPLETE_SNAPSHOT", "d")
        ])

    def test_missing_candidate_only_after_complete_snapshot(self):
        result = compare_snapshots("COMPLETE_ITEMS", items(("gone", "h1")),
                                   "COMPLETE_EMPTY", [])
        self.assertEqual(result.events[0].kind, "MISSING_FROM_COMPLETE_SNAPSHOT")

    def test_incomplete_poll_never_emits_disappearance(self):
        result = compare_snapshots("COMPLETE_ITEMS", items(("gone", "h1")),
                                   "PARTIAL", items(("still", "h2")))
        self.assertFalse(result.baseline)
        self.assertEqual(result.events, ())
        self.assertIsNotNone(result.reason)

    def test_incomplete_previous_snapshot_only_establishes_new_baseline(self):
        result = compare_snapshots("FETCH_ERROR", [], "COMPLETE_ITEMS", items(("a", "h1")))
        self.assertTrue(result.baseline)
        self.assertEqual([e.kind for e in result.events], ["BASELINE_OBSERVED"])

    def test_unknown_previous_state_and_orphan_previous_items_rejected(self):
        with self.assertRaises(SnapshotError):
            compare_snapshots("MAYBE", [], "COMPLETE_ITEMS", items(("a", "h1")))
        with self.assertRaises(SnapshotError):
            compare_snapshots(None, items(("orphan", "h1")), "COMPLETE_ITEMS", items(("a", "h1")))

    def test_duplicate_or_invalid_complete_item_quarantines(self):
        for rows in (items(("a", "h1"), ("a", "h2")), items(("", "h1")), [SnapshotItem("a", "not-a-hash")], [("a", digest("h1"))]):
            with self.subTest(rows=rows), self.assertRaises(SnapshotError):
                compare_snapshots(None, [], "COMPLETE_ITEMS", rows)

    def test_state_item_mismatch_is_rejected(self):
        with self.assertRaises(SnapshotError):
            compare_snapshots(None, [], "COMPLETE_EMPTY", items(("a", "h1")))
        with self.assertRaises(SnapshotError):
            compare_snapshots(None, [], "COMPLETE_ITEMS", [])

    def test_unknown_state_is_rejected(self):
        with self.assertRaises(SnapshotError):
            compare_snapshots(None, [], "MAYBE", [])


if __name__ == "__main__":
    unittest.main()
