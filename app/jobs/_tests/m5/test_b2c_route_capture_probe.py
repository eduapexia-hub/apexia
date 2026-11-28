import json
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))

from b2c_route_capture_probe import (
    DEFAULT_INPUT, EXPECTED_IDS, HELD_IDS, build_assignment, load_assignments, run,
)


class B2CBaselineRouteCaptureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.assignments = load_assignments(DEFAULT_INPUT)
        cls.by_id = {row["record_id"]: (row, assignment) for row, assignment in cls.assignments}

    def test_exact_13_baseline_only_candidates_and_canonical_slugs(self):
        self.assertEqual(len(self.assignments), 13)
        self.assertEqual(set(self.by_id), EXPECTED_IDS)
        self.assertEqual(len({a["slug"] for _, a in self.assignments}), 13)
        self.assertEqual(
            self.by_id["M5-FA-021"][1]["slug"],
            "kolkatacollectorate-wb-gov-in",
        )

    def test_identity_conflict_is_excluded_and_rejected(self):
        self.assertTrue(HELD_IDS.isdisjoint(self.by_id))
        row = {
            "record_id": "M5-FA-023",
            "p4_listing_route": "https://msduniv.ac.in/Results-notice.aspx",
            "historical_entry_route": "https://msduniv.ac.in/",
            "canonical_host": "msduniv.ac.in",
        }
        with self.assertRaises(ValueError):
            build_assignment(row, "msduniv-ac-in")

    def test_blank_p4_uses_exact_historical_root_without_reconstruction(self):
        row, assignment = self.by_id["M5-FA-002"]
        self.assertEqual(row["p4_listing_route"], "")
        self.assertEqual(assignment["capture_role"], "HISTORICAL_ENTRY_ROOT_ONLY_NOT_P4")
        self.assertFalse(assignment["p4_route_exact"])
        self.assertEqual(
            assignment["routes"][0]["url"],
            row["historical_entry_route"],
        )
        self.assertIn("not a reconstructed P4 route", assignment["identity_warning"])

    def test_exact_p4_route_is_preserved(self):
        row, assignment = self.by_id["M5-FA-021"]
        self.assertTrue(assignment["p4_route_exact"])
        self.assertEqual(assignment["routes"][0]["url"], row["p4_listing_route"])
        self.assertEqual(assignment["capture_role"], "EXACT_P4_ROUTE_CANDIDATE")

    def test_http_scheme_is_not_silently_normalized(self):
        row, assignment = self.by_id["M5-FA-050"]
        self.assertTrue(assignment["routes"][0]["url"].startswith("http://"))
        self.assertTrue(assignment["root_url"].startswith("http://"))

    def test_run_is_sequential_robots_first_and_disables_wordpress_api(self):
        class FakeRunner:
            def __init__(self, output_dir):
                self.requests = 26
                self.calls = []
            def capture_host(self, assignment, *, probe_wordpress=True):
                self.calls.append((assignment, probe_wordpress))
                return {
                    "assignment_id": assignment["id"],
                    "slug": assignment["slug"],
                    "robots": {"state": "FETCHED", "http_status": 200},
                    "routes": [{"route_id": "b2c-exact-route", "state": "FETCHED", "http_status": 200}],
                    "wordpress_api_index": None,
                    "wordpress_rest_types": None,
                }

        with tempfile.TemporaryDirectory() as directory:
            box = {}
            def factory(output_dir):
                box["runner"] = FakeRunner(output_dir)
                return box["runner"]
            result = run(DEFAULT_INPUT, pathlib.Path(directory), runner_class=factory)
            runner = box["runner"]
            self.assertEqual(result["candidate_count"], 13)
            self.assertEqual(len(runner.calls), 13)
            self.assertTrue(all(probe is False for _, probe in runner.calls))
            self.assertTrue((pathlib.Path(directory) / "manifest.json").is_file())
            self.assertTrue((pathlib.Path(directory) / "README.md").is_file())
            manifest = json.loads((pathlib.Path(directory) / "manifest.json").read_text(encoding="utf-8"))
            self.assertEqual(manifest["wordpress_api_probes"], "DISABLED")
            self.assertEqual(manifest["canonical_or_assignment_changes"], "NONE")

    def test_credentials_in_candidate_url_are_rejected(self):
        row, _ = self.by_id["M5-FA-021"]
        unsafe = dict(row)
        unsafe["p4_listing_route"] = "https://user:pass@kolkatacollectorate.wb.gov.in/notices/"
        with self.assertRaises(ValueError):
            build_assignment(unsafe, "kolkatacollectorate-wb-gov-in")


if __name__ == "__main__":
    unittest.main(verbosity=2)
