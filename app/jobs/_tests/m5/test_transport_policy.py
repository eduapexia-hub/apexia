"""Adversarial offline tests for B2G-5 transport policy primitives."""
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "_watch"))
from transport_policy import (
    PolicyError, SourcePolicy, validate_destination, validate_resolved_addresses,
    validate_redirect_chain, validate_response,
)


POLICY = SourcePolicy(
    source_id="fixture-source",
    hostname="jobs.example.org",
    path_prefixes=("/career/", "/notice"),
    max_body_bytes=32,
    max_redirects=2,
)


class TransportPolicyTests(unittest.TestCase):
    def test_allowlisted_https_path(self):
        self.assertEqual(
            validate_destination("https://jobs.example.org/career/list?page=2", POLICY),
            "https://jobs.example.org/career/list?page=2",
        )

    def test_rejects_http_userinfo_port_fragment_and_wrong_host(self):
        for url in (
            "http://jobs.example.org/career/list",
            "https://user:pass@jobs.example.org/career/list",
            "https://jobs.example.org:8443/career/list",
            "https://jobs.example.org/career/list#frag",
            "https://evil.example/career/list",
            "https://127.0.0.1/career/list",
            "https://jobs.example.org/private",
        ):
            with self.subTest(url=url), self.assertRaises(PolicyError):
                validate_destination(url, POLICY)

    def test_rejects_private_and_mixed_dns_answers(self):
        for addresses in (["127.0.0.1"], ["10.0.0.1"], ["2001:db8::1"], ["8.8.8.8", "192.168.1.1"], []):
            with self.subTest(addresses=addresses), self.assertRaises(PolicyError):
                validate_resolved_addresses(addresses)

    def test_accepts_only_public_dns_answers(self):
        self.assertEqual(validate_resolved_addresses(["8.8.8.8", "1.1.1.1"]), ("1.1.1.1", "8.8.8.8"))

    def test_redirect_chain_revalidates_every_hop_and_bound(self):
        self.assertEqual(len(validate_redirect_chain(
            "https://jobs.example.org/career/list",
            ["https://jobs.example.org/notice/one"], POLICY)), 2)
        with self.assertRaises(PolicyError):
            validate_redirect_chain("https://jobs.example.org/career/list",
                                   ["https://evil.example/notice"], POLICY)
        with self.assertRaises(PolicyError):
            validate_redirect_chain("https://jobs.example.org/career/list",
                                   ["https://jobs.example.org/notice/1",
                                    "https://jobs.example.org/notice/2",
                                    "https://jobs.example.org/notice/3"], POLICY)

    def test_policy_rejects_ambiguous_hosts_and_traversal_scopes(self):
        for hostname in ("127.0.0.1", "jobs.example.org:443", "jobs.example.org/path",
                         "bad host.example", "https://jobs.example.org"):
            with self.subTest(hostname=hostname), self.assertRaises(PolicyError):
                SourcePolicy("source", hostname, ("/career/",))
        for prefix in ("/career/../admin", "/career/%2e%2e/admin",
                       "/career/%252e%252e/admin", "/career/%25252525252e%25252525252e/admin",
                       "/career%252f..%252fadmin", "career/"):
            with self.subTest(prefix=prefix), self.assertRaises(PolicyError):
                SourcePolicy("source", "jobs.example.org", (prefix,))

    def test_destination_rejects_encoded_traversal_separators_and_backslashes(self):
        # Includes a six-layer encoding that must fail closed after the decoder bound.
        for url in (
            "https://jobs.example.org/career/../admin",
            "https://jobs.example.org/career/%2e%2e/admin",
            "https://jobs.example.org/career%2f..%2fadmin",
            "https://jobs.example.org\\\\@evil.example/career/list",
            "https://jobs.example.org/career/list%5c..%5cadmin",
            "https://jobs.example.org/career/%252e%252e/admin",
            "https://jobs.example.org/career/%25252525252e%25252525252e/admin",
            "https://jobs.example.org/career%252f..%252fadmin",
            "https://jobs.example.org/career/list%255c..%255cadmin",
            "https://jobs.example.org:443/career/list#fragment",
        ):
            with self.subTest(url=url), self.assertRaises(PolicyError):
                validate_destination(url, POLICY)

    def test_idna_hostname_and_default_port_are_canonicalized(self):
        policy = SourcePolicy("unicode-source", "bücher.example", ("/career/",))
        self.assertEqual(policy.hostname, "xn--bcher-kva.example")
        self.assertEqual(
            validate_destination("https://xn--bcher-kva.example:443/career/list", policy),
            "https://xn--bcher-kva.example/career/list",
        )

    def test_dns_and_redirect_inputs_are_bounded_and_loops_rejected(self):
        for value in ("8.8.8.8", None, []):
            with self.subTest(value=value), self.assertRaises(PolicyError):
                validate_resolved_addresses(value)
        with self.assertRaises(PolicyError):
            validate_redirect_chain("https://jobs.example.org/career/list",
                                    ["https://jobs.example.org/career/list"], POLICY)
        with self.assertRaises(PolicyError):
            validate_redirect_chain("https://jobs.example.org/career/list", "not-a-list", POLICY)

    def test_body_and_mime_bounds(self):
        self.assertEqual(validate_response(b"ok", "text/html; charset=utf-8", POLICY), b"ok")
        with self.assertRaises(PolicyError):
            validate_response(b"x" * 33, "text/html", POLICY)
        with self.assertRaises(PolicyError):
            validate_response(b"ok", "application/octet-stream", POLICY)
        with self.assertRaises(PolicyError):
            validate_response("text", "text/html", POLICY)
        with self.assertRaises(PolicyError):
            validate_response(b"ok", "text/html\\r\\nX-Evil: yes", POLICY)


if __name__ == "__main__":
    unittest.main()
