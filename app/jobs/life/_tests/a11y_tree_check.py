"""M3 accessibility-tree check (NOT a screen-reader test). Reads the browser accessibility tree that assistive
technology consumes, for the key Life Engine workflows, and reports unnamed interactive controls, headings,
landmarks and live regions. Usage: python3 app/jobs/life/_tests/a11y_tree_check.py http://127.0.0.1:8790
"""
import json, re, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip("/")
INTERACTIVE = {"button", "link", "textbox", "combobox", "checkbox", "radio", "spinbutton", "listbox", "option", "switch", "searchbox", "slider"}
PAGES = {
    "dashboard": "/jobs/life/",
    "profile": "/jobs/life/profile/",
    "calendar": "/jobs/life/calendar/",
    "exam misc-services": "/jobs/life/exam/misc-services/",
}
LINE = re.compile(r'''^\s*-\s+'?([a-z]+)(?:\s+"((?:[^"\\]|\\.)*)")?(?:\s+\[level=(\d)\])?''')
def parse(yaml_text):
    nodes = []
    for line in yaml_text.splitlines():
        m = LINE.match(line)
        if m:
            nodes.append({"role": m.group(1), "name": m.group(2) or "", "level": int(m.group(3)) if m.group(3) else None})
    return nodes
results, ok = {}, True
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    for name, path in PAGES.items():
        pg.goto(BASE + path); pg.wait_for_load_state("load")
        nodes = parse(pg.locator("body").aria_snapshot())
        unnamed = [n["role"] for n in nodes if n.get("role") in INTERACTIVE and not (n.get("name") or "").strip()]
        headings = [n.get("name") for n in nodes if n.get("role") == "heading"]
        h1 = sum(1 for n in nodes if n.get("role") == "heading" and n.get("level") == 1)
        landmarks = sorted({n["role"] for n in nodes if n.get("role") in {"banner", "navigation", "main", "contentinfo", "region"}})
        results[name] = {"unnamed_interactive": unnamed, "h1_count": h1, "headings": headings[:12], "landmarks": landmarks}
        if unnamed or h1 != 1:
            ok = False
    b.close()
print(json.dumps(results, indent=1, ensure_ascii=False))
print("ACCESSIBILITY TREE CHECK", "PASS" if ok else "FINDINGS")
