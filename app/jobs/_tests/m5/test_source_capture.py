"""Deterministic unit tests for M5 response capture metadata."""
import pathlib, sys, unittest
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from source_capture import build_capture_record, unpack_fetch_response

class SourceCaptureTests(unittest.TestCase):
    def test_bytes_body_uses_exact_sha256_and_length(self):
        r = build_capture_record("https://example.gov.in/a", 200,
                                 {"Content-Type": "text/html"}, b"hello",
                                 captured_at="2026-11-25T10:00:00Z")
        self.assertEqual(r["body_sha256"], "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824")
        self.assertEqual(r["body_length_bytes"], 5)
        self.assertEqual(r["body_encoding"], "bytes")
        self.assertEqual(r["captured_at"], "2026-11-25T10:00:00Z")
        self.assertEqual(r["capture_clock"], "caller-supplied")

    def test_text_body_is_explicitly_labelled_as_utf8_encoding(self):
        r = build_capture_record("https://example.gov.in/a", 200, {}, "hello",
                                 captured_at="fixed")
        self.assertEqual(r["body_sha256"], "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824")
        self.assertEqual(r["body_encoding"], "utf-8-encoded-text")
        self.assertEqual(r["body_length_bytes"], 5)

    def test_sensitive_headers_are_never_retained(self):
        r = build_capture_record("https://example.gov.in/a", 200, {
            "Authorization": "Bearer secret", "Cookie": "session=secret",
            "Set-Cookie": "session=secret", "Content-Type": "application/json",
            "ETag": '"safe"', "Link": "</page/2>; rel=next"}, b"{}")
        self.assertEqual(r["headers"], {"content-type": "application/json",
                                        "etag": '"safe"',
                                        "link": "</page/2>; rel=next"})
        rendered = repr(r)
        self.assertNotIn("secret", rendered)

    def test_final_url_is_null_when_fetcher_did_not_supply_it(self):
        r = build_capture_record("https://example.gov.in/a", 200, {}, b"x")
        self.assertIsNone(r["final_url"])
        self.assertEqual(r["redirect_chain"], [])

    def test_supplied_redirect_metadata_is_preserved_without_inference(self):
        r = build_capture_record("https://example.gov.in/a", 200, {}, b"x",
                                 final_url="https://www.example.gov.in/a",
                                 redirect_chain=["https://example.gov.in/a",
                                                 "https://www.example.gov.in/a"])
        self.assertEqual(r["final_url"], "https://www.example.gov.in/a")
        self.assertEqual(len(r["redirect_chain"]), 2)


    def test_fetch_tuple_normalizer_supports_html_and_rest_shapes(self):
        self.assertEqual(unpack_fetch_response((200, "<html/>")),
                         (200, {}, "<html/>", None, []))
        self.assertEqual(unpack_fetch_response((200, {"Content-Type": "application/json"}, b"{}")),
                         (200, {"Content-Type": "application/json"}, b"{}", None, []))
        self.assertEqual(unpack_fetch_response((200, {}, b"{}", "https://example.gov.in/final")),
                         (200, {}, b"{}", "https://example.gov.in/final", []))
        self.assertEqual(unpack_fetch_response((200, {}, b"{}", "https://example.gov.in/final",
                                               ["https://example.gov.in/start"])),
                         (200, {}, b"{}", "https://example.gov.in/final",
                          ["https://example.gov.in/start"]))

    def test_fetch_tuple_normalizer_rejects_ambiguous_shapes(self):
        with self.assertRaises(ValueError):
            unpack_fetch_response((200, {}, b"", None, [], "unexpected"))

if __name__ == "__main__": unittest.main(verbosity=2)
