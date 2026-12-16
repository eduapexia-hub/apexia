"""Synthetic, offline tests for the WordPress HTML fallback page reader."""
import hashlib, pathlib, sys, unittest
from html.parser import HTMLParser
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wp_html import read_listing, discover_listing, build_stage1_cards, origin_key_for_table
from wp_profiles import get_verified_html_profile
from contract import verify_stage1, build_stage2

FIX = pathlib.Path(__file__).with_name("fixtures")
LISTING = "https://example.gov.in/notices/"
class ArticlePageTests(unittest.TestCase):
    def test_article_titles_permalinks_and_all_relative_attachments(self):
        html = (FIX / "wp_html_articles.html").read_text(encoding="utf-8")
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "ITEMS")
        self.assertTrue(r["pagination_complete"])
        self.assertEqual([x["title"] for x in r["items"]],
                         ["Recruitment Notice for Clerk", "Result of Written Examination"])
        self.assertEqual(r["items"][0]["source_url"], "https://example.gov.in/notices/clerk/")
        self.assertEqual([x["url"] for x in r["items"][0]["attachments"]], [
            "https://example.gov.in/wp-content/uploads/notice.pdf",
            "https://example.gov.in/files/corrigendum.docx"])
        self.assertEqual(r["items"][0]["source_fields"]["wordpress_html"]["published_times"][0]["datetime_raw"],
                         "2026-11-20")
    def test_stage1_uses_common_contract_and_does_not_promote_published_date(self):
        html = (FIX / "wp_html_articles.html").read_text(encoding="utf-8")
        r = read_listing(html, LISTING)
        cards = build_stage1_cards(r, authority_slug="example", host="example.gov.in",
                                   capture={"body_sha256": "a" * 64, "http_status": 200})
        self.assertEqual(len(cards), 2)
        self.assertTrue(verify_stage1(cards[0]))
        self.assertIsNone(cards[0]["dates"]["start_label_raw"])
        self.assertIsNone(cards[0]["dates"]["end_label_raw"])
        self.assertEqual(build_stage2(cards[0])["kind"], "application")
    def test_profile_can_target_non_article_card_containers(self):
        html = '<div class="notice-card"><h3 class="card-title">Notice inviting applications</h3><p class="summary">Details</p><a href="/docs/notice.pdf">PDF</a></div><nav class="pagination"><span>1</span></nav>'
        r = read_listing(html, LISTING, item_tag="", item_classes=("notice-card",),
                         title_classes=("card-title",), excerpt_classes=("summary",))
        self.assertEqual(r["state"], "ITEMS")
        self.assertEqual(r["items"][0]["description"], "Details")
        self.assertEqual(r["items"][0]["attachments"][0]["url"], "https://example.gov.in/docs/notice.pdf")
    def test_next_page_makes_single_page_result_partial(self):
        html = '<article><h2 class="entry-title">Notice</h2></article><nav class="pagination"><a href="/page/2/">Next »</a></nav>'
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertEqual(r["next_url"], "https://example.gov.in/page/2/")
        self.assertFalse(r["pagination_complete"])
        self.assertEqual(build_stage1_cards(r, authority_slug="x", host="example.gov.in", capture={}), [])
    def test_cross_origin_next_is_rejected(self):
        html = '<article><h2>Notice</h2></article><a rel="next" href="https://evil.example/page/2/">Next</a>'
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertFalse(r["pagination_complete"])
        self.assertIsNone(r["next_url"])
        self.assertEqual(len(r["items"]), 1)
        self.assertIn("leaves the listing origin", r["reason"])
    def test_titleless_item_makes_page_partial_even_when_other_items_parse(self):
        html = '<article><h2>Readable Notice</h2></article><article><p>Unlabelled content</p></article><nav class="pagination"><span>1</span></nav>'
        r = read_listing(html, LISTING)
        self.assertEqual(len(r["items"]), 1)
        self.assertEqual(len(r["row_errors"]), 1)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertFalse(r["pagination_complete"])
        self.assertEqual(build_stage1_cards(r, authority_slug="x", host="example.gov.in", capture={}), [])

    def test_unknown_is_not_empty(self):
        r = read_listing("<html><body><main><p>Site maintenance</p></main></body></html>", LISTING)
        self.assertEqual(r["state"], "UNRECOGNISED")
    def test_only_explicit_marker_is_empty(self):
        html = (FIX / "wp_html_empty.html").read_text(encoding="utf-8")
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "EMPTY")
        self.assertEqual(r["items"], [])
    def test_duplicate_detail_title_pair_counted(self):
        html = '<article><h2><a href="/notice/a/">Same Notice</a></h2></article><article><h2><a href="/notice/a/">Same Notice</a></h2></article><nav class="pagination"></nav>'
        r = read_listing(html, LISTING)
        self.assertEqual(r["duplicates"], 1)
        self.assertEqual(len(r["items"]), 1)


    def test_multi_page_rel_next_chain_completes_and_emits_cards(self):
        first = '<article><h2><a href="/notices/a/">Notice A</a></h2></article><nav class="pagination"><a rel="next" href="/notices/page/2/">Next</a></nav>'
        second = '<article><h2><a href="/notices/b/">Notice B</a></h2></article><nav class="pagination"><span>2</span></nav>'
        calls = []
        def fetch(url):
            calls.append(url)
            return (200, first if len(calls) == 1 else second)
        r = discover_listing(LISTING, fetch)
        self.assertEqual(calls, [LISTING, "https://example.gov.in/notices/page/2/"])
        self.assertEqual(r["state"], "ITEMS")
        self.assertTrue(r["pagination_complete"])
        self.assertEqual(r["pages_read"], 2)
        self.assertEqual(r["pagination_method"], "source-next-link-chain")
        self.assertEqual(r["pages"][0]["capture"]["requested_url"], calls[0])
        self.assertEqual(r["items"][0]["source_page_capture"], r["pages"][0]["capture"])
        self.assertEqual(r["items"][1]["source_page_capture"], r["pages"][1]["capture"])
        self.assertEqual(len(r["pages"][0]["capture"]["body_sha256"]), 64)
        self.assertIsNone(r["pages"][0]["capture"]["final_url"])
        self.assertEqual([i["title"] for i in r["items"]], ["Notice A", "Notice B"])
        self.assertEqual(len(build_stage1_cards(r, authority_slug="x", host="example.gov.in",
                                                capture={"body_sha256": "b" * 64})), 2)

    def test_unrecognised_intermediate_page_keeps_chain_partial(self):
        first = '<main><p>Unknown page layout</p></main><a rel="next" href="/notices/page/2/">Next</a>'
        second = '<article><h2>Readable Notice</h2></article><nav class="pagination"></nav>'
        calls = []
        def fetch(url):
            calls.append(url)
            return (200, first if len(calls) == 1 else second)
        r = discover_listing(LISTING, fetch)
        self.assertEqual(r["pages_read"], 2)
        self.assertEqual(r["unique_items"], 1)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertFalse(r["pagination_complete"])

    def test_pagination_loop_is_partial(self):
        one = '<article><h2>One</h2></article><a rel="next" href="/notices/page/2/">Next</a>'
        two = '<article><h2>Two</h2></article><a rel="next" href="/notices/">Next</a>'
        def fetch(url): return (200, one if url == LISTING else two)
        r = discover_listing(LISTING, fetch)
        self.assertEqual(r["stop_reason"], "PAGINATION_LOOP")
        self.assertEqual(r["state"], "PARTIAL")
        self.assertFalse(r["pagination_complete"])
        self.assertEqual(r["pages_read"], 2)

    def test_off_origin_next_is_not_followed_and_current_items_retained(self):
        page = '<article><h2>Visible Notice</h2></article><a rel="next" href="https://evil.example/page/2/">Next</a>'
        calls = []
        r = discover_listing(LISTING, lambda url: (calls.append(url) or 200, page))
        self.assertEqual(calls, [LISTING])
        self.assertEqual(r["stop_reason"], "CROSS_ORIGIN_NEXT_LINK")
        self.assertEqual(r["items"][0]["title"], "Visible Notice")
        self.assertFalse(r["pagination_complete"])

    def test_mid_chain_fetch_failure_is_not_retried(self):
        first = '<article><h2>Visible Notice</h2></article><a rel="next" href="/notices/page/2/">Next</a>'
        calls = []
        def fetch(url):
            calls.append(url)
            if len(calls) == 1:
                return 200, first
            raise OSError("synthetic connection failure")
        r = discover_listing(LISTING, fetch)
        self.assertEqual(r["stop_reason"], "FETCH_ERROR")
        self.assertEqual(calls, [LISTING, "https://example.gov.in/notices/page/2/"])
        self.assertEqual(len(r["items"]), 1)
        self.assertFalse(r["pagination_complete"])

    def test_nonempty_page_without_pagination_evidence_is_partial(self):
        html = '<article><h2>Notice</h2></article>'
        r = discover_listing(LISTING, lambda url: (200, html))
        self.assertEqual(r["stop_reason"], "PAGINATION_NOT_EXPOSED")
        self.assertEqual(r["state"], "PARTIAL")

    def test_duplicate_items_across_pages_are_counted(self):
        first = '<article><h2><a href="/notice/a/">Same</a></h2></article><a rel="next" href="/notices/page/2/">Next</a>'
        second = '<article><h2><a href="/notice/a/">Same</a></h2></article><nav class="pagination"></nav>'
        calls = []
        def fetch(url):
            calls.append(url)
            return 200, first if len(calls) == 1 else second
        r = discover_listing(LISTING, fetch)
        self.assertEqual(r["duplicates"], 1)
        self.assertEqual(r["unique_items"], 1)
        self.assertTrue(r["pagination_complete"])


    def test_cross_origin_final_redirect_is_recorded_and_not_parsed(self):
        body = '<article><h2>Could be a login redirect</h2></article><nav class="pagination"></nav>'
        r = discover_listing(LISTING, lambda url: (200, {"Content-Type": "text/html"},
                             body, "https://login.evil.example/"))
        self.assertEqual(r["state"], "PARTIAL")
        self.assertEqual(r["stop_reason"], "REDIRECTED_CROSS_ORIGIN")
        self.assertEqual(r["items"], [])
        self.assertEqual(r["pages"][0]["capture"]["final_url"], "https://login.evil.example/")

    def test_byte_html_capture_hashes_raw_bytes_before_decoding(self):
        body = '<article><h2>বাংলা বিজ্ঞপ্তি</h2></article><nav class="pagination"></nav>'.encode("utf-8")
        r = discover_listing(LISTING, lambda url: (200, {"Content-Type": "text/html; charset=utf-8"}, body))
        self.assertEqual(r["state"], "ITEMS")
        self.assertEqual(r["pages"][0]["capture"]["body_encoding"], "bytes")
        self.assertEqual(r["pages"][0]["capture"]["body_sha256"],
                         __import__("hashlib").sha256(body).hexdigest())
        self.assertIn("বাংলা বিজ্ঞপ্তি", r["items"][0]["title"])


class SourceGroundedTableProfileTests(unittest.TestCase):
    SCERT_URL = "https://scertwb.org/notifications/"
    WBTIDCL_URL = "https://wbtidcl.com/careers/"

    @classmethod
    def setUpClass(cls):
        wordpress_fixtures = FIX / "wordpress"
        cls.scert_html = (wordpress_fixtures / "scertwb_notifications_2026-11-25.html").read_text(encoding="utf-8")
        cls.wbtidcl_html = (wordpress_fixtures / "wbtidcl_careers_2026-11-25.html").read_text(encoding="utf-8")
        cls.wbswc_html = (wordpress_fixtures / "wbswc_job_opportunities_2026-11-25.html").read_text(encoding="utf-8")
        cls.ctc_html = (wordpress_fixtures / "calcuttatramways_career_2026-11-25.html").read_text(encoding="utf-8")

    def test_scert_fixture_is_exact_captured_source_bytes(self):
        raw = (FIX / "wordpress" / "scertwb_notifications_2026-11-25.html").read_bytes()
        self.assertEqual(hashlib.sha256(raw).hexdigest(),
                         "59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8")

    def test_wbtidcl_fixture_copy_has_a_pinned_normalized_hash(self):
        raw = (FIX / "wordpress" / "wbtidcl_careers_2026-11-25.html").read_bytes()
        self.assertEqual(hashlib.sha256(raw).hexdigest(),
                         "0443fdfd66f63850b98ea4c2af269cf829be02f884ffe2f304d50bf14cf5e2a9")

    def test_scert_table_uses_subject_not_view_link_as_title(self):
        profile = {
            "profile_id": "SCERTWB-NOTIFICATIONS-TABLE-2026-11-25",
            "table_classes": ["table"],
            "header_aliases": {
                "title": ["Subject"],
                "published_date": ["Date Published"],
                "attachment": ["Link"],
            },
            "allowed_link_origins": ["https://www.scertwb.org", "http://www.scertwb.org"],
            "single_page_terminal": True,
            "terminal_evidence": "run-45478050982 manifest; route-01.html SHA-256 59bce112631c4df6",
        }
        result = discover_listing(self.SCERT_URL, lambda url: (200, self.scert_html),
                                   table_profile=profile)
        self.assertEqual(result["state"], "ITEMS")
        self.assertTrue(result["pagination_complete"])
        self.assertEqual(result["pagination_method"], "pagination-container" if result["pages"][0]["pagination_observed"] else "profile-verified-single-page")
        self.assertEqual(result["pages_read"], 1)
        self.assertEqual(len(result["items"]), 8)
        self.assertEqual(result["items"][0]["title"], "Tender Notice NEW")
        self.assertNotEqual(result["items"][0]["title"], "view")
        self.assertEqual(result["items"][0]["source_url"], self.SCERT_URL)
        self.assertEqual(result["items"][0]["attachments"][0]["url"],
                         "https://www.scertwb.org/wp-content/uploads/2025/11/Memo-No.-1957-dated-17.11.2025.pdf")
        self.assertEqual(result["items"][1]["attachments"][0]["url"],
                         "http://www.scertwb.org/wp-content/uploads/2024/12/Memo-No.-1617-dated-20.12.2024-NOTICE-INVITING-QUOTATION.pdf")
        self.assertEqual(result["items"][2]["source_url"], "https://scertwb.org/notice/memorandum/")
        self.assertEqual(result["items"][0]["source_fields"]["wordpress_html_table"]["published_date_display_raw"],
                         "November 18, 2025")
        self.assertIsNone(result["items"][0]["start_raw"])

    def test_scert_stage1_keeps_published_date_out_of_application_window_fields(self):
        profile = {
            "profile_id": "SCERTWB-NOTIFICATIONS-TABLE-2026-11-25",
            "table_classes": ["table"],
            "header_aliases": {"title": ["Subject"], "published_date": ["Date Published"], "attachment": ["Link"]},
            "allowed_link_origins": ["https://www.scertwb.org", "http://www.scertwb.org"],
            "single_page_terminal": True,
            "terminal_evidence": "captured route has no next link or pagination block",
        }
        result = discover_listing(self.SCERT_URL, lambda url: (200, self.scert_html), table_profile=profile)
        cards = build_stage1_cards(result, authority_slug="scertwb", host="scertwb.org",
                                   capture={"http_status": 200, "body_sha256":
                                            "59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8"})
        self.assertEqual(len(cards), 8)
        self.assertTrue(verify_stage1(cards[0]))
        self.assertIsNone(cards[0]["dates"]["start_label_raw"])
        self.assertIsNone(cards[0]["dates"]["end_label_raw"])
        self.assertEqual(cards[0]["source_fields"]["wordpress_html_table"]["published_date_display_raw"],
                         "November 18, 2025")
        self.assertEqual(build_stage2(cards[0])["kind"], "unclassified")

    def test_wbtidcl_table_preserves_start_end_date_labels_and_blank_attachments(self):
        profile = {
            "profile_id": "WBTIDCL-CAREERS-TABLE-2026-11-25",
            "header_aliases": {
                "title": ["Subject"],
                "description": ["Details"],
                "attachment": ["Download PDF"],
                "start_date": ["Start Date"],
                "end_date": ["End Date"],
            },
            "single_page_terminal": True,
            "terminal_evidence": "run-45478050982 manifest; route-01.html SHA-256 7c7adf551281d2b0",
        }
        result = discover_listing(self.WBTIDCL_URL, lambda url: (200, self.wbtidcl_html),
                                  table_profile=profile)
        self.assertEqual(result["state"], "ITEMS")
        self.assertTrue(result["pagination_complete"])
        self.assertEqual(len(result["items"]), 4, [item["title"] for item in result["items"]])
        first = result["items"][0]
        self.assertEqual(first["title"], "Walk In Interview on 27/08/2026")
        self.assertEqual(first["description"],
                         "Walk-in-interview for contractual engagement of 01 (One) Company Secretary in WBTIDCL")
        self.assertEqual(first["start_raw"], "27/08/2026")
        self.assertEqual(first["end_raw"], "27/08/2026")
        self.assertEqual(first["start_date"], "2026-08-27")
        self.assertEqual(first["end_date"], "2026-08-27")
        self.assertEqual(first["attachments"][0]["url"],
                         "https://wbtidcl.com/wp-content/uploads/2026/08/Scan-documents.pdf")
        second = result["items"][1]
        self.assertEqual(second["start_raw"], "19/07/2023")
        self.assertEqual(second["end_raw"], "12/07/2023")
        self.assertIsNone(second["start_date"])
        self.assertIsNone(second["end_date"])
        self.assertIn("start/end order conflicts", second["limitations"][0])
        self.assertEqual(second["attachments"], [])
        self.assertTrue(any("empty href" in note for note in second["limitations"]))

    def test_table_page_without_terminal_evidence_stays_incomplete(self):
        profile = {
            "profile_id": "SCERTWB-NO-TERMINAL-CLAIM",
            "table_classes": ["table"],
            "header_aliases": {"title": ["Subject"], "published_date": ["Date Published"], "attachment": ["Link"]},
            "allowed_link_origins": ["https://www.scertwb.org", "http://www.scertwb.org"],
        }
        result = discover_listing(self.SCERT_URL, lambda url: (200, self.scert_html), table_profile=profile)
        self.assertEqual(result["state"], "PARTIAL")
        self.assertFalse(result["pagination_complete"])
        self.assertEqual(result["stop_reason"], "PAGINATION_NOT_EXPOSED")


    def test_wbswc_fixture_matches_captured_body_hash(self):
        raw = (FIX / "wordpress" / "wbswc_job_opportunities_2026-11-25.html").read_bytes()
        self.assertEqual(hashlib.sha256(raw).hexdigest(),
                         "7690097a2e9aaf8755a816841e7123439a9537d937af2289784ccad44434a594")

    def test_wbswc_job_opportunities_table_maps_summary_date_and_pdf(self):
        profile = {
            "profile_id": "WBSWC-JOB-OPPORTUNITIES-TABLE-2026-11-25",
            "table_classes": ["cf-entries"],
            "header_aliases": {
                "title": ["Summary"],
                "published_date": ["Jobs"],
                "attachment": ["Details"],
            },
            "single_page_terminal": True,
            "terminal_evidence": "run-45480588442 route-03.html SHA-256 7690097a2e9aaf8755",
        }
        listing = "https://warehousingwb.com/documents/job-opportunities/"
        result = discover_listing(listing, lambda url: (200, self.wbswc_html),
                                  table_profile=profile)
        self.assertEqual(result["state"], "ITEMS", result)
        self.assertTrue(result["pagination_complete"], result)
        self.assertEqual(result["pages_read"], 1)
        self.assertEqual(len(result["items"]), 26)
        first = result["items"][0]
        self.assertEqual(first["title"],
                         "Waiting List of Candidate for the post of Superintendent (contractual) 2025")
        self.assertEqual(first["source_url"], listing)
        self.assertEqual(first["source_fields"]["wordpress_html_table"]["published_date_display_raw"], "21.08.2025")
        self.assertEqual(first["attachments"][0]["url"],
                         "https://warehousingwb.com/wp-content/uploads/2025/08/Waiting-List-of-Candidate-for-the-post-of-Superintendent-contractual-2025_0001.pdf")
        malformed_date = result["items"][2]
        self.assertEqual(malformed_date["source_fields"]["wordpress_html_table"]["published_date_display_raw"], "29.074.2025")
        self.assertIsNone(malformed_date["start_raw"])
        self.assertIsNone(malformed_date["end_raw"])

    def test_wbswc_profile_never_treats_jobs_published_date_as_vacancy_deadline(self):
        profile = {
            "profile_id": "WBSWC-JOB-OPPORTUNITIES-TABLE-2026-11-25",
            "table_classes": ["cf-entries"],
            "header_aliases": {"title": ["Summary"], "published_date": ["Jobs"], "attachment": ["Details"]},
            "single_page_terminal": True,
            "terminal_evidence": "captured single page with no next link",
        }
        listing = "https://warehousingwb.com/documents/job-opportunities/"
        result = discover_listing(listing, lambda url: (200, self.wbswc_html), table_profile=profile)
        cards = build_stage1_cards(result, authority_slug="warehousingwb", host="warehousingwb.com",
                                   capture={"http_status": 200, "body_sha256":
                                            "7690097a2e9aaf8755a816841e7123439a9537d937af2289784ccad44434a594"})
        self.assertEqual(len(cards), 26)
        self.assertEqual(cards[0]["source_fields"]["wordpress_html_table"]["published_date_display_raw"], "21.08.2025")
        self.assertIsNone(cards[0]["dates"]["start_label_raw"])
        self.assertIsNone(cards[0]["dates"]["end_label_raw"])

    def test_ctc_link_group_profile_extracts_descriptive_notice_and_both_files(self):
        profile = {
            "profile_id": "CTC-CAREER-CONTRACTUAL-BUS-DRIVER-LINK-GROUP-2026-11-25",
            "container_tag": "div",
            "container_classes": ["col-md-12"],
            "title_anchor_patterns": [r"^The Company intends to recruit 220 Contractual Bus Drivers"],
            "single_page_terminal": True,
            "terminal_evidence": "run-45478050982 route-01.html SHA-256 2544641440e28cf5",
        }
        listing = "https://www.calcuttatramways.com/career/"
        result = discover_listing(listing, lambda url: (200, self.ctc_html),
                                  link_group_profile=profile)
        self.assertEqual(result["state"], "ITEMS", result)
        self.assertTrue(result["pagination_complete"], result)
        self.assertEqual(result["pages_read"], 1)
        self.assertEqual(len(result["items"]), 1)
        item = result["items"][0]
        self.assertEqual(item["title"],
                         "The Company intends to recruit 220 Contractual Bus Drivers (no work, no pay basis)")
        self.assertEqual(item["source_url"], listing)
        self.assertIsNone(item["start_raw"])
        self.assertIsNone(item["end_raw"])
        self.assertEqual(
            [a["url"] for a in item["attachments"]],
            [
                "https://www.calcuttatramways.com/wp-content/uploads/2019/02/NI_Application_Form_Contractual_Bus_Driver.pdf",
                "https://www.calcuttatramways.com/wp-content/uploads/2019/02/Application_Form_Contractual_Bus_Driver.pdf",
            ],
        )
        self.assertIn("does not display a publication date", item["limitations"][0])

    def test_table_profile_does_not_follow_an_unapproved_external_attachment_host(self):
        html = '<table><tr><th>Subject</th><th>Link</th></tr><tr><td>Official notice</td><td><a href="https://evil.example/notice.pdf">Download</a></td></tr></table><nav class="pagination"></nav>'
        profile = {
            "profile_id": "SYNTHETIC-TABLE-ALLOWLIST",
            "header_aliases": {"title": ["Subject"], "attachment": ["Link"]},
            "single_page_terminal": False,
        }
        result = read_listing(html, self.SCERT_URL, table_profile=profile)
        self.assertEqual(result["state"], "ITEMS")
        self.assertEqual(result["items"][0]["attachments"], [])
        self.assertIn("off-origin", result["items"][0]["limitations"][0])


    def test_all_verified_wordpress_profiles_preserve_each_items_source_fields_and_url(self):
        cases = (
            ("scertwb.org", self.scert_html, 8),
            ("wbtidcl.com", self.wbtidcl_html, 4),
            ("warehousingwb.com", self.wbswc_html, 26),
            ("calcuttatramways.com", self.ctc_html, 1),
        )

        for host, html, expected_count in cases:
            with self.subTest(host=host):
                verified = get_verified_html_profile(host)
                self.assertIsNotNone(verified)
                self.assertEqual(verified["profile_state"], "VERIFIED")
                listing_url = verified["evidence"]["listing_url"]
                options = verified["reader_options"]

                if "table_profile" in options:
                    profile = options["table_profile"]
                    result = discover_listing(
                        listing_url, lambda url: (200, html), table_profile=profile
                    )
                else:
                    profile = options["link_group_profile"]
                    result = discover_listing(
                        listing_url, lambda url: (200, html), link_group_profile=profile
                    )

                self.assertEqual(result["state"], "ITEMS")
                self.assertTrue(result["pagination_complete"])
                self.assertEqual(len(result["items"]), expected_count)

                allowed_origins = {origin_key_for_table(listing_url)}
                allowed_origins.update(
                    origin_key_for_table(value)
                    for value in profile.get("allowed_link_origins", [])
                )

                for item in result["items"]:
                    self.assertTrue(item.get("source_url"), item)
                    self.assertEqual(item.get("listing_url"), listing_url)
                    self.assertIn(
                        origin_key_for_table(item["source_url"]), allowed_origins
                    )

                    if "table_profile" in options:
                        source = item["source_fields"]["wordpress_html_table"]
                        raw_cells = source["raw_cell_values"]
                        aliases = profile["header_aliases"]

                        self.assertEqual(item["title"], raw_cells[aliases["title"][0]])
                        if "description" in aliases:
                            self.assertEqual(
                                item["description"], raw_cells[aliases["description"][0]]
                            )
                        else:
                            self.assertEqual(item["description"], "")

                        if "published_date" in aliases:
                            expected_date = raw_cells[aliases["published_date"][0]] or None
                            self.assertEqual(source["published_date_display_raw"], expected_date)
                            self.assertIsNone(item["start_raw"])
                            self.assertIsNone(item["end_raw"])

                        if "start_date" in aliases:
                            expected_start = raw_cells[aliases["start_date"][0]] or None
                            expected_end = raw_cells[aliases["end_date"][0]] or None
                            self.assertEqual(item["start_raw"], expected_start)
                            self.assertEqual(item["end_raw"], expected_end)
                    else:
                        source = item["source_fields"]["wordpress_html_link_group"]
                        self.assertEqual(item["description"], source["container_text"])
                        self.assertIn(item["title"], source["container_text"])
                        self.assertIsNone(item["start_raw"])
                        self.assertIsNone(item["end_raw"])



class _IndependentRawTableExtractor(HTMLParser):
    """Test-only source extractor; it does not call the production reader."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables = []
        self._table = None
        self._table_depth = 0
        self._row = None
        self._cell = None

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        if tag == "table":
            if self._table_depth == 0:
                self._table = {"rows": []}
                self.tables.append(self._table)
            self._table_depth += 1
            return
        if self._table is None or self._table_depth != 1:
            return
        if tag == "tr":
            self._finish_row()
            self._row = []
        elif tag in ("th", "td") and self._row is not None:
            self._finish_cell()
            self._cell = []

    def handle_data(self, data):
        if self._cell is not None:
            self._cell.append(data)

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag in ("th", "td") and self._table_depth == 1:
            self._finish_cell()
        elif tag == "tr" and self._table_depth == 1:
            self._finish_row()
        elif tag == "table" and self._table_depth:
            if self._table_depth == 1:
                self._finish_row()
            self._table_depth -= 1
            if self._table_depth == 0:
                self._table = None

    def _finish_cell(self):
        if self._cell is not None:
            self._row.append(" ".join("".join(self._cell).split()))
            self._cell = None

    def _finish_row(self):
        self._finish_cell()
        if self._row is not None:
            if self._row:
                self._table["rows"].append(self._row)
            self._row = None


def _extract_independent_table_records(html, required_headers):
    parser = _IndependentRawTableExtractor()
    parser.feed(html)
    for table in parser.tables:
        rows = table["rows"]
        for header_index, header in enumerate(rows):
            if not set(required_headers).issubset(set(header)):
                continue
            records = []
            for source_row in rows[header_index + 1:]:
                if not source_row:
                    continue
                if len(source_row) != len(header):
                    raise AssertionError(
                        "raw source table has a row/header cell-count mismatch: "
                        f"{len(header)} headers, {len(source_row)} cells"
                    )
                records.append(dict(zip(header, source_row)))
            return records
    raise AssertionError(f"raw fixture has no table with headers {required_headers!r}")


class _IndependentRawDivTextExtractor(HTMLParser):
    """Capture source div text without reading the production reader's sidecar."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.active = []
        self.containers = []

    def handle_starttag(self, tag, attrs):
        if tag.lower() != "div":
            return
        self.depth += 1
        classes = dict(attrs).get("class", "").split()
        if "col-md-12" in classes:
            self.active.append({"depth": self.depth, "parts": []})

    def handle_data(self, data):
        for container in self.active:
            container["parts"].append(data)

    def handle_endtag(self, tag):
        if tag.lower() != "div":
            return
        for container in list(self.active):
            if container["depth"] == self.depth:
                self.containers.append(" ".join("".join(container["parts"]).split()))
                self.active.remove(container)
        self.depth = max(0, self.depth - 1)


class IndependentRawSourceParityTests(unittest.TestCase):
    """Compare all 39 parsed WordPress rows directly with the pinned HTML DOM."""

    @classmethod
    def setUpClass(cls):
        wordpress_fixtures = FIX / "wordpress"
        cls.scert_html = (wordpress_fixtures / "scertwb_notifications_2026-11-25.html").read_text(encoding="utf-8")
        cls.wbtidcl_html = (wordpress_fixtures / "wbtidcl_careers_2026-11-25.html").read_text(encoding="utf-8")
        cls.wbswc_html = (wordpress_fixtures / "wbswc_job_opportunities_2026-11-25.html").read_text(encoding="utf-8")
        cls.ctc_html = (wordpress_fixtures / "calcuttatramways_career_2026-11-25.html").read_text(encoding="utf-8")

    def test_all_39_verified_items_match_independent_raw_html_extraction(self):
        table_cases = (
            {
                "host": "scertwb.org", "html": self.scert_html,
                "required_headers": ("Subject", "Date Published"),
                "title": "Subject", "description": None,
                "published_date": "Date Published", "start_date": None, "end_date": None,
                "expected_count": 8,
            },
            {
                "host": "wbtidcl.com", "html": self.wbtidcl_html,
                "required_headers": ("Subject", "Details", "Start Date", "End Date"),
                "title": "Subject", "description": "Details",
                "published_date": None, "start_date": "Start Date", "end_date": "End Date",
                "expected_count": 4,
            },
            {
                "host": "warehousingwb.com", "html": self.wbswc_html,
                "required_headers": ("Jobs", "Summary", "Details"),
                "title": "Summary", "description": None,
                "published_date": "Jobs", "start_date": None, "end_date": None,
                "expected_count": 26,
            },
        )

        checked = 0
        for case in table_cases:
            with self.subTest(host=case["host"]):
                verified = get_verified_html_profile(case["host"])
                self.assertIsNotNone(verified)
                self.assertEqual(verified["profile_state"], "VERIFIED")
                options = verified["reader_options"]
                self.assertIn("table_profile", options)
                listing_url = verified["evidence"]["listing_url"]
                raw_records = _extract_independent_table_records(
                    case["html"], case["required_headers"]
                )
                self.assertEqual(len(raw_records), case["expected_count"])

                result = discover_listing(
                    listing_url, lambda url: (200, case["html"]),
                    table_profile=options["table_profile"],
                )
                self.assertEqual(result["state"], "ITEMS")
                self.assertTrue(result["pagination_complete"])
                self.assertEqual(len(result["items"]), len(raw_records))

                allowed_origins = {origin_key_for_table(listing_url)}
                allowed_origins.update(
                    origin_key_for_table(value)
                    for value in options["table_profile"].get("allowed_link_origins", [])
                )
                for item, raw in zip(result["items"], raw_records):
                    self.assertEqual(item["title"], raw[case["title"]])
                    expected_description = raw[case["description"]] if case["description"] else ""
                    self.assertEqual(item["description"], expected_description)
                    self.assertTrue(item.get("source_url"), item)
                    self.assertEqual(item.get("listing_url"), listing_url)
                    self.assertIn(origin_key_for_table(item["source_url"]), allowed_origins)

                    if case["published_date"]:
                        self.assertEqual(
                            item["source_fields"]["wordpress_html_table"]["published_date_display_raw"],
                            raw[case["published_date"]] or None,
                        )
                        self.assertIsNone(item["start_raw"])
                        self.assertIsNone(item["end_raw"])
                    else:
                        self.assertEqual(item["start_raw"], raw[case["start_date"]] or None)
                        self.assertEqual(item["end_raw"], raw[case["end_date"]] or None)
                    checked += 1

        ctc_host = "calcuttatramways.com"
        ctc = get_verified_html_profile(ctc_host)
        self.assertIsNotNone(ctc)
        ctc_options = ctc["reader_options"]
        ctc_listing = ctc["evidence"]["listing_url"]
        ctc_result = discover_listing(
            ctc_listing, lambda url: (200, self.ctc_html),
            link_group_profile=ctc_options["link_group_profile"],
        )
        self.assertEqual(ctc_result["state"], "ITEMS")
        self.assertTrue(ctc_result["pagination_complete"])
        self.assertEqual(len(ctc_result["items"]), 1)

        div_extractor = _IndependentRawDivTextExtractor()
        div_extractor.feed(self.ctc_html)
        title_fragment = "The Company intends to recruit 220 Contractual Bus Drivers"
        expected_container = next(
            text for text in div_extractor.containers if title_fragment in text
        )
        ctc_item = ctc_result["items"][0]
        self.assertEqual(ctc_item["description"], expected_container)
        self.assertTrue(ctc_item.get("source_url"))
        self.assertEqual(ctc_item["listing_url"], ctc_listing)
        self.assertIsNone(ctc_item["start_raw"])
        self.assertIsNone(ctc_item["end_raw"])
        checked += 1

        self.assertEqual(checked, 39)

if __name__ == "__main__": unittest.main(verbosity=2)
