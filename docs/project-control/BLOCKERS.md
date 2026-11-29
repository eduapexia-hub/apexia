## Session 52 — 2026-11-29 R-018 endpoint isolation and candidate CI

- **RESOLVED — source-level endpoint risk:** `app/push/client.ts` no longer hardcodes the production function URL. Exact environment/project allowlist in `app/push/endpoint.ts` rejects production URL in validation and fails closed when configuration is missing/malformed. `PushSetup` and unsubscribe helper make no request when endpoint resolution fails.
- **AUTOMATED PASS:** run #82 (14/14 Deno tests + Edge Function type-check) and run #89 (227 M5, 30 M4, 189 M3, 31 M2B break-its, 6 roles; full Next.js build, anonymous PostgREST, source lock, bundle/routes/question-bank) on exact candidate SHA `5f97146164e83d65f48739f618c4305a6236cab4`. Cloudflare Pages check `141425112367` completed **SUCCESS** on exact SHA `5f97146164e83d65f48739f618c4305a6236cab4`: [commit preview](https://4678c81b.apexiawb.pages.dev) and [branch preview](https://senior-b2f-r018-hardening-20.apexiawb.pages.dev). This is preview only, not production. A separate manual browser-interaction smoke test was not completed because the preview could not be opened through the available read-only fetch.
- **OPEN hosted integration:** no Edge Function deployed to validation; trusted `cf-connecting-ip` ingress provenance and hostile-header probe remain open. The hosted probe and validation-only deployment require separate explicit owner approval. Keep `R018_PUSH_ENABLED=false`.
- **OPEN G-11:** trusted-computer encrypted production backup/off-site copy and isolated PG17 restore/rollback, external/legacy consumer inventory, lifecycle/monitoring and consented end-user delivery remain outstanding.
- **OPEN G-13:** authoritative O1–O7 checklist and explicit owner decisions remain unavailable in accessible repository/Library records.
- Validation-only database state independently rechecked: exact Stage1/Stage2 fixture counts 0/0, both immutable triggers enabled, rate-limit table/RPC secured, no Edge Functions deployed. Production not queried or modified.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.**

## Session 51 — 2026-11-29 approved fixture cleanup

- **RESOLVED:** The exact three synthetic Stage 1 / Stage 2 fixture pairs from Session 49 were removed from validation project `pvrkpqtajiitmogvorwz` under explicit owner approval. Independent verification: 0 matching rows in both tables; both named immutability triggers enabled. No other rows targeted.
- **OPEN release blocker:** `app/push/client.ts` hardcodes the production Supabase function URL. Must replace with explicit fail-closed environment-specific endpoint selection and add assertions that validation preview cannot target production. Keep `R018_PUSH_ENABLED=false` until all hosted integration gates pass.
- **OPEN hosted security blocker:** Supabase-hosted `cf-connecting-ip` overwrite/provenance remains unproven. Validation-only hostile-header probe requires separate explicit owner approval; do not fall back to caller-controlled forwarding headers.
- G-11 backup/restore, external consumer inventory, lifecycle/monitoring and consented real delivery remain open. G-13 authoritative O1–O7 checklist/owner decisions remain open. B2F NOT SEALED; B2G BLOCKED; production untouched.

## Session 50 — 2026-11-29 live candidate and validation recheck

- Exact PR #13 branch HEAD `55d869e2a9186b2cd04783421c39bc5fa543d21d`; run #77 PASS (227 M5 tests, M4/M3/M2B, anonymous PostgREST, candidate build); run #68 push-security PASS; Cloudflare check `141418748344` PASS on exact head (preview only).
- Validation-only project read-only check confirms three exact synthetic Stage1/Stage2 fixture pairs remain (3 rows in each table); both immutability triggers enabled. Cleanup not executed; explicit approval for the exact keys remains required.
- No Edge Function deployed; `R018_PUSH_ENABLED=false`. Official Supabase docs retrieved do not conclusively establish that caller-supplied `cf-connecting-ip` is overwritten before hosted Deno runtime. Validation spoofed-header probe requires separate approval.
- G-11 remains PARTIAL / OPEN: trusted-computer encrypted backup and isolated PG17 restore, external consumer inventory, lifecycle/monitoring and consented real delivery evidence remain outstanding. G-13 remains NOT ACCEPTED: exact O1–O7 checklist absent from accessible records.
- Production remains untouched; PR #12/#13 remain draft/open/unmerged. B2F NOT SEALED; B2G BLOCKED.

## Session 49 — 2026-11-29 frozen-source-safe R-018 and full candidate regression

- Candidate build failure was traced to the frozen-source guard rejecting modifications to `components/PushSetup.tsx` and `lib/push.ts`. Fixed correctly by restoring those files byte-for-byte and moving R-018 code into `app/push/`; no lock/script weakening. Feature flag hard-off until matching Edge Function deployment and integration.
- Run #70 / `46284724965` PASS: 227 M5 tests; M4/M3/M2B regressions; anonymous PostgREST; full Next.js build; 595-file source lock; R-018 count, gallery, bundle, route and question-bank checks. Push security run #61 / `46284876219` PASS 9/9 Deno + type-check. Run #71 / `46284876274` completed PASS (M5 227/227, M4, anonymous PostgREST, full candidate build); documentation-only runs #72/#73 are rechecking records. Cloudflare preview on `aed99ef...` succeeded (branch preview only; production untouched).
- Validation integration run #69 passed but created three exact Stage 1/2 fixture pairs; each currently has one row in each table and both triggers remain enabled. Owner approval requested for exact cleanup. Resource/Auth fixture cleanup verified. No Stage1/2 deletion executed.
- Trusted-IP ingress provenance, hosted function integration, G-11 backup/restore/consumer/lifecycle/delivery, G-13 O1–O7 decisions remain open. B2F NOT SEALED; B2G BLOCKED; production untouched.

## Session 48 — 2026-11-29 R-018 unsubscribe UI and candidate CI

- Added a student-facing phone-alert opt-out control to the Notifications page, wired to the existing server-first unsubscribe helper. This is not production-ready until the matching Edge Function version is deployed and integration-tested.
- PR #13 head `dbf72908ccd99499e913bcd9ef2f0018d39ab7b2`; Actions run #53 passed 9/9 Deno tests and Edge Function type-check. Cloudflare Pages branch preview build was still in progress at report time.
- R-018 validation migration/ACL/concurrency checks pass in validation only. Trusted-IP ingress provenance and hosted function/RPC integration remain open; no Edge Function deployment or invocation occurred.
- Full M5/M4 candidate regression, G-11 backup/restore, external consumer inventory, monitoring/lifecycle, real student delivery, and G-13 O1–O7 owner decisions remain open. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Production untouched.

## Session 45 — 2026-11-29 B2F R-018 source hardening update

- R-018 source-only hardening is prepared on PR #13, branch `senior/b2f-r018-hardening-2026-11-29`, head `abe9966884db139464b44a6650631492380d5df8`, stacked on PR #12. Deno 8/8 and Edge Function type-check passed; Cloudflare Pages preview was in progress at report time.
- Validation database still has no `push_rate_limits` table or `consume_push_rate_limit` RPC; validation has no deployed Edge Functions. The SQL proposal is not a migration and was not applied. Explicit owner approval is required before validation-only schema application.
- R-018 remains OPEN: source code is not deployed; the unsubscribe helper has no settings UI; full validation DB/RPC/hosted-function tests and full M5/M4 regression remain outstanding. Production remains untouched.
- R-019 validation CI credential blocker is CLOSED: owner configured the validation-only Actions secret and the authenticated student/owner JWT + Stage1/Stage2 REST integration passed in run #65.
- B2F-BACKUP-001 and B2F-SEC-002 remain CRITICAL / OPEN. No encrypted production backup/restore, external consumer inventory, end-user delivery proof or production security remediation was completed. G-13 remains pending O1–O7 owner decisions.

## Session 44 — 2026-11-29 G-11 operations and continuity recheck

- **Runtime:** five production cron jobs active; 1,022 runs / 0 failures in seven days. Three Edge Functions ACTIVE; 146 function-edge invocations in 24h. All 24 enabled feed sources checked within 24h; 82 feed items created. HTTP/scheduler success does not establish student delivery.
- **Delivery:** zero push subscriptions; 1,555 push news-log rows with aggregate `sent=0`. One profile and zero email addresses opted into instant/digest; one historical test-email log entry only. User-visible delivery remains NOT VERIFIED.
- **R-018:** public push subscribe/heartbeat has no evident rate limiting, request-size cap, endpoint allowlist/ownership validation or explicit unsubscribe in inspected deployed/client source. Push operational tables have RLS/no policies but broad anon/authenticated grants. Shared invocation credential is embedded as literal cron command text; value omitted. No production changes.
- **Security/compatibility:** production advisor continues to flag 8 SECURITY DEFINER views, 7 anon + 7 authenticated SECURITY DEFINER function findings, two mutable search paths, pg_net in public, leaked-password protection disabled and 20 RLS/no-policy INFO. Repository-local Jobs UI is static JSON generated at build; external/legacy API consumers remain unenumerated.
- **Backup:** encrypted production dump/off-site retention and isolated PostgreSQL 17 restore remain unperformed. Current tools cannot provide trusted CLI/Docker backup archive workflow; owner-authorised trusted-computer operator remains required.
- G-11 PARTIAL / OPEN. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Session 43 — 2026-11-29 owner-approved B2F fixture cleanup

- **G-09 / R-012/R-013:** owner approved the exact validation-only cleanup. Deleted exactly one Stage 1 row for card SHA `88294075361165a3dc92ae1236d75d258d6cdd5417e6f9dbe9a15e5f6f9f6172` and exactly its Stage 2 row at enrichment version `b2f-http-integration-1`. Temporarily disabled and re-enabled only `m5_stage1_immutable` and `m5_stage2_append_only`. Independent verification returned 0/0 matching rows and both triggers enabled. **G-09 PASS for the B2F validation/JWT/PostgREST/fixture-cleanup scope.**
- Validation project only: `pvrkpqtajiitmogvorwz`. Production project `grpljrehqhauydoxvgwx` untouched; no production SQL was issued.
- **G-10:** PASS on exact implementation/test SHA `7829316...` (run #65 all five jobs).
- **G-11:** remains PARTIAL / OPEN; backup/restore/rollback, lifecycle/monitoring, external consumer inventory, end-user delivery and R-018 abuse controls remain. **G-13:** authoritative O1–O7 checklist/decisions remain unavailable; no criteria waived.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Session 42 — 2026-11-29 B2F post-integration recheck

- **G-09 / R-012/R-013:** run #65 passed real Auth-issued anon/student/owner JWT checks and Stage1/Stage2 service-role REST write/read-back/idempotency/immutability on SHA `7829316...`. Validation resources and Auth/profile fixtures are cleaned; exactly one synthetic immutable Stage1 row and one Stage2 row remain. Both relevant triggers are enabled. Exact-key trigger-toggle cleanup is NOT executed and requires explicit owner approval, then zero-row verification.
- **G-10 / R-016:** PASS on exact SHA `7829316...`; all five run #65 jobs succeeded. Current PR #12 head `63aed434...` is 22 commits ahead with project-control/session-report-only changes.
- **G-11 / B2F-BACKUP-001 / B2F-SEC-002:** trusted encrypted application-schema backup and isolated PostgreSQL 17 restore/rollback remain unperformed; Auth/Storage/platform assets require separate recovery treatment. Production advisor still flags eight SECURITY DEFINER Jobs views and seven anon/auth callable SECURITY DEFINER functions, plus other security findings. External/legacy consumer inventory, end-user delivery and R-018 push abuse controls remain open. No production changes.
- **G-13:** authoritative O1–O7 owner checklist/decisions not located; no criteria invented or waived.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Session 41 — 2026-11-29 authenticated integration update

- **G-09 cleanup approval:** authenticated JWT and Stage 1/Stage 2 PostgREST integration passed on exact SHA `7829316...`. One synthetic immutable Stage 1/Stage 2 fixture pair remains in validation project `pvrkpqtajiitmogvorwz` (one row in each table). Resource/Auth/profile cleanup was verified. The workflow emitted narrowly scoped SQL that temporarily disables/re-enables only `m5_stage1_immutable` and `m5_stage2_append_only`, deleting only card SHA `88294075361165a3dc92ae1236d75d258d6cdd5417e6f9dbe9a15e5f6f9f6172` and enrichment version `b2f-http-integration-1`. SQL NOT executed. Requires explicit owner approval, then exact-key zero-row verification and trigger-enabled verification. Validation project only; never production.
- **G-11:** encrypted backup, isolated PostgreSQL 17 restore/rollback, lifecycle/monitoring, external consumer inventory, end-user delivery, and R-018 push-abuse review remain open.
- **G-13:** authoritative O1–O7 owner checklist/decisions remain outstanding.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Session 40 — 2026-11-29 live B2F state reconciliation

- PR #12 live head is `401a9a8d7b4c0b0977a33acf9b0a23c94bea1cf7`; ten commits after implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` modify only project-control/report paths. The earlier CURRENT_STATE head `3a4a244...` is stale.
- No exact-SHA CI pass for the seven new harness guard tests was established in Session 40. The connector returned no PR-triggered workflow runs for checked SHAs; push-run state remains unverified.
- Validation DB read-only recheck: ACTIVE_HEALTHY PostgreSQL 17.12; resources policies remain correctly split with owner-write preserved; resources, Stage 1 and Stage 2 counts are all zero.
- G-09 remains open pending exact-SHA CI plus authenticated student/owner JWT and Stage 1/2 REST write/read-back/immutability/cleanup evidence. The validation-only Actions secret prerequisite remains to be confirmed; do not use or request the production key.
- G-11 remains open pending encrypted backup and isolated PostgreSQL 17 restore/rollback, lifecycle/monitoring, external consumer inventory, end-user delivery and R-018 review.
- G-13 remains NOT ACCEPTED pending the authoritative O1–O7 checklist and explicit owner decisions. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; production unchanged.
# Blockers and Open Risks

## Session 39 — 2026-11-29 B2F G-09/G-11/G-12/G-13 recheck

- G-09 remains OPEN: the validation-only JWT/Stage1/Stage2 REST harness is hardened and seven offline target-guard tests have been added, but the protected secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` was absent at run #63 and no live Auth/persistence HTTP test has run. The current candidate HEAD `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` still needs exact-SHA CI.
- G-11 remains OPEN: five active production cron schedules and three active Edge Functions are verified; recent 24h logs show request counts/latencies, not user-visible delivery. Trusted encrypted backup, isolated PostgreSQL 17 restore/rollback, complete lifecycle/monitoring, external consumers and R-018 push abuse controls remain unresolved.
- G-12 independent review/risk report is published at `docs/project-control/session-reports/SESSION-2026-11-29-39-senior-B2F-G09-G11-G12-G13-independent-review.md`; G-12 is COMPLETE for that deliverable only.
- G-13 remains NOT ACCEPTED. The authoritative O1–O7 checklist was not found in accessible records; owner decision remains required.
- Production remains untouched; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.


Statuses are not closure claims. A blocker remains open until the stated evidence is reviewed and its status is updated by the senior.

| ID | Severity | Area | Current blocker | Impact | Smallest safe next action | Owner | Status |
| B2F-BACKUP-001 | CRITICAL | B2F backup / recovery | Free-plan production database has no automatic downloadable daily backup; no verified off-site logical dump or isolated restore drill exists. CLI dump excludes managed Auth/Storage schemas and extension-managed schemas. | Production DDL/security remediation cannot safely proceed without a recoverable application-database backup; full platform recovery remains incomplete until Auth/Storage/configuration are covered. | Run `docs/project-control/B2F_NO_COST_BACKUP_RESTORE_RUNBOOK.md` on a trusted computer; export roles/schema/data, encrypt and checksum off-site, restore to disposable local Postgres 17, compare critical objects/rows and document excluded assets. | Owner-authorised operator + Senior | OPEN — procedure documented in Session 27; backup and restore not yet executed |
| B2F-SEC-002 | CRITICAL | Production API exposure | Eight legacy SECURITY DEFINER Jobs views, three direct Jobs base-table grants, client-executable `jobs.search`, and client grants on three service-only public tables remain in production. Validation anon published/draft HTTP filter and Stage1/Stage2 denial passed; fixtures cleaned. Production Edge Functions feed-fetcher v8, mail-lifeline v4 and push-lifeline v3 are active and source matches repo; five cron schedules and key triggers are present; recent 24h logs show 48/48, 49/49 and 49/49 HTTP 200 respectively. | Production contact/notes and operational source/notice metadata may remain exposed; student/owner JWT, service-role persistence REST, external/legacy consumers, end-user delivery, public push abuse controls and production backup are not proven. | Complete Auth-issued student/owner JWT and Stage 1/Stage 2 REST write/read-back; inventory external/legacy consumers; review public push subscribe/heartbeat abuse controls; then obtain production backup/restore, independent review and explicit production-specific approval. | Senior + owner-authorised operator | IN PROGRESS — production runtime and source findings rechecked in Session 44; public view exposure, shared cron credential storage, operational table ACLs and push abuse controls remain open; external consumers and end-user delivery unverified; production unchanged |
|---|---|---|---|---|---|---|---|
| PC-B-001 / F-021 | CRITICAL | Official source universe | No exhaustive independent official-source inventory | Cannot claim all West Bengal government recruitment websites are covered | Reconcile official directories in bounded batches; retain exclusions and unknowns | Senior (owner-directed senior-only execution) | OPEN |
| CF-M5-07 / R-002 | CRITICAL | Authority/source crosswalk | Historical 214-row parser baseline recovered and B0 source-recovery deliverable accepted with qualifications; exact 214/214 match to current origin=corpus hosts/slugs/names/entry URLs/status. Residual 13 family + 2 listing decisions; 19 literal historical-parser/M5-family differences (separate denominator); 7 public-label differences; M5-FA-023 identity conflict. | Modern reader routing and global identity/route crosswalk cannot be declared complete; legacy parser enum is not an operational reader proof. | Build and adjudicate row-level historic parser ↔ observed family ↔ reader profile crosswalk; resolve each conflict with dated primary evidence and reversible decision; preserve old/current values. | Senior | OPEN — B0 historical recovery accepted; CF-M5-07 detailed reconciliation remains OPEN |
| R-003 | HIGH | M5 assignment data | 62-row register reconstructed from P4 | Cannot treat as canonical source map | Keep reconstructed flag; reconcile rows one-by-one after crosswalk recovery | Senior | OPEN |
| PC-B-002 | HIGH | Authority catalogue | 50 of 268 identity rows have null host; 42 have null source_url | 50 missing hosts and 42 URLs need classification (some may be named-only, shared-host or vendor/application records) | Determine the exact disposition of each row with official evidence; do not blindly fill | Senior (owner-directed senior-only execution) | OPEN |
| PC-B-003 / F-023 | HIGH | Exam provenance | All 35 current exam records have null source_url | No record-level official exam provenance | Verify exact current/official scheme, recruitment notification or exam page for each route | Senior (owner-directed senior-only execution) | OPEN |
| PC-B-004 | CRITICAL | Syllabus | Recorded topic coverage missing for 35/35 exam rows | Preparation data cannot claim full official syllabus | Extract official syllabus by route, cycle, stage and paper; retain gaps | Senior (owner-directed senior-only execution) | OPEN |
| R-005 | HIGH | Alipurduar | P4 sample five items vs captured fixture with no matching item table | Reader result unresolved | Obtain item-bearing permitted capture or explicit dated EMPTY-only evidence | Senior | OPEN |
| R-006 / CF-M5-19 | HIGH | Bankura | Page 1 says 42 pages but captured page 2 is empty and has no next link | Archive completeness unresolved | Reconcile live source evidence; otherwise keep limitation explicit | Senior | OPEN |
| R-007 | HIGH | WordPress | Four evidence-backed profiles; three non-reader/open dispositions | Seven P4 rows are not seven readers | Retain each profile/non-reader state; revalidate only with evidence | Senior | PARTIAL |
| R-008 / CF-M5-20/21/22 | HIGH | Custom sources | Five of 28 reconstructed assignments have dispositions; no custom reader verified end-to-end; WBCSC partial; 23 undispositioned | Custom-family coverage overstated if counts are treated as reader coverage | Bounded source captures; senior owns ASP.NET postback and parser decisions | Senior | OPEN |
| R-010 | HIGH | NIC | Two assignments, no NIC-specific reader evidence | Unknown reader coverage | Capture both official endpoints and disposition each | Senior (owner-directed senior-only execution) | OPEN |
| R-011 | HIGH | Classifier | No representative independent labelled sample | False positives/negatives unknown | Build frozen multi-family real-notice/negative sample and review labels | Senior (owner-directed senior-only execution) | OPEN |
| R-012/R-013 | CRITICAL | Persistence | Owner-approved contract, validation-only Stage 1/Stage 2 tables, SQL integrity/read-back tests and 9/9 offline adapter tests pass; real anon PostgREST published/draft filtering passes and anon SELECT on both persistence tables is denied (HTTP 401); synthetic fixtures cleaned; authenticated JWT/REST harness is implemented but skipped pending secure validation secret | Persistence is not yet end-to-end or production-ready; no Auth-issued student/owner JWT or service-role Stage1/Stage2 REST write/read-back evidence yet | Owner must add repository Actions secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` using the validation project's service-role key only; then run the prepared JWT/REST integration harness; reconcile production compatibility and retain backup/restore gate | Senior + Owner | IN PROGRESS — validation anon row filter and persistence denial verified; authenticated REST awaits one protected GitHub secret; B2F not sealed |
| R-015/R-017 | CRITICAL | Operations | No complete live lifecycle evidence; offline tests do not prove source universe or persistence | Cannot claim unattended operational engine | Keep M5/M6 boundary; define only approved M5 scope | Senior + Owner | OPEN |
| R-016 | HIGH | Test evidence | GitHub Actions run #63 (`46272313786`) passed on exact candidate SHA `28ad177`: M5 220/220; M4 feeds/vacancy 30/30; Life Engine 189/189; M2B composites 31/31; roles 6/6; full build, bundle and route checks; anon PostgREST smoke. Authenticated JWT/persistence REST harness compiled but its live step was skipped because the protected secret is absent. | Exact-SHA candidate regression/build evidence is complete; authenticated REST and operational continuity are tracked separately under R-012/R-013/R-019, B2F-SEC-002 and B2F-BACKUP-001 | Retain raw artifacts and exact run link; do not infer B2F seal or production approval from G-10 PASS | Senior | CLOSED — G-10 candidate regression/build scope passed on exact SHA; other B2F blockers remain OPEN |
| PC-B-005 | HIGH | Scope | State-only vs central-government employers/portals serving West Bengal is not explicitly finalised in this record | Source universe denominator could shift | Maintain separate central-government discovery lane; seek owner scope decision before including it in the West Bengal state count | Owner + Senior | OPEN |
| PC-B-006 | HIGH | Project continuity | Project-control centre was absent before PR #2 | New sessions lacked one canonical control set | PR #2 merged; keep current-state and archive records updated | Senior | CLOSED — bootstrap merged; ongoing maintenance continues |
| PC-B-007 | HIGH | J-SOURCE-001 evidence quality | Historical review blocker: Food Processing corpus wording, incomplete exact crosswalk, insufficient alias evidence and stale PR metadata | J-SOURCE-001 register could not be accepted until corrected | Junior corrected the three permitted paths; senior applied two bounded evidence-wording corrections, independently reviewed and accepted; PR #3 merged at `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae` | Senior | CLOSED — J-SOURCE-001 accepted with qualifications 2026-11-26; residual discovery gaps remain under PC-B-001/B2 |
| PC-B-008 | MEDIUM | Cloudflare Pages preview/build integration | Original ENOENT root cause was traced to commit 7ba45ffb truncating the app tree; full tree restored at 858688166dc12d9c9418cc809422f5a920951f14. Cloudflare Pages check run 139765201979 on exact development HEAD 9aadc4be55508d1cceb81b0e65bf730b6f68601d reports completed SUCCESS (“Deployed successfully”) with commit preview https://6cfc81fa.apexiawb.pages.dev and branch preview https://jobs-m5-primary-recovery.apexiawb.pages.dev. | Prevent recurrence of missing-root-package failure; do not confuse preview with production | Preserve restored source tree; verify previews on subsequent updates and separately run app smoke/regression checks. | Senior | CLOSED for exact-head branch-preview build verification on 9aadc4be55508d1cceb81b0e65bf730b6f68601d; production remains unverified |

## Additional verification — 2026-11-26

- B0 / CF-M5-07 remains BLOCKED. Searches covered the audited branch, current development tree, main/M4 baseline, intact pre-truncation tree and selected retained work branches. The historical workspace archive cited in M5 progress notes is unavailable in this runtime; no original JSON or Git bundle was found in accessible Library results. Owner action: provide the non-secret original crosswalk file or sanitised Git bundle, or separately approve a replacement method.
- PC-B-008 is closed for latest-head Cloudflare branch-preview verification on 8943cfb4 only. It does not establish production deployment or M5 regression acceptance.
- New capture commits 31b756d, 2f77228 and c9ae801 add route-level evidence only. WBMSC page evidence improved; WBCSC still needs ASP.NET postback pagination proof; Siliguri remains robots-redirect blocked; Anagraha robots fetch timed out; SHG capture is historical; BMC P4 route remains civic-notice content with a separate unverified Notice path.


## Additional verification — 2026-11-26 (Senior Session 09)

- B0 remains BLOCKED. Complete recursive trees for five refs were inspected: development HEAD 9aadc4be55508d1cceb81b0e65bf730b6f68601d (2,772 blobs), main/M4 `39f0929b5b389dfee6036e9c20e69b67d5449327` (2,514), intact pre-truncation `0239c14c597f840345b99c860277a2b4395ecb97` (2,720), audit `55924701ece555411c59841dba9770cd59bc0558` (2,721), and M0 skeleton `fd4f229e049e81f4c5da1c3d3aba4bed4cd3c9f4` (2,519). No original 214-authority crosswalk / `data/authorities.json` was found.
- The only related development-tree materials remain `public/data/jobs/authorities.json` / CSV, `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, `P4_PARSE_READINESS.md` and `M5_ASSIGNMENT_OVERLAYS.json`. The M5 assignment CSV is a labelled P4 reconstruction, not the original 214-row source.
- The old workspace archive path cited by M5 progress records was not accessible in this runtime; mounted /mnt/data contained no archive/bundle. Library search/continuation surfaced prompts, directives, progress records and the reconciliation script, but not the archive, original JSON or Git bundle.
- B0 owner action: provide the original crosswalk or a sanitised original Git bundle/object archive, or explicitly approve a separate replacement-crosswalk plan. No inferred replacement is permitted.
- Cloudflare check run 139765201979 is completed SUCCESS for exact HEAD 9aadc4be55508d1cceb81b0e65bf730b6f68601d; it is preview/build evidence, not production or M5 acceptance.


## Additional verification — 2026-11-26 (Senior Session 10)

- J-SOURCE-002 / PR #4 is merged and accepted with qualifications for one bounded 21-entry IGOD Boards / Undertakings batch. This reduces one discovery gap but does not close PC-B-001 / F-021; the full West Bengal official-source universe remains incomplete.
- The WB Government directory live page was not recovered in the junior task; the 2026-08-20 archive replay carries a 30-April-2022 last-updated footer. Keep the WBIDC/WBIIDC label–URL conflict visible; no canonical host assignment is made.
- Eleven direct destination attempts in the junior manifest remain recorded as unsuccessful; they are not negative recruitment findings. A separate senior browser check verifies WBIIDC identity only; its recruitment role remains unreviewed.
- B0 remains BLOCKED. No owner-approved replacement-crosswalk method is recorded. Do not promote the 62-row reconstruction or infer the missing 214-row parser/family crosswalk.


## Session 12 source-discovery update — 2026-11-26

- J-SOURCE-003 / PR #5 is accepted with qualifications and merged at `56d85cd127a41dfea307d94be6c065db01cd7056`. This closes only the bounded 18-entry E051 submission, not PC-B-001/R1/B1.
- Senior browser/search review recovered first-party recruitment/notice route evidence for several destinations whose junior fetch attempts failed. Exact URLs, evidence scope and retrieval limitations are in `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md`.
- The original 12 tool-fetch errors remain in the submission manifest as unresolved/non-negative. Some have supplemental route evidence, but no raw capture was added; other sources remain inaccessible or unlinked.
- NKDA identity is adjudicated in the senior overlay; no canonical host/family assignment or canonical data change was made.
- **B0 remains BLOCKED** pending recovery of the original 214-authority crosswalk/sanitized Git bundle or explicit owner approval of a separately documented replacement method. The 268/145/62 populations remain distinct. No junior work is queued under the owner's current direction.


## B0 recovery audit — 2026-11-26 (Senior Session 13)

- **Result:** BLOCKED; no original 214-authority source/crosswalk recovered.
- Senior scanned all 19 reachable GitHub branch trees (all untruncated); no `data/authorities.json`, `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `db_watch_config`, `host_profiles`, Git bundle/pack, or `jobs/m5-readers` branch was found.
- Relevant GitHub path-history queries on the current development branch and four other key refs returned zero commits for the original data/crosswalk paths.
- Current 268-row canonical JSON has no parser field. The current 62-row `M5_FAMILY_ASSIGNMENTS.csv` is a P4-derived reconstruction with 62 slug matches, but has no authority_id/corpus_id and does not adjudicate the 13 family / 2 listing conflicts.
- The Library M5_PROGRESS_REPORT describes an unpushed local `jobs/m5-readers@54ea50b` recovery chain and says original .git/bundles/reflogs were not found in that workspace. Its 62-row Option B reconstruction is not the original 214-authority crosswalk and is not a replacement approval.
- Full methods and evidence: `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`.
- **Unblocking condition:** recover the original file/provenance-verifiable Git bundle, or obtain explicit owner approval for a separately labelled 214-row replacement with every conflict evidenced and reversible. No replacement was created.
- B2 remains OPEN but cannot be closed while B0 is unresolved. Continue B1 official-source discovery independently; do not change canonical data or family fields.


## B1 source discovery — Batch 01 (2026-11-26)

- WBSCHE's statutory university directory lists 31 State Universities; the current Apexia `state university` category also has 31 records. Twenty-eight current records have `source_url = null`; three already have source URLs.
- Senior recorded all 31 WBSCHE-linked website candidates in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md`. This is discovery evidence only; no canonical URL/host/role change was made.
- **Source-integrity warning:** WBSCHE's RRGU link `rrgu.org` currently serves unrelated spam-like content; do not use. The existing `ranirashmonigreenuniversity.ac.in` site is the current first-party candidate.
- Jadavpur (`jaduniv.ac.in` vs `jadavpuruniversity.in`) and Darjeeling Hills (`dhuniv.in` vs `dhu.edu.in`) domain relationships remain unresolved. Hindi University's legacy `.org.in` site cross-links to the current `.ac.in` site.
- Recruitment route evidence is strong for CBPBU and Hindi University, supported on the current site for RRGU, and partial for Bankura/Jadavpur/Darjeeling Hills. Do not infer that universities conduct competitive examinations from employer notices.
- B1 remains IN_PROGRESS. The next source batch is the six universities under departmental purview; private and deemed universities remain separate populations.


## B1 Batch 02 / B2 identity conflict — 2026-11-26 (Senior Session 15)

- WBSCHE lists six universities under departmental purview; none of the six has a matching authority record in the current 268-row corpus. The first-party source routes and current evidence status are in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`.
- **High-priority B2 conflict:** `M5-FA-023` maps `msduniv.ac.in` to MAKAUT, but an official PDF hosted on that domain identifies Murshidabad University and gives the domain as its website. The corpus has separate `makaut` and `murshidabad-university` records with no host/source URL, plus a third MAKAUT-labelled `msduniv-ac-in` record. MAKAUT's first-party site is `makautwb.ac.in`.
- This invalidates treating all 62 slug matches as verified identity matches. It is a syntactic match only; M5-FA-023 needs B2 adjudication.
- Conflict record: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`; B0 recovery audit contains a post-audit correction.
- **No canonical changes:** do not edit the 268-row authority JSON, 62-row assignment CSV, host or family fields until B0 provenance and B2 row-level adjudication are complete.


## Additional verification — 2026-11-26 (Senior Session 16)

- Owner reports that a new B0 recovery handoff exists at `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/project-control/evidence/research-recovery-20261124.zip`, described as containing a 214-row historical recovery, separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research.
- The exact folder, ZIP and `SENIOR_REVIEW_PROMPT.md` are not present in this session's mounted runtime, conversation uploads or accessible Library. They are also not present at the same path in the current GitHub development tree.
- The only accessible Library ZIP is the older `APEXIA_M5_RECONCILIATION_PACKAGE.zip`; its 37 KB bundle contains only a five-commit `jobs/m5-readers` documentation delta and does not contain `data/authorities.json`, `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `host_profiles` or `db_watch_config` at its head. It is not a substitute for the newly reported handoff.
- B0 remains BLOCKED pending delivery and senior validation of the actual new package. This is an access limitation, not a rejection of the junior's reported recovery. Keep the 214-row recovery, 54-row audit, AB0/BB0 review, 25 additions and syllabus research as separate evidence populations. The three missing CAG files remain explicitly missing; no substitutes are invented.


## Additional verification — 2026-11-26 (Senior Session 17)

- Owner supplied a direct ZIP URL for the locally created `research-recovery-20261124.zip` and expected SHA-256 `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7`.
- Retrieval failed from this session: shell curl returned exit 6 (could not resolve host `8766-ibperpyuasgd8ztf6t0g6.e2b.app`), the container download route failed, and direct web fetch returned a cache-miss error. No bytes were received; the supplied SHA-256 is not verified.
- The claimed 214-row corpus, 54-row audit (including the owner's estimated validated count), AB0/BB0, original ZIPs, 25 candidate additions and syllabus research remain uninspected. Do not treat any claimed count as verified or merge any population. Three missing CAG files remain unresolved unless the actual archive contains them.
- **B0 / CF-M5-07 remains BLOCKED for evidence access and provenance review, not rejected.** Smallest next action: owner attaches the exact ZIP directly in chat, with `SENIOR_REVIEW_PROMPT.md` separately only if it is not inside the ZIP. Senior then verifies SHA-256 and archive integrity before content review.


## Senior verification — 2026-11-27 (Session 18)

- **B0 source recovery:** the junior recovery at `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621` supplies the recovered 214-row historical parser JSON, original generator, seed modules, name-resolution data, measured 214-host universe, corpus manifest and per-file source hashes. Senior independently reconciled all 214 rows to the current `origin=corpus` population on host, slug, name, source entry URL and lifecycle status; 14 core file hashes matched the recovery source manifest. B0 historical source recovery is ACCEPTED WITH QUALIFICATIONS and is no longer blocked by artifact absence.
- **Residual CF-M5-07 remains OPEN:** 13 family + 2 listing decisions; 19 literal legacy-parser/M5-family label differences; seven historical public-label differences; M5-FA-023 remains a high-priority identity conflict. Keep the 214 legacy parser field, 62 P4-derived reader-family assignments and operational reader-disposition separate. G-02 remains FAIL until row-level identity/family/route evidence is complete.
- **54-row audit:** exact 54/54 slug reconciliation to current non-corpus catalogue rows. 31 named-no-URL rows and 19 UDMA directory-membership-only rows remain unverified as standalone websites; the other four have individual partial evidence. Do not describe 40 as validated sites.
- **B1 additions:** 25 unique out-of-corpus exact host candidates accepted for discovery evidence only (22 district judiciary, two special courts, one WBKVIB site); eCourts lists 25 court sites including City Civil Court already in the 268 catalogue. The sites are not 25 confirmed active recruiting authorities.
- **B5:** 21 public syllabus-source rows accepted as starter leads only; B5 remains OPEN.
- **AB0/BB0:** preserve as research/design only; do not copy code, deploy or write data. AB0 conflicts with static export and B8 security/persistence boundary; BB0 needs XSS/URL hardening, full integrity manifests and source/view consistency work before any public placement.
- **CAG:** three referenced files remain absent; exact filenames are not in the submission. No substitutions.
- No canonical data, source URLs, host, family, aliases, roles, exams, syllabus data, parser/reader code, DB, migrations, app or deployment changed in Session 18.


## Senior Session 19 — B0 blocker supersession and residual boundary (2026-11-27)

- The earlier Sessions 13, 16 and 17 records stating that the original 214-row artifact was unavailable were accurate at their timestamps. They are preserved as historical records, not current status.
- PR #6 merged the senior evidence review and B0 recovery decision; PR #7 separately merged the exact original outer handoff ZIP. The current development tree contains the full 120-file recovery snapshot and outer ZIP.
- B0 is now **COMPLETED WITH QUALIFICATIONS** for historical 214-row source recovery. Session 19 independently rechecked 214/214 current `origin=corpus` matches across host, slug, name, entry/source_url and status, plus 14/14 core source-manifest hashes.
- The original 443 MB workspace archive itself is not included; its whole-archive SHA-256 and ZIP CRC remain manifest-reported. The generator was not rerun by senior. These qualifications remain open provenance limitations, but do not reinstate the missing-artifact blocker.
- **CF-M5-07 remains OPEN** for the modern identity/observed-family/reader/route crosswalk. Retain the 13 family + 2 listing decisions, 19 literal historical-parser/M5-family differences, seven historical/current public-label differences and M5-FA-023 conflict as separate unresolved items. G-02 remains FAIL, B2 OPEN and B6 PARTIAL.
- B1/R1 is PARTIAL / OPEN after B1.1–B1.6 evidence-stage completion; see Senior Session 21 update below. Continue only the explicitly open source-index, identity and scope gaps; do not convert name-only, directory-only or archived candidates into verified sites.


## Senior Session 21 — B1/R1 evidence update (2026-11-27)

- **PC-B-001 / F-021 remains OPEN.** B1.1–B1.6 evidence stages produced a 495-observation master ledger, route map, PSU/SPSE matrix and identity/alias crosswalk. Remaining gaps: eight IGOD Academy/Institution and 18 IGOD Others results not individually exposed in the static capture; dynamic P&RD lower-tier Panchayat selectors; Finance's 29-entry SPU list is not exhaustive; 186 primary and 44 secondary observations still need identity adjudication. Do not claim all West Bengal government recruitment websites are covered.
- **PC-B-005 remains OPEN.** Four PEIR minority-share JVs (10–26% Government share) are recorded separately. Central-government employers/institutions in West Bengal remain outside the state-government denominator pending explicit owner scope approval.


## Senior Session 23 — B1 phase closeout does not waive residual blockers (2026-11-27)

- **B1 phase:** formally SEALED as COMPLETE WITH QUALIFICATIONS under the owner's explicit instruction. This closes the bounded B1.1–B1.6 evidence deliverables only.
- **PC-B-001 remains OPEN:** 8 IGOD Academy/Institution and 18 IGOD Others results remain unexposed in static captures; P&RD has 20 visible names versus official 23 Zila Panchayat equivalents, 345 Block Panchayat equivalents and 3,339 Gram Panchayat equivalents; Finance's 29 SPU entries are not a complete PSU census; 186 primary and 44 secondary observations remain unmatched. The UDMA 121 candidate rows are a cross-index union (119 current English-page rows, 120 legacy English-page rows including Tamralipta, plus Old Malda on the Bengali directory), not one current roster. Thirteen explicit gap rows preserve these limitations.
- **PC-B-005 remains OPEN:** central-government employers/institutions in West Bengal remain a separate scope lane pending an owner decision. The B1 seal does not silently include or exclude this lane.
- These residuals are carried forward, not waived. They do not prevent the owner-authorised closure of the B1 evidence phase; they continue to qualify global R1 completeness and G-01. B2 has not started.

| R-018 | MEDIUM | Public push subscription abuse controls | Production `push-lifeline` has `verify_jwt=false` and public `subscribe`/`heartbeat` modes using service_role; Session 44 identified missing body-size guard, endpoint allowlist/ownership validation, rate limit and unsubscribe; zero production push subscriptions and 1,555 news logs with aggregate sends 0 | Public endpoint abuse/DoS and endpoint takeover risk; actual delivery is not established; shared cron invocation credential and broad operational table grants remain separate production concerns | Review/approve the validation-only `push_rate_limits` + `consume_push_rate_limit` migration in the Session 45 proposal; run full validation tests; wire unsubscribe settings UI; obtain separate production approval only after backup/restore and compatibility evidence | Senior + Owner | OPEN — PR #13 source-only hardening prepared; Deno 8/8 + type-check PASS; validation migration not applied, function not deployed, no user-facing unsubscribe UI; production unchanged |
| R-019 | HIGH | Secure validation CI credential | Authenticated student/owner JWT and Stage1/Stage2 service-role PostgREST integration harness required a protected validation-only GitHub Actions secret | Without the secret, live authenticated RLS and persistence REST integration could not run | Owner configured `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` with the validation project's service-role key only; retain it in GitHub Secrets, never in chat or source | Owner | CLOSED — secret presence detected without disclosure; authenticated anon/student/owner JWT and Stage1/Stage2 REST integration passed in run #65 on exact SHA `7829316...` |

## Session 49 latest R-018 test work

- Added direct unit tests for fail-closed rate limiting (missing trusted IP, returned/thrown RPC failure, denied bucket, expected bucket caps). Push-security runs #66/#67 pass 13/13 Deno tests and Edge Function type-check on `c7d2691...`.
- Run #76 M5 227 / M4 / anonymous PostgREST checks pass; full candidate build and Cloudflare preview still in progress. No function deployment or DB changes.


## Session 50 additional blocker — R-018 browser endpoint targets production

- `app/push/client.ts` hardcodes `PUSH_FN` to production project ref `grpljrehqhauydoxvgwx`. If `R018_PUSH_ENABLED` is enabled in a validation/preview build, subscribe/heartbeat/unsubscribe calls target production, not validation. The flag is currently false and no request was sent. Fix with explicit environment-specific endpoint configuration, fail closed when unset, and test that validation preview cannot resolve to production before deploying/invoking the validation function. No code changes in Session 50.
