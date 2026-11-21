"""M5 WP-M5.1 — listing reader for the table layout used by s3waas-family district sites.

Standard library only. Pure function over HTML text; no network access.

Output states (never silently collapsed):
  ITEMS         the listing table was found and its rows were read (row errors reported separately)
  EMPTY         the site states that no notice matches the category (explicit message or header-only table)
  UNRECOGNISED  neither a recognisable table nor the empty message was found. Never treated as empty.

Titles, descriptions and date strings are kept VERBATIM (whitespace collapsed only). Dates are parsed
strictly as dd/mm/yyyy; an unparseable date is kept as raw text with iso = None.

Kind classification is rule-based and explainable: the matched rule is returned with the kind.
Unmatched titles are 'unclassified', never guessed.
"""
import datetime
import json
import re
import sys
from html.parser import HTMLParser
from urllib.parse import urljoin

EMPTY_MESSAGE = re.compile(r"no notice matched this category", re.I)
DATE_RE = re.compile(r"^(\d{2})/(\d{2})/(\d{4})$")
EXPECTED_HEADERS = ["title", "description", "start date", "end date", "file"]


def _norm(s):
    return re.sub(r"\s+", " ", s or "").strip()


class _TableParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables = []
        self._stack = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "table":
            self._stack.append({"caption": "", "rows": [], "row": None, "cell": None, "in_caption": False, "nested": False})
            if len(self._stack) > 1:
                self._stack[-2]["nested"] = True
            return
        if not self._stack:
            return
        t = self._stack[-1]
        if tag == "tr":
            t["row"] = []
        elif tag in ("td", "th"):
            if t["row"] is None:
                t["row"] = []
            t["cell"] = {"text": [], "th": tag == "th", "links": []}
        elif tag == "a" and t["cell"] is not None:
            t["cell"]["links"].append(a.get("href", "") or "")
        elif tag == "caption":
            t["in_caption"] = True

    def handle_endtag(self, tag):
        if not self._stack:
            return
        t = self._stack[-1]
        if tag in ("td", "th") and t["cell"] is not None:
            if t["row"] is None:
                t["row"] = []
            t["row"].append(t["cell"])
            t["cell"] = None
        elif tag == "tr" and t["row"] is not None:
            if t["row"]:
                t["rows"].append(t["row"])
            t["row"] = None
        elif tag == "caption":
            t["in_caption"] = False
        elif tag == "table":
            done = self._stack.pop()
            self.tables.append(done)

    def handle_data(self, data):
        if not self._stack:
            return
        t = self._stack[-1]
        if t["cell"] is not None:
            t["cell"]["text"].append(data)
        elif t["in_caption"]:
            t["caption"] += data


def _cell_text(cell):
    return _norm("".join(cell["text"]))


def _parse_date(raw):
    m = DATE_RE.match(raw)
    if not m:
        return None
    d, mo, y = (int(x) for x in m.groups())
    try:
        return datetime.date(y, mo, d).isoformat()
    except ValueError:
        return None


def classify_kind(title):
    """Return {'kind': ..., 'rule': ...}. Rules are ordered; the first match wins."""
    t = (title or "").lower()
    rules = [
        ("cancellation", r"\bcancel", "title contains 'cancel'"),
        ("corrigendum", r"corrigend|amendment|\bmodification|\brevised\b|\baddendum", "title contains a correction word"),
        ("admit_card", r"admit\s*card|call\s*letter|hall\s*ticket", "title names an admit card or call letter"),
        ("result", r"\bresults?\b|merit\s*list", "title names a result or merit list"),
        ("panel", r"\bpann?el\b", "title names a panel (including the misspelling 'Pannel' seen in a live district listing)"),
        ("application", r"advertis|recruitment|applications?\s+(?:are\s+)?invited|\bvacanc", "title names an advertisement, recruitment or vacancy"),
    ]
    for kind, pattern, why in rules:
        if re.search(pattern, t):
            return {"kind": kind, "rule": why}
    return {"kind": "unclassified", "rule": "no rule matched"}


def read_listing(html, listing_url):
    """Read one listing page. Returns a dict with state, reason, items, row_errors."""
    parser = _TableParser()
    parser.feed(html or "")
    parser.close()
    result = {"listing_url": listing_url, "state": None, "reason": "", "items": [], "row_errors": []}

    target = None
    for t in parser.tables:
        if not t["rows"]:
            continue
        header = [_cell_text(c).lower() for c in t["rows"][0]]
        if all(c["th"] for c in t["rows"][0]) and all(h in header for h in EXPECTED_HEADERS[:4]):
            target = t
            break

    if target is None:
        plain = _norm(re.sub(r"<[^>]+>", " ", html or ""))
        if EMPTY_MESSAGE.search(plain):
            result.update(state="EMPTY", reason="site states no notice matches this category")
        else:
            result.update(state="UNRECOGNISED", reason="no listing table with Title/Description/Start Date/End Date headers, and no empty-state message")
        return result

    if target["nested"]:
        result.update(state="UNRECOGNISED", reason="listing table contains a nested table; not read to avoid mis-assigning cells")
        return result

    body = target["rows"][1:]
    if not body:
        result.update(state="EMPTY", reason="listing table has headers and no data rows")
        return result

    for idx, row in enumerate(body, start=1):
        if len(row) != 5:
            result["row_errors"].append({"row": idx, "cells": len(row), "text": " | ".join(_cell_text(c) for c in row)[:300]})
            continue
        title, desc, start_raw, end_raw, file_cell = (_cell_text(row[0]), _cell_text(row[1]), _cell_text(row[2]), _cell_text(row[3]), row[4])
        attach = next((urljoin(listing_url, h) for h in file_cell["links"] if h.strip()), None)
        item = {
            "title": title,
            "description": desc,
            "start_date": _parse_date(start_raw),
            "start_raw": start_raw,
            "end_date": _parse_date(end_raw),
            "end_raw": end_raw,
            "attachment_url": attach,
            "source_url": listing_url,
            "kind": classify_kind(title),
        }
        result["items"].append(item)

    result["state"] = "ITEMS"
    result["reason"] = f"{len(result['items'])} item(s) read; {len(result['row_errors'])} row error(s)"
    return result


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("usage: reader_table.py <listing.html> <listing_url>")
    with open(sys.argv[1], encoding="utf-8", errors="replace") as fh:
        print(json.dumps(read_listing(fh.read(), sys.argv[2]), ensure_ascii=False, indent=2))
