# M4 check for the .jb-name wrap rule (T10 at 320 px). The list has content-visibility:auto, which applies
# paint containment and CLIPS overflow, so the document width cannot show a long unbroken name. The check
# therefore asserts on the row link itself: its content must fit its own box (no clipped text) and the box
# must fit the viewport. Break-it mode removes the wrap rule and must FAIL.
# Usage: long_name_wrap.py BASE [--break]
import sys
from playwright.sync_api import sync_playwright
base = sys.argv[1].rstrip('/'); brk = '--break' in sys.argv
LONG = 'Supercalifragilistic' * 15  # 300 characters, no break opportunity
with sync_playwright() as p:
    b = p.chromium.launch(channel="chromium")
    ctx = b.new_context(viewport={"width": 320, "height": 800}, java_script_enabled=False)
    pg = ctx.new_page()
    pg.goto(base + "/jobs/posts/", wait_until="load")
    pg.evaluate("(t) => { const a = document.querySelector('li.jb-row a.jb-name'); a.textContent = t; }", LONG)
    if brk:
        pg.evaluate("() => document.querySelectorAll('.jb-name').forEach(a => a.style.overflowWrap = 'normal')")
    r = pg.evaluate("""() => { const a = document.querySelector('li.jb-row a.jb-name');
        return { content_w: a.scrollWidth, box_w: a.clientWidth, rect_w: a.getBoundingClientRect().width, vw: window.innerWidth }; }""")
    b.close()
ok = r['content_w'] <= r['box_w'] + 1 and r['rect_w'] <= r['vw']
print(f"long-name wrap at 320px: content={r['content_w']} box={r['box_w']} rect={round(r['rect_w'],1)} viewport={r['vw']} -> {'PASS' if ok else 'FAIL'}" + ('  [BREAK-IT]' if brk else ''))
sys.exit(0 if ok else 1)
