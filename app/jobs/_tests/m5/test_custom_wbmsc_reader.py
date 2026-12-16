"""Offline source-fixture parity and fail-closed tests for the WBMSC reader."""
import csv
import hashlib
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from custom_wbmsc_reader import (  # noqa: E402
    CAPTURE_SHA256, EVIDENCE_PATH, FIXTURE_PATH, LISTING_URL, PROFILE_ID,
    build_stage1_cards, read_listing,
)
CAPTURE = ROOT / EVIDENCE_PATH
GROUND_TRUTH = ROOT / FIXTURE_PATH

class WBMSCSourceFixtureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw = CAPTURE.read_bytes()
        cls.html = cls.raw.decode("utf-8")
        cls.result = read_listing(cls.html, LISTING_URL)

    def test_capture_bytes_match_pinned_sha256(self):
        self.assertEqual(hashlib.sha256(self.raw).hexdigest(), CAPTURE_SHA256)

    def test_exact_route_and_profile_identity(self):
        self.assertEqual(self.result["profile_id"], PROFILE_ID)
        self.assertEqual(self.result["listing_url"], LISTING_URL)
        self.assertEqual(self.result["pages_read"], 1)

    def test_all_68_source_rows_are_retained_in_serial_order(self):
        self.assertEqual(len(self.result["items"]), 68)
        serials = [int(item["source_fields"]["wbmsc_recruitment_table"]["serial_text_raw"])
                   for item in self.result["items"]]
        self.assertEqual(serials, list(range(1, 69)))
        self.assertEqual(self.result["row_errors"], [])

    def test_all_five_source_fields_match_the_existing_68_row_fixture(self):
        with GROUND_TRUTH.open(encoding="utf-8", newline="") as stream:
            fixture_rows = [row for row in csv.DictReader(stream) if row["source_host"] == "wbmsc.gov.in"]
        self.assertEqual(len(fixture_rows), 68)
        for item, fixture in zip(self.result["items"], fixture_rows):
            fields = item["source_fields"]["wbmsc_recruitment_table"]
            self.assertEqual(item["title"], fixture["title"])
            self.assertEqual(fields["serial_text_raw"], fixture["source_row_number"])
            self.assertEqual(fields["recruitment_number_raw"], fixture["source_recruitment_number"])
            self.assertEqual(fields["display_date_raw"], fixture["source_display_date"])
            self.assertEqual(fields["attachment_href_raw"], fixture["source_attachment_href"])
            self.assertEqual(fixture["source_capture_sha256"], CAPTURE_SHA256)
            self.assertTrue(item["source_url"])
            self.assertEqual(item["source_url"], LISTING_URL)
            self.assertEqual(item["listing_url"], LISTING_URL)
            self.assertIsNone(item["description"])
            self.assertIsNone(item["start_raw"])
            self.assertIsNone(item["start_date"])
            self.assertIsNone(item["end_raw"])
            self.assertIsNone(item["end_date"])

    def test_repeated_pdf_target_keeps_both_distinct_source_rows(self):
        rows = self.result["items"]
        first = rows[36]["source_fields"]["wbmsc_recruitment_table"]
        second = rows[62]["source_fields"]["wbmsc_recruitment_table"]
        self.assertEqual(first["serial_text_raw"], "37")
        self.assertEqual(second["serial_text_raw"], "63")
        self.assertEqual(first["attachment_href_raw"], "./recruitment/wbmsc-recruitment-6307.pdf")
        self.assertEqual(second["attachment_href_raw"], "./recruitment/wbmsc-recruitment-6307.pdf")
        self.assertNotEqual(rows[36]["title"], rows[62]["title"])

    def test_displayed_date_is_metadata_not_start_or_end_date(self):
        first = self.result["items"][0]
        fields = first["source_fields"]["wbmsc_recruitment_table"]
        self.assertEqual(fields["display_date_raw"], "Friday, March 13, 2026")
        self.assertEqual(fields["display_date_iso_if_unambiguous"], "2026-03-13")
        self.assertIsNone(first["start_raw"])
        self.assertIsNone(first["start_date"])
        self.assertIsNone(first["end_raw"])
        self.assertIsNone(first["end_date"])

    def test_capture_has_no_terminal_pagination_proof_and_emits_no_cards(self):
        self.assertEqual(self.result["state"], "PARTIAL")
        self.assertFalse(self.result["pagination_observed"])
        self.assertFalse(self.result["pagination_complete"])
        self.assertEqual(self.result["stop_reason"], "PAGINATION_NOT_PROVEN")
        self.assertEqual(build_stage1_cards(self.result, authority_slug="wbmsc-gov-in",
            host="wbmsc.gov.in", origin="reconstructed-p4",
            capture={"http_status": 200, "body_sha256": CAPTURE_SHA256}), [])

    def test_unrecognised_layout_is_not_empty_or_published(self):
        html = "<html><body><main>Unrelated page content</main></body></html>"
        result = read_listing(html, LISTING_URL)
        self.assertEqual(result["state"], "UNRECOGNISED")
        self.assertEqual(result["stop_reason"], "UNRECOGNISED_LAYOUT")
        self.assertEqual(result["items"], [])
        self.assertFalse(result["pagination_complete"])
        self.assertEqual(build_stage1_cards(result, authority_slug="wbcsc-org-in",
            host="wbcsc.org.in", origin="reconstructed-p4",
            capture={"http_status": 200, "body_sha256": "a" * 64}), [])

    def test_wrong_origin_is_rejected_before_parsing(self):
        result = read_listing(self.html, "https://example.net/recruitment-notice.php")
        self.assertEqual(result["state"], "PARTIAL")
        self.assertEqual(result["stop_reason"], "LISTING_ORIGIN_MISMATCH")
        self.assertEqual(result["items"], [])

    def test_missing_table_cell_is_recorded_not_silently_dropped(self):
        broken = self.html.replace("<td >1965</td>", "", 1)
        result = read_listing(broken, LISTING_URL)
        self.assertEqual(len(result["items"]), 67)
        reasons = [row["reason"] for row in result["row_errors"]]
        self.assertIn("EXPECTED_FOUR_TABLE_CELLS", reasons)
        self.assertIn("CAPTURED_PROFILE_ROW_COUNT_MISMATCH", reasons)
        self.assertEqual(result["state"], "PARTIAL")

    def test_off_origin_attachment_is_rejected(self):
        broken = self.html.replace('href="./recruitment/wbmsc-recruitment-2112.pdf"',
                                   'href="https://example.net/away.pdf"', 1)
        result = read_listing(broken, LISTING_URL)
        self.assertEqual(len(result["items"]), 67)
        self.assertEqual(result["row_errors"][0]["reason"], "OFF_ORIGIN_ATTACHMENT_REJECTED")
        self.assertEqual(result["state"], "PARTIAL")

if __name__ == "__main__":
    unittest.main(verbosity=2)
