# Senior Session 147 — F03 exam source_url consumer compatibility audit

**Date:** 2026-12-01  
**Role:** Sole Senior / project controller  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `6013809a3ef4d5cf177dd8101fd6c32fa394af3c`  
**Substantive audit commit / end-of-review SHA:** `286d9e464318579e5ade49252ae7d4176da16970`  
**PR:** #15 OPEN / DRAFT / UNMERGED

## Findings
1. All 35 current exam-family records in `public/data/jobs/exams.json` still have `source_url: null`.
2. The read-only static CSV exporter includes `source_url` in the seven-column exam projection, and the offline validator requires the field and checks JSON/CSV parity.
3. The Jobs HTML exam detail renderer in `app/jobs/_gen/build.mjs` does not read `e.source_url`; it hardcodes a statement that no official examination link exists. Thus a future approved source URL would appear in CSV but the HTML would still say no official exam link is recorded.
4. The current `B2G-1_EXAM_SOURCE_ROUTE_CANDIDATES_2026-12-01.csv` contains authority-homepage candidates marked `AUTHORITY_LEVEL_CANDIDATE_ONLY_NOT_EXAM_EVIDENCE`; these are not valid exam source URLs.
5. Many exam families are composite or multi-cycle (co-operative, Panchayat, WBMSC/municipal, power utility, WBHRB, High Court/district judiciary, WBSSC, etc.). A single scalar source URL cannot safely represent one specific notice if the canonical record spans multiple cycles/employers.
6. The six PSC-linked exam records have the bounded Session 136 dispositions; do not reopen broad research. MVI Technical 18/2024 remains separate and null-preserving absent new first-party evidence.

## Work changed
- Added `docs/b2g/B2G-1_F03_EXAM_SOURCE_URL_CONSUMER_COMPATIBILITY_SESSION147_2026-12-01.md`.
- Appended consumer/field-scope findings to `docs/b2g/B2G-1_EXAM_CONTENT_PATCH_PROPOSAL_2026-12-01.md`.

Documentation only. No canonical exam data, source URLs, CSV, application code, generated HTML, database/Supabase, production, security/RLS, deployment, Actions, secrets, billing or paid resources changed. No runtime tests/build were run.

## Proposed direction (not approved/implemented)
- Define `exams.source_url` as a family-scope source pointer only when the first-party source genuinely covers the entire canonical family or a clearly scoped official index.
- Keep individual cycle notices/schemes/corrigenda/results in an additive cycle-scoped evidence structure after owner approval.
- Add a conditional HTML link through the existing safe `officialLink` helper when `e.source_url` is verified; retain the current null disclosure otherwise.
- Prepare a 35-exam coverage ledger distinguishing family-level vs cycle-level evidence before any source_url population.
- Review the consumer patch and any schema change separately; obtain explicit owner approval.

## Next actions
1. Build the 35-exam family/cycle source coverage ledger from Sessions 93–132; do not use authority-homepage candidates as exam evidence.
2. Present exact field semantics and the conditional HTML consumer diff for owner review.
3. Continue remaining B2G-1 gates: F07 37 unbound legacy edges, WB-DA 13-row evidence proposal awaiting owner approval, post provenance, register evidence, vacancy/post, department, snapshot, trust and rollback.

**Status:** F03 HIGH / OPEN; F07 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.
