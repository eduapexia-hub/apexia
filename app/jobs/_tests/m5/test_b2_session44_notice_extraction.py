import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))
from b2_session44_extract_notice import DEFAULT_PDF, EXPECTED_SHA256, extract_pdf

class B2Session44NoticeExtractionTests(unittest.TestCase):
    def test_technical_advisor_pdf_hash_and_text(self):
        pdf = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/session44-wbsidcl/run-46072156865/wbsidcl-in/route-08.bin"
        text, meta = extract_pdf(pdf, use_ocr=True)
        self.assertEqual(meta["pdf_sha256"], "c4e6937e3bf9628914ede5ec804a4546af6e353c6c39d9e604a9df87f56a5d84")
        self.assertEqual(meta["source_capture_run"], 46072156865)
        self.assertGreater(meta["page_count"], 0)
        self.assertGreater(len(text), 100)
        self.assertTrue(meta["ocr_performed"])
        self.assertTrue(any("OCR performed" in x for x in meta["limitations"]))

    def test_corrigendum_pdf_hash_and_text(self):
        pdf = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/session44-wbsidcl/run-46072156865/wbsidcl-in/route-09.bin"
        text, meta = extract_pdf(pdf, use_ocr=True)
        self.assertEqual(meta["pdf_sha256"], "7fecea6e7fed1bb341218569fa507241caa0c09536cb38a5af4acb134c94e997")
        self.assertEqual(meta["source_capture_run"], 46072156865)
        self.assertGreater(meta["page_count"], 0)
        self.assertGreater(len(text), 100)
        self.assertTrue(meta["ocr_performed"])
        self.assertTrue(any("OCR performed" in x for x in meta["limitations"]))

    def test_retired_officers_2026_notice_pdf_hash_and_text(self):
        pdf = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/session44-wbsidcl/run-46073053845/wbsidcl-in/route-13.bin"
        text, meta = extract_pdf(pdf)
        self.assertEqual(meta["pdf_sha256"], "451ca5342df0765cce78bc01999a71f133f8fe6336998b35051139fe95032861")
        self.assertEqual(meta["source_capture_run"], 46073053845)
        self.assertIn("Investor Handholding", text)
        self.assertIn("04.11.2026", text)
        self.assertFalse(meta["ocr_performed"])
        self.assertTrue(any("no OCR" in x for x in meta["limitations"]))

    def test_captured_consultant_attachment_hash_and_text(self):
        text, meta = extract_pdf(ROOT / DEFAULT_PDF)
        self.assertEqual(meta["pdf_sha256"], EXPECTED_SHA256)
        self.assertEqual(meta["pdf_bytes"], 369450)
        self.assertGreaterEqual(meta["page_count"], 1)
        self.assertGreater(len(text), 100)
        self.assertIn("Consultant", text)
        self.assertIn("MSME", text)
        self.assertFalse(meta["ocr_performed"])
        self.assertTrue(any("no OCR" in x for x in meta["limitations"]))
        self.assertFalse(meta["network_access"])

if __name__ == "__main__":
    unittest.main(verbosity=2)
