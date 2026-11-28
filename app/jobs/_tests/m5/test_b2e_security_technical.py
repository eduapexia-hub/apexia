"""B2-E security regression tests for M5 reader boundaries. Offline and deterministic."""
import pathlib
import sys
import unittest
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from family_reader import build_cards
from wp_dispatch import _valid_http_url
from wp_html import discover_listing
from wp_rest import discover_rest_root, discover_public_types, inspect_api_root, read_collection
LISTING = "https://example.gov.in/notices/"
API = "https://example.gov.in/wp-json/"
HTML = '<article><h2 class="entry-title">Notice</h2></article><nav class="pagination"><span>1</span></nav>'

class URLBoundaryTests(unittest.TestCase):
    def test_shared_publication_gate_rejects_embedded_credentials(self):
        result = {"state":"ITEMS","pagination_complete":True,"listing_url":LISTING,"items":[
            {"title":"Notice","source_url":"https://user:pass@example.gov.in/n/1/","attachments":[],"source_fields":{}}]}
        out = build_cards(result,authority_slug="example",host="example.gov.in",capture={"http_status":200,"body_sha256":"a"*64})
        self.assertEqual(out["reason_code"],"ATOMIC_BATCH_REJECTED")
        self.assertEqual(out["emitted_count"],0)
        self.assertEqual(out["rejected_items"][0]["reason_code"],"INVALID_SOURCE_URL")

    def test_shared_publication_gate_rejects_malformed_port(self):
        result = {"state":"ITEMS","pagination_complete":True,"listing_url":LISTING,"items":[
            {"title":"Notice","source_url":"https://example.gov.in:bad/n/1/","attachments":[],"source_fields":{}}]}
        out = build_cards(result,authority_slug="example",host="example.gov.in",capture={"http_status":200,"body_sha256":"a"*64})
        self.assertEqual(out["rejected_items"][0]["reason_code"],"INVALID_SOURCE_URL")

    def test_dispatcher_rejects_credential_and_malformed_port_urls(self):
        self.assertFalse(_valid_http_url("https://user:pass@example.gov.in/wp-json/"))
        self.assertFalse(_valid_http_url("https://example.gov.in:bad/wp-json/"))
        self.assertTrue(_valid_http_url(API))

    def test_rest_root_discovery_rejects_credential_home_without_probing(self):
        self.assertEqual(discover_rest_root("https://user:pass@example.gov.in/")["state"],"INVALID_HOME_URL")

    def test_api_index_and_types_reject_credential_roots_without_fetch(self):
        calls=[]; bad="https://user:pass@example.gov.in/wp-json/"
        self.assertEqual(inspect_api_root(bad,lambda url:calls.append(url))["state"],"INVALID_API_ROOT")
        self.assertEqual(discover_public_types(bad,lambda url:calls.append(url))["state"],"INVALID_API_ROOT")
        self.assertEqual(calls,[])

    def test_rest_base_rejects_path_traversal_before_fetch(self):
        calls=[]
        with self.assertRaises(ValueError): read_collection(API,"../admin",lambda url:calls.append(url),listing_url=LISTING)
        with self.assertRaises(ValueError): read_collection(API,"posts?context=edit",lambda url:calls.append(url),listing_url=LISTING)
        self.assertEqual(calls,[])

    def test_rest_reader_rejects_cross_origin_intermediate_redirect_even_if_final_returns(self):
        calls=[]
        def fetch(url):
            calls.append(url)
            return (200,{"X-WP-TotalPages":"1"},'[{"id":1,"title":{"rendered":"must not parse"}}]',url,[url,"https://evil.example/hop",url])
        out=read_collection(API,"posts",fetch,listing_url=LISTING)
        self.assertEqual(out["state"],"PARTIAL")
        self.assertEqual(out["stop_reason"],"REDIRECTED_CROSS_ORIGIN")
        self.assertEqual(out["items"],[])
        self.assertEqual(len(calls),1)

class HtmlBoundaryTests(unittest.TestCase):
    def test_html_reader_rejects_credential_start_url_without_fetch(self):
        calls=[]
        out=discover_listing("https://user:pass@example.gov.in/notices/",lambda url:calls.append(url) or (200,HTML))
        self.assertEqual(out["state"],"PARTIAL")
        self.assertEqual(out["stop_reason"],"INVALID_START_URL")
        self.assertEqual(calls,[])

    def test_html_reader_rejects_cross_origin_intermediate_redirect(self):
        calls=[]
        def fetch(url):
            calls.append(url)
            return (200,{},HTML,url,[url,"https://evil.example/hop",url])
        out=discover_listing(LISTING,fetch)
        self.assertEqual(out["state"],"PARTIAL")
        self.assertEqual(out["stop_reason"],"REDIRECTED_CROSS_ORIGIN")
        self.assertEqual(out["items"],[])
        self.assertEqual(len(calls),1)

    def test_html_fetch_exception_does_not_echo_exception_message(self):
        out=discover_listing(LISTING,lambda url:(_ for _ in ()).throw(RuntimeError("token=TOPSECRET")))
        self.assertNotIn("TOPSECRET",repr(out))
        self.assertEqual(out["pages"][0]["reason"],"RuntimeError")

    def test_rest_fetch_exception_does_not_echo_exception_message(self):
        out=inspect_api_root(API,lambda url:(_ for _ in ()).throw(RuntimeError("token=TOPSECRET")))
        self.assertNotIn("TOPSECRET",repr(out))
        self.assertEqual(out["reason"],"RuntimeError")

if __name__ == "__main__": unittest.main(verbosity=2)
