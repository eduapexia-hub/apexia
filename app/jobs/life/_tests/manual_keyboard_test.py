"""Manual-check substitute, scripted: keyboard-only traversal, visible focus, labels, and the accessibility tree.
Not a screen-reader test. Records findings to stdout; the results are written up in docs/m3/a11y/MANUAL_CHECKS.md.
Usage: python3 app/jobs/life/_tests/manual_keyboard_test.py http://127.0.0.1:8790
"""
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip("/")
ok = True
def check(n, c, d=""):
    global ok; ok = ok and bool(c); print(("PASS " if c else "FAIL ") + n + ("" if c else f"  [{d}]"))
import os
DEBUG = os.environ.get("KBD_DEBUG") == "1"
FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea, [tabindex]:not([tabindex='-1'])"
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 390, "height": 844}); pg = ctx.new_page()
    for path in ["/jobs/life/", "/jobs/life/profile/", "/jobs/life/calendar/", "/jobs/life/exam/misc-services/"]:
        pg.goto(BASE + path); pg.wait_for_load_state("load"); pg.wait_for_timeout(300)
        # 1. skip link / landmarks
        landmarks = pg.evaluate("[...document.querySelectorAll('header,nav,main,footer,[role=main],[role=navigation]')].map(e=>e.tagName.toLowerCase())")
        check(f"{path}: landmarks main+nav present", "main" in landmarks and "nav" in landmarks, landmarks)
        # 2. Tab through the page: every stop must show a visible focus indicator
        seen = []; no_outline = []
        pg.evaluate("document.activeElement && document.activeElement.blur()")
        for _ in range(60):
            pg.keyboard.press("Tab")
            info = pg.evaluate("""() => { const e = document.activeElement; if (!e || e === document.body) return null;
              const cs = getComputedStyle(e); const ow = parseFloat(cs.outlineWidth) || 0; const os = cs.outlineStyle;
              const sh = cs.boxShadow && cs.boxShadow !== 'none';
              return { tag: e.tagName.toLowerCase(), id: e.id, text: (e.innerText || e.value || e.getAttribute('aria-label') || e.name || '').trim().slice(0, 40),
                       visibleFocus: (os !== 'none' && ow > 0) || sh, outlineStyle: os, outlineWidth: cs.outlineWidth, focusVisible: e.matches(':focus-visible'), type: e.type || '' }; }""")
            if info is None: break
            seen.append(info)
            if not info["visibleFocus"]: no_outline.append(info)
        check(f"{path}: keyboard reaches controls ({len(seen)} stops)", len(seen) > 0)
        # Native date inputs: Tab moves into Chrome's internal day/month/year segments and picker button, which live in
        # the control's shadow DOM. The host reports outline:none there. These stops are reported as a documented
        # LIMITATION (not a pass), and every other control is still required to show a visible focus indicator.
        native = [x for x in no_outline if x["type"] == "date"]
        other = [x for x in no_outline if x["type"] != "date"]
        if native: print(f"LIMITATION {path}: {len(native)} stop(s) inside native date control (host outline none; native focus ring not measurable)")
        check(f"{path}: every non-native keyboard stop has a visible focus indicator", not other, other[:3])
        # 3. unlabelled interactive controls
        unl = pg.evaluate("""() => [...document.querySelectorAll('input,select,textarea,button')].filter(e=>e.type!=='hidden').filter(e=>{
            const id=e.id; const lab = id && document.querySelector(`label[for="${id}"]`);
            return !(lab || e.closest('label') || e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || (e.tagName==='BUTTON' && e.innerText.trim())) }).map(e=>e.outerHTML.slice(0,90))""")
        check(f"{path}: every form control and button has an accessible name", not unl, unl[:3])
    # 4. profile form: validation errors are announced (aria-live) and the form can be completed by keyboard alone
    pg.goto(BASE + "/jobs/life/profile/"); pg.wait_for_selector("#profile-form")
    live = pg.evaluate("[...document.querySelectorAll('[aria-live],[role=status],[role=alert]')].map(e=>e.id||e.className)")
    check("profile: a live region exists for status and errors", len(live) > 0, live)
    pg.fill("input[name=dob]", "2999-01-01"); pg.click("#profile-form button[type=submit]"); pg.wait_for_timeout(300)
    msg = pg.evaluate("(document.querySelector('#life-status')||{}).textContent||''")
    errs = pg.evaluate("(document.querySelector('#io-messages')||{}).textContent||''")
    check("profile: status line says 'not saved' (text, not colour alone)", "not saved" in msg.lower(), msg)
    check("profile: the field error names the date problem in #io-messages", "date" in errs.lower() or "future" in errs.lower(), errs)
    # 5. the dashboard filter buttons expose their state
    pg.goto(BASE + "/jobs/life/"); pg.wait_for_selector("#exam-list li.life-row")
    pressed = pg.evaluate("[...document.querySelectorAll('[data-filter]')].map(e=>[e.dataset.filter, e.getAttribute('aria-pressed')])")
    check("dashboard: filter buttons expose aria-pressed state", all(v is not None for _, v in pressed), pressed)
    # 6. accessibility tree of the apply-today block and journey (what a screen reader is given)
    snap = pg.locator("#apply-today-body").aria_snapshot()
    print("ARIA apply-today:\n" + snap)
    pg.goto(BASE + "/jobs/life/exam/misc-services/"); pg.wait_for_selector("#journey li")
    jsnap = pg.locator("#journey").aria_snapshot()
    print("ARIA journey (first 600 chars):\n" + jsnap[:600])
    check("journey: list of seven stages exposed as a list", jsnap.count("listitem") >= 7, jsnap.count("listitem"))
    b.close()
print("KEYBOARD PASS" if ok else "KEYBOARD FAIL"); raise SystemExit(0 if ok else 1)
