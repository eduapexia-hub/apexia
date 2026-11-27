#!/usr/bin/env python3
"""Run B2 CSV, route-capture integrity and M5 offline regression checks."""
from __future__ import annotations
import csv, json, pathlib, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parents[1]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
RUN_ID = "46057763348"
MANIFEST = EVIDENCE / "route-captures" / f"run-{RUN_ID}" / "manifest.json"
CAPTURE_CSV = EVIDENCE / "B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv"
SOURCE_CSV = EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv"
REPORT = EVIDENCE / "B2_SESSION31_VALIDATION_RESULTS.md"

def run_command(label, args):
    p = subprocess.run(args, cwd=ROOT, text=True, capture_output=True)
    return {"label": label, "command": " ".join(args), "returncode": p.returncode,
            "stdout": p.stdout, "stderr": p.stderr}

def read_csv(path):
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))

def main():
    results = []
    results.append(run_command("B2 CSV integrity validator", [
        sys.executable, "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/validate_b2_csv_integrity.py"
    ]))
    results.append(run_command("B2 final integrity validator", [
        sys.executable, "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/validate_b2_final_integrity.py"
    ]))
    results.append(run_command("M5 offline unit suite", [
        sys.executable, "-m", "unittest", "discover", "-s", "app/jobs/_tests/m5", "-p", "test_*.py", "-v"
    ]))
    route_checks = {"result": "FAIL", "failures": []}
    try:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
        rows = read_csv(CAPTURE_CSV)
        source = read_csv(SOURCE_CSV)
        open_rows = [r for r in source if r.get("route_adjudication") == "OPEN_P4_ROUTE_CANDIDATE_NOT_FETCHED"]
        ids = [r.get("record_id", "") for r in rows]
        if len(rows) != 28: route_checks["failures"].append(f"expected 28 adjudication rows, got {len(rows)}")
        if len(set(ids)) != 28 or any(not x for x in ids): route_checks["failures"].append("capture row IDs are blank or non-unique")
        if {r.get("record_id") for r in open_rows} != set(ids): route_checks["failures"].append("capture IDs do not exactly match the 28 source open candidates")
        if len(manifest.get("assignments", [])) != 28: route_checks["failures"].append("manifest does not contain 28 assignments")
        if manifest.get("requests_total") != 37: route_checks["failures"].append(f"expected 37 requests, got {manifest.get('requests_total')}")
        fetched = [r for r in rows if r.get("route_state") == "FETCHED"]
        blocked = [r for r in rows if r.get("route_state") == "SKIPPED_ROBOTS_POLICY"]
        if len(fetched) != 9: route_checks["failures"].append(f"expected 9 fetched routes, got {len(fetched)}")
        if len(blocked) != 19: route_checks["failures"].append(f"expected 19 robots-skipped routes, got {len(blocked)}")
        for row in fetched:
            if not row.get("response_sha256") or not row.get("response_body_path"):
                route_checks["failures"].append(f"{row.get('record_id')}: fetched route missing body hash/path")
            elif not (ROOT / row["response_body_path"]).is_file():
                route_checks["failures"].append(f"{row.get('record_id')}: response body file missing")
            if row.get("route_http_status") != "200":
                route_checks["failures"].append(f"{row.get('record_id')}: unexpected fetched status {row.get('route_http_status')}")
        for row in blocked:
            if row.get("response_sha256") or row.get("response_body_path") or row.get("route_http_status"):
                route_checks["failures"].append(f"{row.get('record_id')}: blocked route unexpectedly has route response evidence")
        if any(r.get("canonical_or_assignment_change") != "NONE" for r in rows):
            route_checks["failures"].append("canonical/assignment change boundary violated")
        route_checks["counts"] = {
            "candidate_rows": len(rows), "fetched": len(fetched), "robots_skipped": len(blocked),
            "robots_statuses": {}, "route_statuses": {},
        }
        for item in manifest["assignments"]:
            key = f"{item['robots'].get('state')}:{item['robots'].get('http_status')}"
            route_checks["counts"]["robots_statuses"][key] = route_checks["counts"]["robots_statuses"].get(key, 0) + 1
            route = item["routes"][0]
            key = f"{route.get('state')}:{route.get('http_status')}"
            route_checks["counts"]["route_statuses"][key] = route_checks["counts"]["route_statuses"].get(key, 0) + 1
        route_checks["result"] = "PASS" if not route_checks["failures"] else "FAIL"
    except Exception as exc:
        route_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    route_checks["result"] = "PASS" if not route_checks["failures"] else "FAIL"
    control_checks = {"result": "FAIL", "failures": []}
    try:
        residual = read_csv(EVIDENCE / "B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv")
        residual_ids = [r.get("id", "") for r in residual]
        if len(residual) != 24: control_checks["failures"].append(f"expected 24 residual rows, got {len(residual)}")
        if len(set(residual_ids)) != 24 or any(not x for x in residual_ids): control_checks["failures"].append("residual IDs are blank or non-unique")
        residual_by_id = {r.get("id"): r for r in residual}
        for rid, status in (("R-001", "BLOCKED"), ("R-002", "BLOCKED"), ("R-003", "NOT_ADJUDICATED"), ("R-010", "OPEN"), ("R-011", "OPEN")):
            if residual_by_id.get(rid, {}).get("status") != status:
                control_checks["failures"].append(f"{rid}: expected status {status}, got {residual_by_id.get(rid, {}).get('status')}")
        work = read_csv(ROOT / "docs/project-control/WORK_REGISTER.csv")
        b2 = [r for r in work if r.get("work_id") == "B2"]
        if len(b2) != 1 or b2[0].get("status") != "IN_PROGRESS": control_checks["failures"].append("WORK_REGISTER must contain exactly one B2 row with IN_PROGRESS status")
        control_checks["counts"] = {"residual_rows": len(residual), "work_register_rows": len(work), "b2_status": b2[0].get("status") if len(b2) == 1 else "MISSING_OR_DUPLICATE"}
        control_checks["result"] = "PASS" if not control_checks["failures"] else "FAIL"
    except Exception as exc:
        control_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    control_checks["result"] = "PASS" if not control_checks["failures"] else "FAIL"
    all_pass = all(x["returncode"] == 0 for x in results) and route_checks["result"] == "PASS" and control_checks["result"] == "PASS"
    sha = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True, capture_output=True).stdout.strip()
    lines = [
        "# B2 Session 31 — reproducible validation results", "",
        f"- Candidate SHA tested: {sha}",
        "- Date: 2026-11-28 (Asia/Kolkata)",
        "- Scope: B2 evidence CSV integrity, new 28-row route capture addendum, and M5 offline unit tests.",
        "- No canonical data, assignments, application data, database, security or deployment state was changed.", "",
        "## Results", "",
    ]
    for item in results:
        lines += [f"### {item['label']}", f"- Command: {item['command']}", f"- Exit code: {item['returncode']}", ""]
        tail = (item["stdout"] + "\n" + item["stderr"]).strip().splitlines()
        lines += tail[-45:] + [""]
    lines += ["### 28-row route capture integrity", f"- Result: {route_checks['result']}",
              f"- Counts: {json.dumps(route_checks.get('counts', {}), sort_keys=True)}"]
    if route_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in route_checks["failures"]]
    lines += ["", "### Project-control register integrity", f"- Result: {control_checks['result']}",
              f"- Counts: {json.dumps(control_checks.get('counts', {}), sort_keys=True)}"]
    if control_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in control_checks["failures"]]
    lines += ["", f"Overall result: {'PASS' if all_pass else 'FAIL'}", "",
              "A PASS here establishes structural reproducibility and offline regression only. It does not establish legal identity for all 268 authorities, route completeness, pagination completeness, classifier accuracy, persistence readiness or M5 acceptance.", ""]
    REPORT.write_text("\n".join(lines), encoding="utf-8")
    summary = {"candidate_sha": sha, "validators": [{"name": x["label"], "exit_code": x["returncode"]} for x in results],
               "route_capture_integrity": route_checks, "project_control_integrity": control_checks, "overall": "PASS" if all_pass else "FAIL",
               "report": str(REPORT.relative_to(ROOT))}
    print(json.dumps(summary, indent=2))
    return 0 if all_pass else 1

if __name__ == "__main__":
    sys.exit(main())
