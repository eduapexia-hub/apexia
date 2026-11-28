import pathlib
import sys
import tempfile
import unittest
from urllib.parse import urlsplit

ROOT = pathlib.Path(__file__).resolve().parents[4]
FIXTURES = ROOT / "app/jobs/_tests/m5/fixtures"
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from b2_session47_bankura_pagination_capture import ASSIGNMENT, build_assignment, run, fixture_observation
from reader_table import read_listing
from wp_capture_probe import robots_decision

class Session47BankuraPaginationTests(unittest.TestCase):
    def test_exact_same_origin_page1_and_page2_routes(self):
        assignment = build_assignment()
        self.assertEqual(assignment["id"], "M5-FA-003")
        self.assertEqual(assignment["host"], "bankura.gov.in")
        self.assertEqual([r["url"] for r in assignment["routes"]], [
            "https://bankura.gov.in/notice_category/recruitment/",
            "https://bankura.gov.in/notice_category/recruitment/page/2/",
        ])
        self.assertTrue(all(urlsplit(r["url"]).hostname == assignment["host"] for r in assignment["routes"]))

    def test_cached_page1_and_page2_are_not_equivalent(self):
        page1 = (FIXTURES / "s3waas_bankura_recruitment.html").read_text(encoding="utf-8", errors="replace")
        page2 = (FIXTURES / "s3waas_bankura_recruitment_page2.html").read_text(encoding="utf-8", errors="replace")
        first = read_listing(page1, ASSIGNMENT["routes"][0]["url"])
        second = read_listing(page2, ASSIGNMENT["routes"][1]["url"])
        self.assertEqual(first["state"], "ITEMS")
        self.assertEqual(len(first["items"]), 4)
        self.assertEqual(second["state"], "EMPTY")
        self.assertEqual(second["reason"], "site states no notice matches this category")
        self.assertEqual(second["items"], [])
        self.assertIn("no notice matched this category", page2.lower())
        self.assertRegex(page1, r"Page - 1\\s+of 42")
        self.assertIn("https://bankura.gov.in/notice_category/recruitment/page/2/", page1)
        self.assertNotIn('class="pegination"', page2)

    def test_cached_fixture_hashes_and_page_observations_are_recorded(self):
        one = fixture_observation("s3waas_bankura_recruitment.html", ASSIGNMENT["routes"][0]["url"])
        two = fixture_observation("s3waas_bankura_recruitment_page2.html", ASSIGNMENT["routes"][1]["url"])
        self.assertEqual(one["reader_state"], "ITEMS")
        self.assertEqual(one["reader_items"], 4)
        self.assertEqual(one["page_label"], "Page - 1                    of 42")
        self.assertTrue(one["pagination_control_present"])
        self.assertEqual(two["reader_state"], "EMPTY")
        self.assertEqual(two["reader_reason"], "site states no notice matches this category")
        self.assertEqual(two["reader_items"], 0)
        self.assertFalse(two["pagination_control_present"])
        self.assertEqual(len(one["sha256"]), 64)
        self.assertEqual(len(two["sha256"]), 64)

    def test_capture_is_robots_first_and_disables_wordpress_probes(self):
        class FakeRunner:
            def __init__(self, output_dir):
                self.requests = 3
                self.calls = []
            def capture_host(self, assignment, *, probe_wordpress=True):
                self.calls.append((assignment, probe_wordpress))
                return {
                    "assignment_id": assignment["id"], "slug": assignment["slug"],
                    "canonical_host_from_register": assignment["host"], "root_url": assignment["root_url"],
                    "identity_warning": assignment["identity_warning"],
                    "robots": {"state": "FETCHED", "http_status": 404},
                    "routes": [
                        {"route_id": "p4-recruitment-page-1", "url": assignment["routes"][0]["url"], "state": "FETCHED", "http_status": 200},
                        {"route_id": "p4-recruitment-page-2", "url": assignment["routes"][1]["url"], "state": "FETCHED", "http_status": 200},
                    ],
                    "wordpress_api_index": None, "wordpress_rest_types": None,
                }
        with tempfile.TemporaryDirectory() as directory:
            box = {}
            def factory(output_dir):
                box["runner"] = FakeRunner(output_dir)
                return box["runner"]
            result = run(pathlib.Path(directory), runner_class=factory)
            self.assertEqual(len(box["runner"].calls), 1)
            self.assertIs(box["runner"].calls[0][1], False)
            self.assertEqual(result["wordpress_api_probes"], "DISABLED")
            self.assertEqual(result["canonical_or_assignment_changes"], "NONE")
            self.assertEqual(len(result["cached_fixture_observations"]), 2)
            self.assertTrue((pathlib.Path(directory) / "manifest.json").is_file())

    def test_http_204_robots_is_unknown_and_fails_closed(self):
        allowed, reason, delay = robots_decision(
            204, b"", "https://bankura.gov.in/robots.txt",
            "https://bankura.gov.in/notice_category/recruitment/"
        )
        self.assertIsNone(allowed)
        self.assertEqual(reason, "ROBOTS_UNAVAILABLE")
        self.assertIsNone(delay)

    def test_unsafe_host_or_scheme_is_rejected(self):
        original = [r["url"] for r in ASSIGNMENT["routes"]]
        with self.assertRaises(ValueError):
            build_assignment([original[0].replace("https://", "http://", 1), original[1]])
        with self.assertRaises(ValueError):
            build_assignment([original[0], original[1].replace("bankura.gov.in", "external.example", 1)])

if __name__ == "__main__":
    unittest.main(verbosity=2)
