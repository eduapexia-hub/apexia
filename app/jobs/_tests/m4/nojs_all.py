"""M4 C1: JavaScript-disabled reading across EVERY generated Jobs page (not a sample).
Enumerates public/jobs/**/index.html (excluding M3 Life output under /jobs/life/ and the /jobs/_gallery/ dev output),
loads each in Chromium with JavaScript disabled and checks: HTTP 200, one h1 with text, a <main>, substantive body text,
no leaked template tokens (undefined, NaN, [object), at least one internal navigation link, and no link to a missing file.
Usage: python3 nojs_all.py BASE PUBLIC_DIR OUT_JSON"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

base, pub, out = sys.argv[1].rstrip("/"), sys.argv[2], sys.argv[3]
routes = []
for d, _, fs in os.walk(os.path.join(pub, "jobs")):
    if "index.html" in fs:
        rel = "/" + os.path.relpath(d, pub).replace(os.sep, "/") + "/"
        if rel.startswith("/jobs/life/") or rel.startswith("/jobs/_gallery/"):
            continue
        routes.append(rel)
routes.sort()
BAD = re.compile(r"\b(undefined|NaN)\b|\[object ")
results = []
with sync_playwright() as p:
    b = p.chromium.launch(channel="chromium")
    ctx = b.new_context(java_script_enabled=False, viewport={"width": 390, "height": 844})
    page = ctx.new_page()
    for r in routes:
        rec = {"route": r, "problems": []}
        resp = page.goto(base + r, wait_until="load")
        rec["status"] = resp.status if resp else None
        if rec["status"] != 200:
            rec["problems"].append(f"status {rec['status']}")
        h1 = page.eval_on_selector_all("h1", "els => els.map(e => e.innerText.trim())")
        rec["h1"] = h1[0] if h1 else ""
        if len(h1) != 1 or not rec["h1"]:
            rec["problems"].append(f"h1 count {len(h1)}")
        if page.locator("main").count() == 0:
            rec["problems"].append("no <main>")
        text = page.inner_text("body")
        rec["text_chars"] = len(text.strip())
        if rec["text_chars"] < 80:
            rec["problems"].append("body text under 80 chars")
        m = BAD.search(text)
        if m:
            rec["problems"].append(f"template token '{m.group(0)}'")
        hrefs = page.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))")
        internal = sorted({h.split("#")[0].split("?")[0] for h in hrefs if h and h.startswith("/") and not h.startswith("//")})
        rec["internal_links"] = len(internal)
        if not internal:
            rec["problems"].append("no internal links")
        missing = []
        for h in internal:
            if h == "" or h.startswith("/jobs/life/"):
                continue
            target = os.path.join(pub, h.lstrip("/"))
            if not (os.path.isfile(target) or os.path.isfile(os.path.join(target, "index.html")) or os.path.isfile(target.rstrip("/") + ".html") or os.path.isfile(target.rstrip("/"))):
                missing.append(h)
        if missing:
            rec["problems"].append(f"{len(missing)} internal link(s) to missing files, e.g. {missing[:3]}")
        rec["result"] = "PASS" if not rec["problems"] else "FAIL"
        results.append(rec)
    b.close()

passed = sum(1 for x in results if x["result"] == "PASS")
summary = {"tested": len(results), "passed": passed, "failed": len(results) - passed,
           "failures": [x for x in results if x["result"] == "FAIL"], "routes": results}
json.dump(summary, open(out, "w"), ensure_ascii=False, indent=1)
print(f"NOJS ALL PAGES: tested {summary['tested']}, passed {passed}, failed {summary['failed']}")
for f in summary["failures"][:20]:
    print("FAIL", f["route"], f["problems"])
