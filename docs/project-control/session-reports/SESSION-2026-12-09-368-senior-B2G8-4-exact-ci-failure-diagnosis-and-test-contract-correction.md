# Session 368 — B2G-8.4 exact-CI failure diagnosis and test-contract correction

Date: 2026-12-09  
Role: Sole Senior Developer  
Branch: `senior/b2g84-admineditors-audit-2026-12-08`  
PR: #24 — OPEN / DRAFT / UNMERGED  
Starting candidate: `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766`  
Correction commit: `01f08e10163d6c091c28f5fbb013c69b410d182b`

## 1. Relay recovery

Read Library `ApexjobmasterGPT.md` in full, including the mandatory repository-first bootstrap, source-of-truth hierarchy, session archive, approval boundaries, evidence rules and end-of-session publication procedure. Read the session archive index and recovered Sessions 366–367 plus current project-control records. Recovered PR #24 and exact Session 367 source/test candidate.

The PR remains OPEN / DRAFT / UNMERGED. No merge, production deployment, production database write, schema/RLS/auth change, secrets/billing action, service-worker cache change or branch-history rewrite was performed. B2-F G-11 remains DEFERRED.

## 2. Exact-candidate Actions diagnosis

GitHub Actions run `48148736606` executed against candidate `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766`.

- Locked dependency installation: PASS.
- Existing B2G-8.4 network UX source-contract suite: 28/28 PASS.
- AdminEditors safety suite: 15/16 PASS; one assertion failed.
- Failure: test `all seven editors distinguish unavailable lists from genuine empty results`, at test line 81. The assertion expected six occurrences of `<LoadRetry message={loadError}`, but only five exist.
- Root cause: TestsEditor intentionally combines its main list error and attached-question error into one `LoadRetry` message expression. The separate combined-message assertion already verifies that sixth editor's retry coverage. The implementation was not missing a retry control; the count assertion did not account for the combined error contract.
- TypeScript and production build were skipped by the workflow after the focused test step failed. No PASS is inferred for those gates.

This failure is preserved as a genuine test-contract defect; it is not described as an infrastructure flake or implementation failure.

## 3. Correction made

Updated only `tests/b2g84/admin-editors-safety.test.mjs`:
- Changed the direct single-error `LoadRetry` count from six to five.
- Added an explanatory assertion message stating that TestsEditor combines its two error classes and is separately checked by the existing combined-message assertion.

The change was committed to the same PR branch as `01f08e10163d6c091c28f5fbb013c69b410d182b`. Fetch-back verified the new blob SHA `ef3ea9fc7ccd38401af6611825d379352529d28a` and the exact corrected assertion. No application source, dependency, lockfile, workflow, database or production file was changed in this correction.

## 4. Validation status after correction

The correction is source-reviewed and fetched back from GitHub. An exact-head Actions run for `01f08e10163d6c091c28f5fbb013c69b410d182b` was not returned by the commit-run queries at the time this report was written. Therefore:
- Corrected AdminEditors test suite: PENDING exact-candidate rerun.
- TypeScript: PENDING.
- Production build and repository assertions: PENDING.
- The prior failed run remains a failure for its exact SHA; it is not retroactively converted to PASS.

No local checkout/runtime was available in this GitHub-native session, so no local npm command was claimed.

## 5. Remaining B2G-8.4 acceptance blockers

1. Exact-candidate Actions rerun at `01f08e10163d6c091c28f5fbb013c69b410d182b` including both focused suites, TypeScript, production build and repository assertions.
2. Real rendered React/component/browser delayed-response testing for LessonsEditor nested retries and TestsEditor attached-question selection changes.
3. Safe non-production API fault injection for list failures/retries, upload/delete cleanup and partial DB/storage failures.
4. Durable orphan-storage cleanup/recovery; current retry state is component-local and is not a durable queue.
5. Genuine native Bengali and Hindi content/terminology review.
6. Browser offline/reconnect and service-worker waiting/update/multi-tab lifecycle validation.
7. B2G-8.5 Android/browser installability, keyboard, screen-reader/TalkBack, contrast, 200% zoom/reflow, reduced-motion and physical-device validation.
8. B2G-8.6 performance/regression validation.
9. Triage of the previously observed npm audit result (8 vulnerabilities: 1 moderate, 7 high); no uncontrolled dependency upgrades.

The repository has no dedicated React/browser component test harness installed. Any zero-cost harness/dependency proposal must be reviewed for security, size, lockfile and CI quota impact before adding dependencies. Source-contract tests must not be represented as rendered runtime proof.

## 6. Disposition and next action

**B2G-8.4 remains IN PROGRESS / NOT SEALED.** The exact candidate failed due one incorrect source-contract count; the test was corrected, but the corrected candidate has not yet been validated by Actions. Do not advance to B2G-8.5 acceptance until the 8.4 exit gates and human/runtime qualifications are explicitly dispositioned. B2G-8.5 and 8.6 remain downstream. B2G-8 overall and M5 remain NOT ACCEPTED; M6 remains ineligible.

Next senior: retrieve/obtain exact-head Actions for `01f08e10163d6c091c28f5fbb013c69b410d182b`. If the workflow does not trigger, diagnose workflow trigger/branch/Actions availability without changing billing or enabling paid resources. On green, record focused counts, TypeScript, production build, generated page count and repository assertions; then continue runtime harness planning and human acceptance. Keep PR #24 OPEN / DRAFT / UNMERGED.

No junior task was assigned. No independent human review is claimed.
