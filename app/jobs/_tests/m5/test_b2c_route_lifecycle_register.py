import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
B2C_DIR = ROOT / "docs/project-control/evidence/B2-C-ROUTE-PAGINATION"
sys.path.insert(0, str(B2C_DIR))

from validate_b2c_route_lifecycle_register import read_rows, validate, REGISTER


class B2CRouteLifecycleRegisterTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read_rows(REGISTER)
        cls.by_id = {row["record_id"]: row for row in cls.rows}

    def test_exact_44_row_population_and_unique_ids(self):
        result = validate()
        self.assertEqual(result["result"], "PASS", result.get("failures"))
        self.assertEqual(result["rows"], 44)
        self.assertEqual(result["unique_ids"], 44)

    def test_baseline_only_and_tool_errors_are_not_source_responses(self):
        result = validate()
        self.assertEqual(result["baseline_only"], 14)
        self.assertEqual(result["robots_probe_tool_errors"], 13)
        for row in self.rows:
            if row["b2c_recheck_attempt"] == "ROBOTS_PROBE_TOOL_ERROR":
                self.assertEqual(row["latest_http_status"], "")
                self.assertIn("no HTTP status or body", row["b2c_recheck_observation"])
                self.assertEqual(row["b2c_route_request"], "NONE")

    def test_no_route_get_or_canonical_assignment_change_is_claimed(self):
        for row in self.rows:
            self.assertEqual(row["b2c_route_request"], "NONE")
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
        self.assertEqual(
            self.by_id["M5-FA-057"]["b2c_pagination_state"],
            "TERMINAL_WITHIN_CAPTURED_LISTING_ONLY",
        )
        self.assertEqual(
            self.by_id["M5-FA-055"]["b2c_pagination_state"],
            "INITIAL_HTML_ROWS_UI_UNTESTED",
        )
        self.assertEqual(
            self.by_id["M5-FA-062"]["b2c_pagination_state"],
            "NO_CONTROL_OBSERVED_ARCHIVE_COMPLETENESS_UNKNOWN",
        )

    def test_maut_murshidabad_identity_conflict_is_held(self):
        row = self.by_id["M5-FA-023"]
        self.assertEqual(row["b2c_route_class"], "IDENTITY_ROUTE_CONFLICT")
        self.assertEqual(row["b2c_recheck_attempt"], "NOT_ATTEMPTED_IDENTITY_CONFLICT")
        self.assertEqual(row["canonical_or_assignment_change_authorized"], "NO")


if __name__ == "__main__":
    unittest.main(verbosity=2)
