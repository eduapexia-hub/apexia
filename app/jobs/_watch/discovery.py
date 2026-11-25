"""M5 WP-M5.2 — listing discovery and pagination for the table layout.

Standard library only. The fetch function is injected, so the module makes no network
calls by itself and is fully testable from recorded pages.

Rules (the site is the authority; nothing is constructed by guessing URLs):
- The next page is the link inside the site's own pagination block whose text is a
  next marker (» › next) or which carries rel="next". Blocks are found by aria-label
  "Pagination" or a class containing "pagination" / "pegination" (the live site
  misspells the class; both are accepted).
- The next link must resolve to the same host as the listing being read.
- Stop reasons (always reported, never silent):
    NO_NEXT_LINK   the last page has no next link (normal end)
    LOOP           the next link points to a page already read
    BOUND          max_pages reached while a next link still exists
    CROSS_HOST     the next link leaves the listing's host; not followed
    FETCH_ERROR    a page could not be fetched (HTTP status != 200 or an exception); not retried
- The site's declared total ("Page - 1 of 42") is recorded as a claim. It is compared with
  the number of pages actually followed, and any gap is reported as a discrepancy.
  It never sets the bound and never adds pages.
- Items are de-duplicated across pages. The key is the attachment URL when present,
  otherwise (title, description, start_raw, end_raw). Duplicates are counted and reported.
"""
import html as htmllib
import re
import sys
import pathlib
from urllib.parse import urljoin, urlsplit

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from reader_table import read_listing  # noqa: E402

HARD_MAX_PAGES = 200
DEFAULT_MAX_PAGES = 50

NAV_BLOCK = re.compile(
    r'<(div|nav|ul)\b[^>]*?(?:aria-label="Pagination"|class="[^"]*\b(?:pagination|pegination)\b[^"]*")[^>]*>(.*?)</\1>',
    re.I | re.S,
)
ANCHOR = re.compile(r"<a\b([^>]*)>(.*?)</a>", re.I | re.S)
HREF = re.compile(r'href="([^"]*)"', re.I)
NEXT_TEXT = {"»", "›", "next", "next »", "next ›"}
DECLARED_TOTAL = re.compile(r"Page\s*-\s*(\d+)\s*of\s*(\d+)", re.I)


def _text(s):
    return re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def find_next_link(page_html, page_url):
    """Absolute URL of the next page according to the site's pagination block, or None."""
    for m in NAV_BLOCK.finditer(page_html or ""):
        for a in ANCHOR.finditer(m.group(2)):
            attrs, inner = a.group(1), a.group(2)
            href = HREF.search(attrs)
            if not href or not href.group(1).strip():
                continue
            is_next = _text(inner).lower() in NEXT_TEXT or re.search(r'rel="next"', attrs, re.I)
            if is_next:
                return urljoin(page_url, htmllib.unescape(href.group(1).strip()))
    return None


def declared_total(page_html):
    """The site's declared page total, e.g. 42 from 'Page - 1 of 42', or None."""
    m = DECLARED_TOTAL.search(page_html or "")
    return int(m.group(2)) if m else None


def _item_key(item):
    if item.get("attachment_url"):
        return ("att", item["attachment_url"])
    return ("row", item["title"], item["description"], item["start_raw"], item["end_raw"])


def discover(start_url, fetch, max_pages=DEFAULT_MAX_PAGES):
    """Follow the listing's own next links from start_url.

    fetch(url) -> (http_status, html_text). It may raise; a raise is FETCH_ERROR.
    Returns a dict with pages, items, duplicates, stop_reason, declared_total, discrepancy.
    """
    max_pages = max(1, min(int(max_pages), HARD_MAX_PAGES))
    host = urlsplit(start_url).netloc
    seen_urls, pages, items, keys = set(), [], [], set()
    duplicates = 0
    declared = None
    stop = None
    url = start_url

    while True:
        if url in seen_urls:
            stop = "LOOP"
            break
        if len(pages) >= max_pages:
            stop = "BOUND"
            break
        seen_urls.add(url)
        try:
            status, body = fetch(url)
        except Exception as exc:  # noqa: BLE001 - reported, not retried
            pages.append({"url": url, "http_status": None, "state": "FETCH_ERROR", "reason": f"{type(exc).__name__}: {exc}", "items": 0})
            stop = "FETCH_ERROR"
            break
        if status != 200:
            pages.append({"url": url, "http_status": status, "state": "FETCH_ERROR", "reason": f"HTTP {status}", "items": 0})
            stop = "FETCH_ERROR"
            break

        if declared is None:
            declared = declared_total(body)
        read = read_listing(body, url)
        pages.append({"url": url, "http_status": status, "state": read["state"], "reason": read["reason"], "items": len(read["items"])})
        for it in read["items"]:
            k = _item_key(it)
            if k in keys:
                duplicates += 1
            else:
                keys.add(k)
                items.append(it)

        nxt = find_next_link(body, url)
        if nxt is None:
            stop = "NO_NEXT_LINK"
            break
        if urlsplit(nxt).netloc != host:
            stop = "CROSS_HOST"
            break
        url = nxt

    discrepancy = None
    if declared is not None and stop == "NO_NEXT_LINK" and declared != len(pages):
        discrepancy = f"site declares {declared} pages; {len(pages)} followed before the site's own pagination ended"
    return {
        "start_url": start_url,
        "stop_reason": stop,
        "pages": pages,
        "pages_followed": len(pages),
        "declared_total": declared,
        "discrepancy": discrepancy,
        "items": items,
        "duplicates": duplicates,
        "max_pages": max_pages,
    }
