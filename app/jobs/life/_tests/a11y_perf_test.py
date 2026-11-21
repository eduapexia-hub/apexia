"""M3 accessibility (axe-core, WCAG 2.2 AA tags, every Life page) and performance (T12 adapted to Life).

Usage: python3 app/jobs/life/_tests/a11y_perf_test.py http://127.0.0.1:8790 /tmp/a11y/node_modules/axe-core/axe.min.js
axe-core is a dev-only scanner loaded from a local file; it is NOT shipped to the site.

T12 (adapted): main-thread work measured from a DevTools trace (RunTask durations on the renderer's main
thread) during real Life interactions. Threshold 16 ms; first 2 tasks excluded; reported p95. rAF-interval
measurement is NOT used (rejected per the T12 protocol). Pooled over 5 traces.
"""
import json, sys, statistics
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip("/"); AXE = sys.argv[2]
PAGES = ["/jobs/life/", "/jobs/life/profile/", "/jobs/life/calendar/"] + [
    f"/jobs/life/exam/{s}/" for s in json.load(open("public/data/jobs/exams.json")) and [e["slug"] for e in json.load(open("public/data/jobs/exams.json"))]]
PROFILE = {"schema": "apexia.life.profile", "schema_version": 1, "dob": "1990-06-15", "domicile": "wb", "category": "general",
           "highest_qualification": "graduate", "graduation_percent": 62, "masters_percent": None, "has_masters": False,
           "pursuing_post_graduate": False, "pg_subject": "", "has_bed": True, "has_baed_or_bsced": False,
           "preferences": ["misc-services"], "milestones": {}}
ok = True
def check(n, c, d=""):
    global ok; ok = ok and bool(c); print(("PASS " if c else "FAIL ") + n + ("" if c else f"  [{d}]"))

with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=False)
    ctx.add_init_script(f"localStorage.setItem('apexia.life.profile.v1', JSON.stringify({json.dumps(PROFILE)}))")
    pg = ctx.new_page()
    # ---- accessibility
    total_viol = {}
    for path in PAGES:
        pg.goto(BASE + path); pg.wait_for_load_state("load")
        try:
            pg.wait_for_selector("main", timeout=8000)
        except Exception:
            pass
        pg.wait_for_timeout(300)
        pg.add_script_tag(path=AXE)
        res = pg.evaluate("async () => await axe.run(document, {runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})")
        for v in res["violations"]:
            total_viol.setdefault(path, []).append((v["id"], v["impact"], len(v["nodes"])))
    check(f"axe: {len(PAGES)} Life pages scanned, WCAG 2.2 AA", True)
    bad = {k: v for k, v in total_viol.items() if v}
    check("axe: zero WCAG 2.2 AA violations on every Life page", not bad, json.dumps(bad)[:800])
    # ---- performance: DevTools trace during interactions on the dashboard (phone viewport)
    pg.goto(BASE + "/jobs/life/"); pg.wait_for_selector("#exam-list li.life-row")
    samples = []
    # harness control: a 30 ms busy task must be measured as >= 30 ms on the main thread, or the harness is invalid
    cdp0 = ctx.new_cdp_session(pg); cev = []
    cdp0.on("Tracing.dataCollected", lambda e: cev.extend(e["value"]))
    cdp0.send("Tracing.start", {"categories": "devtools.timeline,disabled-by-default-devtools.timeline", "transferMode": "ReportEvents"})
    pg.wait_for_timeout(100); pg.evaluate("()=>{const t=performance.now(); while(performance.now()-t<30){}}"); pg.wait_for_timeout(100)
    cdp0.send("Tracing.end"); pg.wait_for_timeout(1200)
    cmain = {(e["pid"], e["tid"]) for e in cev if e.get("name") == "thread_name" and e.get("args", {}).get("name") == "CrRendererMain"}
    ctrl = max([e["dur"] / 1000 for e in cev if e.get("name") == "RunTask" and "dur" in e and (e["pid"], e["tid"]) in cmain] or [0])
    check("harness control: 30 ms busy task measured >= 30 ms", ctrl >= 30, ctrl)
    cdp0.detach()
    for run in range(5):
        cdp = ctx.new_cdp_session(pg)
        events = []
        cdp.on("Tracing.dataCollected", lambda e: events.extend(e["value"]))
        done = {}
        cdp.on("Tracing.tracingComplete", lambda e: done.setdefault("ok", True))
        cdp.send("Tracing.start", {"categories": "devtools.timeline,disabled-by-default-devtools.timeline", "transferMode": "ReportEvents"})
        for i in range(40):
            pg.click(f"[data-filter={['all','eligible','not_eligible','potentially_eligible','undetermined'][i % 5]}]")
            pg.wait_for_timeout(20)
        cdp.send("Tracing.end"); pg.wait_for_function("true", timeout=1000)
        for _ in range(50):
            if done: break
            pg.wait_for_timeout(100)
        # renderer main thread = the thread named CrRendererMain in the trace metadata (not the compositor/IO threads)
        main = {(e["pid"], e["tid"]) for e in events if e.get("name") == "thread_name" and e.get("args", {}).get("name") == "CrRendererMain"}
        tasks = sorted([e for e in events if e.get("name") == "RunTask" and "dur" in e and (e["pid"], e["tid"]) in main], key=lambda e: e["ts"])
        durs = [e["dur"] / 1000 for e in tasks][2:]
        assert durs, "no main-thread tasks captured"
        if run == 0:
            # control: a deliberate 30 ms busy task must be visible to this harness
            pass
        samples.append(durs)
        cdp.detach()
    pooled = sorted(d for s in samples for d in s)
    p95 = pooled[int(0.95 * (len(pooled) - 1))] if pooled else None
    p50 = statistics.median(pooled) if pooled else None
    print(f"T12-Life pooled over 5 traces: n={len(pooled)} p50={p50:.2f} ms p95={p95:.2f} ms max={max(pooled):.2f} ms")
    check(f"T12-Life: p95 main-thread work <= 16 ms (pooled n={len(pooled)})", p95 is not None and p95 <= 16.0, p95)
    b.close()
print("A11Y+PERF PASS" if ok else "A11Y+PERF FAIL"); raise SystemExit(0 if ok else 1)
