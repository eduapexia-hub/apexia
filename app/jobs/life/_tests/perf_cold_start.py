"""Cold-load investigation: trace starts BEFORE navigation to /jobs/life/, nothing excluded.
Usage: python3 app/jobs/life/_tests/perf_cold_start.py http://127.0.0.1:8790 docs/m3/perf/cold_start.json
"""
import json, sys
from collections import Counter
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip("/"); OUT = sys.argv[2]
PROFILE = {"schema": "apexia.life.profile", "schema_version": 1, "dob": "1990-06-15", "domicile": "wb", "category": "general",
           "highest_qualification": "graduate", "graduation_percent": 62, "masters_percent": None, "has_masters": False,
           "pursuing_post_graduate": False, "pg_subject": "", "has_bed": True, "has_baed_or_bsced": False,
           "preferences": ["misc-services"], "milestones": {}}
res = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for run in range(5):
        ctx = b.new_context(viewport={"width": 390, "height": 844})   # fresh profile each run: cold cache
        pg = ctx.new_page()
        pg.goto(BASE + "/jobs/life/profile/"); pg.evaluate(f"localStorage.setItem('apexia.life.profile.v1', JSON.stringify({json.dumps(PROFILE)}))")
        cdp = ctx.new_cdp_session(pg); ev = []
        cdp.on("Tracing.dataCollected", lambda e: ev.extend(e["value"]))
        cdp.send("Tracing.start", {"categories": "devtools.timeline,disabled-by-default-devtools.timeline", "transferMode": "ReportEvents"})
        pg.goto(BASE + "/jobs/life/", wait_until="load"); pg.wait_for_selector("#exam-list li.life-row", timeout=15000)
        pg.wait_for_timeout(1500)
        cdp.send("Tracing.end"); pg.wait_for_timeout(1200)
        main = {(e["pid"], e["tid"]) for e in ev if e.get("name") == "thread_name" and e.get("args", {}).get("name") == "CrRendererMain"}
        tasks = sorted([e for e in ev if e.get("name") == "RunTask" and "dur" in e and (e["pid"], e["tid"]) in main], key=lambda e: e["ts"])
        t0 = tasks[0]["ts"] if tasks else 0
        longs = []
        for t in tasks:
            if t["dur"] / 1000 <= 16: continue
            end = t["ts"] + t["dur"]
            kids = Counter()
            for k in ev:
                if (k.get("pid"), k.get("tid")) == (t["pid"], t["tid"]) and k.get("name") != "RunTask" and "dur" in k and t["ts"] <= k.get("ts", -1) < end:
                    kids[k["name"]] += k["dur"]
            urls = sorted({(k.get("args", {}).get("data", {}) or {}).get("url") for k in ev if (k.get("pid"), k.get("tid")) == (t["pid"], t["tid"]) and t["ts"] <= k.get("ts", -1) < end and k.get("name") in ("ResourceSendRequest", "ResourceReceiveResponse", "ResourceFinish", "XHRLoad", "EvaluateScript", "FunctionCall")} - {None})[:4]
            longs.append({"t_ms": round((t["ts"] - t0) / 1000, 1), "dur_ms": round(t["dur"] / 1000, 2), "children_ms": {k: round(v / 1000, 2) for k, v in kids.most_common(5)}, "urls": urls})
        durs = [round(t["dur"] / 1000, 2) for t in tasks]
        res.append({"run": run, "tasks": len(durs), "max_ms": max(durs) if durs else None, "long_over_16": longs})
        print(run, "tasks", len(durs), "max", max(durs) if durs else None, "over16", len(longs))
        for l in longs: print("   ", l)
        ctx.close()
    json.dump(res, open(OUT, "w"), indent=1)
    b.close()
