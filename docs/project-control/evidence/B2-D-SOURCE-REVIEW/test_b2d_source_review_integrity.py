import sys
import tempfile
import unittest
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[4]
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from b2d_source_review_integrity import audit_source_reviews, read_xlsx_rows, scan_standalone_workbooks


class B2DSourceReviewIntegrityTests(unittest.TestCase):
    def test_54_row_source_review_coverage_and_provenance_reconcile(self):
        result = audit_source_reviews(ROOT)
        self.assertEqual(result["coverage_rows"], 54)
        self.assertEqual(result["canonical_noncorpus_rows"], 54)
        self.assertEqual(result["reconciliation_rows"], 54)
        self.assertEqual(result["source_review_rows"], 54)
        self.assertEqual(result["exact_key_matches"], 53)
        self.assertEqual(result["explicit_key_mappings"], 1)
        self.assertEqual(result["source_review_url_references"], 183)
        self.assertEqual(result["source_review_rows_with_url"], 54)
        self.assertEqual(result["source_review_rows_with_check_date"], 54)
        self.assertEqual(result["source_review_rows_with_primary_evidence"], 54)
        self.assertEqual(result["source_review_rows_with_next_action"], 54)
        self.assertEqual(result["source_review_rows_with_confidence"], 54)
        self.assertEqual(result["source_review_rows_with_no_change"], 54)
        self.assertEqual(result["malformed_source_urls"], 0)
        self.assertEqual(result["canonical_or_assignment_changes"], 0)
        self.assertEqual(result["empty_evidence_references"], 0)
        self.assertEqual(result["source_file_pointer_errors"], 0)

    def test_session_distribution_and_explicit_kalyani_alias(self):
        result = audit_source_reviews(ROOT)
        self.assertEqual(result["source_session_counts"], {31: 14, 32: 6, 33: 6, 34: 6, 35: 6, 36: 6, 37: 10})
        self.assertEqual(result["mapped_row"], {
            "canonical_slug": "university-of-kalyani",
            "source_review_slug": "kalyani-university",
            "basis": "SESSION35_EXACT_NAME_CATEGORY_KEY_MAP",
        })

    def test_historical_214_json_csv_hash_and_current_cohort(self):
        result = audit_source_reviews(ROOT)["historical_214"]
        self.assertEqual(result["json_rows"], 214)
        self.assertEqual(result["csv_rows"], 214)
        self.assertEqual(result["unique_slugs"], 214)
        self.assertEqual(result["unique_hosts"], 214)
        self.assertEqual(result["json_csv_key_field_matches"], 214)
        self.assertEqual(result["current_corpus_slug_matches"], 214)
        self.assertEqual(result["current_corpus_host_matches"], 214)
        self.assertEqual(result["json_sha256"], "14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27")
        self.assertEqual(result["parser_distribution"], {"custom": 101, "nic": 91, "s3waas": 22})

    def test_b2b_historical_matches_do_not_promote_current_identity(self):
        result = audit_source_reviews(ROOT)["historical_214"]
        self.assertEqual(result["b2b_historical_rows"], 214)
        self.assertEqual(result["b2b_host_matches"], 214)
        self.assertEqual(result["b2b_name_matches"], 214)
        self.assertEqual(result["b2b_source_url_matches"], 214)
        self.assertEqual(result["b2b_current_identity_statuses"], {"UNVERIFIED": 214})

    def test_original_13_plus_2_source_artifacts_remain_missing(self):
        result = audit_source_reviews(ROOT)["historical_214"]
        self.assertEqual(set(result["missing_original_dispute_artifacts"]), {
            "family_reconciliation.json",
            "adjudication_register.json",
            "db_watch_config.json",
            "host_profiles.json",
        })
        self.assertTrue(all(not paths for paths in result["missing_original_dispute_artifacts"].values()))

    def test_historical_dispute_and_identity_gates_remain_open(self):
        result = audit_source_reviews(ROOT)
        self.assertEqual(result["residual_statuses"]["R-001"], "BLOCKED")
        self.assertEqual(result["residual_statuses"]["R-002"], "BLOCKED")
        self.assertEqual(result["residual_statuses"]["R-003"], "NOT_ADJUDICATED")
        self.assertEqual(result["residual_statuses"]["R-005"], "SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS")

    def test_four_standalone_workbooks_and_priority_recovery_sheets_are_scanned(self):
        workbooks, candidates = scan_standalone_workbooks(ROOT)
        self.assertEqual(len(workbooks), 4)
        self.assertEqual({item["name"] for item in workbooks}, {
            "B0_214_Parser_Recovery_Evidence.xlsx",
            "B0_54_NonCorpus_Senior_Review.xlsx",
            "Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx",
            "Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx",
        })
        self.assertTrue(all(len(item["sha256"]) == 64 for item in workbooks))
        self.assertTrue(all(item["sheets"] for item in workbooks))
        self.assertTrue(any(item["sheet"] == "Recovery Ledger" and item.get("priority") for item in candidates))
        self.assertTrue(any(item["sheet"] == "Recovery disposition" and item.get("priority") for item in candidates))

    def test_xlsx_reader_extracts_shared_and_inline_strings(self):
        workbook_xml = (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
            'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
            '<sheets><sheet name="Evidence" sheetId="1" r:id="rId1"/></sheets></workbook>'
        )
        rels_xml = (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rId1" Target="worksheets/sheet1.xml" '
            'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet"/>'
            '</Relationships>'
        )
        shared_xml = (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            '<si><t>13 family disputes</t></si></sst>'
        )
        sheet_xml = (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            '<sheetData><row r="1"><c r="A1" t="s"><v>0</v></c>'
            '<c r="B1" t="inlineStr"><is><t>AGENT_DECISION</t></is></c>'
            '</row></sheetData></worksheet>'
        )
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "fixture.xlsx"
            with ZipFile(path, "w", ZIP_DEFLATED) as archive:
                archive.writestr("xl/workbook.xml", workbook_xml)
                archive.writestr("xl/_rels/workbook.xml.rels", rels_xml)
                archive.writestr("xl/sharedStrings.xml", shared_xml)
                archive.writestr("xl/worksheets/sheet1.xml", sheet_xml)
            sheets, hits = read_xlsx_rows(path)
        self.assertEqual(sheets, [{"sheet": "Evidence", "rows": 1}])
        self.assertEqual(len(hits), 1)
        self.assertIn("13 family disputes", hits[0]["text"])
        self.assertIn("AGENT_DECISION", hits[0]["text"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
