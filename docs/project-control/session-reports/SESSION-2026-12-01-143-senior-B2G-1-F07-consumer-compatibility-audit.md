# Senior Session 143 — F07 consumer compatibility and cycle-scoped migration audit

**Date:** 2026-12-01  
**Role:** Sole Senior / project controller  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `13fc5903c37ceb70c04b1d57df3cf54b5568c6df`  
**Substantive audit artifact commit / end-of-review SHA:** `48aa21a0d0e54e9de18c630d79854c6b6500cf95`  
**PR:** #15 OPEN / DRAFT / UNMERGED

## Instruction and recovered state
Owner requested continued work on F07 and the remaining B2G-1 gaps. Recovered `ApexJobMasterGPT.md`, latest session archive and project-control state; verified the live branch and PR head before work. Re-read the 59-edge matrix, role vocabulary proposal, Data Contract v1 proposal, focused F07 evidence from Sessions 123–130 and exact source consumers at the starting SHA. No junior work was assigned or used.

## Findings
The exact committed `relations.json` contains 59 `exam_authority` edges across 35 exam families and 17 distinct linked authority identities; every current edge uses `role: "conducting"`.

Read-only source audit established:
1. `app/jobs/_gen/build.mjs` lines 144–159 builds the conducting-body directory set from all relation membership; it does not filter on `edge.role`.
2. Authority profiles lines 409–425 list all linked exams under “Examinations run”, again ignoring the relationship role.
3. Exam directory/detail lines 457 onward count every edge as a body and render all linked authorities under “Run by”; the explanatory text asserts that the linked body runs the exam.
4. `authorities.json.roles` is a separate legacy corpus role vocabulary rendered by `ROLE_LABEL`; it does not interpret `relations.exam_authority[].role`.
5. The offline validator requires only `exam_slug, authority_slug, role` plus valid endpoints and exact membership parity with `exams.authority_slugs`. It does not validate a role enum, cycle/notice key, evidence URL, evidence grade or scope.
6. Therefore a role-string-only change will not fix public output. Removing/replacing an edge without coordinating `exams.authority_slugs` will fail the existing validator. Role-aware consumers, validator, counts and compatibility migration must be designed together.

Exact source blob IDs are recorded in `docs/b2g/B2G-1_F07_CONSUMER_COMPATIBILITY_AUDIT_SESSION143_2026-12-01.md`. Existing evidence-backed F07 findings remain: PSC/WBSSC duplicate-domain issues; contradicted co-operative, Panchayat and WBERC assignments; Formflix portal misclassification; KPS predecessor/successor omission; WBHRB/WBBPE domain uncertainty; composite employer/cycle families. The 59-row matrix and focused Sessions 123–130 remain the evidence basis; no new source assertion was inferred from a generic homepage.

## Work changed
- Added `docs/b2g/B2G-1_F07_CONSUMER_COMPATIBILITY_AUDIT_SESSION143_2026-12-01.md`.
- Appended the exact consumer-impact and additive cycle-model findings to `docs/b2g/B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md`.
- Updated the B2G-1 acceptance/control records and this session archive.

Both artifact changes are documentation only. No canonical `relations.json`, `exams.json`, `authorities.json`, `NUMBERS.json`, CSV, generated HTML, application code, database/Supabase, production, secrets, Actions, deployment, billing or paid resource changed.

## Recommended design (not approved or implemented)
Use an additive cycle-scoped model: `exam_cycles[]` plus `exam_cycle_authority[]`, with exact cycle/notice identity, controlled role, first-party source URL, evidence grade, effective dates and scope note. Keep exam conductor distinct from recruiting authority, employer, issuer, selection committee, portal, regulator and successor/finalising authority. Preserve the current v1 graph as legacy compatibility until a reviewed migration is approved. Render only verified `exam_conducting_body` links as “Run by”; show other roles under their actual labels. Keep domain aliases separate from authority identities.

## Tests and verification
This was a source-level read-only audit; no runtime tests/build/Termux validation were run. No code or canonical data changed, so no new test pass is claimed. Starting branch and PR head were verified as `13fc5903c37ceb70c04b1d57df3cf54b5568c6df`; substantive F07 documentation artifact commit is `48aa21a0d0e54e9de18c630d79854c6b6500cf95`. A separate archive/control-record commit follows this substantive audit commit.

## Remaining work / precise next actions
1. Build a cycle/notice evidence ledger for all 59 legacy edges, recording exact cycle ID, source URL and role evidence or explicit unresolved/contradicted disposition; do not infer missing cycle IDs.
2. Finish the additive role/cycle contract, alias handling and consumer compatibility proposal, then present the exact schema/implementation boundary for owner approval.
3. After approval only, implement role-aware consumers/validator and a 59-edge before/after crosswalk; preserve rollback and legacy compatibility.
4. Continue the independent B2G-1 gates: F03 full 35-exam source/cycle coverage (do not reopen the bounded six-record PSC research except for new evidence); remaining post provenance (336 null), 13 WB-DA evidence URLs, vacancy/post joins, department reconciliation/withholding, snapshot provenance, trust, rollback and Cloudflare preview evidence.
5. Keep B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

No owner decision was requested yet because the cycle ledger and exact migration crosswalk are not ready for a precise approval request. Do not merge or deploy PR #15.
