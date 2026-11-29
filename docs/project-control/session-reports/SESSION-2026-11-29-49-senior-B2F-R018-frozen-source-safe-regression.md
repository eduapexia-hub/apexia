# Senior Session 49 — B2F R-018 frozen-source-safe migration and full regression

**Date:** 2026-11-29 (Asia/Kolkata)  
**Role:** Senior Project Controller / Developer  
**Owner instruction:** Continue remaining B2F work; keep production untouched and owner intervention nominal.  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2f-r018-hardening-2026-11-29`  
**Starting head:** `31db41a8439841cccf89ec8230314cc24042581d`  
**Application-source commit:** `37efdee2183d6b81c1791d57314b57bbb80d8953`  
**Latest workflow-path commit / branch head before this report:** `aed99ef541e6124f6757bd72138ec47f011a890c`  
**PR #13:** OPEN / DRAFT / UNMERGED, stacked on PR #12.  
**PR #12:** OPEN / DRAFT / UNMERGED.

## 1. Build failure diagnosis

- The first full candidate build on the Notifications UI candidate failed after Next.js compilation and export had succeeded.
- Exact failing guard: `scripts/assert-preserved-lesson-source.mjs`.
- It rejected modifications to `components/PushSetup.tsx` and `lib/push.ts` because those files are within the frozen 595-file source lock used to protect preserved production lesson artifacts.
- This is an intentional fail-closed control. Updating the lock or weakening the script would risk allowing preserved lesson overlays to conceal changed source; neither was done.

## 2. Corrective source migration

- Restored `components/PushSetup.tsx` and `lib/push.ts` byte-for-byte to the parent B2F baseline. Their Git blob SHAs match the parent branch exactly.
- Moved the R-018 client implementation into:
  - `app/push/PushSetup.tsx`
  - `app/push/client.ts`
  - `app/push/config.ts`
- Updated `app/layout.tsx` to select the legacy push component while R-018 is disabled and the R-018 component only when enabled.
- Updated `app/notifications/page.tsx` to use the new client helper and render the opt-out control only when enabled.
- Set `R018_PUSH_ENABLED = false` as a hard-off gate. It must remain false until the matching Edge Function is deployed to validation and integration-verified. No Cloudflare environment flag or production setting was changed.
- Updated M5 regression workflow path filters to include `app/push/**` and `app/layout.tsx`. Added a branch-specific skip for the fixture-creating authenticated Stage 1/Stage 2 integration job on this R-018 PR because the exact integration already passed and repeated UI-only iterations would accumulate immutable fixture rows. Other PRs retain the integration job.
- No lock hashes, protected lesson source, generator or preservation script were changed.

## 3. Verification

### Full M5/M4 candidate run

- GitHub Actions run #70: `46284724965`, candidate source SHA `37efdee2183d6b81c1791d57314b57bbb80d8953`.
- **PASS**:
  - Offline M5 reader suite: **227 tests, 0 failures**.
  - M4 feeds/CSV/RSS/vacancy-detail regressions.
  - M3 Life Engine regressions carried through M4.
  - M2B composite and role regressions.
  - Anonymous PostgREST public resources and private persistence denial checks.
  - Full Next.js static build and integrated assertions.
  - R-018 typed count assertion: 58 typed counts in 728 Jobs pages, all NUMBERS values.
  - Gallery gate: PASS.
  - Frozen lesson source lock: **595 files verified**.
  - Client bundle budget script: PASS. Existing admin bundle warning remains (~1.86 MB); warning did not fail the configured gate.
  - Static route and question-bank integrity: PASS.
  - Question bank: 31 subjects, 51,027 entries, 51,027 unique IDs, zero duplicates.
- Full build artifact uploaded by run #70; candidate-build job completed successfully.

### Push security tests

- GitHub Actions run #61: `46284876219`, current head `aed99ef...`.
- **PASS**: 9/9 Deno security tests and Edge Function type-check.

### Final workflow-only head recheck

- Run #71: `46284876274`, head `aed99ef541e6124f6757bd72138ec47f011a890c`.
- M5 227-test suite, M4 regressions and anonymous PostgREST job passed; authenticated PostgREST job intentionally skipped on this branch to avoid creating further synthetic Stage 1/2 fixtures.
- Candidate build was IN_PROGRESS when this report was prepared. The only difference between the run #70 application source and this head is workflow path-filter coverage; run #70 already passed on the same application source.
- Cloudflare Pages branch-preview check on `aed99ef...` was also IN_PROGRESS at report time. No production deploy.

## 4. Validation integration and fixture cleanup status

- Full validation JWT/Stage 1/Stage 2 PostgREST integration passed on run #69: `46284410643`.
- It verified student JWT INSERT denial, student UPDATE blocked/read-back unchanged, owner JWT INSERT/UPDATE, service-role Stage 1/Stage 2 write/read-back and idempotent retry, and REST UPDATE/DELETE denial with immutable read-back preserved.
- It created three exact synthetic fixture pairs in validation project `pvrkpqtajiitmogvorwz`. Read-only SQL verification found exactly one matching Stage 1 row and one matching Stage 2 row for each key. Both immutability triggers were enabled (`tgenabled='O'`). Resource/Auth fixture cleanup was verified by CI.
- Exact pending cleanup keys:
  1. `72118987ac2a605e39bac7309310076c310f81db17aa0f0ab1cd34089d0c54e5`
  2. `d264ad9b21ba91579f93b6a28ef60a5bf5d6f83eb04602a9ea15cd23f052d5e5`
  3. `b2a09253204b93eb6de89f6cb30bbc3198dc77644e470cf8dbb2e4f5fe339816`
- Explicit owner approval was requested for a narrowly scoped validation-only transaction: disable only `m5_stage1_immutable` and `m5_stage2_append_only`, delete only these three exact Stage 1/Stage 2 pairs, re-enable both triggers, then verify zero matching rows and both triggers enabled.
- No Stage 1/Stage 2 fixture cleanup was executed in this session. Do not proceed without the explicit approval.

## 5. R-018 / production boundary

- Validation-only rate-limit migration `20261129161814_r018_push_rate_limits_validation_20261129` remains applied and verified from Session 47. No DB schema changes in Session 49.
- No Edge Function deployed or invoked.
- Trusted `cf-connecting-ip` ingress provenance remains OPEN; official Supabase documentation reviewed does not conclusively prove caller-supplied values are overwritten at hosted ingress. Do not add XFF/X-Real-IP fallback.
- New R-018 UI remains hard-disabled; existing legacy push behavior remains selected.
- Production Supabase project `grpljrehqhauydoxvgwx` was not queried or modified. No production deployment or merge.

## 6. Gate disposition and remaining work

- R-018 validation rate-limit DB migration / ACL / concurrency: PASS (validation only).
- Bounded 8 KiB streaming body protection, Deno 9/9 and Edge Function type-check: PASS.
- User-facing unsubscribe control: implemented in candidate but hard-disabled pending backend rollout and integration.
- G-09: prior JWT/PostgREST behavior passed; current rerun's three Stage 1/2 fixture pairs remain pending cleanup, so current rerun is not fully clean.
- G-10: full M5/M4 regression/build PASS on application candidate `37efdee...` / run #70. Run #71 rechecks workflow-only head.
- G-11: PARTIAL / OPEN — backup/restore drill, external consumer inventory, monitoring/lifecycle and real student-delivery evidence outstanding.
- G-12: COMPLETE for independent risk-report deliverable only.
- G-13: NOT ACCEPTED — O1–O7 owner decisions and explicit M5 acceptance remain pending.
- Trusted-IP ingress and hosted Edge Function integration remain OPEN.
- **B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.**

## 7. Next actions

1. Finish run #71 and confirm the current branch-head candidate build. Check Cloudflare Pages preview result; if it remains unresolved/fails, inspect its dashboard build log before claiming preview success.
2. Await explicit owner approval for the three exact validation-only Stage 1/2 fixture pairs. If approved, execute only the stated narrow cleanup transaction and independently verify zero rows and both triggers enabled.
3. Obtain separate explicit owner approval before deploying/invoking any disposable validation-only ingress probe or the R-018 Edge Function. First establish trusted-IP ingress provenance.
4. Add/complete mocked or hosted Edge Function integration covering RPC failure fail-closed, missing IP, ownership/key mismatch, subscribe conflict, heartbeat, unsubscribe, CORS and outbound endpoint revalidation.
5. Complete G-11 with trusted backup/restore evidence, external consumer inventory, monitoring/lifecycle and real delivery evidence.
6. Locate the authoritative G-13 O1–O7 decision list, obtain owner decisions and explicit M5 acceptance. Do not infer/waive them.
7. Only when every B2F gate is evidenced and owner-accepted may PRs be marked ready/merged and B2G unblocked.

**Handover:** Continue on branch `senior/b2f-r018-hardening-2026-11-29`. Current branch head before this report was `aed99ef541e6124f6757bd72138ec47f011a890c`. No merge/deploy authority is granted.


## Session 49 close-out addendum — 2026-11-29

- Run #71 (`46284876274`) completed successfully on workflow-only head `aed99ef541e6124f6757bd72138ec47f011a890c`: 227/227 offline M5 tests, M4 regressions, anonymous PostgREST and full candidate build passed. Run #70 on source SHA `37efdee...` had already passed the same candidate build, 595-file source lock, bundle, route, R-018 count, gallery and bank checks.
- Push security run #61 (`46284876219`) passed 9/9 Deno tests and Edge Function type-check on `aed99ef...`.
- The branch then advanced to `f3a2f8cd978df315a0d2b574e773ee452d8b5395` through documentation-only Session 49 records. Runs #72 and #73 are rechecking the cumulative PR diff; their authenticated fixture-creating job is skipped on this R-018 branch. At addendum time, #72/#73 were still in progress.
- Cloudflare Pages preview on `aed99ef...` remained IN_PROGRESS; do not claim it passed until its check completes.
- The three exact validation-only Stage 1/2 fixture pairs remain pending explicit owner cleanup approval. Trusted-IP ingress, hosted function integration, G-11 and G-13 remain open. B2F NOT SEALED; B2G BLOCKED; production untouched.


## Session 49 final preview addendum — 2026-11-29

- Cloudflare Pages check on source/workflow head `aed99ef541e6124f6757bd72138ec47f011a890c` completed **SUCCESS**. Branch preview: https://senior-b2f-r018-hardening-20.apexiawb.pages.dev. This is a branch preview only; no production deployment or domain promotion occurred.
- Full GitHub candidate build/regression on `aed99ef...` completed PASS in run #71 (`46284876274`); push security run #61 (`46284876219`) passed 9/9 Deno tests and Edge Function type-check. Documentation-only commits afterward are not application-source changes.
- The preview does not enable R-018: `R018_PUSH_ENABLED=false` remains hard-off. Existing legacy push setup remains selected until the matching Edge Function is validation-deployed and integration-verified.
- Three exact validation-only Stage 1/2 fixture pairs still await explicit owner cleanup approval. Trusted-IP ingress, hosted function integration, G-11 backup/restore/consumer/monitoring/delivery, and G-13 O1–O7 owner decisions remain open. B2F NOT SEALED; B2G BLOCKED; production untouched.


## Session 49 R-018 unit-test addendum — latest candidate `c7d2691`

- Extracted `enforcePublicRateLimit()` from the Edge Function handler into `security.ts` with an injected consume-RPC callback. This preserves runtime behavior while allowing direct deterministic tests.
- Added four tests: missing trusted-IP header fails closed without RPC; returned or thrown RPC failure fails closed with 503; denied bucket returns 429 and stops; shared + heartbeat buckets use distinct hashes and limits (120 / 60 over 600 seconds).
- Push-security runs #66/#67 (`46285352245` / `46285357421`) pass **13/13 Deno tests** and Edge Function type-check on `c7d2691...`.
- Run #76 (`46285357428`) on `c7d2691...`: 227 M5 tests, M4 regression and anonymous PostgREST pass; full candidate build was IN_PROGRESS at this addendum. Cloudflare Pages preview for this commit was also IN_PROGRESS. Earlier candidate run #71 passed the full build; no Edge Function deployed or invoked.
- No DB changes in this addendum. Three exact validation Stage 1/2 fixture pairs remain pending owner-approved cleanup. Trusted-IP ingress provenance, hosted integration, G-11 and G-13 remain open. **B2F NOT SEALED; B2G BLOCKED.**
