"""M4 D4: tap-target audit against the ORIGINAL criterion (MASTER_BLUEPRINT_JOBS_v2.md: 'No tap target under 44 px';
M2 tap token 44 px). Every Jobs page at 360 px. Lists every interactive element under 44 px in either dimension,
with whether it is inline text (inside p/li/td/dd/h*) or a standalone control. Usage: python3 tap_target_44_audit.py BASE PUBLIC OUT_JSON"""
import json, os, sys
from playwright.sync_api import sync_playwright
base, pub, out = sys.argv[1].rstrip("/"), sys.argv[2], sys.argv[3]
routes = []
for d, _, fs in os.walk(os.path.join(pub, "jobs")):
    if "index.html" in fs:
        rel = os.path.relpath(d, pub)
        if rel.startswith("jobs/life") or rel.startswith("jobs/_gallery") or rel.startswith("jobs/assets"): continue
        routes.append("/" + rel.replace(os.sep, "/") + "/")
routes.sort()
JS = """() => {
  const res = [];
  document.querySelectorAll('a,button,input,select,textarea,summary,[role=button],[tabindex]').forEach(el => {
    if (el.closest('.jb-skip,.vh')) return;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
    if (r.width >= 44 && r.height >= 44) return;
    // Classify THIS element by its own nearest container (not by href). Running text = a link whose nearest block
    // container is a paragraph/table cell/description/heading/list item that is NOT a list row, and which sits in the text flow.
    const box = el.closest('li.jb-row,.jb-row,.jb-nav,.jb-rail,nav,p,td,dd,th,li,h1,h2,h3,h4,h5,h6,figcaption,blockquote,button,summary,form,div');
    const container = box ? (box.tagName.toLowerCase() + (box.className ? '.' + String(box.className).split(' ')[0] : '')) : 'none';
    const inline = el.tagName === 'A' && cs.display.startsWith('inline') && !!box && ['P','TD','DD','TH','H1','H2','H3','H4','H5','H6','FIGCAPTION','BLOCKQUOTE'].includes(box.tagName);
    res.push({ tag: el.tagName, text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 60),
               href: el.getAttribute('href'), w: +r.width.toFixed(2), h: +r.height.toFixed(2), display: cs.display, container, inline });
  });
  return res;
}"""
rows = []
with sync_playwright() as p:
    b = p.chromium.launch(channel="chromium")
    ctx = b.new_context(viewport={"width": 360, "height": 800}); pg = ctx.new_page()
    for r in routes:
        pg.goto(base + r, wait_until="load")
        for item in pg.evaluate(JS):
            rows.append({"route": r, **item})
    b.close()
summary = {"routes_checked": len(routes), "undersized_total": len(rows),
           "undersized_inline_text_links": sum(1 for x in rows if x["inline"]),
           "undersized_standalone": sum(1 for x in rows if not x["inline"]),
           "by_container": __import__("collections").Counter(x["container"] for x in rows).most_common(),
           "routes_with_undersized": len({x["route"] for x in rows}), "criterion": "44 px (MASTER_BLUEPRINT_JOBS_v2 'No tap target under 44 px')", "items": rows}
json.dump(summary, open(out, "w"), ensure_ascii=False, indent=1)
print({k: v for k, v in summary.items() if k != "items"})
