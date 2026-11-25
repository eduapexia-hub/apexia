"""Parity and safety tests for the shared Stage 1 family-reader gate."""
import copy, pathlib, sys, unittest
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from family_reader import build_cards
from contract import verify_stage1

LISTING = "https://example.gov.in/notices/"
CAPTURE = {"http_status": 200, "body_sha256": "a" * 64, "capture_id": "synthetic-1"}

def item(title, source_url, source_fields):
    return {"title": title, "description": "Source description",
            "start_raw": None, "start_date": None, "end_raw": None, "end_date": None,
            "source_url": source_url, "attachments": [{"url": "https://example.gov.in/files/notice.pdf",
                                                         "label": "Official PDF"}],
            "source_fields": source_fields}

class SharedAdapterTests(unittest.TestCase):
    def test_rest_and_html_adapters_emit_same_stage1_schema(self):
        rest_result = {"state": "ITEMS", "pagination_complete": True, "listing_url": LISTING,
                       "items": [item("Notice for recruitment", "https://example.gov.in/n/1/",
                                      {"wordpress_post": {"date": "2026-11-20"}})]}
        html_result = {"state": "ITEMS", "pagination_complete": True, "listing_url": LISTING,
                       "items": [item("Notice for recruitment", "https://example.gov.in/n/1/",
                                      {"wordpress_html": {"published_times": [{"datetime_raw": "2026-11-20"}]}})]}
        rest = build_cards(rest_result, authority_slug="sample", host="example.gov.in",
                           capture=CAPTURE, reader_family="wordpress-rest")
        html = build_cards(html_result, authority_slug="sample", host="example.gov.in",
                           capture=CAPTURE, reader_family="wordpress-html")
        self.assertEqual(rest["state"], "ITEMS")
        self.assertEqual(html["state"], "ITEMS")
        self.assertEqual(set(rest["stage1_cards"][0]), set(html["stage1_cards"][0]))
        self.assertEqual(set(rest["stage2_records"][0]), set(html["stage2_records"][0]))
        self.assertIn("wordpress_post", rest["stage1_cards"][0]["source_fields"])
        self.assertIn("wordpress_html", html["stage1_cards"][0]["source_fields"])
        self.assertTrue(verify_stage1(rest["stage1_cards"][0]))
        self.assertTrue(verify_stage1(html["stage1_cards"][0]))
        self.assertEqual(rest["stage2_records"][0]["kind"], html["stage2_records"][0]["kind"])

    def test_partial_reader_state_never_emits_cards(self):
        r = build_cards({"state": "PARTIAL", "pagination_complete": False, "listing_url": LISTING,
                         "items": [item("Notice", LISTING, {})]},
                        authority_slug="s", host="example.gov.in", capture=CAPTURE)
        self.assertEqual((r["state"], r["emitted_count"], r["reason_code"]),
                         ("PARTIAL", 0, "READER_STATE_NOT_COMPLETE"))

    def test_complete_flag_is_mandatory(self):
        r = build_cards({"state": "ITEMS", "listing_url": LISTING,
                         "items": [item("Notice", LISTING, {})]},
                        authority_slug="s", host="example.gov.in", capture=CAPTURE)
        self.assertEqual(r["reason_code"], "PAGINATION_NOT_COMPLETE")
        self.assertEqual(r["stage1_cards"], [])

    def test_complete_empty_listing_returns_empty_without_cards(self):
        r = build_cards({"state": "EMPTY", "pagination_complete": True, "listing_url": LISTING, "items": []},
                        authority_slug="s", host="example.gov.in", capture=CAPTURE)
        self.assertEqual(r["state"], "EMPTY")
        self.assertEqual(r["reason_code"], "COMPLETE_EMPTY_LISTING")
        self.assertEqual(r["stage1_cards"], [])

    def test_invalid_listing_url_is_rejected(self):
        r = build_cards({"state": "ITEMS", "pagination_complete": True, "listing_url": "/relative/",
                         "items": [item("Notice", LISTING, {})]},
                        authority_slug="s", host="example.gov.in", capture=CAPTURE)
        self.assertEqual(r["reason_code"], "INVALID_LISTING_URL")

    def test_invalid_source_url_rejects_entire_batch(self):
        good = item("Good notice", "https://example.gov.in/n/1/", {})
        bad = item("Bad notice", "javascript:alert(1)", {})
        r = build_cards({"state": "ITEMS", "pagination_complete": True, "listing_url": LISTING,
                         "items": [good, bad]},
                        authority_slug="s", host="example.gov.in", capture=CAPTURE)
        self.assertEqual(r["reason_code"], "ATOMIC_BATCH_REJECTED")
        self.assertEqual(r["emitted_count"], 0)
        self.assertEqual(r["stage1_cards"], [])
        self.assertEqual(r["rejected_items"][0]["reason_code"], "INVALID_SOURCE_URL")

    def test_capture_provenance_and_source_fields_are_retained(self):
        src = {"wordpress_post": {"id": 12, "modified": "raw source time"}}
        original = item("Recruitment notice", "https://example.gov.in/n/12/", src)
        item_page = {"requested_url": "https://example.gov.in/notices/page/2/",
                     "body_sha256": "e" * 64, "http_status": 200}
        original["source_page_capture"] = item_page
        result = {"state": "ITEMS", "pagination_complete": True, "listing_url": LISTING, "items": [original],
                  "pages": [{"capture": {"requested_url": LISTING, "body_sha256": "f" * 64,
                                         "http_status": 200}}]}
        r = build_cards(result, authority_slug="s", host="example.gov.in", capture=CAPTURE)
        original["source_fields"]["wordpress_post"]["id"] = 99
        self.assertEqual(r["stage1_cards"][0]["source_fields"]["wordpress_post"]["id"], 12)
        self.assertEqual(r["stage1_cards"][0]["capture"]["http_status"], CAPTURE["http_status"])
        self.assertEqual(r["stage1_cards"][0]["capture"]["page_captures"][0]["body_sha256"], "f" * 64)
        self.assertEqual(r["stage1_cards"][0]["capture"]["item_page_capture"], item_page)
        self.assertTrue(verify_stage1(r["stage1_cards"][0]))

    def test_missing_capture_or_identity_is_rejected(self):
        for kwargs, code in [
            ({"authority_slug": "s", "host": "example.gov.in", "capture": {}}, "MISSING_CAPTURE_PROVENANCE"),
            ({"authority_slug": "", "host": "example.gov.in", "capture": CAPTURE}, "INVALID_AUTHORITY_SLUG"),
            ({"authority_slug": "s", "host": "", "capture": CAPTURE}, "INVALID_HOST"),
        ]:
            r = build_cards({"state": "ITEMS", "pagination_complete": True, "listing_url": LISTING,
                             "items": [item("Notice", LISTING, {})]}, **kwargs)
            self.assertEqual(r["reason_code"], code)

    def test_invalid_attachment_rejects_entire_batch(self):
        bad = item("Notice", LISTING, {})
        bad["attachments"] = [{"url": "file:///etc/passwd", "label": "not allowed"}]
        r = build_cards({"state": "ITEMS", "pagination_complete": True, "listing_url": LISTING,
                         "items": [bad]}, authority_slug="s", host="example.gov.in", capture=CAPTURE)
        self.assertEqual(r["reason_code"], "ATOMIC_BATCH_REJECTED")
        self.assertEqual(r["emitted_count"], 0)
        self.assertEqual(r["rejected_items"][0]["reason_code"], "INVALID_ATTACHMENT_URL")

    def test_no_partial_subset_when_one_card_checksum_build_fails(self):
        good = item("Notice one", "https://example.gov.in/n/1/", {})
        malformed = item("Notice two", "https://example.gov.in/n/2/", {})
        malformed["attachments"] = [None]
        r = build_cards({"state": "ITEMS", "pagination_complete": True, "listing_url": LISTING,
                         "items": [good, malformed]},
                        authority_slug="s", host="example.gov.in", capture=CAPTURE)
        self.assertEqual(r["emitted_count"], 0)
        self.assertEqual(r["stage1_cards"], [])
        self.assertEqual(r["reason_code"], "ATOMIC_BATCH_REJECTED")

if __name__ == "__main__": unittest.main(verbosity=2)
