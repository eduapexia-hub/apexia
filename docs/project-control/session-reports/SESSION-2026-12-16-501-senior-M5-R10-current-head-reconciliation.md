# Senior Session 501 — M5 R10 cross-package current-head reconciliation

**Date:** 16 December 2026 (Asia/Kolkata) · **Role:** Senior developer · **Work ID:** `M5-R10-CURRENT-HEAD-RECONCILIATION-501`

**Repository:** `eduapexia-hub/apexia` · **R10 branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15` · **Parent PR #32:** OPEN / DRAFT / UNMERGED  
**Starting HEAD:** `0dcd939d3db6d1c286cfcd75b111690963c330db` · **Exact application/workflow candidate reused:** `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`  
**Integrated Actions:** [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS, 6/6 · **Standalone probe:** [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS

## Scope and bootstrap

Continued M5 R10 from Session500. Re-fetched the canonical repository manual, control centre, latest report, R10 matrix, Session485 A–P ledger, Session486 row-level ledger, Session487 O1–O7 evidence map and live PR/branch metadata. Scope was limited to current-head evidence reconciliation and relay records. Source/host/syllabus/semantic/production-catalogue baselines were reused; no broad audit was repeated.

Compare from tested candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` to starting HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db` reports 24 descendant commits and documentation-only changed paths (root manual and `docs/**`). No application source, tests, workflows, fixtures or relevant build inputs changed. The Session500 test result is therefore reusable for this docs-only update; Session501 did not rerun CI.

## Exact-candidate evidence

Integrated Actions 49611328100 passed all six jobs: web regression; clean synthetic PostgreSQL 17 migration contract; read-only anonymous Data API probe; B2G-7.3 network-disabled synthetic adapters; M5 Python readers/offline contracts; and mail lifecycle. Standalone probe 49611328116 also passed.

Nine anonymous Jobs routes/projections returned HTTP 200; the negative control returned 401. Relation requests used HEAD/`limit=0`, no relation rows were read, and the unique no-match `jobs.search` RPC returned an empty array. This is reachability only—not a security pass or object-contract approval. Only 3/8 flagged SECURITY DEFINER Jobs views (`authority_public`, `source_public`, `notice_public`) and 1/7 flagged functions (`jobs.search`) were individually HTTP-tested. Five views and six functions remain untested over HTTP; trigger-return routines are not probe targets.

## R10 cross-package result

| Crosswalk | Joined | Meaning |
|---|---:|---|
| Legacy A–P | 16/16 | Traceability only |
| R0–R9 | 10/10 | Traceability only |
| B0–B8 | 9/9 | Parent evidence/residual links joined |
| B2G-5 through B2G-9 | 5/5 | Parent rows joined; substage qualifications remain |
| G-01 through G-13 | 13/13 | Traceability only |

**53/53 is not 53 passed criteria.** Matrix advanced to revision 0.6; row-level and O1–O7 evidence maps refreshed.

- **R9/G-10/O7:** candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` has exact-candidate automated CI 6/6. This supersedes the older 5/6 API-preflight result at `8722e9f...`; manual/device/deployed/privacy gates remain open. O1–O7 remain [ENG] proposals pending CF-M5-13.
- **B2G-9.3:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY (D-B2G-036).
- **B2G-9.4:** complete on distinct SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`, Actions 48974218163, 6/6.
- **B2G-9.5:** OWNER-ACCEPTED WITH QUALIFICATIONS (D-B2G-038); owner-only under D-B2G-037, not independent review. **B2G-9.6:** technical complete with qualifications, not M5 acceptance.
- **B2G-8.3:** OPEN / NOT SEALED. **B2-F G-11:** DEFERRED / OPEN / NOT SEALED.

## Residuals retained

| Area | Disposition | Gap retained |
|---|---|---|
| R1 / G-01 / B1 | PARTIAL | 495 source observations are not a complete unique-source denominator; 13 gaps and 26 unexposed IGOD rows remain. |
| R2 / G-02 / B2 | OPEN / FAIL completeness | 268 authorities, 145 P4 hosts and 62 assignments are distinct; CF-M5-07 has 13 family + 2 listing disputes. |
| R3 / G-03 / B3 | OPEN / FAIL | Recruitment/conducting/publishing/application role edges need first-party proof or unresolved dispositions. |
| R4 / G-04/G-07 / B4 | PARTIAL / FAIL completeness | 35 historical families are not a current cycle denominator; cycle/route/stage gaps remain. |
| R5 / G-08 / B5 | OPEN / FAIL | 21 syllabus leads are not full official stage/paper/subject/topic coverage; B2G-7.4–7.7 incomplete. |
| R6 / G-05 / B6 | PARTIAL | 62 assignments are not 62 complete readers; 50 NOT_ASSESSED; WBCSC pagination and NIC/family coverage incomplete. |
| R7 / G-06 / B7 | PARTIAL / OPEN | 71-row classifier sample is curated/single-pass, not representative; no per-class metrics/inter-rater evidence; no real Admit-card positive. |
| R8 / G-09 / B8 | IN PROGRESS / PRODUCTION COMPATIBILITY BLOCKED | Production Stage1/Stage2 tables and authoritative migration history absent; validation-only SQL is not production proof. |
| B2G-7 | PARTIAL | 7.4–7.7 incomplete; 7.3 does not establish full syllabus coverage. |
| B2G-8 | OPEN | 8.3 open; signing, release-wide atomicity, supported-device offline/rollback and production activation unresolved. |
| G-11 | DEFERRED / OPEN / NOT SEALED | Deferral preserves backup/restore/recovery criteria; it does not waive them. |
| G-12/G-13 | PARTIAL / NOT ACCEPTED | Final owner M5 disposition required; owner-only review is not independent certification. |

## F9.3 security and production gates

- **F9.3-007 OPEN:** route reachability only; 3/8 views and 1/7 functions individually HTTP-tested; hostile-path/security review and owner Jobs API contract choice (private/static-only vs curated public API) remain open.
- **F9.3-010 OPEN / HARD BLOCKER:** authoritative production schema-only baseline and migration provenance absent; migration registry empty. No production DDL/SQL/migration/grant/revoke/ACL/default-privilege/RPC changes.
- **F9.3-011 OPEN:** object inventory exists in `JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md`; owner API contract, caller/dependency acceptance and approved least-privilege disposition outstanding.
- Manual owner paths, device/browser, keyboard/screen-reader/contrast/zoom/reflow/no-JS, data-rights/retention, deployed mail v4/push v3, provider delivery/rendering and release/rollback remain NOT RUN / UNVERIFIED unless separately evidenced.

## Outcome and authority

**Session501 bounded outcome:** current-head R10 crosswalk, R9/G-10/O7 evidence and relay records refreshed. The 53 joins remain traceability-only. **Overall R10 acceptance preparation remains IN PROGRESS; M5 NOT ACCEPTED.** No explicit CF-M5-13 owner decision confirming, amending or declining O1–O7 appears in the current decision log. The owner remains sole reviewer under D-B2G-037; no second reviewer is required.

No code, workflow, test, fixture, recruitment data, database/schema/data, grants, RLS, API setting, migration, Edge Function, deployment, provider operation, secret or paid resource was changed. No workflow dispatch, PR merge/close/retarget or history rewrite.

**Next action:** obtain the owner's explicit CF-M5-13 disposition of O1–O7 (confirm, amend or decline) before treating them as formal M5 exit criteria. Keep the Jobs API contract and F9.3-010/011 production gates separate.
