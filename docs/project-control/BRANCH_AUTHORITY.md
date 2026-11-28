# B2 branch authority and continuity record

**Effective date:** 2026-11-28 (Asia/Kolkata)  
**Scope:** M5 / B2 only  
**Status:** One active B2 development branch; one retained historical predecessor.

## Authoritative working location

- **Canonical development/base branch:** `jobs/m5-primary-recovery`
- **Only active B2 senior working branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Active B2 integration PR:** [#10 — B2: Senior identity reconciliation baseline](https://github.com/eduapexia-hub/apexia/pull/10)
- **PR #10 base:** `jobs/m5-primary-recovery`
- **PR #10 head:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Verified active branch HEAD at this record's creation:** `0f45c2912504f9ef7437235dd3653ea22a4e4c41`
- **PR state at verification:** OPEN / DRAFT / UNMERGED.

PR #10 is a pull request, not a branch. It is the review/integration record for the active branch above. All future B2 commits, session reports and validation receipts must be made on that active branch and within PR #10's scope.

## Historical predecessor — retained, not active

- **Historical branch:** `senior/b2-identity-reconciliation-2026-11-27`
- **Verified predecessor HEAD before this governance update:** `fcf581e8f3762fd45ac82a4330727eb4152a7961`
- Purpose: original B2 identity/host/route reconciliation checkpoint created on 2026-11-27.
- It contains the initial evidence baseline and provenance. It is not a second active workstream and must not receive new B2 development commits.

The two branch histories diverged from the same verified base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`. The original branch had 18 commits unique to its history; the active PR branch has 728 commits unique to its history at the comparison point. They are not a safe fast-forward pair. Do not merge the entire predecessor branch into PR #10: doing so would reintroduce an old project-control snapshot and duplicate/obsolete B2 evidence.

A complete recursive Git-tree comparison found 11 files on the predecessor absent at the same path on the active branch. Four of those have byte-identical content under renamed paths in the active branch; seven have no byte-identical counterpart. The active branch contains later, expanded and independently validated reconciliation records, but the predecessor is retained as an immutable historical evidence reference. Its original commit SHA remains recorded above. No historical evidence is to be discarded merely to reduce branch count.

## Mandatory operating rules

1. Treat only `senior/m5-b2-identity-reconciliation-2026-11-27` as the active B2 development branch.
2. Treat PR #10 as the sole active B2 integration/review request.
3. Do not create another B2 senior branch or another B2 PR unless the owner explicitly authorizes a separate parallel workstream.
4. Do not push new work to `senior/b2-identity-reconciliation-2026-11-27`; it is a historical predecessor only.
5. Do not merge the predecessor branch wholesale. If a specific historical artifact is needed, compare its provenance and contents, then copy/reconcile that artifact individually into the active branch with an explicit source reference and validation.
6. Do not delete, force-move or rewrite either historical commit lineage as part of routine B2 work. The predecessor is retained to protect auditability and recovery.
7. At the start of each future session, verify the active branch HEAD, PR #10 head/base/state and this record. If they disagree, stop and reconcile before writing.
8. Session reports, session log, current state, evidence index and B2 work register must all identify the same active branch and PR.

## Verification evidence

- GitHub PR #10 API snapshot: head branch and SHA matched the active branch; base is `jobs/m5-primary-recovery`; state OPEN; draft true; merged false.
- Branch list and exact refs verified for both senior branches.
- Both recursive Git trees were complete (not truncated); path and blob-SHA comparison performed.
- The original B2 README explicitly described the predecessor as the initial 2026-11-27 checkpoint.
- PR #10 description explicitly states that the existing B2 branch and draft PR were recovered and independent rechecks integrated into that branch.

This record governs branch selection only. It does not change B2 acceptance, canonical data, assignments, application code, reader dispatch, database, security, Cloudflare or deployment state. B2 remains IN_PROGRESS / NOT ACCEPTED; M5 remains NOT ACCEPTED; B3 remains NOT STARTED / NOT READY.


## Active head update — Senior Session 52 (2026-11-28)

- Active B2 branch head after B2-A review and control synchronization: `2ba6fa07c9b76e3cccb3f891c4418dee22a3f52d`.
- PR #10 remains OPEN / DRAFT / UNMERGED; head branch `senior/m5-b2-identity-reconciliation-2026-11-27`; base `jobs/m5-primary-recovery`.
- B2-A junior submission `2e23d9ee3faec06302bda059e46ecfc0c2c2fc34` was selectively integrated by senior commit `caf07024d00e3f72e10c041dc73a0247090c8d52`; follow-up control synchronization commit `2ba6fa07c9b76e3cccb3f891c4418dee22a3f52` records task acceptance and roadmap/session updates.
- No merge, deployment, branch rewrite or canonical/application change.


## B2-B task activation — Senior Session 53 (2026-11-28)

- Active senior branch was independently compared to the recorded exact head `3e5aa0eb21b86bd83d446639e23577bb4e14a5d4`; the compare result was IDENTICAL, with the development base `271595d05963fc1414fd3edf3afd3d057475b30e` 733 commits behind.
- B2-B task packet was added to `JUNIOR_TASKS.md`; senior-created isolated branch `work/junior-b2-B2-B-identity-family-evidence-2026-11-28` starts at `3e5aa0eb21b86bd83d446639e23577bb4e14a5d4`.
- B2-B is READY for bounded evidence collection only. Junior branch is not PR #10 head and must not be made its head. Senior selectively integrates accepted artifacts into the existing senior branch/PR #10.
- PR #10 issue state is OPEN. Direct head/base/draft fields were not exposed by the available connector; the latest direct PR metadata check remains a required pre-integration step. The prior verified PR #10 base is `jobs/m5-primary-recovery`; head branch is the active senior branch.
- No merge, retarget, force update, deployment or canonical/application/reader/DB/security change.


## Owner-directed senior-only B2-B execution — Senior Session 54 (2026-11-28)

- Owner directive D-PC-036 retires junior execution for this project. Senior is sole developer/controller unless the owner explicitly reverses this direction. Historical junior branches and records are retained for auditability only; they are not active work locations.
- B2-B was executed directly on this active senior branch and existing PR #10. No junior branch was used; no local checkout was switched or cleaned.
- B2-B evidence outputs: 268 identity rows, 145 P4-host rows, 62 assignment/family rows, 19 literal family differences and 184 source-reference manifest entries, plus method/gaps, submission report and Senior Session 54 report.
- Evidence commit chain includes identity register `ae73b0020405d5042ee3393a80baf4ad1c1d49b7` (later enriched), final method/report/session commits through `26d226bbc287d090290203cf793b889b07720b35`, and governance synchronization continuing on this branch. No canonical/application/reader/DB/security/deployment/production edits.
- B2-B ACCEPTED WITH QUALIFICATIONS as an evidence dossier only. PR #10 remains the sole integration path and is OPEN/DRAFT/UNMERGED. No merge, retarget or deployment. B2/G-02/CF-M5-07/M5 remain unaccepted/open as previously recorded.


## Active head update — Senior Session 55 (2026-11-28)

- Immediately before this branch-authority synchronization, PR #10 was independently re-fetched: OPEN / DRAFT / UNMERGED; head branch `senior/m5-b2-identity-reconciliation-2026-11-27` at `b24bd56542da869b5bba818c314553980933f78e`; base `jobs/m5-primary-recovery` at `271595d05963fc1414fd3edf3afd3d057475b30e`.
- B2-C register, method, validator, tests, workflow, Session55 report and project-control updates are all committed to the same active senior branch and existing PR #10. No competing B2 branch or PR was created.
- B2-C exact-SHA workflow 46148577338 PASS on `e2d617829dd41500a99427b6c108deb7db742a8a`; subsequent commits are control/report synchronization only. The first failed run 46148535946 remains preserved.
- PR #10 remains the only B2 integration path. No merge, retarget, force-push, deployment, production action, canonical/application/reader/DB/security change or branch deletion.
- **Reverify the live PR #10 head/base/state at the beginning of every subsequent session.** The head will advance as this and later session-control commits are added.



## Session 56 active-head and B2-C seal update — 2026-11-28

- B2-C accepted with qualifications as a bounded evidence/reconciliation deliverable; exact-head validator and ten tests passed in Actions run [46150821694](https://github.com/eduapexia-hub/apexia/actions/runs/46150821694) on candidate SHA `041c5e480d79f8af5bc3a691c9ea4d7f3ecd9d9e`.
- Session55 capture run [46148935082](https://github.com/eduapexia-hub/apexia/actions/runs/46148935082) PASS; manifest, 10 route GET bodies/hashes and three fail-closed outcomes are stored under the B2-C evidence folder.
- PR #10 remains the sole integration path; OPEN / DRAFT / UNMERGED. Re-fetch live PR head/base/state after all Session56 control commits before handing over; do not merge, retarget or create a new PR.
- B2-D is COMPLETE_WITH_QUALIFICATIONS as a bounded evidence/recovery-disposition deliverable. The owner-approved 15-case register records source-unrecoverability only; original 13+2 substantive content remains unknown and R-001/R-002 carry forward. No population substitution. B2-E is next and NOT STARTED.
- No merge, force-push, branch deletion, production deployment or protected application/canonical/reader/DB/security change.


## Session 56 live PR verification — 2026-11-28

Immediately before the Session56 report-index/current-state synchronization commit, PR #10 was independently re-fetched: OPEN / DRAFT / UNMERGED; head branch `senior/m5-b2-identity-reconciliation-2026-11-27` at `956bed8b1a0b3c5f12620541dec4ec4b7d4dbb1a`; base `jobs/m5-primary-recovery` at `271595d05963fc1414fd3edf3afd3d057475b30e`. Compare: 805 commits ahead, zero behind. No merge, retarget, competing PR or branch change. The subsequent report-index/current-state synchronization is control-only; always re-fetch the live PR head/base/state at the beginning of the next session.

B2-C evidence validation remains green on its exact candidate SHA `041c5e480d79f8af5bc3a691c9ea4d7f3ecd9d9e` (run 46150821694); the B2-C implementation/register/manifest/test paths were not modified by the report-index/current-state synchronization.


## Senior Session 57 — live branch and audit-PR verification (2026-11-28)

Immediately before Session57 control updates, PR #10 was re-fetched: OPEN / DRAFT / UNMERGED; head branch senior/m5-b2-identity-reconciliation-2026-11-27 at 9b0c26bd1c3da0836cdaf93c8bad01b3fcc72c1f; base jobs/m5-primary-recovery at 271595d05963fc1414fd3edf3afd3d057475b30e; compare 826 commits ahead / 0 behind. PR #10 remains the only B2 integration path. Session57 control commits advance the branch after this check; the next session must re-fetch the live PR head/base/state.

Independent audit PR #1 remains OPEN / UNMERGED on audit/m5-independent-dossier at 55924701ece555411c59841dba9770cd59bc0558. It is documentation-only and its 17-file audit dossier was reviewed read-only; no file on the audit branch was modified. The audit branch compares 4 commits ahead / 279 behind the current development base. Preserve the dossier and PR unchanged unless the owner explicitly authorizes an action.

No local working tree was observable through the GitHub connector; no local checkout or cleanup was performed. No merge, retarget, force update, deployment, production action or canonical/application/DB/security change occurred.


## Session 57 post-control recheck — 2026-11-28

After the Session57 project-control synchronization, PR #10 was re-fetched: OPEN / DRAFT / UNMERGED; head senior/m5-b2-identity-reconciliation-2026-11-27 at 1ea9d4dbd2b72c8e16c350ef2f59d5a78cade5c7; base jobs/m5-primary-recovery at 271595d05963fc1414fd3edf3afd3d057475b30e; compare 838 ahead / 0 behind. The session report commit will advance the branch again; the next session must re-fetch the live head/base/state. PR #1 remains OPEN / UNMERGED and its audit branch is unchanged.


## Session 59 branch and PR verification — 2026-11-28

Immediately before the B2-E report/control synchronization, PR #10 was re-fetched: OPEN / DRAFT / UNMERGED; head branch senior/m5-b2-identity-reconciliation-2026-11-27 at 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440; base jobs/m5-primary-recovery at 271595d05963fc1414fd3edf3afd3d057475b30e. Exact candidate Actions run 46157736831 succeeded. The Session59 report/control commits advance the branch after that code/test candidate; the next session must re-fetch live PR head/base/state before any action. PR #10 remains the only B2 integration path. No merge, retarget, force update, deployment or production action was performed.


## Session 59 closeout recheck — 2026-11-28

At closeout PR #10 was re-fetched: OPEN / DRAFT / UNMERGED; head senior/m5-b2-identity-reconciliation-2026-11-27 at c3b3a8b0702a9d4471beabafbe21fb535b903ae9; base jobs/m5-primary-recovery at 271595d05963fc1414fd3edf3afd3d057475b30e. Post-evidence/control B2-E Actions run 46158309467 passed on 5765526d0b54713aa146dc9eafa0d442e2fb95b1. The final c3b3a8b... commit is documentation-only; M5 code/tests remain exactly as validated. Re-fetch PR metadata before the next action.


## Senior Session 60 — B2-F preflight and active branch (2026-11-28)

- Starting branch head: `a6289bf97f979c25cf4f7d91d1fa31f4e1eb360e`.
- Exact B2-F static candidate: `7afc79acacf6bba929d3e8854e4cbe630870b3c5`, Actions run 46159989223 PASS; artifact 15269401773.
- Pre-report/control head: `876265050d3769ceb089c765ecd5d48705ed7aba`; Session60 evidence/control commit: `1d9835d2d84fa9ef881f5c5ab71e57038ad57389`.
- PR #10 remains OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- Only B2-F is active. B2-G/H NOT STARTED. No branch/PR merge or base-branch change.


## Senior Session 60 final continuity record — 2026-11-28

- Starting active branch HEAD: `a6289bf97f979c25cf4f7d91d1fa31f4e1eb360e`.
- Exact B2-F static candidate: `7afc79acacf6bba929d3e8854e4cbe630870b3c5`; Actions run 46159989223 PASS; artifact 15269401773.
- B2-F report/evidence sync commit: `1d9835d2d84fa9ef881f5c5ab71e57038ad57389`.
- Latest pre-roadmap/closeout head: `2f8adfb0ee2e8642c4f14d75c3ec15858dfef19e`.
- PR #10 remains OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- B2-F IN_PROGRESS / BLOCKED. B2-G/H NOT STARTED. Re-fetch live branch and PR before any further work.


## Senior Session 60 — latest B2-F branch/deployment follow-up

- Current active branch head before this record: `ad7708f255275e096d01ba4a1c891b19e5eaf8f5`; PR #10 OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- Latest completed B2-F static run 46160151310 PASS on `a479a21b3554761ac40673607cb992de94542e89`; artifact 15268949533.
- Cloudflare branch preview `https://senior-m5-b2-identity-reconc.apexiawb.pages.dev` is verified from the Cloudflare bot comment; deployment success is confirmed for commit `3a8f32d`, not yet for current head `ad7708f`.
- Read-only preview HTTP smoke added to B2-F workflow; run 46160565375 is pending/in progress. No browser JS/interactive test or production deployment.
- B2-F IN_PROGRESS / BLOCKED; Supabase read-only integration still required; B2-G/H NOT STARTED.


## Senior Session 62 — live branch and PR closeout recheck (2026-11-28)

- PR #10 re-fetched after Session62 report/control/evidence commits: OPEN / DRAFT / UNMERGED; head branch `senior/m5-b2-identity-reconciliation-2026-11-27` at `4d060acbc704936cb384d019cf1c668e808c49d3`; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- Compare remains 911 commits ahead / 0 behind. PR metadata currently reports `mergeable=false`; do not merge or retarget. No B2-G/H work was created.
- Session62 added only the report, control-centre records and read-only Supabase audit addendum. No application/canonical/reader/DB/migration/security/deployment code was changed.
- The next senior must re-fetch PR #10 and branch head before any work. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED; B2-G/H NOT STARTED.


## Session 69 branch state — 2026-11-28

- Active branch remains `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 remains OPEN / DRAFT / UNMERGED against `jobs/m5-primary-recovery`. No merge, retarget or deployment performed.
- Session 69 started at `5f4576f4625d5a54cf91f237bd01cb02282c3cf9`; implementation/evidence HEAD before control-archive synchronization was `629c4c2a888f09b8b3247c15c803650116339ce3`.
- Compare from the last application-code validation SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6` to Session 69 implementation HEAD showed documentation/evidence-only changes; no application or workflow files changed. The code SHA remains the last tested candidate.
- Production Supabase was read-only. All schema/security writes were confined to the existing Free validation project. B2-F remains NOT ACCEPTED; B2-G/H NOT STARTED.
