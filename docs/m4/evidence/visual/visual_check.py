"""M4 visual evidence: judge strip, A-Z rail (mobile scrubber / desktop nav), keyboard focus, reduced motion.
Usage: python3 visual_check.py BASE OUTDIR
Writes PNG screenshots and visual_results.json. Each check records measured values, not only a status."""
import json, sys, os
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip("/"), sys.argv[2]
os.makedirs(out, exist_ok=True)
WIDTHS = [360, 390, 768, 1280]
PAGES = {"home": "/jobs/", "exams": "/jobs/exams/", "authorities": "/jobs/sites/", "exam-detail": "/jobs/exam/wbcs/", "authority-detail": "/jobs/authority/bankura-gov-in/"}
results = {"base": base, "checks": []}

def metrics(page):
    return page.evaluate("""() => {
      const vw = document.documentElement.clientWidth;
      // Right-side overflow is what widens the page. Elements parked off the LEFT edge (skip link, visually hidden text)
      // cannot create horizontal scroll, so they are reported separately and never hide a right-side defect.
      const shown = e => { const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && e.getBoundingClientRect().width > 0; };
      const over = [...document.querySelectorAll('body *')].filter(e => shown(e) && e.getBoundingClientRect().right > vw + 1)
        .map(e => (e.className && e.className.baseVal === undefined ? e.tagName + '.' + e.className : e.tagName) + ' ' + Math.round(e.getBoundingClientRect().right)).slice(0, 8);
      const leftOff = [...document.querySelectorAll('body *')].filter(e => shown(e) && e.getBoundingClientRect().left < -1)
        .map(e => (e.className && e.className.baseVal === undefined ? e.tagName + '.' + e.className : e.tagName)).slice(0, 8);
      const small = [...document.querySelectorAll('a,button,summary,input')].filter(e => {
        const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24);
      }).length;
      const rail = document.querySelector('.jb-rail');
      const railBox = rail ? rail.getBoundingClientRect() : null;
      return { viewport: vw, scrollWidth: document.documentElement.scrollWidth, overflowing: over, offscreenLeft: leftOff,
               smallTargets: small, railPresent: !!rail, railWidth: railBox ? Math.round(railBox.width) : null,
               railHeight: railBox ? Math.round(railBox.height) : null,
               railDisabledLetters: document.querySelectorAll('.jb-rail span.jb-muted').length,
               railLinks: document.querySelectorAll('.jb-rail a').length };
    }""")

with sync_playwright() as p:
    b = p.chromium.launch(channel="chromium")
    for w in WIDTHS:
        for name, path in PAGES.items():
            ctx = b.new_context(viewport={"width": w, "height": 900}, device_scale_factor=1)
            page = ctx.new_page()
            page.goto(base + path, wait_until="load")
            page.wait_for_timeout(300)
            m = metrics(page)
            shot = f"{out}/{name}-{w}.png"
            page.screenshot(path=shot, full_page=False)
            results["checks"].append({"page": path, "width": w, "screenshot": shot, **m})
            ctx.close()
    # keyboard focus visibility on home: Tab through the first 6 focusable items; record computed outline/box-shadow
    ctx = b.new_context(viewport={"width": 1280, "height": 900}); page = ctx.new_page()
    page.goto(base + "/jobs/", wait_until="load")
    focus = []
    for i in range(6):
        page.keyboard.press("Tab")
        focus.append(page.evaluate("""() => { const e = document.activeElement; const cs = getComputedStyle(e);
            return { tag: e.tagName, text: (e.innerText||e.getAttribute('aria-label')||'').slice(0,40), outline: cs.outlineStyle + ' ' + cs.outlineWidth,
                     shadow: cs.boxShadow, focusVisible: e.matches(':focus-visible') }; }"""))
    page.screenshot(path=f"{out}/focus-1280.png")
    results["keyboard_focus"] = focus
    ctx.close()
    # reduced motion: animations and transitions must be disabled
    ctx = b.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce"); page = ctx.new_page()
    page.goto(base + "/jobs/", wait_until="load")
    results["reduced_motion"] = page.evaluate("""() => { const e = document.querySelector('a, button'); const cs = getComputedStyle(e);
        return { transitionDuration: cs.transitionDuration, animationDuration: cs.animationDuration }; }""")
    ctx.close()
    b.close()

with open(f"{out}/visual_results.json", "w") as f:
    json.dump(results, f, indent=1)
bad = [c for c in results["checks"] if c["overflowing"] or c["scrollWidth"] > c["viewport"]]
print(f"VISUAL: {len(results['checks'])} screenshots; horizontal-overflow failures: {len(bad)}")
for c in results["checks"]:
    print(c["page"], c["width"], "scrollW", c["scrollWidth"], "rail", c["railPresent"], "links", c["railLinks"], "disabled", c["railDisabledLetters"], "smallTargets", c["smallTargets"], "over", c["overflowing"][:3])
print("focus:", json.dumps(results["keyboard_focus"])[:900])
print("reduced motion:", results["reduced_motion"])
