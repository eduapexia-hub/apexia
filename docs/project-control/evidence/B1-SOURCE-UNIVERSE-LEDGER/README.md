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
| B1.6 | Master ledger and known-gap disposition | COMPLETE — 495 source observations and 13 explicit gap rows |

The 495 rows are source observations, not unique authorities, websites, employers or active recruiters. The 154 + 232 + 105 + 4 population arithmetic is retained only as a provenance grouping; cross-population duplicates are explicitly represented and must not be summed into a unique-entity claim.

## Current limits and next decision

B1.1–B1.6 are formally sealed as COMPLETE WITH QUALIFICATIONS under the owner's 2026-11-27 instruction. Global R1/source-universe completeness remains PARTIAL / OPEN: PC-B-001 remains open for 8 unenumerated IGOD Academy/Institution results, 18 unenumerated IGOD Others results, P&RD lower-tier and district-equivalent reconciliation, the non-exhaustive Finance PSU index and unresolved identity adjudications (186 primary and 44 secondary observations). PC-B-005 remains an owner decision on central-government employers/institutions in West Bengal.

B1.3 and B1.4 are not a canonical-data import. No authority rows, application code, parser/reader, database, migration, Cloudflare configuration or deployment are changed by this evidence package. The B1.4 route matrix deliberately distinguishes a verified source route from a route that is inaccessible to the retrieval tool, historical, shared, identity-only or unresolved.

B2 is the next dependent workstream, but it has NOT STARTED in Session 23 in accordance with the owner's explicit stop instruction. B3/B4/B6 and other M5 workstreams remain separately controlled. PR #9 was merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07 as a documentation/evidence-only integration. This does not authorise canonical data changes, application changes, deployment, M5 acceptance or B2 execution.

## Files

- `B1_SOURCE_UNIVERSE_LEDGER.csv` — normalized row-level evidence consolidation.
- `README.md` — method, boundaries and handoff.


## Formal B1 phase closeout — 2026-11-27 (owner-directed, qualified)

**B1.1–B1.6 evidence phase: COMPLETE WITH QUALIFICATIONS.** The owner explicitly instructed the senior controller to complete the full B1 audit and formally seal B1 so the next workstream can follow. The B1 evidence phase is therefore closed on the bounded deliverables listed above, with the residuals below carried forward rather than waived.

- B1.1: 154 prior accepted source observations consolidated; the J-SOURCE-001 raw CSV is preserved, and a corrected 18-column working copy is available at docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY_NORMALIZED.csv.
- B1.2: 26 official source/index families mapped; UDMA's 121 municipality/NAA candidates are a cross-index union (119 current English-page rows, 120 legacy English-route rows including Tamralipta, plus Old Malda on the Bengali UDMA directory), not a single current consolidated denominator. P&RD's 20 visible names are explicitly distinguished from the PIB/eGramSwaraj denominators of 23 Zila Panchayat equivalents, 345 Block Panchayat equivalents and 3,339 Gram Panchayat equivalents.
- B1.3: 232 primary candidates and 105 secondary IGOD observations captured; 26 IGOD category rows remain unexposed in static pages.
- B1.4: 15 shared-route observations and 40 PSU/SPSE route observations reviewed; identified WBMSC dead links corrected, while retrieval limitations remain qualified.
- B1.5: first-pass crosswalk contains 31 exact matches, 15 curated aliases and 186 unmatched primary observations; 44 secondary observations remain unmatched. No canonical identities are created by this evidence phase.
- B1.6: 495 source observations consolidated and 13 known gaps explicitly registered.

**Important boundary:** this B1 phase closeout is not a claim that the entire West Bengal recruitment-source universe is exhaustive. PC-B-001 remains OPEN for hidden IGOD results, incomplete Panchayat enumeration, non-exhaustive PSU discovery and unresolved identities. PC-B-005 remains OPEN for the central-government scope decision. G-01 remains NOT PASSED for global source-universe completeness. The gaps are not waived and may be carried into later source/identity work.

B2 is the next dependent workstream but **has not been started** in this session. No B2 identity adjudication, canonical catalogue write, application code, parser/reader, database/schema/migration, Cloudflare configuration, build or deployment was performed. M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
