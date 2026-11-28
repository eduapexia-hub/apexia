import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wbsetcl_reader import read_listing

FIXTURE = ROOT / "app/jobs/_tests/m5/fixtures/wbsetcl_career_session39.html"
FULL_FIXTURE = ROOT / "app/jobs/_tests/m5/fixtures/wbsetcl_career_fullpage_session39.html"
SOURCE = "https://www.wbsetcl.in/career.php"
PAGINATION_STATE = "CLIENT_SIDE_DATATABLE; ALL_ROWS_IN_INITIAL_HTML; AJAX_AND_SERVER_SIDE_NOT_OBSERVED; UI_NOT_INTERACTED"

class WBSETCLCareerReaderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = FIXTURE.read_text(encoding="utf-8")
        cls.full_html = FULL_FIXTURE.read_text(encoding="utf-8")

    def test_captured_career_table_is_recognised_without_dropping_unreferenced_row(self):
        result = read_listing(self.html, SOURCE)
        self.assertEqual(result["state"], "ITEMS")
        self.assertEqual(len(result["items"]), 18)
        self.assertEqual(result["notice_reference_count"], 17)
        self.assertEqual(result["unreferenced_notice_count"], 1)
        self.assertEqual(len(result["row_warnings"]), 1)
        self.assertEqual(result["row_errors"], [])
        self.assertEqual(result["pagination_state"], "UNVERIFIED")

    def test_rec_2026_04_preserves_published_date_and_links(self):
        result = read_listing(self.html, SOURCE)
        item = next(x for x in result["items"] if x["notice_reference"] == "REC/2026/04")
        self.assertEqual(item["title"], "Recruitment for various posts")
        self.assertEqual(item["published_date_raw"], "25.11.2026")
        self.assertEqual(item["published_date"], "2026-11-25")
        self.assertEqual(item["notice_type"], "RECRUITMENT")
        self.assertTrue(item["detail_notification_url"].endswith("REC_2026_04_Empl._Notification_2026_11_23.pdf"))
        self.assertIn("cdn.digialm.com", item["application_url"])
        self.assertIsNone(item["application_window"])
        self.assertEqual(item["application_window_state"], "NOT_PARSED_FROM_LISTING")

    def test_external_application_url_is_recorded_not_fetched(self):
        result = read_listing(self.html, SOURCE)
        item = next(x for x in result["items"] if x["notice_reference"] == "REC/2026/04")
        application_links = [x for x in item["attachments"] if x["role"] == "APPLICATION_PORTAL"]
        self.assertEqual(len(application_links), 1)
        self.assertEqual(application_links[0]["url"], item["application_url"])
        self.assertTrue(all(x["url"].startswith("https://") for x in item["attachments"]))

    def test_unnumbered_director_advertisement_is_preserved_as_recruitment(self):
        result = read_listing(self.html, SOURCE)
        item = next(x for x in result["items"] if "DIRECTOR (OPERATIONS)" in x["title"].upper())
        self.assertIsNone(item["notice_reference"])
        self.assertEqual(item["notice_type"], "RECRUITMENT")
        self.assertIsNone(item["published_date"])
        self.assertTrue(item["detail_notification_url"].endswith("DIRECTOR (OPERATIONS)-2025_28.11.2025.pdf"))

    def test_full_page_confirms_client_side_static_table_pagination(self):
        result = read_listing(self.full_html, SOURCE)
        self.assertEqual(result["state"], "ITEMS")
        self.assertEqual(len(result["items"]), 18)
        self.assertEqual(result["notice_reference_count"], 17)
        self.assertEqual(result["unreferenced_notice_count"], 1)
        self.assertEqual(result["pagination_state"], PAGINATION_STATE)
        self.assertTrue(result["pagination_evidence"]["data_table_initialized_for_example"])
        self.assertEqual(result["pagination_evidence"]["data_table_version"], "2.0.0")
        self.assertFalse(result["pagination_evidence"]["ajax_configured_for_example"])
        self.assertFalse(result["pagination_evidence"]["server_side_configured_for_example"])
        self.assertEqual(result["pagination_evidence"]["all_items_present_in_initial_html"], 18)
        self.assertFalse(result["pagination_evidence"]["ui_interaction_performed"])

    def test_unrecognised_page_is_not_collapsed_to_empty(self):
        result = read_listing("<html><body>No table here</body></html>", SOURCE)
        self.assertEqual(result["state"], "UNRECOGNISED")
        self.assertEqual(result["items"], [])

if __name__ == "__main__":
    unittest.main(verbosity=2)
