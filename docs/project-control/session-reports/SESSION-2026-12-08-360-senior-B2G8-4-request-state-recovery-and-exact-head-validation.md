# Senior Session 360 — B2G-8.4 request-state recovery and exact-head validation

**Date:** 2026-12-08  
**Workstream:** M5 → B2 → B2G-8.4  
**Disposition:** BOUNDED IMPLEMENTATION + AUTOMATED EXACT-HEAD VALIDATION PASS; **NOT SEALED**  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g84-network-status-live-region-2026-12-08`  
**Exact tested HEAD:** `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa`  
**PR:** [#23](https://github.com/eduapexia-hub/apexia/pull/23) — OPEN / DRAFT / UNMERGED  
**Base:** `senior/b2g85-device-accessibility-validation-2026-12-08` at `91c426a2429e444b7ff44991d7ee32695f289ca5`

## 1. Relay recovery and governing constraints

- Re-read Library `ApexjobmasterGPT.md` and recovered Sessions 357, 358 and 359 plus the B2G-8.4 contract, CURRENT_STATE, BLOCKERS, PR #23 and exact source branch.
- Continued only B2G-8.4 under M5. B2-F G-11 remains DEFERRED.
- B2G-8.3 remains the accepted-with-qualifications network-only safety interlock; the worker still performs no Cache Storage reads/writes and offline content is not promised.
- PR #23 remains draft and unmerged. No production deployment, Cloudflare control, database/schema/RLS/auth, push secret, billing or paid-service change was made.

## 2. Implementation and corrections in this continuation

1. **Source-contract test correction — commit `d80ef64dc0980259f7e87988a34b905fa93bcf31`.** Adjusted the LiveBoard sessionStorage assertion to accept the JSX HTML entity `&apos;` as well as a literal apostrophe. This corrected a test expectation; it did not change application behavior.
2. **TypeScript nullability correction — commit `ddfb030ec12d261b4ae2d55e0f7a4c717a9751ea`.** `DbExamExtras` now returns explicit loading/error UI before dereferencing a nullable ExamHub result. This fixed seven TS18047 diagnostics.
3. **Daily quiz date stability — commit `0c3b04813c4db32a0bb3daabf3b1a1376a8056ab`.** The IST day key and display label are captured once for the mounted quiz session. Retrying the sampler after midnight therefore retains the original date's deterministic set rather than silently switching dates.
4. **Onboarding local/cloud distinction — same commit.** The local profile and follows are saved first. The Supabase upsert response is now inspected instead of treating a resolved response with an `error` field as success. The user sees whether the account sync request succeeded, was not attempted because no signed-in user was available, or failed. The entered profile remains in component state; the finish action is guarded against duplicate submissions while saving.
5. **Regression assertions — commit `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa`.** Expanded the daily-quiz date/retry assertion and added onboarding local-save versus remote-sync assertions. The focused suite now contains 17 tests.

Earlier work on the branch remains in scope: truthful PWA offline status/live-region semantics; practice copy correction; daily quiz, resources, live exam/test and shared DB section error/retry states; syllabus and BlueprintInspector retry; LearnJourney retry; LiveBoard fallback/session-snapshot provenance; strict livepool read error propagation; LiveStrips strict reads.

## 3. Exact-head CI evidence

GitHub Actions run [48118871169](https://github.com/eduapexia-hub/apexia/actions/runs/48118871169), run number 56, event `push`, tested head SHA `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa`, conclusion **SUCCESS**.

- Locked dependency installation: PASS.
- `npm run test:b2g84-network-ux`: **17/17 PASS**.
- `npx tsc --noEmit`: PASS.
- `npm run build`: PASS.
- Next.js production build compiled successfully and generated **1,300/1,300** static pages.
- Repository assertions passed, including B2G-1 snapshot manifest (10 artifacts match exact committed Git blob hashes), performance assertion, learning-topic index, R18, gallery gate and editable-reasoning export.
- Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`; the manifest hash check does not prove atomic snapshot generation.
- `npm ci` reported **8 dependency vulnerabilities (1 moderate, 7 high)**. This was not remediated in this bounded B2G-8.4 change; it should be triaged separately rather than applying unreviewed dependency upgrades.

## 4. Remaining 8.4 acceptance gaps

- Complete the nested child/form and route-local request inventory, including stale-data labeling after a failed refresh, input preservation, duplicate-submit/mutation guards, focus return and busy/status announcements.
- Push subscription and heartbeat failures remain separate from page connectivity and are not falsely reported as successful; operation-specific user feedback/retry still needs a final contract-by-contract review.
- Browser-confirmed service-worker update/waiting/activation/multi-tab behavior has source-level handling and static assertions only; no browser lifecycle test has been performed.
- Native Bengali/Hindi review of user-facing copy remains outstanding.
- Static source-contract tests are not React/component or end-to-end tests. No live Supabase/API fault injection, browser offline/reconnect, real Android install/update, keyboard/screen-reader, contrast, 200% zoom/reflow, reduced-motion or device performance validation was performed.
- The latter manual device/accessibility checks are downstream B2G-8.5 gates; performance/regression is B2G-8.6. They must not be represented as complete from this CI run.

## 5. Current disposition

**B2G-8.4: IN PROGRESS / NOT SEALED.** The bounded source implementation, 17 focused static tests, TypeScript and production build pass at the exact branch HEAD. The broader nested form/request-state audit and remaining contract reviews are still open.

**B2G-8 overall: NOT SEALED. B2-F G-11: DEFERRED. M5: NOT ACCEPTED. M6: INELIGIBLE.** PR #23 remains OPEN / DRAFT / UNMERGED. Do not merge or deploy.

## 6. Next senior's exact starting point

Start from branch `senior/b2g84-network-status-live-region-2026-12-08` at `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa`. Read this report, the updated B2G-8.4 contract addendum, CURRENT_STATE, BLOCKERS, ACCEPTANCE_GATES and PR #23. Continue the nested child/form and operation-specific request-state audit without changing the network-only service-worker boundary. Do not reopen already accepted B2G-8.3 containment work.
