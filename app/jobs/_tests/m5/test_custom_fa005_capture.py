"""Offline validation of the one-host M5-FA-005 capture entry point."""
import json, pathlib, sys, tempfile, unittest
from unittest.mock import patch
ROOT=pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0,str(ROOT/"app/jobs/_watch"))
import custom_fa005_capture as capture

class BidhannagarCaptureTests(unittest.TestCase):
    def test_assignment_matches_reconstructed_register_candidate(self):
        a=capture.ASSIGNMENT
        self.assertEqual(a["id"],"M5-FA-005")
        self.assertEqual(a["host"],"bmcwbgov.in")
        self.assertEqual(a["source_family_label_from_reconstructed_register"],"custom-asp-jsp")
        self.assertEqual(a["root_url"],"https://bmcwbgov.in/")
        self.assertEqual(a["routes"],[{
            "id":"notice-p4",
            "url":"https://bmcwbgov.in/index.php/11-hot-news/52-notice",
            "role":"p4-listed-notice-route-candidate",
        }])
        self.assertIn("CF-M5-07",a["identity_warning"])
        self.assertEqual(capture.validate_assignments([a]),[a])

    def test_run_uses_one_host_and_disables_wordpress_probe(self):
        class FakeRunner:
            def __init__(self, output_dir): self.requests=2
            def capture_host(self, assignment, *, probe_wordpress=True):
                if assignment["id"]!="M5-FA-005" or probe_wordpress:
                    raise AssertionError("must capture only M5-FA-005 without WP probe")
                return {
                    "assignment_id":assignment["id"],
                    "canonical_host_from_register":assignment["host"],
                    "robots":{"state":"FETCHED","http_status":200},
                    "routes":[{"route_id":"notice-p4","state":"FETCHED","http_status":200,"body_sha256":"a"*64}],
                    "wordpress_api_index":None,"wordpress_rest_types":None,
                }
        with tempfile.TemporaryDirectory() as directory:
            with patch.object(capture,"CaptureRunner",FakeRunner):
                summary=capture.run(pathlib.Path(directory))
            self.assertEqual(summary["requests_total"],2)
            self.assertEqual(len(summary["assignments"]),1)
            self.assertEqual(summary["assignments"][0]["assignment_id"],"M5-FA-005")
            self.assertEqual(summary["wordpress_api_probes"],"DISABLED")
            manifest=json.loads((pathlib.Path(directory)/"manifest.json").read_text(encoding="utf-8"))
            self.assertEqual(manifest["assignments"][0]["assignment_id"],"M5-FA-005")
            self.assertTrue((pathlib.Path(directory)/"README.md").is_file())

if __name__=="__main__":
    unittest.main(verbosity=2)
