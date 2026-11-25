"""M4 P1 browser review: the 7 vacancy pages at 360 and 1280 px.
Checks: loads, one h1, no console errors, no horizontal overflow, notice link present.
Usage: python3 app/jobs/_tests/m4/vacancy_review.py http://127.0.0.1:8791 docs/m4/screenshots
"""
import sys, json
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip("/"), sys.argv[2]
SLUGS = [f"vac-{i:03d}" for i in range(1, 8)]
results, failures = [], []
with sync_playwright() as p:
    b = p.chromium.launch()
    for width in (360, 1280):
        ctx = b.new_context(viewport={"width": width, "height": 800})
        for slug in SLUGS:
            page = ctx.new_page()
            errs = []
            page.on("console", lambda m, e=errs: e.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda x, e=errs: e.append(str(x)))
            resp = page.goto(f"{base}/jobs/vacancy/{slug}/", wait_until="load")
            status = resp.status if resp else None
            h1 = page.locator("h1").count()
            overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
            notice_link = page.locator('a[href*="/jobs/notices/"]').count() > 0
            rec = dict(slug=slug, width=width, status=status, h1=h1, overflow=overflow, notice_link=notice_link, console_errors=len(errs))
            results.append(rec)
            if status != 200 or h1 != 1 or overflow or not notice_link or errs:
                failures.append(rec)
            page.screenshot(path=f"{out}/vacancy_{slug}_{width}.png", full_page=False)
            page.close()
        ctx.close()
    b.close()
print(json.dumps(results, indent=None))
print("VACANCY REVIEW", "PASS" if not failures else "FAIL", f"{len(results)-len(failures)}/{len(results)}")
sys.exit(1 if failures else 0)
