# Apexia Jobs — Project Control Centre

**Control-centre status:** LIVE on `jobs/m5-primary-recovery` after merged PR #2  
**Bootstrap merge:** `a783d659443953086eeda0f5bfd82b35f5542788` (PR #2)  
**Last verified:** 2026-11-28 (Senior Session 61 — exact-head static and Cloudflare preview HTTP smoke PASS; Supabase read-only audit completed; B2-F remains BLOCKED / NOT ACCEPTED)
## Purpose

This directory is the durable, working project memory for Apexia Jobs. It coordinates the job-source catalogue, competitive-examination inventory, syllabus research handoff, reader engine, evidence, risks, junior assignments and milestone acceptance.

It does not replace:
- the immutable independent M5 audit at `docs/audits/M5-independent-audit/`;
- the existing M5 execution history at `docs/m5/`;
- the canonical public data files at `public/data/jobs/`;
- owner-approved decisions or the master protocol.

## Read these files first in every new session

1. `CURRENT_STATE.md` — verified repository and work status.
2. `MASTER_ROADMAP.md` — milestone order and dependencies.
3. `WORK_REGISTER.csv` — canonical work-package status.
4. `BLOCKERS.md` — unresolved blockers and smallest next action.
5. `DECISIONS.md` — accepted decisions and their authority.
6. `JUNIOR_TASKS.md` — the only authoritative junior assignment queue.
7. `ACCEPTANCE_GATES.md` — what must be proven before M5 can be accepted.
8. `EVIDENCE_INDEX.md` and `FOUNDATION_AUDIT.md` — source evidence and the current engineering assessment.
9. `SESSION_LOG.md` — concise chronological operational handover.
10. `session-reports/README.md` — append-only archive index of detailed session/agent reports; read the latest reports for continuity.

## Source-of-truth order

Apply the user's current master protocol and the latest explicitly owner-approved decision first. Then use the live development branch and its approved project-control records. Preserve the independent audit as a historical finding record. Treat earlier documents, source lists, reconstructed assignments, search results and agent recommendations as evidence leads until verified.

A newer timestamp, filename or higher record count does not by itself make a document authoritative.

## Identity model — do not collapse these entities

Keep separate records for:
- **Authority / organisation:** the department, board, commission, district body, municipality, university, PSU or other public institution.
- **Official website / host:** the organisation's verified web presence; one organisation may have multiple sites and one host may serve multiple organisations.
- **Source route:** the exact official listing, recruitment, career, notice, result or application page.
- **Recruitment responsibility:** conducts an examination, directly recruits, publishes a recruitment notice, accepts applications, or has no verified recruitment role.
- **Examination / recruitment route:** a named process, post, cycle, stages and official scheme/notification.
- **Notice / document:** a specific advertisement, corrigendum, result, panel, admit card or other publication.
- **Syllabus structure:** stage, paper, subject, topic and subtopic. This belongs to the separate syllabus/learning workstream and must retain its official source.

An authority count, host count, source-route count, exam count, notice count and reader-profile count are different denominators.

## Evidence vocabulary

Use `VERIFIED`, `PARTIALLY VERIFIED`, `UNVERIFIED`, `CONTRADICTED`, `BLOCKED` and `NOT APPLICABLE`. Also distinguish implementation status from evidence status and owner acceptance.

For an important factual row preserve its official URL, exact route URL, source identity, observed date, publication date if available, evidence location/excerpt, capture hash where applicable, method, reviewer, confidence, conflicting evidence and next check.

Do not treat a search snippet, directory count, HTTP 200, page-one capture, inserted row or passing fixture as proof of complete recruitment coverage.

## Junior-agent control

The senior controls task selection, scope, allowlisted files, priority, branch/base SHA, review and acceptance. A task must exist in `JUNIOR_TASKS.md` before execution. The junior submits evidence; only the senior can accept or reject it. Separate tasks by non-overlapping output paths. The project-control centre is live after PR #2 merged. Continue to verify live branch HEAD and current record contents before each assignment or consequential action.

## Change control

**B2 branch authority:** `BRANCH_AUTHORITY.md` is the single source of truth for the active B2 branch and PR mapping. Continue only on `senior/m5-b2-identity-reconciliation-2026-11-27` under PR #10. The similarly named `senior/b2-identity-reconciliation-2026-11-27` branch is a retained historical predecessor, not an active work branch.

- The canonical development branch is `jobs/m5-primary-recovery`, not the repository default branch `main`.
- The independent audit branch and PR #1 must remain unchanged unless the owner explicitly approves an action.
- Work on isolated branches and use pull requests for meaningful changes.
- Do not merge, deploy, write to production, alter Supabase, change security or rewrite canonical data without the approvals in the master protocol.
- PR #2 established the documentation-only control centre and was owner-merged. Further meaningful changes use isolated senior/junior branches and reviewed pull requests; small project-control bookkeeping updates may be committed directly by the senior only when non-destructive, scope-limited and protected by an exact expected-HEAD check.
- Never put secrets, credential values or token-bearing screenshots in this directory.

## Product and UX direction

Keep the owner-locked gold/yellow and warm-cream visual system. Prioritise plain language, mobile-first navigation, readable typography, meaningful grouping, accessible tap targets and clear evidence/status language. Avoid a visual redesign until the underlying authority, route and exam records have been audited; do not make an unreliable catalogue look complete through design.

## Key files

- `session-reports/README.md` — indexed session archive and report requirements. Each meaningful agent session adds a separate dated report; this is distinct from task submissions and implementation files.

- `FOUNDATION_AUDIT.md` — current data and job-engine baseline findings.
- `MASTER_ROADMAP.md` — dependency-aware work plan.
- `JUNIOR_TASKS.md` — assignments and submission lifecycle.
- `evidence/source-discovery/README.md` — official directory discovery leads and limitations.


**Current B1 disposition:** B1.1–B1.6 are formally sealed as COMPLETE WITH QUALIFICATIONS under owner instruction. Global R1 completeness remains PARTIAL / OPEN under PC-B-001 and PC-B-005; G-01 is not passed. **B2 is IN_PROGRESS / NOT ACCEPTED:** B2-A/B accepted with qualifications; B2-C/D/E complete with qualifications; B2-F IN_PROGRESS / BLOCKED (static preflight PASS; live environment evidence outstanding); B2-G/H NOT STARTED. G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.

**B1 integration:** PR #9 merged into `jobs/m5-primary-recovery` at `01a1cc8ea54b5064a4029565c259e919faea8e07`. **B2 branch authority:** `senior/m5-b2-identity-reconciliation-2026-11-27` is the only active B2 branch and PR #10 is its sole open/draft/unmerged integration request. `senior/b2-identity-reconciliation-2026-11-27` is retained as the historical predecessor only. See `BRANCH_AUTHORITY.md`. B2 remains IN_PROGRESS / NOT ACCEPTED; B3 not started; M6 closed.


## B2-D handover — Senior Session 58

- B2-D is COMPLETE_WITH_QUALIFICATIONS as a bounded evidence/recovery-disposition deliverable under owner-approved Option 2.
- Evidence: docs/project-control/evidence/B2-D-SOURCE-REVIEW/ (54-row integrity audit, recovered historical 214 register verification, 15-case replacement recovery-disposition, deterministic validator and five tests).
- Original 13+2 substantive content remains unknown; R-001/R-002 remain open carry-forward risks. The 19/44 later discrepancy populations remain separate.
- Exact-head Actions run 46155561898 PASS on 7b9d5a6b3a436f0b25f6ebbee6491bbe317393cf.
- B2-E is next but NOT STARTED. Continue only on the active senior branch and PR #10; no merge/seal or M5 acceptance implied.


## B2-E handover — Senior Session 59

- B2-E is COMPLETE_WITH_QUALIFICATIONS as a bounded offline M5 reader security and technical validation deliverable.
- Exact candidate 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440 passed Actions run 46157736831: 291 M5 tests; B2-C 10 tests; B2-D 8 + 5 tests; production-only npm audit 0 high+ findings.
- Full npm audit found 8 development-toolchain vulnerabilities (1 moderate, 7 high) in the Wrangler dependency chain. Major upgrade deferred; SEC-B2E-001 remains open for owner/B2-G review.
- Report and findings: docs/project-control/evidence/B2-E-SECURITY-TECHNICAL/.
- B2-F/G/H remain NOT STARTED. B2 overall and M5 remain NOT ACCEPTED. Await explicit owner instruction; do not begin B2-F in this handover.


## B2-F handover — Senior Session 60

- B2-F static-export build, route/bank, bundle and 13-path local HTTP smoke PASS in Actions run 46159989223 on 7afc79a.
- Actual Cloudflare preview browser/edge, Supabase deployed catalog/RLS, M5 persistence and backup/rollback evidence remain outstanding. Connect Supabase for read-only inventory.
- B2-G/H remain NOT STARTED; B2/M5 remain NOT ACCEPTED.
