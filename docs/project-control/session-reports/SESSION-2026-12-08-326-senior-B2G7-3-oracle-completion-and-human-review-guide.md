# Senior Session 326 — Oracle completion pass and human-review guide

**Date:** 2026-12-08
**Branch:** `senior/b2g73-integrated-design-2026-12-07`
**Status:** ASSERTION SPECIFICATION EXPANDED; STRUCTURAL CHECK PASS; NO EXECUTABLE ADAPTER OR SEMANTIC TEST RUN; HUMAN REVIEW GATE OPEN

## Work completed

Expanded the Session 325 machine-readable A01–A30 oracle to include 97 individually identified per-case semantic assertion requirements plus 12 global assertions. Assertions were derived from Session 320's existing semantic contract; not invented as observed outputs. Fetch-back JSON audit confirms 30 cases, every case has assertions and unique assertion IDs, 97 total requirements, and 12 global invariants.

Oracle blob SHA: `f5d73570a4a70f1be190671f342fba98735ba62e`.

**Qualification:** This is a machine-readable assertion specification, not computed expected-output snapshots, executable predicates, an adapter, or semantic test results. It provides an implementer/test writer a clear checklist; a reviewed implementation and sandboxed harness are still required.

## Compatibility and isolation findings retained

Session 317/318/315 records show a bounded, not exhaustive, compatibility review. Existing legacy inputs/snapshots include 35 exam-family rows, 268 authorities, 145 exam-post edges, 59 exam-authority edges, 380 authority-post edges, and empty cycle arrays. Jobs build deletes/rebuilds `public/jobs`; feeds write CSV/RSS/sitemap and remove a retired sitemap; Life Engine build writes generated catalogue/pages and derives its root from its own module path; `npm run build` calls Supabase-fetching syllabus generator and writes export/generated SQL; SyllabusMapEditor exposes live DB writes; old candidate test script writes hard-coded `/home/user/` and imports a case-sensitive missing path. None were run.

No OS-level network-disabled sandbox is available/verified in this session. Session 318 fetch sentinel/static dependency checks are code-level defenses only, not proof of network isolation. CA-06 remains NOT PROVEN; do not execute a harness that requires hard isolation until suitable sandbox is confirmed.

## Human independent review required — exact scope

Reviewer must be a natural person other than the implementing senior and must inspect corrected exact HEAD, not only old Session 324 SHA. Required review set:
1. Session 314 owner-approved identity/provenance contract (architecture direction, scope and non-approval boundaries).
2. Session 320 pure adapter/result contract and 30 semantic case expected outcomes.
3. Session 319 structured A01–A30 fixture draft, now schema v2 with Session 325 A18/A27/A29 corrections.
4. Session 326 oracle (97 case assertions, 12 global invariants).
5. Session 318 offline harness safety contract (H0–H6, temporary-root containment, network/isolation limitation, parity/failure/rollback rules).
6. Session 315 consumer/reversible adapter matrix and Session 317 source/output compatibility addendum.
7. Session 324 conditional AI review report, Session 325 corrective report, and current blockers/control state.

Reviewer must decide:
- Are event/cycle identity rules sound, especially no merge from generic index/title/date and route-specific cycles retained?
- Are source Artifact/Version/Locator/Span and source-role/claim-scope rules coherent; does A18 test both equal retained-byte positive and NOT_PROVEN negative; do A27/A29 prevent evidence transfer/identity ambiguity?
- Are official hierarchy, variable-depth parentage, editorial-vs-official boundary and namespace crosswalks fail-closed?
- Do all A01–A30 cases and 97 assertions express correct and sufficient expected outcomes? Identify omissions or ambiguous assertions.
- Does the provisional adapter/result envelope preserve legacy data and avoid production-schema implication?
- Is compatibility inventory sufficient for design review, with known bounded-search limitations accepted or further search required?
- Are harness staging, destructive generator boundaries, no-network qualification, input immutability, determinism, failure injection and rollback safe? Network isolation is currently NOT PROVEN.
- Are Session 324 findings corrected, and what PASS / CONDITIONAL / FAIL / NOT VERIFIED remain?

Reviewer deliverable: report with reviewer name/role and independence declaration, exact branch and HEAD SHA, reviewed artifact paths, findings classified PASS/CONDITIONAL/FAIL/NOT VERIFIED, exact corrective actions and acceptance conditions, and final verdict (PASS / CONDITIONAL / FAIL). Any condition must be concrete and assigned; reviewer may reject or request changes.

## Owner's review instructions and separate go-ahead

Owner can review design direction and test specification but should not claim to have run semantic tests or independently audited source. Read the human-review packet and answer using the template provided in the chat. If you accept the design for next-step implementation, explicitly approve a separate exact-scope implementation decision after the independent human review is completed. Do not use a broad "continue" approval as schema/DB/runtime authorization.

## Next

1. Human reviewer exact-HEAD review.
2. Resolve their findings; update oracle and report; re-review if SHA changes materially.
3. Confirm an OS-level network-disabled sandbox is available or explicitly redesign test plan to avoid claiming isolation.
4. After human review, owner gives separate exact adapter/harness implementation decision.
5. Implement only in isolated test scope; H0/H1/H2 then H3/H4/H5/H6, with all legacy/production writes forbidden.
6. B2G-7.3 seal review only after all acceptance conditions and evidence; then separately proceed B2G-8.

No adapter, harness execution, semantic tests, generators/build, database, canonical data, production output, CI, deployment, billing or PR merge was performed.
