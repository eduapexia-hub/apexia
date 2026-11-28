import csv
import json
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wp_capture_probe import robots_decision

RUNS = (46120750543, 46120782701, 46120785554)
EMPTY_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"

class Session46AlipurduarRobots204Tests(unittest.TestCase):
    def test_http_204_is_unknown_and_fails_closed(self):
        allowed, reason, delay = robots_decision(
            204, b"", "https://alipurduar.gov.in/robots.txt",
            "https://alipurduar.gov.in/notice_category/recruitment/"
        )
        self.assertIsNone(allowed)
        self.assertEqual(reason, "ROBOTS_UNAVAILABLE")
        self.assertIsNone(delay)

    def test_both_capture_runs_skipped_route_after_single_robots_request(self):
        for run_id in RUNS:
            path = EVIDENCE / "route-captures/session46-alipurduar" / f"run-{run_id}/manifest.json"
            manifest = json.loads(path.read_text(encoding="utf-8"))
            self.assertEqual(manifest["requests_total"], 1)
            self.assertEqual(manifest["wordpress_api_probes"], "DISABLED")
            self.assertEqual(manifest["canonical_or_assignment_changes"], "NONE")
            assignment = manifest["assignments"][0]
            self.assertEqual(assignment["robots"]["requested_url"], "https://alipurduar.gov.in/robots.txt")
            self.assertEqual(assignment["robots"]["http_status"], 204)
            self.assertEqual(assignment["robots"]["body_length_bytes"], 0)
            self.assertEqual(assignment["robots"]["body_sha256"], EMPTY_SHA256)
            route = assignment["routes"][0]
            self.assertEqual(route["state"], "SKIPPED_ROBOTS_POLICY")
            self.assertEqual(route["robots_decision"], "ROBOTS_UNAVAILABLE")
            self.assertNotIn("http_status", route)
            self.assertNotIn("body_path", route)

    def test_row_level_disposition_records_no_route_fetch_and_no_bypass(self):
        path = EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION46.csv"
        with path.open("r", encoding="utf-8-sig", newline="") as handle:
            rows = list(csv.DictReader(handle))
        self.assertEqual(len(rows), 1)
        row = rows[0]
        self.assertEqual(row["record_id"], "M5-FA-001")
        self.assertEqual(row["capture_run_ids"], "46120750543;46120782701;46120785554")
        self.assertEqual(row["robots_http_statuses"], "204;204;204")
        self.assertEqual(row["route_states"], "SKIPPED_ROBOTS_POLICY;SKIPPED_ROBOTS_POLICY;SKIPPED_ROBOTS_POLICY")
        self.assertEqual(row["route_http_statuses"], "NOT_REQUESTED;NOT_REQUESTED;NOT_REQUESTED")
        self.assertEqual(row["wordpress_api_probes"], "DISABLED")
        self.assertEqual(row["canonical_or_assignment_change"], "NONE")
        self.assertIn("Never bypass robots policy", row["next_action"])

    def test_404_is_distinct_from_204_and_only_404_is_no_rules(self):
        allowed, reason, delay = robots_decision(
            404, None, "https://example.gov.in/robots.txt",
            "https://example.gov.in/recruitment/"
        )
        self.assertTrue(allowed)
        self.assertEqual(reason, "ROBOTS_NOT_FOUND_NO_RULES")
        self.assertIsNone(delay)

if __name__ == "__main__":
    unittest.main(verbosity=2)
