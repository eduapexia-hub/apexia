# M4 P1 accessibility check: axe-core on the pages changed by this package, at 360 and 1280 px.
# Usage: python3 axe_m4.py http://127.0.0.1:8792 /path/to/axe.min.js
import sys, json
from playwright.sync_api import sync_playwright
BASE, AXE = sys.argv[1].rstrip("/"), sys.argv[2]
PAGES = ["/jobs/", "/jobs/notices/", "/jobs/vacancy/vac-001/", "/jobs/vacancy/vac-003/",
         "/jobs/vacancy/vac-005/", "/jobs/authority/purulia-gov-in/"]
WIDTHS = [360, 1280]
fails, total = [], 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        page = b.new_page(viewport={"width": w, "height": 900}, java_script_enabled=True)
        for path in PAGES:
            r = page.goto(BASE + path, wait_until="load")
            assert r.status == 200, f"{path} HTTP {r.status}"
            page.add_script_tag(path=AXE)
            res = page.evaluate("async () => await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})")
            total += 1
            v = [(x["id"], x["impact"], len(x["nodes"])) for x in res["violations"]]
            print(f"{w}px {path}: violations={len(v)} {v}")
            if v: fails.append((w, path, v))
    b.close()
print(f"TOTAL {total} page-width checks; pages with violations: {len(fails)}")
sys.exit(1 if fails else 0)
