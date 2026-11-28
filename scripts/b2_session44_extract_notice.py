#!/usr/bin/env python3
"""Extract searchable text from the captured WBSIDCL Consultant Task Force PDF.

Offline-only: reads the already captured PDF; does not fetch or follow URLs.
"""
from __future__ import annotations
import argparse
import datetime as dt
import hashlib
import json
import pathlib
import subprocess
import tempfile
from pypdf import PdfReader

EXPECTED_PDFS = {
    "route-05.bin": ("81f54dd9af9e4c870b36f1ee8be805b67ee47783a66fd304d7ae867f74b15bdf", "https://www.wbsidcl.in/attachments/article/169/MSMET%20Website.pdf", 46071721110),
    "route-08.bin": ("c4e6937e3bf9628914ede5ec804a4546af6e353c6c39d9e604a9df87f56a5d84", "https://www.wbsidcl.in/attachments/article/112/Technical%20Advisor%20%28Electrical%29.pdf", 46072156865),
    "route-09.bin": ("7fecea6e7fed1bb341218569fa507241caa0c09536cb38a5af4acb134c94e997", "https://www.wbsidcl.in/attachments/article/150/Corrigendum%20dated%2002.04.25.pdf", 46072156865),
    "route-13.bin": ("451ca5342df0765cce78bc01999a71f133f8fe6336998b35051139fe95032861", "https://www.wbsidcl.in/attachments/article/421/WBSIDCL_Advertisement_Notice_F.pdf", 46073053845),
}
EXPECTED_SHA256 = EXPECTED_PDFS["route-05.bin"][0]
DEFAULT_PDF = pathlib.Path(
    "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/"
    "session44-wbsidcl/run-46071721110/wbsidcl-in/route-05.bin"
)

def extract_pdf(pdf_path: pathlib.Path, expected_sha256: str | None = None, source_url: str | None = None, use_ocr: bool = False) -> tuple[str, dict]:
    raw = pdf_path.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    expected, registered_url, source_capture_run = EXPECTED_PDFS.get(pdf_path.name, (None, None, None))
    expected = expected_sha256 or expected
    if expected is None or digest != expected:
        raise ValueError(f"Captured PDF hash mismatch/unregistered file: {digest}")
    source_url = source_url or registered_url
    if not source_url:
        raise ValueError("Source URL is required for unregistered PDF")
    reader = PdfReader(str(pdf_path), strict=False)
    pages = [page.extract_text() or "" for page in reader.pages]
    text = "\n\n".join(f"--- PAGE {i+1} ---\n{value}" for i, value in enumerate(pages))
    ocr_performed = False
    if use_ocr and len(text.strip()) < 100:
        with tempfile.TemporaryDirectory() as temp_dir:
            prefix = pathlib.Path(temp_dir) / "page"
            subprocess.run(["pdftoppm", "-png", "-r", "200", str(pdf_path), str(prefix)], check=True, capture_output=True)
            images = sorted(pathlib.Path(temp_dir).glob("page-*.png"))
            ocr_pages = []
            for page_no, image_path in enumerate(images, start=1):
                result = subprocess.run(["tesseract", str(image_path), "stdout", "--psm", "6"], check=True, capture_output=True, text=True)
                ocr_pages.append(f"--- OCR PAGE {page_no} ---\n{result.stdout.strip()}")
            text = "\n\n".join(ocr_pages)
            ocr_performed = True
    meta = {
        "schema": "m5-b2-session44-pdf-text-extraction/1",
        "source_capture_run": source_capture_run,
        "source_url": source_url,
        "pdf_sha256": digest,
        "pdf_bytes": len(raw),
        "page_count": len(reader.pages),
        "extracted_text_characters": len(text),
        "extraction_library": "pypdf",
        "ocr_performed": ocr_performed,
        "ocr_engine": "tesseract" if ocr_performed else None,
        "network_access": False,
        "extracted_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "limitations": [
            "OCR performed with Tesseract on rendered pages; recognition errors are possible." if ocr_performed else "Embedded PDF text extraction; no OCR.",
            "PDF text extraction does not establish current vacancy status.",
            "Page last-modified metadata is not an application deadline; the deadline must be read from the extracted notice.",
        ],
    }
    return text, meta

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pdf", default=str(DEFAULT_PDF))
    parser.add_argument("--expected-sha")
    parser.add_argument("--source-url")
    parser.add_argument("--ocr", action="store_true")
    parser.add_argument("--output-text", required=True)
    parser.add_argument("--output-meta", required=True)
    args = parser.parse_args(argv)
    text, meta = extract_pdf(pathlib.Path(args.pdf), expected_sha256=args.expected_sha, source_url=args.source_url, use_ocr=args.ocr)
    pathlib.Path(args.output_text).write_text(text + "\n", encoding="utf-8")
    pathlib.Path(args.output_meta).write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(meta, indent=2))

if __name__ == "__main__":
    main()
