import csv
import json
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
RUN_ID = 46121631461
EMPTY_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"

class Session47BankuraLiveCaptureResultTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        path = EVIDENCE / "route-captures/session47-bankura" / f"run-{RUN_ID}/manifest.json"
        cls.manifest = json.loads(path.read_text(encoding="utf-8"))
        with (EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION47.csv").open("r", encoding="utf-8-sig", newline="") as handle:
            cls.rows = list(csv.DictReader(handle))

    def test_live_capture_stops_after_robots_204(self):
        self.assertEqual(self.manifest["requests_total"], 1)
        self.assertEqual(self.manifest["wordpress_api_probes"], "DISABLED")
        self.assertEqual(self.manifest["canonical_or_assignment_changes"], "NONE")
        assignment = self.manifest["assignments"][0]
        self.assertEqual(assignment["robots"]["http_status"], 204)
        self.assertEqual(assignment["robots"]["body_length_bytes"], 0)
        self.assertEqual(assignment["robots"]["body_sha256"], EMPTY_SHA256)
        self.assertEqual([r["state"] for r in assignment["routes"]], ["SKIPPED_ROBOTS_POLICY", "SKIPPED_ROBOTS_POLICY"])
        for route in assignment["routes"]:
            self.assertNotIn("http_status", route)
            self.assertNotIn("body_path", route)

    def test_cached_fixture_states_and_hashes_are_reproduced(self):
        one, two = self.manifest["cached_fixture_observations"]
        self.assertEqual(one["sha256"], "5049d4521caf627477fe1918387260338135b326636657a25f5ee585ff9dfb24")
        self.assertEqual(one["reader_state"], "ITEMS")
        self.assertEqual(one["reader_items"], 4)
        self.assertEqual(one["page_label"], "Page - 1                    of 42")
        self.assertTrue(one["pagination_control_present"])
        self.assertEqual(two["sha256"], "05fd98087c3740bfa8fc2ecba9a0fbf64b38866c600d012caa11b60ee2d86f35")
        self.assertEqual(two["reader_state"], "EMPTY")
        self.assertEqual(two["reader_reason"], "site states no notice matches this category")
        self.assertFalse(two["pagination_control_present"])

    def test_row_level_addendum_preserves_open_pagination_gap(self):
        self.assertEqual(len(self.rows), 1)
        row = self.rows[0]
        self.assertEqual(row["record_id"], "M5-FA-003")
        self.assertEqual(row["capture_run_id"], str(RUN_ID))
        self.assertEqual(row["robots_http_status"], "204")
        self.assertEqual(row["requests_total"], "1")
        self.assertEqual(row["page1_capture_state"], "SKIPPED_ROBOTS_POLICY")
        self.assertEqual(row["page2_capture_state"], "SKIPPED_ROBOTS_POLICY")
        self.assertEqual(row["canonical_or_assignment_change"], "NONE")
        self.assertIn("Keep pagination completeness OPEN", row["next_action"])

if __name__ == "__main__":
    unittest.main(verbosity=2)
