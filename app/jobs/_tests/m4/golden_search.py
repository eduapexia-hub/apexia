"""M4 golden-query search suite. Queries and expected terms are copied from the original X8 record
(/home/user/apexia_synthesis/X8_SEARCH.md, 17 queries). Runs the real /jobs/search/ page in Chromium with JavaScript on.
Checks per query: the top-3 result titles contain an expected term (or, for the nothing-query, the empty state shows);
every top-3 result link resolves with HTTP 200. Usage: python3 golden_search.py BASE OUT_JSON"""
import json, sys, urllib.request
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip("/"), sys.argv[2]
GOLDEN = [
    ("wbcs", ["West Bengal Civil Service", "WBCS"]),
    ("constable", ["Constable"]),
    ("si", ["Sub-Inspector", "Sub Inspector"]),
    ("sub inspector", ["Sub-Inspector", "Sub Inspector"]),
    ("wbssc", ["School Service Commission"]),
    ("slst", ["SLST", "School Service Commission"]),
    ("tet", ["TET", "Primary Education"]),
    ("anganwadi", ["Anganwadi", "ICDS", "Supervisor"]),
    ("group d", ["Group-D", "Group D"]),
    ("staff nurse", ["Staff Nurse"]),
    ("clerk", ["Clerk"]),
    ("নিয়োগ", ["Recruitment"]),
    ("বিজ্ঞপ্তি", ["Notice"]),
    ("প্রাথমিক", ["Primary"]),
    ("পুলিশ", ["Police"]),
    ("শিক্ষক", ["Teacher"]),
    ("zxqvw", []),  # expected: nothing
]

def link_ok(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36 apexia-m4-check"}), timeout=30) as r:
            return r.status
    except Exception as e:
        return str(e)

rows = []
with sync_playwright() as p:
    b = p.chromium.launch(channel="chromium")
    ctx = b.new_context(viewport={"width": 1280, "height": 900})
    page = ctx.new_page()
    page.goto(base + "/jobs/search/", wait_until="load")
    for q, expected in GOLDEN:
        page.fill("#jb-q", "")
        page.fill("#jb-q", q)
        page.wait_for_timeout(700)
        page.wait_for_function("() => document.getElementById('jb-results').getAttribute('aria-busy') !== 'true'", timeout=20000)
        anchors = page.eval_on_selector_all("#jb-results a:not(.jb-empty a)", "els => els.filter(e => !e.closest('.jb-empty')).map(e => ({t: e.innerText.trim(), h: e.getAttribute('href')}))")
        text = page.inner_text("#jb-results")
        top3 = anchors[:3]
        if not expected:
            passed = len(anchors) == 0 and len(text.strip()) > 0
            detail = {"result_count": len(anchors), "empty_state_text": text.strip()[:120]}
            statuses = []
        else:
            hit = any(any(e.lower() in a["t"].lower() for e in expected) for a in top3)
            statuses = [{"href": a["h"], "status": link_ok(base + a["h"])} for a in top3]
            links_ok = all(s["status"] == 200 for s in statuses) and len(statuses) > 0
            passed = hit and links_ok
            detail = {"top3": [a["t"][:80] for a in top3], "expected_terms": expected}
        rows.append({"query": q, "pass": passed, "links": statuses, **detail})
        print(("PASS" if passed else "FAIL"), q, "|", (top3[0]["t"][:60] if top3 else "(no results)") if expected else f"{len(anchors)} results")
    b.close()

summary = {"total": len(rows), "passed": sum(r["pass"] for r in rows), "failed": sum(not r["pass"] for r in rows), "rows": rows}
json.dump(summary, open(out, "w"), ensure_ascii=False, indent=1)
print(f"GOLDEN SEARCH: {summary['passed']}/{summary['total']} pass")
