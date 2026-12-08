# Session 367 — B2G-8.4 attached-question request ordering and error isolation

Date: 2026-12-09  
Role: Sole Senior Developer  
Branch: `senior/b2g84-admineditors-audit-2026-12-08`  
PR: #24 — OPEN / DRAFT / UNMERGED  
Candidate HEAD: `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766`

## 1. Starting point

Recovered Session 366 report and project-control records. Session 366's exact candidate `e3821d1d72e25ecdaa1d4062ff22c58dbc566261` passed Actions run `48146684143` (network UX 28/28, AdminEditors 15/15, TypeScript, production build, 1,300/1,300 static pages and repository assertions). B2G-8.4 was correctly still marked IN PROGRESS / NOT SEALED.

## 2. New defect found and remediated

Reviewing the remaining TestsEditor data path found the attached-question list read used the same general `loadError` as the tests/exams/questions lists and had no request-order or unmount guard. Switching rapidly between test records could therefore allow a late `test_questions` response to replace the currently selected test's linked-question set; a successful attached-question read could also clear an unrelated editor-list failure.

Changes in `components/AdminEditors.tsx`:
- Added an independent `linkedLoadError` state for the selected test's attached-question read.
- Extracted the read into `loadLinked(testId)`, with a monotonically increasing request generation.
- Ignore stale success and failure continuations after a newer test selection or cleanup/unmount.
- Invalidate the pending generation when the selected test changes or the editor unmounts.
- Keep the list-read and attached-question errors separate; retry UI displays both and retries both applicable read groups.

Added one source-contract regression test in `tests/b2g84/admin-editors-safety.test.mjs` checking the independent error state, generation guard, effect cleanup and retry wiring.

This is source remediation and static assertion coverage, not a rendered React runtime test.

## 3. Git history and validation status

- Component change commit: `b2bb2a4523a8282d725cedb09dc5aa7e42069c92`.
- Test addition commit: `0f23025da8171e38d3a1ef7ba5fa46b865f80e41`.
- Test assertion correction commit: `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766`.
- Exact Actions run lookup for candidate `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766` returned no associated push or pull_request workflow runs at the time of this report. Do not claim the Session 366 Actions pass validates this newer code.
- No local checkout/runtime was available in this GitHub-native session to execute npm scripts directly. Exact-candidate focused tests, TypeScript, build and repository assertions therefore remain PENDING.
- No new dependency or lockfile changes.

## 4. Remaining acceptance blockers

1. Exact-candidate Actions validation of this source/test commit.
2. Rendered delayed-response React/component/browser tests for LessonsEditor retries and TestsEditor attached-question switching.
3. Safe non-production API fault injection for load failures, retries, upload/delete and partial DB/storage failures.
4. Durable orphan-storage cleanup/recovery. Current component-state retry is not durable across reloads/devices; solving this properly likely requires an owner-reviewed durable server-side record/queue and schema/RLS policy, which was not introduced.
5. Genuine native Bengali and Hindi review.
6. Browser offline/reconnect and service-worker update/waiting/multi-tab lifecycle validation.
7. B2G-8.5 Android/browser installability, keyboard, screen-reader/TalkBack, contrast, 200% zoom/reflow, reduced-motion and physical-device evidence.
8. B2G-8.6 performance/regression validation.
9. Dependency vulnerability triage: earlier `npm ci` reported 8 vulnerabilities (1 moderate, 7 high); no uncontrolled upgrade was attempted.

## 5. Safety boundaries

No live Supabase/database writes, schema/migration/RLS/auth changes, production data mutation, secrets action, Cloudflare production deployment/control change, billing change, PR merge or branch-history rewrite. Service worker remains network-only; no Cache Storage reads/writes. B2-F G-11 remains DEFERRED.

## 6. Disposition / next exact action

B2G-8.4 remains **IN PROGRESS / NOT SEALED**. B2G-8.5 and 8.6 remain sequential downstream gates; do not bypass unresolved 8.4 runtime/manual acceptance. B2G-8 overall and M5 remain NOT ACCEPTED; M6 remains ineligible.

Next: obtain exact-candidate Actions execution on `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766`; if green, continue bounded source review and prepare a genuine rendered delayed-response validation path without claiming source-contract checks as runtime proof.
