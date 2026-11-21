"""Investigation of long main-thread tasks on the Life dashboard (T12-Life adaptation, NOT comparable to M2 T12).
Records every CrRendererMain RunTask, its child events, and any click/input EventDispatch inside it.
Usage: python3 app/jobs/life/_tests/perf_investigate.py http://127.0.0.1:8790 docs/m3/perf/long_tasks.json
"""
import json, sys, statistics
from collections import Counter
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip("/"); OUT = sys.argv[2]
PROFILE = {"schema": "apexia.life.profile", "schema_version": 1, "dob": "1990-06-15", "domicile": "wb", "category": "general",
           "highest_qualification": "graduate", "graduation_percent": 62, "masters_percent": None, "has_masters": False,
           "pursuing_post_graduate": False, "pg_subject": "", "has_bed": True, "has_baed_or_bsced": False,
           "preferences": ["misc-services"], "milestones": {}}
FILTERS = ["all", "eligible", "not_eligible", "potentially_eligible", "undetermined"]
runs = []
def analyse(events, label):
    main = {(e["pid"], e["tid"]) for e in events if e.get("name") == "thread_name" and e.get("args", {}).get("name") == "CrRendererMain"}
    tasks = sorted([e for e in events if e.get("name") == "RunTask" and "dur" in e and (e["pid"], e["tid"]) in main], key=lambda e: e["ts"])
    t0 = tasks[0]["ts"] if tasks else 0
    out = []
    for idx, t in enumerate(tasks):
        if idx < 2: continue  # first two tasks excluded, per the T12 protocol
        end = t["ts"] + t["dur"]
        kids = [e for e in events if (e["pid"], e["tid"]) == (t["pid"], t["tid"]) and e.get("name") != "RunTask" and t["ts"] <= e.get("ts", -1) < end and "dur" in e]
        kid_names = Counter()
        for k in kids:
            kid_names[k["name"]] += k["dur"]
        evd = [k.get("args", {}).get("data", {}).get("type") for k in kids if k.get("name") == "EventDispatch"]
        out.append({"run": label, "index": idx, "t_ms": round((t["ts"] - t0) / 1000, 1), "dur_ms": round(t["dur"] / 1000, 2),
                    "event_dispatch_types": [x for x in evd if x], "children_ms": {k: round(v / 1000, 2) for k, v in kid_names.most_common(6)}})
    return out, [round(t["dur"] / 1000, 2) for t in tasks][2:]
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 390, "height": 844})
    ctx.add_init_script(f"if(!sessionStorage.getItem('seeded')){{localStorage.setItem('apexia.life.profile.v1', JSON.stringify({json.dumps(PROFILE)}));sessionStorage.setItem('seeded','1')}}")
    pg = ctx.new_page(); pg.goto(BASE + "/jobs/life/"); pg.wait_for_selector("#exam-list li.life-row"); pg.wait_for_timeout(500)
    all_durs = []; long_tasks = []
    for r in range(5):
        cdp = ctx.new_cdp_session(pg); ev = []
        cdp.on("Tracing.dataCollected", lambda e: ev.extend(e["value"]))
        cdp.send("Tracing.start", {"categories": "devtools.timeline,disabled-by-default-devtools.timeline", "transferMode": "ReportEvents"})
        for i in range(40):
            pg.click(f"[data-filter={FILTERS[i % 5]}]"); pg.wait_for_timeout(20)
        cdp.send("Tracing.end"); pg.wait_for_timeout(1200)
        tasks, durs = analyse(ev, r)
        all_durs += durs; long_tasks += tasks
        cdp.detach()
    s = sorted(all_durs); n = len(s)
    summary = {"tasks_measured": n, "p50_ms": round(statistics.median(s), 2), "p95_ms": round(s[int(0.95 * (n - 1))], 2),
               "max_ms": s[-1], "over_16ms": sum(1 for d in s if d > 16), "over_50ms": sum(1 for d in s if d > 50),
               "methodology": "DevTools trace, 5 runs x 40 filter clicks on /jobs/life/ at 390px, CrRendererMain RunTask durations, first 2 tasks per run excluded"}
    json.dump({"summary": summary, "long_tasks_over_16ms": [t for t in long_tasks if t["dur_ms"] > 16]}, open(OUT, "w"), indent=1)
    print(json.dumps(summary, indent=1))
    for t in sorted([t for t in long_tasks if t["dur_ms"] > 16], key=lambda t: -t["dur_ms"])[:12]: print(t)
    b.close()
