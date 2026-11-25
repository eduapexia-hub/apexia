"""M5 shared contract tests (directive §6, §8, §10). Offline, stdlib only.

All HTML used here is SYNTHETIC and inline; it is labelled as such. Expected values are literal.
"""
import copy
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from contract import (CardError, SCHEMA_VERSION, build_stage1, build_stage2,  # noqa: E402
                      canonical_json, from_json, to_json, verify_stage1)
from reader_table import read_listing  # noqa: E402

LISTING = "https://example-district.invalid/notice_category/recruitment/"  # SYNTHETIC host
CAPTURE = {"capture_utc": "2026-11-24T00:00:00Z", "http_status": 200, "body_sha256": "0" * 64,
           "label": "SYNTHETIC"}

# SYNTHETIC listing: relative links, two attachments on one row, a 'View' generic label, entities.
SYNTH_HTML = """
<table>
<tr><th>Title</th><th>Description</th><th>Start Date</th><th>End Date</th><th>File</th></tr>
<tr><td>Advertisement for Clerk &amp; Typist</td><td>Post&nbsp;details</td><td>01/02/2026</td><td>15/03/2026</td>
  <td><a href="docs/a.pdf">View</a><a href="/docs/b.pdf">Corrigendum (2 MB)</a></td></tr>
<tr><td>Result of Walk-in</td><td>x</td><td>no date</td><td>31/13/2026</td>
  <td><a href="https://other-host.invalid/r.pdf">View</a></td></tr>
</table>
"""


def first_item():
    res = read_listing(SYNTH_HTML, LISTING)
    return res, res["items"][0]


class Stage1Verbatim(unittest.TestCase):
    def test_title_description_and_raw_dates_are_verbatim(self):  # SYNTHETIC
        _, it = first_item()
        card = build_stage1(it, authority_slug="synthetic-slug", host="example-district.invalid",
                            source_url=LISTING, listing_url=LISTING, capture=CAPTURE, origin="corpus")
        self.assertEqual(card["title"], "Advertisement for Clerk & Typist")
        self.assertEqual(card["description"], "Post details")  # nbsp collapsed by _norm, nothing rewritten
        self.assertEqual(card["dates"]["start_label_raw"], "01/02/2026")
        self.assertEqual(card["dates"]["start_iso_if_unambiguous"], "2026-02-01")
        self.assertEqual(card["dates"]["end_label_raw"], "15/03/2026")

    def test_all_attachments_kept_with_raw_labels(self):  # SYNTHETIC
        _, it = first_item()
        card = build_stage1(it, authority_slug="s", host="h", source_url=LISTING, listing_url=LISTING,
                            capture=CAPTURE, origin="corpus")
        self.assertEqual([a["label_raw"] for a in card["attachments"]], ["View", "Corrigendum (2 MB)"])
        self.assertEqual([a["url"] for a in card["attachments"]],
                         ["https://example-district.invalid/notice_category/recruitment/docs/a.pdf",
                          "https://example-district.invalid/docs/b.pdf"])

    def test_invalid_date_kept_raw_with_null_iso(self):  # SYNTHETIC
        res = read_listing(SYNTH_HTML, LISTING)
        it = res["items"][1]
        card = build_stage1(it, authority_slug="s", host="h", source_url=LISTING, listing_url=LISTING,
                            capture=CAPTURE, origin="corpus")
        self.assertEqual(card["dates"]["end_label_raw"], "31/13/2026")
        self.assertIsNone(card["dates"]["end_iso_if_unambiguous"])

    def test_cross_host_attachment_is_kept_as_recorded_not_followed(self):  # SYNTHETIC
        res = read_listing(SYNTH_HTML, LISTING)
        urls = [a["url"] for a in res["items"][1]["attachments"]]
        self.assertEqual(urls, ["https://other-host.invalid/r.pdf"])


class Stage2Additive(unittest.TestCase):
    def _card(self):
        _, it = first_item()
        return build_stage1(it, authority_slug="s", host="h", source_url=LISTING, listing_url=LISTING,
                            capture=CAPTURE, origin="corpus")

    def test_stage2_does_not_mutate_stage1(self):  # SYNTHETIC
        card = self._card()
        before = copy.deepcopy(card)
        enr = build_stage2(card)
        self.assertEqual(card, before)
        self.assertEqual(enr["kind"], "application")
        self.assertEqual(enr["kind_label"], "Application")
        self.assertEqual(enr["stage1_card_sha256"], card["card_sha256"])
        self.assertEqual(enr["start_date_derived_from"], "dates.start_iso_if_unambiguous")

    def test_stage2_on_card_with_invalid_date_still_valid(self):  # SYNTHETIC
        res = read_listing(SYNTH_HTML, LISTING)
        it = res["items"][1]  # 'Result of Walk-in' with invalid date; result kind expected
        card = build_stage1(it, authority_slug="s", host="h", source_url=LISTING, listing_url=LISTING,
                            capture=CAPTURE, origin="corpus")
        enr = build_stage2(card)
        self.assertEqual(enr["kind"], "result")
        verify_stage1(card)  # stage 1 still verifies after stage 2

    def test_refuses_missing_card(self):  # SYNTHETIC
        with self.assertRaises(CardError):
            build_stage2(None)

    def test_refuses_altered_card(self):  # SYNTHETIC
        card = self._card()
        card["title"] = "Something else"  # alteration after creation
        with self.assertRaises(CardError):
            build_stage2(card)

    def test_refuses_card_missing_required_field(self):  # SYNTHETIC
        card = self._card()
        del card["attachments"]
        with self.assertRaises(CardError):
            build_stage2(card)

    def test_refuses_wrong_schema(self):  # SYNTHETIC
        card = self._card()
        card["schema_version"] = "m5-contract/0"
        with self.assertRaises(CardError):
            verify_stage1(card)


class Serialisation(unittest.TestCase):
    def test_round_trip_and_deterministic(self):  # SYNTHETIC
        _, it = first_item()
        card = build_stage1(it, authority_slug="s", host="h", source_url=LISTING, listing_url=LISTING,
                            capture=CAPTURE, origin="corpus")
        text = to_json(card)
        self.assertEqual(text, canonical_json(from_json(text)))
        self.assertEqual(from_json(text), card)
        self.assertEqual(card["schema_version"], SCHEMA_VERSION)


if __name__ == "__main__":
    unittest.main(verbosity=2)
