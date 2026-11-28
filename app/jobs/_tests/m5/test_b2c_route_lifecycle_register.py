import json
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
B2C_DIR = ROOT / "docs/project-control/evidence/B2-C-ROUTE-PAGINATION"
sys.path.insert(0, str(B2C_DIR))

from validate_b2c_route_lifecycle_register import read_rows, validate, REGISTER, CAPTURE, EXPECTED_CAPTURE_IDS


class B2CRouteLifecycleRegisterTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read_rows(REGISTER)
        cls.by_id = {row["record_id"]: row for row in cls.rows}
        cls.manifest = json.loads(CAPTURE.read_text(encoding="utf-8"))

    def test_exact_44_row_population_and_unique_ids(self):
        result = validate()
        self.assertEqual(result["result"], "PASS", result.get("failures"))
        self.assertEqual(result["rows"], 44)
        self.assertEqual(result["unique_ids"], 44)

    def test_session55_capture_manifest_has_exact_13_candidates(self):
        self.assertEqual(self.manifest["candidate_count"], 13)
        self.assertEqual({a["assignment_id"] for a in self.manifest["assignments"]}, EXPECTED_CAPTURE_IDS)
        self.assertNotIn("M5-FA-023", {a["assignment_id"] for a in self.manifest["assignments"]})
        self.assertEqual(self.manifest["requests_total"], 23)
        self.assertEqual(self.manifest["wordpress_api_probes"], "DISABLED")
        self.assertEqual(self.manifest["canonical_or_assignment_changes"], "NONE")

    def test_capture_outcomes_are_10_gets_and_3_fail_closed_skips(self):
        fetched, skipped = [], []
        for assignment in self.manifest["assignments"]:
            route = assignment["routes"][0]
            (fetched if route["state"] == "FETCHED" else skipped).append(assignment["assignment_id"])
        self.assertEqual(len(fetched), 10)
        self.assertEqual(len(skipped), 3)
        self.assertEqual(set(fetched + skipped), EXPECTED_CAPTURE_IDS)

    def test_register_matches_capture_provenance_and_hashes(self):
        for assignment in self.manifest["assignments"]:
            row = self.by_id[assignment["assignment_id"]]
            route = assignment["routes"][0]
            self.assertEqual(row["latest_evidence_sessions"], "55")
            self.assertEqual(row["capture_run_ids"], "46148935082")
            self.assertEqual(row["robots_status"] != "", True)
            if route["state"] == "FETCHED":
                self.assertEqual(row["latest_route_state"], "FETCHED")
                self.assertEqual(row["latest_http_status"], "200")
                self.assertIn(route["body_sha256"], row["b2c_recheck_observation"])
                self.assertEqual(row["b2c_pagination_state"], "NOT_TESTED_SINGLE_CAPTURE")
            else:
                self.assertEqual(row["latest_route_state"], "SKIPPED_ROBOTS_POLICY")
                self.assertEqual(row["latest_http_status"], "")
                self.assertEqual(row["b2c_route_request"], "NONE_ROBOTS_BLOCKED")
                self.assertEqual(row["b2c_pagination_state"], "NOT_TESTED_ROBOTS_POLICY")

    def test_baseline_only_population_and_identity_hold_are_preserved(self):
        result = validate()
        self.assertEqual(result["baseline_only"], 14)
        self.assertEqual(result["session55_capture_candidates"], 13)
        held = self.by_id["M5-FA-023"]
        self.assertEqual(held["b2c_route_class"], "IDENTITY_ROUTE_CONFLICT")
        self.assertEqual(held["b2c_recheck_attempt"], "NOT_ATTEMPTED_IDENTITY_CONFLICT")
        self.assertEqual(held["b2c_route_request"], "NONE")
        self.assertEqual(held["canonical_or_assignment_change_authorized"], "NO")

    def test_no_canonical_or_assignment_change_is_claimed(self):
        for row in self.rows:
            self.assertEqual(row["canonical_or_assignment_change"], "NONE")
            self.assertEqual(row["canonical_or_assignment_change_authorized"], "NO")

    def test_bankura_pagination_discrepancy_remains_open(self):
        row = self.by_id["M5-FA-003"]
        self.assertEqual(row["b2c_pagination_state"], "OPEN_PAGINATION_DISCREPANCY")
        self.assertIn("42_PAGES", row["pagination_state"])
        self.assertIn("204", row["robots_status"])
        self.assertIn("SKIPPED_ROBOTS_POLICY", row["latest_route_state"])

    def test_alipurduar_robots_204_remains_fail_closed(self):
        row = self.by_id["M5-FA-001"]
        self.assertIn("204", row["robots_status"])
        self.assertIn("SKIPPED_ROBOTS_POLICY", row["latest_route_state"])

    def test_terminal_and_unverified_pagination_are_not_conflated(self):
        self.assertEqual(self.by_id["M5-FA-057"]["b2c_pagination_state"], "TERMINAL_WITHIN_CAPTURED_LISTING_ONLY")
        self.assertEqual(self.by_id["M5-FA-055"]["b2c_pagination_state"], "INITIAL_HTML_ROWS_UI_UNTESTED")
        self.assertEqual(self.by_id["M5-FA-062"]["b2c_pagination_state"], "NO_CONTROL_OBSERVED_ARCHIVE_COMPLETENESS_UNKNOWN")

    def test_maut_murshidabad_identity_conflict_is_held(self):
        row = self.by_id["M5-FA-023"]
        self.assertEqual(row["b2c_route_class"], "IDENTITY_ROUTE_CONFLICT")
        self.assertEqual(row["b2c_recheck_attempt"], "NOT_ATTEMPTED_IDENTITY_CONFLICT")
        self.assertEqual(row["canonical_or_assignment_change_authorized"], "NO")


if __name__ == "__main__":
    unittest.main(verbosity=2)
