"""M5 assignment register checks (directive §5, gate G2). Offline, stdlib only."""
import csv
import pathlib
import unittest
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[4]
CSV = ROOT / "docs/m5/M5_FAMILY_ASSIGNMENTS.csv"


class Register(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(CSV, newline="", encoding="utf-8") as fh:
            cls.rows = list(csv.DictReader(fh))

    def test_exactly_62_rows(self):
        self.assertEqual(len(self.rows), 62)

    def test_unique_ids_hosts_slugs(self):
        for col in ("assignment_id", "host_normalized", "authority_slug"):
            vals = [r[col] for r in self.rows]
            self.assertEqual(len(set(vals)), len(vals), col)

    def test_family_totals_25_7_28_2(self):
        c = Counter(r["family"] for r in self.rows)
        self.assertEqual(c["s3waas"], 25)
        self.assertEqual(c["wordpress-rest"], 7)
        self.assertEqual(c["custom"], 28)
        self.assertEqual(c["nic"], 2)

    def test_no_shared_hosts(self):
        self.assertTrue(all(r["shared_host"] == "False" for r in self.rows))

    def test_truncated_listing_urls_are_not_canonical(self):
        for r in self.rows:
            if r["listing_url_status"].startswith("REJECTED_TRUNCATED"):
                self.assertEqual(r["listing_url"], "")

    def test_every_row_is_labelled_reconstructed_with_open_profile(self):
        for r in self.rows:
            self.assertEqual(r["decision_status"], "RECONSTRUCTED_PROFILE_OPEN")
            self.assertEqual(r["profile_id"], "UNRESOLVED")


if __name__ == "__main__":
    unittest.main(verbosity=2)
