"""Offline tests for the safe custom-host capture workflow."""
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from custom_host_capture_probe import ASSIGNMENTS, run, validate_assignments
from wp_capture_probe import CaptureRunner


class CustomCaptureConfigurationTests(unittest.TestCase):
    def test_four_candidates_are_bound_to_reconstructed_register_rows(self):
        self.assertEqual(
            [(item["id"], item["host"], item["source_family_label_from_reconstructed_register"])
             for item in ASSIGNMENTS],
            [
                ("M5-FA-038", "wbcsc.org.in", "custom-asp-jsp"),
                ("M5-FA-033", "shg.wbscl.in", "custom-html"),
                ("M5-FA-034", "siligurismc.in", "custom-asp-jsp"),
                ("M5-FA-051", "wbmsc.gov.in", "custom-asp-jsp"),
            ],
        )
        self.assertTrue(all("CF-M5-07" in item["identity_warning"] for item in ASSIGNMENTS))
        routes = {item["id"]: item["routes"][0]["url"] for item in ASSIGNMENTS}
        self.assertEqual(routes, {
            "M5-FA-038": "https://wbcsc.org.in/wbcsc/NoticeBoard.aspx",
            "M5-FA-033": "https://shg.wbscl.in/home/recruitments",
            "M5-FA-034": "https://siligurismc.in/recruitments.php",
            "M5-FA-051": "https://wbmsc.gov.in/recruitment-notice.php",
        })

    def test_route_is_same_origin_and_validated_before_fetch(self):
        self.assertEqual(validate_assignments(), ASSIGNMENTS)
        changed = [dict(ASSIGNMENTS[0])]
        changed[0]["routes"] = [dict(ASSIGNMENTS[0]["routes"][0])]
        changed[0]["routes"][0]["url"] = "https://example.net/away"
        with self.assertRaises(ValueError):
            validate_assignments(changed)

    def test_duplicate_host_or_route_identity_is_rejected(self):
        duplicate = [dict(ASSIGNMENTS[0]), dict(ASSIGNMENTS[0])]
        with self.assertRaises(ValueError):
            validate_assignments(duplicate)
        wrong_host = [dict(ASSIGNMENTS[0])]
        wrong_host[0]["host"] = "elsewhere.example"
        with self.assertRaises(ValueError):
            validate_assignments(wrong_host)

    def test_capture_host_can_skip_all_wordpress_api_requests(self):
        with tempfile.TemporaryDirectory() as directory:
            runner = CaptureRunner(pathlib.Path(directory))
            calls = []

            def fake_request(url):
                calls.append(url)
                return {
                    "requested_url": url,
                    "http_status": 404 if url.endswith("/robots.txt") else 200,
                    "state": "HTTP_ERROR" if url.endswith("/robots.txt") else "FETCHED",
                    "error_type": None,
                    "error_detail": None,
                    "final_url": url,
                    "redirect_chain": [],
                    "safe_response_headers": {},
                    "body_path": None,
                    "body_capture_state": "NONE",
                    "body_length_bytes": None,
                    "body_sha256": None,
                    "captured_at_utc": "2026-11-25T00:00:00+00:00",
                    "tls_verification": "test",
                    "proxy_policy": "test",
                    "attempts": 1,
                }

            runner.request = fake_request
            result = runner.capture_host(ASSIGNMENTS[0], probe_wordpress=False)
            self.assertEqual(calls, [
                "https://wbcsc.org.in/robots.txt",
                "https://wbcsc.org.in/wbcsc/NoticeBoard.aspx",
            ])
            self.assertEqual(result["routes"][0]["state"], "FETCHED")
            self.assertIsNone(result["wordpress_api_index"])
            self.assertIsNone(result["wordpress_rest_types"])


class CustomCaptureRunTests(unittest.TestCase):
    def test_run_writes_manifest_and_readme_with_no_network_using_mocked_runner(self):
        import custom_host_capture_probe as module

        class FakeRunner:
            def __init__(self, output_dir):
                self.requests = 8
            def capture_host(self, assignment, *, probe_wordpress=True):
                if probe_wordpress:
                    raise AssertionError("WordPress API probing must stay disabled")
                return {
                    "assignment_id": assignment["id"],
                    "host": assignment["host"],
                    "robots": {"state": "FETCHED"},
                    "routes": [{"route_id": assignment["routes"][0]["id"], "state": "FETCHED",
                                "http_status": 200, "body_sha256": "a" * 64}],
                    "wordpress_api_index": None,
                    "wordpress_rest_types": None,
                }

        original = module.CaptureRunner
        module.CaptureRunner = FakeRunner
        try:
            with tempfile.TemporaryDirectory() as directory:
                summary = module.run(pathlib.Path(directory))
                self.assertEqual(summary["schema"], "m5-custom-host-source-captures/1")
                self.assertEqual(summary["wordpress_api_probes"], "DISABLED")
                self.assertTrue((pathlib.Path(directory) / "manifest.json").is_file())
                self.assertTrue((pathlib.Path(directory) / "README.md").is_file())
                self.assertEqual([a["assignment_id"] for a in summary["assignments"]],
                                 ["M5-FA-038", "M5-FA-033", "M5-FA-034", "M5-FA-051"])
        finally:
            module.CaptureRunner = original


if __name__ == "__main__":
    unittest.main(verbosity=2)
