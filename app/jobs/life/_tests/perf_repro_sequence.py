"""Reproduction attempt for the 96 ms task: same tab visits all Life pages first (as the axe run did),
then traces the dashboard load and a filter sequence. Records long tasks with GC children.
Usage: python3 app/jobs/life/_tests/perf_repro_sequence.py http://127.0.0.1:8790 docs/m3/perf/repro_sequence.json
"""
import json, sys
from collections import Counter
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip("/"); OUT = sys.argv[2]
PROFILE = {"schema": "apexia.life.profile", "schema_version": 1, "dob": "1990-06-15", "domicile": "wb", "category": "general",
           "highest_qualification": "graduate", "graduation_percent": 62, "masters_percent": None, "has_masters": False,
           "pursuing_post_graduate": False, "pg_subject": "", "has_bed": True, "has_baed_or_bsced": False,
           "preferences": ["misc-services"], "milestones": {}}
exams = [e["slug"] for e in json.load(open("public/data/jobs/exams.json"))]
paths = ["/jobs/life/", "/jobs/life/profile/", "/jobs/life/calendar/"] + [f"/jobs/life/exam/{s}/" for s in exams]
out = {}
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 390, "height": 844})
    ctx.add_init_script(f"localStorage.setItem('apexia.life.profile.v1', JSON.stringify({json.dumps(PROFILE)}))")
    pg = ctx.new_page()
    for path in paths:
        pg.goto(BASE + path); pg.wait_for_load_state("load")
    cdp = ctx.new_cdp_session(pg); ev = []
    cdp.on("Tracing.dataCollected", lambda e: ev.extend(e["value"]))
    cdp.send("Tracing.start", {"categories": "devtools.timeline,disabled-by-default-devtools.timeline", "transferMode": "ReportEvents"})
    pg.goto(BASE + "/jobs/life/"); pg.wait_for_selector("#exam-list li.life-row")
    for i in range(40):
        pg.click(f"[data-filter={['all','eligible','not_eligible','potentially_eligible','undetermined'][i % 5]}]"); pg.wait_for_timeout(20)
    cdp.send("Tracing.end"); pg.wait_for_timeout(1500)
    main = {(e["pid"], e["tid"]) for e in ev if e.get("name") == "thread_name" and e.get("args", {}).get("name") == "CrRendererMain"}
    tasks = sorted([e for e in ev if e.get("name") == "RunTask" and "dur" in e and (e["pid"], e["tid"]) in main], key=lambda e: e["ts"])
    t0 = tasks[0]["ts"] if tasks else 0
    longs = []
    for t in tasks:
        if t["dur"] / 1000 <= 16: continue
        end = t["ts"] + t["dur"]; kids = Counter()
        for k in ev:
            if (k.get("pid"), k.get("tid")) == (t["pid"], t["tid"]) and k.get("name") != "RunTask" and "dur" in k and t["ts"] <= k.get("ts", -1) < end:
                kids[k["name"]] += k["dur"]
        longs.append({"t_ms": round((t["ts"] - t0) / 1000, 1), "dur_ms": round(t["dur"] / 1000, 2), "children_ms": {k: round(v / 1000, 2) for k, v in kids.most_common(6)}})
    durs = [t["dur"] / 1000 for t in tasks][2:]
    s = sorted(durs)
    out = {"pages_visited_first": len(paths), "tasks": len(durs), "p50_ms": round(s[len(s)//2], 2), "p95_ms": round(s[int(0.95*(len(s)-1))], 2),
           "max_ms": round(s[-1], 2), "over_16ms": sum(d > 16 for d in s), "over_50ms": sum(d > 50 for d in s), "long_tasks": longs}
    print(json.dumps({k: v for k, v in out.items() if k != "long_tasks"}, indent=1))
    for l in longs: print(l)
    json.dump(out, open(OUT, "w"), indent=1)
    b.close()
