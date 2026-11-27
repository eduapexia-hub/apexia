import json
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from b2_session39_wbsetcl_capture import build_assignment, run

class B2Session39WBSETCLCaptureTests(unittest.TestCase):
    def test_exact_first_party_routes_are_https_and_same_origin(self):
        assignment = build_assignment()
        self.assertEqual(assignment["id"], "M5-FA-055")
        self.assertEqual(assignment["host"], "wbsetcl.in")
        self.assertEqual(assignment["root_url"], "https://www.wbsetcl.in/")
        self.assertEqual([r["id"] for r in assignment["routes"]], [
            "career-listing", "rec-2026-04-notification"
        ])
        self.assertTrue(all(r["url"].startswith("https://www.wbsetcl.in/") for r in assignment["routes"]))
        self.assertFalse(any("digialm" in r["url"].lower() for r in assignment["routes"]))

    def test_capture_uses_robots_first_runner_without_wordpress_probe(self):
        class FakeRunner:
            def __init__(self, output_dir):
                self.calls = []
            def capture_host(self, assignment, *, probe_wordpress=True):
                self.calls.append((assignment, probe_wordpress))
                return {
                    "assignment_id": assignment["id"],
                    "slug": assignment["slug"],
                    "canonical_host_from_register": assignment["host"],
                    "root_url": assignment["root_url"],
                    "identity_warning": assignment["identity_warning"],
                    "robots": {"http_status": 404, "state": "HTTP_ERROR"},
                    "routes": [
                        {"route_id": "career-listing", "state": "FETCHED", "http_status": 200},
                        {"route_id": "rec-2026-04-notification", "state": "FETCHED", "http_status": 200},
                    ],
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
            self.assertEqual(len(result["capture"]["routes"]), 2)
            self.assertEqual(result["canonical_or_assignment_changes"], "NONE")
            self.assertTrue((pathlib.Path(directory) / "manifest.json").is_file())
            self.assertTrue((pathlib.Path(directory) / "README.md").is_file())
            manifest = json.loads((pathlib.Path(directory) / "manifest.json").read_text())
            self.assertEqual(manifest["third_party_application_portal"], "NOT_FETCHED; external DigiAlm origin deliberately excluded")

if __name__ == "__main__":
    unittest.main(verbosity=2)
