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

## Next work

- B1.2: build a coverage matrix across all official source categories and identify source categories not represented by the six accepted batches.
- B1.3: collect row-level records from the newly identified official categories without duplicating accepted batches.
- B1.4/B1.5: validate organisation/site/route identity and exact official routes, then adjudicate duplicate/alias/shared-host relationships in the appropriate senior reconciliation layer.
- B1.6: publish a denominator-safe source-universe closure assessment with unresolved gaps and explicit non-claims.

## Files

- `B1_SOURCE_UNIVERSE_LEDGER.csv` — normalized row-level evidence consolidation.
- `README.md` — method, boundaries and handoff.
