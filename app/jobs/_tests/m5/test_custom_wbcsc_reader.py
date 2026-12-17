"""Source-grounded tests for the WBCSC ASP.NET ListView reader."""
import hashlib
import pathlib
import sys
import unittest
from html.parser import HTMLParser
from urllib.parse import urljoin

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from custom_wbcsc_reader import (
    CAPTURE_SHA256, EVIDENCE_PATH, LISTING_URL, PROFILE_ID,
    build_stage1_cards, read_listing,
)

FIXTURE = ROOT / EVIDENCE_PATH


class WBCSCSourceFixtureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw = FIXTURE.read_bytes()
        cls.html = cls.raw.decode("utf-8")

    def test_capture_fixture_bytes_match_manifest_sha256(self):
        self.assertEqual(hashlib.sha256(self.raw).hexdigest(), CAPTURE_SHA256)

    def test_profile_is_bound_to_exact_source_route_and_capture(self):
        result = read_listing(self.html, LISTING_URL)
        self.assertEqual(result["profile_id"], PROFILE_ID)
        self.assertEqual(result["listing_url"], LISTING_URL)
        self.assertEqual(result["pages_read"], 1)

    def test_first_page_parses_all_fifteen_visible_listview_items(self):
        result = read_listing(self.html, LISTING_URL)
        self.assertEqual(len(result["items"]), 15)
        for item in result["items"]:
            self.assertTrue(item["source_url"])
            self.assertEqual(item["source_url"], LISTING_URL)
            self.assertEqual(item["listing_url"], LISTING_URL)
            self.assertIsNone(item["description"])
            self.assertIsNone(item["start_raw"])
            self.assertIsNone(item["start_date"])
            self.assertIsNone(item["end_raw"])
            self.assertIsNone(item["end_date"])
            self.assertTrue(item["source_fields"]["wbcsc_listview"]["display_date_raw"])
        first = result["items"][0]
        self.assertEqual(first["title"],
            "NOTICE : REQUISITION FOR THE POST OF ASSISTANT PROFESSOR IN GOVT.-AIDED GENERAL DEGREE & TEACHERS' TRAINING COLLEGES")
        self.assertEqual(first["source_fields"]["wbcsc_listview"]["serial_text_raw"], "1")
        self.assertEqual(first["source_fields"]["wbcsc_listview"]["display_date_raw"], "14/07/2026")
        self.assertEqual(first["source_fields"]["wbcsc_listview"]["display_date_iso_if_unambiguous"], "2026-07-14")
        self.assertIsNone(first["start_raw"])
        self.assertIsNone(first["end_raw"])
        self.assertEqual(first["attachments"][0]["url"],
            "https://wbcsc.org.in/wbcsc/PDFDOC/ASSISTANT%20PROFESSOR%20NOTICE%20FOR%20REQUISITION%20GDCTTC14072026.pdf")
        self.assertEqual(result["items"][-1]["source_fields"]["wbcsc_listview"]["serial_text_raw"], "15")
        self.assertEqual(result["items"][-1]["source_fields"]["wbcsc_listview"]["display_date_raw"], "18/04/2023")

    def test_server_side_pager_is_detected_and_listing_remains_partial(self):
        result = read_listing(self.html, LISTING_URL)
        self.assertEqual(result["state"], "PARTIAL")
        self.assertTrue(result["pagination_observed"])
        self.assertFalse(result["pagination_complete"])
        self.assertEqual(result["pagination"]["method"], "asp-net-datapager-form-postback")
        self.assertTrue(result["pagination"]["next_available"])
        self.assertTrue(result["pagination"]["last_available"])
        self.assertEqual(result["pagination"]["page_button_values"], ["2", "3", "4"])
        self.assertEqual(result["stop_reason"], "ASP_NET_FORM_POSTBACK_REQUIRED")

    def test_incomplete_pagination_emits_zero_stage1_cards(self):
        result = read_listing(self.html, LISTING_URL)
        cards = build_stage1_cards(result, authority_slug="wbcsc-org-in",
                                   host="wbcsc.org.in", origin="reconstructed-p4",
                                   capture={"http_status": 200, "body_sha256": CAPTURE_SHA256})
        self.assertEqual(cards, [])

    def test_off_origin_attachment_is_rejected_not_followed(self):
        marker = 'href="PDFDOC/ASSISTANT%20PROFESSOR%20NOTICE%20FOR%20REQUISITION%20GDCTTC14072026.pdf"'
        mutated = self.html.replace(marker, 'href="https://example.net/away.pdf"', 1)
        result = read_listing(mutated, LISTING_URL)
        self.assertEqual(len(result["items"]), 14)
        self.assertEqual(len(result["row_errors"]), 1)
        self.assertEqual(result["row_errors"][0]["reason"], "OFF_ORIGIN_ATTACHMENT_REJECTED")
        self.assertEqual(build_stage1_cards(result, authority_slug="x", host="wbcsc.org.in",
                                            origin="reconstructed-p4", capture={}), [])

    def test_missing_listview_field_is_a_partial_row_not_guessed(self):
        marker = '<span id="ContentPlaceHolder1_ListViewProductsN_LabelName_0">14/07/2026</span>'
        mutated = self.html.replace(marker, '<span id="ContentPlaceHolder1_ListViewProductsN_LabelName_0"></span>', 1)
        result = read_listing(mutated, LISTING_URL)
        self.assertEqual(len(result["items"]), 14)
        self.assertEqual(result["row_errors"][0]["reason"], "INCOMPLETE_OR_DUPLICATE_LISTVIEW_ROW")
        self.assertEqual(result["state"], "PARTIAL")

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

    def test_wrong_host_route_is_rejected_before_parsing(self):
        result = read_listing(self.html, "https://example.net/notices/")
        self.assertEqual(result["state"], "PARTIAL")
        self.assertEqual(result["stop_reason"], "LISTING_ORIGIN_MISMATCH")
        self.assertEqual(result["items"], [])


class WBCSCSyntheticTerminalTests(unittest.TestCase):
    def test_only_disabled_next_and_last_controls_can_mark_terminal(self):
        html = """<span id="ContentPlaceHolder1_ListViewProductsN_LabelId_0">1</span>
        <span id="ContentPlaceHolder1_ListViewProductsN_LabelName_0">01/01/2026</span>
        <a id="ContentPlaceHolder1_ListViewProductsN_HyperLink1_0" href="PDFDOC/a.pdf">Notice</a>
        <div id="pager"><span id="ContentPlaceHolder1_DataPagerProducts">
        <input name="ctl00$ContentPlaceHolder1$DataPagerProducts$next" value="Next" disabled="disabled"/>
        <input name="ctl00$ContentPlaceHolder1$DataPagerProducts$last" value="Last" disabled="disabled"/>
        </span></div>"""
        result = read_listing(html, LISTING_URL)
        self.assertEqual(result["state"], "ITEMS")
        self.assertTrue(result["pagination_complete"])
        cards = build_stage1_cards(result, authority_slug="wbcsc-org-in",
                                   host="wbcsc.org.in", origin="reconstructed-p4",
                                   capture={"http_status": 200, "body_sha256": "a" * 64})
        self.assertEqual(len(cards), 1)




class _IndependentWBCSCSourceExtractor(HTMLParser):
    """Test-side extraction of raw ListView controls; does not call the reader parser."""

    PREFIX = "ContentPlaceHolder1_ListViewProductsN_"
    FIELDS = {"LabelId", "LabelName", "HyperLink1"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.records = {}
        self.active = []

    @staticmethod
    def _text(parts):
        return " ".join("".join(parts).split())

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        element_id = attributes.get("id", "")
        if not element_id.startswith(self.PREFIX):
            return
        suffix = element_id[len(self.PREFIX):]
        field, separator, index_text = suffix.rpartition("_")
        if not separator or field not in self.FIELDS or not index_text.isdigit():
            return
        self.active.append({
            "tag": tag.lower(),
            "index": int(index_text),
            "field": field,
            "parts": [],
            "href": attributes.get("href"),
        })

    def handle_data(self, data):
        for element in self.active:
            element["parts"].append(data)

    def handle_endtag(self, tag):
        target = tag.lower()
        for position in range(len(self.active) - 1, -1, -1):
            element = self.active[position]
            if element["tag"] != target:
                continue
            self.active.pop(position)
            record = self.records.setdefault(element["index"], {})
            record[element["field"]] = self._text(element["parts"])
            if element["field"] == "HyperLink1":
                record["href_raw"] = element["href"]
            break

    def ordered_records(self):
        return [
            {"index": index, **self.records[index]}
            for index in sorted(self.records)
        ]


class WBCSCIndependentRawSourceParityTests(unittest.TestCase):
    """All captured source fields are checked against a second raw-HTML extraction."""

    @classmethod
    def setUpClass(cls):
        cls.raw = FIXTURE.read_bytes()
        cls.html = cls.raw.decode("utf-8")
        cls.result = read_listing(cls.html, LISTING_URL)

    def test_all_fifteen_items_match_independent_raw_html_extraction(self):
        extractor = _IndependentWBCSCSourceExtractor()
        extractor.feed(self.html)
        extractor.close()
        expected_rows = extractor.ordered_records()

        self.assertEqual([row["index"] for row in expected_rows], list(range(15)))
        self.assertEqual(len(self.result["items"]), 15)
        for expected, item in zip(expected_rows, self.result["items"]):
            source = item["source_fields"]["wbcsc_listview"]
            self.assertEqual(source["source_index"], expected["index"])
            self.assertEqual(source["serial_text_raw"], expected["LabelId"])
            self.assertEqual(source["display_date_raw"], expected["LabelName"])
            self.assertEqual(item["title"], expected["HyperLink1"])
            self.assertEqual(source["attachment_href_raw"], expected["href_raw"])
            self.assertEqual(
                item["attachments"][0]["url"],
                urljoin(LISTING_URL, expected["href_raw"]),
            )

        # Raw-source parity does not change the known first-page pagination boundary.
        self.assertEqual(self.result["state"], "PARTIAL")
        self.assertFalse(self.result["pagination_complete"])
        self.assertEqual(
            build_stage1_cards(
                self.result,
                authority_slug="wbcsc-org-in",
                host="wbcsc.org.in",
                origin="reconstructed-p4",
                capture={"http_status": 200, "body_sha256": CAPTURE_SHA256},
            ),
            [],
        )



if __name__ == "__main__":
    unittest.main(verbosity=2)
