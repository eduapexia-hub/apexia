"""Offline source-fixture parity and fail-closed tests for the WBMSC reader."""
import csv
import hashlib
import pathlib
import sys
import unittest
from html.parser import HTMLParser
from urllib.parse import urljoin

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from custom_wbmsc_reader import (  # noqa: E402
    CAPTURE_SHA256, EVIDENCE_PATH, FIXTURE_PATH, LISTING_URL, PROFILE_ID,
    read_listing,
)
from family_reader import build_cards  # noqa: E402

CAPTURE = ROOT / EVIDENCE_PATH
GROUND_TRUTH = ROOT / FIXTURE_PATH


def publication_result(result, *, authority_slug, host, origin, capture):
    """Run the shared family-reader publication gate for this captured source."""
    return build_cards(
        result,
        authority_slug=authority_slug,
        host=host,
        capture=capture,
        origin=origin,
        reader_family="custom-html",
    )


def build_stage1_cards(result, *, authority_slug, host, origin, capture):
    """Convenience assertion over the real shared publication gate."""
    return publication_result(
        result,
        authority_slug=authority_slug,
        host=host,
        origin=origin,
        capture=capture,
    )["stage1_cards"]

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
        self.assertEqual(self.result["parser_id"], "WBMSC-RECRUITMENT-TABLE-CAPTURE-CANDIDATE-2026-11-25")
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
            self.assertEqual(fields["source_serial_raw"], fixture["source_row_number"])
            self.assertEqual(fields["recruitment_number_raw"], fixture["source_recruitment_number"])
            self.assertEqual(fields["recruitment_reference_raw"], fixture["source_recruitment_number"])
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
        self.assertEqual(self.result["stop_reason"], "PAGINATION_TERMINAL_EVIDENCE_ABSENT")
        gate = publication_result(self.result, authority_slug="wbmsc-gov-in",
            host="wbmsc.gov.in", origin="reconstructed-p4",
            capture={"http_status": 200, "body_sha256": CAPTURE_SHA256})
        self.assertEqual(gate["reason_code"], "READER_STATE_NOT_COMPLETE")
        self.assertEqual(gate["stage1_cards"], [])

    def test_unrecognised_layout_is_not_empty_or_published(self):
        html = "<html><body><main>Unrelated page content</main></body></html>"
        result = read_listing(html, LISTING_URL)
        self.assertEqual(result["state"], "UNRECOGNISED")
        self.assertEqual(result["stop_reason"], "TARGET_TABLE_MISSING_OR_AMBIGUOUS")
        self.assertEqual(result["items"], [])
        self.assertFalse(result["pagination_complete"])
        self.assertEqual(build_stage1_cards(result, authority_slug="wbcsc-org-in",
            host="wbcsc.org.in", origin="reconstructed-p4",
            capture={"http_status": 200, "body_sha256": "a" * 64}), [])

    def test_wrong_origin_and_same_origin_wrong_route_are_rejected(self):
        wrong_origin = read_listing(self.html, "https://example.net/recruitment-notice.php")
        self.assertEqual(wrong_origin["state"], "PARTIAL")
        self.assertEqual(wrong_origin["stop_reason"], "LISTING_URL_MISMATCH")
        self.assertEqual(wrong_origin["items"], [])

        wrong_path = read_listing(self.html, "https://wbmsc.gov.in/another-recruitment-route.php")
        self.assertEqual(wrong_path["state"], "PARTIAL")
        self.assertEqual(wrong_path["stop_reason"], "LISTING_URL_MISMATCH")
        self.assertEqual(wrong_path["items"], [])

    def test_missing_table_cell_is_recorded_not_silently_dropped(self):
        broken = self.html.replace("<td >1965</td>", "", 1)
        result = read_listing(broken, LISTING_URL)
        self.assertEqual(len(result["items"]), 67)
        reasons = [row["reason"] for row in result["row_errors"]]
        self.assertIn("SOURCE_ROW_CELL_COUNT_MISMATCH", reasons)
        self.assertIn("CAPTURED_PROFILE_ROW_COUNT_MISMATCH", reasons)
        self.assertEqual(result["state"], "PARTIAL")

    def test_off_origin_attachment_is_rejected(self):
        broken = self.html.replace('href="./recruitment/wbmsc-recruitment-2112.pdf"',
                                   'href="https://example.net/away.pdf"', 1)
        result = read_listing(broken, LISTING_URL)
        self.assertEqual(len(result["items"]), 67)
        self.assertEqual(result["row_errors"][0]["reason"], "ATTACHMENT_NOT_SAME_ORIGIN_PDF")
        self.assertEqual(result["state"], "PARTIAL")
        self.assertEqual(build_stage1_cards(result, authority_slug="wbmsc-gov-in",
            host="wbmsc.gov.in", origin="reconstructed-p4",
            capture={"http_status": 200, "body_sha256": CAPTURE_SHA256}), [])


    def test_same_origin_non_pdf_attachment_is_rejected(self):
        marker = 'href="./recruitment/wbmsc-recruitment-2112.pdf"'
        mutated = self.html.replace(marker, 'href="./recruitment/not-a-pdf.txt"', 1)
        self.assertNotEqual(mutated, self.html)
        result = read_listing(mutated, LISTING_URL)
        self.assertEqual(result["state"], "PARTIAL")
        self.assertIn("ATTACHMENT_NOT_SAME_ORIGIN_PDF", [row["reason"] for row in result["row_errors"]])
        self.assertEqual(build_stage1_cards(result, authority_slug="wbmsc-gov-in",
            host="wbmsc.gov.in", origin="reconstructed-p4",
            capture={"http_status": 200, "body_sha256": CAPTURE_SHA256}), [])

    def test_pagination_marker_is_observed_but_never_terminal(self):
        result = read_listing(self.html + '<div class="pager">Next</div>', LISTING_URL)
        self.assertTrue(result["pagination_observed"])
        self.assertFalse(result["pagination_complete"])
        self.assertFalse(result["pagination"]["terminal_evidence"])
        self.assertEqual(result["state"], "PARTIAL")
        self.assertEqual(result["stop_reason"], "PAGINATION_TERMINAL_EVIDENCE_ABSENT")
        self.assertEqual(build_stage1_cards(result, authority_slug="wbmsc-gov-in",
            host="wbmsc.gov.in", origin="reconstructed-p4",
            capture={"http_status": 200, "body_sha256": CAPTURE_SHA256}), [])

    def test_exact_header_contract_is_required(self):
        marker = '<td scope="col">RECRUITMENT NO</td>'
        mutated = self.html.replace(marker, '<td scope="col">RECRUITMENT CODE</td>', 1)
        self.assertNotEqual(mutated, self.html)
        result = read_listing(mutated, LISTING_URL)
        self.assertEqual(result["state"], "UNRECOGNISED")
        self.assertEqual(result["stop_reason"], "TABLE_HEADER_MISMATCH")
        self.assertEqual(result["items"], [])


class _IndependentWBMSCTableExtractor(HTMLParser):
    """Test-side table extraction from raw HTML; separate from the production reader."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.table_depth = 0
        self.rows = []
        self.row = None
        self.cell = None
        self.anchor = None

    @staticmethod
    def _text(parts):
        return " ".join("".join(parts).split())

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        tag = tag.lower()
        if tag == "table":
            if self.table_depth:
                self.table_depth += 1
            elif "tender-tabl" in (attributes.get("class") or "").split():
                self.table_depth = 1
            return
        if not self.table_depth:
            return
        if tag == "tr" and self.table_depth == 1 and self.row is None:
            self.row = []
        elif tag in ("td", "th") and self.row is not None and self.cell is None:
            self.cell = {"parts": [], "anchors": []}
        elif tag == "a" and self.cell is not None:
            self.anchor = {"href": attributes.get("href"), "parts": []}

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["parts"].append(data)
        if self.anchor is not None:
            self.anchor["parts"].append(data)

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag == "a" and self.anchor is not None:
            self.anchor["text"] = self._text(self.anchor["parts"])
            if self.cell is not None:
                self.cell["anchors"].append(self.anchor)
            self.anchor = None
        elif tag in ("td", "th") and self.cell is not None:
            self.cell["text"] = self._text(self.cell["parts"])
            if self.row is not None:
                self.row.append(self.cell)
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None
        elif tag == "table" and self.table_depth:
            self.table_depth -= 1

    def source_records(self):
        records = []
        for cells in self.rows:
            texts = [cell.get("text", "") for cell in cells]
            if texts and texts[0].upper() in ("SL NO", "SL. NO", "SERIAL NO"):
                continue
            if not any(texts):
                continue
            if len(cells) != 4 or len(cells[1].get("anchors", [])) != 1:
                records.append({"invalid_row": True, "cell_count": len(cells)})
                continue
            anchor = cells[1]["anchors"][0]
            records.append({
                "serial": texts[0],
                "title": anchor.get("text", ""),
                "href_raw": anchor.get("href"),
                "recruitment_number": texts[2],
                "display_date": texts[3],
            })
        return records


class WBMSCIndependentRawSourceParityTests(unittest.TestCase):
    """All captured source-table fields are checked against a second raw-HTML extraction."""

    @classmethod
    def setUpClass(cls):
        cls.raw = CAPTURE.read_bytes()
        cls.html = cls.raw.decode("utf-8")
        cls.result = read_listing(cls.html, LISTING_URL)

    def test_all_sixty_eight_items_match_independent_raw_html_table_extraction(self):
        extractor = _IndependentWBMSCTableExtractor()
        extractor.feed(self.html)
        extractor.close()
        expected_rows = extractor.source_records()

        self.assertEqual(len(expected_rows), 68)
        self.assertTrue(all("invalid_row" not in row for row in expected_rows))
        self.assertEqual([row["serial"] for row in expected_rows],
                         [str(number) for number in range(1, 69)])
        self.assertEqual(len(self.result["items"]), 68)

        for expected, item in zip(expected_rows, self.result["items"]):
            source = item["source_fields"]["wbmsc_recruitment_table"]
            self.assertEqual(item["title"], expected["title"])
            self.assertEqual(source["serial_text_raw"], expected["serial"])
            self.assertEqual(source["recruitment_number_raw"], expected["recruitment_number"])
            self.assertEqual(source["display_date_raw"], expected["display_date"])
            self.assertEqual(source["attachment_href_raw"], expected["href_raw"])
            self.assertEqual(
                item["attachments"][0]["url"],
                urljoin(LISTING_URL, expected["href_raw"]),
            )

        # The independent extractor must not weaken the reader's incomplete-page guard.
        self.assertEqual(self.result["state"], "PARTIAL")
        self.assertFalse(self.result["pagination_complete"])
        self.assertEqual(self.result["stop_reason"], "PAGINATION_TERMINAL_EVIDENCE_ABSENT")
        self.assertEqual(
            build_stage1_cards(
                self.result,
                authority_slug="wbmsc-gov-in",
                host="wbmsc.gov.in",
                origin="reconstructed-p4",
                capture={"http_status": 200, "body_sha256": CAPTURE_SHA256},
            ),
            [],
        )



if __name__ == "__main__":
    unittest.main(verbosity=2)
