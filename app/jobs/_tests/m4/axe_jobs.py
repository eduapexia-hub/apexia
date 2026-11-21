"""M4 P8: axe-core (WCAG 2.2 AA tags) on the Jobs pages changed in M4, at 360 and 1280 px.
Pass = zero serious or critical violations. axe-core is a dev-only scanner loaded from a local file, not shipped.
Usage: python3 app/jobs/_tests/m4/axe_jobs.py BASE /path/to/axe.min.js
"""
import sys, json
from playwright.sync_api import sync_playwright
base, axe_path = sys.argv[1].rstrip("/"), sys.argv[2]
PAGES = ["/jobs/", "/jobs/notices/", "/jobs/downloads/", "/jobs/search/"] + [f"/jobs/vacancy/vac-{i:03d}/" for i in range(1, 8)]
bad, rows = [], []
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (360, 1280):
        ctx = b.new_context(viewport={"width": w, "height": 800}); pg = ctx.new_page()
        for path in PAGES:
            pg.goto(base + path, wait_until="load")
            pg.add_script_tag(path=axe_path)
            res = pg.evaluate("async () => await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})")
            v = [x for x in res["violations"]]
            serious = [x for x in v if x.get("impact") in ("serious", "critical")]
            rows.append({"path": path, "width": w, "violations": len(v), "serious_or_critical": len(serious), "ids": [x["id"] for x in v]})
            if serious: bad.append(rows[-1])
        ctx.close()
    b.close()
json.dump(rows, open("docs/m4/AXE_JOBS.json", "w"), indent=1)
for r in rows: print(f"{r['width']:>5} {r['path']:<28} violations={r['violations']} serious_or_critical={r['serious_or_critical']} {r['ids']}")
print("AXE JOBS", "PASS" if not bad else "FAIL", f"{len(rows)} page-width checks, {len(bad)} with serious/critical")
sys.exit(1 if bad else 0)
