"""M5 six-kind classifier tests (directive §8, §10). Offline, stdlib only.

Expected labels below are written by hand from the title text. They are NOT produced by the parser.
Real titles come from docs/m5/evidence/register_source/P4_PARSE_READINESS.md (sample items, several
families). Synthetic cases are labelled SYNTHETIC.
"""
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from contract import KIND_LABELS, UNCLASSIFIED, classify_kind, kind_label  # noqa: E402


class ExactSixKinds(unittest.TestCase):
    def test_exactly_six_labels_one_to_one(self):
        self.assertEqual(sorted(KIND_LABELS.values()),
                         sorted(["Application", "Cancellation", "Panel", "Result", "Admit card", "Corrigendum"]))
        self.assertEqual(len(set(KIND_LABELS)), 6)

    def test_unclassified_is_not_a_seventh_kind(self):
        self.assertNotIn(UNCLASSIFIED, KIND_LABELS)
        self.assertIsNone(kind_label(UNCLASSIFIED))

    def test_every_rule_kind_is_one_of_the_six(self):
        from contract import RULES
        for kind, _pattern, _why in RULES:
            self.assertIn(kind, KIND_LABELS)


class RealTitleSample(unittest.TestCase):
    # (title, expected internal kind). Hand-labelled. Source: P4 sample items (real titles).
    CASES = [
        ("Cancellation of Proforma A1 in respect of Md. Shahid", "cancellation"),
        ("Anganwadi Worker (Direct Vacancy)", "application"),
        ("Anganwadi Helper (Direct Vacancy)", "application"),
        ("Advertisement notification with prescribed pro-forma inviting application for contractual engagement as Accountant", "application"),
        ("Notice inviting application for engagement as full time Legal Aid Lawyer in the Office of Legal Aid Defense Counsel", "application"),
        ("Link for application of Recruitment 2024", "application"),
        ("Recruitment", UNCLASSIFIED),                         # bare category label
        ("Circular Notices", UNCLASSIFIED),                    # category label
        ("Election Notice", UNCLASSIFIED),
        ("Accommodation", UNCLASSIFIED),
        ("Click Here for More Details....", UNCLASSIFIED),
        ("The Company intends to recruit 220 Contractual Bus Drivers (no work, no pay basis)", UNCLASSIFIED),
        ("NOTICE INVITING TENDER FOR PURCHASING A XEROX MACHINE", UNCLASSIFIED),   # tender, not application
        ("Quotation for supply of 1 no Samsung 5g smartphone (316 kb)", UNCLASSIFIED),  # quotation
        ("Employment Notice Attention !", UNCLASSIFIED),
    ]

    def test_real_titles(self):
        for title, expected in self.CASES:
            with self.subTest(title=title):
                self.assertEqual(classify_kind(title)["kind"], expected)


class FalsePositives(unittest.TestCase):
    def test_panel_door_is_not_panel(self):  # SYNTHETIC
        self.assertEqual(classify_kind("Supply of Panel Door for office")["kind"], UNCLASSIFIED)

    def test_amendment_act_is_not_corrigendum(self):  # SYNTHETIC
        self.assertEqual(classify_kind("Notice under the West Bengal Amendment Act 2026")["kind"], UNCLASSIFIED)

    def test_tender_panel_is_not_panel(self):  # SYNTHETIC
        self.assertEqual(classify_kind("Empanelment of tender panel for civil works")["kind"], UNCLASSIFIED)

    def test_quotation_is_not_any_recruitment_kind(self):  # SYNTHETIC
        self.assertEqual(classify_kind("Quotation for result display board")["kind"], UNCLASSIFIED)

    def test_tenders_never_application_or_result(self):  # SYNTHETIC
        self.assertNotIn(classify_kind("Tender for recruitment of security agency")["kind"], ("application", "result"))
        self.assertNotIn(classify_kind("Tender result for printing works")["kind"], ("application", "result"))


class Precedence(unittest.TestCase):
    def test_cancellation_beats_application(self):  # SYNTHETIC
        self.assertEqual(classify_kind("Cancellation of recruitment advertisement")["kind"], "cancellation")

    def test_corrigendum_beats_application(self):  # SYNTHETIC
        self.assertEqual(classify_kind("Corrigendum to advertisement for Clerk")["kind"], "corrigendum")

    def test_admit_card_beats_result_words(self):  # SYNTHETIC
        self.assertEqual(classify_kind("Admit card for result-related examination")["kind"], "admit_card")

    def test_rule_text_is_returned(self):  # SYNTHETIC
        r = classify_kind("Merit list published")
        self.assertEqual(r["kind"], "result")
        self.assertIn("result", r["rule"])


class EachKind(unittest.TestCase):  # SYNTHETIC
    def test_each_kind_maps_to_its_label(self):
        cases = {
            "Corrigendum to advertisement": "Corrigendum",
            "Admit card for written test": "Admit card",
            "Result of written examination": "Result",
            "Panel for Assistant post": "Panel",
            "Cancellation of notice": "Cancellation",
            "Advertisement for Recruitment of Clerk": "Application",
        }
        for title, label in cases.items():
            with self.subTest(title=title):
                self.assertEqual(kind_label(classify_kind(title)["kind"]), label)


if __name__ == "__main__":
    unittest.main(verbosity=2)
