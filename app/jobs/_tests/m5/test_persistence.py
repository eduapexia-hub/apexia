"""Offline tests for the server-only M5 Supabase persistence adapter."""
import copy
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
WATCH = ROOT / "app/jobs/_watch"
sys.path.insert(0, str(WATCH))
from contract import build_stage1, build_stage2, CardError
from persistence import M5SupabasePersister, PersistenceConflict, PersistenceError


def sample_result():
    item = {
        "title": "Synthetic recruitment notice",
        "description": "Synthetic test record",
        "start_raw": None, "start_date": None,
        "end_raw": None, "end_date": None,
        "attachments": [],
        "source_fields": {"fixture": True},
    }
    card = build_stage1(
        item, authority_slug="synthetic-authority", host="example.invalid",
        source_url="https://example.invalid/notice/1",
        listing_url="https://example.invalid/notices",
        capture={"fixture": True, "body_sha256": "a" * 64},
        origin="test",
    )
    return {
        "state": "ITEMS",
        "reason_code": "COMPLETE_BATCH_EMITTED",
        "stage1_cards": [card],
        "stage2_records": [build_stage2(card)],
    }


class FakePersister(M5SupabasePersister):
    def __init__(self):
        super().__init__("https://validation.supabase.co", "test-only-key")
        self.rows = {"m5_stage1_cards": [], "m5_stage2_enrichments": []}
        self.calls = []

    def _request(self, method, table, *, params=None, payload=None, prefer=None):
        self.calls.append((method, table, copy.deepcopy(params), copy.deepcopy(payload), prefer))
        if method == "POST":
            rows = self.rows[table]
            if table == "m5_stage1_cards":
                key = "card_sha256"
                identity = (payload[key],)
                existing = next((r for r in rows if (r[key],) == identity), None)
            else:
                identity = (payload["stage1_card_sha256"], payload["enrichment_version"])
                existing = next((r for r in rows if (r["stage1_card_sha256"], r["enrichment_version"]) == identity), None)
            if existing is None:
                rows.append(copy.deepcopy(payload))
            return None
        if method == "GET":
            rows = self.rows[table]
            matches = rows
            for key, value in (params or {}).items():
                if key in ("select", "limit"):
                    continue
                field = key
                expected = value[3:] if value.startswith("eq.") else value
                matches = [r for r in matches if str(r.get(field)) == expected]
            return copy.deepcopy(matches[:1])
        raise AssertionError(method)


class PersistenceAdapterTests(unittest.TestCase):
    def test_persists_and_verifies_stage1_and_stage2(self):
        db = FakePersister()
        result = db.persist_batch(sample_result())
        self.assertEqual(result["state"], "PERSISTED")
        self.assertEqual(len(db.rows["m5_stage1_cards"]), 1)
        self.assertEqual(len(db.rows["m5_stage2_enrichments"]), 1)

    def test_replay_is_idempotent(self):
        db = FakePersister()
        result = sample_result()
        db.persist_batch(result)
        db.persist_batch(result)
        self.assertEqual(len(db.rows["m5_stage1_cards"]), 1)
        self.assertEqual(len(db.rows["m5_stage2_enrichments"]), 1)

    def test_existing_same_key_different_payload_is_conflict(self):
        db = FakePersister()
        result = sample_result()
        db.persist_batch(result)
        stored = db.rows["m5_stage1_cards"][0]
        stored["card_json"]["description"] = "tampered stored payload"
        with self.assertRaises(PersistenceConflict):
            db.persist_batch(result)

    def test_altered_stage1_never_reaches_network(self):
        db = FakePersister()
        result = sample_result()
        result["stage1_cards"][0]["title"] = "changed without new checksum"
        with self.assertRaises(CardError):
            db.persist_batch(result)
        self.assertEqual(db.calls, [])

    def test_mismatched_stage2_never_reaches_network(self):
        db = FakePersister()
        result = sample_result()
        result["stage2_records"][0]["kind"] = "result"
        with self.assertRaises(CardError):
            db.persist_batch(result)
        self.assertEqual(db.calls, [])

    def test_partial_batch_never_reaches_network(self):
        db = FakePersister()
        result = sample_result()
        result["reason_code"] = "ATOMIC_BATCH_REJECTED"
        with self.assertRaises(PersistenceError):
            db.persist_batch(result)
        self.assertEqual(db.calls, [])

    def test_stage2_version_is_separately_idempotent(self):
        db = FakePersister()
        result = sample_result()
        db.persist_batch(result, enrichment_version="ruleset-1")
        db.persist_batch(result, enrichment_version="ruleset-2")
        self.assertEqual(len(db.rows["m5_stage1_cards"]), 1)
        self.assertEqual(len(db.rows["m5_stage2_enrichments"]), 2)

    def test_empty_complete_listing_writes_nothing(self):
        db = FakePersister()
        result = db.persist_batch({"state": "EMPTY", "reason_code": "COMPLETE_EMPTY_LISTING"})
        self.assertEqual(result["state"], "EMPTY")
        self.assertEqual(db.calls, [])

    def test_service_key_and_https_are_required(self):
        with self.assertRaises(PersistenceError):
            M5SupabasePersister("", "secret")
        with self.assertRaises(PersistenceError):
            M5SupabasePersister("http://example.com", "secret")


if __name__ == "__main__":
    unittest.main(verbosity=2)
