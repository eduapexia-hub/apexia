# Senior Session 358 — B2G-8.4 remaining request-state and recovery audit

**Date:** 2026-12-08  
**Workstream:** M5 / B2G-G / B2G-8.4  
**Status:** IN PROGRESS / NOT VALIDATED / NOT SEALED  
**Branch:** `senior/b2g84-network-status-live-region-2026-12-08`  
**Starting exact HEAD recovered:** `61901c3f4fbc3c1142cd8a2e7df59560c4bf342f`  
**PR:** #23 OPEN / DRAFT / UNMERGED

## 1. Relay bootstrap and scope

Read Library `ApexJobMasterGPT.md`, current B2G-8 records and Sessions 356–357 relay material. Verified PR #23 and exact branch head through GitHub. Preserve owner-accepted B2G-8.3 safety boundary: network-only service worker, Cache Storage reads/writes disabled; offline-cache feature delivery remains incomplete. B2-F G-11 remains deferred, M5 not accepted and M6 ineligible.

Session 357's implementation continuation is carried forward without reopening 8.3 or changing worker/cache behavior. User approval covers continued bounded development, but does not waive exact-head tests, accessibility/device gates, PR merge or deployment restrictions.

## 2. Exact-head PR and validation evidence

GitHub PR #23 metadata: OPEN / DRAFT / UNMERGED, 28 commits, 16 changed files, 340 additions / 30 deletions. PR title: “B2G-8.4: first network failure and accessible offline UX pass.”

Cloudflare PR comment for commit `61901c3` reported **Build in progress** (comment updated 2026-12-08 16:58:55Z); this is not a successful build. Exact-head GitHub combined status returned no statuses; exact-head Actions workflow-run query returned an empty list. No workflow was dispatched.

Nine static source-contract checks are present in `tests/b2g84/network-ux-source.test.mjs`, and `test:b2g84-network-ux` is registered in package scripts. **The tests were not executed.** No Node runtime, dependency install, lint, typecheck, Next build, browser, device, accessibility, offline/reconnect or performance validation is claimed.

## 3. Source audit performed

Reviewed exact branch source for:
- `components/PwaSetup.tsx`: polite/atomic status announcement and honest browser-offline copy; layout is bounded/wrapping but zoom/reflow not validated.
- `app/practice/page.tsx`: removes unsupported offline-cache guarantee.
- `app/daily-quiz/page.tsx`: fetch rejection is separate from loaded quiz and same-date retry increments request key; current date is recomputed on render, so long-lived midnight behavior merits separate test/review.
- `components/DbPublic.tsx`: DbResources has an error/retry UX; other DB-backed sections still silently collapse failed request into empty/not-rendered content.
- `app/exams/live/page.tsx`, `app/tests/live/page.tsx`: distinguish caught request failure from successful no-match and retry the URL-preserved slug.
- `app/syllabus-prototype/page.tsx`: retry re-fetches blueprint with retry dependency; selection, language and search/filter values are existing React state, not reset in retry handler.
- `components/BlueprintInspector.tsx`: request-failure status and retry added; loading/error announcements source-reviewed only.
- `lib/livepool.ts`: exam/test fetches now throw for client/query/link/question request errors while successful no-row/no-test returns null/empty as intended.

## 4. Additional defects / audit residuals

1. `DbLearnLibrary` and `DbPyqList` still catch request failures and render nothing. A student cannot distinguish unavailable live additions from a genuinely empty published collection or retry.
2. `LiveStrips.tsx` notice and exam strips still catch DB errors silently; `DbCurrentAffairs` also silently omits a failed live fetch. These are supplemental live sections but the no-content state is ambiguous.
3. `lib/livepool.ts` still intentionally swallows failures in `fetchDbQuestions` and `fetchDbLearnTree`; any retry/error UI for their consumers requires changing helper contracts and auditing every caller first. `fetchDbLearnTree` also maps some failed subject/chapter reads to empty structures. Avoid indiscriminately changing shared error contracts.
4. `fetchExamHubData` has its own aggregate catch/null contract; the new direct route error states do not cover that separate aggregate consumer.
5. Static source-contract tests are brittle and not equivalent to React/component tests. The syllabus test's state-retention assertions should specifically verify retry effect/dependency and absence of state reset in the retry path, not merely match unrelated state setters elsewhere in the file.
6. Live request states need consistent busy/focus behavior, repeated-submit protection, and truthful accessible announcements. Existing source additions alone do not establish WCAG/browser behavior.
7. Daily quiz needs a stable date-key request/retry test and a midnight boundary check; retry must continue to request the same date's set even if the page remains open across date change.

## 5. Safe next implementation order

1. Strengthen the nine source-contract assertions so they guard retry-state preservation and real error propagation rather than incidental source tokens.
2. Choose a bounded component slice: add visible unavailable/retry states to DbLearnLibrary and DbPyqList only after making their fetch helper error contract distinguish failed query from successful empty data; preserve current rows/selection and cancellation guard.
3. Audit and separately scope LiveStrips and DbCurrentAffairs, including fallback semantics and no empty-state false claims.
4. Review aggregate ExamHub error handling and all shared livepool callers before changing public helper contracts.
5. Run `npm run test:b2g84-network-ux` at exact candidate SHA in an available isolated runtime; then syntax/typecheck and focused tests. Do not claim execution until an actual environment returns results.
6. Review exact PR diff and Cloudflare build result; no Actions dispatch, PR merge, production deployment or cache feature changes without their separate gates.
7. Prepare B2G-8.5 manual Android/browser/install/offline/reconnect/keyboard/screen-reader/contrast/200% zoom/reflow/reduced-motion checks after 8.4 UX stabilizes.

## 6. Safety and disposition

No application code changed during this audit session; this report records exact-source review and next implementation risks. No service worker/cache, manifest, persistence, database/Supabase/schema/RLS/auth, push, secrets, billing, Cloudflare controls, production, merge or deployment changes occurred.

**B2G-8.4 remains IN PROGRESS / NOT VALIDATED / NOT SEALED. B2G-8 overall remains NOT SEALED.** The source changes are useful but runtime behavior and remaining component/form audit are open. Keep PR #23 draft/unmerged. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
