"""B2G-8.3 migration check: Life Engine uses the root PWA worker and does not promise cached pages."""
import sys
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
ok = True


def check(name, condition, detail=""):
    global ok
    ok &= bool(condition)
    print(("PASS " if condition else "FAIL ") + name + ("" if condition else f" [{detail}]"))


with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context()
    page = context.new_page()
    page.goto(f"{BASE}/jobs/life/")
    page.wait_for_selector("#exam-list ul")
    page.wait_for_function(
        "() => navigator.serviceWorker.getRegistrations().then((regs) => "
        "regs.some((reg) => reg.scope === new URL('/', location.origin).href))"
    )
    page.evaluate("() => navigator.serviceWorker.ready.then(() => true)")
    page.reload()
    page.wait_for_function(
        "() => navigator.serviceWorker.controller?.scriptURL === "
        "new URL('/sw.js', location.origin).href"
    )
    scopes = page.evaluate(
        "() => navigator.serviceWorker.getRegistrations().then((regs) => regs.map((reg) => reg.scope))"
    )
    check("the root PWA worker is registered", f"{BASE}/" in scopes, str(scopes))
    check("no second Life Engine worker is registered in a fresh context",
          f"{BASE}/jobs/life/" not in scopes, str(scopes))

    context.set_offline(True)
    cached_fallback = page.evaluate(
        """async () => {
          try {
            const response = await fetch(
              "/jobs/life/data/catalogue.json?b2g83_probe=" + Date.now(),
              { cache: "no-store" }
            );
            return response.ok;
          } catch {
            return false;
          }
        }"""
    )
    check("an uncached Life catalogue request remains network-required",
          cached_fallback is False, str(cached_fallback))
    browser.close()

print("B2G-8.3 LIFE WORKER PASS" if ok else "B2G-8.3 LIFE WORKER FAIL")
raise SystemExit(0 if ok else 1)
