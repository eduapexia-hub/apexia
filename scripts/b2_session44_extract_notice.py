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
from pypdf import PdfReader

EXPECTED_SHA256 = "81f54dd9af9e4c870b36f1ee8be805b67ee47783a66fd304d7ae867f74b15bdf"
DEFAULT_PDF = pathlib.Path(
    "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/"
    "session44-wbsidcl/run-46071721110/wbsidcl-in/route-05.bin"
)

def extract_pdf(pdf_path: pathlib.Path) -> tuple[str, dict]:
    raw = pdf_path.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    if digest != EXPECTED_SHA256:
        raise ValueError(f"Captured PDF hash mismatch: {digest}")
    reader = PdfReader(str(pdf_path), strict=False)
    pages = [page.extract_text() or "" for page in reader.pages]
    text = "\n\n".join(f"--- PAGE {i+1} ---\n{value}" for i, value in enumerate(pages))
    meta = {
        "schema": "m5-b2-session44-pdf-text-extraction/1",
        "source_capture_run": 46071721110,
        "source_url": "https://www.wbsidcl.in/attachments/article/169/MSMET%20Website.pdf",
        "pdf_sha256": digest,
        "pdf_bytes": len(raw),
        "page_count": len(reader.pages),
        "extracted_text_characters": len(text),
        "extraction_library": "pypdf",
        "ocr_performed": False,
        "network_access": False,
        "extracted_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "limitations": [
            "Text extraction only; no OCR.",
            "PDF text extraction does not establish current vacancy status.",
            "Source page says attachment last modified 04-05-25; the notice lifecycle/deadline must be read from the extracted document.",
        ],
    }
    return text, meta

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pdf", default=str(DEFAULT_PDF))
    parser.add_argument("--output-text", required=True)
    parser.add_argument("--output-meta", required=True)
    args = parser.parse_args(argv)
    text, meta = extract_pdf(pathlib.Path(args.pdf))
    pathlib.Path(args.output_text).write_text(text + "\n", encoding="utf-8")
    pathlib.Path(args.output_meta).write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(meta, indent=2))

if __name__ == "__main__":
    main()
