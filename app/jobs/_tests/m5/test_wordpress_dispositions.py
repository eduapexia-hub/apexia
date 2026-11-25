"""Evidence-backed state checks for all seven WordPress-family host assignments."""
import csv
import hashlib
import json
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
REGISTER = ROOT / "docs/m5/M5_FAMILY_ASSIGNMENTS.csv"
DISPOSITIONS = ROOT / "docs/m5/evidence/wordpress_host_captures/M5_WORDPRESS_DISPOSITIONS.json"
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wp_profiles import VERIFIED_HTML_PROFILES

EXPECTED_STATES = {
    "M5-FA-002": "BLOCKED_ROBOTS_UNAVAILABLE",
    "M5-FA-006": "VERIFIED_HTML_PROFILE",
    "M5-FA-032": "VERIFIED_HTML_PROFILE",
    "M5-FA-037": "VERIFIED_HTML_PROFILE",
    "M5-FA-041": "P4_ROUTE_CONTENT_SCOPE_MISMATCH",
    "M5-FA-049": "DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED",
    "M5-FA-060": "VERIFIED_HTML_PROFILE",
}


class WordPressHostDispositions(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(REGISTER, newline="", encoding="utf-8") as handle:
            cls.rows = {row["assignment_id"]: row for row in csv.DictReader(handle)}
        with open(DISPOSITIONS, encoding="utf-8") as handle:
            cls.data = json.load(handle)
        cls.assignments = {item["assignment_id"]: item for item in cls.data["assignments"]}

    def test_exactly_seven_wordpress_rows_have_explicit_dispositions(self):
        wordpress_rows = {key: row for key, row in self.rows.items()
                          if row["family"] == "wordpress-rest"}
        self.assertEqual(set(wordpress_rows), set(EXPECTED_STATES))
        self.assertEqual(set(self.assignments), set(EXPECTED_STATES))
        self.assertEqual(self.data["schema_version"], "m5-wordpress-host-dispositions/1")

    def test_dispositions_match_register_and_remain_distinct_from_reconciliation(self):
        for assignment_id, state in EXPECTED_STATES.items():
            row = self.rows[assignment_id]
            item = self.assignments[assignment_id]
            self.assertEqual(row["host_normalized"], item["host"])
            self.assertEqual(row["source_disposition"], state)
            self.assertEqual(item["source_disposition"], state)
            if state == "VERIFIED_HTML_PROFILE":
                self.assertEqual(row["profile_id"], item["profile_id"])
                self.assertEqual(row["listing_url"], item["reader_route"])
                self.assertEqual(row["decision_status"], "PROFILE_VERIFIED_ASSIGNMENT_RECON_OPEN")
            else:
                self.assertIsNone(item["profile_id"])
                self.assertIsNone(item["reader_route"])
                self.assertEqual(row["profile_id"], "UNRESOLVED")
                self.assertEqual(row["listing_url"], "")
                self.assertEqual(row["decision_status"], "RECONSTRUCTED_PROFILE_OPEN")

    def test_verified_profiles_match_builtin_reader_registry(self):
        for item in self.assignments.values():
            if item["source_disposition"] != "VERIFIED_HTML_PROFILE":
                continue
            host = item["host"]
            profile = VERIFIED_HTML_PROFILES[host]
            self.assertEqual(profile["profile_state"], "VERIFIED")
            reader_profile_ids = [options.get("profile_id") for options in profile["reader_options"].values()]
            self.assertIn(item["profile_id"], reader_profile_ids)
            self.assertEqual(profile["evidence"]["listing_url"], item["reader_route"])

    def test_all_evidence_files_and_content_hashes_match(self):
        for item in self.assignments.values():
            self.assertTrue(item["evidence"], item["assignment_id"])
            for evidence in item["evidence"]:
                path = ROOT / evidence["path"]
                self.assertTrue(path.is_file(), str(path))
                digest = evidence.get("sha256")
                if digest:
                    actual = hashlib.sha256(path.read_bytes()).hexdigest()
                    self.assertEqual(actual, digest, evidence["path"])

    def test_anagraha_stays_fail_closed_after_two_robots_timeouts(self):
        item = self.assignments["M5-FA-002"]
        self.assertEqual(item["source_disposition"], "BLOCKED_ROBOTS_UNAVAILABLE")
        self.assertEqual(item["robots_state"], "FETCH_ERROR")
        self.assertEqual(item["route_state"], "SKIPPED_ROBOTS_POLICY")
        self.assertEqual(len(item["evidence"]), 2)
        for evidence in item["evidence"]:
            with open(ROOT / evidence["path"], encoding="utf-8") as handle:
                manifest = json.load(handle)
            host = next(a for a in manifest["assignments"] if a["assignment_id"] == "M5-FA-002")
            self.assertEqual(host["robots"]["state"], "FETCH_ERROR")
            self.assertIn("timed out", host["robots"]["error_detail"])
            self.assertEqual(host["routes"][0]["state"], "SKIPPED_ROBOTS_POLICY")

    def test_wbgdrb_p4_article_and_career_archive_are_not_ingested(self):
        item = self.assignments["M5-FA-041"]
        root = ROOT
        p4 = next(e for e in item["evidence"] if e["role"] == "P4 URL serves unrelated RRB NTPC article")
        career = next(e for e in item["evidence"] if e["role"] == "Career category contains third-party recruiter articles")
        about = next(e for e in item["evidence"] if e["role"] == "About page identifies Board context")
        p4_text = (root / p4["path"]).read_text(encoding="utf-8", errors="replace")
        career_text = (root / career["path"]).read_text(encoding="utf-8", errors="replace")
        about_text = (root / about["path"]).read_text(encoding="utf-8", errors="replace")
        self.assertIn("RRB NTPC Graduate Recruitment", p4_text)
        self.assertIn("Railway Recruitment Boards", p4_text)
        self.assertIn("APSSB Recruitment", career_text)
        self.assertIn("OPSC AEE Recruitment", career_text)
        self.assertIn("West Bengal Group-D Recruitment Board", about_text)

    def test_wbllroa_compendium_is_not_claimed_as_recruitment_feed(self):
        item = self.assignments["M5-FA-049"]
        by_role = {e["role"]: e for e in item["evidence"]}
        compendium = (ROOT / by_role["P4 compendium page identifies officers association and document archive"]["path"]).read_text(
            encoding="utf-8", errors="replace")
        notifications = (ROOT / by_role["Notifications page is government-order/document links"]["path"]).read_text(
            encoding="utf-8", errors="replace")
        self.assertIn("W.B.L.L.R.O.A", compendium)
        self.assertIn("Compendium on Govt Orders", compendium)
        self.assertIn("West Bengal Land", compendium)
        self.assertIn("Notifications", notifications)
        types_path = ROOT / by_role["16 public wp/v2 types; no recruitment-specific type"]["path"]
        types = json.loads(types_path.read_text(encoding="utf-8"))
        self.assertEqual(len(types), 16)
        self.assertTrue({"post", "page", "attachment"}.issubset(types))
        self.assertFalse(any("recruit" in slug.lower() or "job" in slug.lower() for slug in types))


if __name__ == "__main__":
    unittest.main(verbosity=2)
