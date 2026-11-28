import pathlib
import sys
import tempfile
import unittest
from urllib.parse import urlsplit

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from b2_session46_alipurduar_capture import ASSIGNMENT, build_assignment, run

class Session46AlipurduarCaptureTests(unittest.TestCase):
    def test_assignment_is_exact_https_same_host_route(self):
        assignment = build_assignment()
        self.assertEqual(assignment["id"], "M5-FA-001")
        self.assertEqual(assignment["host"], "alipurduar.gov.in")
        self.assertEqual(assignment["root_url"], "https://alipurduar.gov.in/")
        self.assertEqual(assignment["routes"][0]["url"], "https://alipurduar.gov.in/notice_category/recruitment/")
        self.assertEqual(urlsplit(assignment["routes"][0]["url"]).hostname, assignment["host"])

    def test_capture_is_robots_first_and_disables_wordpress_probes(self):
        class FakeRunner:
            def __init__(self, output_dir):
                self.requests = 2
                self.calls = []
            def capture_host(self, assignment, *, probe_wordpress=True):
                self.calls.append((assignment, probe_wordpress))
                return {
                    "assignment_id": assignment["id"],
                    "slug": assignment["slug"],
                    "canonical_host_from_register": assignment["host"],
                    "root_url": assignment["root_url"],
                    "identity_warning": assignment["identity_warning"],
                    "robots": {"state": "FETCHED", "http_status": 404},
                    "routes": [{"route_id": "p4-recruitment-route", "url": assignment["routes"][0]["url"], "state": "FETCHED", "http_status": 200}],
                    "wordpress_api_index": None,
                    "wordpress_rest_types": None,
                }
        with tempfile.TemporaryDirectory() as directory:
            box = {}
            def factory(output_dir):
                box["runner"] = FakeRunner(output_dir)
                return box["runner"]
            result = run(pathlib.Path(directory), runner_class=factory)
            runner = box["runner"]
            self.assertEqual(len(runner.calls), 1)
            self.assertIs(runner.calls[0][1], False)
            self.assertEqual(result["wordpress_api_probes"], "DISABLED")
            self.assertEqual(result["canonical_or_assignment_changes"], "NONE")
            self.assertEqual(result["assignments"][0]["routes"][0]["http_status"], 200)
            self.assertTrue((pathlib.Path(directory) / "manifest.json").is_file())
            self.assertTrue((pathlib.Path(directory) / "README.md").is_file())

    def test_unsafe_scheme_or_host_is_rejected(self):
        original = ASSIGNMENT["routes"][0]["url"]
        try:
            ASSIGNMENT["routes"][0]["url"] = original.replace("https://", "http://", 1)
            with self.assertRaises(ValueError):
                build_assignment()
            ASSIGNMENT["routes"][0]["url"] = original.replace("alipurduar.gov.in", "external.example", 1)
            with self.assertRaises(ValueError):
                build_assignment()
        finally:
            ASSIGNMENT["routes"][0]["url"] = original

if __name__ == "__main__":
    unittest.main(verbosity=2)
