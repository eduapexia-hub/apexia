#!/usr/bin/env python3
"""Independent integrity checks for the Session 44 WBSIDCL evidence package."""
from __future__ import annotations

import csv
import hashlib
import json
import pathlib
import re
import unittest
from urllib.parse import urlsplit

ROOT = pathlib.Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
CAPTURE_RUN = 46073053845
CAPTURE_DIR = EVIDENCE / "route-captures/session44-wbsidcl" / f"run-{CAPTURE_RUN}"
MANIFEST_PATH = CAPTURE_DIR / "manifest.json"
ROW_CSV = EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION44.csv"

PDFS = {
    "route-05": (46071721110, "81f54dd9af9e4c870b36f1ee8be805b67ee47783a66fd304d7ae867f74b15bdf", False,
                 "https://www.wbsidcl.in/attachments/article/169/MSMET%20Website.pdf"),
    "route-08": (46072156865, "c4e6937e3bf9628914ede5ec804a4546af6e353c6c39d9e604a9df87f56a5d84", True,
                 "https://www.wbsidcl.in/attachments/article/112/Technical%20Advisor%20%28Electrical%29.pdf"),
    "route-09": (46072156865, "7fecea6e7fed1bb341218569fa507241caa0c09536cb38a5af4acb134c94e997", True,
                 "https://www.wbsidcl.in/attachments/article/150/Corrigendum%20dated%2002.04.25.pdf"),
    "route-13": (46073053845, "451ca5342df0765cce78bc01999a71f133f8fe6336998b35051139fe95032861", False,
                 "https://www.wbsidcl.in/attachments/article/421/WBSIDCL_Advertisement_Notice_F.pdf"),
}


class Session45WBSIDCLevidenceIntegrityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        with ROW_CSV.open("r", encoding="utf-8-sig", newline="") as handle:
            cls.rows = list(csv.DictReader(handle))

    def test_manifest_is_robots_first_same_origin_and_route_states_are_exact(self):
        self.assertEqual(self.manifest["schema"], "m5-b2-session44-wbsidcl-pagination-capture/1")
        self.assertEqual(self.manifest["evidence_class"], "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE")
        capture = self.manifest["capture"]
        self.assertEqual(capture["robots"]["requested_url"], "https://www.wbsidcl.in/robots.txt")
        self.assertEqual(capture["robots"]["http_status"], 404)
        routes = capture["routes"]
        self.assertEqual(len(routes), 13)
        states = {(r["route_id"], r["state"], r["http_status"]) for r in routes}
        self.assertEqual(sum(1 for _, state, status in states if state == "FETCHED" and status == 200), 12)
        self.assertIn(("downloads-recruitment-category", "HTTP_ERROR", 404), states)
        origins = {urlsplit(r["url"]).netloc for r in self.manifest["assignment"]["routes"]}
        self.assertEqual(origins, {"www.wbsidcl.in"})
        self.assertEqual(self.manifest["wordpress_api_probes"], "DISABLED")
        self.assertEqual(self.manifest["application_submission"], "NOT_PERFORMED")
        self.assertEqual(self.manifest["canonical_or_assignment_changes"], "NONE")
        self.assertEqual(self.manifest["robots_policy"], "robots.txt fetched first; 401/403 denied; unavailable/unknown fails closed; 404/410 treated as no published rules")

    def test_all_three_pagination_pages_and_terminal_state_are_proven(self):
        expected = [10, 10, 8]
        for page, count in enumerate(expected, start=1):
            path = CAPTURE_DIR / "wbsidcl-in" / f"route-0{page}.html"
            html = path.read_text(encoding="utf-8")
            self.assertIn(f"Page {page} of 3", html)
            tbody = re.search(r"<tbody\\b[^>]*>(.*?)</tbody>", html, flags=re.I | re.S)
            self.assertIsNotNone(tbody, f"page {page} has no notice tbody")
            rows = re.findall(r"<tr\\b", tbody.group(1), flags=re.I)
            self.assertEqual(len(rows), count, f"page {page} notice count mismatch")
        terminal = (CAPTURE_DIR / "wbsidcl-in/route-03.html").read_text(encoding="utf-8")
        pagination = re.search(r'<div class="pagination">(.*?)</div>', terminal, flags=re.I | re.S)
        self.assertIsNotNone(pagination)
        self.assertIn('class="disabled"><a>Next</a>', pagination.group(1))
        self.assertIn('class="disabled"><a>End</a>', pagination.group(1))

    def test_row_level_adjudication_matches_capture_and_preserves_no_change_boundary(self):
        self.assertEqual(len(self.rows), 1)
        row = self.rows[0]
        self.assertEqual(row["record_id"], "M5-FA-057")
        self.assertEqual(row["notice_items_by_page"], "10, 10, 8")
        self.assertEqual(row["notice_items_total"], "28")
        self.assertEqual(row["route_capture_run"], str(CAPTURE_RUN))
        self.assertEqual(row["route_count"], "13")
        self.assertEqual(row["http_200_count"], "12")
        self.assertEqual(row["http_404_count"], "1")
        self.assertEqual(row["canonical_or_assignment_change"], "NONE")
        self.assertTrue(row["external_hosts_fetched"].startswith("NONE"))
        self.assertIn("NO CURRENT OPEN APPLICATION CONFIRMED", row["open_vacancy_status"])

    def test_each_extracted_pdf_has_exact_source_run_hash_and_extraction_mode(self):
        for stem, (run_id, expected_hash, expected_ocr, expected_url) in PDFS.items():
            directory = EVIDENCE / "route-captures/session44-wbsidcl" / f"run-{run_id}" / "wbsidcl-in"
            pdf = directory / f"{stem}.bin"
            extracted = directory / f"{stem}.extracted.txt"
            metadata = json.loads((directory / f"{stem}.extraction.json").read_text(encoding="utf-8"))
            actual_hash = hashlib.sha256(pdf.read_bytes()).hexdigest()
            self.assertEqual(actual_hash, expected_hash, stem)
            self.assertEqual(metadata["pdf_sha256"], actual_hash, stem)
            self.assertEqual(metadata["source_capture_run"], run_id, stem)
            self.assertEqual(metadata["source_url"], expected_url, stem)
            self.assertEqual(metadata["ocr_performed"], expected_ocr, stem)
            self.assertEqual(metadata["network_access"], False, stem)
            self.assertTrue(extracted.is_file(), stem)
            self.assertGreater(len(extracted.read_text(encoding="utf-8")), 500, stem)

    def test_extracted_notice_text_supports_roles_and_historical_deadlines(self):
        base = EVIDENCE / "route-captures/session44-wbsidcl"
        consultant = (base / "run-46071721110/wbsidcl-in/route-05.extracted.txt").read_text(encoding="utf-8").lower()
        advisor = (base / "run-46072156865/wbsidcl-in/route-08.extracted.txt").read_text(encoding="utf-8").lower()
        corrigendum = (base / "run-46072156865/wbsidcl-in/route-09.extracted.txt").read_text(encoding="utf-8").lower()
        retired = (base / "run-46073053845/wbsidcl-in/route-13.extracted.txt").read_text(encoding="utf-8").lower()
        self.assertIn("consultant (task force)", consultant)
        self.assertIn("25.05.2025", consultant)
        self.assertIn("technical advisor (electrical)", advisor)
        self.assertIn("05.03.2025", advisor)
        self.assertIn("corrigendum", corrigendum)
        self.assertIn("textile", corrigendum)
        self.assertIn("retired government officers", retired)
        self.assertIn("04.11.2026", retired)


if __name__ == "__main__":
    unittest.main(verbosity=2)
