# Senior Session 39 — B2F G-09 / G-11 / G-12 / G-13 independent review

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior project controller / independent B2F reviewer
- **Task:** Continue exactly from the live B2F candidate; review persistence, operations/continuity, final risk disclosure and owner acceptance.
- **Repository:** `eduapexia-hub/apexia`
- **Candidate branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Starting candidate HEAD:** `825fa597d32476fdec1032e3ae2d59007c3cfb77`
- **Ending candidate HEAD:** `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`
- **PR #12:** OPEN / DRAFT / UNMERGED; 172 commits, 41 changed files at ending check.
- **PR #11:** OPEN / DRAFT / UNMERGED; base of PR #12 candidate stack.
- **Validation Supabase:** `apexia-b2f-validation`, ref `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY, PostgreSQL 17.12.
- **Production Supabase:** `apexia Project`, ref `grpljrehqhauydoxvgwx`. Read-only inventory only; no writes.

## 1. Recovery and exact previous-agent position

Read the full Library master protocol `ApexJobMasterGPT.md`, the project-control archive index, current state, acceptance overlay, blockers, work register, roadmap, decisions and Sessions 36–38. Reconciled the live PR rather than relying on earlier chat snapshots.

The previous senior had already:
- Applied and verified the validation-only `resources_public_read` policy split, preserving `resources_owner_write`.
- Created the Stage 1 immutable / Stage 2 append-only persistence schema and service-role-only grants in the validation project.
- Passed SQL RLS/owner-write matrix tests, offline adapter tests and anonymous real PostgREST published/draft filtering plus Stage1/Stage2 anonymous denial.
- Added `scripts/b2f_postgrest_integration.py` and the optional `validation-auth-postgrest` workflow job.
- Run #63 (`46272313786`) on exact SHA `28ad177ee3085c2582ff835c5f01a9e92e6dec6e` passed all existing offline/build/regression jobs. The authenticated JWT/persistence job compiled but its live step was SKIPPED because the protected secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` was absent.
- Recorded production runtime inventory, source parity, active cron/trigger presence and recent function-edge log counts.

No previous work was repeated. This session continued with an independent review and hardened the new integration harness.

## 2. G-09 — Stage 1 / Stage 2 persistence

### Verified state
- Validation project is ACTIVE_HEALTHY, PostgreSQL 17.12; ten migrations are present in its ledger (latest relevant migrations are the Stage 1/Stage 2 contract and validation-only resources policy split).
- Fresh validation catalog shows exactly three resources policies:
  - `resources_public_read_anon`: anon SELECT, published-only.
  - `resources_public_read_authenticated`: authenticated SELECT, published-or-owner.
  - `resources_owner_write`: authenticated ALL, owner helper in USING/WITH CHECK; preserved.
- Fresh exact counts: `resources=0`, `m5_stage1_cards=0`, `m5_stage2_enrichments=0`.
- Previous exact-SHA evidence: run #62 real anonymous PostgREST showed published visible / draft hidden (HTTP 200), and anonymous SELECT to Stage 1 and Stage 2 denied (HTTP 401). Session 36 SQL role matrix and owner-write matrix passed.
- The prepared integration workflow's last live attempt (run #63) skipped the actual authenticated test step; no synthetic Auth users/resources/persistence rows were created by that skipped step.

### Work performed in this session
- Commit `a37ab7cc15752f2949fd88f36b197b8fa407a87d`: harness now refuses to make any Auth/PostgREST request unless the URL is exactly `https://pvrkpqtajiitmogvorwz.supabase.co`; it rejects HTTP, other project refs, URL path/query/fragment/userinfo/nonstandard port and identical anon/service credentials.
- Resource deletion is followed by a service-role read-back; Auth user deletion and profile cascade are verified. Cleanup failures now fail the integration process instead of merely printing warnings.
- The previous plain persistence DELETE text was unusable because the service_role lacks DELETE and the two immutable triggers reject deletion. The harness now emits a narrowly scoped, validation-only database-owner cleanup transaction which disables only `m5_stage2_append_only` and `m5_stage1_immutable`, deletes only the exact synthetic Stage 2 version and Stage 1 hash, re-enables both triggers, commits, and selects remaining counts. This SQL is not run automatically; after the live test it must be executed in the validation project's SQL editor and both counts must be zero.
- Commit `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`: added seven offline guard tests for exact validation target acceptance, production/HTTP/URL injection/credential mismatch/missing credential rejection.

### Remaining G-09 blockers
- The repository secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` remains absent as of run #63. A new live run is still required after it is configured.
- Student and owner Auth-issued JWT access/denial matrix, Stage 1/Stage 2 service-role REST write/read-back, idempotent replay and immutable UPDATE/DELETE denial remain unproven over HTTP.
- The database-owner cleanup transaction must be run after that integration test and the exact two persistence row counts must return to zero.
- Production schema/ACL compatibility, external consumer inventory and production backup/rollback remain separate blockers; no production migration is authorised or performed.

**G-09 disposition: PARTIAL / OPEN.** No database write was performed in this session.

## 3. G-11 — Operations and continuity

### Rechecked read-only
- Production Edge Functions remain ACTIVE: `feed-fetcher` v8, `mail-lifeline` v4, `push-lifeline` v3. All are recorded with `verify_jwt=false`; prior source comparison found deployed source byte-for-byte equal to repository source.
- Five production cron schedules are active:
  - `apexia-feed`: every 30 minutes.
  - `apexia-mail-digest`: daily 02:30 UTC.
  - `apexia-mail-instant`: minutes 15 and 45.
  - `apexia-push-news`: minutes 5 and 35.
  - `apexia-push-reengage`: daily 03:30 UTC.
- Fresh production catalog query confirmed those five active schedules. Fresh trigger query confirmed profile role-escalation BEFORE INSERT/UPDATE and syllabus-map touch BEFORE UPDATE; Session 37 separately confirmed Jobs notice live-version AFTER INSERT/UPDATE/DELETE.
- Fresh 24-hour function-edge log aggregation returned 48 feed-fetcher requests (avg 16.2s, max 30.9s), 49 mail-lifeline (avg 2.2s, max 4.1s), 49 push-lifeline (avg 2.7s, max 5.6s). Session 37's explicit HTTP status extraction recorded all 146 responses as HTTP 200 and no warning/error-level function logs. The current aggregate query's status field was not populated, so the 200 distribution is carried forward from Session 37, not claimed as a new status-code extraction.
- No production function was invoked or changed. No production data, DDL, ACL, RLS, Auth, Storage, cron, trigger or settings changes.

### Still open
- No trusted encrypted application-schema backup/off-site copy and no isolated PostgreSQL 17 restore drill has been executed.
- Managed Auth/Storage/configuration recovery remains outside the database dump runbook and needs separate recovery coverage.
- HTTP 200 responses do not prove end-user email/push delivery, successful business effects or freshness correctness.
- Full lifecycle/monitoring, stale-source/update behaviour, external/legacy consumer inventory and public push subscribe/heartbeat abuse controls (R-018) remain open.
- The backup/restore runbook requires a trusted computer with Supabase CLI, Docker, OpenSSL and PostgreSQL 17 tools. No such execution environment is currently available through this session; the failed GitHub Codespaces setup is not treated as working infrastructure.

**G-11 disposition: PARTIAL / OPEN.** Operational schedules and recent HTTP responses are evidenced; recoverability and full lifecycle are not.

## 4. G-12 — Risk disclosure and independent review

This report provides the independent review and explicit risk register for the current B2F overlay. The complete canonical M5 gate status is:

| Gate | Disposition | Evidence / unresolved limitation |
|---|---|---|
| G-01 | PARTIAL / FAIL for completeness claim | B1 phase sealed with qualifications; PC-B-001 and PC-B-005 open; global source population and 268/145/62 reconciliation incomplete. |
| G-02 | FAIL | 214 historical parser baseline recovered with qualifications; 13 family + 2 listing adjudications, 19 literal taxonomy differences, seven public-label differences and M5-FA-023 conflict remain. |
| G-03 | FAIL | 62 assignments reconstructed; official recruitment-source coverage and 83 historical non-parseable host dispositions incomplete. |
| G-04 | PARTIAL | Four evidence-backed WordPress profiles; five custom dispositions but no end-to-end custom reader; two NIC endpoints uninspected; S3WaaS gaps remain. |
| G-05 | PARTIAL / FAIL for global completeness | WBCSC ASP.NET pagination incomplete; Bankura 42-page discrepancy and Alipurduar count conflict unresolved. |
| G-06 | FAIL | No representative independently labelled real-notice/negative sample or valid precision/recall/FP/FN metrics. |
| G-07 | FAIL | 35 current exam records have null official source URLs; inventory completeness not established. |
| G-08 | FAIL | Official syllabus mapping incomplete; topics absent for all 35 exam rows; earlier stage-subject checks 17 PASS / 18 PARTIAL only. |
| G-09 | PARTIAL / OPEN | Validation schema/policies/anon HTTP tests pass; authenticated JWT and persistence REST test step skipped pending secret; see §2. |
| G-10 | PASS on prior tested candidate only; current HEAD rerun pending | Run #63 passed on SHA `28ad177ee3085c2582ff835c5f01a9e92e6dec6e`: M5 220/220, M4 30/30, Life Engine 189/189, M2B composites 31/31, roles 6/6, full build and anon PostgREST. This session added guard code and seven tests through SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`; no CI status is yet reported for that new HEAD. |
| G-11 | PARTIAL / OPEN | Active production schedules/functions and recent HTTP response logs; backup/restore, full lifecycle, monitoring, abuse controls and user-visible delivery remain open. |
| G-12 | COMPLETE for this independent risk-disclosure deliverable | This report records each gate, evidence, uncertainty, deferred work and senior review. It does not pass other gates or accept M5. |
| G-13 | NOT ACCEPTED | Separate explicit owner acceptance is absent; owner confirmation of O1–O7 remains pending. |

### Risks and deferred work
1. **Critical — persistence proof:** no Auth-issued student/owner JWT or Stage 1/2 live service-role REST proof.
2. **Critical — recoverability:** no verified encrypted backup and isolated restore/rollback drill.
3. **Critical — production compatibility:** production still has documented legacy Jobs API exposure and service-table client grants; no production-specific remediation is approved or applied.
4. **High — unknown external clients:** repository-local consumer scan does not enumerate external/legacy API consumers.
5. **High — operational abuse:** public push subscribe/heartbeat abuse controls are not established.
6. **High — user-visible delivery:** function HTTP success does not prove delivery.
7. **High — source and exam completeness:** G-01 through G-08 remain partial/failed as tabled; B2F persistence work does not resolve these broader M5 criteria.
8. **CI currency:** the current candidate HEAD is newer than the last exact-SHA passing run; final SHA must be tested before any B2F seal recommendation.

No production change, deployment, merge or owner acceptance is implied.

**G-12 disposition: COMPLETE for the required independent review/report artifact.** Overall M5 remains NOT ACCEPTED.

## 5. G-13 — Owner acceptance

G-13 requires a separate, explicit owner decision and durable M5 acceptance record. Senior recommendation, PR status, a green workflow, and M4 authorization do not substitute for owner acceptance.

The current repository's `ACCEPTANCE_GATES.md`, `DECISIONS.md`, `CURRENT_STATE.md`, `BLOCKERS.md`, Session 37–38 reports and the Library master protocol were checked. They state that owner confirmation of O1–O7 is pending, but the exact O1–O7 wording/list is not present in those accessible records. No criteria have been invented or silently approved.

**G-13 disposition: NOT ACCEPTED / OWNER DECISION REQUIRED.** Before G-13 can be evaluated, the owner must provide or point to the authoritative O1–O7 checklist and explicitly decide each item/exception. Only after all required technical evidence and the owner decision are recorded can the separate M5 acceptance record be created.

## 6. Work performed and safety boundary

- Read-only GitHub/Supabase recovery, PR, workflow, migration, policy, table count, cron, trigger and log checks.
- Hardened the validation-only integration harness and added seven offline guard tests in two commits.
- No Supabase SQL writes, migrations, policy/ACL changes, Auth user creation, persistence fixture creation, Storage change, Edge Function deployment, production invocation, production data change, PR merge or production deployment.
- The current CI status endpoint returned no checks for ending SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` at report time; do not claim the new guard tests passed until a new run is visible.

## 7. Exact next actions

1. Owner adds GitHub repository Actions secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` using the service-role key from `apexia-b2f-validation` only; never share the value in chat or commit it.
2. Trigger/observe a new CI run on the current candidate HEAD. Confirm the seven new guard tests and all regression/build jobs pass.
3. Once the secret exists, run the real Auth/JWT and Stage 1/Stage 2 REST integration. Review exact output; execute the emitted narrow cleanup SQL only in the validation project's SQL editor and verify both persistence row counts return to zero.
4. Complete trusted encrypted backup and isolated PostgreSQL 17 restore/rollback drill on a trusted computer.
5. Close remaining G-11 lifecycle, monitoring, external-consumer and R-018 findings; keep production unchanged until separately approved.
6. Obtain the authoritative O1–O7 owner checklist and explicit decisions. Do not self-accept M5.
7. Reconcile final G-01–G-13 statuses and obtain independent final seal review. B2G remains blocked until B2F is sealed and M5 owner acceptance requirements are satisfied.

## 8. Handover

Start from candidate branch HEAD `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`. PR #12 remains draft/open/unmerged, stacked on draft/open/unmerged PR #11. The two commits in this session are:
- `a37ab7cc15752f2949fd88f36b197b8fa407a87d` — validation target allowlist, cleanup verification and usable narrow persistence cleanup SQL.
- `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` — seven offline validation-target guard tests.

Do not repeat the already-passed RLS split, offline adapter tests, run #62 anon HTTP test or run #63 prior-SHA suite. Do not mark G-09/G-11 complete, do not treat G-10 as tested on the ending SHA, do not merge PR #12, do not alter production, do not seal B2F, and do not begin B2G.
