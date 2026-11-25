# M4 carry-forward register

Owner directive in force: accept CF-10 to CF-13 as recorded below and start P2 now.
Status vocabulary: CLOSED · CLOSED WITH NAMED GAP · DEFERRED BY OWNER · CARRIED FORWARD.
None of these items is an M4 blocker. Nothing here extends the milestone.

| ID | Item | Status | Owner ruling / basis |
|---|---|---|---|
| CF-10 | M2B M4 batch record (`docs/m2b/M4_BATCH_RECORD.md`, status OPEN) | CLOSED WITH NAMED GAP | Bounded documentation review only. Not an M4 blocker. |
| CF-11 | Offline Jobs | DEFERRED BY OWNER | Future roadmap stage unless the Blueprint expressly requires it. No offline caching added in M4. |
| CF-12 | A–Z index for posts | DEFERRED BY OWNER | Later workstream unless the Blueprint expressly requires it. |
| CF-13 | Pillars 2 and 3 | CARRIED FORWARD | Recorded as separate future roadmap workstreams. M4 stays limited to the Jobs section. |

## CF-10: bounded review

**Question reviewed.** Does the M2B closure record support closing the M4 batch record?

**Evidence that supports closure**

- The composites for the W8–W10 lists are implemented: 25 composite functions and 31 break-it cases in `app/jobs/_gen/composites.mjs`.
- Screenshots at 360, 390, 768 and 1280 px exist for home, notices, posts, sites and the T8 Bengali page: 20 files in `docs/m2b/screenshots/`.
- Deployment truth (R13) is recorded per deployment in `docs/m2b/DEPLOY_EVIDENCE.json`.
- The final matrix, `docs/m2b/FINAL_ACCEPTANCE_MATRIX.md` (commit `963848c`, 2026-11-21), records all mandatory M2B requirements as PASS on `a5fae76`. T8 is recorded as PASS WITH OWNER-ACCEPTED LIMITATION (no physical Android). The M4 batch record is OPEN and is not an M2B blocker, per the owner ruling.
- The earlier corrections (`aa05213`, `06e2d4b`) and the T12 PASS commit (`f6844f1`) are superseded by `963848c`. `docs/m2b/CLOSURE_STATUS_2026-11-19.md` is historical and says NOT COMPLETE. It is kept unchanged.

**Named gap (kept open, not fabricated over)**

- There are no separate W8, W9 or W10 batch commits. The work was delivered in the M2B closure commits (`eea52b1`, `06e2d4b`, `aa05213`, final).
- There are no per-batch wave reports for W8, W9 or W10.
- History cannot be rewritten to add batch commits. Retrospective wave reports would be a reconstruction, so none has been written.
- The file `docs/m2b/M4_BATCH_RECORD.md` still reads OPEN. It is left as historical. This register is the current record of its disposition.

## CF-11: offline Jobs, DEFERRED BY OWNER

No service worker, offline cache or offline mode is added in M4. The Life offline test (`offline_test.py`) is unchanged and is not part of this item. Future work: a roadmap stage, unless the Blueprint expressly requires offline Jobs. That requirement has not been found in the Blueprint sections reviewed.

## CF-12: A–Z index for posts, DEFERRED BY OWNER

The A–Z rail exists on `/jobs/sites/` (268 bodies). It is not added to `/jobs/posts/`, which stays grouped. Future work: a later workstream, unless the Blueprint expressly requires it.

## CF-13: Pillars 2 and 3, CARRIED FORWARD

Recorded as separate future roadmap workstreams. M4 stays limited to the Jobs section, as defined by the Blueprint (line 140). Nothing for Pillars 2 or 3 is built in M4.

## Scope note

The Blueprint "Jobs section, built" definition of M4 remains in force. The conflict with the LEAD_ORDERS composite batches W8–W10 (lines 501–515) is not yet resolved in writing. It is recorded under CF-10's named gap, not resolved here.

## Scope reconciliation: current M4 Blueprint versus historical LEAD_ORDERS W8–W10 (owner decision, final)

- **Governing scope:** the current M4 Blueprint, "M4 — The Jobs section, built" (`/home/user/apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`, line 140). This governs M4 acceptance.
- **Historical process:** LEAD_ORDERS composite batches W8–W10 (lines 501–515) are M2B process documentation. They are not an additional M4 implementation requirement.
- **Named historical gap:** no separate W8, W9 or W10 batch commits and no per-batch wave reports exist. The work was delivered in the M2B closure commits. No retrospective commits or reports have been fabricated, and history has not been rewritten.
- **Decision:** closed. Do not reopen it, and do not create an M4 package for the batch-label issue.
- Recorded consistently in this register, in `M4_EXIT_REPORT.md` (§12) and in `NEXT_RUN.md`.

## Environment-blocked items (not software defects, not owner exceptions)

- Production build (`next build`): BLOCKED BY ENVIRONMENT. Two attempts; the sandbox memory limit killed the build worker (SIGKILL) and then made the sandbox unresponsive. Not retried identically.
- Rendered HTML verification of the 44 included app routes: BLOCKED BY ENVIRONMENT. A dev-server check rendered `/` only; the dev server then crashed under memory pressure. Details in `M4_EXIT_REPORT.md` §7.
- Deployment verification: MISMATCH (see `M4_EXIT_REPORT.md` §14). Not polled further.
