"""Captured-title classifier regression; labels are independent of keyword rules.

This is a bounded 2026-12-12 manual title-level sample, not a representative population
estimate or an inter-rater study. P4 family labels remain reconstructed under CF-M5-07.
"""
import csv
import pathlib
import sys
import unittest
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from contract import KIND_LABELS, UNCLASSIFIED, classify_kind  # noqa: E402

CORPUS = ROOT / "app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv"


def load_corpus():
    with CORPUS.open(encoding="utf-8", newline="") as stream:
        return list(csv.DictReader(stream))


class CapturedTitleGroundTruth(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = load_corpus()

    def test_corpus_size_and_provisional_host_coverage(self):
        self.assertEqual(71, len(self.rows))
        self.assertEqual(71, len({row["case_id"] for row in self.rows}))
        self.assertEqual(6, len({row["source_host"] for row in self.rows}))
        self.assertEqual(
            {"s3waas", "wordpress", "custom-asp-jsp", "custom-html"},
            {row["p4_family_label"] for row in self.rows},
        )
        self.assertEqual(
            {"RECONSTRUCTED_CF_M5_07_OPEN"},
            {row["family_adjudication_state"] for row in self.rows},
        )

    def test_every_row_has_source_and_hash_provenance(self):
        for row in self.rows:
            with self.subTest(case_id=row["case_id"]):
                self.assertTrue((ROOT / row["repository_evidence_path"]).is_file())
                self.assertRegex(row["repository_blob_sha1"], r"^[0-9a-f]{40}$")
                full_sha, prefix = row["source_capture_sha256"], row["source_capture_sha256_prefix"]
                self.assertTrue(
                    (len(full_sha) == 64 and not prefix) or (not full_sha and len(prefix) == 16),
                    "Raw-capture SHA must be full or explicitly prefix-only; never fabricate a full hash.",
                )
                self.assertTrue(row["source_url"].startswith("https://"))
                self.assertTrue(row["title"])
                self.assertTrue(row["adjudication_basis"])

    def test_predictions_match_frozen_manual_labels(self):
        mismatches = []
        manual_counts = Counter(row["adjudicated_kind"] for row in self.rows)
        predicted_counts = Counter()
        for row in self.rows:
            predicted = classify_kind(row["title"])["kind"]
            predicted_counts[predicted] += 1
            if predicted != row["adjudicated_kind"]:
                mismatches.append(
                    f'{row["case_id"]}: expected={row["adjudicated_kind"]}; '
                    f'actual={predicted}; title={row["title"]!r}'
                )
        self.assertEqual(
            [],
            mismatches,
            f"rows={len(self.rows)}; manual={dict(manual_counts)}; "
            f"predicted={dict(predicted_counts)}; mismatches={mismatches}",
        )

    def test_real_capture_sample_does_not_claim_admit_card_coverage(self):
        counts = Counter(row["adjudicated_kind"] for row in self.rows)
        self.assertEqual(0, counts.get("admit_card", 0))
        self.assertIn("admit_card", KIND_LABELS)
        self.assertEqual("unclassified", UNCLASSIFIED)

    def test_partial_and_historical_sources_remain_disclosed(self):
        wbcsc = [r for r in self.rows if r["source_host"] == "wbcsc.org.in"]
        shg = [r for r in self.rows if r["source_host"] == "shg.wbscl.in"]
        bankura = [r for r in self.rows if r["source_host"] == "bankura.gov.in"]
        self.assertEqual(15, len(wbcsc))
        self.assertTrue(all("partial" in r["source_scope"].lower() for r in wbcsc))
        self.assertEqual(14, len(shg))
        self.assertTrue(all("historical" in r["source_scope"].lower() for r in shg))
        self.assertEqual(4, len(bankura))
        self.assertTrue(all(not r["source_capture_sha256"] for r in bankura))
        self.assertTrue(all(r["source_capture_sha256_prefix"] == "5049d4521caf6274" for r in bankura))


if __name__ == "__main__":
    unittest.main(verbosity=2)
