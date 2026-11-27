import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wbsetcl_reader import read_listing

FIXTURE = ROOT / "app/jobs/_tests/m5/fixtures/wbsetcl_career_session39.html"
SOURCE = "https://www.wbsetcl.in/career.php"

class WBSETCLCareerReaderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = FIXTURE.read_text(encoding="utf-8")

    def test_captured_career_table_is_recognised(self):
        result = read_listing(self.html, SOURCE)
        self.assertEqual(result["state"], "ITEMS")
        self.assertGreaterEqual(len(result["items"]), 10)
        self.assertEqual(result["pagination_state"], "NOT_TESTED")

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

    def test_unrecognised_page_is_not_collapsed_to_empty(self):
        result = read_listing("<html><body>No table here</body></html>", SOURCE)
        self.assertEqual(result["state"], "UNRECOGNISED")
        self.assertEqual(result["items"], [])

if __name__ == "__main__":
    unittest.main(verbosity=2)
