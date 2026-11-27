# B1 source-universe consolidated evidence ledger

**Workstream:** M5 / B1 / R1 — Independent official source-universe discovery  
**Ledger revision:** 1  
**Created:** 27 November 2026 (Asia/Kolkata)  
**Base development ref:** `jobs/m5-primary-recovery@06eae4effcdafcb11f50de1636e66e7bb10bea91`  
**Work branch:** `senior/m5-b1-source-universe`  
**Scope:** Consolidation of already accepted B1 discovery slices. Evidence-only; no canonical catalogue changes.

## Purpose and data contract

`B1_SOURCE_UNIVERSE_LEDGER.csv` consolidates the row-level observations from:
- J-SOURCE-001: 53 IGOD department entries;
- J-SOURCE-002: 21 IGOD Boards / Undertakings entries;
- J-SOURCE-003: 18 IGOD Statutory / Autonomous Bodies entries;
- B1-UNI-01: 31 WBSCHE State University entries;
- B1-UNI-02: six WBSCHE universities under departmental purview;
- B1-COURTS-BOARD-01: 25 court/Board site additions (24 court hosts plus WBKVIB).

The ledger contains **154 source-observation rows**. This is a count of source-list observations, not unique organisations, official hosts, recruiting employers, active recruiters or job feeds. Directory categories overlap. The source-batch identifier is retained on every row; original evidence files remain unchanged.

## Reconciliation method

- The current authority JSON contains 268 records and 218 non-empty host values after lowercase and leading-`www.` normalization. This exact-host comparison does not infer semantic aliases, shared hosts, ownership or legal identity.
- Each observation retains its original match/evidence/role values where supplied. University/court rows preserve the earlier senior's discovery disposition and are not upgraded merely by appearing in this consolidated ledger.
- `exact_host_match_to_268` is a mechanical comparison against the 268-row authority JSON snapshot. `NO` means only no exact normalized host equality; it is not proof of a new legal authority or new recruiter.
- Missing destination, failed fetch, no link, ambiguous match, stale/moved URL, limited homepage review and unverified role remain explicit. None is converted to a negative finding.
- Recruitment role is copied from the earlier row only where it was explicitly recorded. A university/court/board website is not automatically a recruiter or examination-conducting body.
- The 54-row non-corpus audit is deliberately excluded: it reconciles to existing non-corpus catalogue rows and is not an addition batch. The 21 syllabus-source leads are also excluded because they belong to B5.

## Source batches and preserved boundaries

| Batch | Rows | Interpretation |
|---|---:|---|
| J-SOURCE-001 | 53 | IGOD department category only; accepted with qualifications |
| J-SOURCE-002 | 21 | IGOD Boards / Undertakings direct results only; accepted with qualifications |
| J-SOURCE-003 | 18 | IGOD statutory/autonomous direct results only; accepted with qualifications |
| B1-UNI-01 | 31 | WBSCHE State Universities; mixed URL/recruitment evidence |
| B1-UNI-02 | 6 | WBSCHE departmental-purview universities; separate population |
| B1-COURTS-BOARD-01 | 25 | 24 court sites plus WBKVIB; exact-host candidate additions only |

## Known limitations

1. This revision consolidates accepted material; it does not rerun every first-party fetch or recompute the original capture manifests.
2. The department, board and statutory/autonomous CSVs contain inaccessible/ambiguous/no-link cases and mixed evidence statuses. Their senior review reports remain authoritative for the acceptance boundaries.
3. WBSCHE directory-listed URLs may be unsafe, stale, repurposed or domain-mismatched. In particular, do not use the WBSCHE-listed RRGU `.org` link; retain the existing `.ac.in` candidate. Jadavpur, Darjeeling Hills, WBUAFS and WBUHS host relationships retain their recorded qualifications.
4. The court batch's exact-host comparison does not settle court committee, recruiting authority, employer, notice issuer or application destination.
5. No aggregate unique authority/site/recruiter count is published from these rows.

## B1.1–B1.6 stage disposition — 27 November 2026

The detailed stage outputs are present on the B1 evidence branch. Do not use the earlier planning text below as an active queue.

| Stage | Deliverable | Verified branch disposition |
|---|---|---|
| B1.1 | Consolidate accepted discovery batches | COMPLETE — 154 prior source observations |
| B1.2 | Official source-category coverage matrix | COMPLETE — source denominators and index conflicts documented |
| B1.3 | Expand official-index populations and secondary IGOD triage | COMPLETE WITH INDEX-VISIBILITY QUALIFICATIONS — 232 primary candidates plus 105 secondary observations |
| B1.4 | Verify shared official identities and recruitment routes | COMPLETE WITH ROUTE QUALIFICATIONS — 15 shared-route observations plus 40 PSU/SPSE route observations |
| B1.5 | Candidate identity, alias, shared-host and duplicate reconciliation | COMPLETE FIRST-PASS — 31 exact, 15 curated aliases, 186 unresolved primary candidates |
| B1.6 | Master ledger and known-gap disposition | COMPLETE — 495 source observations and 12 explicit gap rows |

The 495 rows are source observations, not unique authorities, websites, employers or active recruiters. The 154 + 232 + 105 + 4 population arithmetic is retained only as a provenance grouping; cross-population duplicates are explicitly represented and must not be summed into a unique-entity claim.

## Current limits and next decision

B1 evidence-stage outputs are consolidated, but B1/R1 remains PARTIAL / OPEN. PC-B-001 remains open for 8 unenumerated IGOD Academy/Institution results, 18 unenumerated IGOD Others results, dynamic P&RD lower-tier selectors, the non-exhaustive Finance PSU index and unresolved identity adjudications (186 primary and 44 secondary observations). PC-B-005 remains an owner decision on central-government employers/institutions in West Bengal.

B1.3 and B1.4 are not a canonical-data import. No authority rows, application code, parser/reader, database, migration, Cloudflare configuration or deployment are changed by this evidence package. The B1.4 route matrix deliberately distinguishes a verified source route from a route that is inaccessible to the retrieval tool, historical, shared, identity-only or unresolved.

The next dependent work is B2/B3/B4/B6 and other separately controlled M5 workstreams; do not treat this README as authority to start them or to merge the B1 evidence PR. Owner review and approval are required before integration.

## Files
s

- `B1_SOURCE_UNIVERSE_LEDGER.csv` — normalized row-level evidence consolidation.
- `README.md` — method, boundaries and handoff.
