"""M4 P7: /jobs/search/ with JavaScript OFF shows the static message and browse links and hides the dead form;
with JavaScript ON the form is visible and a query returns linked results. Usage: search_fallback.py BASE
"""
import sys
from playwright.sync_api import sync_playwright
base = sys.argv[1].rstrip("/")
ok = True
def report(name, cond, detail=""):
    global ok; ok = ok and cond; print(("PASS " if cond else "FAIL ") + name + (f" — {detail}" if detail else ""))
with sync_playwright() as p:
    b = p.chromium.launch()
    # JS off
    c = b.new_context(java_script_enabled=False, viewport={"width": 390, "height": 800}); pg = c.new_page()
    r = pg.goto(base + "/jobs/search/", wait_until="load")
    report("no-JS status 200", r.status == 200, str(r.status))
    report("no-JS search form hidden", pg.locator("#jb-search-form").evaluate("e => getComputedStyle(e).display") == "none")
    note = pg.locator("noscript").first
    txt = pg.evaluate("() => { const n=[...document.querySelectorAll('div.jb-note')]; return n.map(x=>x.innerText).join(' | ') }")
    report("no-JS static message visible", "Search needs JavaScript" in txt, txt[:90])
    links = pg.evaluate("() => [...document.querySelectorAll('div.jb-note a')].map(a => a.getAttribute('href'))")
    report("no-JS browse links present", links == ["/jobs/sites/", "/jobs/exams/", "/jobs/posts/", "/jobs/notices/"], str(links))
    c.close()
    # JS on
    c = b.new_context(viewport={"width": 390, "height": 800}); pg = c.new_page()
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(base + "/jobs/search/", wait_until="load")
    report("JS-on form visible", pg.locator("#jb-search-form").is_visible())
    pg.fill("#jb-q", "Kazi"); pg.wait_for_timeout(1200)
    n = pg.locator("#jb-results a").count()
    report("JS-on query returns linked results", n >= 1, f"{n} results")
    report("JS-on no console/page errors", not errs, "; ".join(errs)[:120])
    c.close(); b.close()
print("SEARCH FALLBACK", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
