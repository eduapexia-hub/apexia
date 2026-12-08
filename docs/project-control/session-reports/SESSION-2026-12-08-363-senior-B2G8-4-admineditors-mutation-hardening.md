# Senior Session 363 — B2G-8.4 AdminEditors mutation-safety remediation

**Date:** 2026-12-08  
**Workstream:** M5 → B2 → B2G-8.4  
**Disposition:** IMPLEMENTATION COMPLETE FOR AUDITED SOURCE-LEVEL FINDINGS; EXACT-HEAD CI PASS; RUNTIME/MANUAL ACCEPTANCE OPEN  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g84-admineditors-audit-2026-12-08`  
**Starting source HEAD:** `f6ad095a19396a3f63ed73349eabd44ca0f087fc`  
**Final tested code HEAD:** `1ba01b96dfef24ad6b95c46edae0d1b0f221e5e9`  
**PR:** #24 — OPEN / DRAFT / UNMERGED  
**Workflow:** [GitHub Actions run 48135043358](https://github.com/eduapexia-hub/apexia/actions/runs/48135043358) — SUCCESS (run #169)

## 1. Recovery, source of truth and boundaries

Read `ApexJobMasterGPT.md` v2.0 from Library, the session archive index, latest Session 361 handover, Session 362 AdminEditors audit, current B2G-8.4 project-control records, live PR metadata and exact source. Verified the current canonical repository and PR #24 continuation branch. Session 362's report and project-control updates are retained in this branch; this session extends rather than overwrites them.

B2-F G-11 remains DEFERRED. B2G-8.3 remains accepted with qualifications. B2G-8.4 remains IN PROGRESS / NOT SEALED. B2G-8 overall and M5 remain NOT ACCEPTED; M6 remains ineligible.

Safety boundaries preserved: no live database writes, schema/migration/RLS/auth changes, production data mutation, secrets, billing, Cloudflare production controls, production deployment, PR merge, force-push or destructive Git operation. Service worker remains network-only; no Cache Storage reads/writes introduced.

## 2. Implementation completed

### Mutation guards and pending feedback

- Added a synchronous ref-backed `useActionLock` helper; the lock is acquired before awaiting the action, preventing same-tick duplicate activation.
- Applied guards to all seven editor save handlers.
- Added row-level delete guards, disabled edit/delete controls while a delete is pending, and exposed accessible pending text.
- Added independent guards for nested subject and chapter creation.
- Guarded CSV import and bulk test generation.
- Serialised question attach/detach mutations and disabled the relevant controls while a mutation is active.

### CSV partial-import safety

- The importer now records failed rows and retains the original header plus only those failed rows in the CSV editor.
- Successful rows are removed from the retry payload, so retrying the remaining payload does not reinsert already successful rows.
- The result message states imported count, remaining count and sample failure reasons.
- The CSV input is cleared only when every row succeeds.

### Bulk test generation

- The generation operation is protected against duplicate activation.
- When a test record is created but its question-link insert fails, the code attempts compensating deletion of that incomplete test.
- If compensation also fails, the test ID is surfaced to the administrator; the UI does not report that partial batch as wholly successful.
- This remains a best-effort compensation across separate database requests, not a transaction or atomicity guarantee.

### Resource storage cleanup

- `deleteResourceFile` now returns a typed success/failure result instead of swallowing storage errors.
- If database record creation fails after upload, cleanup is awaited; a cleanup failure is disclosed with the storage path and an explicit retry control.
- Resource deletion attempts storage cleanup before deleting the database row. If storage cleanup fails, the database row is retained so the user can retry. If storage removal succeeds but row deletion fails, the UI reports that partial state truthfully.
- Limitation: the upload-cleanup retry path is held in current component state; it is not a durable cleanup queue. If the page is abandoned before retry, the displayed path may require operator follow-up.

### Read failure, retry and empty states

- Added explicit load-error states and retry controls for all seven AdminEditors areas.
- Existing successfully loaded rows are retained when a refresh fails.
- Nested lesson chapter/lesson reads and test-question link reads now disclose failures rather than rendering them as empty data.
- Empty notices are shown only after the relevant list query completes successfully; the lesson empty notice waits for the selected chapter's lesson query.
- Added accessible status/live-region semantics for operation feedback and load errors.

## 3. Files changed

- `components/AdminEditors.tsx` — mutation locks, partial import recovery, generation compensation, resource cleanup/retry, load failure/empty states and accessible feedback.
- `lib/bridge.ts` — explicit `deleteResourceFile` result contract.
- `tests/b2g84/admin-editors-safety.test.mjs` — 12 source-contract regression checks.
- `package.json` — `test:b2g84-admin-editors` script.
- `.github/workflows/b2g84-network-ux.yml` — run AdminEditors tests alongside the existing B2G-8.4 focused suite.

No database schema, generated canonical data, worker cache policy, production configuration or secrets changed.

## 4. Exact validation evidence

Final tested code SHA: `1ba01b96dfef24ad6b95c46edae0d1b0f221e5e9`.

GitHub Actions run [48135043358](https://github.com/eduapexia-hub/apexia/actions/runs/48135043358) completed SUCCESS on that exact SHA:

| Check | Result |
|---|---|
| Existing B2G-8.4 network UX source-contract suite | 28/28 PASS |
| New AdminEditors safety source-contract suite | 12/12 PASS |
| TypeScript `npx tsc --noEmit` | PASS |
| Production `npm run build` | PASS |
| Static page generation | 1,300/1,300 |
| Repository build assertions | PASS |
| Workflow job | SUCCESS |

The AdminEditors suite covers synchronous action locking, all seven save handlers, row delete guards, nested create guards, partial CSV retry, test-generation compensation, question-link serialisation, storage cleanup result handling, upload cleanup retry, storage-before-record deletion, seven editor read error/empty states, and accessible status semantics.

Earlier iteration evidence is retained in workflow history: initial mutation candidate run `48132175984` succeeded on `9c3bba1571ade2dc659c4838196f9c1c512c72a9`; PR-branch candidate run `48132993883` succeeded on `38e997ea0bbb894a76b46d2dc2b90b0fbff5965a`. A later read-state candidate exposed a TypeScript issue (Supabase PostgREST returns a PromiseLike without `.catch`); it was corrected using the second `.then` rejection handler. The final exact SHA above is the candidate with the correction and the delayed-empty-state guard.

Dependency installation continues to report **8 vulnerabilities (1 moderate, 7 high)**. No disruptive dependency upgrades were attempted.

## 5. Verification limits and remaining blockers

The 12 AdminEditors checks are source-contract tests, not rendered React interaction tests or live API fault injection. No browser session, Supabase fault-injection test, Android device, TalkBack/screen-reader, keyboard-only, 200% zoom/reflow, reduced-motion, offline/reconnect, push/deep-link, performance or regression-on-device validation was performed.

Still open:
1. Native Bengali/Hindi content review (source and terminology review).
2. Browser/API lifecycle fault injection for failed requests, retry, partial commits and cleanup failure.
3. B2G-8.5 installability/device/accessibility validation.
4. B2G-8.6 performance/regression validation.
5. Dependency vulnerability triage without uncontrolled upgrades.

The storage cleanup retry is component-state based, not a durable orphan-recovery queue; retain this as a qualified limitation until a safe durable strategy is separately designed and approved.

## 6. Milestone decision and next senior action

The audited AdminEditors **source-level** mutation and read-state blockers are implemented and covered by 12/12 focused source-contract tests; exact candidate CI, TypeScript and production build all pass. This clears the source implementation portion of the Session 362 audit, but it does not prove runtime interaction or live API fault behaviour.

**B2G-8.4 remains IN PROGRESS / NOT SEALED.** Do not mark the whole sub-milestone accepted yet. Next: perform a bounded browser/API fault-injection pass (without production writes), complete native Bengali/Hindi review, then reconcile all 8.4 acceptance gates. Only after 8.4 technical gates are evidenced should B2G-8.5 and B2G-8.6 proceed in order, followed by B2G-8 closeout and owner acceptance. B2-F G-11 remains deferred; M5 remains not accepted; M6 remains closed.
