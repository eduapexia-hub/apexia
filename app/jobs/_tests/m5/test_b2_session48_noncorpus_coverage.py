import csv
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"

def read_csv(path):
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))

class Session48NonCorpusCoverageTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.coverage = read_csv(EVIDENCE / "B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv")
        cls.crosswalk = read_csv(EVIDENCE / "B2_NONCORPUS_54_RECONCILIATION.csv")
        cls.residuals = {r["id"]: r for r in read_csv(EVIDENCE / "B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv")}
        cls.key_map = read_csv(EVIDENCE / "B2_SESSION35_NONCORPUS_IDENTITY_KEY_RECONCILIATION.csv")[0]

    def test_all_54_canonical_rows_have_one_unique_source_review(self):
        canonical = {r["slug"] for r in self.crosswalk}
        covered = [r["canonical_slug"] for r in self.coverage]
        self.assertEqual(len(self.coverage), 54)
        self.assertEqual(len(set(covered)), 54)
        self.assertEqual(set(covered), canonical)
        self.assertEqual(len(self.crosswalk), 54)

    def test_53_exact_keys_and_one_explicit_kalyani_key_mapping(self):
        exact = [r for r in self.coverage if r["key_match"] == "EXACT"]
        mapped = [r for r in self.coverage if r["key_match"] != "EXACT"]
        self.assertEqual(len(exact), 53)
        self.assertEqual(len(mapped), 1)
        row = mapped[0]
        self.assertEqual(row["canonical_slug"], self.key_map["canonical_slug"])
        self.assertEqual(row["source_review_slug"], self.key_map["session_slug"])
        self.assertEqual(row["key_match"], "SESSION35_EXACT_NAME_CATEGORY_KEY_MAP")
        self.assertEqual(row["source_review_session"], "32")
        self.assertEqual(self.key_map["canonical_or_assignment_change"], "NONE")

    def test_session_counts_evidence_and_no_canonical_changes(self):
        expected = {"31": 14, "32": 6, "33": 6, "34": 6, "35": 6, "36": 6, "37": 10}
        actual = {}
        for row in self.coverage:
            actual[row["source_review_session"]] = actual.get(row["source_review_session"], 0) + 1
            self.assertEqual(row["canonical_or_assignment_change"], "NONE")
            self.assertTrue(row["evidence_sources"])
            self.assertTrue((ROOT / row["source_review_file"]).is_file())
        self.assertEqual(actual, expected)

    def test_residual_register_reflects_coverage_without_overclaiming_268(self):
        r3, r5 = self.residuals["R-003"], self.residuals["R-005"]
        self.assertEqual(r3["status"], "NOT_ADJUDICATED")
        self.assertIn("54 non-corpus canonical identities", r3["observed_finding"])
        self.assertIn("53 exact canonical-key matches", r3["observed_finding"])
        self.assertIn("Continue 268-wide", r3["required_next_action"])
        self.assertNotIn("10 remain", r3["observed_finding"])
        self.assertEqual(r5["status"], "SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS")
        self.assertIn("54/54", r5["observed_finding"])
        self.assertIn("do not claim all 54 have standalone hosts", r5["required_next_action"].lower())

    def test_family_route_and_runtime_residuals_reflect_sessions_41_to_47(self):
        r10, r11, r22 = self.residuals["R-010"], self.residuals["R-011"], self.residuals["R-022"]
        self.assertEqual(r10["status"], "OPEN")
        self.assertIn("Session 41", r10["observed_finding"])
        self.assertIn("Session 42", r10["observed_finding"])
        self.assertIn("recorded M5 family assignment remains NIC", r10["observed_finding"])
        self.assertIn("Ten other P4-only family rows remain", r10["observed_finding"])
        self.assertEqual(r11["status"], "OPEN")
        for session in ("Session 43", "Session 44", "Session 46", "Session 47"):
            self.assertIn(session, r11["observed_finding"])
        self.assertIn("44 route-literal differences", r11["observed_finding"])
        self.assertEqual(r22["status"], "PARTIALLY_VERIFIED")
        self.assertIn("252 M5 tests", r22["observed_finding"])
        self.assertIn("live deployed reader acceptance", r22["observed_finding"])

    def test_54_row_crosswalk_dispositions_link_to_session48_coverage(self):
        self.assertEqual(len(self.crosswalk), 54)
        for row in self.crosswalk:
            self.assertIn("B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv", row["disposition"])
            self.assertIn("NO_CANONICAL_WRITE", row["disposition"])
            self.assertNotEqual(row["disposition"], "STRUCTURAL_AUDIT_LINK; IDENTITY/URL EVIDENCE REVIEW OPEN")

if __name__ == "__main__":
    unittest.main(verbosity=2)
