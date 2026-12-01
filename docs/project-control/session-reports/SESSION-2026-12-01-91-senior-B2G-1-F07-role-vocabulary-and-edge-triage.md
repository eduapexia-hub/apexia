# Senior Session 91 — B2G-1 F07 role vocabulary and 59-edge triage

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting head:** `f63ee6531b8916c89fd2f45d447743aa566c5467` (from Session 90 handover)  
**PR:** #15, OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01` unchanged  
**Scope:** F07 documentation-only role model and full relationship inventory

## Work completed

1. Re-read the live branch `public/data/jobs/relations.json`, `authorities.json`, exam catalogue and current F07 semantic review.
2. Independently parsed all `exam_authority` relationships: **59 edges / 35 exam slugs / 59 role values all equal to `conducting`**.
3. Mapped every current edge to the current authority and exam names. The resulting 35-row inventory reconciles to all 59 current edges.
4. Created `docs/b2g/B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md`.
5. The proposal defines distinct roles for exam conduct, recruitment, appointment, employer, issuing department, selection committee, application portal, regulator, successor/finalising authority, notice publisher and historical authority. It specifies a cycle/notice-scoped relationship contract and a conservative disposition for every current exam's authority edge(s).
6. Rechecked PR #15 metadata after the proposal commit: OPEN, DRAFT, UNMERGED; base unchanged; head at the proposal commit before this session's project-control archive updates.

## Principal F07 findings

- PSC current and legacy host pairs are duplicate-domain representations, not two separate Commission authorities. The Commission's official 01-02-2024 announcement states its website migrated to `psc.wb.gov.in` and that `wbpsc.gov.in` no longer exists.
- KPS must preserve the 2016 historical WBSSC role and PSC successor/finalising role as separate cycle-scoped facts; current graph omits WBSSC and has PSC represented twice.
- GP/PS edges to DLSA South 24 Parganas and WBSLSA do not match the P&RD District Level Selection Committee framework recorded in the existing review.
- WBERC is a regulator, not the recruiter for WBSEDCL/WBSETCL vacancies. Existing combined power exam rows need employer/cycle split; WBSETCL 2026 recruitment is missing from current edges.
- Formflix is catalogued as a High Court application portal, not a recruiting commission or exam-conducting body.
- Co-operative recruitment remains deliberately unresolved until actual employer, CCE/Chapter XIIIA status, Group-D exception and exact cycle are identified. No automatic MSCWB→WEBCSC substitution is proposed.
- HRB, WBBPE and WBSSC alternate/legacy hosts require canonical identity/alias adjudication rather than duplicate conducting relationships.

## Files changed

- Added `docs/b2g/B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md`.
- Updated project-control state, blockers, session log, evidence index and session-report index to record this work.

All changes are documentation only. No canonical JSON, CSV, generated output, runtime code, database, Supabase, production, secrets, Actions, billing, deployment, PR merge or base branch was changed.

## Verification and limitations

- Read-only source parse confirms 59/59 current edges remain `conducting`; this session did not run runtime tests or the offline validator.
- PR #15 remains OPEN / DRAFT / UNMERGED. No PR review/merge action was taken.
- The role vocabulary and all proposed dispositions are NOT OWNER-APPROVED FOR CANONICAL MUTATION. The proposal is not an implemented schema or data-contract change.
- The full 35-exam primary-source audit, F03/F16, post provenance, department/vacancy mapping, trust/evidence projection, consumer compatibility, runtime verification and rollback gates remain open.
- B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Next work

1. Continue source-backed F07 cycle/notice evidence, prioritising PSC legacy alias, KPS, GP/PS, power utilities, High Court portal and co-operative employer scope.
2. Prepare a machine-readable proposed edge diff only after cycle/notice identifiers and first-party evidence are attached to each candidate row.
3. Continue the unresolved F03/F16 and other B2G-1 acceptance gates; do not start B2G-2 before formal B2G-1 acceptance.
