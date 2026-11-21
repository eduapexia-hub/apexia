"""M3 performance attribution (Step 6). Does NOT modify the T12-Life harness.

Separates the sources of main-thread tasks on the Life dashboard, using the same trace protocol as
a11y_perf_test.py (CrRendererMain RunTask durations, first two tasks excluded, 5 traces per mode):

  idle        : page open, no action (baseline for the page itself)
  interaction : 40 filter clicks, as the T12-Life protocol does (Apexia application code)
  audit       : axe-core scan of the dashboard, no clicks (browser-tool activity; axe is dev-only)
  combined    : axe scan and 40 filter clicks in one trace window (comparison)

For every task above 16 ms it records the child events (GC, FunctionCall, EvaluateScript, Layout, etc.),
so the attribution rests on recorded events rather than guesswork.

Usage: python3 app/jobs/life/_tests/perf_attribution.py http://127.0.0.1:8790 /tmp/a11y/node_modules/axe-core/axe.min.js docs/m3/perf/attribution.json
"""
import json, statistics, sys
from collections import Counter
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/"); AXE = sys.argv[2]; OUT = sys.argv[3]
FILTERS = ["all", "eligible", "not_eligible", "potentially_eligible", "undetermined"]
CATS = "devtools.timeline,disabled-by-default-devtools.timeline"
TRACES = 5


def trace(ctx, pg, action):
    cdp = ctx.new_cdp_session(pg)
    events, done = [], {}
    cdp.on("Tracing.dataCollected", lambda e: events.extend(e["value"]))
    cdp.on("Tracing.tracingComplete", lambda e: done.setdefault("ok", True))
    cdp.send("Tracing.start", {"categories": CATS, "transferMode": "ReportEvents"})
    action()
    cdp.send("Tracing.end")
    for _ in range(60):
        if done:
            break
        pg.wait_for_timeout(100)
    cdp.detach()
    return events


def main_tasks(events):
    main = {(e["pid"], e["tid"]) for e in events if e.get("name") == "thread_name" and e.get("args", {}).get("name") == "CrRendererMain"}
    tasks = sorted([e for e in events if e.get("name") == "RunTask" and "dur" in e and (e["pid"], e["tid"]) in main], key=lambda e: e["ts"])
    return tasks, main


def describe(events, tasks, mode):
    rows = []
    for idx, t in enumerate(tasks):
        if idx < 2:
            continue
        end = t["ts"] + t["dur"]
        kids = [e for e in events if (e["pid"], e["tid"]) == (t["pid"], t["tid"]) and e.get("name") != "RunTask" and t["ts"] <= e.get("ts", -1) < end and "dur" in e]
        c = Counter()
        for k in kids:
            c[k["name"]] += k["dur"]
        rows.append({"mode": mode, "dur_ms": round(t["dur"] / 1000, 2),
                     "children_ms": {k: round(v / 1000, 2) for k, v in c.most_common(5)}})
    return rows


def stats(durs):
    s = sorted(durs)
    if not s:
        return {"n": 0}
    p95 = s[int(0.95 * (len(s) - 1))]
    return {"n": len(s), "p50_ms": round(statistics.median(s), 2), "p95_ms": round(p95, 2), "max_ms": round(s[-1], 2),
            "over_16ms": sum(1 for d in s if d > 16), "over_50ms": sum(1 for d in s if d > 50)}


results, longs = {}, []
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context()
    pg = ctx.new_page()
    pg.goto(BASE + "/jobs/life/")
    pg.wait_for_selector("#exam-list li.life-row")
    pg.add_script_tag(path=AXE)

    def click_all():
        for i in range(40):
            pg.click(f"[data-filter={FILTERS[i % 5]}]")
            pg.wait_for_timeout(20)

    def axe_run():
        pg.evaluate("async () => await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})")

    modes = {
        "idle": lambda: pg.wait_for_timeout(800),
        "interaction": click_all,
        "audit": axe_run,
        "combined": lambda: (axe_run(), click_all()),
    }
    for name, action in modes.items():
        durs = []
        for _ in range(TRACES):
            ev = trace(ctx, pg, action)
            tasks, _ = main_tasks(ev)
            if len(tasks) > 2:
                durs += [t["dur"] / 1000 for t in tasks][2:]
                longs += describe(ev, tasks, name)
        results[name] = stats(durs)
        print(name, results[name])
    b.close()

over16 = [r for r in longs if r["dur_ms"] > 16]
attrib = Counter()
for r in over16:
    top = max(r["children_ms"].items(), key=lambda kv: kv[1], default=("(none)", 0))
    attrib[(r["mode"], top[0])] += 1
json.dump({"protocol": "perf_attribution: 5 traces/mode, first 2 tasks excluded, RunTask on CrRendererMain",
           "modes": results, "tasks_over_16ms_by_mode_and_largest_child": {f"{m}|{c}": n for (m, c), n in attrib.most_common()},
           "long_tasks_over_16ms": over16[:200]}, open(OUT, "w"), indent=1)
print("tasks over 16 ms by mode:", Counter(r["mode"] for r in over16))
print("largest child in those tasks:", dict(attrib))
