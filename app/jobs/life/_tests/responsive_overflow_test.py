"""M3 responsive layout — no horizontal page scroll at phone and desktop widths.

Run:  python3 app/jobs/life/_tests/responsive_overflow_test.py https://apexiawb.pages.dev
Fails if any Life page is wider than its viewport at 360, 390, 768 or 1280 px.
"""
import sys
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
PAGES = ["/jobs/life/", "/jobs/life/calendar/", "/jobs/life/profile/", "/jobs/life/exam/misc-services/",
         "/jobs/life/exam/wbcs/", "/jobs/life/exam/clerkship/"]
WIDTHS = [360, 390, 768, 1280]
bad = []
n = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        ctx = b.new_context(viewport={"width": w, "height": 800})
        pg = ctx.new_page()
        for path in PAGES:
            pg.goto(BASE + path, wait_until="networkidle")
            over = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            n += 1
            print(("PASS " if over <= 0 else "FAIL ") + f"{w}px {path}: overflow {over}px")
            if over > 0:
                bad.append((w, path, over))
        ctx.close()
    b.close()
print(f"\n{n - len(bad)}/{n} page-width checks passed")
sys.exit(1 if bad else 0)
