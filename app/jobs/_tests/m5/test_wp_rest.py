"""Offline WP REST reader tests. No network or third-party dependencies."""
import json, pathlib, sys, unittest
from urllib.parse import parse_qs, urlsplit
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wp_rest import discover_rest_root, inspect_api_root, discover_public_types, read_collection, build_stage1_cards
from contract import verify_stage1, build_stage2
API = "https://example.gov.in/wp-json/"
LISTING = "https://example.gov.in/notices/"
def resp(status=200, headers=None, data=None, raw=None):
    return status, headers or {"Content-Type": "application/json"}, raw if raw is not None else json.dumps(data)
def page(url): return int(parse_qs(urlsplit(url).query).get("page", [1])[0])

class DiscoveryTests(unittest.TestCase):
    def test_advertised_api_root(self):
        r = discover_rest_root("https://example.gov.in/", {"Link": '<https://example.gov.in/wp-json/>; rel="https://api.w.org/"'})
        self.assertEqual((r["state"], r["url"]), ("FOUND", API))
    def test_provisional_root_not_claimed_live(self):
        r = discover_rest_root("https://example.gov.in/jobs/")
        self.assertEqual((r["state"], r["url"]), ("PROVISIONAL", API))
    def test_custom_type_uses_rest_base_and_excludes_private(self):
        data = {"job_notice": {"name": "Job Notices", "rest_base": "recruitment-feed", "viewable": True},
                "hidden": {"name": "Hidden", "rest_base": "hidden", "viewable": False}}
        r = discover_public_types(API, lambda u: resp(data=data))
        self.assertEqual(r["types"][0]["rest_base"], "recruitment-feed")
        self.assertEqual(len(r["types"]), 1)
    def test_403_is_restricted_not_empty(self):
        r = discover_public_types(API, lambda u: resp(403, raw="Forbidden"))
        self.assertEqual(r["state"], "REST_RESTRICTED")
    def test_malformed_api_index_is_not_empty(self):
        r = inspect_api_root(API, lambda u: resp(data={"routes": {}}))
        self.assertEqual(r["state"], "MALFORMED_API_INDEX")

class CollectionTests(unittest.TestCase):
    def test_multi_page_and_all_attachments(self):
        p2 = API + "wp/v2/recruitment-feed?per_page=100&page=2"
        first = [{"id": 1, "title": {"rendered": "Recruitment <b>Notice</b>"}, "excerpt": {"rendered": "Apply <em>online</em>"},
                  "content": {"rendered": '<a href="/wp-content/uploads/a.pdf">A</a><a href="/files/b.docx">B</a>'},
                  "date": "2026-11-20T10:00:00", "link": "https://example.gov.in/notices/1/",
                  "_links": {"wp:attachment": [{"href": "/wp-json/wp/v2/media/90"}]}}]
        calls = []
        def fetch(url):
            calls.append(url)
            if page(url) == 1:
                return resp(headers={"X-WP-Total": "2", "X-WP-TotalPages": "2", "Link": f'<{p2}>; rel="next"'}, data=first)
            return resp(headers={"X-WP-Total": "2", "X-WP-TotalPages": "2", "Link": f'<{API}wp/v2/recruitment-feed?page=1>; rel="prev"'}, data=[{"id": 2, "title": {"rendered": "Admit Card"}}])
        r = read_collection(API, "recruitment-feed", fetch, listing_url=LISTING)
        self.assertEqual((r["state"], r["unique_items"], r["duplicates"]), ("ITEMS", 2, 0))
        self.assertTrue(r["pagination_complete"])
        self.assertEqual(calls[1], p2)
        self.assertEqual(r["pages"][0]["capture"]["requested_url"], calls[0])
        self.assertEqual(r["items"][0]["source_page_capture"], r["pages"][0]["capture"])
        self.assertEqual(r["items"][1]["source_page_capture"]["requested_url"], calls[1])
        self.assertEqual(len(r["pages"][0]["capture"]["body_sha256"]), 64)
        self.assertEqual(r["pages"][0]["capture"]["body_encoding"], "utf-8-encoded-text")
        self.assertEqual(r["items"][0]["title"], "Recruitment Notice")
        self.assertEqual(r["items"][0]["description"], "Apply online")
        self.assertEqual(len(r["items"][0]["attachments"]), 2)
        self.assertEqual(len(r["items"][0]["attachment_relations"]), 1)
        self.assertFalse(r["attachment_resolution_complete"])
    def test_empty_collection(self):
        r = read_collection(API, "posts", lambda u: resp(headers={"X-WP-Total": "0", "X-WP-TotalPages": "1"}, data=[]))
        self.assertEqual(r["state"], "EMPTY")
        self.assertTrue(r["pagination_complete"])
    def test_rel_next_chain_completes_without_wp_pagination_headers(self):
        p2 = API + "wp/v2/posts?per_page=100&page=2"
        seen = []
        def fetch(url):
            seen.append(url)
            if page(url) == 1:
                return resp(headers={"Link": f'<{p2}>; rel="next"'}, data=[{"id": 1}])
            return resp(data=[{"id": 2}])
        r = read_collection(API, "posts", fetch)
        self.assertEqual(seen, [API + "wp/v2/posts?per_page=100&page=1", p2])
        self.assertEqual(r["state"], "ITEMS")
        self.assertEqual(r["stop_reason"], "REL_NEXT_CHAIN_EXHAUSTED")
        self.assertEqual(r["pagination_method"], "rel-next-chain")
        self.assertTrue(r["pagination_complete"])
        self.assertEqual(r["unique_items"], 2)

    def test_missing_pagination_metadata_is_partial(self):
        r = read_collection(API, "posts", lambda u: resp(data=[{"id": 1}]))
        self.assertEqual(r["stop_reason"], "PAGINATION_HEADERS_MISSING")
        self.assertFalse(r["pagination_complete"])
    def test_total_pages_without_next_link_is_partial_and_not_guessed(self):
        seen = []
        def fetch(u): seen.append(u); return resp(headers={"X-WP-TotalPages": "2"}, data=[{"id": 1}])
        r = read_collection(API, "posts", fetch)
        self.assertEqual((r["state"], r["stop_reason"], len(seen)), ("PARTIAL", "TOTAL_PAGES_WITHOUT_NEXT_LINK", 1))
    def test_cross_origin_next_is_not_followed(self):
        def fetch(u): return resp(headers={"X-WP-TotalPages": "2", "Link": '<https://evil.example/posts?page=2>; rel="next"'}, data=[{"id": 1}])
        r = read_collection(API, "posts", fetch)
        self.assertEqual((r["state"], r["stop_reason"], r["pages_read"]), ("PARTIAL", "CROSS_ORIGIN_NEXT_LINK", 1))
    def test_duplicate_ids_are_counted(self):
        p2 = API + "wp/v2/posts?per_page=100&page=2"; n = 0
        def fetch(u):
            nonlocal n
            n += 1
            if n == 1: return resp(headers={"X-WP-TotalPages": "2", "Link": f'<{p2}>; rel="next"'}, data=[{"id": 9}])
            return resp(headers={"X-WP-TotalPages": "2"}, data=[{"id": 9}])
        r = read_collection(API, "posts", fetch)
        self.assertEqual((r["unique_items"], r["duplicates"]), (1, 1))
    def test_rest_error_and_bad_shape_are_not_empty(self):
        a = read_collection(API, "posts", lambda u: resp(403, raw="Forbidden"))
        b = read_collection(API, "posts", lambda u: resp(data={"error": "bad shape"}))
        self.assertEqual((a["state"], a["stop_reason"]), ("PARTIAL", "REST_RESTRICTED"))
        self.assertEqual(b["stop_reason"], "MALFORMED_COLLECTION")
    def test_stage1_adapter_preserves_raw_wordpress_record_and_uses_real_contract(self):
        raw_post = {
            "id": 1, "type": "job_notice", "slug": "clerk-recruitment",
            "title": {"rendered": "Recruitment <b>Notice</b>"},
            "excerpt": {"rendered": "Apply <em>online</em>"},
            "content": {"rendered": "<p>Full source notice body</p>"},
            "date": "2026-11-20T10:00:00", "date_gmt": "2026-11-20T04:30:00",
            "modified": "2026-11-21T11:00:00", "link": "https://example.gov.in/notices/1/",
            "_links": {"self": [{"href": "https://example.gov.in/wp-json/wp/v2/job_notice/1"}]}
        }
        result = read_collection(
            API, "job_notice",
            lambda _url: resp(headers={"X-WP-Total": "1", "X-WP-TotalPages": "1"}, data=[raw_post]),
            listing_url=LISTING)
        self.assertEqual(result["state"], "ITEMS")
        self.assertEqual(result["items"][0]["source_fields"]["wordpress_post"]["content"]["rendered"],
                         "<p>Full source notice body</p>")
        cards = build_stage1_cards(result, authority_slug="ex", host="example.gov.in",
                                   capture={"sha256": "abc", "http_status": 200})
        card = cards[0]
        self.assertTrue(verify_stage1(card))
        self.assertEqual(card["title"], "Recruitment Notice")
        self.assertEqual(card["source_fields"]["wordpress_post"]["date"], "2026-11-20T10:00:00")
        self.assertEqual(card["source_fields"]["wordpress_post"]["modified"], "2026-11-21T11:00:00")
        self.assertIsNone(card["dates"]["start_label_raw"])
        self.assertIsNone(card["dates"]["end_label_raw"])
        self.assertEqual(build_stage2(card)["kind"], "application")
        raw_post["date"] = "mutated-after-card-build"
        self.assertEqual(card["source_fields"]["wordpress_post"]["date"], "2026-11-20T10:00:00")
        self.assertEqual(build_stage1_cards({"state": "PARTIAL", "items": []},
                                             authority_slug="x", host="x.gov.in", capture={}), [])


    def test_media_relation_pagination_without_terminal_evidence_is_partial(self):
        raw = [{"id": 8, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/8/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=8"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        calls = []
        resolved = __import__("wp_rest").resolve_attachment_relations(
            result, lambda u: (calls.append(u) or resp(headers={"X-WP-TotalPages": "2"},
                    data=[{"id": 80, "source_url": "https://cdn.example.gov.in/a.pdf"}])))
        self.assertEqual(calls, [API + "wp/v2/media?parent=8"])
        self.assertFalse(resolved["attachment_resolution_complete"])
        self.assertEqual(resolved["state"], "PARTIAL")
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_PAGINATION_INCOMPLETE")


    def test_media_relation_resolves_actual_source_urls(self):
        raw = [{"id": 11, "title": {"rendered": "Notice"},
                "content": {"rendered": '<a href="/wp-content/uploads/direct.pdf">Direct file</a>'},
                "link": "https://example.gov.in/notice/11/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=11"}]}}]
        result = read_collection(API, "job_notice",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        calls = []
        def media_fetch(url):
            calls.append(url)
            return resp(headers={"X-WP-TotalPages": "1"}, data=[{
                "id": 71, "source_url": "https://cdn.example.gov.in/files/signed-notice.pdf",
                "title": {"rendered": "Signed notice"}}])
        from wp_rest import resolve_attachment_relations
        resolved = resolve_attachment_relations(result, media_fetch)
        self.assertTrue(resolved["attachment_resolution_complete"])
        self.assertEqual(len(calls), 1)
        self.assertEqual([x["url"] for x in resolved["items"][0]["attachments"]], [
            "https://example.gov.in/wp-content/uploads/direct.pdf",
            "https://cdn.example.gov.in/files/signed-notice.pdf"])
        self.assertEqual(resolved["items"][0]["attachments"][1]["label"], "Signed notice")
        self.assertEqual(resolved["items"][0]["source_fields"]["wordpress_media_resolution"][0]["reason_code"],
                         "MEDIA_TOTAL_PAGES_REACHED")
        self.assertEqual(len(resolved["items"][0]["source_fields"]["wordpress_media_resolution"][0]["records"]), 1)

    def test_media_relation_http_denial_marks_reader_partial(self):
        raw = [{"id": 12, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/12/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=12"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        calls = []
        from wp_rest import resolve_attachment_relations
        resolved = resolve_attachment_relations(
            result, lambda u: (calls.append(u) or resp(403, raw="Forbidden")))
        self.assertEqual(resolved["state"], "PARTIAL")
        self.assertFalse(resolved["attachment_resolution_complete"])
        self.assertEqual(len(calls), 1)
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_RELATION_HTTP_OR_JSON_ERROR")
        self.assertEqual(resolved["items"][0]["attachments"], [])

    def test_cross_origin_media_relation_is_never_fetched(self):
        raw = [{"id": 13, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/13/",
                "_links": {"wp:attachment": [{"href": "https://evil.example/media/13"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        calls = []
        from wp_rest import resolve_attachment_relations
        resolved = resolve_attachment_relations(result, lambda u: calls.append(u))
        self.assertEqual(calls, [])
        self.assertEqual(resolved["state"], "PARTIAL")
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_RELATION_CROSS_ORIGIN")

    def test_malformed_media_object_without_source_url_is_not_a_file(self):
        raw = [{"id": 14, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/14/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media/14"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        from wp_rest import resolve_attachment_relations
        resolved = resolve_attachment_relations(
            result, lambda u: resp(data={"id": 14, "title": {"rendered": "Notice"}}))
        self.assertEqual(resolved["state"], "PARTIAL")
        self.assertEqual(resolved["items"][0]["attachments"], [])
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_RECORD_MISSING_SOURCE_URL")

    def test_empty_media_relation_is_a_complete_empty_relation(self):
        raw = [{"id": 15, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/15/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=15"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        from wp_rest import resolve_attachment_relations
        resolved = resolve_attachment_relations(result, lambda u: resp(data=[]))
        self.assertTrue(resolved["attachment_resolution_complete"])
        self.assertEqual(resolved["state"], "ITEMS")
        self.assertEqual(resolved["items"][0]["attachments"], [])

    def test_media_relation_pagination_collects_every_page(self):
        raw = [{"id": 16, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/16/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=16"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        p2 = API + "wp/v2/media?parent=16&page=2"
        calls = []
        def media_fetch(url):
            calls.append(url)
            if len(calls) == 1:
                return resp(headers={"X-WP-TotalPages": "2", "Link": f'<{p2}>; rel="next"'}, data=[
                    {"id": 160, "source_url": "https://cdn.example.gov.in/a.pdf"}])
            return resp(headers={"X-WP-TotalPages": "2"}, data=[
                {"id": 161, "source_url": "https://cdn.example.gov.in/b.pdf"}])
        from wp_rest import resolve_attachment_relations
        resolved = resolve_attachment_relations(result, media_fetch)
        self.assertTrue(resolved["attachment_resolution_complete"])
        self.assertEqual(calls, [API + "wp/v2/media?parent=16", p2])
        self.assertEqual(len(resolved["items"][0]["attachments"]), 2)

    def test_unresolved_media_relation_blocks_stage1_publication(self):
        raw = [{"id": 17, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/17/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media/17"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        cards = build_stage1_cards(result, authority_slug="ex", host="example.gov.in",
                                   capture={"http_status": 200, "body_sha256": "a" * 64})
        self.assertEqual(cards, [])


    def test_cross_origin_final_redirect_is_recorded_and_not_parsed(self):
        seen = []
        def fetch(url):
            seen.append(url)
            return 200, {"Content-Type": "application/json"}, json.dumps([{"id": 1}]), "https://evil.example/redirected"
        r = read_collection(API, "posts", fetch, listing_url=LISTING)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertEqual(r["stop_reason"], "REDIRECTED_CROSS_ORIGIN")
        self.assertEqual(len(seen), 1)
        self.assertEqual(r["pages"][0]["capture"]["final_url"], "https://evil.example/redirected")
        self.assertEqual(r["pages"][0]["capture"]["requested_url"], seen[0])

    def test_media_total_pages_is_retained_when_later_page_omits_header(self):
        raw = [{"id": 18, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/18/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=18"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        p2 = API + "wp/v2/media?parent=18&page=2"
        calls = []
        def media_fetch(url):
            calls.append(url)
            if len(calls) == 1:
                return resp(headers={"X-WP-TotalPages": "2", "Link": f'<{p2}>; rel="next"'}, data=[
                    {"id": 180, "source_url": "https://cdn.example.gov.in/a.pdf"}])
            return resp(data=[
                {"id": 181, "source_url": "https://cdn.example.gov.in/b.pdf"}])
        resolved = __import__("wp_rest").resolve_attachment_relations(result, media_fetch)
        self.assertTrue(resolved["attachment_resolution_complete"])
        self.assertEqual(len(resolved["items"][0]["attachments"]), 2)
        self.assertEqual(resolved["items"][0]["source_fields"]["wordpress_media_resolution"][0]["reason_code"],
                         "MEDIA_TOTAL_PAGES_REACHED")

    def test_media_next_link_cannot_exceed_previously_declared_total_pages(self):
        raw = [{"id": 19, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/19/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=19"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        p3 = API + "wp/v2/media?parent=19&page=3"
        calls = []
        def media_fetch(url):
            calls.append(url)
            if len(calls) == 1:
                return resp(headers={"X-WP-TotalPages": "2", "Link": f'<{p3}>; rel="next"'}, data=[
                    {"id": 190, "source_url": "https://cdn.example.gov.in/a.pdf"}])
            return resp(data=[
                {"id": 191, "source_url": "https://cdn.example.gov.in/b.pdf"}])
        resolved = __import__("wp_rest").resolve_attachment_relations(result, media_fetch)
        self.assertFalse(resolved["attachment_resolution_complete"])
        self.assertEqual(resolved["state"], "PARTIAL")
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_PAGE_EXCEEDS_TOTAL")
        self.assertEqual(len(calls), 1)

    def test_empty_media_page_follows_source_next_link(self):
        raw = [{"id": 20, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/20/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=20"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        p2 = API + "wp/v2/media?parent=20&page=2"
        calls = []
        def media_fetch(url):
            calls.append(url)
            if len(calls) == 1:
                return resp(headers={"X-WP-TotalPages": "2", "X-WP-Total": "1",
                                     "Link": f'<{p2}>; rel="next"'}, data=[])
            return resp(headers={"X-WP-TotalPages": "2", "X-WP-Total": "1"},
                        data=[{"id": 201, "source_url": "https://cdn.example.gov.in/late.pdf"}])
        resolved = __import__("wp_rest").resolve_attachment_relations(result, media_fetch)
        self.assertTrue(resolved["attachment_resolution_complete"])
        self.assertEqual(calls, [API + "wp/v2/media?parent=20", p2])
        self.assertEqual(resolved["items"][0]["attachments"][0]["url"],
                         "https://cdn.example.gov.in/late.pdf")

    def test_empty_media_page_with_declared_remaining_pages_is_partial(self):
        raw = [{"id": 21, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/21/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media?parent=21"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        resolved = __import__("wp_rest").resolve_attachment_relations(
            result, lambda u: resp(headers={"X-WP-TotalPages": "2"}, data=[]))
        self.assertFalse(resolved["attachment_resolution_complete"])
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_PAGINATION_INCOMPLETE")

    def test_cross_origin_intermediate_redirect_is_rejected_even_if_final_url_returns(self):
        raw = [{"id": 22, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/22/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media/22"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        calls = []
        def media_fetch(url):
            calls.append(url)
            body = json.dumps({"id": 22, "source_url": "https://cdn.example.gov.in/notice.pdf"})
            return (200, {"Content-Type": "application/json"}, body, url,
                    [url, "https://evil.example/intermediate", url])
        resolved = __import__("wp_rest").resolve_attachment_relations(result, media_fetch)
        self.assertFalse(resolved["attachment_resolution_complete"])
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"],
                         "MEDIA_REDIRECT_CROSS_ORIGIN")
        self.assertEqual(resolved["items"][0]["attachments"], [])
        self.assertEqual(len(calls), 1)

    def test_invalid_api_root_fails_closed_without_network_call(self):
        raw = [{"id": 23, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/23/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media/23"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        result["api_root"] = None
        calls = []
        resolved = __import__("wp_rest").resolve_attachment_relations(result, lambda url: calls.append(url))
        self.assertFalse(resolved["attachment_resolution_complete"])
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"], "INVALID_API_ROOT")
        self.assertEqual(calls, [])

    def test_non_list_existing_attachments_fails_closed_without_exception(self):
        raw = [{"id": 24, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/24/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media/24"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        result["items"][0]["attachments"] = None
        resolved = __import__("wp_rest").resolve_attachment_relations(
            result, lambda url: resp(data={"id": 24, "source_url": "https://cdn.example.gov.in/a.pdf"}))
        self.assertEqual(resolved["state"], "PARTIAL")
        self.assertFalse(resolved["attachment_resolution_complete"])
        self.assertEqual(resolved["attachment_resolution_errors"][0]["reason_code"], "ATTACHMENTS_NOT_A_LIST")

    def test_resolver_does_not_mutate_input_result(self):
        import copy
        raw = [{"id": 25, "title": {"rendered": "Notice"}, "link": "https://example.gov.in/n/25/",
                "_links": {"wp:attachment": [{"href": API + "wp/v2/media/25"}]}}]
        result = read_collection(API, "posts",
            lambda u: resp(headers={"X-WP-TotalPages": "1"}, data=raw), listing_url=LISTING)
        original = copy.deepcopy(result)
        resolved = __import__("wp_rest").resolve_attachment_relations(
            result, lambda url: resp(data={"id": 25, "source_url": "https://cdn.example.gov.in/a.pdf"}))
        self.assertEqual(result, original)
        self.assertEqual(len(resolved["items"][0]["attachments"]), 1)
        self.assertTrue(resolved["attachment_resolution_complete"])


if __name__ == "__main__": unittest.main(verbosity=2)
