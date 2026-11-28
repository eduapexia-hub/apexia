#!/usr/bin/env python3
"""Focused tests for the bounded B2-D recovery-disposition register."""
import csv
import tempfile
import unittest
from pathlib import Path
from b2d_replacement_disposition_integrity import REGISTER, validate


class ReplacementDispositionTests(unittest.TestCase):
    def test_exact_13_plus_2_population(self):
        self.assertEqual(validate(), {"total": 15, "family": 13, "listing": 2})

    def test_all_original_substantive_fields_remain_unknown(self):
        with REGISTER.open(encoding="utf-8-sig", newline="") as handle:
            rows = list(csv.DictReader(handle))
        for row in rows:
            self.assertEqual(row["original_case_id"], "NOT_RECOVERED")
            self.assertEqual(row["original_dispute_definition"], "NOT_RECOVERED")
            self.assertEqual(row["compared_value_a"], "UNKNOWN")
            self.assertEqual(row["compared_value_b"], "UNKNOWN")
            self.assertEqual(row["individual_historical_decision"], "NOT_RECOVERED")

    def test_later_discrepancy_populations_are_not_mapped(self):
        with REGISTER.open(encoding="utf-8-sig", newline="") as handle:
            rows = list(csv.DictReader(handle))
        for row in rows:
            self.assertIn("Do not map", row["prohibited_substitution"])

    def test_wrong_denominator_fails(self):
        with REGISTER.open(encoding="utf-8-sig", newline="") as handle:
            rows = list(csv.DictReader(handle))
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "bad.csv"
            with path.open("w", encoding="utf-8", newline="") as handle:
                writer = csv.DictWriter(handle, fieldnames=rows[0].keys())
                writer.writeheader()
                writer.writerows(rows[:-1])
            with self.assertRaisesRegex(ValueError, "15 unique"):
                validate(path)

    def test_invented_historical_decision_fails(self):
        with REGISTER.open(encoding="utf-8-sig", newline="") as handle:
            rows = list(csv.DictReader(handle))
        rows[0]["individual_historical_decision"] = "AGENT_DECISION"
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "bad.csv"
            with path.open("w", encoding="utf-8", newline="") as handle:
                writer = csv.DictWriter(handle, fieldnames=rows[0].keys())
                writer.writeheader()
                writer.writerows(rows)
            with self.assertRaisesRegex(ValueError, "individual_historical_decision"):
                validate(path)


if __name__ == "__main__":
    unittest.main(verbosity=2)
