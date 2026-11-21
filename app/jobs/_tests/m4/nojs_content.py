"""M4 P6 content check (scripts OFF): key facts and links are rendered on the essential routes.
Usage: nojs_content.py BASE
"""
import sys, json
from playwright.sync_api import sync_playwright
base = sys.argv[1].rstrip("/")
ok = True; out = []
def check(name, cond, detail=""):
    global ok; ok = ok and bool(cond); out.append(("PASS " if cond else "FAIL ") + name + (f" — {detail}" if detail else ""))
with sync_playwright() as p:
    b = p.chromium.launch()
    c = b.new_context(java_script_enabled=False, viewport={"width": 390, "height": 800}); pg = c.new_page()
    # Home: the Jobs landing with the recent notices and the counts
    r = pg.goto(base + "/jobs/", wait_until="load"); check("home 200", r.status == 200)
    # textContent, not innerText: content-visibility defers rendering of off-screen items, which empties innerText.
    rec = pg.evaluate("() => [...document.querySelectorAll('#recent-h ~ ul li')].map(li => li.textContent.replace(/\\s+/g,' ').trim())")
    check("home recent notices render 7 items", len(rec) == 7, f"{len(rec)} items")
    check("home recent notices show real start dates", sum("Starts: 20" in x for x in rec) == 7, rec[0][:90] if rec else "")
    # Vacancy list and details
    r = pg.goto(base + "/jobs/notices/", wait_until="load"); check("notices 200", r.status == 200)
    cards = pg.evaluate("() => document.querySelectorAll('main li, main article').length")
    check("notices list renders", cards >= 7, f"{cards} list items")
    for i in range(1, 8):
        slug = f"vac-{i:03d}"
        r = pg.goto(f"{base}/jobs/vacancy/{slug}/", wait_until="load")
        facts = pg.evaluate("() => document.querySelector('dl') ? document.querySelector('dl').innerText.replace(/\\s+/g,' ') : ''")
        check(f"{slug} record facts render", r.status == 200 and "Status" in facts and "Posted" in facts, facts[:70])
        links = pg.evaluate("() => [...document.querySelectorAll('main a')].map(a => a.getAttribute('href')).filter(h => h && h.startsWith('/jobs/notices/'))")
        check(f"{slug} notice link present", len(links) >= 1, str(links[:1]))
    # Downloads and feed
    r = pg.goto(base + "/jobs/downloads/", wait_until="load"); check("downloads 200", r.status == 200)
    dl = pg.evaluate("() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => /\\.(csv|xml)$/.test(h))")
    check("downloads link vacancies.csv and rss.xml", "/data/jobs/vacancies.csv" in dl and "/jobs/rss.xml" in dl, str(dl))
    for href in dl:
        rr = c.request.get(base + href); check(f"resource {href}", rr.status == 200, f"{rr.status} {rr.headers.get('content-type','')}")
    # Notice cards: a link to the official source is present on the detail page only when https
    c.close(); b.close()
print("\n".join(out)); print("NOJS CONTENT", "PASS" if ok else "FAIL", f"{len(out)} checks")
sys.exit(0 if ok else 1)
