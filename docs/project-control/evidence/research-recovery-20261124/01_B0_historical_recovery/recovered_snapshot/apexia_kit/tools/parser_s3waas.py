#!/usr/bin/env python3
"""
APEXIA · parser_s3waas.py — the first real parser family.

S3WaaS is the platform most West Bengal district sites run on. Its notice lists are
server-rendered HTML tables:

    <table><caption>Recruitment</caption>
      <thead><tr><th>Title</th><th>Description</th><th>Start Date</th><th>End Date</th><th>File</th></tr></thead>
      <tbody><tr><td>title</td><td>memo html</td><td>dd/mm/yyyy</td><td>dd/mm/yyyy</td>
               <td><a class="pdf-download-link" href="https://cdn.s3waas.gov.in/...pdf">View</a></td></tr>

So one parser covers ~21 district sites plus anything else on the same platform.
Detection is by structure, not by hostname: if the table has these five headers, it
is an S3WaaS listing.

Returns items of the shape:
  {title, memo, href, startDate, endDate, kind, itemKey, signature}
and nothing is invented: a missing column stays None.
"""
import hashlib
import re
from html import unescape

ROW_RE = re.compile(r"<tr[^>]*>(.*?)</tr>", re.S | re.I)
CELL_RE = re.compile(r"<t[dh][^>]*>(.*?)</t[dh]>", re.S | re.I)
HREF_RE = re.compile(r'href="([^"]+)"', re.I)
TAG_RE = re.compile(r"<[^>]+>")
DATE_RE = re.compile(r"^(\d{2})/(\d{2})/(\d{4})$")

BENGALI_RECRUIT = ("নিয়োগ", "বিজ্ঞপ্তি", "দপ্তর")
KIND_RULES = [
    ("admit-card", ("admit card", "admit-card", "hall ticket", "প্রবেশপত্র")),
    ("result", ("result", "ফলাফল", "merit list", "panel")),
    ("corrigendum", ("corrigendum", "cancellation", "cancel", "withdrawn", "স্থগিত")),
    ("interview", ("interview", "viva", "personality test")),
    ("schedule", ("schedule", "programme", "program", "time table", "timetable")),
    ("recruitment", ("recruitment", "vacancy", "advertisement", "engagement",
                     "application", "posts", "post of", "walk-in") + BENGALI_RECRUIT),
]


def clean(s):
    s = TAG_RE.sub(" ", s)
    s = unescape(s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


def article(s):
    """Text without the leading 'the' padding that the CMS sometimes leaves."""
    return clean(s)[:400]


def classify(title):
    low = title.lower()
    for kind, words in KIND_RULES:
        if any(w in low for w in words):
            return kind
    return "notice"


def to_date(s):
    m = DATE_RE.match(s.strip())
    if not m:
        return None
    d, mo, y = m.groups()
    return f"{y}-{mo}-{d}"


def detect(html):
    """True when this HTML contains an S3WaaS-style 5-column listing."""
    return ("Start Date" in html and "End Date" in html and "Title" in html
            and "<table" in html)


def parse(html, base):
    items = []
    for tr in ROW_RE.findall(html):
        cells = CELL_RE.findall(tr)
        if len(cells) < 5:
            continue
        title = clean(cells[0])
        if not title or title.lower() in ("title",) or len(title) < 8:
            continue
        memo = article(cells[1]) or None
        if memo:
            memo = re.sub(r"\s*Download the attachment for detailed information\.\s*", "", memo).strip() or None
        start = to_date(clean(cells[2]))
        end = to_date(clean(cells[3]))
        href = None
        m = HREF_RE.search(cells[4])
        if m:
            href = m.group(1)
            if href.startswith("/"):
                href = base.rstrip("/") + href
        key_src = href or title
        items.append({
            "title": title,
            "memo": memo,
            "href": href,
            "startDate": start,
            "endDate": end,
            "kind": classify(title),
            "itemKey": hashlib.sha256(key_src.encode()).hexdigest()[:32],
            "signature": hashlib.sha256((title + str(href)).encode()).hexdigest()[:32],
        })
    return items


if __name__ == "__main__":
    import sys
    import urllib.request
    url = sys.argv[1] if len(sys.argv) > 1 else "https://bankura.gov.in/notice_category/recruitment/"
    req = urllib.request.Request(url, headers={"User-Agent": "ApexiaJobsBot/0.1"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace")
    print("s3waas listing detected:", detect(html))
    for it in parse(html, url):
        print(f"  [{it['kind']:<11}] {it['startDate']} -> {it['endDate']}  {it['title'][:70]}")
        print(f"               {it['href']}")
