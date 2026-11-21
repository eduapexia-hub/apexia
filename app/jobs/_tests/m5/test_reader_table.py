"""M5 WP-M5.1 tests: listing reader + kind classifier. Stdlib only. Run: python3 -m unittest app/jobs/_tests/m5/test_reader_table.py
Expected values are derived from the fixture by an independent regex, not from the parser."""
import pathlib, re, sys, unittest, html as htmllib

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from reader_table import read_listing, classify_kind, _parse_date  # noqa: E402

FIX = ROOT / "app/jobs/_tests/m5/fixtures"
BANKURA_URL = "https://bankura.gov.in/notice_category/recruitment/"
ALIPUR_URL = "https://alipurduar.gov.in/notice_category/recruitment/"


def fixture(name):
    return (FIX / name).read_text(encoding="utf-8", errors="replace")


def independent_titles(doc):
    """First <td> of each body row, read with a plain regex (independent of the parser)."""
    tbl = re.search(r"<table>(.*?)</table>", doc, re.S).group(1)
    rows = re.findall(r"<tr>(.*?)</tr>", tbl, re.S)
    out = []
    for r in rows:
        if "<th" in r:
            continue
        td = re.search(r"<td>(.*?)</td>", r, re.S)
        out.append(" ".join(htmllib.unescape(re.sub(r"<[^>]+>", " ", td.group(1))).split()))
    return out


class BankuraListing(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = fixture("s3waas_bankura_recruitment.html")
        cls.res = read_listing(cls.doc, BANKURA_URL)

    def test_state_and_count(self):
        self.assertEqual(self.res["state"], "ITEMS")
        self.assertEqual(len(self.res["items"]), 4)
        self.assertEqual(self.res["row_errors"], [])

    def test_titles_are_verbatim(self):
        self.assertEqual([i["title"] for i in self.res["items"]], independent_titles(self.doc))

    def test_entity_decoded_title(self):
        self.assertIn("Bankura District, 2026", self.res["items"][1]["title"])
        self.assertIn("&", self.res["items"][1]["title"].replace("&#038;", "&"))
        self.assertNotIn("&#038;", self.res["items"][1]["title"])

    def test_dates_strict_iso_and_raw_kept(self):
        first = self.res["items"][0]
        self.assertEqual((first["start_date"], first["start_raw"]), ("2026-11-17", "17/11/2026"))
        self.assertEqual((first["end_date"], first["end_raw"]), ("2026-11-30", "30/11/2026"))

    def test_attachment_absolute(self):
        for i in self.res["items"]:
            self.assertTrue(i["attachment_url"].startswith("https://cdn.s3waas.gov.in/"), i["attachment_url"])
            self.assertTrue(i["attachment_url"].lower().endswith(".pdf"))

    def test_kinds_for_observed_titles(self):
        kinds = [i["kind"]["kind"] for i in self.res["items"]]
        self.assertEqual(kinds, ["cancellation", "application", "panel", "panel"])

    def test_source_url_on_every_item(self):
        self.assertTrue(all(i["source_url"] == BANKURA_URL for i in self.res["items"]))


class AlipurduarEmptyListing(unittest.TestCase):
    def test_explicit_empty_state_not_unrecognised(self):
        res = read_listing(fixture("s3waas_alipurduar_recruitment.html"), ALIPUR_URL)
        self.assertEqual(res["state"], "EMPTY")
        self.assertEqual(res["items"], [])


class BreakIt(unittest.TestCase):
    """Each case must produce a non-ITEMS or a flagged result. A reader that always returns EMPTY or ITEMS fails here."""

    def test_unrecognised_page_is_not_empty(self):
        res = read_listing("<html><body><p>Server maintenance</p></body></html>", BANKURA_URL)
        self.assertEqual(res["state"], "UNRECOGNISED")

    def test_wrong_cell_count_is_a_row_error_not_dropped(self):
        doc = fixture("s3waas_bankura_recruitment.html")
        broken = doc.replace("<td>17/11/2026</td>", "", 1)
        res = read_listing(broken, BANKURA_URL)
        self.assertEqual(res["state"], "ITEMS")
        self.assertEqual(len(res["row_errors"]), 1)
        self.assertEqual(len(res["items"]), 3)

    def test_impossible_date_kept_raw_with_null_iso(self):
        doc = fixture("s3waas_bankura_recruitment.html").replace("17/11/2026", "31/02/2026", 1)
        res = read_listing(doc, BANKURA_URL)
        self.assertIsNone(res["items"][0]["start_date"])
        self.assertEqual(res["items"][0]["start_raw"], "31/02/2026")

    def test_nested_table_is_refused(self):
        doc, n = re.subn(r"(<td>\s*)NOTICE", r"\1<table><tr><td>x</td></tr></table>NOTICE", fixture("s3waas_bankura_recruitment.html"), count=1)
        self.assertEqual(n, 1, "test precondition: nested table must be inserted")
        self.assertEqual(read_listing(doc, BANKURA_URL)["state"], "UNRECOGNISED")

    def test_title_words_cannot_be_rewritten(self):
        res = read_listing(fixture("s3waas_bankura_recruitment.html"), BANKURA_URL)
        self.assertNotEqual(res["items"][0]["title"], res["items"][0]["title"].title())

    def test_classifier_does_not_guess(self):
        self.assertEqual(classify_kind("Notice regarding office closure")["kind"], "unclassified")

    def test_bad_date_format_rejected(self):
        self.assertIsNone(_parse_date("2026-11-17"))
        self.assertIsNone(_parse_date("17/11/26"))


class Classifier(unittest.TestCase):
    def test_priority_cancellation_over_application(self):
        self.assertEqual(classify_kind("Cancellation of recruitment advertisement")["kind"], "cancellation")

    def test_each_kind(self):
        cases = {
            "Corrigendum to advertisement": "corrigendum",
            "Admit card for written test": "admit_card",
            "Result of written examination": "result",
            "Merit list published": "result",
            "Panel for Assistant post": "panel",
            "Pannel i.c.w. recruitment for Counsellor": "panel",
            "Advertisement for Recruitment of Clerk": "application",
        }
        for title, kind in cases.items():
            self.assertEqual(classify_kind(title)["kind"], kind, title)


if __name__ == "__main__":
    unittest.main(verbosity=2)
