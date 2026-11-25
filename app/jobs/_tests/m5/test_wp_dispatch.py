"""Offline tests for WordPress REST-first / verified HTML fallback dispatch."""
import json, pathlib, sys, unittest
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wp_dispatch import read_listing

LISTING = "https://example.gov.in/notices/"
API = "https://example.gov.in/wp-json/"
REST_PROFILE = {"api_index_state": "READY", "types_state": "READY",
                "api_root": API, "rest_base": "job_notice"}
HTML_PROFILE = {"profile_state": "VERIFIED",
                "reader_options": {"item_tag": "article"}}
CAPTURE = {"http_status": 200, "body_sha256": "a" * 64}
POST = {"id": 1, "type": "job_notice", "title": {"rendered": "Recruitment Notice"},
        "excerpt": {"rendered": "Apply now"}, "content": {"rendered": "<p>Details</p>"},
        "date": "2026-11-20T10:00:00", "link": "https://example.gov.in/notices/1/"}

def rest_response(status=200, headers=None, data=None, raw=None):
    return status, headers or {}, raw if raw is not None else json.dumps(data)

class DispatcherTests(unittest.TestCase):
    def test_complete_rest_wins_and_html_is_not_called(self):
        html_calls = []
        def rest_fetch(url):
            return rest_response(headers={"X-WP-Total": "1", "X-WP-TotalPages": "1"}, data=[POST])
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=REST_PROFILE, fetch_rest=rest_fetch, capture_rest=CAPTURE,
                         html_profile=HTML_PROFILE,
                         fetch_html=lambda url: html_calls.append(url) or (200, ""),
                         capture_html=CAPTURE)
        self.assertEqual(r["selected_reader"], "wordpress-rest")
        self.assertEqual(r["state"], "ITEMS")
        self.assertEqual(r["emitted_count"], 1)
        self.assertEqual(html_calls, [])

    def test_rest_restriction_falls_back_to_verified_html_only(self):
        html = '<article><h2 class="entry-title"><a href="/notice/a/">Advertisement for Clerk</a></h2></article><nav class="pagination"><span>1</span></nav>'
        calls = []
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=REST_PROFILE,
                         fetch_rest=lambda url: rest_response(403),
                         capture_rest=CAPTURE, html_profile=HTML_PROFILE,
                         fetch_html=lambda url: calls.append(url) or (200, html),
                         capture_html=CAPTURE)
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["state"], "ITEMS")
        self.assertEqual(r["emitted_count"], 1)
        self.assertEqual(calls, [LISTING])
        self.assertEqual([x["reader"] for x in r["attempts"]], ["wordpress-rest", "wordpress-html"])

    def test_partial_rest_items_are_never_merged_into_html_items(self):
        rest_post = dict(POST, id=99)
        def rest_fetch(url):
            return rest_response(headers={"X-WP-TotalPages": "2"}, data=[rest_post])
        html = '<article><h2>HTML-only notice</h2></article><nav class="pagination"></nav>'
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=REST_PROFILE, fetch_rest=rest_fetch, capture_rest=CAPTURE,
                         html_profile=HTML_PROFILE,
                         fetch_html=lambda url: (200, html), capture_html=CAPTURE)
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual([x["title"] for x in r["stage1_cards"]], ["HTML-only notice"])
        self.assertNotIn(99, [x.get("source_fields", {}).get("wordpress_post", {}).get("id")
                              for x in r["stage1_cards"]])

    def test_unverified_rest_profile_is_skipped(self):
        calls = []
        profile = dict(REST_PROFILE, api_index_state="PROVISIONAL")
        html = '<article><h2>HTML Notice</h2></article><nav class="pagination"></nav>'
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=profile, fetch_rest=lambda url: calls.append(url),
                         html_profile=HTML_PROFILE,
                         fetch_html=lambda url: (200, html), capture_html=CAPTURE)
        self.assertEqual(calls, [])
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["attempts"][0]["reason_code"], "REST_PROFILE_NOT_EVIDENCED")

    def test_complete_rest_empty_does_not_fallback_to_html(self):
        html_calls = []
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=REST_PROFILE,
                         fetch_rest=lambda url: rest_response(headers={"X-WP-Total": "0", "X-WP-TotalPages": "1"}, data=[]),
                         capture_rest=CAPTURE, html_profile=HTML_PROFILE,
                         fetch_html=lambda url: html_calls.append(url) or (200, ""),
                         capture_html=CAPTURE)
        self.assertEqual(r["state"], "EMPTY")
        self.assertEqual(r["selected_reader"], "wordpress-rest")
        self.assertEqual(r["stage1_cards"], [])
        self.assertEqual(html_calls, [])

    def test_html_fallback_requires_explicitly_verified_profile(self):
        calls = []
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         html_profile={"profile_state": "RECONSTRUCTED"},
                         fetch_html=lambda url: calls.append(url) or (200, ""),
                         capture_html=CAPTURE)
        self.assertEqual(calls, [])
        self.assertEqual(r["reason_code"], "HTML_PROFILE_NOT_VERIFIED")

    def test_html_profile_rejects_unrecognised_options(self):
        calls = []
        profile = {"profile_state": "VERIFIED", "reader_options": {"invented_route": "/jobs/"}}
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         html_profile=profile,
                         fetch_html=lambda url: calls.append(url) or (200, ""),
                         capture_html=CAPTURE)
        self.assertEqual(calls, [])
        self.assertEqual(r["reason_code"], "HTML_PROFILE_OPTIONS_INVALID")

    def test_foreign_rest_api_root_is_not_contacted(self):
        calls = []
        profile = dict(REST_PROFILE, api_root="https://other.example/wp-json/")
        html = '<article><h2>HTML Notice</h2></article><nav class="pagination"></nav>'
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=profile, fetch_rest=lambda url: calls.append(url),
                         html_profile=HTML_PROFILE, fetch_html=lambda url: (200, html),
                         capture_html=CAPTURE)
        self.assertEqual(calls, [])
        self.assertEqual(r["attempts"][0]["reason_code"], "REST_PROFILE_NOT_EVIDENCED")

    def test_missing_rest_capture_skips_rest_but_allows_independently_captured_html(self):
        rest_calls, html_calls = [], []
        html = '<article><h2>HTML Notice</h2></article><nav class="pagination"></nav>'
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=REST_PROFILE,
                         fetch_rest=lambda url: rest_calls.append(url) or rest_response(headers={"X-WP-TotalPages": "1"}, data=[POST]),
                         capture_rest={}, html_profile=HTML_PROFILE,
                         fetch_html=lambda url: html_calls.append(url) or (200, html),
                         capture_html=CAPTURE)
        self.assertEqual(r["attempts"][0]["reason_code"], "REST_CAPTURE_MISSING")
        self.assertEqual(rest_calls, [])
        self.assertEqual(html_calls, [LISTING])
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["reason_code"], "HTML_FALLBACK_COMPLETE")


    def test_rest_media_relations_resolve_before_stage1_cards_emitted(self):
        post = dict(POST, _links={"wp:attachment": [{"href": API + "wp/v2/media?parent=1"}]})
        calls = []
        def fetch(url):
            calls.append(url)
            if "media?parent=1" in url:
                return rest_response(headers={"X-WP-TotalPages": "1"}, data=[
                    {"id": 101, "source_url": "https://cdn.example.gov.in/files/notice.pdf",
                     "title": {"rendered": "Official attachment"}}])
            return rest_response(headers={"X-WP-Total": "1", "X-WP-TotalPages": "1"}, data=[post])
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=REST_PROFILE, fetch_rest=fetch, capture_rest=CAPTURE)
        self.assertEqual(r["selected_reader"], "wordpress-rest")
        self.assertEqual(r["emitted_count"], 1)
        card = r["stage1_cards"][0]
        self.assertEqual(card["attachments"][0]["url"],
                         "https://cdn.example.gov.in/files/notice.pdf")
        self.assertTrue(any(
            page["requested_url"] == API + "wp/v2/media?parent=1"
            for page in card["capture"].get("page_captures", [])))
        self.assertEqual(card["capture"]["item_page_capture"]["requested_url"],
                         API + "wp/v2/job_notice?per_page=100&page=1")
        self.assertEqual(card["source_fields"]["wordpress_media_resolution"][0]["pages"][0]["capture"]["requested_url"],
                         API + "wp/v2/media?parent=1")

    def test_rest_attachment_resolution_failure_falls_back_without_merging(self):
        post = dict(POST, id=88, _links={"wp:attachment": [{"href": API + "wp/v2/media/88"}]})
        calls = []
        html = '<article><h2 class="entry-title">HTML-only notice</h2></article><nav class="pagination"></nav>'
        def rest_fetch(url):
            calls.append(url)
            if "/media/88" in url:
                return rest_response(403, raw="Forbidden")
            return rest_response(headers={"X-WP-Total": "1", "X-WP-TotalPages": "1"}, data=[post])
        r = read_listing(LISTING, authority_slug="ex", host="example.gov.in",
                         rest_profile=REST_PROFILE, fetch_rest=rest_fetch, capture_rest=CAPTURE,
                         html_profile=HTML_PROFILE,
                         fetch_html=lambda url: (200, html), capture_html=CAPTURE)
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["stage1_cards"][0]["title"], "HTML-only notice")
        self.assertNotIn("wordpress_post", r["stage1_cards"][0]["source_fields"])
        self.assertEqual(r["attempts"][0]["state"], "PARTIAL")
        self.assertFalse(r["attempts"][0]["attachment_resolution_complete"])
        self.assertEqual(r["attempts"][0]["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_RELATION_HTTP_OR_JSON_ERROR")
        self.assertEqual(calls, [API + "wp/v2/job_notice?per_page=100&page=1",
                                 API + "wp/v2/media/88"])



    def test_verified_scert_table_profile_uses_shared_stage1_contract(self):
        fixture = ROOT / "app/jobs/_tests/m5/fixtures/wordpress/scertwb_notifications_2026-11-25.html"
        body = fixture.read_text(encoding="utf-8")
        table_profile = {
            "profile_id": "SCERTWB-NOTIFICATIONS-TABLE-2026-11-25",
            "table_classes": ["table"],
            "header_aliases": {
                "title": ["Subject"],
                "published_date": ["Date Published"],
                "attachment": ["Link"],
            },
            "allowed_link_origins": ["https://www.scertwb.org", "http://www.scertwb.org"],
            "single_page_terminal": True,
            "terminal_evidence": "run-45478050982 route-01.html SHA-256 59bce112631c4df6",
        }
        profile = {"profile_state": "VERIFIED", "reader_options": {"table_profile": table_profile}}
        r = read_listing("https://scertwb.org/notifications/", authority_slug="scertwb",
                         host="scertwb.org", html_profile=profile,
                         fetch_html=lambda url: (200, body),
                         capture_html={"http_status": 200, "body_sha256":
                                       "59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8"})
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["state"], "ITEMS")
        self.assertEqual(r["emitted_count"], 8)
        self.assertEqual(r["stage1_cards"][0]["title"], "Tender Notice NEW")
        self.assertEqual(r["stage1_cards"][0]["source_fields"]["wordpress_html_table"]
                         ["published_date_display_raw"], "November 18, 2025")
        self.assertTrue(all(card["capture"]["item_page_capture"]["requested_url"]
                            == "https://scertwb.org/notifications/" for card in r["stage1_cards"]))

    def test_verified_wbtidcl_table_profile_emits_source_dates_and_attachments(self):
        fixture = ROOT / "app/jobs/_tests/m5/fixtures/wordpress/wbtidcl_careers_2026-11-25.html"
        body = fixture.read_text(encoding="utf-8")
        table_profile = {
            "profile_id": "WBTIDCL-CAREERS-TABLE-2026-11-25",
            "header_aliases": {
                "title": ["Subject"],
                "description": ["Details"],
                "attachment": ["Download PDF"],
                "start_date": ["Start Date"],
                "end_date": ["End Date"],
            },
            "single_page_terminal": True,
            "terminal_evidence": "run-45478050982 route-01.html SHA-256 7c7adf551281d2b0",
        }
        profile = {"profile_state": "VERIFIED", "reader_options": {"table_profile": table_profile}}
        r = read_listing("https://wbtidcl.com/careers/", authority_slug="wbtidcl",
                         host="wbtidcl.com", html_profile=profile,
                         fetch_html=lambda url: (200, body),
                         capture_html={"http_status": 200, "body_sha256":
                                       "7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310"})
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["emitted_count"], 4)
        self.assertEqual(
            [card["title"] for card in r["stage1_cards"]].count(
                "Notification for Document Verification for various posts"), 2)
        first = r["stage1_cards"][0]
        self.assertEqual(first["title"], "Walk In Interview on 27/08/2026")
        self.assertEqual(first["dates"]["start_label_raw"], "27/08/2026")
        self.assertEqual(first["dates"]["start_iso_if_unambiguous"], "2026-08-27")
        self.assertEqual(first["attachments"][0]["url"],
                         "https://wbtidcl.com/wp-content/uploads/2026/08/Scan-documents.pdf")
        second = r["stage1_cards"][1]
        self.assertEqual(second["dates"]["start_label_raw"], "19/07/2023")
        self.assertIsNone(second["dates"]["start_iso_if_unambiguous"])
        self.assertEqual(second["attachments"], [])

    def test_single_page_table_profile_requires_terminal_evidence(self):
        calls = []
        profile = {"profile_state": "VERIFIED", "reader_options": {
            "table_profile": {
                "header_aliases": {"title": ["Subject"]},
                "single_page_terminal": True,
            }
        }}
        r = read_listing("https://example.gov.in/notices/", authority_slug="ex",
                         host="example.gov.in", html_profile=profile,
                         fetch_html=lambda url: calls.append(url) or (200, "<table><tr><th>Subject</th></tr><tr><td>Notice</td></tr></table>"),
                         capture_html=CAPTURE)
        self.assertEqual(calls, [])
        self.assertEqual(r["reason_code"], "HTML_PROFILE_TERMINAL_EVIDENCE_MISSING")


    def test_builtin_verified_scert_profile_is_selected_without_caller_injection(self):
        fixture = ROOT / "app/jobs/_tests/m5/fixtures/wordpress/scertwb_notifications_2026-11-25.html"
        body = fixture.read_text(encoding="utf-8")
        r = read_listing("https://scertwb.org/notifications/", authority_slug="scertwb",
                         host="scertwb.org", fetch_html=lambda url: (200, body),
                         capture_html={"http_status": 200, "body_sha256":
                                       "59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8"})
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["emitted_count"], 8)
        self.assertEqual(r["stage1_cards"][0]["title"], "Tender Notice NEW")

    def test_builtin_verified_wbtidcl_profile_is_selected_without_caller_injection(self):
        fixture = ROOT / "app/jobs/_tests/m5/fixtures/wordpress/wbtidcl_careers_2026-11-25.html"
        body = fixture.read_text(encoding="utf-8")
        r = read_listing("https://wbtidcl.com/careers/", authority_slug="wbtidcl",
                         host="wbtidcl.com", fetch_html=lambda url: (200, body),
                         capture_html={"http_status": 200, "body_sha256":
                                       "7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310"})
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["emitted_count"], 4)
        self.assertEqual(r["stage1_cards"][0]["title"], "Walk In Interview on 27/08/2026")

    def test_unverified_wordpress_host_has_no_automatic_html_profile(self):
        from wp_profiles import get_verified_html_profile
        self.assertIsNone(get_verified_html_profile("anagrasarkalyan.gov.in"))
        self.assertIsNone(get_verified_html_profile("wbgdrb.in"))
        self.assertIsNotNone(get_verified_html_profile("scertwb.org"))
        self.assertIsNotNone(get_verified_html_profile("wbtidcl.com"))


    def test_builtin_verified_wbswc_profile_selects_only_job_opportunities_route(self):
        from wp_profiles import get_verified_html_profile
        profile = get_verified_html_profile("warehousingwb.com")
        self.assertIsNotNone(profile)
        self.assertEqual(profile["evidence"]["listing_url"],
                         "https://warehousingwb.com/documents/job-opportunities/")
        fixture = ROOT / "app/jobs/_tests/m5/fixtures/wordpress/wbswc_job_opportunities_2026-11-25.html"
        body = fixture.read_text(encoding="utf-8")
        r = read_listing("https://warehousingwb.com/documents/job-opportunities/",
                         authority_slug="warehousingwb", host="warehousingwb.com",
                         fetch_html=lambda url: (200, body),
                         capture_html={"http_status": 200, "body_sha256":
                                       "7690097a2e9aaf8755a816841e7123439a9537d937af2289784ccad44434a594"})
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["emitted_count"], 26)
        self.assertTrue(all(card["dates"]["start_label_raw"] is None
                            and card["dates"]["end_label_raw"] is None
                            for card in r["stage1_cards"]))

    def test_wbswc_demo_vacancy_route_does_not_receive_job_opportunities_profile(self):
        from wp_profiles import get_verified_html_profile
        profile = get_verified_html_profile("warehousingwb.com")
        self.assertEqual(profile["evidence"]["listing_url"],
                         "https://warehousingwb.com/documents/job-opportunities/")
        self.assertNotEqual(profile["evidence"]["listing_url"],
                            "https://warehousingwb.com/vacancy/")

    def test_builtin_ctc_career_profile_extracts_historical_link_group(self):
        fixture = ROOT / "app/jobs/_tests/m5/fixtures/wordpress/calcuttatramways_career_2026-11-25.html"
        body = fixture.read_text(encoding="utf-8")
        r = read_listing("https://www.calcuttatramways.com/career/", authority_slug="calcuttatramways",
                         host="calcuttatramways.com", fetch_html=lambda url: (200, body),
                         capture_html={"http_status": 200, "body_sha256":
                                       "2544641440e28cf5b8d001aa7a94758d0b6d8c65fa4b8fb7d97c5421090acec4"})
        self.assertEqual(r["selected_reader"], "wordpress-html")
        self.assertEqual(r["emitted_count"], 1)
        card = r["stage1_cards"][0]
        self.assertEqual(card["title"],
                         "The Company intends to recruit 220 Contractual Bus Drivers (no work, no pay basis)")
        self.assertEqual(len(card["attachments"]), 2)
        self.assertIsNone(card["dates"]["start_label_raw"])
        self.assertIsNone(card["dates"]["end_label_raw"])
        self.assertTrue(any("historical" in note for note in card["limitations"]))

    def test_ctc_notice_route_does_not_receive_the_career_profile(self):
        from wp_profiles import get_verified_html_profile
        profile = get_verified_html_profile("calcuttatramways.com")
        self.assertEqual(profile["evidence"]["listing_url"],
                         "https://www.calcuttatramways.com/career/")
        self.assertNotEqual(profile["evidence"]["listing_url"],
                            "https://www.calcuttatramways.com/notice/")


if __name__ == "__main__": unittest.main(verbosity=2)
