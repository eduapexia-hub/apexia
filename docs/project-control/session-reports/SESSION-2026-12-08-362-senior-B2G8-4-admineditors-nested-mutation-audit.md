# Senior Session 362 — B2G-8.4 AdminEditors nested mutation audit

**Date:** 2026-12-08  
**Workstream:** M5 → B2 → B2G-8.4  
**Disposition:** READ-ONLY SOURCE AUDIT COMPLETE WITH QUALIFICATIONS; implementation and acceptance remain OPEN  
**Repository:** `eduapexia-hub/apexia`  
**Source PR:** #23 — OPEN / DRAFT / UNMERGED  
**Source branch:** `senior/b2g84-network-status-live-region-2026-12-08`  
**Source HEAD:** `f6ad095a19396a3f63ed73349eabd44ca0f087fc`  
**AdminEditors source blob:** `2c50a9e1cafa775d336af82bf4236c2f2a394121`  
**Audit branch:** `senior/b2g84-admineditors-audit-2026-12-08` (created from source HEAD; documentation-only)

## 1. Recovery and governing constraints

Read Library `ApexJobMasterGPT.md` (v2.0), the current Session 361 report, live PR #23 metadata, Session 361 project-control checkpoint, blockers, acceptance gates, B2G-8.4 UX contract and session archive index. The canonical repository is `eduapexia-hub/apexia`; actual PR #23 head is `f6ad095a19396a3f63ed73349eabd44ca0f087fc`, not merely the prior tested code SHA.

PR #23 is OPEN / DRAFT / UNMERGED, based on `senior/b2g85-device-accessibility-validation-2026-12-08` at `91c426a2429e444b7ff44991d7ee32695f289ca5`. The latest tested application code SHA remains `649f168ae98c02821116170ffd955817afe3c5e2`; exact-head push and PR Actions runs `48125440377` and `48125455507` succeeded there. Nine later changes through `f6ad095...` are reported as documentation/control-only. This audit independently fetched the AdminEditors blob at `f6ad095...`.

Preserved boundaries: B2-F G-11 DEFERRED; B2G-8.3 network-only safety interlock unchanged; no Cache Storage reads/writes, no database/schema/RLS/auth configuration, no live data mutation, no secrets, billing, production deployment, Cloudflare controls, merge or PR lifecycle change.

## 2. AdminEditors operation inventory

Inspected `components/AdminEditors.tsx` (490 lines; blob SHA above), including Exams, Lessons, Questions, Tests, Notices, Current Affairs and Resources editors.

### Confirmed mutation-control gaps

1. **CRUD create/update handlers:** Exams, Lessons, Questions, Tests, Notices and Current Affairs call `dbInsert` / `dbUpdate` without an in-flight guard or visible busy state. Rapid repeat activation can submit the same create/update more than once. Errors are displayed and most forms retain their entered state, but no explicit retry state or operation lock exists.
2. **Delete actions:** each editor's `RowItem` delete callback invokes `dbDelete` without row-level pending state, duplicate-delete protection, or disabled controls. Repeated confirmation/activation can overlap. The shared `RowItem` edit/delete buttons are not disabled while an operation is pending.
3. **Nested subject/chapter creation:** `addSubject` and `addChapter` insert without busy/duplicate guards. The selected parent and form state are only reset on success; errors are displayed, but retry is not coordinated.
4. **Question CSV bulk import:** `bulkImport` loops through sequential `dbInsert` calls without a whole-import lock or row-level idempotency. Partial success is possible. If at least one row succeeds, the CSV textarea is cleared even when other rows failed; the user loses the failed rows and cannot safely retry only the remainder. Re-submitting before completion can duplicate already-inserted rows. This is a high-priority data-integrity and input-preservation defect.
5. **Bulk test generation:** `bulkGenerate` creates published tests and then inserts question links in separate requests, without a duplicate-run lock or compensating cleanup. If test creation succeeds but link insertion fails, an orphan published test can remain. A second activation can create another batch. The message counts only fully linked tests and does not enumerate partial/orphan outcomes.
6. **Test-question attach/detach:** `toggleQ` has no per-question pending guard or disabled state. Repeated toggles can race; the sort value uses the current `linked.size`, which may be stale under concurrent toggles. Failure is shown, but no explicit retry affordance is offered.
7. **Resource upload:** the save button has a `busy` state, but there is no synchronous ref guard against same-tick duplicate activation. If upload succeeds but DB row creation fails, `deleteResourceFile` is fire-and-forget; cleanup failure is not surfaced and can leave an orphaned object. The record is not created, so retrying the whole operation can upload another object.
8. **Resource deletion:** DB record deletion and storage-object deletion are separate operations. Storage cleanup is fire-and-forget after DB success; failure is not surfaced, tracked or retryable. The delete action has no row-level busy guard.
9. **List/load failures:** several `load` callbacks only update rows when `r.ok`; they do not expose read failures or provide retry. In nested lesson selection, chapter/lesson list failures can appear as empty lists. This is distinct from mutation handling but affects whether the editor can truthfully distinguish empty from unavailable.

### Positive behavior retained

- Most CRUD forms clear/reset only after a reported successful write, so failed saves generally retain their current field values.
- Resource upload has a basic visual busy state and a 20 MB client-side size check.
- Notice and Current Affairs publication source-block validation is present and should be preserved.
- RLS remains the authoritative server-side permission boundary; client-side busy controls are usability/integrity protections, not authorization.

## 3. Required remediation design

Implement the audit as a bounded, test-first AdminEditors hardening slice:

- Add synchronous in-flight guards (refs/operation keys) for every create/update/delete/import/generate/attach/detach/upload/cleanup operation. React state alone is not sufficient for the immediate duplicate-click window.
- Expose per-operation and per-row pending state; disable only the affected controls, announce progress with accessible status semantics, and keep unrelated editor navigation usable.
- Preserve all form/CSV input on failure. For bulk import, report successful and failed row numbers separately and retain a retryable failed-row payload; never clear the source CSV merely because some rows succeeded. Do not automatically retry successful rows.
- Make bulk test generation report each created test and link outcome. Prefer an explicit two-phase strategy with a safe compensation path for a newly created test whose question-link insert fails; if cleanup cannot be confirmed, disclose the orphan identifier for owner repair rather than claiming the batch succeeded.
- For resources, retain the uploaded storage path until DB creation is confirmed; await cleanup and surface cleanup failure with a retryable cleanup action. For deletion, make record and object cleanup states explicit; do not claim both are deleted if only the DB row was removed.
- Add explicit list-load error/empty/loading states and same-query retry for Exams, Lessons, Questions, Tests, Notices, Current Affairs and Resources. Avoid clearing last successful lists on refresh failure.
- Preserve source-block rules, RLS, local state and existing editor contracts. Do not alter DB schema or production data.

## 4. Deterministic test plan

Add focused tests for:
- Every CRUD save: pending/disabled, rapid duplicate activation, failed write retaining all fields, explicit retry, success-only reset.
- Every delete: duplicate activation suppression, failure retention, successful refresh and accessible progress/result.
- Subject/chapter nested creates and lesson list load failure vs genuine empty.
- CSV import with mixed success/failure: failed rows remain available; successful rows are not duplicated on retry; a second concurrent import is rejected.
- Bulk test generation: concurrent invocation suppression; test insert failure; link insert failure; compensation success/failure; accurate partial-result report.
- Test-question attach/detach: rapid repeated toggle, per-question pending state, stale sort protection and retry.
- Resource upload: duplicate submit, upload failure, DB insert failure, cleanup success/failure and retry without creating duplicate object/record.
- Resource delete: DB failure, storage cleanup failure after DB success, retry cleanup and truthful status.
- All relevant read lists: loading, empty, failure, retry and stale retention.

Static source-contract assertions are useful but do not replace React/component interaction tests or a live API fault-injection environment.

## 5. Exact evidence and limitations

- Repository identity/permissions: private `eduapexia-hub/apexia`; connected GitHub permission snapshot reports admin/maintain/push.
- PR #23: OPEN / DRAFT / UNMERGED, mergeable at metadata retrieval; no merge attempted.
- Source HEAD: `f6ad095a19396a3f63ed73349eabd44ca0f087fc`.
- AdminEditors blob: `2c50a9e1cafa775d336af82bf4236c2f2a394121`, 490 lines.
- Source inventory identified mutation call sites at lines 68–71, 78, 112–118, 164–175, 184–191, 253–256, 262–291, 298, 340–344, 351, 382–386, 393, 422–432 and 439 (line numbers are for this exact fetched blob).
- No source code or tests were changed or run in this audit. No build, Actions run, browser/device test, live Supabase/API request, DB write or deployment was performed. Session 361's 28/28, TypeScript, build and 1,300-page evidence remains pinned to its exact tested SHA and does not validate AdminEditors mutation behavior.
- Dependency install vulnerability report remains 8 total (1 moderate, 7 high); no dependency upgrades made.

## 6. Disposition and next senior

**B2G-8.4 remains IN PROGRESS / NOT SEALED.** The AdminEditors audit is now concrete and operation-specific; it has exposed a particularly important partial-import data-loss/retry risk and multi-step resource/test-generation orphan risks. Do not mark the AdminEditors gate complete until implementation and exact-candidate tests cover these cases.

Next: implement the mutation guards and retry-safe partial-operation handling in an isolated branch based on the current PR #23 head; add focused tests; run the B2G-8.4 focused suite, TypeScript and full build through GitHub Actions at the exact code SHA; then reconcile native Bengali/Hindi review and the live browser/API lifecycle gates. Only after B2G-8.4 technical gates are evidenced should B2G-8.5 device/accessibility validation proceed, followed by B2G-8.6 performance/regression validation and the B2G-8 closeout. B2-F G-11 remains deferred; M5 remains NOT ACCEPTED; M6 remains ineligible.
