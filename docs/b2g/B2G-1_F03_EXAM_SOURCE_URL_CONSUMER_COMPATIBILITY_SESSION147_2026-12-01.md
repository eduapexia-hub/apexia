# B2G-1 F03 — exam source_url consumer compatibility audit (Session 147)

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `6013809a3ef4d5cf177dd8101fd6c32fa394af3c`  
**Scope:** Read-only review of the 35 exam records, source_url field, CSV projection, HTML consumer and existing source-route proposal.  
**Disposition:** SOURCE FIELD EXISTS; HTML CONSUMER DOES NOT USE IT; FAMILY/CYCLE SEMANTICS NEED AN OWNER-APPROVED RULE.  
**Canonical changes:** none.

## 1. Exact current coverage

- `public/data/jobs/exams.json`: 35 exam-family records; all **35/35 `source_url: null`**.
- `app/jobs/_gen/static-csv.mjs`: exam CSV projection includes `source_url` as its seventh column.
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs`: required exam shape includes `source_url`; JSON/CSV parity checks it.
- `docs/b2g/B2G-1_EXAM_SOURCE_ROUTE_CANDIDATES_2026-12-01.csv`: current route suggestions are authority-homepage candidates and are explicitly marked `AUTHORITY_LEVEL_CANDIDATE_ONLY_NOT_EXAM_EVIDENCE`. They must not be copied into `exams.source_url`.

## 2. Consumer finding

In `app/jobs/_gen/build.mjs`, the exam detail renderer uses the linked authority pages, stages, subjects, posts and notices. It does **not** read `e.source_url`. It hardcodes the statement:

> The database holds no official link for the examination itself. The official site of the body that runs it is linked above.

Therefore even if an approved first-party exam `source_url` is populated and appears in `exams.csv`, the generated HTML page would still tell users that no official exam link exists. The source field currently has a data/export consumer but no HTML consumer.

The proposed minimal consumer behavior (not implemented):
- If `e.source_url` is a verified first-party source within the approved scope, render an explicit “Official examination source” link using the existing safe `officialLink` helper.
- If null, retain the current “no official examination link is recorded” disclosure.
- Do not infer that the authority's homepage is an examination source.
- Do not call a cycle-specific advertisement a source for every historical/future cycle in a broad exam-family row.

## 3. Family vs cycle semantics

A single scalar `exams.source_url` can safely represent only a source whose scope matches the entire canonical exam-family record, or a clearly defined family-level official index. Many current records are composite or span multiple employers/cycles: `coop-bank`, `gp-ps`, `hrb-services`, `municipal-mazdoor`, `wbmsc-services`, `power-je`, `power-oe`, `hc-steno`, `hc-clerical`, `hc-ldc`, `hc-groupd`, `slst`, `upper-primary-tet`, and others. A single notice for one employer, post or cycle cannot support the whole family.

Existing evidence is substantial but mixed in scope:
- Six PSC-linked records have the bounded Session 136 disposition; five have defensible cycle/identity corrections, while MVI Technical 18/2024 remains separate and null-preserving.
- Sessions 100–132 contain first-party source references for many individual cycles and schemes, but some records combine several cycles or employers; some sources are identity/rules sources rather than recruitment notices.
- WBCS 2024 and 2025 must remain distinct; the 2025 two-paper PSC PDF is cancelled/superseded.
- WBSSC 2nd SLST(AT) 2025 is distinct from Upper Primary TET Rules 2025, 1st SLST Special Education and Non-Teaching.
- WBMSC families require employer + advertisement + post + cycle separation.
- High Court/district judiciary and municipal families require employer/committee/cycle split.
- The existing 57-row authority route candidate CSV does not provide exam-level evidence.

## 4. Recommended target policy (proposal only)

1. Define `exams.source_url` as a **family-scope source pointer only**. It may be populated only if the official source genuinely covers the full family identity/definition; otherwise leave it null.
2. Store cycle-specific advertisements, schemes, corrigenda, result notices and their supported fields in a cycle-scoped evidence structure, not by overloading the family-level scalar.
3. Keep source type and scope explicit: identity, statutory rule, advertisement, scheme, corrigendum, test notice, answer key or result are not interchangeable.
4. The HTML consumer should show the family-level link only when that field is populated and retain the null disclosure otherwise.
5. Any cycle-scoped schema addition or shared contract change requires owner approval. A consumer-only link renderer must be reviewed separately against the exact source field semantics.
6. The 35-record coverage ledger should distinguish current null, candidate official source, exact cycle scope, field scope, evidence grade and decision status. No canonical URL is populated from authority-homepage candidates.

## 5. Exact next actions

1. Finish a 35-exam family-vs-cycle source coverage ledger from existing Session 93–132 evidence, with explicit null/partial/verified dispositions.
2. Present the exact `exams.source_url` semantics and proposed role/cycle data contract for owner review.
3. Present the minimal `build.mjs` HTML consumer patch separately, including focused test and rollback.
4. Only after approval, implement the UI consumer change and any data patch as separate commits; validate static CSV parity, enhanced validator, focused tests and generated HTML on exact SHA.
5. Do not reopen the six PSC bounded records without new first-party evidence; retain MVI Technical null.
6. Continue other B2G-1 gates independently.

**F03 HIGH / OPEN.** No code, canonical JSON/CSV, generated HTML, database/Supabase, production, security, deployment, Actions, secret, billing or paid-resource changes were made. No runtime tests/build were run in Session 147.
