import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from b2_route_capture_probe import build_assignment, load_candidates, run, EXPECTED_CANDIDATES

CSV = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv"

class B2RouteCaptureConfigurationTests(unittest.TestCase):
    def test_exact_28_open_candidates_and_unique_ids(self):
        rows = load_candidates(CSV)
        self.assertEqual(len(rows), EXPECTED_CANDIDATES)
        self.assertEqual(len({row["record_id"] for row in rows}), EXPECTED_CANDIDATES)
        self.assertTrue(all(row["p4_listing_route"].startswith("https://") for row in rows))

    def test_robots_origin_is_the_exact_route_origin(self):
        rows = load_candidates(CSV)
        for row in rows:
            assignment = build_assignment(row)
            from urllib.parse import urlsplit
            route = urlsplit(row["p4_listing_route"])
            self.assertEqual(assignment["root_url"], f"{route.scheme}://{route.netloc}/")
            self.assertEqual(assignment["routes"][0]["url"], row["p4_listing_route"])
            self.assertIn("identity/alias question", assignment["identity_warning"])

    def test_non_https_candidate_is_rejected(self):
        row = dict(load_candidates(CSV)[0])
        row["p4_listing_route"] = row["p4_listing_route"].replace("https://", "http://", 1)
        with self.assertRaises(ValueError):
            build_assignment(row)

    def test_run_is_sequential_and_disables_wordpress_probes(self):
        class FakeRunner:
            def __init__(self, output_dir):
                self.requests = 56
                self.calls = []
            def capture_host(self, assignment, *, probe_wordpress=True):
                self.calls.append((assignment, probe_wordpress))
                return {
                    "assignment_id": assignment["id"],
                    "slug": assignment["slug"],
                    "canonical_host_from_register": assignment["host"],
                    "root_url": assignment["root_url"],
                    "identity_warning": assignment["identity_warning"],
                    "robots": {"state": "FETCHED"},
                    "routes": [{"route_id": "p4-route-candidate", "state": "FETCHED", "http_status": 200}],
                    "wordpress_api_index": None,
                    "wordpress_rest_types": None,
                }
        with tempfile.TemporaryDirectory() as directory:
            runner_box = {}
            def factory(output_dir):
                runner_box["runner"] = FakeRunner(output_dir)
                return runner_box["runner"]
            result = run(CSV, pathlib.Path(directory), runner_class=factory)
            runner = runner_box["runner"]
            self.assertEqual(result["candidate_count"], 28)
            self.assertEqual(len(runner.calls), 28)
            self.assertTrue(all(flag is False for _, flag in runner.calls))
            self.assertTrue((pathlib.Path(directory) / "manifest.json").is_file())
            self.assertTrue((pathlib.Path(directory) / "README.md").is_file())

if __name__ == "__main__":
    unittest.main(verbosity=2)
