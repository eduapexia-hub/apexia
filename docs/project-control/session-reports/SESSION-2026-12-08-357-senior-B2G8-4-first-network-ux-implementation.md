# Apexia Jobs — Senior Session 357

**Date:** 2026-12-08  
**Workstream:** M5 → B2 → B2G-8.4 connection state, request failure and retry UX  
**Disposition:** BOUNDED FIRST IMPLEMENTATION + SOURCE-CONTRACT TESTS AUTHORED; EXECUTION / BUILD / DEVICE VALIDATION PENDING  
**Repository:** eduapexia-hub/apexia  
**Branch:** `senior/b2g84-network-status-live-region-2026-12-08`  
**Base branch:** `senior/b2g85-device-accessibility-validation-2026-12-08` (Session 356 validation-precheck branch; exact base commit SHA not independently returned in this session's GitHub reads)  
**Scope:** Accessible/truthful global browser-offline notice, request failure vs empty-state distinction in daily quiz and owner-upload resources, practice retry copy correction, and focused static source-contract tests. No cache behavior or production/runtime change.

## 1. Recovered governing state

- Read Library `ApexjobmasterGPT.md` and its senior operating loop, end-of-session reporting, control-centre/archive and approval rules.
- Recovered live B2G-8.4 contract and Sessions 355–356 control records/reports from GitHub.
- B2G-8.3 safety interlock: owner accepted with qualifications; offline cache delivery NOT COMPLETE / NOT SEALED; service worker remains network-only with no Cache Storage reads/writes.
- B2G-8.4 was design-only before this session; implementation has now begun, not completed.
- B2G-8.5 remains validation precheck only; actual Android/browser, keyboard/screen-reader, zoom/reflow and related manual checks remain open.
- B2G-8.6 downstream; B2G-8 overall NOT SEALED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## 2. Source work completed

1. `components/PwaSetup.tsx`
   - Offline notice now has `role="status"`, `aria-live="polite"`, and `aria-atomic="true"`.
   - Copy says browser reports offline, live requests may fail, and offline content is not guaranteed.
   - Banner changes from fully rounded single-line pill to a bounded-width, wrapping status panel (max-width 92vw) to reduce nowrap/overflow risk; actual zoom/reflow remains untested.
   - The browser `online` event still only clears the offline indicator; it does not claim that any API/feed request succeeded.

2. `app/practice/page.tsx`
   - Replaced unsupported “availability depends on what your device has cached” statement with an explicit no-guarantee network-required retry message.

3. `app/daily-quiz/page.tsx`
   - Fetch rejection no longer becomes an empty question array / apparent empty quiz.
   - Added a distinct request-error state and user-triggered retry using the same current date key; date-seeded selection remains unchanged.
   - Error/status text clarifies request failure does not mean the daily set is empty or saved offline.

4. `components/DbPublic.tsx` — `DbResources`
   - Owner-upload resource request now catches failure, distinguishes request-unavailable from successful empty rows, and exposes manual retry.
   - Existing component lifecycle guard retained; no new persistence.

5. `tests/b2g84/network-ux-source.test.mjs`
   - Added four Node source-contract checks for offline live-region/copy, practice copy, daily-quiz rejection/retry/date-key preservation, and owner-resource catch/retry.
   - `package.json` adds `npm run test:b2g84-network-ux`.

## 3. Exact GitHub commits returned for writes

- PwaSetup accessibility/truthful notice: `7405069109c8dbfc89a688c7bcc713955f0f666b`
- Practice cache-claim correction: `b2e7018e51535aee62d8b6c4b91a794ecf3b2b8f`
- Daily quiz failure/retry distinction: `165d7cd601c05242976180e35b146e5a9521ceea`
- DbResources catch/retry: `44378a9cb5124c3e72707525bc49365dd9d57fc5`
- Source-contract test file: `c937ae3c61466b5068946e409d263e9cbd244371`
- package script registration: `b1a2b7f12b26bf7959ff95cbb18f1f963fd7896c`

These are sequential GitHub file-content commits on the session branch; no merge or deployment occurred.

## 4. Test and validation status

- Tests authored: 4 source-contract checks; package script registered.
- **NOT RUN in this session:** Node test command, npm install, lint, typecheck, Next build, GitHub Actions, browser/device, offline/reconnect, screen reader, zoom/reflow, contrast, performance, production deployment.
- Source-level change review only. No runtime behavior or milestone acceptance claimed.
- Need run `npm run test:b2g84-network-ux` on exact branch HEAD in an isolated/zero-cost environment; do not invoke the full build without reviewing its known generator side effects.
- Static source tests are narrow guards, not substitutes for React rendering/component tests or browser acceptance.

## 5. Scope/safety confirmation

No `public/sw.js`, manifest, Cache Storage, local/student persistence, DB/Supabase/schema/RLS/auth, push flow, secrets, billing, Cloudflare controls, production branch or deployment changed. No service-worker cache claim was introduced. Existing student state and request inputs are not migrated or cleared.

## 6. Remaining B2G-8.4 work

- Run source-contract tests on exact candidate SHA and fix failures.
- Implement retry/state distinctions for live exam/test slug routes; preserve slug and distinguish fetch rejection from genuine missing/unpublished.
- Add daily-quiz failure/retry tests at runtime level if a safe harness is available.
- Finish `DbPublic` / `LiveStrips` silent-error handling and remaining route/component/form inventory; preserve query/filter/form values.
- Add retry to syllabus prototype preserving language/search/filter.
- Review LearnJourney and BlueprintInspector retries; onboarding local save vs remote sync; LiveBoard sessionStorage vs live fallback label; PushSetup failures remain distinct from page connectivity.
- Review duplicate mutation guards, busy/focus/status announcement semantics and language copy.
- Complete full source audit, exact-head CI/preview, then manual 8.5 Android/browser/accessibility/reflow validation. Do not seal 8.4/8.5/8 overall until gates have evidence.

## 7. Exact next step

Fetch this branch's exact commit and full diff, run the narrow `test:b2g84-network-ux` suite without triggering the side-effectful full build, independently inspect test validity and request/input preservation, then continue the remaining bounded route fixes. Keep PR draft/unmerged and do not deploy.


## Publication / exact-head reconciliation addendum

- Draft PR #23: https://github.com/eduapexia-hub/apexia/pull/23 — OPEN / DRAFT / UNMERGED, base Session 356 branch.
- PR base SHA: `91c426a2429e444b7ff44991d7ee32695f289ca5`.
- Head at PR creation: `0cb16fce8087179cbfa46ada04f1d3ba18976e35`; subsequent relay-report and test-regex correction commits continued on the same branch.
- GitHub compare reports 11 commits ahead, 0 behind, 11 changed files: four application/source files plus package script, test, B2G-8.4 contract and four project-control/report files. The diff is bounded to the described UX/test/report scope; no service worker, manifest, DB, auth, persistence, deployment or billing file appears.
- GitHub write results confirm report, contract, CURRENT_STATE, SESSION_LOG and archive README are committed on this branch.
- Test command remains authored but NOT RUN. No exact-head Actions result or preview deployment was checked/claimed.


### Final session branch reconciliation

- Corrected the daily-quiz source-test assertion to accept the JSX apostrophe entity `&apos;` used in rendered copy. This is a test-source correction only; no application code changed in this follow-up.
- Latest verified write result before this report reconciliation: `95443508f7d34291fc86ba8a97e2252a27bc4828` (test assertion correction).
- Exact final diff from PR base remains bounded to 11 files / application UX, tests, package script and project-control documentation. The test command is still NOT RUN; PR #23 remains draft/unmerged; no Actions run exists for prior exact-head lookup `27693d4d77ac3162154c05fcfe9256c7515b2479`.


## Session continuation — additional route retry/error distinctions

After the initial checkpoint, continued the same Session 357 branch and added:

- `app/exams/live/page.tsx`: fetch rejection now shows a request-failure state distinct from successful lookup returning no exam; manual retry re-fetches the same query slug. Successful missing copy says lookup succeeded and may be unpublished, not a network failure.
- `app/tests/live/page.tsx`: distinguishes list-fetch rejection from successful list lookup with no matching test; manual retry keeps the query slug in URL and re-fetches.
- `app/syllabus-prototype/page.tsx`: added retry trigger for static blueprint JSON fetch; existing language, primary/target portfolio, segment and search/filter states remain React state and are not reset by retry. This is a failed-load state; route does not add persistence.
- `components/BlueprintInspector.tsx`: added a request-failure message and retry for the same static blueprint data; loading status gets polite status semantics.
- Expanded `tests/b2g84/network-ux-source.test.mjs` with four more source-contract checks for exam/test distinction and retry, syllabus state retention, and inspector retry. Eight source checks now exist in the file.

**Important:** These are source edits and authored static checks only. Tests still NOT RUN; no build/typecheck/browser/device validation. A source assertion is not proof of React runtime behavior. Remaining broader component/form audit and accessibility/busy/focus checks remain open.


### Critical follow-through — error propagation in livepool

Review of `lib/livepool.ts` found a deeper correctness issue: `fetchDbExam` swallowed Supabase errors and returned `null`; `fetchDbTests` swallowed failures and returned an empty array. This would make the new route error UI ineffective because transport failure looked like a successful missing/empty result.

Fixed:
- `fetchDbExam` now throws on unavailable client or Supabase request error, while still returning `null` for a successful no-row lookup.
- `fetchDbTests` now checks published-test query, test-question links and published-question query errors and throws on failures; successful no-test/no-link result remains empty.
- The routes can now truthfully distinguish rejected fetch from successful no-match using their catch branches.
- Added one more static source-contract test guarding error propagation from livepool. Nine checks are authored total.

Scope note: `fetchExamHubData` has its own catch and still returns null for its separate aggregate consumer; this patch only makes the lower-level fetch contract observable to direct callers. No DB schema, RLS, auth or service-worker changes.

Tests remain NOT RUN. This deeper helper behavior is source-reviewed only; run the narrow suite and build/typecheck before considering runtime correctness.
