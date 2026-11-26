# Senior Session 13 — B0 Original 214-Authority Crosswalk Recovery

**Date:** 2026-11-26 (Asia/Kolkata)  
**Role:** Senior Project Controller / direct execution owner for M5 B0–B8  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `jobs/m5-primary-recovery`  
**Starting verified HEAD:** `65e85f341ff9f808dc6dc26e37f4f76798256495`  
**Latest branch ref before this report was created:** `22602a47d939e46ac788eb9164799d9d90a69fb1`

## 1. Owner direction

Continue M5 from B0 through B8 under senior ownership, use short sequential sprints, do not issue further junior assignments or rework requests, and maintain project-control and session-report continuity. This session was a bounded B0 recovery investigation. No replacement crosswalk was created.

## 2. Objective

Recover the historical `data/authorities.json` (214 authority records with parser/family provenance) and associated `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `db_watch_config`, `host_profiles`, original Git history or sanitized Git bundle. Establish whether the original artifact can be recovered from reachable repository branches, history or retained library material.

## 3. Sources and records inspected

- `docs/m5/M5_BASELINE.md`
- `docs/m5/M5_CARRY_FORWARD.md`, especially CF-M5-07 and its 2026-11-25 follow-up
- `docs/m5/M5_DECISIONS.md`, especially AD-M5-02, AD-M5-05 and AD-M5-12
- `docs/m5/NEXT_RUN.md`
- `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`
- `docs/m5/evidence/register_source/P4_PARSE_READINESS.md`
- `docs/m5/evidence/register_source/build_register.py`
- `docs/m5/evidence/register_source/M5_ASSIGNMENT_OVERLAYS.json`
- `public/data/jobs/authorities.json`
- Library copy of `M5_PROGRESS_REPORT.pdf` (report date 2026-11-23)
- Latest M5 final execution directive and continuation prompt excerpts
- Independent audit F-002, R-002 and B0 in the remediation roadmap
- Current project-control B0/B1/B2 work-register rows

## 4. GitHub search performed

The live GitHub branch list contained 19 refs. Recursive trees were fetched for all 19; all reported `truncated=false`. No `jobs/m5-readers` branch exists in the current branch list.

No tree contained:
- `data/authorities.json`;
- `crosswalk_v2.json/csv`;
- `family_reconciliation.json`;
- `adjudication_register.json`;
- `db_watch_config.json`;
- `host_profiles.json`;
- `register_62_reconstructed`;
- `M5_PROGRESS_REPORT` or `M5_STATUS_CHECKPOINT`;
- Git `.bundle`, `.pack` or `.idx` artifacts.

GitHub path-history queries returned zero commits for the original data/crosswalk/family-reconciliation paths on the current development branch, main, jobs/m0-skeleton, work/senior-project-control-bootstrap and work/senior-review-J-SOURCE-001. Additional current-branch queries for adjudication, db-watch and host-profile artifacts also returned zero.

The current development tree has 3,811 entries; the audit tree has 3,702 entries. The search does not prove an unreachable external archive never existed, but the original artifacts are not recoverable from the reachable refs inspected.

## 5. Surviving source populations and exact checks

### 5.1 Current authority identity corpus

`public/data/jobs/authorities.json` has 268 records and no `parser` field. Current origin counts:
- 214 `corpus`;
- 40 `named-no-URL`;
- 14 `research-added`.

There are 42 records with `source_url` null and 50 with `host` null. These are structural counts only, not completeness proof. The same 268-row content was found on the current development and audit refs.

### 5.2 Current P4 readiness snapshot

`P4_PARSE_READINESS.md` reports 145 hosts:
- 62 LIST-PARSEABLE;
- 46 NO-ANSWER-HERE;
- 21 LIST-NOT-FOUND;
- 16 NEEDS-BROWSER.

This is an undated historical host-readiness snapshot, not a current health report or source-universe register.

### 5.3 Current 62-row assignment register

`M5_FAMILY_ASSIGNMENTS.csv` has 62 data rows and 23 columns. Senior independently checked:
- 62 unique assignment IDs (`M5-FA-001` through `M5-FA-062`);
- 62 unique authority slugs;
- all 62 slugs match existing records in the 268-row authority corpus;
- 62 unique normalized hostnames;
- no duplicate host within the 62-row register;
- all 62 `shared_host` flags are false;
- P4 family counts: 25 S3WaaS, 7 WordPress, 14 custom-ASP/JSP, 14 custom-HTML and 2 NIC.

The CSV has no `authority_id`, `corpus_id` or `source_authority_id` fields. Its family values are reconstructed from P4. Slug linkage is useful but does not recover the historical 214 parser crosswalk or adjudicate the 13 family and 2 listing disagreements.

### 5.4 Rebuild and overlay semantics

`build_register.py` explicitly reads the P4 snapshot and the 268-row canonical authority JSON. The assignment overlay is limited to reader/evidence fields and protects host, authority identity, assignment ID and family. Verified reader profiles keep assignment reconciliation OPEN. This is a reconstruction boundary, not proof that the original source crosswalk has been recovered.

## 6. Historical M5 progress report

The Library copy of `M5_PROGRESS_REPORT.pdf` describes a separate local recovery branch `jobs/m5-readers` at `54ea50b`, dated 2026-11-23. It reports that:
- the original `.git` directory was absent from the restored workspace;
- searches of that sandbox found no original Git objects, bundles or reflogs;
- the local recovery chain was not pushed to origin;
- a 62-row P4-derived reconstruction and other evidence were created locally;
- the local suite was 103 passed / 5 errors at that recovery HEAD, with missing generated evidence causing collection errors;
- Option C (restore original history and reconstruct remaining evidence) was recommended; because no upload had occurred, a labelled 62-assignment reconstruction (Option B) could proceed.

The report's local `jobs/m5-readers` branch is not present on GitHub. Its reconstructed JSON/script and 103/5 test result are not in the current development tree and must not be claimed as current or replayable.

**Critical distinction:** Option B is a labelled reconstruction of 62 P4 assignments. It does not recover the original 214-authority parser crosswalk and does not constitute approval to replace that 214-row source of truth.

## 7. B0 outcome and decision

**B0 remains BLOCKED.** The original source/provenance was not recovered. No replacement crosswalk, generated authority IDs, new family mapping or canonical data change was made.

The project-control register and audit dossier require original provenance or explicit owner approval for a replacement. The owner's instruction to take senior responsibility and the historical Option B instruction do not remove that specific approval condition for replacing the original 214-authority source.

Unblocking paths:
1. Recover the original `data/authorities.json` and associated crosswalk artifacts from a provenance-verifiable commit/archive; or
2. Obtain explicit owner approval for a separately labelled replacement with a deterministic identity strategy, row-level evidence for every conflict, preserved previous values, rationale and reversal path.

Until then, do not promote P4's 25/7/28/2 family split to authoritative status; do not treat the 62-row CSV as equivalent to the 214 crosswalk; keep B2 global 268/145/62 reconciliation open.

## 8. Repository changes

Created:
- `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`

Updated:
- `docs/project-control/WORK_REGISTER.csv` (B0 remains BLOCKED with precise evidence)
- `docs/project-control/BLOCKERS.md`
- `docs/project-control/DECISIONS.md` (D-PC-021)
- `docs/project-control/EVIDENCE_INDEX.md`
- `docs/project-control/CURRENT_STATE.md`
- `docs/project-control/SESSION_LOG.md`
- `docs/project-control/ACCEPTANCE_GATES.md`
- `docs/project-control/MASTER_ROADMAP.md`
- `docs/project-control/session-reports/README.md`
- Project-control README

All changes are documentation/evidence only. No canonical data, application code, reader/parser, database, migration, deployment configuration or audit-dossier file changed. No application tests were run.

## 9. M5 status and next sprint

- B0: BLOCKED.
- B1: OPEN / IN PROGRESS; source discovery can proceed independently.
- B2: OPEN; global reconciliation depends on B0 and B1.
- B3: OPEN.
- B4: PARTIAL.
- B5: OPEN.
- B6: PARTIAL.
- B7: OPEN.
- B8: BLOCKED.
- B9: OPEN and gated by B3–B8.
- B10: NOT_STARTED.
- B11: DEFERRED.

M5 remains NOT ACCEPTED. M6 remains CLOSED.

**Next sprint:** B1 senior-only official-source universe discovery. Extend beyond the accepted IGOD E051 Statutory / Autonomous Bodies slice. Keep candidate sources, role evidence and provenance in a separate evidence inventory; do not edit canonical authority data before B0/B2 is resolved. No junior tasks or rework loops.
