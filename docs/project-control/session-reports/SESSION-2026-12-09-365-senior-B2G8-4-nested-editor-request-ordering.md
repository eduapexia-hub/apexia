# Senior Session 365 — B2G-8.4 nested editor request-order race correction

**Date:** 2026-12-09 (Asia/Kolkata)  
**Workstream:** M5 → B2 → B2G-8.4  
**Disposition:** SOURCE CORRECTION AND EXACT-HEAD CI PASS; RUNTIME/MANUAL ACCEPTANCE OPEN  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g84-admineditors-audit-2026-12-08`  
**Starting HEAD:** `223a1e6586f21df40e99fef4ab3c65606e6cbd0e` (Session 364 report/control HEAD)  
**Current candidate:** `e0d99096b1d2f0b861901f234b304a2c5767f117`  
**PR:** #24 — OPEN / DRAFT / UNMERGED

## 1. Recovery and live state

Re-read `ApexJobMasterGPT.md` from Library and the Session 364 report, then verified PR #24 and the active branch. PR #24 remains OPEN / DRAFT / UNMERGED with base `senior/b2g84-network-status-live-region-2026-12-08`. No merge or production deployment was performed.

## 2. Defect and remediation

Exact-source review of `LessonsEditor` found that chapter and lesson reads were not cancelled/invalidated when the parent selection changed. A slower response for the previous subject/chapter could overwrite the currently selected list and clear or set a misleading shared error state.

Updated both nested list effects in `components/AdminEditors.tsx`:
- Each effect owns an `active` lifecycle flag.
- Cleanup invalidates the prior effect instance.
- Success and failure continuations ignore stale results after cleanup.
- Lesson rows are cleared while a newly selected chapter is loading, preventing old chapter content from appearing under the new selection.
- Chapter/lesson request failures remain visible; stale requests cannot overwrite the current selection's state.

Added a focused regression contract in `tests/b2g84/admin-editors-safety.test.mjs` checking both effect lifecycles, cleanup paths, and stale success/error guards.

## 3. Exact commits and test history

- `2382b55a9e1629c3cbccd3f0604eff294403b91f` — nested chapter/lesson request lifecycle correction.
- `9e500f01d12856c5c9b3bfe9dddd1cb6dc5b3119` — initial regression assertion.
- Actions run `48139687192` failed only the new test's cleanup-count expectation: implementation has four cleanup return paths (normal and early-return branches), while the first assertion expected two. Existing 12 AdminEditors tests and network UX 28/28 passed; type/build steps were skipped after test failure. This failure is retained and disclosed.
- `e0d99096b1d2f0b861901f234b304a2c5767f117` — corrected assertion to account for all four cleanup paths. Exact-head Actions run `48139885920` completed SUCCESS on `e0d99096b1d2f0b861901f234b304a2c5767f117`: network UX 28/28, AdminEditors safety 13/13, TypeScript PASS, production build PASS, 1,300/1,300 static pages and repository assertions PASS. The later scoped-error-state candidate `0a82ec09719361ab84923d6c28d5f460b580704b` also passed exact-head Actions run `48141169333`: network UX 28/28, AdminEditors safety 14/14, TypeScript PASS, production build PASS, 1,300/1,300 static pages and repository assertions PASS. The earlier failed runs #192 and #213 remain in history; #192 exposed an incorrect cleanup-count expectation and #213 exposed two stale test assumptions after the error-state refactor; both were corrected.

## 4. Remaining acceptance limitations

This is still a source-level lifecycle correction and source-contract test, not a rendered React interaction or real database fault-injection test. The following remain open:
- Runtime request-order and cross-list error-state testing in a browser/component harness.
- Separate chapter/lesson error-state isolation: the editor currently shares one load-error message across subject, chapter and lesson reads, so a successful sibling read may clear another list's error. The stale-response race is fixed, but this cross-list coupling remains a known residual.
- Durable resource-cleanup recovery beyond component state.
- Native Bengali/Hindi copy/content review by qualified native-language reviewers.
- Browser/service-worker offline/reconnect/multi-tab lifecycle validation.
- B2G-8.5 Android/browser installability, keyboard/screen-reader/TalkBack, contrast, 200% zoom/reflow and reduced-motion evidence.
- B2G-8.6 performance/regression gates.
- Dependency install continues to report 8 vulnerabilities (1 moderate, 7 high); no uncontrolled upgrade was attempted.

## 5. Boundaries

No live Supabase/database writes, schema/RLS/auth changes, secrets, billing, Cloudflare production controls, production deployment, merge, or service-worker Cache Storage behavior changes. Worker remains network-only.

## 6. Disposition and next action

B2G-8.4 remains **IN PROGRESS / NOT SEALED**. Verify Actions run `48139885920` on exact candidate `e0d99096b1d2f0b861901f234b304a2c5767f117`; repair any assertion/test failure without weakening behavior. Then address the known cross-list error-state coupling and decide whether an isolated component-level harness can provide deterministic delayed-response tests without adding dependencies or touching live services. Do not start 8.5 until 8.4 source/runtime acceptance has been reconciled; do not claim native-language or physical-device validation without actual reviewers/devices.

B2-F G-11 remains DEFERRED. B2G-8.3 remains owner-accepted with qualifications. B2G-8 overall and M5 remain NOT ACCEPTED; M6 remains ineligible.


## Session 365 follow-up — isolate nested list errors

A follow-up review confirmed the LessonsEditor still used one shared `loadError` for subject, chapter and lesson reads. This allowed one successful sibling read to clear another list's failure message. Replaced it with independent `subjectLoadError`, `chapterLoadError` and `lessonLoadError` states; each read clears only its own error. The retry banner combines outstanding errors, and the lesson empty-state is suppressed only by a lesson-list failure (not an unrelated subject/chapter error).

- Source commit: `9beff92c4ae9e3127120aaaedba1fdd881c0af69` (initial scoped-state conversion), corrected in `0e0d181ed688e5fe9dea3c781f0f24f3b096b5d3`.
- Regression assertions added/updated in `b38ac99a644afa5260689432da3ff27ca548a50e`, `a57dbe941dabfe1287b30694a29cd5a7dbb19771`, and `192e81b8f0bfa6cb67d98aa5e124e313566b3b7f`.
- Exact-head Actions run `48140954188` on `192e81b8f0bfa6cb67d98aa5e124e313566b3b7f` failed two pre-existing source-contract expectations because they still assumed one shared loadError. Those assertions were updated to the new per-list error state, and the corrected exact-head candidate passed run `48141169333` as recorded above.

The prior cross-list error coupling is therefore corrected at source, but runtime delayed-response behavior is still unproven. Do not treat static source-contract assertions as browser/component integration evidence.


## Session 365 follow-up — cross-list error isolation and revalidation

The shared LessonsEditor error-state coupling identified above has now been corrected at source. Subject, chapter and lesson requests each have independent error state; successful reads clear only the matching list's error; the retry banner presents all outstanding list errors; and the lesson empty-state depends only on the lesson request's error.

The first validation attempt after this change, run #213 (`48140954188`), failed two older source-contract assertions because they still assumed a single shared load-error state. The new isolation assertion itself passed. The assertions were updated to reflect the three independent states. Corrected candidate code/test SHA: `0a82ec09719361ab84923d6c28d5f460b580704b`; Actions run #216 (`48141169333`) has network UX 28/28, AdminEditors 14/14 and TypeScript PASS; production build/repository assertions were still running at this addendum's preparation. Do not call the latest candidate fully validated until the final build step completes successfully.

Updated exact files: `components/AdminEditors.tsx` and `tests/b2g84/admin-editors-safety.test.mjs`. Latest branch/PR head may be later because documentation commits follow the tested code SHA. PR #24 remains open/draft/unmerged.

The cross-list error-coupling source defect is no longer an open source blocker, but runtime delayed-response testing remains unperformed. Browser/API fault injection, native Bengali/Hindi review, durable resource-cleanup recovery, B2G-8.5 physical-device/accessibility and B2G-8.6 performance gates remain open.
