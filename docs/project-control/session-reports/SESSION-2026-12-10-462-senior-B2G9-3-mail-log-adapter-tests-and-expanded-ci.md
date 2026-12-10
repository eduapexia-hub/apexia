# Senior Session 462 — B2G-9.3 mail-log adapter extraction and expanded CI

**Date:** 10 December 2026 (IST)  
**Role:** Senior Project Controller  
**Workstream:** M5 → B2 → B2G-9.3  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting HEAD:** `a19a1cde15737ba4258e1d91466beb8f63a9926a`  
**Tested source/workflow HEAD:** `5eb86c61488821dfecafe3b869a7a1e1c32cfd5f`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Disposition:** Mail-log claim/finalization orchestration extracted and covered by fake-client tests; expanded Node + Deno CI PASS on exact tested SHA. B2G-9.3 remains NOT ACCEPTED / NOT SEALED.

## Operating instructions and recovery

Read Library `ApexJobMasterGPT.md` v2.0, archive README and Session 460/461 reports; re-fetched PR #30 and current branch source plus project-control roadmap, blockers, acceptance gates and junior task register. Repository remains `eduapexia-hub/apexia`; PR #30 targets `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09` and is open/draft/unmerged. No junior task was assigned for this senior-owned security-sensitive implementation; no junior work was performed.

## Implementation

1. Extracted the mail-log insert/duplicate/retry/finalization orchestration from `mail-lifeline/index.ts` into `supabase/functions/mail-lifeline/mail-log.ts`, with a narrow client interface and injectable error logger.
2. Preserved the lifecycle rules: new rows are inserted pending; only unique-key collisions proceed to existing-state lookup; only exact failed status is retryable; retry uses a conditional `ref_key + status=failed` update; finalization only changes a still-pending row to sent/failed.
3. Added explicit logging and fail-closed behavior for duplicate-state lookup errors, retry update errors, insert errors, finalization errors and missing/non-pending rows.
4. Added `mail-log.test.ts` with a deterministic fake fluent client. Tests cover new pending insert, sent/pending duplicate suppression, failed retry, concurrent single-winner retry, lookup/insert/retry-update failures, pending-only finalization, finalization error and missing row.
5. Updated `package.json` test command to run both helper and mail-log suites.
6. Expanded `.github/workflows/b2g93-mail-lifecycle.yml` to run the repository B2G-9.2/9.3 truthfulness guard under Node 22 and both Deno lifecycle suites under Deno 2. It has read-only repository permissions and no secrets, DB, provider or deployment access. PR updates trigger the workflow; push trigger remains restricted to the active branch and relevant paths.

## Exact validation

GitHub Actions run **48500203820** completed **SUCCESS** on exact candidate SHA `5eb86c61488821dfecafe3b869a7a1e1c32cfd5f`:
- checkout exact candidate: PASS
- Node 22 setup: PASS
- `npm run check:b2g92-truthfulness`: PASS (repository script reports 61 assertions)
- Deno 2 setup: PASS
- `deno test supabase/functions/mail-lifeline/lifecycle.test.ts supabase/functions/mail-lifeline/mail-log.test.ts`: PASS
- cleanup/completion: PASS

Run: https://github.com/eduapexia-hub/apexia/actions/runs/48500203820

This is a real CI pass for repository truthfulness assertions and pure lifecycle/mail-log orchestration tests. The fake client does not prove Supabase's deployed query execution, RLS/grants, database uniqueness/index configuration or live Edge Function behavior. Node/TypeScript full project typecheck, full build, broad regression suites, browser/device/accessibility and deployed/provider/mailbox tests remain NOT RUN / UNVERIFIED.

## Files changed

- `supabase/functions/mail-lifeline/mail-log.ts` (new)
- `supabase/functions/mail-lifeline/mail-log.test.ts` (new)
- `supabase/functions/mail-lifeline/index.ts` (delegates to extracted orchestration)
- `package.json` (registers both Deno suites)
- `.github/workflows/b2g93-mail-lifecycle.yml` (Node truthfulness + Deno lifecycle tests)

Source/workflow commits:
- `aacb2e2ca55cc23b7853a56a29c445159176a6cf` — extract mail-log operations
- `fb6ea317772263db639553a03c95861525353bae` — integrate extracted module
- `a48109f57322d896a795873871204685c4264ec5` — fake-client tests
- `7251dcbe0088f70907e631b6a9fed26bdd4b0499` — package test script
- `fb90f3480905fe6c553166d724cd4a462ad36da0` — run adapter tests in CI
- `4047831d118db26ab0b37b2466bc08e2af2aab5a` — log duplicate lookup errors
- `297cfcbaec46735d06530247989a6a5552c946d5` — lookup/retry error tests
- `06c36e1889ce6bccf172cfbc1a4ffc059486118e` — add Node truthfulness guard
- `5eb86c61488821dfecafe3b869a7a1e1c32cfd5f` — run expanded gates on PR updates

## Residual blockers and risk

1. **Daily cap:** remains a non-atomic per-invocation count check. Concurrent invocations can race; no transactional reservation/RPC/schema change was made.
2. **Stuck pending:** process crash after claim can leave pending indefinitely; no lease, timeout or recovery job is implemented.
3. **Provider accepted / finalization failed:** row may remain pending; reconciliation/monitoring is absent.
4. **Historical records:** old rows marked sent before provider delivery cannot be safely classified/retried automatically.
5. **Security:** production mail_log grants/RLS and mail_sent_today RPC posture remain as documented by Session 459; no production hardening or staging migration was applied.
6. **Retention and data rights:** no approved retention period/pruning, provider-log propagation, complete account export/deletion or operational data-rights fulfilment evidence.
7. **Runtime/manual gates:** deployed Edge Function, Brevo, mailbox, browser/device, accessibility, privacy and end-to-end behavior remain unverified.

## Status

- F9.3-008 mail-log lifecycle source and fake-client tests: SOURCE CORRECTED; focused CI PASS; deployed/database validation OPEN.
- B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.
- B2G-8.3: separately OPEN / NOT SEALED.
- B2-F G-11: DEFERRED.
- M5: NOT ACCEPTED. M6: CLOSED / NOT ELIGIBLE.
- PR #30: OPEN / DRAFT / UNMERGED.

No database, production data, secrets, deployed function, email provider, mailbox, deployment, merge or PR-close action occurred.

## Next actions

1. Run TypeScript/full build and selected repository regression suites on the exact candidate SHA in a supported CI environment; add them to CI if stable and proportionate.
2. Review the full PR diff for query contract, error handling and security correctness; verify the database unique constraint and deployed schema only through approved read-only inspection.
3. Define stale-pending lease/reconciliation semantics and provider-accepted/finalization-failed operations before implementing recovery.
4. Prepare a separate reviewed design for globally atomic daily-cap reservation; do not change schema/RPC without owner approval.
5. Continue retention, privacy, accessibility, operational request handling and complete export/delete evidence. No seal recommendation until every required gate is evidenced or owner-approved qualification is documented.

No production mutation occurred.


## Final-head reconciliation and CI confirmation

After the Session 462 report and control-centre records were committed, PR #30 was re-fetched at final branch HEAD `165f021175556d2840549bbc3714fa20cd5849b6`. GitHub compare from tested source/workflow SHA `5eb86c61488821dfecafe3b869a7a1e1c32cfd5f` reports 10 commits ahead / 0 behind, and the complete intervening diff contains only project-control documentation and the Session 462 report (no application/source/workflow changes). A second PR-triggered Actions run **48500453846** completed **SUCCESS** on the exact final HEAD `165f021175556d2840549bbc3714fa20cd5849b6`; Node truthfulness guard, Deno setup and both Deno test suites passed. Final PR #30 remains OPEN / DRAFT / UNMERGED. This final-head pass supersedes the need to rely only on the earlier tested code SHA for the current branch. It still does not establish full TypeScript/build/regression or deployed/manual acceptance.


## Full repository and adjacent regression CI result — PASS

Added a second `web-regression` job to the focused workflow. Exact Actions run **48500854617** completed **SUCCESS** on exact candidate/workflow SHA `aead21fd1a34138f0ba5926e7025ba307936638a` (https://github.com/eduapexia-hub/apexia/actions/runs/48500854617). Both jobs passed:

**Mail lifecycle job**
- Node 22 truthfulness/local-data guard: PASS, 61 assertions.
- Deno 2 lifecycle + mail-log fake-client tests: PASS, 16 passed / 0 failed.

**Web regression job**
- `npm ci`: PASS using the committed lockfile.
- `npx tsc --noEmit`: PASS.
- `npm run build`: PASS. Next compiled successfully (26.9s), generated 1,300/1,300 static pages and exported 2/2; B2G-1 snapshot manifest, 138-number/11-identity consistency check, performance guard, R18 (60 typed counts / 728 Jobs pages), gallery exclusion and editable-reasoning export (88/88 URLs; 85 deep lessons field-verified and 3 legacy/baseline routes parity-checked) all passed.
- B2G-8.3 service-worker regression: 6/6 passed.
- B2G-8.4 network UX regression: 28/28 passed.
- B2G-8.4 admin editor regression: 16/16 passed.
- B2G-8.5 installability/accessibility source regression: 10/10 passed.
- B2G-8.6 static artifact audit regression: 2/2 passed.

These are repository build/source regression gates. They do not establish real-browser/device or assistive-technology behaviour, deployed Supabase query/RLS/ACL posture, provider delivery, global daily-cap concurrency, stale-pending recovery, retention or complete export/delete. The build job emitted Node action deprecation warnings from actions/checkout@v4 and actions/setup-node@v4; no test/build failure resulted. No production deployment or data mutation occurred.

## Final source/workflow position

The exact code/workflow SHA tested above is `aead21fd1a34138f0ba5926e7025ba307936638a`. Final branch/PR head after project-control report/index synchronization is tracked in GitHub and remains PR #30 OPEN / DRAFT / UNMERGED. Any later report/control-only commits do not alter the tested application source; do not claim a different SHA was built unless another run proves it.


## Supabase JS builder test and exact full-CI confirmation

A real Supabase JS query-builder test suite was added using the same pinned `@supabase/supabase-js@2.109.0` package version as the deployed function import. The Deno workflow installs the committed npm lockfile before running the suite. The first two attempts exposed runner dependency-resolution issues (missing Deno npm node_modules, then missing `@types/node` for the esm.sh type graph); the final test uses the pinned npm package after `npm ci` in the mail job.

Final exact push run **48502085319** completed **SUCCESS** at candidate SHA `3d5a97846c29b759a33e50bef0651214552b766b` (https://github.com/eduapexia-hub/apexia/actions/runs/48502085319):
- Node repository truthfulness guard: 61 assertions PASS.
- Deno lifecycle + fake-client + real Supabase JS query-builder tests: **19 passed / 0 failed**.
- `npm ci`, `npx tsc --noEmit`, `npm run build`: PASS.
- Next compile: 19.5s; static pages: 1,300/1,300; export: 2/2.
- Build assertions: B2G-1 snapshot manifest, numeric/performance checks, R18 (60 typed counts in 728 Jobs pages), gallery exclusion and editable reasoning export (88/88 URLs; 85 deep lessons and 3 legacy/baseline parity checks): PASS.
- B2G-8.3 service-worker: 6/6; B2G-8.4 network UX: 28/28; B2G-8.4 admin editors: 16/16; B2G-8.5 installability: 10/10; B2G-8.6 static audit: 2/2.

## Read-only production Supabase inspection — material blockers confirmed

Inspected the active `apexia Project` through catalog/schema metadata and the Edge Function read API only. No user mail addresses, message contents or row-level mail data were queried.

- Production `mail_log`: RLS enabled; no policies; unique constraint `mail_log_ref_key_key` on `ref_key`; `status` is NOT NULL with default `'sent'`; no status check constraint. The table grants all listed table privileges (DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE) to both `anon` and `authenticated`, as well as service_role. With no RLS policies, direct row access is currently policy-blocked, but broad grants are still an unnecessary least-privilege exposure and remain a hardening blocker.
- Production `public.mail_sent_today()`: `SECURITY DEFINER`, `search_path=public`, and EXECUTE privilege is true for `anon`, `authenticated` and `service_role`. It returns an aggregate count of sent rows. Supabase security issues also flags this function as publicly executable and the mail_log table as RLS-enabled-with-no-policy.
- Deployed Edge Function `mail-lifeline`: ACTIVE version 4, `verify_jwt=false`, guarded by the function's shared header secret. Retrieved deployed source confirms old behavior: daily count RPC error/malformed data is not distinguished (non-number becomes zero); instant/digest rows are inserted without explicit status before provider send; the table default marks those rows sent before provider acceptance; failures are not transitioned to failed. The Session 461/462 source correction is NOT deployed.
- Supabase migration listing for the active production project returned an empty array. The repo has migration files, including the B2F schema reconstruction and staging-only security remediation; migration-state reconciliation is required before any production DDL can be safely considered.
- The separate `apexia-b2f-validation` project is INACTIVE, so it cannot presently serve as a live validation target. The B2F staging security migration is not evidence of production hardening and was not applied to production.

The repository contains `20261128184501_b2f_staging_security_remediation_20261128.sql`, which proposes restrictive table grants, owner-only read policy and an invoker-scoped count RPC for validation. It is staging-specific and includes assumptions such as owner-role checks; it must not be copied/applied to production without project-specific schema, authorization and migration-state review. No production changes were made.

## Updated closure assessment

Automated source/build gates are now PASS, including tests against the actual Supabase JS query builder. B2G-9.3 remains NOT ACCEPTED / NOT SEALED because production is still running the old Edge Function and has unresolved mail-log grants/RLS/RPC exposure, migration history reconciliation, atomic cap reservation, stale pending/provider reconciliation, retention and data-rights/export-delete. No deployment, SQL, migration, grant, policy, function or data mutation was performed.
