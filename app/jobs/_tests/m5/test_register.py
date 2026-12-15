"""M5 assignment register checks (directive section 5, gate G2). Offline, stdlib only."""
import csv
import copy
import json
import hashlib
import pathlib
import sys
import tempfile
import unittest
from unittest.mock import patch
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[4]
CSV = ROOT / "docs/m5/M5_FAMILY_ASSIGNMENTS.csv"
sys.path.insert(0, str(ROOT / "docs/m5/evidence/register_source"))
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
import build_register
from wp_profiles import VERIFIED_HTML_PROFILES

EXPECTED_VERIFIED = {
    "M5-FA-006": "calcuttatramways.com",
    "M5-FA-032": "scertwb.org",
    "M5-FA-037": "warehousingwb.com",
    "M5-FA-060": "wbtidcl.com",
}


class Register(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(CSV, newline="", encoding="utf-8") as handle:
            cls.rows = list(csv.DictReader(handle))
        cls.by_id = {row["assignment_id"]: row for row in cls.rows}

    def test_exactly_62_rows(self):
        self.assertEqual(len(self.rows), 62)

    def test_unique_ids_hosts_slugs(self):
        for column in ("assignment_id", "host_normalized", "authority_slug"):
            values = [row[column] for row in self.rows]
            self.assertEqual(len(set(values)), len(values), column)

    def test_family_totals_25_7_28_2(self):
        counts = Counter(row["family"] for row in self.rows)
        self.assertEqual(counts["s3waas"], 25)
        self.assertEqual(counts["wordpress-rest"], 7)
        self.assertEqual(counts["custom"], 28)
        self.assertEqual(counts["nic"], 2)

    def test_no_shared_hosts(self):
        self.assertTrue(all(row["shared_host"] == "False" for row in self.rows))

    def test_every_p4_listing_text_is_preserved_separately(self):
        source_rows, source_hash = build_register.p4_rows()
        self.assertEqual(source_hash, build_register.P4_SHA256)
        self.assertEqual(len(source_rows), 62)
        for source, row in zip(source_rows, self.rows):
            self.assertEqual(row["p4_listing_url_raw"], source["listing"], row["assignment_id"])

    def test_truncated_p4_listing_is_not_used_as_a_route(self):
        rows = [row for row in self.rows if row["listing_url_status"].startswith("REJECTED_TRUNCATED")]
        self.assertGreaterEqual(len(rows), 1)
        for row in rows:
            self.assertEqual(row["listing_url"], "")
            self.assertGreaterEqual(len(row["p4_listing_url_raw"]), 90)

    def test_exactly_four_profile_overlays_are_verified(self):
        verified = {row["assignment_id"]: row for row in self.rows
                    if row["profile_id"] != "UNRESOLVED"}
        self.assertEqual(set(verified), set(EXPECTED_VERIFIED))
        for assignment_id, expected_host in EXPECTED_VERIFIED.items():
            row = verified[assignment_id]
            self.assertEqual(row["host_normalized"], expected_host)
            self.assertEqual(row["decision_status"], "PROFILE_VERIFIED_ASSIGNMENT_RECON_OPEN")
            self.assertEqual(row["source_disposition"], "VERIFIED_HTML_PROFILE")
        self.assertEqual(sum(row["profile_id"] == "UNRESOLVED" for row in self.rows), 58)

    def test_unverified_assignments_remain_open(self):
        for row in self.rows:
            if row["profile_id"] == "UNRESOLVED":
                self.assertEqual(row["decision_status"], "RECONSTRUCTED_PROFILE_OPEN")
        expected_states = {
            "M5-FA-002": "BLOCKED_ROBOTS_UNAVAILABLE",
            "M5-FA-041": "P4_ROUTE_CONTENT_SCOPE_MISMATCH",
            "M5-FA-049": "DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED",
        }
        for assignment_id, state in expected_states.items():
            row = self.by_id[assignment_id]
            self.assertEqual(row["profile_id"], "UNRESOLVED")
            self.assertEqual(row["source_disposition"], state)
            self.assertEqual(row["listing_url"], "")

        wbcsc = self.by_id["M5-FA-038"]
        self.assertEqual(wbcsc["profile_id"], "UNRESOLVED")
        self.assertEqual(wbcsc["source_disposition"], "SOURCE_CAPTURED_PARTIAL_PAGINATION")
        self.assertEqual(wbcsc["listing_url"], "https://wbcsc.org.in/wbcsc/NoticeBoard.aspx")
        self.assertEqual(wbcsc["decision_status"], "RECONSTRUCTED_PROFILE_OPEN")
        self.assertIn("FORM_POSTBACK_REQUIRED", wbcsc["pagination_observed"])

    def test_bidhannagar_p4_notice_route_is_rejected_as_non_recruitment(self):
        row = self.by_id["M5-FA-005"]
        self.assertEqual(row["source_disposition"], "P4_ROUTE_CONTENT_SCOPE_MISMATCH")
        self.assertEqual(row["family_p4"], "custom-asp-jsp")
        self.assertEqual(row["family"], "custom")
        self.assertEqual(row["profile_id"], "UNRESOLVED")
        self.assertEqual(row["listing_url"], "")
        self.assertEqual(row["p4_listing_url_raw"],
                         "https://bmcwbgov.in/index.php/11-hot-news/52-notice")
        self.assertEqual(row["decision_status"], "RECONSTRUCTED_PROFILE_OPEN")
        self.assertIn("NO_RECRUITMENT_LISTING", row["listing_url_status"])
        self.assertIn("PROPERTY_TAX", row["item_layout_observed"])

        capture_path = ROOT / row["evidence_path"]
        self.assertTrue(capture_path.is_file(), str(capture_path))
        self.assertEqual(hashlib.sha256(capture_path.read_bytes()).hexdigest(),
                         row["capture_sha256"])
        self.assertIn("important-links/notice", row["notes"])
        self.assertIn("not fetched", row["notes"])

        # A mismatched route can never be re-enabled as an effective reader route.
        base = json.loads((ROOT / build_register.OVERLAY).read_text(encoding="utf-8"))
        target = next(item for item in base["host_dispositions"]
                      if item["assignment_id"] == "M5-FA-005")
        target["field_updates"]["listing_url"] = (
            "https://bmcwbgov.in/index.php/11-hot-news/52-notice")
        with tempfile.TemporaryDirectory() as directory:
            overlay_path = pathlib.Path(directory) / "overlay.json"
            overlay_path.write_text(json.dumps(base), encoding="utf-8")
            with patch.object(build_register, "OVERLAY", str(overlay_path)):
                with self.assertRaises(SystemExit):
                    build_register.build()

    def test_audited_custom_host_dispositions_remain_unverified_until_reader_approval(self):
        expected = {
            "M5-FA-033": ("HISTORICAL_RECRUITMENT_ARCHIVE_ONLY", "custom-html"),
            "M5-FA-034": ("BLOCKED_CROSS_ORIGIN_ROBOTS_REDIRECT", "custom-asp-jsp"),
            "M5-FA-051": ("SOURCE_CAPTURED_REVIEW_PENDING", "custom-asp-jsp"),
        }
        for assignment_id, (state, p4_family) in expected.items():
            row = self.by_id[assignment_id]
            self.assertEqual(row["source_disposition"], state)
            self.assertEqual(row["family_p4"], p4_family)
            self.assertEqual(row["family"], "custom")
            self.assertEqual(row["profile_id"], "UNRESOLVED")
            self.assertEqual(row["decision_status"], "RECONSTRUCTED_PROFILE_OPEN")
            self.assertNotEqual(row["p4_listing_url_raw"], "")
            if assignment_id == "M5-FA-051":
                self.assertEqual(row["listing_url"], "https://wbmsc.gov.in/recruitment-notice.php")
                self.assertEqual(row["pagination_observed"], "NOT_ASSESSED")
                self.assertIn("PROFILE_NOT_ASSESSED", row["listing_url_status"])
                self.assertIn("NO_STAGE1_CARDS", row["listing_url_status"])
                self.assertEqual(row["evidence_kind"], "CAPTURED_PUBLIC_GET_HTML_PENDING_PROFILE_REVIEW")
            else:
                self.assertEqual(row["listing_url"], "")

        archive = self.by_id["M5-FA-033"]
        self.assertIn("HISTORICAL", archive["listing_url_status"])
        self.assertIn("2015", archive["notes"])
        self.assertIn("2020", archive["notes"])
        archive_path = ROOT / archive["evidence_path"]
        self.assertTrue(archive_path.is_file())
        self.assertEqual(hashlib.sha256(archive_path.read_bytes()).hexdigest(),
                         archive["capture_sha256"])

        redirect = self.by_id["M5-FA-034"]
        self.assertIn("ROBOTS_REDIRECT", redirect["evidence_kind"])
        self.assertIn("CROSS_ORIGIN_REDIRECT_BLOCKED", redirect["listing_url_status"])
        redirect_path = ROOT / redirect["evidence_path"]
        self.assertTrue(redirect_path.is_file())
        self.assertEqual(hashlib.sha256(redirect_path.read_bytes()).hexdigest(),
                         redirect["capture_sha256"])
        self.assertIn("not a recruitment listing body", redirect["notes"])

        captured = self.by_id["M5-FA-051"]
        capture_path = ROOT / captured["evidence_path"]
        self.assertTrue(capture_path.is_file())
        self.assertEqual(
            hashlib.sha256(capture_path.read_bytes()).hexdigest(),
            "1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449",
        )
        self.assertEqual(captured["capture_sha256"],
                         "1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449")
        self.assertIn("68 table rows", captured["notes"])
        self.assertIn("68 relative PDF hrefs were not fetched", captured["notes"])
        self.assertIn("no Stage 1 cards", captured["notes"])

    def test_review_pending_capture_rejects_incomplete_or_cross_host_evidence(self):
        base = json.loads((ROOT / build_register.OVERLAY).read_text(encoding="utf-8"))
        mutations = (
            ("pagination_observed", "OBSERVED_TERMINAL"),
            ("listing_url_status", "CAPTURED_GET_200;ROBOTS_HTTP_404_NO_RULES;PROFILE_NOT_ASSESSED"),
            ("listing_url", "https://example.org/recruitment-notice.php"),
        )
        for field, invalid_value in mutations:
            altered = copy.deepcopy(base)
            target = next(item for item in altered["host_dispositions"]
                          if item["assignment_id"] == "M5-FA-051")
            target["field_updates"][field] = invalid_value
            with tempfile.TemporaryDirectory() as directory:
                overlay_path = pathlib.Path(directory) / "overlay.json"
                overlay_path.write_text(json.dumps(altered), encoding="utf-8")
                with patch.object(build_register, "OVERLAY", str(overlay_path)):
                    with self.assertRaises(SystemExit):
                        build_register.build()

    def test_historical_archive_overlay_requires_hash_and_no_effective_route(self):
        base = json.loads((ROOT / build_register.OVERLAY).read_text(encoding="utf-8"))
        entry = next(item for item in base["host_dispositions"]
                     if item["assignment_id"] == "M5-FA-033")
        mutations = (
            ("capture_sha256", ""),
            ("listing_url", "https://shg.wbscl.in/home/recruitments"),
        )
        for field, invalid_value in mutations:
            altered = copy.deepcopy(base)
            target = next(item for item in altered["host_dispositions"]
                          if item["assignment_id"] == "M5-FA-033")
            target["field_updates"][field] = invalid_value
            with tempfile.TemporaryDirectory() as directory:
                overlay_path = pathlib.Path(directory) / "overlay.json"
                overlay_path.write_text(json.dumps(altered), encoding="utf-8")
                with patch.object(build_register, "OVERLAY", str(overlay_path)):
                    with self.assertRaises(SystemExit):
                        build_register.build()

    def test_blocked_custom_host_overlay_hash_semantics_are_enforced(self):
        base = json.loads((ROOT / build_register.OVERLAY).read_text(encoding="utf-8"))
        target = next(item for item in base["host_dispositions"]
                      if item["assignment_id"] == "M5-FA-034")
        target["field_updates"]["capture_sha256"] = ""
        with tempfile.TemporaryDirectory() as directory:
            overlay_path = pathlib.Path(directory) / "overlay.json"
            overlay_path.write_text(json.dumps(base), encoding="utf-8")
            with patch.object(build_register, "OVERLAY", str(overlay_path)):
                with self.assertRaises(SystemExit):
                    build_register.build()

        base = json.loads((ROOT / build_register.OVERLAY).read_text(encoding="utf-8"))
        target = next(item for item in base["host_dispositions"]
                      if item["assignment_id"] == "M5-FA-051")
        target["field_updates"]["capture_sha256"] = "a" * 64
        with tempfile.TemporaryDirectory() as directory:
            overlay_path = pathlib.Path(directory) / "overlay.json"
            overlay_path.write_text(json.dumps(base), encoding="utf-8")
            with patch.object(build_register, "OVERLAY", str(overlay_path)):
                with self.assertRaises(SystemExit):
                    build_register.build()

    def test_verified_profile_route_and_capture_match_register(self):
        for assignment_id, host in EXPECTED_VERIFIED.items():
            row = self.by_id[assignment_id]
            profile = VERIFIED_HTML_PROFILES[host]
            evidence = profile["evidence"]
            self.assertEqual(evidence["assignment_id"], assignment_id)
            self.assertEqual(evidence["listing_url"], row["listing_url"])
            self.assertEqual(evidence["capture_file"], row["evidence_path"])
            self.assertEqual(evidence["capture_sha256"], row["capture_sha256"])
            self.assertEqual(profile["profile_state"], "VERIFIED")

    def test_verified_capture_bytes_match_recorded_sha256_and_fixture_exists(self):
        for host in EXPECTED_VERIFIED.values():
            evidence = VERIFIED_HTML_PROFILES[host]["evidence"]
            capture_path = ROOT / evidence["capture_file"]
            fixture_path = ROOT / evidence["fixture"]
            self.assertTrue(capture_path.is_file(), str(capture_path))
            self.assertTrue(fixture_path.is_file(), str(fixture_path))
            digest = hashlib.sha256(capture_path.read_bytes()).hexdigest()
            self.assertEqual(digest, evidence["capture_sha256"], host)

    def test_wbswc_rejected_p4_route_is_preserved_but_not_used(self):
        row = self.by_id["M5-FA-037"]
        self.assertEqual(row["p4_listing_url_raw"], "https://warehousingwb.com/vacancy/")
        self.assertEqual(row["listing_url"], "https://warehousingwb.com/documents/job-opportunities/")
        self.assertIn("P4_ROUTE_CAPTURED_DEMO_CONTENT_REJECTED", row["listing_url_status"])
        self.assertIn("/documents/job-opportunities/", row["notes"])

    def test_register_rebuild_is_reproducible(self):
        rebuilt = build_register.build()
        expected = [{key: str(value) for key, value in row.items()} for row in rebuilt]
        self.assertEqual(self.rows, expected)


if __name__ == "__main__":
    unittest.main(verbosity=2)
