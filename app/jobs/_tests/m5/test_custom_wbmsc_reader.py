"""Offline source-capture tests for the unregistered WBMSC parser candidate."""
import csv
import hashlib
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from custom_wbmsc_reader import (  # noqa: E402
    CAPTURE_SHA256,
    EVIDENCE_PATH,
    LISTING_URL,
    read_listing,
)
from family_reader import build_cards  # noqa: E402

CAPTURE = ROOT / EVIDENCE_PATH
FIXTURE = ROOT / "app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv"


# Exercise the same shared publication gate used by admitted M5 family readers.
def publication_result(result):
    return build_cards(
        result,
        authority_slug="wbmsc-gov-in",
        host="wbmsc.gov.in",
        capture={"http_status": 200, "body_sha256": CAPTURE_SHA256},
        origin="reconstructed-p4",
        reader_family="custom-html",
    )


class WBMSCSourceCaptureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw = CAPTURE.read_bytes()
        cls.html = cls.raw.decode("utf-8")
        cls.result = read_listing(cls.html, LISTING_URL)

    def test_capture_bytes_match_pinned_source_sha256(self):
        self.assertEqual(hashlib.sha256(self.raw).hexdigest(), CAPTURE_SHA256)

    def test_exact_route_and_source_table_are_recognised(self):
        self.assertEqual(self.result["listing_url"], LISTING_URL)
        self.assertEqual(self.result["schema"], "m5-wbmsc-recruitment-table/1")
        self.assertEqual(len(self.result["items"]), 68)
        self.assertEqual(self.result["state"], "PARTIAL")

    def test_all_68_rows_match_classifier_fixture_on_five_source_fields(self):
        with FIXTURE.open(encoding="utf-8", newline="") as stream:
            fixture_rows = [
                row for row in csv.DictReader(stream)
                if row["source_host"] == "wbmsc.gov.in"
            ]
        by_serial = {
            item["source_fields"]["wbmsc_recruitment_table"]["source_serial_raw"]: item
            for item in self.result["items"]
        }
        self.assertEqual(len(fixture_rows), 68)
        self.assertEqual(set(by_serial), {str(i) for i in range(1, 69)})
        for expected in fixture_rows:
            with self.subTest(case_id=expected["case_id"]):
                item = by_serial[expected["source_row_number"]]
                fields = item["source_fields"]["wbmsc_recruitment_table"]
                self.assertEqual(item["title"], expected["title"])
                self.assertEqual(fields["source_serial_raw"], expected["source_row_number"])
                self.assertEqual(fields["recruitment_reference_raw"], expected["source_recruitment_number"])
                self.assertEqual(fields["display_date_raw"], expected["source_display_date"])
                self.assertEqual(fields["attachment_href_raw"], expected["source_attachment_href"])

    def test_duplicate_pdf_target_is_retained_on_both_source_rows(self):
        first = self.result["items"][36]
        second = self.result["items"][62]
        target = "https://wbmsc.gov.in/recruitment/wbmsc-recruitment-6307.pdf"
        self.assertEqual(first["source_fields"]["wbmsc_recruitment_table"]["source_serial_raw"], "37")
        self.assertEqual(second["source_fields"]["wbmsc_recruitment_table"]["source_serial_raw"], "63")
        self.assertEqual(first["attachments"][0]["url"], target)
        self.assertEqual(second["attachments"][0]["url"], target)
        self.assertNotEqual(first["source_item_key"], second["source_item_key"])

    def test_source_date_is_metadata_not_application_or_closing_date(self):
        first = self.result["items"][0]
        last = self.result["items"][-1]
        first_fields = first["source_fields"]["wbmsc_recruitment_table"]
        last_fields = last["source_fields"]["wbmsc_recruitment_table"]
        self.assertEqual(first_fields["display_date_raw"], "Friday, March 13, 2026")
        self.assertEqual(first_fields["display_date_iso_if_unambiguous"], "2026-03-13")
        self.assertEqual(last_fields["display_date_raw"], "Wednesday, July 30, 2014")
        self.assertEqual(last_fields["display_date_iso_if_unambiguous"], "2014-07-30")
        for item in self.result["items"]:
            self.assertIsNone(item["start_raw"])
            self.assertIsNone(item["start_date"])
            self.assertIsNone(item["end_raw"])
            self.assertIsNone(item["end_date"])

    def test_missing_terminal_evidence_keeps_all_rows_partial_and_blocks_cards(self):
        self.assertFalse(self.result["pagination_observed"])
        self.assertFalse(self.result["pagination_complete"])
        self.assertFalse(self.result["pagination"]["terminal_evidence"])
        self.assertEqual(self.result["stop_reason"], "PAGINATION_TERMINAL_EVIDENCE_ABSENT")
        self.assertEqual(publication_result(self.result)["stage1_cards"], [])
        self.assertEqual(publication_result(self.result)["reason_code"], "READER_STATE_NOT_COMPLETE")

    def test_wrong_route_is_rejected_before_parsing(self):
        result = read_listing(self.html, "https://example.net/recruitment-notice.php")
        self.assertEqual(result["state"], "PARTIAL")
        self.assertEqual(result["stop_reason"], "LISTING_URL_MISMATCH")
        self.assertEqual(result["items"], [])

    def test_off_origin_attachment_is_rejected_and_never_emitted(self):
        marker = 'href="./recruitment/wbmsc-recruitment-2112.pdf"'
        mutated = self.html.replace(marker, 'href="https://example.net/away.pdf"', 1)
        result = read_listing(mutated, LISTING_URL)
        self.assertEqual(len(result["items"]), 67)
        self.assertEqual(len(result["row_errors"]), 1)
        self.assertEqual(result["row_errors"][0]["reason"], "ATTACHMENT_NOT_SAME_ORIGIN_PDF")
        self.assertEqual(publication_result(result)["stage1_cards"], [])

    def test_missing_row_cell_is_recorded_not_guessed(self):
        marker = '<td >1965</td>'
        mutated = self.html.replace(marker, '', 1)
        result = read_listing(mutated, LISTING_URL)
        self.assertEqual(result["state"], "PARTIAL")
        self.assertEqual(len(result["items"]), 67)
        self.assertIn("SOURCE_ROW_CELL_COUNT_MISMATCH", {
            error["reason"] for error in result["row_errors"]
        })
        self.assertEqual(publication_result(result)["stage1_cards"], [])

    def test_unrecognised_table_header_does_not_emit_items(self):
        marker = '<td scope="col">RECRUITMENT NO</td>'
        mutated = self.html.replace(marker, '<td scope="col">RECRUITMENT CODE</td>', 1)
        result = read_listing(mutated, LISTING_URL)
        self.assertEqual(result["state"], "UNRECOGNISED")
        self.assertEqual(result["stop_reason"], "TABLE_HEADER_MISMATCH")
        self.assertEqual(result["items"], [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
