# NEXT SENIOR HANDOVER — B2G-1 (Session 99)

**Date:** 2026-12-01 | **Repo:** `eduapexia-hub/apexia` | **Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Last GitHub HEAD verified:** `265a22df5c23cb73c3ef90f043875cf45d29b6fc`  
**PR #15:** OPEN / UNMERGED. **B2G-1:** IN PROGRESS / NOT ACCEPTED / NOT SEALED. **B2G-2:** BLOCKED. **B2F G-11:** DEFERRED / OPEN / NOT SEALED.

## Read first
1. `ApexJobMasterGPT.md` (Library operating agreement; mandatory).
2. This handover, session-reports README, latest Sessions 98 and 99.
3. `CURRENT_STATE.md`, `BLOCKERS.md`, `WORK_REGISTER.csv`, `DECISIONS.md`, `B2G-1_ACCEPTANCE_PLAN.md`, F16 disposition/evidence.
4. Verify live branch, HEAD, PR and complete working diff before any edit; never assume this recorded SHA is still HEAD.

## Owner environment fact — IMPORTANT
Owner explicitly confirms **Termux is already linked to GitHub through OAuth**. Treat this as an existing owner-configured authentication route for Git operations; do not ask for PAT/token or reconfigure OAuth. Do not store credentials. OAuth linkage does NOT mean the extracted Termux checkout auto-syncs with GitHub, nor does it preserve shell current directory after a process/session restart. Agent has not independently inspected Termux's OAuth configuration.

## Latest owner-provided Termux evidence (not yet pinned to a local SHA)
Owner reports:
- `node app/jobs/_gen/static-csv.mjs --check`: PASS, all five CSV projections byte-identical (authorities 44,915; exams 13,298; posts 19,155; notices 2,620; registers 2,469 bytes).
- `node app/jobs/_tests/assert-b2g1-data-foundation.mjs`: PASS, 18 checks, 7 warnings, 0 failures. Snapshot counts: authorities 268, exams 35, posts 348, registers 4, notices 7, vacancies 7.
- Warnings: 13 research-added WB-DA rows lack canonical evidence_url; 6 PSC-linked exam semantics need review; Purulia Memo 990 stale public_state; 59/59 exam_authority edges labelled conducting; 35/35 exams lack first-party source_url; 348/348 posts lack public first-party source_url (321 internal traces, 27 untraced; external ledger 12 exact, 8 review, 1 candidate, 6/27 no external record); 0 vacancy_post joins.
- This is owner-supplied output, but no `git rev-parse HEAD` was obtained. Do not label it as testing HEAD `265a22d...`.

## Purulia discrepancy / Termux recovery
GitHub at verified HEAD has Memo CMOH/Samiti/990 `public_state=closed` in internal relations, public notices JSON and CSV. Memo 1039 and Memo 3158 remain separate/open. Snapshot-at-export semantics approved by owner; F16 Purulia state subtask resolved.
Owner tried `git rev-parse HEAD` but Termux was at `/`, so Git replied “not a git repository”. The owner has NOT run the proposed repository-location search yet. Do not repeat Git/Node commands from an unconfirmed cwd. First locate existing checkout read-only (prior known extraction path pattern: `$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`; verify it exists—never assume). Then `cd` to confirmed root and inspect `pwd`, `git rev-parse --show-toplevel`, `git rev-parse HEAD`, `git branch --show-current`, `git status --short`. Preserve all local changes. Only then compare local SHA/files with GitHub and decide whether a safe fetch/pull is needed. OAuth is already configured per owner; no credentials should be requested.
**Correction to prior assistant claim:** byte count vs JavaScript character count alone is not evidence of a different file. Compare exact bytes/hash or content, not 2,620 bytes versus 2,614 characters.

## Remaining work — agent-owned unless a genuine owner decision arises
- F03: source/cycle/semantics review across all 35 exams; six PSC-linked semantic cases are priority; do not bulk-edit undated umbrella rows or infer missing syllabi.
- WB-DA: capture canonical official evidence URLs for 13 research-added rows; qualify UDMA count wording.
- F07: inspect all 59 exam_authority edges individually with cycle-aware primary evidence; do not bulk-change role `conducting`.
- Post provenance: research 348 posts; reconcile 321 internal traces, 27 untraced, 12 exact external, 8 review, 1 candidate, 6/27 no external record. Never fabricate official URLs.
- Vacancy/post: inspect 7 vacancy/notice records and attachments; establish only evidenced links; zero joins is a real gap, not a pass.
- Department withholding: 238 post_department endpoints remain withheld; resolve evidence/contract safely.
- Consumer/data contract, trust/rollback, exporter/runtime, final exact-SHA tests and all B2G-1 acceptance gates remain.
Research, evidence indexing, code/tests and documentation are senior-agent work. Owner should only be asked for source files/access or explicit decisions genuinely unavailable to the agent. Keep budget strictly zero; no paid tools/resources. No production/DB/Supabase writes, secrets, deployments, Actions, merges or destructive Git operations without exact owner approval.

## Session/Termux continuity rule — mandatory for every agent
- Termux process restarts can reset cwd; never assume `$PWD`. Put an explicit `cd "$ROOT" &&` in every repo command, after verifying ROOT.
- If Termux restarts, re-establish cwd; do not make the owner rerun tests already passed on the same exact SHA.
- Every test record must state exact local HEAD, branch, dirty status, command, complete output and environment. If SHA/input changed, rerun relevant checks; otherwise reuse verified evidence.
- GitHub OAuth is configured, but checkout sync remains explicit. Never assume GitHub edits instantly appear in extracted files.
- First work is recovery and local/GitHub reconciliation, not repeating the validators blindly.

## Next actions
1. Verify GitHub HEAD/PR and read latest project-control/archive.
2. Locate Termux checkout and pin its exact SHA/status; compare to GitHub. Resolve Memo 990 warning only after confirming local snapshot.
3. Continue agent-owned evidence work in priority order F03/WB-DA/F07/provenance/vacancy/department; update canonical data only under established approvals.
4. Run required final checks once on exact candidate SHA; record output and remaining warnings.
5. Update control centre and create a new session report/handover. Never call B2G-1 sealed until all acceptance gates and owner acceptance are satisfied.

**No B2G-1 seal, B2G-2 start, or B2F G-11 resumption is authorized by this handover.**
