#!/usr/bin/env python3
"""Run B2 CSV, route-capture integrity and M5 offline regression checks."""
from __future__ import annotations
import csv, hashlib, json, pathlib, re, subprocess, sys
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
    wbsidcl_checks = run_command("Session 45 WBSIDCL evidence integrity", [
        sys.executable, "-m", "unittest", "discover", "-s", "app/jobs/_tests/m5",
        "-p", "test_b2_session45_wbsidcl_evidence_integrity.py", "-v"
    ])
    alipurduar_checks = run_command("Session 46 Alipurduar robots-204 evidence integrity", [
        sys.executable, "-m", "unittest", "discover", "-s", "app/jobs/_tests/m5",
        "-p", "test_b2_session46_alipurduar_robots204.py", "-v"
    ])
    bankura_checks = run_command("Session 47 Bankura live capture evidence integrity", [
        sys.executable, "-m", "unittest", "discover", "-s", "app/jobs/_tests/m5",
        "-p", "test_b2_session47_bankura_live_capture_result.py", "-v"
    ])
    noncorpus_coverage_checks = run_command("Session 48 non-corpus source-review coverage integrity", [
        sys.executable, "-m", "unittest", "discover", "-s", "app/jobs/_tests/m5",
        "-p", "test_b2_session48_noncorpus_coverage.py", "-v"
    ])
    route_overlay_checks = run_command("Session 49 cumulative route overlay integrity", [
        sys.executable, "-m", "unittest", "discover", "-s", "app/jobs/_tests/m5",
        "-p", "test_b2_session49_route_overlay.py", "-v"
    ])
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
    wordpress_checks = {"result": "FAIL", "profiles": [], "failures": []}
    try:
        sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
        from wp_profiles import get_verified_html_profile
        from wp_html import discover_listing
        wp_run = ROOT / "docs/m5/evidence/wordpress_host_captures/run-45691273663"
        wp_manifest = json.loads((wp_run / "manifest.json").read_text(encoding="utf-8"))
        by_id = {x["assignment_id"]: x for x in wp_manifest["assignments"]}
        profile_targets = {
            "M5-FA-006": ("calcuttatramways.com", "https://www.calcuttatramways.com/career/", 1),
            "M5-FA-032": ("scertwb.org", "https://scertwb.org/notifications/", 8),
            "M5-FA-037": ("warehousingwb.com", "https://warehousingwb.com/documents/job-opportunities/", 26),
            "M5-FA-060": ("wbtidcl.com", "https://wbtidcl.com/careers/", 4),
        }
        for aid, (host, listing_url, expected_count) in profile_targets.items():
            assignment = by_id.get(aid)
            profile = get_verified_html_profile(host)
            if not assignment or not profile or profile.get("profile_state") != "VERIFIED":
                wordpress_checks["failures"].append(f"{aid}: missing manifest assignment or verified HTML profile")
                continue
            route = next((r for r in assignment.get("routes", []) if (r.get("url") or r.get("requested_url")) == listing_url), None)
            if not route or route.get("state") != "FETCHED" or route.get("http_status") != 200:
                wordpress_checks["failures"].append(f"{aid}: latest source route is not a fetched HTTP 200")
                continue
            body_path = wp_run / route["body_path"]
            html = body_path.read_text(encoding="utf-8", errors="replace")
            options = profile["reader_options"]
            result = discover_listing(listing_url, lambda _url, value=html: (200, value), **options)
            item_count = len(result.get("items", []))
            if result.get("state") != "ITEMS" or not result.get("pagination_complete") or item_count != expected_count or result.get("row_errors"):
                wordpress_checks["failures"].append(f"{aid}: latest HTML profile parse not complete; state={result.get('state')}, items={item_count}, expected={expected_count}, pagination_complete={result.get('pagination_complete')}, row_errors={len(result.get('row_errors', []))}")
            types_path = wp_run / assignment["slug"] / "wp-public-types.json"
            types_data = json.loads(types_path.read_text(encoding="utf-8"))
            public_types = [
                {"slug": slug, "rest_base": item.get("rest_base"), "name": item.get("name")}
                for slug, item in types_data.items()
                if isinstance(item, dict) and item.get("rest_namespace") == "wp/v2" and item.get("rest_base")
            ]
            job_like_types = [x for x in public_types if re.search(r"job|career|recruit|vacan|employ", x["slug"] + " " + str(x["name"]), re.I)]
            wordpress_checks["profiles"].append({
                "assignment_id": aid, "host": host, "profile_id": next(iter(options.values())).get("profile_id"),
                "latest_route_sha256": route.get("body_sha256"), "latest_route_http_status": route.get("http_status"),
                "html_reader_state": result.get("state"), "html_reader_items": item_count,
                "pagination_complete": result.get("pagination_complete"), "row_errors": len(result.get("row_errors", [])),
                "public_wp_v2_type_count": len(public_types), "job_like_custom_types": job_like_types,
                "rest_interpretation": "No job-specific custom WP v2 type was exposed; the verified reader contract is the source-specific HTML profile, not a WP REST job feed."
            })
        if len(wordpress_checks["profiles"]) != 4:
            wordpress_checks["failures"].append(f"expected 4 WordPress profile checks, got {len(wordpress_checks['profiles'])}")
        wordpress_checks["result"] = "PASS" if not wordpress_checks["failures"] else "FAIL"
    except Exception as exc:
        wordpress_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    wordpress_checks["result"] = "PASS" if not wordpress_checks["failures"] else "FAIL"
    family_checks = {"result": "FAIL", "failures": []}
    try:
        family_rows = read_csv(EVIDENCE / "B2_ROW_LEVEL_FAMILY_READER_ADJUDICATION_SESSION31.csv")
        family_ids = [r.get("record_id", "") for r in family_rows]
        html_rows = [r for r in family_rows if r.get("adjudication_group") == "WORDPRESS_HTML_READER_CONTRACT"]
        p4_rows = [r for r in family_rows if r.get("adjudication_group") == "P4_LABEL_ONLY_FAMILY_RECONCILIATION"]
        if len(family_rows) != 15 or len(set(family_ids)) != 15: family_checks["failures"].append("family addendum must contain 15 unique rows")
        if len(html_rows) != 4 or len(p4_rows) != 11: family_checks["failures"].append(f"expected 4 HTML profiles and 11 P4-only rows, got {len(html_rows)} and {len(p4_rows)}")
        if any(r.get("session31_disposition") != "VERIFIED_HTML_PROFILE_READER; REST_JOB_FEED_NOT_ESTABLISHED" for r in html_rows): family_checks["failures"].append("one or more WordPress HTML reader dispositions are not verified/qualified")
        if any(r.get("canonical_or_assignment_change") != "NONE" for r in family_rows): family_checks["failures"].append("family addendum contains a canonical/assignment change")
        captured_p4 = [r for r in p4_rows if r.get("record_id") == "M5-FA-055"]
        if len(captured_p4) != 1 or captured_p4[0].get("session31_disposition") != "ROUTE_CONTENT_CAPTURED_BUT_PLATFORM_FAMILY_UNRESOLVED": family_checks["failures"].append("M5-FA-055 route evidence must remain family-unresolved")
        family_checks["counts"] = {"rows": len(family_rows), "verified_html_profiles": len(html_rows), "p4_only_rows": len(p4_rows), "p4_route_captured_family_unresolved": len(captured_p4)}
        platform_rows = read_csv(EVIDENCE / "B2_ROW_LEVEL_FAMILY_PLATFORM_RECHECK_SESSION38.csv")
        platform_ids = [r.get("assignment_id", "") for r in platform_rows]
        expected_platform_ids = {"M5-FA-008", "M5-FA-011", "M5-FA-014", "M5-FA-015", "M5-FA-021", "M5-FA-022", "M5-FA-028", "M5-FA-047", "M5-FA-048", "M5-FA-055", "M5-FA-061"}
        p4_ids = {r.get("record_id", "") for r in p4_rows}
        if len(platform_rows) != 11 or set(platform_ids) != expected_platform_ids or len(set(platform_ids)) != 11:
            family_checks["failures"].append("Session 38 must contain the eleven declared unique P4-only family rows")
        if set(platform_ids) != p4_ids:
            family_checks["failures"].append("Session 38 assignment IDs must exactly match the eleven P4-only rows from Session 31")
        if any(None in r or any(v is None for v in r.values()) for r in platform_rows):
            family_checks["failures"].append("Session 38 contains malformed CSV row width")
        if any(not r.get("evidence_sources") or not r.get("source_identity_evidence") or not r.get("next_action") for r in platform_rows):
            family_checks["failures"].append("Session 38 row lacks source evidence or next action")
        if any(r.get("canonical_or_assignment_change") != "NONE" for r in platform_rows):
            family_checks["failures"].append("Session 38 contains a canonical/assignment change")
        if any("VERIFIED_CURRENT_PLATFORM_FAMILY" in r.get("platform_family_disposition", "") for r in platform_rows):
            family_checks["failures"].append("Session 38 must not promote a runtime platform family without source/runtime evidence")
        if any(r.get("p4_family_label") != next((x.get("p4_family_label") for x in p4_rows if x.get("record_id") == r.get("assignment_id")), None) for r in platform_rows):
            family_checks["failures"].append("Session 38 must preserve each original P4 family label")
        wbsetcl = next((r for r in platform_rows if r.get("assignment_id") == "M5-FA-055"), {})
        if "REC/2026/04" not in wbsetcl.get("source_identity_evidence", "") or "15-Dec-2026" not in wbsetcl.get("recruitment_route_disposition", ""):
            family_checks["failures"].append("Session 38 WBSETCL route must preserve the official REC/2026/04 date window")
        family_checks["counts"]["session38_platform_rows"] = len(platform_rows)
        family_checks["counts"]["session38_family_promotions"] = sum("VERIFIED_CURRENT_PLATFORM_FAMILY" in r.get("platform_family_disposition", "") for r in platform_rows)
        session41 = read_csv(EVIDENCE / "B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION41.csv")
        if len(session41) != 1 or session41[0].get("record_id") != "M5-FA-055":
            family_checks["failures"].append("Session 41 must contain exactly one M5-FA-055 family evidence row")
        if session41:
            adjudication = session41[0]
            if adjudication.get("historical_parser") != "custom" or adjudication.get("p4_m5_family_label") != "nic":
                family_checks["failures"].append("Session 41 must preserve the original custom/nic discrepancy")
            if not all(x in adjudication.get("current_platform_evidence", "") for x in ["career.php", "table#example", "U40101WB2007SGC113474"]):
                family_checks["failures"].append("Session 41 lacks direct captured WBSETCL page identity/structure evidence")
            if "CURRENT_PAGE_RENDERING_CUSTOM_PHP_HTML_SUPPORTED" not in adjudication.get("family_adjudication", ""):
                family_checks["failures"].append("Session 41 current custom PHP/HTML disposition missing")
            if "P4_NIC_LABEL_NOT_SUPPORTED_AS_CURRENT_PAGE_PLATFORM" not in adjudication.get("family_adjudication", ""):
                family_checks["failures"].append("Session 41 must preserve P4 NIC as historical/unconfirmed, not silently promote it")
            if adjudication.get("capture_sha256") != "5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b":
                family_checks["failures"].append("Session 41 capture hash does not match Session 39 career body")
            if "TESTED_SOURCE_SPECIFIC_CANDIDATE_ONLY" not in adjudication.get("reader_disposition", "") or "PAGINATION_NOT_TESTED" not in adjudication.get("reader_disposition", ""):
                family_checks["failures"].append("Session 41 reader disposition must remain candidate-only with pagination open")
            if adjudication.get("canonical_or_assignment_change") != "NONE":
                family_checks["failures"].append("Session 41 contains a canonical/assignment change")
        family_checks["counts"]["session41_family_rows"] = len(session41)
        family_checks["counts"]["session41_assignment_changes"] = sum(r.get("canonical_or_assignment_change") != "NONE" for r in session41)
        family_checks["result"] = "PASS" if not family_checks["failures"] else "FAIL"
    except Exception as exc:
        family_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    family_checks["result"] = "PASS" if not family_checks["failures"] else "FAIL"
    wbsetcl_capture_checks = {"result": "FAIL", "failures": []}
    try:
        capture_path = EVIDENCE / "route-captures/session39-wbsetcl/run-46069277159/manifest.json"
        capture_doc = json.loads(capture_path.read_text(encoding="utf-8"))
        capture = capture_doc.get("capture", {})
        robots = capture.get("robots", {})
        routes = capture.get("routes", [])
        if capture_doc.get("schema") != "m5-b2-session39-wbsetcl-capture/1":
            wbsetcl_capture_checks["failures"].append("Session 39 WBSETCL capture schema mismatch")
        if capture_doc.get("canonical_or_assignment_changes") != "NONE":
            wbsetcl_capture_checks["failures"].append("Session 39 WBSETCL capture changed canonical/assignment data")
        if capture_doc.get("third_party_application_portal") != "NOT_FETCHED; external DigiAlm origin deliberately excluded":
            wbsetcl_capture_checks["failures"].append("Session 39 must not fetch the external DigiAlm application origin")
        if capture_doc.get("wordpress_api_probes") != "DISABLED" or capture.get("wordpress_api_index") is not None:
            wbsetcl_capture_checks["failures"].append("Session 39 must keep WordPress API probes disabled")
        if robots.get("requested_url") != "https://www.wbsetcl.in/robots.txt" or robots.get("http_status") != 404:
            wbsetcl_capture_checks["failures"].append("Session 39 robots-first response must preserve the recorded 404")
        if len(routes) != 2 or {r.get("route_id") for r in routes} != {"career-listing", "rec-2026-04-notification"}:
            wbsetcl_capture_checks["failures"].append("Session 39 must capture exactly the two declared first-party routes")
        for route in routes:
            if route.get("state") != "FETCHED" or route.get("http_status") != 200 or route.get("body_capture_state") != "COMPLETE":
                wbsetcl_capture_checks["failures"].append(f"Session 39 route not fully captured: {route.get('route_id')}")
            if route.get("robots_decision") != "ROBOTS_NOT_FOUND_NO_RULES":
                wbsetcl_capture_checks["failures"].append(f"Session 39 route lacks explicit robots 404 decision: {route.get('route_id')}")
            if not route.get("body_sha256"):
                wbsetcl_capture_checks["failures"].append(f"Session 39 route lacks body hash: {route.get('route_id')}")
            if not route.get("final_url", "").startswith("https://www.wbsetcl.in/"):
                wbsetcl_capture_checks["failures"].append(f"Session 39 route left the approved first-party origin: {route.get('route_id')}")
        career = next((r for r in routes if r.get("route_id") == "career-listing"), {})
        pdf = next((r for r in routes if r.get("route_id") == "rec-2026-04-notification"), {})
        if career.get("body_sha256") != "5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b":
            wbsetcl_capture_checks["failures"].append("Session 39 career body hash differs from captured reference")
        if pdf.get("body_sha256") != "148cdc4dd163c5cd87c31125803916ff64827e0baf1de99381c494e624e581c8":
            wbsetcl_capture_checks["failures"].append("Session 39 PDF body hash differs from captured reference")
        if pdf.get("safe_response_headers", {}).get("content-type") != "application/pdf" or pdf.get("body_length_bytes") != 632086:
            wbsetcl_capture_checks["failures"].append("Session 39 PDF content type/size mismatch")
        wbsetcl_capture_checks["counts"] = {
            "robots_http_status": robots.get("http_status"), "routes": len(routes),
            "fetched_complete_routes": sum(r.get("state") == "FETCHED" and r.get("body_capture_state") == "COMPLETE" for r in routes),
            "career_body_sha256": career.get("body_sha256"), "pdf_body_sha256": pdf.get("body_sha256"),
            "pdf_bytes": pdf.get("body_length_bytes"), "external_application_portal_fetched": False,
        }
        wbsetcl_capture_checks["result"] = "PASS" if not wbsetcl_capture_checks["failures"] else "FAIL"
    except Exception as exc:
        wbsetcl_capture_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    wbsetcl_capture_checks["result"] = "PASS" if not wbsetcl_capture_checks["failures"] else "FAIL"
    wbsetcl_reader_checks = {"result": "FAIL", "failures": []}
    try:
        reader_rows = read_csv(EVIDENCE / "B2_ROW_LEVEL_WBSETCL_READER_COMPLETENESS_SESSION42.csv")
        if len(reader_rows) != 1 or reader_rows[0].get("assignment_id") != "M5-FA-055":
            wbsetcl_reader_checks["failures"].append("Session 42 must contain exactly one M5-FA-055 reader census row")
        if reader_rows:
            row = reader_rows[0]
            expected = {
                "html_tr_count": "19", "nonempty_notice_rows": "18", "notice_reference_count": "17",
                "unnumbered_recruitment_rows": "1", "all_rows_in_initial_html": "YES; all 18 nonempty notice rows are present in initial captured HTML",
                "datatable_version": "2.0.0", "ajax_configured_for_table": "NO_CONFIG_OBSERVED",
                "server_side_configured_for_table": "NO_CONFIG_OBSERVED",
            }
            for key, value in expected.items():
                if row.get(key) != value:
                    wbsetcl_reader_checks["failures"].append(f"Session 42 {key} mismatch")
            if row.get("canonical_or_assignment_change") != "NONE":
                wbsetcl_reader_checks["failures"].append("Session 42 reader census changed canonical/assignment data")
            if row.get("reader_status") != "TESTED_CANDIDATE; SOURCE_ROWS_COMPLETE_IN_INITIAL_HTML; NOT_PRODUCTION_ACCEPTED; UI_RUNTIME_NOT_TESTED":
                wbsetcl_reader_checks["failures"].append("Session 42 reader must remain candidate-only")
            if row.get("application_window_inference") != "NONE_FROM_LISTING; publication date is not application deadline; REC/2026/04 window comes only from its official PDF":
                wbsetcl_reader_checks["failures"].append("Session 42 must not infer application window from listing date")
            if "CLIENT_SIDE_DATATABLE" not in row.get("pagination_disposition", ""):
                wbsetcl_reader_checks["failures"].append("Session 42 client-side pagination disposition missing")
        fixture = ROOT / "app/jobs/_tests/m5/fixtures/wbsetcl_career_fullpage_session39.html"
        fixture_meta = ROOT / "app/jobs/_tests/m5/fixtures/wbsetcl_career_fullpage_session39.meta.txt"
        fixture_hash = hashlib.sha256(fixture.read_bytes()).hexdigest()
        meta_text = fixture_meta.read_text(encoding="utf-8")
        if fixture_hash != "5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b" or "fixture_scope=complete captured first-party HTML response" not in meta_text:
            wbsetcl_reader_checks["failures"].append("Session 42 full-page fixture provenance/hash mismatch")
        sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
        from wbsetcl_reader import read_listing
        parsed_listing = read_listing(fixture.read_text(encoding="utf-8"), "https://www.wbsetcl.in/career.php")
        if parsed_listing.get("state") != "ITEMS" or len(parsed_listing.get("items", [])) != 18:
            wbsetcl_reader_checks["failures"].append("Session 42 parser must return all 18 nonempty static rows")
        if parsed_listing.get("notice_reference_count") != 17 or parsed_listing.get("unreferenced_notice_count") != 1:
            wbsetcl_reader_checks["failures"].append("Session 42 parser notice reference census mismatch")
        if parsed_listing.get("pagination_state") != "CLIENT_SIDE_DATATABLE; ALL_ROWS_IN_INITIAL_HTML; AJAX_AND_SERVER_SIDE_NOT_OBSERVED; UI_NOT_INTERACTED":
            wbsetcl_reader_checks["failures"].append("Session 42 parser pagination disposition mismatch")
        if parsed_listing.get("pagination_evidence", {}).get("data_table_version") != "2.0.0":
            wbsetcl_reader_checks["failures"].append("Session 42 parser DataTables version mismatch")
        if parsed_listing.get("pagination_evidence", {}).get("ajax_configured_for_example") or parsed_listing.get("pagination_evidence", {}).get("server_side_configured_for_example"):
            wbsetcl_reader_checks["failures"].append("Session 42 parser observed unexpected AJAX/serverSide configuration")
        if len(parsed_listing.get("row_warnings", [])) != 1 or parsed_listing.get("row_errors"):
            wbsetcl_reader_checks["failures"].append("Session 42 parser must preserve one unnumbered row warning and no parse errors")
        unnumbered = next((x for x in parsed_listing.get("items", []) if "DIRECTOR (OPERATIONS)" in x.get("title", "").upper()), {})
        if unnumbered.get("notice_type") != "RECRUITMENT" or unnumbered.get("notice_reference") is not None:
            wbsetcl_reader_checks["failures"].append("Session 42 parser must preserve unnumbered Director Operations recruitment without inventing ID")
        wbsetcl_reader_checks["counts"] = {
            "rows": len(reader_rows), "html_tr_count": 19, "notice_rows": 18,
            "notice_references": 17, "unnumbered_recruitment_rows": 1,
            "full_page_fixture_sha256": fixture_hash, "parser_items": len(parsed_listing.get("items", [])), "parser_notice_refs": parsed_listing.get("notice_reference_count"), "parser_unreferenced": parsed_listing.get("unreferenced_notice_count"), "pagination_state": parsed_listing.get("pagination_state"),
        }
        wbsetcl_reader_checks["result"] = "PASS" if not wbsetcl_reader_checks["failures"] else "FAIL"
    except Exception as exc:
        wbsetcl_reader_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    wbsetcl_reader_checks["result"] = "PASS" if not wbsetcl_reader_checks["failures"] else "FAIL"
    wbssc_capture_checks = {"result": "FAIL", "failures": []}
    try:
        wbssc_manifest_path = EVIDENCE / "route-captures/session43-wbssc/run-46071108560/manifest.json"
        wbssc_doc = json.loads(wbssc_manifest_path.read_text(encoding="utf-8"))
        capture = wbssc_doc.get("capture", {})
        robots = capture.get("robots", {})
        routes = capture.get("routes", [])
        if wbssc_doc.get("schema") != "m5-b2-session43-wbssc-capture/1":
            wbssc_capture_checks["failures"].append("Session 43 WBSSC capture schema mismatch")
        if wbssc_doc.get("canonical_or_assignment_changes") != "NONE" or wbssc_doc.get("application_submission") != "NOT_PERFORMED":
            wbssc_capture_checks["failures"].append("Session 43 must not change assignments or submit applications")
        if wbssc_doc.get("wordpress_api_probes") != "DISABLED":
            wbssc_capture_checks["failures"].append("Session 43 WordPress API probes must remain disabled")
        if robots.get("http_status") != 200 or robots.get("body_capture_state") != "COMPLETE" or robots.get("body_sha256") != "3073d1e371afb3271c7666148766fedc5145f7d8440f7114062db79b7bd58add":
            wbssc_capture_checks["failures"].append("Session 43 robots.txt response/hash mismatch")
        if len(routes) != 4 or {r.get("route_id") for r in routes} != {"p4-recruitment-listing", "revised-preliminary-list-ix-x", "provisional-panel-waiting-list-xi-xii", "scribe-form-nts-2025"}:
            wbssc_capture_checks["failures"].append("Session 43 route inventory mismatch")
        for route in routes:
            if route.get("state") != "FETCHED" or route.get("http_status") != 200 or route.get("robots_decision") != "ROBOTS_RULE_CHECKED":
                wbssc_capture_checks["failures"].append(f"Session 43 route not robots-checked HTTP 200: {route.get('route_id')}")
            if not route.get("final_url", "").startswith("https://www.westbengalssc.com/"):
                wbssc_capture_checks["failures"].append(f"Session 43 route left the approved first-party origin: {route.get('route_id')}")
        listing = next((r for r in routes if r.get("route_id") == "p4-recruitment-listing"), {})
        large_pdf = next((r for r in routes if r.get("route_id") == "revised-preliminary-list-ix-x"), {})
        panel_pdf = next((r for r in routes if r.get("route_id") == "provisional-panel-waiting-list-xi-xii"), {})
        scribe_pdf = next((r for r in routes if r.get("route_id") == "scribe-form-nts-2025"), {})
        if listing.get("body_capture_state") != "COMPLETE" or listing.get("body_sha256") != "cf8de7cc76b6d838ce84801b6cba8ab50b53c44c226348482489a594cfb70323" or listing.get("body_length_bytes") != 81233:
            wbssc_capture_checks["failures"].append("Session 43 WBSSC recruitment listing body hash/size mismatch")
        if large_pdf.get("body_capture_state") != "TOO_LARGE_NOT_SAVED" or large_pdf.get("safe_response_headers", {}).get("content-length") != "4997376":
            wbssc_capture_checks["failures"].append("Session 43 >2 MiB PDF must remain explicitly too-large/not-saved")
        if panel_pdf.get("body_capture_state") != "COMPLETE" or panel_pdf.get("body_sha256") != "fbfa465682fbdf8058fcd4e6d637a2aadedc1a19758e248137534375d7256f6c":
            wbssc_capture_checks["failures"].append("Session 43 panel/waiting-list PDF hash mismatch")
        if scribe_pdf.get("body_capture_state") != "COMPLETE" or scribe_pdf.get("body_sha256") != "db8402ce6b03e8d00b7472903c08bb7bc5ef95d2919f86a4f964d7fddccde8d6":
            wbssc_capture_checks["failures"].append("Session 43 scribe PDF hash mismatch")
        if wbssc_doc.get("external_hosts_not_fetched") != ["old.westbengalssc.com", "wbsschelpdesk.com"]:
            wbssc_capture_checks["failures"].append("Session 43 external old-site/helpdesk hosts must remain excluded")
        route_rows = read_csv(EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION43.csv")
        if len(route_rows) != 1 or route_rows[0].get("record_id") != "M5-FA-062":
            wbssc_capture_checks["failures"].append("Session 43 must contain exactly one M5-FA-062 route adjudication")
        if route_rows:
            rr = route_rows[0]
            if "P4_LISTING_ROUTE_CONFIRMED" not in rr.get("route_adjudication", "") or "ROLE_SPLIT_NOT_ALIAS" not in rr.get("route_adjudication", ""):
                wbssc_capture_checks["failures"].append("Session 43 WBSSC route-role split disposition missing")
            if rr.get("canonical_or_assignment_change") != "NONE":
                wbssc_capture_checks["failures"].append("Session 43 WBSSC route adjudication changed canonical/assignment data")
            if rr.get("listing_body_sha256") != listing.get("body_sha256"):
                wbssc_capture_checks["failures"].append("Session 43 route row does not match captured listing hash")
        page_path = EVIDENCE / "route-captures/session43-wbssc/run-46071108560/westbengalssc-com/route-01.html"
        page_text = page_path.read_bytes().decode("iso-8859-1")
        page_links = len(re.findall(r"<a\b", page_text, re.I))
        if "WBSSC Teacher and Non-Teacher Recruitment" not in page_text or page_links != 73:
            wbssc_capture_checks["failures"].append("Session 43 WBSSC listing title/link census mismatch")
        wbssc_capture_checks["counts"] = {
            "robots_http_status": robots.get("http_status"), "routes": len(routes),
            "listing_bytes": listing.get("body_length_bytes"), "listing_links": page_links,
            "panel_pdf_bytes": panel_pdf.get("body_length_bytes"), "scribe_pdf_bytes": scribe_pdf.get("body_length_bytes"),
            "large_pdf_state": large_pdf.get("body_capture_state"), "external_hosts_fetched": 0,
        }
        wbssc_capture_checks["result"] = "PASS" if not wbssc_capture_checks["failures"] else "FAIL"
    except Exception as exc:
        wbssc_capture_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    wbssc_capture_checks["result"] = "PASS" if not wbssc_capture_checks["failures"] else "FAIL"
    noncorpus_checks = {"result": "FAIL", "failures": []}
    try:
        crosswalk_rows = read_csv(EVIDENCE / "B2_NONCORPUS_54_RECONCILIATION.csv")
        audit_rows = read_csv(EVIDENCE / "B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv")
        cross_ids = {r.get("slug", "") for r in crosswalk_rows}
        audit_ids = {r.get("slug", "") for r in audit_rows}
        if len(crosswalk_rows) != 54 or len(audit_rows) != 54:
            noncorpus_checks["failures"].append("non-corpus source registers must each retain 54 rows")
        if len(cross_ids) != 54 or len(audit_ids) != 54 or cross_ids != audit_ids:
            noncorpus_checks["failures"].append("54-row reconciliation and independent audit slug sets differ or are not unique")
        batch_specs = [
            ("SESSION31", "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION31.csv", 14),
            ("SESSION32", "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv", 6),
            ("SESSION33", "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION33.csv", 6),
            ("SESSION34", "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION34.csv", 6),
        ]
        prior_keys = []
        batch_counts = {}
        for label, filename, expected in batch_specs:
            rows = read_csv(EVIDENCE / filename)
            keys = [r.get("slug", "") for r in rows]
            batch_counts[label] = len(rows)
            if len(rows) != expected or len(set(keys)) != expected:
                noncorpus_checks["failures"].append(f"{label}: expected {expected} unique rows")
            if any(None in r or any(v is None for v in r.values()) for r in rows):
                noncorpus_checks["failures"].append(f"{label}: malformed CSV row width")
            prior_keys.extend(keys)
        if len(set(prior_keys)) != 32:
            noncorpus_checks["failures"].append("Sessions 31-34 must contain 32 unique raw session keys")

        key_maps = read_csv(EVIDENCE / "B2_SESSION35_NONCORPUS_IDENTITY_KEY_RECONCILIATION.csv")
        if len(key_maps) != 1:
            noncorpus_checks["failures"].append("Session 35 key reconciliation must contain exactly one mapping")
        mapping = key_maps[0] if len(key_maps) == 1 else {}
        if mapping.get("canonical_slug") != "university-of-kalyani" or mapping.get("session_slug") != "kalyani-university":
            noncorpus_checks["failures"].append("Kalyani session key does not map to canonical crosswalk key")
        canonical_kalyani = next((r for r in crosswalk_rows if r.get("slug") == "university-of-kalyani"), None)
        session32 = read_csv(EVIDENCE / "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv")
        prior_kalyani = [r for r in session32 if r.get("slug") == "kalyani-university"]
        if not canonical_kalyani or canonical_kalyani.get("canonical_name") != "University of Kalyani":
            noncorpus_checks["failures"].append("canonical University of Kalyani row not found")
        if len(prior_kalyani) != 1 or prior_kalyani[0].get("name") != "University of Kalyani" or prior_kalyani[0].get("category") != "state university":
            noncorpus_checks["failures"].append("Session 32 Kalyani key does not match by exact name/category")
        if mapping.get("canonical_or_assignment_change") != "NONE":
            noncorpus_checks["failures"].append("Kalyani key mapping must not change canonical or assignment data")
        if "https://klyuniv.ac.in/recruitment/" not in mapping.get("first_party_evidence", "") or "https://wbsche.wb.gov.in/universities" not in mapping.get("government_directory_evidence", ""):
            noncorpus_checks["failures"].append("Kalyani mapping lacks first-party and WBSCHE evidence pointers")
        mapped_prior = ["university-of-kalyani" if x == "kalyani-university" else x for x in prior_keys]
        if len(set(mapped_prior)) != 32:
            noncorpus_checks["failures"].append("Sessions 31-34 do not resolve to 32 unique canonical keys after mapping")

        session35 = read_csv(EVIDENCE / "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION35.csv")
        new_keys = [r.get("slug", "") for r in session35]
        expected_new = {"university-of-gour-banga", "vidyasagar-university", "raiganj-university",
            "west-bengal-state-university", "rani-rashmoni-green-university", "sidho-kanho-birsha-university"}
        if len(session35) != 6 or set(new_keys) != expected_new or len(set(new_keys)) != 6:
            noncorpus_checks["failures"].append("Session 35 must contain six declared unique identity rows")
        if any(k not in cross_ids for k in new_keys):
            noncorpus_checks["failures"].append("Session 35 contains a slug outside the 54-row population")
        if set(new_keys) & set(mapped_prior):
            noncorpus_checks["failures"].append("Session 35 rows overlap previously reviewed canonical identities")
        if any(r.get("canonical_or_assignment_change") != "NONE" for r in session35):
            noncorpus_checks["failures"].append("Session 35 breached the no-canonical/assignment-change boundary")
        if any(not r.get("evidence_sources") or not r.get("primary_evidence") or not r.get("next_action") for r in session35):
            noncorpus_checks["failures"].append("Session 35 row lacks evidence or next action")
        cumulative = set(mapped_prior) | set(new_keys)
        remaining = cross_ids - cumulative
        session36 = read_csv(EVIDENCE / "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION36.csv")
        session36_keys = [r.get("slug", "") for r in session36]
        expected_session36 = {
            "ceowestbengal-wb-gov-in", "furfura-sharif-development-authority",
            "gangasagar-bakkhali-development-authority", "jaigaon-development-authority",
            "high-court-district-judiciary-route",
            "wbphidcl-for-its-own-competitive-contract-recruitment"
        }
        if len(session36) != 6 or set(session36_keys) != expected_session36 or len(set(session36_keys)) != 6:
            noncorpus_checks["failures"].append("Session 36 must contain six declared unique identity/route rows")
        if any(k not in cross_ids for k in session36_keys):
            noncorpus_checks["failures"].append("Session 36 contains a slug outside the 54-row population")
        if set(session36_keys) & (set(mapped_prior) | set(new_keys)):
            noncorpus_checks["failures"].append("Session 36 rows overlap previously reviewed canonical identities")
        if any(r.get("canonical_or_assignment_change") != "NONE" for r in session36):
            noncorpus_checks["failures"].append("Session 36 breached the no-canonical/assignment-change boundary")
        if any(not r.get("evidence_sources") or not r.get("primary_evidence") or not r.get("next_action") for r in session36):
            noncorpus_checks["failures"].append("Session 36 row lacks evidence or next action")
        cumulative = set(mapped_prior) | set(new_keys) | set(session36_keys)
        remaining = cross_ids - cumulative
        if len(cumulative) != 44 or len(remaining) != 10:
            noncorpus_checks["failures"].append(f"expected 44 reviewed and 10 remaining before Session 37, got {len(cumulative)} and {len(remaining)}")
        session37 = read_csv(EVIDENCE / "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION37.csv")
        session37_keys = [r.get("slug", "") for r in session37]
        expected_session37 = {
            "gazoldoba-development-authority", "midnapore-kharagpur-development-authority",
            "mohabani-development-authority", "mukutmanipur-development-authority",
            "newtown-kolkata-development-authority", "patharchapuri-development-authority",
            "sadhu-ramchand-murmu-university-of-jhargram",
            "siliguri-jalpaiguri-development-authority", "tarapith-rampurhat-development-authority",
            "tarkeshwar-development-authority"
        }
        if len(session37) != 10 or set(session37_keys) != expected_session37 or len(set(session37_keys)) != 10:
            noncorpus_checks["failures"].append("Session 37 must contain the ten declared unique remaining identities")
        if any(k not in cross_ids for k in session37_keys):
            noncorpus_checks["failures"].append("Session 37 contains a slug outside the 54-row population")
        if set(session37_keys) & cumulative:
            noncorpus_checks["failures"].append("Session 37 rows overlap previously reviewed canonical identities")
        if any(r.get("canonical_or_assignment_change") != "NONE" for r in session37):
            noncorpus_checks["failures"].append("Session 37 breached the no-canonical/assignment-change boundary")
        if any(not r.get("evidence_sources") or not r.get("primary_evidence") or not r.get("next_action") for r in session37):
            noncorpus_checks["failures"].append("Session 37 row lacks evidence or next action")
        if any(None in r or any(v is None for v in r.values()) for r in session37):
            noncorpus_checks["failures"].append("Session 37 contains malformed CSV row width")
        cumulative = cumulative | set(session37_keys)
        remaining = cross_ids - cumulative
        if len(cumulative) != 54 or remaining:
            noncorpus_checks["failures"].append(f"expected 54 reviewed and 0 remaining after Session 37, got {len(cumulative)} and {len(remaining)}")
        noncorpus_checks["counts"] = {
            "reconciliation_rows": len(crosswalk_rows), "audit_rows": len(audit_rows),
            "historical_batches": batch_counts, "prior_unique_raw_keys": len(set(prior_keys)),
            "prior_unique_canonical_keys_after_kalyani_mapping": len(set(mapped_prior)),
            "session35_rows": len(session35), "session36_rows": len(session36), "session37_rows": len(session37),
            "cumulative_reviewed": len(cumulative), "remaining_noncorpus_rows": len(remaining),
            "canonical_or_assignment_changes": sum(r.get("canonical_or_assignment_change") != "NONE" for r in session35 + session36 + session37)
        }
        noncorpus_checks["result"] = "PASS" if not noncorpus_checks["failures"] else "FAIL"
    except Exception as exc:
        noncorpus_checks["failures"].append(f"{type(exc).__name__}: {exc}")
    noncorpus_checks["result"] = "PASS" if not noncorpus_checks["failures"] else "FAIL"
    all_pass = all(x["returncode"] == 0 for x in results) and wbsidcl_checks["returncode"] == 0 and alipurduar_checks["returncode"] == 0 and bankura_checks["returncode"] == 0 and noncorpus_coverage_checks["returncode"] == 0 and route_overlay_checks["returncode"] == 0 and route_checks["result"] == "PASS" and control_checks["result"] == "PASS" and wordpress_checks["result"] == "PASS" and family_checks["result"] == "PASS" and noncorpus_checks["result"] == "PASS" and wbsetcl_capture_checks["result"] == "PASS" and wbsetcl_reader_checks["result"] == "PASS" and wbssc_capture_checks["result"] == "PASS"
    sha = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True, capture_output=True).stdout.strip()
    lines = [
        "# B2 Sessions 31 and 35–49 — reproducible validation results", "",
        f"- Candidate SHA tested: {sha}",
        "- Date: 2026-11-28 (Asia/Kolkata)",
        "- Scope: B2 evidence CSV integrity, 28-row route capture addendum, Session 31-37 non-corpus identity continuity, Session 38 family/platform rechecks, Session 39 WBSETCL capture integrity, Session 41 family evidence adjudication, Session 42 WBSETCL reader completeness, Session 43 WBSSC route capture, Session 44 WBSIDCL route/pagination/PDF evidence, Session 45 independent WBSIDCL evidence integrity, Session 46 Alipurduar robots-204 fail-closed route adjudication, Session 47 Bankura pagination and robots-204 evidence, Session 48 54-row non-corpus source-review coverage reconciliation, Session 49 cumulative 44-row route evidence overlay, and the M5 offline unit suite.",
        "- No canonical data, assignments, application data, database, security or deployment state was changed.", "",
        "## Results", "",
    ]
    for item in results:
        lines += [f"### {item['label']}", f"- Command: {item['command']}", f"- Exit code: {item['returncode']}", ""]
        tail = (item["stdout"] + "\n" + item["stderr"]).strip().splitlines()
        lines += tail[-45:] + [""]
    lines += ["### Session 49 cumulative route overlay integrity", f"- Exit code: {route_overlay_checks['returncode']}", ""]
    route_overlay_tail = (route_overlay_checks["stdout"] + "\\n" + route_overlay_checks["stderr"]).strip().splitlines()
    lines += route_overlay_tail[-35:] + [""]
    lines += ["### Session 48 non-corpus source-review coverage integrity", f"- Exit code: {noncorpus_coverage_checks['returncode']}", ""]
    noncorpus_tail = (noncorpus_coverage_checks["stdout"] + "\\n" + noncorpus_coverage_checks["stderr"]).strip().splitlines()
    lines += noncorpus_tail[-35:] + [""]
    lines += ["### Session 47 Bankura live capture evidence integrity", f"- Exit code: {bankura_checks['returncode']}", ""]
    bankura_tail = (bankura_checks["stdout"] + "\\n" + bankura_checks["stderr"]).strip().splitlines()
    lines += bankura_tail[-35:] + [""]
    lines += ["### Session 46 Alipurduar robots-204 evidence integrity", f"- Exit code: {alipurduar_checks['returncode']}", ""]
    alipurduar_tail = (alipurduar_checks["stdout"] + "\\n" + alipurduar_checks["stderr"]).strip().splitlines()
    lines += alipurduar_tail[-35:] + [""]
    lines += ["### Session 45 WBSIDCL evidence integrity", f"- Exit code: {wbsidcl_checks['returncode']}", ""]
    wbsidcl_tail = (wbsidcl_checks["stdout"] + "\\n" + wbsidcl_checks["stderr"]).strip().splitlines()
    lines += wbsidcl_tail[-35:] + [""]
    lines += ["### 28-row route capture integrity", f"- Result: {route_checks['result']}",
              f"- Counts: {json.dumps(route_checks.get('counts', {}), sort_keys=True)}"]
    if route_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in route_checks["failures"]]
    lines += ["", "### Project-control register integrity", f"- Result: {control_checks['result']}",
              f"- Counts: {json.dumps(control_checks.get('counts', {}), sort_keys=True)}"]
    if control_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in control_checks["failures"]]
    lines += ["", "### Four WordPress HTML reader profiles against latest captured pages", f"- Result: {wordpress_checks['result']}"]
    for profile in wordpress_checks["profiles"]:
        lines.append(f"- {json.dumps(profile, sort_keys=True)}")
    if wordpress_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in wordpress_checks["failures"]]
    lines += ["", "### 15-row family/reader addendum + Session 38 platform recheck integrity", f"- Result: {family_checks['result']}",
              f"- Counts: {json.dumps(family_checks.get('counts', {}), sort_keys=True)}"]
    if family_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in family_checks["failures"]]
    lines += ["", "### Non-corpus identity batches and Sessions 35–37 key/identity reconciliation", f"- Result: {noncorpus_checks['result']}",
              f"- Counts: {json.dumps(noncorpus_checks.get('counts', {}), sort_keys=True)}"]
    if noncorpus_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in noncorpus_checks["failures"]]
    lines += ["", "### Session 39 WBSETCL robots-first capture integrity", f"- Result: {wbsetcl_capture_checks['result']}",
              f"- Counts: {json.dumps(wbsetcl_capture_checks.get('counts', {}), sort_keys=True)}"]
    if wbsetcl_capture_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in wbsetcl_capture_checks["failures"]]
    lines += ["", "### Session 42 WBSETCL reader completeness integrity", f"- Result: {wbsetcl_reader_checks['result']}",
              f"- Counts: {json.dumps(wbsetcl_reader_checks.get('counts', {}), sort_keys=True)}"]
    if wbsetcl_reader_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in wbsetcl_reader_checks["failures"]]
    lines += ["", "### Session 43 WBSSC route/capture integrity", f"- Result: {wbssc_capture_checks['result']}",
              f"- Counts: {json.dumps(wbssc_capture_checks.get('counts', {}), sort_keys=True)}"]
    if wbssc_capture_checks["failures"]:
        lines += ["- Failures:"] + [f"  - {x}" for x in wbssc_capture_checks["failures"]]
    lines += ["", f"Overall result: {'PASS' if all_pass else 'FAIL'}", "",
              "A PASS here establishes structural reproducibility and offline regression only. It does not establish legal identity for all 268 authorities, route completeness, pagination completeness, classifier accuracy, persistence readiness or M5 acceptance.", ""]
    REPORT.write_text("\n".join(lines), encoding="utf-8")
    summary = {"candidate_sha": sha, "validators": [{"name": x["label"], "exit_code": x["returncode"]} for x in results],
               "route_capture_integrity": route_checks, "project_control_integrity": control_checks, "wordpress_profile_integrity": wordpress_checks, "family_reader_integrity": family_checks, "noncorpus_identity_integrity": noncorpus_checks, "wbsetcl_capture_integrity": wbsetcl_capture_checks, "wbsetcl_reader_integrity": wbsetcl_reader_checks, "wbssc_capture_integrity": wbssc_capture_checks, "wbsidcl_session45_integrity": {"exit_code": wbsidcl_checks["returncode"], "result": "PASS" if wbsidcl_checks["returncode"] == 0 else "FAIL"}, "alipurduar_session46_integrity": {"exit_code": alipurduar_checks["returncode"], "result": "PASS" if alipurduar_checks["returncode"] == 0 else "FAIL"}, "bankura_session47_integrity": {"exit_code": bankura_checks["returncode"], "result": "PASS" if bankura_checks["returncode"] == 0 else "FAIL"}, "noncorpus_session48_coverage_integrity": {"exit_code": noncorpus_coverage_checks["returncode"], "result": "PASS" if noncorpus_coverage_checks["returncode"] == 0 else "FAIL"}, "route_overlay_session49_integrity": {"exit_code": route_overlay_checks["returncode"], "result": "PASS" if route_overlay_checks["returncode"] == 0 else "FAIL"}, "overall": "PASS" if all_pass else "FAIL",
               "report": str(REPORT.relative_to(ROOT))}
    print(json.dumps(summary, indent=2))
    return 0 if all_pass else 1

if __name__ == "__main__":
    sys.exit(main())
