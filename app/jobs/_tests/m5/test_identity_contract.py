"""Offline adversarial tests for B2G-5 stable identity and completeness contract."""
import hashlib
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "_watch"))
from identity_contract import (
    IdentityError, PollState, canonical_source_url, source_identity,
    item_identity, revision_hash, capture_identity, capture_identity_from_record, validate_poll,
)


class IdentityContractTests(unittest.TestCase):
    @staticmethod
    def digest(label):
        return hashlib.sha256(label.encode("utf-8")).hexdigest()

    def test_source_identity_requires_registry_key_and_is_deterministic(self):
        a = source_identity("wbpsc-notice-feed", "WBPSC.GOV.IN")
        b = source_identity("wbpsc-notice-feed", "wbpsc.gov.in.")
        self.assertEqual(a.value, b.value)
        self.assertEqual(a.confidence, "registry")
        with self.assertRaises(IdentityError):
            source_identity("", "wbpsc.gov.in")
        for bad_host in ("https://wbpsc.gov.in/path", "wbpsc.gov.in:443", "user@host.gov.in", "bad host"):
            with self.subTest(host=bad_host), self.assertRaises(IdentityError):
                source_identity("wbpsc-notice-feed", bad_host)

    def test_url_canonicalization_is_conservative_and_stable(self):
        self.assertEqual(canonical_source_url("HTTPS://Example.org:443/path?q=2#section"),
                         "https://example.org/path?q=2")
        self.assertNotEqual(canonical_source_url("https://example.org/path?q=1"),
                            canonical_source_url("https://example.org/path?q=2"))
        self.assertEqual(canonical_source_url("https://[2001:0db8::1]:443/a"),
                         "https://[2001:db8::1]/a")
        self.assertEqual(canonical_source_url("https://example.org:0/a"),
                         "https://example.org:0/a")
        for bad in ("https://user:pw@example.org/a", "/relative/path", "https://example.org:bad/a"):
            with self.subTest(url=bad), self.assertRaises(IdentityError):
                canonical_source_url(bad)

    def test_detail_url_item_identity_stable_but_source_scoped(self):
        source = source_identity("source-a", "a.example").value
        same = item_identity(source, detail_url="https://a.example/n/1#top")
        again = item_identity(source, detail_url="https://A.EXAMPLE:443/n/1")
        other = item_identity(source_identity("source-b", "a.example").value,
                              detail_url="https://a.example/n/1")
        self.assertEqual(same.value, again.value)
        self.assertNotEqual(same.value, other.value)
        self.assertEqual(same.confidence, "strong")

    def test_listing_key_and_provisional_fallback_disclose_quality(self):
        source = source_identity("source-a", "a.example").value
        strong = item_identity(source, listing_url="https://a.example/list",
                               source_item_key="row-17")
        weak = item_identity(source, title="  Notice   17 ", date_label=" 12/12/2026 ")
        self.assertEqual(strong.confidence, "strong")
        self.assertEqual(weak.confidence, "provisional")
        self.assertEqual(weak.value, item_identity(source, title="Notice 17",
                                                  date_label="12/12/2026").value)
        with self.assertRaises(IdentityError):
            item_identity(source)
        for kwargs in ({"listing_url": "https://a.example/list", "source_item_key": "  "},
                       {"listing_url": " ", "source_item_key": "x"},
                       {"title": 12}):
            with self.subTest(kwargs=kwargs), self.assertRaises(IdentityError):
                item_identity(source, **kwargs)

    def test_revision_hash_deterministic_and_sensitive_to_payload(self):
        self.assertEqual(revision_hash({"title": "x", "url": "u"}),
                         revision_hash({"url": "u", "title": "x"}))
        self.assertNotEqual(revision_hash({"title": "x"}), revision_hash({"title": "y"}))
        with self.assertRaises(IdentityError):
            revision_hash({"n": float("nan")})

    def test_capture_key_includes_timestamp_and_response_digest(self):
        a = capture_identity("src", "https://a.example/p", "2026-12-06T00:00:00Z", self.digest("body-a"))
        b = capture_identity("src", "https://a.example/p", "2026-12-06T00:00:01Z", self.digest("body-a"))
        c = capture_identity("src", "https://a.example/p", "2026-12-06T00:00:00Z", self.digest("body-b"))
        self.assertEqual(a, capture_identity("src", "https://A.EXAMPLE:443/p",
                                             "2026-12-06T00:00:00Z", self.digest("body-a")))
        self.assertNotEqual(a, b)
        self.assertNotEqual(a, c)
        with self.assertRaises(IdentityError):
            capture_identity("src", "https://a.example/p", "2026-12-06T00:00:00Z", "not-a-sha256")

    def test_capture_identity_adapts_existing_m5_source_capture_record(self):
        record = {
            "requested_url": "https://a.example/list",
            "captured_at": "2026-12-06T00:00:00Z",
            "body_sha256": "a" * 64,
        }
        expected = capture_identity("src", record["requested_url"],
                                    record["captured_at"], record["body_sha256"])
        self.assertEqual(capture_identity_from_record("src", record), expected)
        for invalid in ({}, {**record, "body_sha256": "not-a-sha256"}):
            with self.subTest(invalid=invalid), self.assertRaises(IdentityError):
                capture_identity_from_record("src", invalid)

    def test_complete_and_incomplete_poll_contract(self):
        self.assertEqual(validate_poll(PollState.COMPLETE_ITEMS, 2), PollState.COMPLETE_ITEMS)
        self.assertEqual(validate_poll(PollState.COMPLETE_EMPTY, 0), PollState.COMPLETE_EMPTY)
        self.assertEqual(validate_poll(PollState.FETCH_ERROR, 0), PollState.FETCH_ERROR)
        self.assertEqual(validate_poll(PollState.BLOCKED_ROBOTS, 0), PollState.BLOCKED_ROBOTS)
        for state, count in ((PollState.COMPLETE_ITEMS, 0), (PollState.COMPLETE_EMPTY, 1),
                             (PollState.PARTIAL, 1), ("UNKNOWN", 0), (PollState.PARTIAL, -1),
                             (PollState.PARTIAL, True), ([], 0)):
            with self.subTest(state=state, count=count), self.assertRaises(IdentityError):
                validate_poll(state, count)


if __name__ == "__main__":
    unittest.main()
