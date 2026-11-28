import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from b2_session43_wbssc_capture import build_assignment, run

class B2Session43WBSSCCaptureTests(unittest.TestCase):
    def test_exact_routes_are_same_origin_and_external_cycle_hosts_excluded(self):
        assignment = build_assignment()
        self.assertEqual(assignment["id"], "M5-FA-062")
        self.assertEqual(assignment["host"], "westbengalssc.com")
        self.assertEqual(len(assignment["routes"]), 4)
        self.assertTrue(all(r["url"].startswith("https://www.westbengalssc.com/") for r in assignment["routes"]))
        self.assertFalse(any("old.westbengalssc.com" in r["url"] or "wbsschelpdesk.com" in r["url"] for r in assignment["routes"]))

    def test_runner_is_robots_first_and_wordpress_probes_disabled(self):
        class FakeRunner:
            def __init__(self, output_dir): self.calls = []
            def capture_host(self, assignment, *, probe_wordpress=True):
                self.calls.append((assignment, probe_wordpress))
                return {
                    "assignment_id": assignment["id"],
                    "robots": {"http_status": 200, "state": "FETCHED"},
                    "routes": [{"route_id": r["id"], "state": "FETCHED", "http_status": 200} for r in assignment["routes"]],
                    "wordpress_api_index": None, "wordpress_rest_types": None,
                }
        with tempfile.TemporaryDirectory() as directory:
            holder = {}
            def factory(output_dir):
                holder["runner"] = FakeRunner(output_dir)
                return holder["runner"]
            doc = run(pathlib.Path(directory), runner_class=factory)
            self.assertIs(holder["runner"].calls[0][1], False)
            self.assertEqual(len(doc["capture"]["routes"]), 4)
            self.assertEqual(doc["external_hosts_not_fetched"], ["old.westbengalssc.com", "wbsschelpdesk.com"])
            self.assertEqual(doc["canonical_or_assignment_changes"], "NONE")

if __name__ == "__main__":
    unittest.main(verbosity=2)
