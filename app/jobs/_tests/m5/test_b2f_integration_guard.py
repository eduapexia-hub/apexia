"""Offline safety tests for the validation-only B2F PostgREST harness."""
import importlib.util
import pathlib
import sys
import unittest
from unittest.mock import patch

ROOT = pathlib.Path(__file__).resolve().parents[4]
WATCH = ROOT / "app" / "jobs" / "_watch"
sys.path.insert(0, str(WATCH))

SPEC = importlib.util.spec_from_file_location(
    "b2f_postgrest_integration",
    ROOT / "scripts" / "b2f_postgrest_integration.py",
)
HARNESS = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(HARNESS)


class ValidationTargetGuardTests(unittest.TestCase):
    def configure(self, url, anon="public-anon-key", service="validation-service-key"):
        return (
            patch.object(HARNESS, "SUPABASE_URL", url),
            patch.object(HARNESS, "ANON_KEY", anon),
            patch.object(HARNESS, "SERVICE_KEY", service),
        )

    def test_exact_validation_project_is_accepted(self):
        patches = self.configure("https://pvrkpqtajiitmogvorwz.supabase.co")
        with patches[0], patches[1], patches[2]:
            self.assertIsNone(HARNESS.validate_target())

    def test_production_project_is_rejected(self):
        patches = self.configure("https://grpljrehqhauydoxvgwx.supabase.co")
        with patches[0], patches[1], patches[2]:
            with self.assertRaisesRegex(RuntimeError, "exact approved B2F validation project"):
                HARNESS.validate_target()

    def test_non_https_validation_url_is_rejected(self):
        patches = self.configure("http://pvrkpqtajiitmogvorwz.supabase.co")
        with patches[0], patches[1], patches[2]:
            with self.assertRaises(RuntimeError):
                HARNESS.validate_target()

    def test_url_path_query_and_fragment_are_rejected(self):
        invalid_urls = (
            "https://pvrkpqtajiitmogvorwz.supabase.co/unexpected",
            "https://pvrkpqtajiitmogvorwz.supabase.co?redirect=elsewhere",
            "https://pvrkpqtajiitmogvorwz.supabase.co#fragment",
        )
        for url in invalid_urls:
            with self.subTest(url=url):
                patches = self.configure(url)
                with patches[0], patches[1], patches[2]:
                    with self.assertRaises(RuntimeError):
                        HARNESS.validate_target()

    def test_url_userinfo_and_nonstandard_port_are_rejected(self):
        invalid_urls = (
            "https://user@pvrkpqtajiitmogvorwz.supabase.co",
            "https://pvrkpqtajiitmogvorwz.supabase.co:8443",
        )
        for url in invalid_urls:
            with self.subTest(url=url):
                patches = self.configure(url)
                with patches[0], patches[1], patches[2]:
                    with self.assertRaises(RuntimeError):
                        HARNESS.validate_target()

    def test_identical_anon_and_service_credentials_are_rejected(self):
        patches = self.configure(
            "https://pvrkpqtajiitmogvorwz.supabase.co",
            anon="same-key",
            service="same-key",
        )
        with patches[0], patches[1], patches[2]:
            with self.assertRaisesRegex(RuntimeError, "must be distinct"):
                HARNESS.validate_target()

    def test_missing_credentials_are_rejected(self):
        patches = self.configure(
            "https://pvrkpqtajiitmogvorwz.supabase.co",
            anon="",
            service="validation-service-key",
        )
        with patches[0], patches[1], patches[2]:
            with self.assertRaises(RuntimeError):
                HARNESS.validate_target()


if __name__ == "__main__":
    unittest.main()
