# Senior Session 500 — Actions configuration fix and exact-head Jobs API probe (15 December 2026)

- Continued from Session499 on PR #32; re-fetched PR state and branch head. PR remains OPEN/DRAFT/UNMERGED; base unchanged. Starting HEAD `e654b8bc7647213d766c4d9d790502fa07a88e02`.
- Owner screenshot shows both configuration names under Repository Secrets; values hidden. Same-named Variables were not verified. Both standalone and integrated workflow jobs now use `vars.NAME || secrets.NAME`; integrated job previously had no env mapping. New code/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- Exact PR integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS 6/6; standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS. Both jobs' log environment values are masked; no values accessed or printed.
- Row-free current-head probe: eight relation/column projections and one no-match RPC returned HTTP 200; restricted negative control returned HTTP 401; HEAD/`limit=0` prevented relation row bodies; RPC response was empty. Reachability evidence only, not a security pass.
- F9.3-007 remains OPEN pending hostile-path/API security and object-contract disposition. F9.3-010 remains OPEN / HARD BLOCKER for production DDL/ACL/RPC/migration pending authoritative schema-only baseline/provenance. F9.3-011 remains OPEN for Jobs view/function and least-privilege findings.
- B2G-9.3 remains qualified owner-sealed for development progression only under D-B2G-036; 9.4 complete; 9.5 owner-accepted qualified; 9.6 technical complete qualified. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; G-11 deferred/open/not sealed.
- No production SQL/DDL/DML/grants/RLS/API setting/migration/deployment/provider send/data read/credential access or change/billing/PR lifecycle action.
- Report: `session-reports/SESSION-2026-12-15-500-senior-b2g93-probe-config-and-exposure-reconciliation.md`.
- Completed read-only per-object catalogue disposition for all eight Jobs views and seven SECURITY DEFINER functions; see `JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md` Session500 addendum. Three views and one function received direct HTTP route checks; five views and six functions remain untested over HTTP.
- **Next:** record the explicit Jobs API contract choice and continue the production schema-only/migration-provenance baseline recovery; production DDL/ACL/API changes remain prohibited until F9.3-010 is resolved and the exact action has specific owner approval.
---

# Senior Session 499 — current Data API configuration and security reconciliation (15 December 2026)

- Continued from Session498 on PR #32; verified OPEN/DRAFT/UNMERGED, same branch/base; starting HEAD `bc7ad40cd6380707cc38e9eb20734d8827172968`.
- Owner supplied Data API screenshots: 3/3 exposed schemas (`graphql_public`, `jobs`, `public`); 25/54 tables and 7/9 functions exposed; auto-expose new tables ON. Data API Enabled remains owner-reported because its separate screenshot was unavailable. Owner confirmed no external RPC consumers; only Apexia itself uses RPC.
- Added one comment to the existing row-free probe workflow to create a fresh PR synchronize event; workflow candidate `357a3c690d4ec9d83b0b6e997b63e5ea635693ae`. No probe logic changed.
- Fresh integrated Actions 49608276870: 5/6 PASS; standalone probe 49608276835 blocked before HTTP because both repository vars were empty; no request sent. Isolated B2G-7.3 49608276774 PASS.
- Read-only PG17 production catalogue/Advisor review: eight SECURITY DEFINER Jobs views with anon/auth SELECT; seven SECURITY DEFINER functions with anon/auth EXECUTE, including two trigger-return functions on enabled triggers; additional Advisor items recorded in Session499 report. No row data queried.
- `net` and `extensions` are not in the exposed schema list, narrowing their Data API route risk. F9.3-011 remains OPEN for Jobs/public view/function exposure and final dispositions. F9.3-010 remains a production DDL/ACL/RPC/migration hard blocker; application migration list empty. F9.3-007 remains open; no current-head HTTP result.
- PR remains OPEN/DRAFT/UNMERGED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- No production SQL/DDL/ACL/RLS/API change, key/variable value access, migration, deployment, provider send, billing, second-project restore or PR lifecycle action.
- Report: `docs/project-control/session-reports/SESSION-2026-12-15-499-senior-b2g93-data-api-config-and-security-reconciliation.md`.
- **Next:** owner sends a redacted screenshot of the repo Settings → Secrets and variables → Actions → Variables tab showing the exact two variable names only. Then verify scope and run a fresh approved PR event.
---

# Senior Session 498 — live-head configuration and relay integrity (15 December 2026)

- Continued from Session497 at verified PR #32 HEAD `dc98d79328f63893b3a3d12065ee6fde1f03cce9`; same open/draft/unmerged branch/base. Session497→498 start delta is one docs-only commit.
- Current integrated Actions 49592702433: 5/6 PASS on Session498 starting HEAD. Follow-on run 49596834780 on Session498 ending HEAD failed at preflight with both Variables empty; no HTTP request sent. Standalone 49592702407 has the same preflight blocker. B2G-7.3 standalone 49592702384 PASS.
- Primary Supabase project ACTIVE_HEALTHY / PG17.11; active legacy anon key surfaced, no modern sb_publishable_ key returned; production application migration list empty.
- Session468 owner evidence confirms `jobs` exposed; `net`/`extensions` Data API settings/per-function toggles and external consumers remain unknown. Secondary validation project INACTIVE; no dump/restore.
- Corrected stale README/current-state pointers; indexed Sessions496–498; canonical repository manual is 326 lines and differs from stale 159-line Library mirror. Replacement was attempted but not completed; next seniors must use the repository-root manual at the current PR head.
- F9.3-011 OPEN; F9.3-010 hard blocker for production DDL/ACL/RPC; F9.3-007 historical reachability confirmed / security acceptance open. M5 NOT ACCEPTED; M6 CLOSED; B2-F G-11 deferred.
- Report: `docs/project-control/session-reports/SESSION-2026-12-15-498-senior-b2g93-live-head-config-and-relay-integrity.md`. Documentation-only; no app/test/workflow/migration, production, key/Actions variable, project, provider, data, billing or PR lifecycle mutation.
- **Next:** obtain current Data API Dashboard settings and external-consumer confirmation, configure URL + modern publishable key securely as Actions Variables, then rerun the existing row-free probe.

---
# Senior Session 497 — extension function-level EXECUTE matrix (15 December 2026)

- Continued from Session496 at PR #32 HEAD `d3336418f2ffa2a54771245cd99ab2429eb014de`; same OPEN/DRAFT/UNMERGED branch/base. Documentation-only; no application code/test change.
- Actions49587657460 exact head: 5/6 pass; anonymous probe stopped before HTTP because Variables empty. Standalone49587657592 confirms no request.
- Supabase ACTIVE_HEALTHY / PG17.11; no active modern sb_publishable_ returned; managed Data API settings not in project metadata.
- Read-only 76/76 routine matrix; effective EXECUTE anon68/auth68/service71/read_only68/dashboard69/postgres74; full matrix `docs/project-control/POSTGRES_EXTENSION_FUNCTION_EXECUTE_MATRIX_SESSION497_2026-12-15.md`.
- net/extensions schema USAGE and broad EXECUTE are conditional API risk; no HTTP proof. cron/vault boundary differs. No blanket revoke.
- Reused Sessions494–496 caller/cron/stats evidence; no repeated scan/R10 joins. Report `docs/project-control/session-reports/SESSION-2026-12-15-497-senior-b2g93-extension-function-execute-matrix.md`.
- F9.3-011 OPEN; F9.3-010 hard blocker; F9.3-007 OPEN; M5 NOT ACCEPTED; M6 CLOSED; B2-F G-11 deferred.
- No production SQL/ACL/API/migration/schedule/deployment/provider/credential/data/billing action; no PR lifecycle action.
- **Next:** owner supplies Data API settings/external-caller confirmation, modern key and two Actions Variables; rerun probe after configured.

---
## Sessions 493–496 — extension creator, callers, execution roles and schemas
- Session493: synthetic PG17 global function-default EXECUTE contract; report session-reports/SESSION-2026-12-15-493-senior-b2g93-global-function-creator-boundary.md.
- Session494: four Phase-15 extensions.digest callsites; per-file runtime attribution unproven; report session-reports/SESSION-2026-12-15-494-senior-b2g93-extension-consumer-source-inventory.md.
- Session495: normalized pg_stat_statements role evidence; aggregate, not per-file audit; report session-reports/SESSION-2026-12-15-495-senior-b2g93-extension-execution-role-crosscheck.md.
- Session496: 76 routines and five active postgres cron consumers using net.http_post; command bodies not read; report session-reports/SESSION-2026-12-15-496-senior-b2g93-extension-schema-and-execution-consumer-crosscheck.md.

---
# Senior Session 492 — PostgreSQL 17 F9.3-011 least-privilege/default-ACL contract (15 December 2026)

- Continued from Session491 on the existing PR #32 branch; reused the Session491 production catalogue/default-ACL manifest. No broad project or 9.3/9.4 re-audit.
- Reconfirmed Supabase project grpljrehqhauydoxvgwx ACTIVE_HEALTHY / PostgreSQL 17.11; application migration list empty. A read-only pg_default_acl expansion reconfirmed postgres-owned Jobs/public defaults and separately identified provider-owned defaults.
- Added `supabase/tests/b2g93-least-privilege-contract.sql` and invoked it from `scripts/security/b2g93-postgres-migration-contract.sh`. It uses a synthetic PG17 fixture, tests a MAINTAIN-only revoke on the exact 25 public relations while preserving the other seven table privileges and service_role MAINTAIN, exercises future table/sequence/function defaults, explicitly demonstrates inherited global PUBLIC EXECUTE and its cross-schema effect, tests a synthetic inverse and ends with ROLLBACK.
- Exact source/workflow candidate `767022839f8fbf2c2af9e26d233a837d9c571ec4`; Actions run `49562541296` completed 5/6 jobs PASS, overall FAILURE. PG17 contract, web-regression, mail lifecycle (32 mail / 4 push), M5 Python (294 tests) and B2G-7.3 isolated suite passed. Anonymous Jobs API probe failed closed before HTTP because current `NEXT_PUBLIC_SUPABASE_URL` and `sb_publishable_` GitHub Variables are absent; log says no request sent.
- Global default function EXECUTE revoke has a cross-schema impact on future functions created by postgres. It is not an approved production change; the next task is consumer/creation-path mapping and explicit-grant design on disposable PG17.
- F9.3-011 remains OPEN; this is synthetic test evidence only. F9.3-010 remains OPEN / HARD BLOCKER; no CLI schema-only baseline or migration history. F9.3-007 remains OPEN; no current-head HTTP request.
- No production SQL/DDL/GRANT/REVOKE/default-ACL/RLS/API setting, migration, deployment, provider, mail/push or data operation; no secrets, billing, merge, PR lifecycle or branch history change. PR #32 remains OPEN/DRAFT/UNMERGED; PR #33 unchanged.
- B2G-9.3 remains owner-accepted/sealed with qualifications for development progression under D-B2G-036; B2G-9.4 completed; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Report: `session-reports/SESSION-2026-12-15-492-senior-b2g93-least-privilege-pg17-contract.md`.
- **Next:** map postgres-owned global function-creation paths across schemas and their callers/triggers/policies/provider dependencies; test explicit-grant treatment on disposable PG17 before any production proposal.

---

## Session 491 — 15 December 2026 — live production catalogue and least-privilege recheck

- Continued from the Session474 handover but used the live repository through Sessions475–489; no replay of completed work.
- Verified PR #32 source/test head `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`, OPEN/DRAFT/UNMERGED. PR #33 untouched.
- Recorded Session490 fix `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`: register generator now accepts WBMSC `SOURCE_CAPTURED_REVIEW_PENDING` only with same-host HTTPS, NOT_ASSESSED pagination/profile, explicit no-Stage-1-card status and byte-level SHA-256 verification. Two code/test files only.
- Exact-head Actions 49541201476: M5 Python 294 tests PASS; web regression, clean PG17 migration-contract, mail lifecycle and 7.3 synthetic adapter PASS. Only failing job is anonymous Jobs API probe, which blocks before HTTP because modern public GitHub Variables are absent; log explicitly says no request sent. Isolated 7.3 Actions 49541201398 SUCCESS; standalone API run 49541201542 blocked before HTTP.
- Supabase production project ACTIVE_HEALTHY / PostgreSQL 17.11. Read-only catalogue: Jobs 19 tables / 8 views / 7 sequences; public 27 tables; all 46 base tables RLS-enabled, none FORCE RLS. Anon/auth effective SELECT on 3 Jobs base tables + all 8 views and 26/27 public tables.
- Reconfirmed 104 non-owner MAINTAIN tuples; exact sets and postgres/provider default-ACL breakdown recorded in `PRODUCTION_CATALOGUE_LEAST_PRIVILEGE_BASELINE_SESSION491_2026-12-15.md`.
- Confirmed seven anon/auth executable SECURITY DEFINER functions, all eight Jobs SECURITY DEFINER views, four application triggers and two mutable-search_path trigger functions. Security Advisor also reports leaked-password protection disabled and pg_net in public; kept separate.
- Application migration registry absent / migration list empty; internal Auth migration relation has 85 rows and is not the app ledger. No local CLI dump generated. F9.3-010 remains hard blocker; F9.3-011 and F9.3-007 remain open.
- No application row values, credentials, or secrets selected; no production write, maintenance operation, grant/revoke, migration, setting, deployment, provider or PR lifecycle action occurred.
- M5 remains NOT ACCEPTED; R7 PARTIAL/OPEN; R8 BLOCKED; O1–O7 pending CF-M5-13 owner decision; M6 closed/not eligible; B2-F G-11 deferred.

## Session 490 — 15 December 2026 — WBMSC review-pending register regression repair

- Fixed generator allowlist/validation for the already-recorded WBMSC captured-but-unapproved disposition and updated focused tests. Commit `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`.
- Exact-head M5 Python suite 294 tests PASS. This is not classifier population-accuracy or M5 acceptance.
- Integrated CI 5/6 PASS; API probe failed closed before HTTP due missing public Variables; no request sent.
- No external retrieval, production DB, secrets, deployment, provider, billing or PR lifecycle changes.

---

## Session 489 final verified checkpoint — 12 December 2026

- Exact tested implementation `d10399b925d945111ac7536a4794c29f3b57ba99`; Actions run `48996545912`, completed **5/6 jobs** (overall workflow FAILURE).
- M5 Python suite **292/292 PASS**; web, mail, disposable PostgreSQL 17 and B2G-7.3 synthetic jobs PASS.
- Anonymous API job failed closed before HTTP: modern public GitHub Variables absent; log says no request sent. No secret changed or revoked credential reused.
- Final docs/report/control-centre branch HEAD: `af0c6f9a8cf1ddaa6ea192ce6d716a5568fc3f48`. Report includes verification addendum and precise blockers. R7/CF-M5-12 PARTIAL / OPEN; M5 NOT ACCEPTED.

---

## Session 489 — 12 December 2026 — M5 R7 captured-title classifier calibration

- Work ID `M5-R7-CLASSIFIER-CALIBRATION-489`; starting HEAD `d57d46868d117a623a7ff9a2701df0a79545579f`.
- Added source-linked CSV with 71 provisional manually labelled exact title/subject cells across six already-captured hosts/four reconstructed P4 labels; added five-case offline suite and refined shared classifier.
- Initial exact CI run `48996409602` identified two pre-existing cancellation compatibility failures and one WBCSC scope-word test failure. Inspected raw job log; preserved generic cancellation behavior and clarified source limitation string. Corrected implementation commit `d10399b925d945111ac7536a4794c29f3b57ba99`.
- Fixed regression match 71/71; no real Admit card example, not representative accuracy or inter-rater result. CF-M5-12/R7/B7/G-06 remains PARTIAL / OPEN; CF-M5-07 remains reconstructed.
- API probe in the initial run failed closed before HTTP due missing modern public Variables; log says no request sent. No revoked key reused.
- No external retrieval, canonical/production DB, schema, secret, deployment, provider, billing or PR lifecycle changes. Session report records the scope and limits.

---

# Senior Session 488 — M5 R8 production persistence catalogue recheck (12 December 2026)

- Continued from Session487 on PR #32; starting HEAD 62631687c1fc43a321ca19a956969e1b8112035b; no branch or PR lifecycle change.
- Re-read the historical M5 persistence reconciliation, validation migration and Session31 report. Confirmed migration 20261129125309_m5_stage1_stage2_persistence.sql is explicitly validation-only; the 29-Nov owner decision authorized validation implementation only.
- Read-only production metadata: project grpljrehqhauydoxvgwx ACTIVE_HEALTHY PostgreSQL 17.11; migration-list interface returned empty list; full non-system table inventory and targeted catalogue query did not find m5_stage1_cards or m5_stage2_enrichments in any schema.
- Confirmed different production tables exist: public.notifications_posts, public.sources, public.feed_items and jobs.job_notices. Their models/columns are not the approved M5 Stage 1 / Stage 2 contract; do not repurpose them.
- Target metadata query inspected only relation names/columns/constraints, RLS/force-RLS flags, owners and anon/auth SELECT privilege; no table rows or payload values were read.
- Read-only validation-project DB query returned “Database is possibly not accessible at the moment”; it was not retried. Session31 remains historical validation evidence only.
- R8/WP-M5.6 remains BLOCKED / NOT ACCEPTED pending production-specific owner approval, authoritative migration baseline, backup/restore/rollback, trusted server writer and real DB read-back tests.
- No production/validation SQL DDL/DML, grant/revoke, RLS/policy, migration apply, project setting, credential, deployment, service, user data, billing or PR lifecycle change.
- M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Next: keep production unchanged; await separate owner-approved production persistence contract and required recovery/validation prerequisites.

---

# Senior Session 487 — M5 R10 O1–O7 proposed-criteria evidence map (12 December 2026)

- Continued from live PR #32 HEAD c5c94a6ecc4225013d0b197e8b76167a37015f85; no branch or PR lifecycle change.
- Reused the Session485/486 53/53 row-level traceability joins; did not repeat the A–P/R/B/B2G/G mapping.
- Added a per-criterion evidence map for O1–O7 using M5_BASELINE, CF-M5-13, reader source, exact fixture/test blobs, host-disposition records and Actions 48984222318.
- O1/O2/O5 remain PARTIAL; O3 has bounded implementation/test-contract evidence but not representative real classifier accuracy; O4 has bounded source metadata state evidence; O6 has no archive reader implementation; O7 remains open because the latest integrated candidate is 5/6.
- Confirmed API job 150663879962 / Actions 48984222318 stopped before HTTP: the log requires NEXT_PUBLIC_SUPABASE_URL and a current sb_publishable_ GitHub Actions Variable and explicitly says no request was sent.
- Inherited validation only: Actions 48984222318 exact source 8722e9f050851005c2b1db7ea7c75d58338e0393, M5 Python 287/287, overall 5/6; no tests were run in Session487.
- O1–O7 remain [ENG] proposals pending explicit owner confirm/amend/decline under CF-M5-13. D-B2G-037 sole-owner review policy preserved; no second reviewer requested.
- No application/tests/fixtures/workflow/canonical data changed; no production DB/config/secret/deployment/provider/billing operation; no PR merge/close/rebase/retarget/force-push; no M5/M6 acceptance.
- M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Next: obtain the owner's explicit CF-M5-13 decision on O1–O7; separately provision fresh safe public Supabase Variables before retrying the R9 API gate.

---

# Senior Session 486 — M5 R10 row-level cross-package evidence joins (12 December 2026)

- Continued from Session485 without repeating A–P or restarting source/semantic/syllabus work.
- Created M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md and advanced the R10 working matrix to revision 0.4.
- R0 control-record hygiene: repaired two pre-existing WORK_REGISTER.csv quote/comma boundary defects; all populated records now structurally parse to 11 columns.
- First-pass traceability joins: R0–R9 10/10; B0–B8 9/9; B2G-5…9 5/5 parent rows with substages; G-01…G-13 13/13. Combined with Session485 A–P 16/16, these are traceability only, not acceptance.
- Preserved all denominators and residuals: 495 B1 observations/13 gaps; distinct 214 historic, 268 authority, 145 P4 and 62 assignment populations; 83 non-parseable P4 hosts; family/identity disputes; 21 syllabus leads; incomplete real classifier ground truth; B8 production persistence block.
- B2G-5 offline-only qualified seal; B2G-6 strategy only; B2G-7.4–7.7 incomplete; B2G-8.3 OPEN/NOT SEALED; 8.4–8.6 qualified owner seals; 9.3 development-progression seal; 9.4 exact-SHA 6/6; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications.
- G-01…08 retain their stated partial/fail/open dispositions; G-09 validation scope only; G-10 historical exact candidate only; G-11 DEFERRED/OPEN/NOT SEALED; G-12 PARTIAL; G-13 NOT ACCEPTED. O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13.
- Reused exact validation only: 9.4 SHA 0e2e94e… / Actions 48974218163 6/6; changed code SHA 8722e9f… / Actions 48984222318 5/6 with API step blocked before HTTP by missing Variables; PR #29 head dce3809… / Actions 48986698214 pass. No new test run because this session changed control docs only.
- M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 deferred. Sole-owner policy D-B2G-037 preserved; no independent review claimed.
- Report: session-reports/SESSION-2026-12-12-486-senior-M5-R10-R-B2G-G-row-level-evidence-joins.md.

---

# Senior Session 485 — M5 R10 A–P first-pass evidence joins (12 December 2026)

- R10 matrix advanced to revision 0.3; companion `M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md` provides first-pass artifact/blob-SHA/validation/residual joins for A–P (16/16 traceability joins). This is not criteria acceptance.
- R0–R9, B0–B8, B2G-5…9 and G-01…G-13 row-level joins remain open. O1–O7 remain [ENG] proposals pending owner confirmation under CF-M5-13.
- P4 denominator unchanged: 145 checked, 62 LIST-PARSEABLE and 83 non-parseable. Current 62-row assignment CSV has 58 PROFILE_OPEN, four profile-verified but assignment-open, and 50 NOT_ASSESSED.
- PR #29 live head `dce3809140a7c990ffa41402282fbc29d9b529a1` passed Actions `48986698214` on the exact head. B2G-8.3 remains OPEN/NOT SEALED: unsigned network-only, non-atomic snapshot, no production key/device/deployment.
- PR #32 bootstrap docs head for Session 485 `afc22b9178674cff190d099964c5794a5bee8a0e`; grouped evidence/control update commit `b011e1e25023c298186f6f8f916e7f09e9499c27`; latest tested code candidate `8722e9f050851005c2b1db7ea7c75d58338e0393`; Actions `48984222318` 5/6 pass, M5 Python 287/287; API probe failed closed before HTTP due missing Variables.
- 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED.
- Report: `session-reports/SESSION-2026-12-12-485-senior-M5-R10-A-P-evidence-joins-and-B2G8-3-current-head-reconcile.md`.

---

# Senior Session 483 — M5 R10 crosswalk and Supabase configuration recovery (12 December 2026)

- Expanded R10 working matrix to v0.2. It maps R0–R11, B0–B8, B2G-5…9, all thirteen legacy G-gate definitions/statuses, key CF-M5 residuals and exact-candidate validation. A–P definitions are now transcribed from `docs/m5/M5_BASELINE.md`; row-level evidence joins remain incomplete, and O1–O7 remain [ENG] proposals pending owner confirmation (CF-M5-13). Not complete and not M5 acceptance.
- At PR #32 source head `8722e9f050851005c2b1db7ea7c75d58338e0393`, integrated Actions 48984222318 completed 5/6 jobs PASS. Web/build, mail lifecycle, Python readers, B2G-7.3 and synthetic PostgreSQL 17 passed. Anonymous Jobs API job failed closed before HTTP because GitHub Variables were absent; log explicitly says no request was sent. Actions 48984222267 isolated B2G-7.3 SUCCESS.
- Removed stale committed Supabase URL/key fallback from `lib/supabase.ts`; require modern `sb_publishable_` key and HTTPS project URL, and changed login status to actual client configuration. Local study profiles remain local.
- Owner reports previous Supabase keys deleted/revoked. PR #34's `.env.example` placeholders fetched back with no secret-key format; historical git object not rewritten; old credential must stay revoked.
- Owner must add modern URL/publishable key to GitHub Actions Variables and Cloudflare Pages environment, and server-only keys to Supabase Edge Function Secrets. No credential values accessed or exposed.
- No production DB/schema/ACL/RPC operation, provider request, mail/push send, secret write, deployment, paid service, merge, history rewrite, M5 acceptance or M6 kickoff.
- Next: secure configuration owner task, then API probe/integrated validation; continue A–P and G gate definition recovery and evidence joins for R10.

---

# Senior Session 482 — B2G-9.5 owner acceptance and B2G-9.6 product disposition (12 December 2026)

- Owner reviewed 9.5 packet, Session 480 and prior repository review links and approved the work. D-B2G-038 records OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS. Sole-owner review is not independent.
- B2G-9.6 product-track technical disposition is complete with qualifications; see `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`.
- Read-only source / deployed function inspection confirms Brevo, 275/day cap and yellow/gold Apexia template. Production mail v4 remains active; candidate atomic reservation is not deployed. Real delivery and Outlook rendering not tested.
- Owner reports Supabase keys deleted/revoked. Public `.env.example` had a secret-shaped value; draft PR #34 replaces values with placeholders. History not rewritten. Fresh credentials are needed before runtime verification.
- Corrected stale 250/day comment to 275/day on PR #32 source branch. The existing integrated workflow triggered on the new exact head.
- No production DB/schema/ACL/RPC/secret write, provider call, mail/push send, Edge Function deployment, paid service, merge, history rewrite or M6 action.
- M5 NOT ACCEPTED; R10 matrix IN PROGRESS; B2G-8.3 OPEN; B2-F G-11 DEFERRED; M6 CLOSED / NOT ELIGIBLE.
- Next: bounded R10 matrix from existing registers, accepted decisions and reports; preserve every unresolved state.

---

# Senior Session 481 — D-B2G-037 sole-owner review policy and relay checkpoint (12 December 2026)

- **Owner instruction recorded:** the project owner is the sole final reviewer/acceptance authority; no second reviewer, outside senior or GitHub reviewer is to be requested or made a prerequisite. D-B2G-037 supersedes prior B2G-9.5 second-person review wording and establishes the forward-looking policy. Owner review must never be labelled independent peer review.
- **9.3/9.4 continuity:** B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036. B2G-9.4 COMPLETED at tested source SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS all six jobs; Session 480 report. No 9.3 or 9.4 re-investigation.
- **9.5:** renamed to OWNER-ONLY TECHNICAL REVIEW AND FINDING DISPOSITION. Status READY FOR OWNER REVIEW / NOT STARTED / NOT PASSED. Owner has not yet performed the review. Packet: `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`. Valid outcomes: ACCEPT, ACCEPT WITH EXPLICIT QUALIFICATIONS, RETURN FOR SPECIFIC CORRECTION, DEFER. Do not request a second reviewer.
- D-B2G-037 changes reviewer count only. It does not waive tests, manual/device/a11y/privacy/data-rights obligations, deployed mail v4/push v3 verification, Jobs API/least privilege, F9.3-010 production schema baseline, or M5 R10 evidence requirements.
- M5 NOT ACCEPTED; B2G-8.3 separately OPEN; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE.
- Current active workflow remains `.github/workflows/b2g93-mail-lifecycle.yml` (display name B2G-9.4 integrated M5 regression). Exact source SHA is distinct from documentation-only current branch HEAD.
- **Next:** owner reviews the packet and supplies one explicit 9.5 outcome; then proceed to 9.6 and R10. No second reviewer or repetitive investigations.

---



## Session 483 addendum — A–P baseline definition recovery

The full A–P headings and criteria have been found in `docs/m5/M5_BASELINE.md` and transcribed into R10 matrix v0.2. The 16 categories now have a current evidence/disposition/action row. The source labels O1–O7 as [ENG] proposals pending owner confirmation; no explicit owner confirmation has yet been located. Exact row-level evidence joins and O1–O7 status remain open. This does not accept M5.


# Senior Session 493 — global function-default creator boundary (15 December 2026)

- Continued from Session492 checkpoint. Test candidate `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; only disposable PG17 contract and fixture changed.
- Read-only PG17.11 catalogue: 49 postgres-owned extension-member functions in extensions (pgcrypto36, uuid-ossp10, pg_stat_statements3), 48 anon/auth executable; roles have USAGE. PostgREST exposure remains unverified.
- Bounded routine/dependency checks found no direct refs in inspected nine public/Jobs routines or public/jobs/storage column defaults. Not repo-wide or external-client evidence.
- Synthetic PG17 test proves existing extension ACLs not retroactively changed, future postgres-created extension function loses inherited PUBLIC EXECUTE, and supabase_admin-created function retains separate creator defaults. RLS helper, trigger/Auth creator, Jobs and storage cases remain passing.
- Actions49574474560: PG17, web, M5 Python294, B2G-7.3 and mail/push pass; 5/6 overall due API job blocked before HTTP (missing public URL/current publishable-key Variables, no request sent).
- Intermediate test attempt failed because “existing” extension setup followed global revoke; corrected ordering passed. One final ROLLBACK. No production mutation.
- F9.3-011/F9.3-007 OPEN; F9.3-010 hard baseline blocker. M5 NOT ACCEPTED; M6 CLOSED; B2-F G-11 deferred. Next: verify PostgREST exposed schemas and bounded extension/Jobs source and external consumers; no production SQL before CLI baseline and separate owner approval.



# Senior Session 494 — extension SQL caller source inventory (15 December 2026)

- Continued Session493 from docs-only head `5df2871ac305e22ae53ed02e38770a1dedaf209e`; source/test candidate remains `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`. No app source/test changes.
- Recursive tree showed 35 SQL files in supabase/ and syllabus-engine-phase15/. Excluding the 3 MB generated syllabus seed payload, the SQL source scan identified four direct `extensions.digest(...,'sha256')` callsites in Phase15 publish/editorial and verification scripts; paths/blob SHAs recorded in Session494 report/map.
- Read-only live PG17.11 query confirms digest(text,text)/digest(bytea,text) are postgres-owned pgcrypto members; anon/auth/service_role currently EXECUTE. Existing ACLs remain unaffected by a default privilege change.
- Four unqualified gen_random_uuid() calls resolve under effective current search_path {pg_catalog,public,extensions} to pg_catalog.gen_random_uuid(), owned by supabase_admin; distinct from extensions.gen_random_uuid() pgcrypto member.
- Repo PR tree has no supabase/config.toml, postgrest.conf or exposed-schema allowlist. Supabase connector only exposes project health/engine/catalogue, not managed Dashboard API exposed schema; effective PostgREST list UNKNOWN.
- Phase15 SQL script invocation/role history and external consumers are still not proven. No production changes; F9.3-011 remains open. F9.3-010 hard blocker; F9.3-007 open. M5 NOT ACCEPTED; M6 CLOSED.
- Next: establish script execution provenance and obtain authorized managed API exposed-schema export; map external consumers and complete per-function EXECUTE dispositions.



# Senior Session 495 — Phase-15 extension execution-role cross-check (15 December 2026)

- Continued from Session494 with read-only pg_stat_statements analysis; no source/test or production changes.
- Normalized extensions.digest INSERT/CTE statement families are recorded under postgres (calls5 and calls1; stats_since 2026-11-15 19:12:33+00 and 13:59:37+00); verification SELECT families are recorded under supabase_read_only_user (observed entries calls13,6,5,1 across 15–16 Nov 2026).
- This supports role-level provenance for the Phase‑15 publisher/verification script families and aligns with their committed output artifacts. Query aggregation/normalization prevents complete per-file/call attribution; pg_stat_statements is not a full audit log.
- Both existing extensions.digest overloads currently EXECUTE for anon/authenticated/service_role/supabase_read_only_user/dashboard_user/postgres.
- Managed PostgREST exposed-schema config, external clients, future extension update role/ACL and exact source-file invocation history remain open. No production change.
- F9.3-011/F9.3-010/F9.3-007 open; M5 NOT ACCEPTED; M6 CLOSED. Next: secure API configuration evidence and exact source execution audit or operator attestation; finalize function-level grant matrix.


# Senior Session 496 — PostgreSQL extension schema and execution-consumer cross-check (15 December 2026)

- Continued Session495 on PR #32 after re-fetching the canonical repository manual and live branch. Start HEAD 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a; PR remains OPEN / DRAFT / UNMERGED on the existing branch and base.
- Read-only PostgreSQL 17.11 catalogue found 76 extension-member routines across pg_cron (7), pg_net (12), pg_stat_statements (3), pgcrypto (36), plpgsql (3), supabase_vault (5) and uuid-ossp (10). The 49 postgres-owned members in extensions remain distinct from 27 provider-owned extension members.
- Schema privileges: anon/authenticated have USAGE on net and extensions; pg_net's 12 routines report EXECUTE for the checked client roles. cron and vault deny anon/authenticated schema USAGE. This is conditional API exposure risk only if net/extensions are in managed Exposed Schemas and function settings allow access; that setting remains UNKNOWN.
- Metadata-only review found five active pg_cron jobs (feed, mail-instant, mail-digest, push-news, push-reengage), all scheduled as postgres and all stored commands reference net.http_post. Command bodies and possible credentials were not read.
- pg_stat_statements(true) shows normalized net.http_post counts 5,125 + 1 and cron.schedule count 6 under postgres; Phase-15 digest publishing is under postgres and verification reads under supabase_read_only_user. These aggregated families are not per-file execution audit evidence.
- No pgrst role/database setting override was found. Supabase log sources did not include PostgREST; the bounded postgres-log search returned no schema-cache config lines. Managed Data API enabled state, Exposed Schemas, per-function toggles and external clients remain unknown.
- Exact starting-head Actions 49580588858 passed 5/6 jobs. The only failed job and standalone probe 49580589076 stopped before HTTP because NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY Variables were empty. No request was sent. Session496 is docs-only; no new test run is claimed on its docs head.
- No production SQL/DDL/DML/GRANT/REVOKE/default ACL/RLS/API setting, scheduled-job, provider, secret, deployment, billing, PR lifecycle, merge, M5 acceptance or M6 action.
- F9.3-011 remains OPEN; F9.3-010 remains OPEN / HARD BLOCKER; F9.3-007 remains OPEN. B2G-9.3 stays owner-accepted with qualifications for development progression only; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Report: session-reports/SESSION-2026-12-15-496-senior-b2g93-extension-schema-and-execution-consumer-crosscheck.md; caller-map addendum: POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md.
- Next: obtain owner-authorized managed Data API settings (enabled state, Exposed Schemas, per-function toggles) and external-consumer confirmation; configure the current publishable key and URL as GitHub Actions Variables before rerunning the existing API probe. No production privilege or API setting change without exact separate approval and authoritative baseline.


## Senior Session 509 — B2G-8.3 deterministic public-resource inventory (16 December 2026)

- Work ID `B2G83-RESOURCE-INVENTORY-509`; starting parent `0dcd939d3db6d1c286cfcd75b111690963c330db`; tested candidate `dd435620281bdb52e48d4a4f7740a3ddf4b81c1a`; PR #37 OPEN/DRAFT/UNMERGED based on PR #32 branch.
- Added deterministic offline inventory generator `scripts/b2g83/resource-inventory.mjs`, eight tests, `inventory:b2g83` package command and integrated workflow summary. Exact run 49658748160 SUCCESS 6/6; B2G-8.3 tests 14/14 PASS.
- Workflow checkout SHA `0776457af7a36176b7ed9b2c7673d25265c561cc`: 795 files; 44,058,197 raw bytes; 6,724,728 synthetic gzip estimate; class counts 4/726/39/1/16/9; dispositions 794 NOT_ADMITTED, 1 EXCLUDED, zero admitted; inventory digest `06d3e9498bb4f5bdc14c42a938be5c0013e28c0e80e2c95212fd632e638d18b3`.
- Inventory is unsigned/review-only; SHA-256 is not publisher authenticity; gzip is not real HTTP/device measurement. Worker remains network-only; no signing keys, secrets, database, production cache, deployment, paid resource or PR lifecycle action.
- B2G-8.3 overall remains IN PROGRESS / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. Report `docs/project-control/session-reports/SESSION-2026-12-16-509-senior-M5-B2G8-3-deterministic-resource-inventory.md`; technical note `docs/b2g/B2G-8.3_RESOURCE_INVENTORY_GENERATOR_SESSION509_2026-12-16.md`.


## Senior Session 510 — B2G-8.3 nested Life worker retirement (16 December 2026)

- Work ID `B2G83-LIFE-SW-RETIRE-510`; finding `B2G83-F-LIFE-SW-001`. Continued PR #37 after Session509; starting source head `afcba3806eeef57cd7577261ed4d52867077d3a4`; parent/base remains PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Source review found `public/jobs/assets/life.js` registering a second worker at `/jobs/life/sw.js`, with its own precache, fetch interception and cache writes. The worker included profile/calendar/exam pages and catalogue. This contradicted B2G-8.1's single-worker rule and showed Session347's root-worker-only network-only statement did not describe the complete application.
- Corrected PR #37: generator emits a one-time legacy worker retirement shim; maintained and generated Life clients match and register the root worker, requesting update of any legacy scoped registration; nested path deletes only `apexia-life-*` caches after activation and unregisters only after awaited deletion; added cleanup-failure and shared-worker tests; resource inventory marks the nested worker CONTROL_OR_NAVIGATION / NOT_ADMITTED; replaced the obsolete offline-playwright contract with a network-required probe.
- Exact source/test candidate `6e973aa5cae453e6f4b3a1bda2cd46c1c7a02d2f`; PR #37 OPEN/DRAFT/UNMERGED. Integrated Actions [49662184232](https://github.com/eduapexia-hub/apexia/actions/runs/49662184232) SUCCESS 6/6. Exact run: M5 Python 294/294; M3 Life Engine 189/189; B2G-8.3 17/17; TypeScript/build/client and full web regressions, B2G-7.3, clean PG17, read-only Jobs API, B2G-8.4/8.5/8.6 and mail-lifecycle jobs all SUCCESS.
- Workflow inventory identity `778c5ba61f550df1cafea1adb964a7d4821f2b30`; digest `70512ec85b36f4140dea31432bdb4a2ed024092c38488cb3e1acbfbdc5a23e56`; 795 public entries; 44,057,110 decoded bytes; 6,724,520 synthetic gzip estimate; class counts CONTROL_OR_NAVIGATION 5, GENERATED_JOBS_PAGE_REVIEW 726, OTHER_PUBLIC_FILE_REVIEW 38, OVERSIZED_BLUEPRINT 1, PUBLIC_DATASET_REVIEW 16, STATIC_ASSET_CANDIDATE_REVIEW 9; 794 NOT_ADMITTED, 1 EXCLUDED, zero admitted.
- Source/code and CI are verified; browser/Android legacy migration, actual HTTP transfer/device budgets, trusted release root/key custody, semantic allowlist/freshness/schema, staged snapshot recovery/quota/rollback, and production deployment remain OPEN / NOT RUN. Synthetic gzip is not actual transfer/device evidence. B2G-8.3 remains IN PROGRESS / NOT SEALED.
- D-B2G-033 is the existing authority for development. No production cache activation/deployment, DB/schema/Auth/RLS, secrets/key custody, billing, data mutation, merge, PR close/retarget or other lifecycle action. M5 NOT ACCEPTED; B2-F G-11 DEFERRED; M6 CLOSED / NOT ELIGIBLE.
- Next: continue bounded resource-specific provenance/freshness/schema and trust-root design using the updated inventory; keep every resource NOT_ADMITTED until B2G-8.2 evidence is complete. Report: `session-reports/SESSION-2026-12-16-510-senior-M5-B2G8-3-life-worker-retirement.md`.


## Senior Session 511 — B2G-8.3 resource provenance/freshness/schema policy (16 December 2026)

- Work ID B2G83-RESOURCE-POLICY-MAP-511; PR #37 starting head 6135886fe2bdfcfdfcb6934c2ee89b146858955f, branch senior/m5-b2g83-release-inventory-2026-12-16, base PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db.
- Added deterministic review-only policy module scripts/b2g83/resource-policy.mjs, ten focused tests, npm policy:b2g83 command and integrated CI summary. Existing test:b2g83-sw wildcard includes the new tests.
- Exact-path mapping: notices/vacancies/RSS network-only; composite search indexes review-only with strictest constituent freshness; nine corpus JSON/CSV exports review-only with no assigned freshness pending schema/producer/generation/parity; Life catalogue review-only; versioned brand/code assets mapped to B2G-8.1 limits but current unversioned URLs remain not admitted; whole generated HTML route responses network-only; controls control-only; blueprint excluded; unknown paths fail closed.
- Local focused tests 10/10 PASS. Exact integrated CI for candidate f9ebda4d84abb92f92a24d044a008c877d3b2119 is pending at initial publication; no CI success claim yet.
- No service-worker/runtime/public data/database/Auth/RLS/secret/signing-key/Cache Storage/deployment change. All resources remain non-admitted; trust root, producer/schema/freshness validation, HTTP/device budgets, atomic recovery/rollback/quota and browser/Android validation remain open.
- Report: docs/project-control/session-reports/SESSION-2026-12-16-511-senior-M5-B2G8-3-resource-policy-review.md. Technical note: docs/b2g/B2G-8.3_RESOURCE_POLICY_REVIEW_SESSION511_2026-12-16.md.


## Senior Session 512 — B2G-8.3 producer lineage and CSV parity (16 December 2026)

- Work ID B2G83-PRODUCER-LINEAGE-512; PR #37 CI-tested head 11c97abd7abaeb383e575fbcc74f1a39e7f819fb; base PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db.
- Added read-only package command check:jobs-static-csv and integrated workflow step. Run #377 passed 5/5 byte-identical projections: authorities, exams, posts, notices and registers CSV. No write or data regeneration used.
- Mapped source snapshots and producers: JSON → five CSV projections; relations+authorities → vacancies/RSS; authorities/exams/posts/registers/relations+M2 aliases → current search outputs; Jobs exams/authorities + M3 rules/coverage/windows/patterns + F1 syllabus → Life catalogue.
- Recorded exact source blob SHAs, current row shapes, producer paths, 658 legacy versus 662 active search output discrepancy, and absence of shared generation ID in docs/b2g/B2G-8.3_RESOURCE_PRODUCER_LINEAGE_SESSION512_2026-12-16.md.
- Governance blocker: historical F1/RL1 says 27 UNTRACED posts internal-only; later R9 restored 348 by AGENT DECISION and its cited AD-FX17-2 record is absent. Current relations metadata confirms all 348 are public. No data change made; owner disposition required before offline review of those records or composites.
- Run #377 6/6 jobs; M5 Python 294/294; B2G-8.3 worker+policy 27/27; CSV parity 5/5. Inventory 795, zero admitted. No trust-root, HTTP/device, Android/deployment proof.
- Next: deterministic unsigned/read-only lineage manifest; keep zero admission. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; M6 CLOSED.


## Senior Session 513 — B2G-8.3 unsigned source/output lineage manifest (16 December 2026)

- Work ID B2G83-LINEAGE-MANIFEST-513; PR #37 tested code head 0b494c0dd2d1d344a3425456d86a2528a1aa8bdf; base PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db.
- Added scripts/b2g83/lineage-manifest.mjs, four negative/contract tests, npm lineage:b2g83 command and integrated CI step. Manifest binds 30 current artifacts, 6 source snapshots and 4 producer workstreams, recording Git blob SHA-1, SHA-256, byte length and JSON shape.
- Legacy public/data/jobs/search-index.json is retained as 1 unmapped artifact (no active client/producer found in inspected chain). Manifest includes 1 owner disposition observation for RL1/R9 27-post disagreement and keeps DB snapshot/source-system revision null.
- Manifest digest abd7be3f98455510bc8019c9622093cbe37277a1f8bffecc32714469af2ffe10; unsigned, not a trust root, not consumed by worker, zero cache admission.
- Actions run #381 SUCCESS 6/6; B2G-8.3 worker+policy+lineage tests 31/31; M5 Python 294/294; CSV parity 5/5. Run: https://github.com/eduapexia-hub/apexia/actions/runs/49769810787.
- No source data, database, runtime, cache, secret, signing key, deployment or PR lifecycle change. Trust root, HTTP/device budget, atomic recovery/rollback/quota/concurrency and deployed browser/Android lifecycle remain open.
- Next: owner disposition of 27 UNTRACED posts; legacy index lifecycle classification; controlled non-production HTTP/device/lifecycle test plan while keeping zero admission. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; M6 CLOSED.

## Senior Session 514 — B2G-8.3 metadata-only lineage hardening (16 December 2026)

- Work ID B2G83-LINEAGE-METADATA-514; PR #37 branch head `395bbf4d6965fa4539b1cedbc2e781dec5cf9400`; exact PR merge/test tree `2e05530f7d1e2c2800a75c9a900f7052fd9b0724`.
- Replaced Session513 content-reading JSON-shape/content-hash manifest with exact-release Git tree/blob metadata only. The generator does not open source, output, generator or consumer contents; it validates full commit SHA, exact paths, regular blobs and sizes.
- Actions run #386 SUCCESS 6/6; B2G-8.3 32/32; M5 Python 294/294; Life Engine 189/189; CSV parity 5/5. Inventory 795, 794 NOT_ADMITTED, 1 EXCLUDED, 0 admitted.
- Uploaded full artifact ID 16986485535; 43 Git objects, 6 snapshots, 4 workstreams, 1 unmapped legacy search-index, 1 owner gate. Digest fc340f99947e6dce3a6c6ed594e64c9b9fb2268d5aa5c5478ae55ce5719b002e independently recomputed.
- First #385 attempt failed one unsafe-path test fixture ordering assertion; corrected fixture and exact-head #386 passed. Session513 manifest digest is superseded.
- No dataset contents, canonical data, DB, schema, secrets, deployment or PR lifecycle changed. No resource admitted. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; M6 CLOSED.

## Senior Session 515 — B2G-8.3 sitemap and route-tree lineage (16 December 2026)

- Work ID B2G83-SITEMAP-LINEAGE-515; PR #37 tested head `64058843299662b190f83616a4d1695cbccf287e`; merge/test tree `62d3c2aa1389b76106093faea13eb1740af59a2c`.
- Expanded metadata-only lineage schema to v3: vacancy/RSS/sitemap producer now records allowlist, robots.txt, `public/jobs` tree SHA, root sitemap output and retired Jobs-only sitemap absence.
- Actions #391 SUCCESS 6/6; B2G-8.3 34/34; service worker 28/28; resource policy 10/10; deletion 16/16; P4 sitemap 31/31; M5 Python 294/294; Life Engine 189/189; CSV parity 5/5. Sitemap 688 Jobs URLs, zero missing and zero failed responses.
- Full artifact ID 16986257156; 46 file blobs, 1 directory tree, 1 absent-path assertion; 6 source snapshots, 4 workstreams, 1 unmapped legacy index, 1 owner gate. Digest 0fae784a4dda0a67c2a7ec1472dbb385e324378e8e7eab82d38ca2822ebd43f0 independently recomputed.
- No blob/tree contents read or parsed. Inventory 795; 794 NOT_ADMITTED, 1 EXCLUDED, 0 admitted. No trust root or cache authorization.
- Session515 supersedes Session513/514 manifest scope/digests. No canonical data, DB, schema, secrets, deployment or PR lifecycle changed. M5 NOT ACCEPTED; M6 CLOSED.
