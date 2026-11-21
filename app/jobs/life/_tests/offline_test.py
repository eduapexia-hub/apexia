"""M3 offline check: visit online once, then cut the network and reload Life pages from cache."""
import sys
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
ok = True
def check(n, c, d=""):
    global ok; ok &= bool(c); print(("PASS " if c else "FAIL ") + n + ("" if c else f" [{d}]"))
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(); pg = ctx.new_page()
    pg.goto(f"{BASE}/jobs/life/"); pg.wait_for_selector("#exam-list ul")
    pg.evaluate("navigator.serviceWorker.ready.then(()=>1)")
    pg.wait_for_function("navigator.serviceWorker.controller !== null || true")
    pg.wait_for_timeout(2500)
    pg.goto(f"{BASE}/jobs/life/profile/"); pg.wait_for_timeout(1500)
    pg.goto(f"{BASE}/jobs/life/calendar/"); pg.wait_for_selector("#cal-body"); pg.wait_for_timeout(800)
    pg.goto(f"{BASE}/jobs/life/exam/misc-services/"); pg.wait_for_selector("#journey"); pg.wait_for_timeout(800)
    check("sw: registered and controlling the page", pg.evaluate("!!navigator.serviceWorker.controller"))
    ctx.set_offline(True)
    for path, sel in [("/jobs/life/", "#exam-list ul"), ("/jobs/life/profile/", "#profile-form"), ("/jobs/life/calendar/", "#cal-body"), ("/jobs/life/exam/misc-services/", "#journey")]:
        try:
            pg.goto(f"{BASE}{path}", timeout=8000); pg.wait_for_selector(sel, timeout=5000); check(f"offline: {path} renders", True)
        except Exception as e:
            check(f"offline: {path} renders", False, str(e)[:120])
    b.close()
print("OFFLINE PASS" if ok else "OFFLINE FAIL"); raise SystemExit(0 if ok else 1)
