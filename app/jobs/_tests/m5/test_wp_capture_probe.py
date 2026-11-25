import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wp_capture_probe import (  # noqa: E402
    ASSIGNMENTS, advertises_wp_types, origin_key, robots_decision, safe_headers, same_origin,
    summarize_wp_types
)


class ProbeConfigurationTests(unittest.TestCase):
    def test_exactly_seven_wordpress_assignments(self):
        self.assertEqual(len(ASSIGNMENTS), 7)
        self.assertEqual(
            [a["id"] for a in ASSIGNMENTS],
            ["M5-FA-002", "M5-FA-006", "M5-FA-032", "M5-FA-037",
             "M5-FA-041", "M5-FA-049", "M5-FA-060"],
        )

    def test_every_researched_route_matches_its_recorded_origin(self):
        for assignment in ASSIGNMENTS:
            for route in assignment["routes"]:
                self.assertTrue(same_origin(route["url"], assignment["root_url"]),
                                (assignment["id"], route["url"]))

    def test_all_assignment_hosts_are_unique(self):
        hosts = [a["host"] for a in ASSIGNMENTS]
        self.assertEqual(len(hosts), len(set(hosts)))


class OriginAndHeaderTests(unittest.TestCase):
    def test_default_https_port_matches_explicit_443(self):
        self.assertTrue(same_origin("https://example.gov.in/a", "https://example.gov.in:443/"))

    def test_different_scheme_or_port_is_not_same_origin(self):
        self.assertFalse(same_origin("http://example.gov.in/a", "https://example.gov.in/a"))
        self.assertFalse(same_origin("https://example.gov.in:8443/a", "https://example.gov.in/a"))

    def test_embedded_credentials_are_rejected(self):
        self.assertIsNone(origin_key("https://user:pass@example.gov.in/path"))
        self.assertFalse(same_origin("https://user@example.gov.in/path", "https://example.gov.in/"))

    def test_sensitive_headers_are_not_captured(self):
        safe = safe_headers({
            "Content-Type": "text/html",
            "ETag": '"abc"',
            "Set-Cookie": "session=secret",
            "Cookie": "session=secret",
            "Authorization": "Bearer secret",
            "X-WP-TotalPages": "2",
        })
        self.assertEqual(safe, {
            "content-type": "text/html",
            "etag": '"abc"',
            "x-wp-totalpages": "2",
        })


class RobotsTests(unittest.TestCase):
    def test_robots_404_means_no_robots_rules(self):
        allowed, reason, delay = robots_decision(404, None, "https://example.gov.in/robots.txt",
                                                  "https://example.gov.in/notices/")
        self.assertTrue(allowed)
        self.assertEqual(reason, "ROBOTS_NOT_FOUND_NO_RULES")
        self.assertIsNone(delay)

    def test_robots_403_fails_closed(self):
        allowed, reason, delay = robots_decision(403, b"", "https://example.gov.in/robots.txt",
                                                  "https://example.gov.in/notices/")
        self.assertFalse(allowed)
        self.assertEqual(reason, "ROBOTS_HTTP_DENIED")
        self.assertIsNone(delay)

    def test_robots_fetch_error_is_unknown_and_fails_closed(self):
        allowed, reason, delay = robots_decision(503, None, "https://example.gov.in/robots.txt",
                                                  "https://example.gov.in/notices/")
        self.assertIsNone(allowed)
        self.assertEqual(reason, "ROBOTS_UNAVAILABLE")
        self.assertIsNone(delay)

    def test_robots_disallow_is_respected(self):
        body = b"User-agent: *\nDisallow: /private/\nAllow: /notices/\n"
        allowed, reason, delay = robots_decision(200, body, "https://example.gov.in/robots.txt",
                                                  "https://example.gov.in/private/secret")
        self.assertFalse(allowed)
        self.assertEqual(reason, "ROBOTS_RULE_CHECKED")

    def test_robots_allow_rule_is_respected(self):
        body = b"User-agent: *\nDisallow: /private/\nAllow: /notices/\n"
        allowed, reason, delay = robots_decision(200, body, "https://example.gov.in/robots.txt",
                                                  "https://example.gov.in/notices/")
        self.assertTrue(allowed)
        self.assertEqual(reason, "ROBOTS_RULE_CHECKED")

    def test_crawl_delay_is_returned_and_can_be_honoured(self):
        body = b"User-agent: *\nCrawl-delay: 3\nAllow: /\n"
        allowed, reason, delay = robots_decision(200, body, "https://example.gov.in/robots.txt",
                                                  "https://example.gov.in/notices/")
        self.assertTrue(allowed)
        self.assertEqual(delay, 3)


class WordPressDiscoveryTests(unittest.TestCase):
    def test_types_endpoint_must_be_advertised(self):
        self.assertTrue(advertises_wp_types({"routes": {"/wp/v2/types": {}}}))
        self.assertTrue(advertises_wp_types({"namespaces": ["wp/v2"]}))
        self.assertFalse(advertises_wp_types({"routes": {"/wp/v2/posts": {}}}))
        self.assertFalse(advertises_wp_types({"namespaces": ["wp/v1"]}))
        self.assertFalse(advertises_wp_types(None))

    def test_types_summary_does_not_require_fields_absent_from_view_response(self):
        data = {
            "post": {"name": "Posts", "rest_base": "posts", "rest_namespace": "wp/v2",
                     "_links": {"wp:items": [{"href": "https://example.gov.in/wp-json/wp/v2/posts"}]}},
            "busroute": {"name": "Bus Route", "rest_base": "busroute", "rest_namespace": "wp/v2"},
            "internal": {"name": "Private", "rest_base": "private", "rest_namespace": "private/v1"},
            "no-base": {"name": "No REST base", "rest_namespace": "wp/v2"},
        }
        summary = summarize_wp_types(data)
        self.assertEqual(summary["parse_state"], "PARSED")
        self.assertEqual(summary["types_returned"], 2)
        self.assertEqual([x["slug"] for x in summary["types"]], ["busroute", "post"])
        self.assertEqual(summary["types"][1]["items_route_from_response"],
                         "https://example.gov.in/wp-json/wp/v2/posts")
        self.assertNotIn("public", summary["types"][0])
        self.assertIn("not proof", summary["interpretation"])

    def test_types_summary_reports_empty_valid_object_as_parsed(self):
        self.assertEqual(summarize_wp_types({})["parse_state"], "PARSED")
        self.assertEqual(summarize_wp_types({})["types_returned"], 0)

    def test_types_summary_rejects_non_object(self):
        self.assertEqual(summarize_wp_types([])["parse_state"], "MALFORMED_TYPES_OBJECT")


if __name__ == "__main__":
    unittest.main(verbosity=2)
