# B2-C Session 55 — live capture reconciliation and senior review

**Date:** 2026-11-28 (Asia/Kolkata)  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Integration:** existing PR #10 only  
**Capture workflow:** [46148935082](https://github.com/eduapexia-hub/apexia/actions/runs/46148935082) — SUCCESS  
**Capture manifest:** `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/route-captures/session55/run-46148935082/manifest.json`

## Executive result

The first Session55 web-tool robots.txt attempts returned tool-level access errors without origin responses. Rather than treating those as source evidence, a repository-controlled robots-first capture probe was added and executed. The capture workflow completed successfully and committed the evidence bundle to the existing B2 branch.

| Measure | Result |
|---|---:|
| B2-C route discrepancy population | 44 |
| Prior Session49 overlay rows | 30 |
| Baseline-only rows | 14 |
| Eligible baseline-only candidates attempted | 13 |
| Identity conflict held | 1 — M5-FA-023 |
| Total HTTP requests | 23 |
| Robots checks | 13 |
| Permitted exact-source route GETs | 10 |
| Route GET outcomes | 10 × HTTP 200 |
| Fail-closed route skips | 3 |
| Complete response bodies + SHA-256 | 10 |
| Content text-reviewed | 9 of 10 |
| Canonical / assignment changes | 0 |

The 13 exact eligible IDs are encoded in the validator and match the manifest. M5-FA-023 was not requested.

## Per-record findings

| Record | Robots result | Route result | Evidence-level observation | Remaining state |
|---|---|---|---|---|
| M5-FA-002 | 200 | Root GET 200 | Backward Classes Welfare Department homepage; mixed notices include a recruitment-related Railway OBC certificate notice; not a dedicated listing | Root-only lead; pagination/lifecycle unknown |
| M5-FA-005 | 404, no published robots rules | Root GET 200 | BMC homepage is civic services/property-tax focused; no recruitment listing observed | P4 scope mismatch; separate Notice link not captured |
| M5-FA-013 | TLS verification error | Skipped | No valid robots response; no route request | Fail-closed |
| M5-FA-021 | 204 | Skipped | Robots unavailable; exact P4 notices URL not requested | Fail-closed |
| M5-FA-022 | 200 | Exact P4 GET 200 | Advertisements page mixes scholarships, essay competition, EOI, tenders and events | Mixed notice board; item filtering/pagination open |
| M5-FA-032 | 200 | Exact P4 GET 200 | Notifications page contains tenders/quotations and older notices; recruitment-only feed not established | Mixed notifications; pagination/lifecycle open |
| M5-FA-033 | 200 | Root GET 200 | WBSCL homepage contains a distinct Recruitment Notice link; destination not requested | Recruitment-relevant lead only |
| M5-FA-034 | 301 cross-origin redirect | Skipped | Robots request redirects to another origin; runner blocks cross-origin redirect | Fail-closed; redirect ownership unresolved |
| M5-FA-037 | 200 | Exact P4 GET 200 | Job Opportunities page includes historic recruitment notices and 2025 contractual Superintendent selection/waiting lists; access-warning text also present | Recruitment-relevant candidate; current cycle/access details open |
| M5-FA-038 | 404, no published robots rules | Exact P4 GET 200 | NoticeBoard.aspx shows 15 visible entries, including 2026 requisitions for Assistant Professor and related posts | Recruitment-relevant candidate; ASP.NET pagination and item lifecycle open |
| M5-FA-049 | 200 | Root GET 200 | Land & Land Reforms Officers’ Association site with officer materials and document archive | Reference/archive, not recruitment feed |
| M5-FA-050 | 200 | Exact P4 HTTP GET 200 | Department homepage with grievance landing, schemes and generic announcements; exact P4 literal uses HTTP while historical root uses HTTPS | Literal scheme preserved; no normalization or route promotion |
| M5-FA-051 | 404, no published robots rules | Root GET 200 | 1,303,524-byte response saved with SHA-256; GitHub text-fetch interface could not expose the oversized body for review | Captured but content, pagination and lifecycle unclassified |

The full per-record request/robots metadata, redirect information, byte lengths, timestamps, response headers and SHA-256 values are in the manifest. Body paths are relative to the capture bundle. The register carries the run ID, role, route outcome, body path and hash for each fetched record.

## Capture protocol and safety boundary

The implementation reuses `app/jobs/_watch/wp_capture_probe.py` and:
- fetches robots.txt before the target route;
- uses the exact P4 URL when present and otherwise the exact historical entry root only;
- keeps the original HTTP/HTTPS scheme;
- uses normal TLS verification, no environment proxies, one attempt per URL, bounded timeouts/body size and a minimum inter-request interval;
- blocks cross-origin redirects and fails closed on TLS/robots errors;
- disables WordPress REST/API probes;
- uses no authentication, cookies, credentials, CAPTCHA, robots bypass, retry, TLS bypass or alternate-host inference.

Robots HTTP 404/410 are treated by the existing runner as no published robots rules. This does not make a route 404. The route itself returned HTTP 200 for the three records with robots 404 (M5-FA-005, 038 and 051).

## Register and validation changes

The 13 baseline-only eligible rows were updated in the 44-row register. Each now records:
- Session55 and run ID 46148935082;
- robots outcome and route outcome/status;
- exact route role (P4 literal vs historical root only);
- body path, bytes and SHA-256 where a route GET completed;
- explicit pagination state (`NOT_TESTED_SINGLE_CAPTURE` or `NOT_TESTED_ROBOTS_POLICY`);
- explicit lifecycle unknown/not-established state unless the row is not a recruitment lifecycle;
- a row-specific remaining action.

M5-FA-023 remains `IDENTITY_ROUTE_CONFLICT`, `NOT_ATTEMPTED_IDENTITY_CONFLICT`, with no route request. All 44 rows retain `canonical_or_assignment_change=NONE` and authorization `NO`. The Session30 baseline and Session49 cumulative overlay remain immutable.

The offline validator now checks the exact 44-row population against both source registers, the exact 13 candidate IDs, 10 successful route GETs, 3 fail-closed skips, 23 requests, manifest/register provenance, response hashes, held identity conflict and unchanged canonical/assignment boundary. The focused test suite was expanded from seven to ten tests.

## Qualifications and residuals

This package does not assert that any single-page capture is terminal, that a historical archive is complete, or that any recruitment cycle is currently open. In particular:
1. M5-FA-013, M5-FA-021 and M5-FA-034 remain blocked under TLS/robots/redirect policy.
2. M5-FA-023 remains held for identity/host/route adjudication.
3. M5-FA-051's oversized body is hash-recorded but not content-reviewed.
4. M5-FA-033's dedicated Recruitment Notice destination is not yet captured.
5. Mixed advertisements/notifications and Job Opportunities content need item-level issuer, notice-type, date, corrigendum, result, cancellation, expiry and application-window checks.
6. M5-FA-038 requires ASP.NET postback/pagination and terminal-state proof.
7. All ten route captures are single-response evidence; no archive-completeness claim is made.
8. Previously recorded Alipurduar/Bankura robots-204, WBSIDCL bounded terminal listing, WBSETCL UI pagination and WBSSC archive limitations remain unchanged.

These are explicit row-level open actions, not silent omissions. No route, reader, parser, family, canonical identity, assignment, application, DB, security or production acceptance is made.

## Senior B2-C decision

**ACCEPTED WITH QUALIFICATIONS — B2-C evidence/reconciliation deliverable only**, subject to the exact-head validator and focused tests passing after this report and control-centre update.

Acceptance basis:
- 44/44 unique route rows reconciled to immutable Session30 and Session49 populations;
- all 44 rows have an explicit evidence-backed disposition or a named blocker/unknown state;
- all 13 eligible baseline-only candidates have a recorded attempt and outcome; the identity-conflicted row remains held;
- every successful route capture has complete body provenance and SHA-256 in the manifest;
- pagination/lifecycle uncertainty is explicit row by row and no false terminal/open-vacancy claim is made;
- validator and ten focused tests are required to pass on the final candidate SHA;
- no canonical/assignment changes or prohibited technical/production actions occurred.

This B2-C decision does not accept B2, close G-02 or CF-M5-07, waive R-001/R-002, accept any reader/route for production, or satisfy B2-G/B2-H. B2-D is the next separate work package and may start only after the final exact-head regression is green. Its scope remains source-review/evidence-integrity closure of the 54 non-corpus reviews and original 13 family + 2 listing disputes; those are distinct populations and must not be substituted by the 19 family differences or 44 route differences.
