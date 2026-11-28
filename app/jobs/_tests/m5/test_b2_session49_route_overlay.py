import csv
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"

def read_csv(path):
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))

class Session49RouteOverlayTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.baseline = read_csv(EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv")
        cls.capture31 = read_csv(EVIDENCE / "B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv")
        cls.overlay = read_csv(EVIDENCE / "B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.csv")
        cls.residuals = {r["id"]: r for r in read_csv(EVIDENCE / "B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv")}

    def test_overlay_covers_all_44_baseline_rows_once(self):
        baseline_ids = {r["record_id"] for r in self.baseline}
        overlay_ids = [r["record_id"] for r in self.overlay]
        self.assertEqual(len(self.baseline), 44)
        self.assertEqual(len(self.overlay), 44)
        self.assertEqual(len(set(overlay_ids)), 44)
        self.assertEqual(set(overlay_ids), baseline_ids)

    def test_capture_coverage_counts_are_reconciled(self):
        self.assertEqual(len(self.capture31), 28)
        self.assertEqual(sum(r["route_state"] == "FETCHED" for r in self.capture31), 9)
        self.assertEqual(sum(r["route_state"] == "SKIPPED_ROBOTS_POLICY" for r in self.capture31), 19)
        self.assertEqual(sum("31" in r["latest_evidence_sessions"].split(";") for r in self.overlay), 28)
        self.assertEqual(sum(r["latest_evidence_sessions"] == "30" for r in self.overlay), 14)
        self.assertEqual(sum(r["latest_evidence_sessions"] in ("46", "47") for r in self.overlay), 2)

    def test_later_row_level_updates_are_linked_to_correct_records(self):
        by_id = {r["record_id"]: r for r in self.overlay}
        self.assertEqual(by_id["M5-FA-001"]["latest_evidence_sessions"], "46")
        self.assertEqual(by_id["M5-FA-001"]["capture_run_ids"], "46120750543;46120782701;46120785554")
        self.assertEqual(by_id["M5-FA-001"]["robots_status"], "204;204;204")
        self.assertIn("CURRENT_CONTENT_UNKNOWN", by_id["M5-FA-001"]["latest_disposition"])
        self.assertEqual(by_id["M5-FA-003"]["latest_evidence_sessions"], "47")
        self.assertEqual(by_id["M5-FA-003"]["robots_status"], "204")
        self.assertIn("PAGINATION_OPEN", by_id["M5-FA-003"]["latest_disposition"])
        self.assertEqual(by_id["M5-FA-055"]["latest_evidence_sessions"], "31;39;41;42")
        self.assertIn("M5_ASSIGNMENT_NIC_UNCHANGED", by_id["M5-FA-055"]["latest_disposition"])
        self.assertIn("DataTables 2.0.0", by_id["M5-FA-055"]["latest_observation"])
        self.assertEqual(by_id["M5-FA-057"]["latest_evidence_sessions"], "31;44")
        self.assertIn("28 notice items", by_id["M5-FA-057"]["latest_observation"])
        self.assertEqual(by_id["M5-FA-062"]["latest_evidence_sessions"], "31;43")
        self.assertIn("NOT AN OPEN-VACANCY-FEED", by_id["M5-FA-062"]["latest_disposition"])

    def test_no_canonical_changes_and_no_bulk_authorization(self):
        for row in self.overlay:
            self.assertEqual(row["canonical_or_assignment_change"], "NONE")
            self.assertEqual(row["canonical_or_assignment_change_authorized"], "NO")

    def test_44_route_differences_remain_open_after_evidence_indexing(self):
        r11 = self.residuals["R-011"]
        self.assertEqual(r11["status"], "OPEN")
        self.assertIn("44 route-literal differences", r11["observed_finding"])
        self.assertIn("30/44", r11["observed_finding"])
        self.assertIn("14/44", r11["observed_finding"])
        self.assertIn("21 authority/route records", r11["required_next_action"])
        self.assertIn("Do not equate a route URL difference", r11["required_next_action"])

if __name__ == "__main__":
    unittest.main(verbosity=2)
