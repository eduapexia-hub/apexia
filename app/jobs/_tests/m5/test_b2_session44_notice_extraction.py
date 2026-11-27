import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))
from b2_session44_extract_notice import DEFAULT_PDF, EXPECTED_SHA256, extract_pdf

class B2Session44NoticeExtractionTests(unittest.TestCase):
    def test_captured_consultant_attachment_hash_and_text(self):
        text, meta = extract_pdf(ROOT / DEFAULT_PDF)
        self.assertEqual(meta["pdf_sha256"], EXPECTED_SHA256)
        self.assertEqual(meta["pdf_bytes"], 369450)
        self.assertGreaterEqual(meta["page_count"], 1)
        self.assertGreater(len(text), 100)
        self.assertIn("Consultant", text)
        self.assertIn("MSME", text)
        self.assertFalse(meta["ocr_performed"])
        self.assertFalse(meta["network_access"])

if __name__ == "__main__":
    unittest.main(verbosity=2)
