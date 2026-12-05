"""Offline tests of the existing sequential M5 Supabase persister.

All REST calls are intercepted by an in-memory fake; no network or credentials are used.
These tests intentionally characterize partial-write behavior, not production DB behavior.
"""
import copy
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))

from family_reader import build_cards
from persistence import M5SupabasePersister, PersistenceError


class FakeRestPersister(M5SupabasePersister):
    def __init__(self, *, fail_after_first_stage2=False):
        super().__init__("https://offline.invalid", "fixture-only-not-a-secret")
        self.tables = {
            "m5_stage1_cards": [],
            "m5_stage2_enrichments": [],
        }
        self.fail_after_first_stage2 = fail_after_first_stage2
        self.stage2_posts = 0

    def _request(self, method, table, *, params=None, payload=None, prefer=None):
        rows = self.tables[table]
        if method == "POST":
            conflict_columns = (params or {}).get("on_conflict", "").split(",")
            existing = next(
                (row for row in rows
                 if conflict_columns and all(row.get(key) == payload.get(key)
                                             for key in conflict_columns)),
                None,
            )
            if existing is None:
                rows.append(copy.deepcopy(payload))
            if table == "m5_stage2_enrichments":
                self.stage2_posts += 1
                if self.fail_after_first_stage2 and self.stage2_posts == 1:
                    # Model a lost response after the server accepted the insert.
                    self.fail_after_first_stage2 = False
                    raise PersistenceError("simulated response loss after accepted Stage 2 insert")
            return None
        if method == "GET":
            filters = params or {}
            matches = list(rows)
            for key, value in filters.items():
                if key in ("select", "limit"):
                    continue
                expected = value[3:] if isinstance(value, str) and value.startswith("eq.") else value
                matches = [row for row in matches if str(row.get(key)) == expected]
            limit = int(filters.get("limit", "1"))
            return copy.deepcopy(matches[:limit])
        raise AssertionError(f"unexpected REST method: {method}")


def complete_reader_result():
    listing_url = "https://jobs.example.org/career/list"
    capture = {
        "requested_url": listing_url,
        "http_status": 200,
        "body_sha256": "a" * 64,
        "captured_at": "2026-12-06T00:00:00Z",
        "headers": {"content-type": "text/html"},
    }
    items = [
        {
            "title": "Junior Engineer",
            "description": "First notice",
            "source_url": "https://jobs.example.org/career/notice-1",
            "attachments": [],
            "source_fields": {},
        },
        {
            "title": "Assistant Engineer",
            "description": "Second notice",
            "source_url": "https://jobs.example.org/career/notice-2",
            "attachments": [],
            "source_fields": {},
        },
    ]
    return build_cards(
        {
            "state": "ITEMS",
            "listing_url": listing_url,
            "items": items,
            "pagination_complete": True,
        },
        authority_slug="authority-a",
        host="jobs.example.org",
        capture=capture,
        origin="offline-fixture",
        reader_family="table",
    )


class OfflinePersistenceTests(unittest.TestCase):
    def test_sequential_stage_writes_can_leave_partial_batch_then_retry_idempotently(self):
        persister = FakeRestPersister(fail_after_first_stage2=True)
        result = complete_reader_result()

        with self.assertRaises(PersistenceError):
            persister.persist_batch(result)

        # Existing adapter inserts all Stage 1 rows before Stage 2 rows and has no
        # durable batch visibility marker: one Stage 2 row is already stored.
        self.assertEqual(len(persister.tables["m5_stage1_cards"]), 2)
        self.assertEqual(len(persister.tables["m5_stage2_enrichments"]), 1)

        resumed = persister.persist_batch(result)
        self.assertEqual(resumed["state"], "PERSISTED")
        self.assertEqual(resumed["stage1_inserted_or_verified"], 2)
        self.assertEqual(resumed["stage2_inserted_or_verified"], 2)
        self.assertEqual(len(persister.tables["m5_stage1_cards"]), 2)
        self.assertEqual(len(persister.tables["m5_stage2_enrichments"]), 2)

    def test_partial_or_malformed_reader_batch_is_rejected_before_any_write(self):
        persister = FakeRestPersister()
        result = complete_reader_result()
        result["state"] = "PARTIAL"
        with self.assertRaises(PersistenceError):
            persister.persist_batch(result)
        self.assertEqual(persister.tables["m5_stage1_cards"], [])
        self.assertEqual(persister.tables["m5_stage2_enrichments"], [])

    def test_complete_empty_result_is_noop_without_persisted_poll_manifest(self):
        persister = FakeRestPersister()
        result = {
            "state": "EMPTY",
            "reason_code": "COMPLETE_EMPTY_LISTING",
            "stage1_cards": [],
            "stage2_records": [],
        }
        persisted = persister.persist_batch(result)
        self.assertEqual(persisted["state"], "EMPTY")
        self.assertEqual(persister.tables["m5_stage1_cards"], [])
        self.assertEqual(persister.tables["m5_stage2_enrichments"], [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
