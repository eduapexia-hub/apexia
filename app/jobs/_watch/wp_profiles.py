"""Source-verified WordPress HTML profiles.

Only profiles with direct source capture, deterministic fixtures and offline
integration tests are registered as VERIFIED. Other WordPress hosts deliberately
return no profile and remain unresolved until their own evidence pack is complete.
"""
from copy import deepcopy

VERIFIED_HTML_PROFILES = {
    "scertwb.org": {
        "profile_state": "VERIFIED",
        "reader_options": {
            "table_profile": {
                "profile_id": "SCERTWB-NOTIFICATIONS-TABLE-2026-11-25",
                "table_classes": ["table"],
                "header_aliases": {
                    "title": ["Subject"],
                    "published_date": ["Date Published"],
                    "attachment": ["Link"],
                },
                # These exact origins are present in the captured source table cells.
                # This is a profile-specific allow-list, not a domain-wide expansion.
                "allowed_link_origins": [
                    "https://www.scertwb.org",
                    "http://www.scertwb.org",
                ],
                "single_page_terminal": True,
                "terminal_evidence": (
                    "docs/m5/evidence/wordpress_host_captures/run-45478050982/"
                    "scertwb-org/route-01.html; SHA-256 "
                    "59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8; "
                    "captured page contains the complete Subject/Date Published/Link table "
                    "and no next-page or pagination control"
                ),
            }
        },
        "evidence": {
            "assignment_id": "M5-FA-032",
            "listing_url": "https://scertwb.org/notifications/",
            "capture_manifest": "docs/m5/evidence/wordpress_host_captures/run-45478050982/manifest.json",
            "capture_file": "docs/m5/evidence/wordpress_host_captures/run-45478050982/scertwb-org/route-01.html",
            "capture_sha256": "59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8",
            "fixture": "app/jobs/_tests/m5/fixtures/wordpress/scertwb_notifications_2026-11-25.html",
            "fixture_sha256": "59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8",
            "verified_test_module": "app/jobs/_tests/m5/test_wp_html.py",
            "categories_warning": (
                "Table contains tenders, quotations and memoranda. Preserve exact title/date; "
                "do not force these into recruitment kinds."
            ),
        },
    },
    "wbtidcl.com": {
        "profile_state": "VERIFIED",
        "reader_options": {
            "table_profile": {
                "profile_id": "WBTIDCL-CAREERS-TABLE-2026-11-25",
                "header_aliases": {
                    "title": ["Subject"],
                    "description": ["Details"],
                    "attachment": ["Download PDF"],
                    "start_date": ["Start Date"],
                    "end_date": ["End Date"],
                },
                "single_page_terminal": True,
                "terminal_evidence": (
                    "docs/m5/evidence/wordpress_host_captures/run-45478050982/"
                    "wbtidcl-com/route-01.html; SHA-256 "
                    "7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310; "
                    "captured Careers page table has Subject/Details/Download PDF/Start Date/End Date "
                    "and no next-page or pagination control"
                ),
            }
        },
        "evidence": {
            "assignment_id": "M5-FA-060",
            "listing_url": "https://wbtidcl.com/careers/",
            "capture_manifest": "docs/m5/evidence/wordpress_host_captures/run-45478050982/manifest.json",
            "capture_file": "docs/m5/evidence/wordpress_host_captures/run-45478050982/wbtidcl-com/route-01.html",
            "capture_sha256": "7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310",
            "fixture": "app/jobs/_tests/m5/fixtures/wordpress/wbtidcl_careers_2026-11-25.html",
            "fixture_sha256": "0443fdfd66f63850b98ea4c2af269cf829be02f884ffe2f304d50bf14cf5e2a9",
            "fixture_note": (
                "The file under tests is a decoded/normalised text copy from the GitHub file API. "
                "The original response bytes and raw SHA-256 remain in the source-capture directory."
            ),
            "verified_test_module": "app/jobs/_tests/m5/test_wp_html.py",
            "categories_warning": (
                "The table includes a Company Secretary walk-in item plus older document-verification "
                "rows. Preserve each source row as written; do not infer the recruiting authority."
            ),
        },
    },
}


def get_verified_html_profile(host):
    """Return a defensive copy of a host profile; unknown hosts remain unconfigured."""
    if not isinstance(host, str):
        return None
    return deepcopy(VERIFIED_HTML_PROFILES.get(host.strip().lower()))
