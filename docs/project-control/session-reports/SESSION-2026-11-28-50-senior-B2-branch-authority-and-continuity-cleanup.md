# Senior Session 50 — B2 branch authority and continuity cleanup

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: `eduapexia-hub/apexia`
- Scope: M5 / B2 project-control only
- Active branch before change: `senior/m5-b2-identity-reconciliation-2026-11-27`
- Starting HEAD: `0f45c2912504f9ef7437235dd3653ea22a4e4c41`
- PR: [#10](https://github.com/eduapexia-hub/apexia/pull/10), OPEN / DRAFT / UNMERGED
- No canonical, application, reader, database, security, Cloudflare or deployment changes.

## 1. Question investigated

Two senior B2 branches existed:
- `senior/b2-identity-reconciliation-2026-11-27` at `fcf581e8f3762fd45ac82a4330727eb4152a7961`
- `senior/m5-b2-identity-reconciliation-2026-11-27` at `0f45c2912504f9ef7437235dd3653ea22a4e4c41`

PR #10 is not a branch. Its verified head is the second branch; its base is `jobs/m5-primary-recovery`.

## 2. Purpose and ancestry finding

The original `senior/b2-...` branch is the initial B2 evidence/reconciliation checkpoint. Its B2 README identifies the 2026-11-27 baseline and its project-control snapshot records B2 just beginning. The later PR #10 description explicitly records recovery of the existing B2 branch/PR and integration of independent rechecks into the continuing branch.

Both senior branches share the verified merge base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`, but their histories diverged. The comparison reports 728 commits on the active branch side and 18 commits on the predecessor side. The active branch is the PR #10 head. A wholesale merge of the predecessor would reintroduce stale control records and duplicate/obsolete evidence; it is not justified.

Recursive trees were complete (not truncated): predecessor 2,981 blobs; active branch 3,328 blobs. Eleven predecessor files are absent at the same path on the active branch. Four have byte-identical blobs under renamed active-branch paths; seven do not have an identical blob elsewhere. This supports retaining the predecessor for provenance rather than deleting or merging it blindly.

## 3. Decision

- One active B2 development branch: `senior/m5-b2-identity-reconciliation-2026-11-27`.
- One active B2 PR: #10, based on `jobs/m5-primary-recovery`.
- `senior/b2-identity-reconciliation-2026-11-27` is designated historical predecessor only; no new work is to be pushed there.
- Preserve predecessor history and unique evidence. No destructive branch deletion or force movement.
- Any specific artifact needed from the predecessor must be individually reconciled, provenance-linked and validated before inclusion in the active branch.
- Future sessions must verify the active branch/PR mapping before any writes.

## 4. Project-control updates

Created `docs/project-control/BRANCH_AUTHORITY.md` and synchronized the project-control README, CURRENT_STATE, SESSION_LOG, session-report index and B2 evidence README. The predecessor branch's B2 README receives a clear historical-only notice pointing to the active branch and PR #10.

## 5. Validation / non-changes

- Exact PR head/base/state checked.
- Both branch refs checked.
- Both recursive Git trees checked; no truncation.
- Branch ancestry and file/blob comparisons completed.
- No branch deletion, branch force-update, PR retargeting, merge, deployment or production action.
- B2 remains IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.

## Handover

Continue B2 only on `senior/m5-b2-identity-reconciliation-2026-11-27` under PR #10. Do not use the historical predecessor as a working branch.
