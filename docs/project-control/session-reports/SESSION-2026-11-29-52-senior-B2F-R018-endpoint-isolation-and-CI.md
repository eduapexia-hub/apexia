# Senior Session 52 — R-018 browser endpoint isolation and exact-SHA regression

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior project controller / developer
- **Task:** Continue B2F-F from Session 51; remove the validation-preview-to-production push endpoint risk, verify the validation database state, run exact-SHA security and regression checks, and reconcile the handover records.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/b2f-r018-hardening-2026-11-29`
- **Starting branch HEAD:** `4ccc203d6e04ec8a4358bee8fd7ac72200745e8f`
- **Initial application/test candidate SHA:** `5f97146164e83d65f48739f618c4305a6236cab4`
- **Final application/test candidate SHA:** `de537bdebf8800f3d53b9a7f5551573767050b79`
- **PR #13:** OPEN / DRAFT / UNMERGED; stacked on PR #12.
- **PR #12:** OPEN / DRAFT / UNMERGED; stacked on PR #11.
- **PR #11:** OPEN / DRAFT / UNMERGED.
- **Supabase validation project:** `apexia-b2f-validation`, ref `pvrkpqtajiitmogvorwz`, PostgreSQL 17.12.
- **Production project:** `grpljrehqhauydoxvgwx`; not queried or modified in this session.

## 1. Context recovered

Read the Library master protocol `ApexJobMasterGPT.md` Version 2.0, Session 51, the session archive index, CURRENT_STATE, ACCEPTANCE_GATES, BLOCKERS, WORK_REGISTER, MASTER_ROADMAP, SESSION_LOG, the no-cost backup/restore runbook, and the relevant R-018 source, migrations, workflows and test files.

The previous session's exact cleanup was independently rechecked before new work:
- The three approved Stage 1 fixture hashes match **0** rows in `m5_stage1_cards`.
- Their matching Stage 2 rows match **0** rows in `m5_stage2_enrichments`.
- `m5_stage1_immutable` and `m5_stage2_append_only` are both enabled (`tgenabled='O'`).

No cleanup was repeated.

## 2. R-018 source correction

The Session 51 blocker was confirmed: `app/push/client.ts` hardcoded the production Supabase function URL. A validation preview could therefore have sent push subscribe/heartbeat/unsubscribe requests to production if the R-018 feature flag were enabled.

Committed source-only correction on PR #13:
- Added `app/push/endpoint.ts` with an exact environment-to-project allowlist:
  - `production` resolves only to the production project ref.
  - `validation` resolves only to `pvrkpqtajiitmogvorwz`.
  - Unknown environment, missing value, malformed URL, wrong host, wrong path, non-HTTPS, credentials, port, query or fragment all resolve to `null`.
- Removed the hardcoded production function URL from `app/push/client.ts`. It now resolves `NEXT_PUBLIC_PUSH_FUNCTION_URL` only when `NEXT_PUBLIC_APEXIA_ENV` matches the exact expected project. There is no production fallback.
- `disablePushNotifications` returns without making a network request when the endpoint is unavailable.
- `app/push/PushSetup.tsx` suppresses heartbeat, subscribe UI and requests when the endpoint is unresolved.
- Added explicit environment configuration guidance to `.env.example`.
- Updated the candidate build workflow to compile with the validation project URL and validation push endpoint.
- Expanded the push-security workflow path filters and added automated environment-isolation tests.

The tests prove:
- Validation URL is accepted for validation.
- Production URL is rejected for validation.
- Production URL is accepted only for production.
- Validation URL is rejected for production.
- Missing endpoint/environment, HTTP, and query-bearing URLs fail closed.

`R018_PUSH_ENABLED` remains **false**. The new flow remains disabled.

## 3. Exact-SHA CI and build evidence

### Push security — run #82

GitHub Actions run `46287619756` on exact SHA `5f97146164e83d65f48739f618c4305a6236cab4` completed **SUCCESS**:
- Deno security and endpoint-isolation suite: **14 passed, 0 failed**.
- Edge Function type-check: PASS.

### M5 candidate regression/build — run #89

GitHub Actions run `46287619733` on exact SHA `5f97146164e83d65f48739f618c4305a6236cab4`:
- Python M5 reader suite: **227/227 passed**.
- M4 feeds/vacancy-detail tests: **30/30 passed**.
- M3 Life Engine regressions: **189/189 passed**.
- M2B composite break-it checks: **31/31 caught**.
- Roles regression: **6/6 passed**.
- Anonymous PostgREST smoke: PASS; resources endpoint HTTP 200; Stage 1 and Stage 2 anonymous SELECT denied with HTTP 401.
- Full Next.js candidate build: PASS; 1,300 static pages generated.
- `assert-numbers`, `assert-perf`, `assert-r18`, gallery gate and 595-file preserved-lesson source lock: PASS.
- Bundle budget script: PASS (two existing admin-only chunk warnings remain).
- Static route and question-bank checks: PASS; 31 subjects, 51,027 questions, 51,027 unique IDs, zero duplicates.
- Authenticated JWT/Stage 1/Stage 2 integration job: intentionally SKIPPED on the R-018 branch to avoid creating additional immutable fixtures. Prior run #65 remains the authenticated integration evidence; the Session 51 cleanup postconditions have since been rechecked independently.

Cloudflare Pages check `141425112367` completed **SUCCESS** on exact SHA `5f97146164e83d65f48739f618c4305a6236cab4`: [commit preview](https://4678c81b.apexiawb.pages.dev) and [branch preview](https://senior-b2f-r018-hardening-20.apexiawb.pages.dev). This is preview only, not production. A separate manual browser-interaction smoke test was not completed because the preview could not be opened through the available read-only fetch.

## 4. Validation database recheck

Read-only checks were performed only against `pvrkpqtajiitmogvorwz`:
- Migration ledger contains 11 migrations, including `20261129161814_r018_push_rate_limits_validation`.
- `public.push_rate_limits` exists, is owned by `postgres`, has RLS enabled, and currently contains 0 rows.
- Direct SELECT privileges on `push_rate_limits` are false for anon, authenticated and service_role.
- `public.consume_push_rate_limit(text,integer,integer)` exists, is SECURITY DEFINER, owned by `postgres`, and pins `search_path=public, pg_temp`.
- RPC EXECUTE is false for anon and authenticated and true for service_role.
- The exact Session 51 Stage 1/Stage 2 fixture counts remain 0/0; both immutability triggers remain enabled.
- No Edge Functions are currently deployed to the validation project.

The current validation security advisor reports 16 intentional RLS-enabled/no-policy INFO findings (including the service-only rate-limit table) and one existing authenticated SECURITY DEFINER warning for `is_owner_admin()`. No advisor remediation was performed in this session.

## 5. Actions deliberately not performed

- No production project query or modification.
- No Supabase migration, DDL, DML, Auth, Storage, ACL or RLS change.
- No Edge Function deployment or invocation.
- No secret/configuration changes.
- No feature-flag enablement.
- No PR merge, production deployment, paid resource or new Supabase project.
- No hostile-header request to the hosted Edge Function; that probe remains separately approval-gated.

## 6. Gate status

- **G-09: PASS for the defined validation persistence/JWT/PostgREST/fixture-cleanup scope.** Authenticated run #65 and exact fixture cleanup are prior evidence; this session independently rechecked the 0/0 rows and trigger states.
- **G-10: PASS for the exact candidate source/build/regression scope** on `5f97146164e83d65f48739f618c4305a6236cab4` (run #89 plus run #82). Cloudflare branch-preview check remained in progress at report time.
- **G-11: PARTIAL / OPEN.** No trusted encrypted production application-schema backup/off-site copy or isolated PostgreSQL 17 restore/rollback drill; external/legacy consumer inventory, full lifecycle/monitoring and consented end-user delivery evidence remain outstanding. The runbook is a procedure, not a completed backup. Production remains untouched.
- **G-12: COMPLETE for the independent risk-disclosure report deliverable only.** This does not pass other gates or accept M5.
- **G-13: NOT ACCEPTED.** The authoritative O1–O7 checklist wording and owner decisions were not found in the repository or Library. No criteria have been invented or waived.

**R-018 remains OPEN** despite the source endpoint correction and passing automated tests. Hosted validation integration, validation-only function deployment, trusted `cf-connecting-ip` ingress provenance and the separately approved hostile-header probe remain outstanding.

**B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.**

## 7. Next actions

1. Obtain separate explicit owner approval before deploying `push-lifeline` to the validation project and running the bounded hostile-header/hosted integration probe. Keep production excluded and the feature flag false.
2. Complete G-11's encrypted production backup and isolated PostgreSQL 17 restore/rollback only through an authorised trusted-computer operator and the documented runbook; keep dumps and credentials out of GitHub/chat.
3. Complete external/legacy consumer inventory, lifecycle/monitoring evidence and a consented real delivery test.
4. Recover the authoritative O1–O7 owner checklist and record each explicit owner decision; do not self-accept M5.
5. Complete an independent final B2F gate review. Do not merge the stacked draft PRs or begin B2G without the required approvals and acceptance evidence.

## 8. Handover

Continue from PR #13 branch `senior/b2f-r018-hardening-2026-11-29`. The application/test candidate SHA is `5f97146164e83d65f48739f618c4305a6236cab4`; this session's project-control/report commit is the commit that adds this report and updates the relay records.

Relevant runs:
- Push security #82: https://github.com/eduapexia-hub/apexia/actions/runs/46287619756
- M5 candidate #89: https://github.com/eduapexia-hub/apexia/actions/runs/46287619733
- PR #13: https://github.com/eduapexia-hub/apexia/pull/13

Production remains untouched. Do not repeat the already-passed exact fixture cleanup, validation migration or the exact-SHA CI runs unless a later source change requires it.


## 9. Final source review and exact-candidate follow-up — 2026-11-29

The first endpoint correction was followed by an additional source review of the actual Cloudflare branch-preview origin. That review found that the Edge Function still had a production-only CORS origin and hardcoded production notification links. Both are now environment-scoped.

### Final source changes on `de537bdebf8800f3d53b9a7f5551573767050b79`

- `app/push/endpoint.ts` now verifies three things before returning a push URL: explicit build environment, exact Supabase project ref, and the browser's actual `window.location.origin`. A validation preview cannot call production even if production build variables are accidentally copied into the preview.
- `app/push/client.ts` exports `getPushFunctionUrl()`; unsubscribe uses the same runtime-validated URL.
- `app/push/PushSetup.tsx` resolves the endpoint at runtime before showing the prompt or sending heartbeat/subscribe requests.
- `supabase/functions/push-lifeline/security.ts` now has an exact `PUSH_APP_ORIGINS` allowlist and `resolvePushAppOrigin()`. Validation origin is `https://senior-b2f-r018-hardening-20.apexiawb.pages.dev`; production origin is `https://apexiawb.pages.dev`.
- `supabase/functions/push-lifeline/index.ts` reads `APEXIA_APP_ENV` and `APEXIA_APP_ORIGIN`. CORS and notification links use only the matching environment origin. Missing/mismatched configuration rejects browser CORS; privileged send modes return 503 when the app origin is unavailable.
- Added `supabase/functions/.env.example` documenting the non-secret environment pair. Actual Supabase Edge Function environment/secret values were not changed or verified through the connected tools; they must be checked before validation deployment.
- `R018_PUSH_ENABLED` remains **false**.

### Final exact-SHA evidence

- Push security run #91 `46288667750` and run #92 `46288672356`: **15 passed, 0 failed**, Edge Function type-check PASS, on the final source branch.
- M5 candidate run #95 `46288672363` on exact SHA `de537bdebf8800f3d53b9a7f5551573767050b79`: **227/227** Python M5 tests; M4 **30/30**; M3 **189/189**; M2B **31/31** break-its caught; roles **6/6**; anonymous PostgREST PASS; full Next.js build PASS; **1,300/1,300** static pages; 58 R-018 typed-count assertions; 595-file preserved-lesson source lock; bundle budget, route and question-bank checks PASS; 31 subjects, 51,027 unique questions, zero duplicate IDs.
- Cloudflare Pages check `141427804600`: **SUCCESS / Deployed successfully** on exact SHA `de537bdebf8800f3d53b9a7f5551573767050b79`. [Commit preview](https://45809ef8.apexiawb.pages.dev); [branch preview](https://senior-b2f-r018-hardening-20.apexiawb.pages.dev). Preview only, not production. A manual browser interaction smoke test was not completed because the preview could not be opened through the available read-only fetch.
- Intermediate candidate commits `a0efbf9` and `ac27ed2` had build failures (a stale `PUSH_FN` reference, then a missing re-export). Both were corrected; do not use those intermediate commits as acceptance evidence. Final candidate `de537bdebf8800f3d53b9a7f5551573767050b79` passed run #95.

### Updated acceptance and remaining boundaries

- **G-09 PASS** for defined validation persistence/JWT/PostgREST/fixture-cleanup scope. Prior authenticated run #65 remains the authenticated integration evidence; this final R-018 branch intentionally skips the fixture-creating authenticated job.
- **G-10 PASS** for exact final candidate `de537bdebf8800f3d53b9a7f5551573767050b79` (run #95, push-security #91/#92, Cloudflare check `141427804600`).
- **G-11 PARTIAL / OPEN:** no trusted encrypted production application-schema backup/off-site copy or isolated PostgreSQL 17 restore/rollback drill; external/legacy consumer inventory, lifecycle/monitoring and consented end-user delivery remain outstanding. The runbook is still a procedure, not completed evidence. Production remains untouched.
- **G-12 COMPLETE** for the independent risk-disclosure report deliverable only.
- **G-13 NOT ACCEPTED:** authoritative O1–O7 wording and owner decisions remain unavailable in accessible repository/Library records.
- **R-018 remains OPEN** until the validation Edge Function is separately approved/deployed, the required validation Edge Function environment/secrets are verified, hosted subscribe/heartbeat/unsubscribe integration is tested, and trusted `cf-connecting-ip` provenance/hostile-header behavior is proven. No function deployment or hosted probe was performed.
- **B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.**

Next owner action: separately approve the validation-only Edge Function deployment and bounded hosted/hostile-header probe. Keep production excluded and the feature flag false. G-11 production backup remains a separate owner-authorized trusted-computer operation; G-13 still needs the authoritative checklist.
