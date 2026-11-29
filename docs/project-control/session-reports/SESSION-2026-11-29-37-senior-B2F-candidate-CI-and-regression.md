# Senior Session 37 — B2F candidate CI enablement and regression verification

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** Continue B2F in the isolated validation/candidate environment; improve reproducible candidate testing without Codespaces or paid resources.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Starting verified branch SHA:** `46bbaf84084e87089b1efc86a88921f2c86a82c6`
- **PR:** [#12](https://github.com/eduapexia-hub/apexia/pull/12), OPEN / DRAFT / UNMERGED; base `senior/m5-b2f-supabase-audit-2026-11-29`.
- **Validation Supabase:** `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`).
- **Production Supabase:** `grpljrehqhauydoxvgwx`; untouched.

## 1. Owner direction and scope

Owner instructed the incoming senior to continue B2F development using `apexia-b2f-validation`, complete the remaining B2F gates, keep owner intervention nominal, and not move to B2G until B2F is sealed. Existing owner approval covers the narrow `resources_public_read` policy correction in validation only. No new database/security/production approval was requested or used in this session.

## 2. Recovery and source-of-truth review

Read `ApexJobMasterGPT.md` and followed its bootstrap, evidence, exact-SHA testing and append-only session archive requirements. Reviewed the archive README, Session 36 report, current state, acceptance gates, blockers, migration recovery archive, production security compatibility plan, B2F backup/restore runbook, persistence adapter, persistence tests and migration SQL.

Reconfirmed:
- PR #12 is OPEN / DRAFT / UNMERGED; it remains a candidate stack, not an integration or production approval.
- PR #12 head at session start was `46bbaf84084e87089b1efc86a88921f2c86a82c6`.
- Validation migration ledger contains ten entries, including persistence migration `20261129125309` and resources policy split `20261129132705`.
- Both persistence tables have RLS enabled; anon/authenticated SELECT are denied; service_role SELECT/INSERT are allowed, UPDATE/DELETE denied.
- Production remains separate and was not queried for writes or modified.

## 3. Candidate CI gap and change

The existing `.github/workflows/m5-reader-tests.yml` ran on the canonical `jobs/m5-primary-recovery` branch and PRs targeting `main`, but did not include the active B2F candidate branch. This explained why a candidate-specific GitHub Actions run was absent.

Updated the workflow to:
- run on pushes to `senior/m5-b2f-acceptance-2026-11-29` as well as the canonical development branch;
- include `supabase/migrations/**` among relevant path filters so migration/evidence changes can trigger the regression suite.

Commits:
- Workflow candidate-branch trigger: `86a387a0a4159d9f78b510200e022f1da847b269`.
- Migration README newline repair: `db9bee764b55ac04a83906ac9b8cf2606b29356f`.
- Workflow migration-path trigger refinement: `9b923df127406cd7ddc31a7ef08c36164301354a`.

Also repaired one literal escaped newline (`\\n`) in `supabase/migrations/README-B2F-RECOVERY.md` so the owner-write test evidence is displayed as a separate bullet rather than inline text.

## 4. Automated test evidence

GitHub Actions run [#46 / 46268700643](https://github.com/eduapexia-hub/apexia/actions/runs/46268700643):
- Workflow: M5 reader tests.
- Event: push.
- Tested commit: `86a387a0a4159d9f78b510200e022f1da847b269`.
- Conclusion: **SUCCESS**.
- Compile step: `python -m compileall -q app/jobs/_watch app/jobs/_tests/m5` — PASS.
- Full offline suite: `python -m unittest discover -s app/jobs/_tests/m5 -p 'test_*.py' -v` — **220 tests passed, 0 failures, 0 errors**.
- Persistence-specific tests are included in the suite; the nine persistence adapter tests passed.
- Raw output artifact: `m5-reader-tests-86a387a0a4159d9f78b510200e022f1da847b269`, artifact ID `15313391373`, SHA-256 `9aad4d7eac53e219122a5e298173d45534076cc70dac90d14c99a93787ee1b37`.

The run is real GitHub-hosted Actions evidence, not a local simulation. It tested commit `86a387a`; later commits `db9bee7` and `9b923df` were documentation/workflow-only. The workflow path filter was refined afterward, but no successful run on the latest branch SHA has yet been observed. Therefore this result is **not represented as exact-final-HEAD regression acceptance**.

## 5. Remaining technical limitations and blockers

1. Real Auth-issued JWT + HTTP PostgREST integration for anon/student/owner remains OPEN. SQL role-impersonation tests are not a substitute.
2. Stage 1 / Stage 2 real PostgREST write/read-back and application runtime wiring remain OPEN. Offline fake-adapter tests do not prove deployed REST integration.
3. Backup/off-site retention and isolated PostgreSQL 17 restore/rollback drill remain NOT VERIFIED. Free-plan backups are not automatic; the runbook excludes managed Auth/Storage and platform assets unless separately handled.
4. Production security findings and external/legacy API consumer inventory remain OPEN. No production SQL, grants, RLS, Auth, settings or deployment changes were made.
5. Exact final candidate SHA regression must be rerun after the final candidate checkpoint; this session's 220-test result is pinned to `86a387a`.
6. Full B2F independent acceptance remains outstanding.

## 6. Actual changes

- Updated `.github/workflows/m5-reader-tests.yml` to enable candidate-branch regression.
- Repaired formatting in `supabase/migrations/README-B2F-RECOVERY.md`.
- No application runtime code or database migration was changed.
- No Supabase SQL was executed in this session.
- No Auth users, resource fixtures or persistence records were created.
- No production change, merge, deployment, paid service or Codespace was used.
- No junior task was assigned; the owner-directed workflow keeps senior execution accountable.

## 7. Disposition

- B2F: **IN PROGRESS — NOT SEALED**.
- B2G: **BLOCKED**.
- M5: **NOT ACCEPTED**.
- M6: **CLOSED**.
- Production: **UNCHANGED**.
- Validation: prior approved state retained; no DB changes this session.
- PR #12: OPEN / DRAFT / UNMERGED.

## 8. Next actions

1. Verify the latest candidate branch HEAD and whether the refined workflow triggers a run on the latest commit; capture the exact result/artifact.
2. Establish a trusted, no-secret-leak route for Auth-issued JWT/PostgREST tests against validation. Do not request or commit keys; do not claim SQL role tests are HTTP tests.
3. Complete REST persistence write/read-back and runtime wiring proof, with synthetic data cleanup.
4. Continue backup/restore evidence and production compatibility/consumer inventory.
5. Reconcile all B2F gates and request only genuinely owner-only approvals.
6. Keep B2G blocked until independent B2F acceptance is complete.

## 9. Fresh-agent handover

Start from the live PR #12 head, not a remembered SHA. Read this report, archive README, current state, blockers, acceptance gates and latest validation evidence. Production must remain untouched. The 220-test result is verified on `86a387a`, not yet on the latest candidate head. Continue from the candidate branch and preserve the owner-approved validation-only boundary.


## 10. Follow-up exact candidate regression — run #47

After the workflow path-filter refinement, GitHub Actions run [#47 / 46268752787](https://github.com/eduapexia-hub/apexia/actions/runs/46268752787) completed successfully:
- Tested candidate implementation SHA: `9b923df127406cd7ddc31a7ef08c36164301354a`.
- Compile all reader/test modules: PASS.
- Full offline M5 suite: **220 passed, 0 failures, 0 errors**.
- Runtime: 0.260 seconds (from preserved raw output).
- Persistence adapter tests are included; all nine passed.
- Artifact ID: `15313162137`; SHA-256: `fa4333709375d134f5daf67eb653c6e7c78bde2b4008ca2b09a559e8a76b6e68`.
- The subsequent commit `17606f05efe4d1a447f55f2de4322dace0155a24` changes only workflow path-filter configuration. No application code or tests changed after the tested SHA.

This gives an exact-SHA full offline suite result for the candidate application/test tree at `9b923df`. It does not pass the broader G-10 gate by itself: required M4 regressions/build checks and the remaining integration/operational acceptance evidence still need reconciliation.


## 11. Final candidate-head CI confirmation — run #48

GitHub Actions run [#48 / 46268947176](https://github.com/eduapexia-hub/apexia/actions/runs/46268947176) completed SUCCESS on branch HEAD `e8b6cfcce3aa0907f79597f4883eaccfb32befc0`:
- Compile step: PASS.
- Full offline M5 suite: **220 passed, 0 failed, 0 errors**.
- Persistence adapter tests: included in the full suite; 9/9 pass.
- Raw artifact ID: `15313780241`; SHA-256: `d4ccc6d3e63deaff2afd0b5b47acc309ad0accc6cddad16ea045ddeb05da3d09`.

This confirms the offline reader/persistence suite on the then-current candidate branch HEAD. It does not close the complete G-10 gate: relevant M4 regression/build checks and the broader M5 acceptance matrix remain outstanding.


## 12. Expanded B2F candidate CI and live anonymous PostgREST evidence — run #61

**Exact candidate implementation/test SHA:** `a154d8ce5fe5ca32748c835652a88c97cc4e81b1`  
**GitHub Actions run:** [#61 / 46269981463](https://github.com/eduapexia-hub/apexia/actions/runs/46269981463) — **SUCCESS**, all four jobs completed successfully.

### 12.1 M5 offline reader/persistence suite
- `python -m compileall -q app/jobs/_watch app/jobs/_tests/m5`: PASS.
- `python -m unittest discover -s app/jobs/_tests/m5 -p 'test_*.py' -v`: **220 passed, 0 failed, 0 errors**.
- Persistence adapter cases: **9/9 passed**, including replay idempotency, Stage 1/Stage 2 read-back verification via adapter mock, conflicting payload rejection, incomplete batch rejection, HTTPS/service-key requirements and separate Stage 2 version idempotency.
- Raw test artifact ID: `15313757726`; SHA-256: `5576c4ad34d16a4765cca26e8d7ad60ae52de8a1771214acbaaabd3af2d3ec0c`.

### 12.2 M4 and cross-milestone regressions
- M4 feeds/CSV/RSS/vacancy-detail Node tests: **30/30 passed**.
- M3 Life Engine unit tests carried through M4: **189/189 passed**.
- M2B composite break-it checks: **31/31 passed**.
- M2B roles regression: **6/6 passed**.
- No UI/list/route source files are changed in the PR #12 diff; these are the relevant M4 regressions for the B2F persistence/security change. The previously accepted T12 browser/list campaign is not reclassified or claimed as rerun.

### 12.3 Full static build and integrity checks
- `npm ci`: PASS.
- `npm run build`: PASS. Next.js 15.5.29 compiled, type/lint checks passed, and all **1,300** static pages were generated/exported.
- `assert-numbers`: PASS — 138 numbers, 11 identities, six source files agree.
- `assert-perf`: PASS — Jobs chunk 1,084 B gzip; M2 total 6,453 B gzip; no third-party requests in measured Jobs route set.
- `assert-r18`: PASS — 58 typed counts across 728 Jobs pages.
- Gallery gate: PASS.
- Preserved-lesson source lock: PASS — 595 source files verified; 88 previously deployed lesson HTML files and 243 total preserved artifacts verified.
- `scripts/check-bundle.mjs`: PASS. Non-blocking owner/admin chunk warnings: 1,865 KB and 1,864 KB; practice HTML 22,666 B.
- `scripts/check-routes.mjs`: PASS — 31 subject shards, 51,027 questions, 51,027 unique IDs, zero duplicates.
- Build used the isolated validation Supabase URL and its public publishable key for the syllabus-map read path. It did not read from or write to production. The workflow's public key is a publishable/anon key, not a service-role secret.
- Build artifact ID: `15313537338`; SHA-256: `1d730f4c3ccbf285144b3a97e0e0ec86b6911574a15a4e1aa0e4c6c976d2619a`.

### 12.4 Real anonymous PostgREST HTTP probes
A new `validation-postgrest-anon` job used the validation project's public anon key over HTTPS:
- `GET /rest/v1/resources?select=id,status&limit=5`: **HTTP 200**, JSON array.
- `GET /rest/v1/m5_stage1_cards?select=*&limit=1`: **HTTP 401**, denied.
- `GET /rest/v1/m5_stage2_enrichments?select=*&limit=1`: **HTTP 401**, denied.

These are real PostgREST requests, not SQL role impersonation. The validation resources table currently has no fixture rows, so this proves endpoint access/no helper execution error and does not independently prove published-vs-draft row filtering over HTTP. The prior SQL RLS matrix provides the published/draft role cases. Student/owner Auth-issued JWT HTTP tests remain OPEN.

### 12.5 CI and cost discipline
- Workflow now has four jobs: Python M5, M4/Life/M2B regressions, isolated validation-backed static build, and anonymous PostgREST probes.
- Project-control-only edits were removed from workflow path filters so archive updates do not trigger expensive full builds. Application reader/test changes, M5 docs, Supabase migrations and workflow changes still trigger CI.
- The first M4 workflow attempt used unsupported Node directory syntax; it was corrected to a test-file glob. The corrected run passed 189/189. This was a CI command issue, not an application regression.
- No Codespace or paid service was used.

### 12.6 Updated gate disposition
- **G-09:** PARTIAL / OPEN — validation schema and SQL tests pass; anonymous HTTP access/denial passes; student/owner JWT and Stage 1/Stage 2 REST write/read-back remain open.
- **G-10:** PASS for the B2F candidate regression/build scope on exact SHA `a154d8c`; see all run #61 jobs above. No UI/list source files changed in this candidate diff.
- **G-11:** PARTIAL — CI and relay continuity improved, but complete live lifecycle, monitoring, backup/restore and rollback evidence remain open.
- **G-12:** NOT COMPLETE — final risk/acceptance report and independent senior review still required.
- **G-13:** NOT ACCEPTED — M5 owner acceptance is separate and remains pending.
- **B2F:** IN PROGRESS — NOT SEALED.
- **B2G:** BLOCKED.
- **M5:** NOT ACCEPTED.
- **M6:** CLOSED.
- **Production:** untouched. No database writes, migrations, Auth changes, Storage changes, production configuration or deployments in Session 37.

### 12.7 Remaining actions
1. Obtain a safe, non-repository credential route for real student/owner JWT tests and Stage 1/Stage 2 service-role PostgREST write/read-back. Never commit service-role keys or user passwords.
2. Complete a trusted-computer encrypted production application-schema backup and isolated PostgreSQL 17 restore/rollback drill per the runbook. Do not use GitHub Actions artifacts as backup storage.
3. Complete external/legacy consumer compatibility inventory and verify triggers/Edge Functions before any production migration.
4. Produce the final B2F risk/acceptance report and independent review. Keep B2G blocked until B2F gates are satisfied.


## 13. Repository-local production consumer inventory — read-only

A further source scan was completed to narrow production compatibility risk. This is a repository-local inventory only; it does not prove that no external/legacy consumer exists.

- The static Jobs search UI (`app/jobs/pages/search.js`) loads generated `/jobs/search.json` and `/jobs/search-terms.json` with `credentials: omit`. It does not call `jobs.search(text)` or query the legacy `jobs.*_public` views.
- `app/jobs/pages/jobs.js` is presentation/interaction code; no Jobs schema RPC/view call was found in the inspected file.
- `lib/bridge.ts` uses the browser-safe publishable key and the signed-in owner's session for public-schema tables such as `site_settings`, `plans`, `profiles`, `audit_logs`, `exams`, `exam_families` and `resources`. It uses Postgres/Storage RLS for writes; it does not reference the Jobs schema. Its resource read path filters `status='published'`.
- `lib/feed.ts` uses public-schema `feed_items` and `sources`, not Jobs views/RPC.
- `mail-lifeline` creates its Supabase client with server-side `SUPABASE_SERVICE_ROLE_KEY`; it calls `mail_sent_today()` and accesses `profiles`, `feed_items` and `mail_log`.
- `push-lifeline` creates its Supabase client with server-side `SUPABASE_SERVICE_ROLE_KEY`; it accesses `push_subscriptions`, `push_log` and `feed_items`.
- `feed-fetcher` uses server-side `SUPABASE_SERVICE_ROLE_KEY`; it accesses `sources`, `feed_items` and `audit_logs`.

**Compatibility implication:** retain the validation-proven service_role Edge Function access and the curated public-schema app contracts. Do not apply blanket revokes to the service-role functions or to unrelated public tables. The current validation RLS changes are limited to `public.resources`; the production Jobs security remediation remains a separate, unauthorised change.

**Residual limitation:** the repository scan cannot enumerate unknown external API clients, deployed-but-untracked consumers, old mobile builds, third-party integrations, or direct PostgREST consumers. Those remain an explicit production rollout blocker and require a separate owner-approved consumer inventory. Production remains untouched.


## 14. Published-versus-draft anonymous PostgREST row-filter proof — run #62

**Exact candidate branch SHA:** `76269553c85809ac5b1516eb34ca711c1ff5cc45`  
**GitHub Actions run:** [#62 / 46270655637](https://github.com/eduapexia-hub/apexia/actions/runs/46270655637) — **SUCCESS**, all four jobs.

### 14.1 Real HTTP row-filter test

Two synthetic resource fixtures were inserted into `apexia-b2f-validation` only:
- Published fixture: `f0000000-0000-4000-8000-000000000001`.
- Draft fixture: `f0000000-0000-4000-8000-000000000002`.

The GitHub Actions anon PostgREST job queried both IDs using the validation endpoint and public anon key:
- HTTP 200.
- Published fixture returned with `status='published'`.
- Draft fixture was absent from returned rows.

The same job confirmed anonymous SELECT on `m5_stage1_cards` and `m5_stage2_enrichments` returned HTTP 401.

**Cleanup:** both synthetic resource fixtures were deleted after the HTTP job completed. A subsequent SQL count returned `remaining_resources=0` and `remaining_synthetic_fixtures=0`. No Auth users or persistence records were created. Production was not modified; a later read-only metadata/catalog inspection is recorded in Section 15.

This is actual PostgREST proof of the anon published-only policy, not merely a successful empty-table query. Session 36 SQL role-matrix evidence continues to cover student/owner/owner-write cases. Real student/owner Auth-issued JWT HTTP tests remain OPEN.

### 14.2 Full candidate regression rerun on exact SHA

Run #62 reran all four workflow jobs on exact SHA `76269553c85809ac5b1516eb34ca711c1ff5cc45`:
- M5 Python suite: **220/220 passed**, including persistence 9/9.
- M4 feeds/vacancy: **30/30 passed**.
- M3 Life Engine: **189/189 passed**.
- M2B composites: **31/31 passed**; roles: **6/6 passed**.
- `npm ci`, `npm run build`, bundle budget and route/question-bank checks: PASS.
- Static build: 1,300 pages exported; R18 58 typed counts across 728 Jobs pages; 31 subject shards / 51,027 questions / zero duplicate IDs.
- Non-blocking bundle warnings remain for the two admin-only chunks (1,865 KB / 1,864 KB). All checks exit successfully.
- M5 test artifact ID `15313629455`; SHA-256: `40f707d7f87c6c3dc32988ab43f826283cae197eee765aa5b42c4d80b522d928`.
- Build artifact ID `15314231234`; SHA-256: `0c25a25173725afe844db2329e769dca3a07cc75e773dfccf0dbe072373f2438`.

### 14.3 Gate disposition after run #62

- G-09: PARTIAL / OPEN — anon published/draft HTTP filtering and persistence-table denial verified; student/owner JWT and Stage 1/Stage 2 service-role REST write/read-back remain open.
- G-10: PASS — complete candidate regression/build suite passed on exact SHA `7626955`.
- G-11: PARTIAL — continuity and CI improved; trusted backup/restore/rollback and full live lifecycle remain open.
- G-12: NOT COMPLETE — final independent acceptance review remains open.
- G-13: NOT ACCEPTED — separate M5 owner acceptance.
- B2F remains NOT SEALED; B2G remains BLOCKED.


## 15. Production Edge Function, cron and trigger inventory — read-only

A read-only production inventory was performed after the validation tests. No function was deployed, changed, invoked, or reconfigured; no production SQL writes or DDL occurred.

### Deployed Edge Functions

Production lists three ACTIVE functions; validation lists none:
- `feed-fetcher` — version 8; `verify_jwt=false`.
- `mail-lifeline` — version 4; `verify_jwt=false`.
- `push-lifeline` — version 3; `verify_jwt=false`.

Retrieved deployed source for all three functions and compared it byte-for-byte with the corresponding repository files. All three deployed sources exactly match the candidate repository source.

Authentication behaviour in deployed source:
- `feed-fetcher`: checks `x-apexia-key` against `APEXIA_FEED_KEY` before creating/using the service-role client.
- `mail-lifeline`: checks `x-apexia-key` against `APEXIA_FEED_KEY` before its mail modes; uses service_role and calls `mail_sent_today()`.
- `push-lifeline`: `subscribe` and `heartbeat` are intentionally public modes; `test`, `news` and `reengage` require `x-apexia-key`. It uses service_role for subscription and push-log operations.

The public `push-lifeline` subscribe/heartbeat path writes through service_role without a user JWT. This is an intentional public subscription contract in the deployed code, but rate-limiting, endpoint validation and abuse controls were not proven by this read-only source inspection. Preserve the function's required service-role grants; do not blanket-revoke its tables. Record public subscription abuse controls for a separate review.

### Active production cron jobs

Read-only `cron.job` inspection found five active schedules:
- `apexia-feed`: every 30 minutes; invokes `feed-fetcher`.
- `apexia-mail-digest`: daily at 02:30 UTC; invokes `mail-lifeline`.
- `apexia-mail-instant`: minutes 15 and 45 each hour; invokes `mail-lifeline`.
- `apexia-push-news`: minutes 5 and 35 each hour; invokes `push-lifeline`.
- `apexia-push-reengage`: daily at 03:30 UTC; invokes `push-lifeline`.

Only job names, schedules, active flags and function-target booleans were selected; command text and embedded secrets were not retrieved.

### Production trigger catalog

Read-only `information_schema.triggers` inspection confirmed:
- `public.profiles.trg_prevent_profile_role_escalation`: BEFORE INSERT and BEFORE UPDATE.
- `public.syllabus_map.syllabus_map_touch`: BEFORE UPDATE.
- `jobs.job_notices.trg_job_notices_version`: AFTER INSERT, UPDATE and DELETE, calling `jobs.bump_live_version()`.

These catalog checks prove the triggers and cron registrations exist; they do not prove successful recent invocations or end-to-end runtime behaviour. No production data, functions, schedules, ACLs, RLS or settings were changed.


## 16. Production Edge Function invocation logs — read-only, recent 24-hour window

Supabase unified logs were queried read-only for production `function_edge_logs` and `function_logs`:
- `feed-fetcher` v8: **48 requests, all HTTP 200**; average 16,193 ms; maximum 30,917 ms.
- `mail-lifeline` v4: **49 requests, all HTTP 200**; average 2,222 ms; maximum 4,145 ms.
- `push-lifeline` v3: **49 requests, all HTTP 200**; average 2,670 ms; maximum 5,571 ms.
- Runtime function logs for these deployed function IDs contained only `level=log` events in the queried window; no warning/error-level events were returned.

The request pattern is consistent with the five active cron schedules. This proves successful HTTP responses and runtime boot/shutdown events, not successful end-user email/push delivery or complete business-level processing. Feed-fetcher latency (16.2 s average; 30.9 s maximum) is retained as a monitoring baseline.

No production invocation was initiated by this session. The logs were inspected only; production remains unchanged.


## 17. Fresh validation Supabase advisor review — read-only

Security advisor snapshot (observed 2026-11-29 14:15:09 UTC):
- 15 INFO `rls_enabled_no_policy` findings. These are the intentionally deny-by-default internal Jobs tables and service-role-only tables, including Stage 1/Stage 2 persistence, editorial upload/version tables and `push_log`; client grants remain absent.
- One WARN: authenticated users can execute `public.is_owner_admin()` as SECURITY DEFINER. This is the intentional owner-policy helper documented in the production compatibility plan; it is not granted to anon. No anonymous SECURITY DEFINER execution warning was returned.
- The resources authenticated SELECT advisor warning is a multiple-permissive-policy performance finding caused by the preserved owner `FOR ALL` policy overlapping the authenticated published/owner SELECT policy. This is intentional; no policy change was made.

Performance advisor snapshot:
- 24 unindexed foreign-key findings.
- 11 unused-index findings.
- 16 multiple-permissive-policy findings, including the intentional resources owner/public read overlap.
These are recorded as separate performance review items; no index or policy changes were made in Session 37.

No production advisor was queried for this step. Validation only; no schema, data, ACL, RLS or function changes.


## 18. Prepared authenticated JWT and persistence REST integration harness — credential prerequisite

Added `scripts/b2f_postgrest_integration.py` and the optional `validation-auth-postgrest` GitHub Actions job.

The harness is designed to:
- Create random validation-only student and owner Auth users using the Admin API; confirm actual password sign-in and obtain Auth-issued JWTs.
- Verify anon/student see published only; owner sees published and draft.
- Verify student INSERT/UPDATE denial and owner INSERT/UPDATE success over real PostgREST.
- Run the actual `M5SupabasePersister` against Stage 1/Stage 2 tables using service_role; verify write/read-back and idempotent retry.
- Verify service_role cannot UPDATE/DELETE immutable Stage 1/Stage 2 rows.
- Automatically delete temporary resources and Auth users. Because service_role has no Stage 1/Stage 2 DELETE privilege, the script emits exact cleanup SQL for those synthetic persistence rows; the senior will run and verify that cleanup after the test.

GitHub Actions run [#63 / 46272313786](https://github.com/eduapexia-hub/apexia/actions/runs/46272313786) on exact SHA `28ad177ee3085c2582ff835c5f01a9e92e6dec6e` completed SUCCESS:
- Python M5 suite: **220/220 passed**; authenticated integration script `py_compile`: PASS.
- M4 feeds/vacancy: **30/30**; Life Engine: **189/189**; M2B composites: **31/31**; roles: **6/6**.
- Static candidate build, bundle and route checks: PASS.
- Anonymous PostgREST smoke: PASS.
- Authenticated integration job: the test step was **SKIPPED**, because the protected validation service-role secret is not configured. The detection step confirmed the secret is absent without exposing any credential.

### One owner action required

Add a repository Actions secret named exactly:

`APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY`

Its value must be the service-role secret/key from **apexia-b2f-validation only**. Do not use the production project's key and do not paste the key into ChatGPT or commit it to the repository. Add it through GitHub repository Settings → Secrets and variables → Actions → New repository secret.

Once the secret is saved, tell the senior; a new workflow run can be triggered without sharing the credential in chat. This is the only owner action currently needed to unlock real student/owner JWT and Stage 1/Stage 2 service-role REST testing.

No Auth users, resources or persistence rows were created by run #63 because the authenticated integration step was skipped. Production remains untouched.
