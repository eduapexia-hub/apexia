"""M4 P6: JS-off reading audit over every generated Jobs page, plus required resources.
Each page is loaded with JavaScript DISABLED. It must return 200, have one non-empty h1,
render the first list (if it has one) with at least one visible item, render substantial visible text,
and raise no console or page errors (none are possible with JS off, but the count is recorded).
Also checks the downloads CSV, RSS, sitemap and robots.txt as served resources.
Usage: python3 app/jobs/_tests/m4/nojs_audit.py http://127.0.0.1:8792 /path/to/public docs/m4/NOJS_AUDIT.json
Exit 1 on any failure. Pages are enumerated from the filesystem, not from a hand-kept list.
"""
import sys, os, json
from playwright.sync_api import sync_playwright

base, pub, out = sys.argv[1].rstrip("/"), sys.argv[2], sys.argv[3]
pages = []
for root, dirs, files in os.walk(os.path.join(pub, "jobs")):
    rel = os.path.relpath(root, pub)
    if rel.split(os.sep)[:2] == ["jobs", "life"] or rel.split(os.sep)[:2] == ["jobs", "assets"]:
        dirs[:] = []; continue
    if "index.html" in files:
        pages.append("/" + rel.replace(os.sep, "/").rstrip("/") + "/")
pages = sorted(set(p.replace("/jobs/./", "/jobs/") for p in pages))
pages = [p if p != "/jobs/./" else "/jobs/" for p in pages]

JS = """() => {
  const vis = (el) => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length > 0; };
  const h1 = [...document.querySelectorAll('h1')];
  const h1Text = h1.length ? h1[0].innerText.trim() : '';
  // The first content list: a ul/ol outside navigation, the header and the footer.
  const list = [...document.querySelectorAll('main ul, main ol')].find((l) => !l.closest('nav, footer, header') && l.children.length > 0);
  let firstItemVisible = null, closedDisclosure = false, firstItemText = '';
  if (list) {
    const det = list.closest('details');
    if (det && !det.open) {
      // A native <details> keeps its members behind its <summary>. That works without JavaScript; the summary must be visible.
      closedDisclosure = true;
      const sm = det.querySelector('summary');
      firstItemVisible = !!sm && vis(sm) && sm.innerText.trim().length > 0;
      firstItemText = sm ? sm.innerText.trim() : '';
    } else {
      const li = list.children[0];
      // Rendering is deferred off-screen (content-visibility), so bring the first item into view before measuring it.
      li.scrollIntoView();
      firstItemText = li.innerText.trim();
      firstItemVisible = vis(li) && firstItemText.length > 0;
    }
  }
  return { h1Count: h1.length, h1Text, hasList: !!list, firstItemVisible, closedDisclosure, firstItemText: firstItemText.slice(0, 80),
           textLen: (document.body.innerText || '').trim().length,
           scripts: document.querySelectorAll('script[src]').length, noscript: document.querySelectorAll('noscript').length };
}"""

failures, rows = [], []
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(java_script_enabled=False, viewport={"width": 390, "height": 800})
    for path in pages:
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e, errs=errs: errs.append(str(e)))
        resp = pg.goto(base + path, wait_until="load")
        info = pg.evaluate(JS) if resp and resp.status == 200 else {}
        rec = {"path": path, "status": resp.status if resp else None, **info, "errors": len(errs)}
        bad = []
        if rec["status"] != 200: bad.append("status")
        if info.get("h1Count") != 1 or not info.get("h1Text"): bad.append("h1")
        if info.get("hasList") and info.get("firstItemVisible") is False: bad.append("first-list-empty")
        if info.get("textLen", 0) < 150: bad.append("thin-text")
        if errs: bad.append("page-error")
        rec["failed"] = bad
        if bad: failures.append(rec)
        rows.append(rec)
        pg.close()
    # Required resources, fetched as a no-JS browser would
    res = {}
    for name, url in [("downloads", "/jobs/downloads/"), ("csv", "/data/jobs/vacancies.csv"), ("rss", "/jobs/rss.xml"),
                      ("sitemap", "/sitemap.xml"), ("robots", "/robots.txt"), ("search", "/jobs/search/")]:
        r = ctx.request.get(base + url)
        res[name] = {"url": url, "status": r.status, "type": r.headers.get("content-type", ""), "bytes": len(r.body())}
        if r.status != 200: failures.append({"resource": name, "status": r.status})
    b.close()

summary = {"pages_total": len(pages), "pages_failed": len(failures) - sum(1 for f in failures if "resource" in f),
           "pages_with_list": sum(1 for r in rows if r.get("hasList")), "resources": res,
           "failures": failures[:50]}
json.dump({"summary": summary, "pages": rows}, open(out, "w"), indent=1, ensure_ascii=False)
print("NOJS", "PASS" if not failures else "FAIL", f"{len(pages)-sum(1 for f in failures if 'path' in f)}/{len(pages)} pages",
      f"lists={summary['pages_with_list']}", json.dumps(res))
sys.exit(1 if failures else 0)
