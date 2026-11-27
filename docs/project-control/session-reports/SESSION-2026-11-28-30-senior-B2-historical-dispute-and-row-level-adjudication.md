# Apexia Jobs — Senior Session 30: Historical dispute recovery and row-level adjudication

- **Session:** 30
- **Date/timezone:** 28 November 2026, Asia/Kolkata
- **Role:** Senior lead developer / project controller / evidence reviewer
- **Owner authorization:** Continued B2 only; no waiver, canonical change, B3 or M6.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting SHA:** `e143aa7a54286c3fdef0e3b916f9bbf69453b81e`
- **Evidence commits:** `9c4c13701a93c70cb1b8ea6bafe7de3a20115408`, `2db9a50145c95879a6e460c991f763d9b1e6e519`
- **Scope:** Historical 13+2 recovery; 19 parser-family rows; 44 route-delta rows. No juniors.

## 1. Continuity and instructions

Read the attached `ApexJobMasterGPT.md` v2.0, archive README, Sessions 29/28/27, B0 recovery reports, current project-control records, B2 README, recovered 214 parser review, P4 145 snapshot and 62 assignment crosswalk. Verified the B2 branch and PR #10 open/draft/unmerged. The immutable audit branch was read-only; alternate B2 branch was inspected read-only and not merged.

## 2. Historical 13+2 recovery

Original 13 family + 2 listing IDs, definitions and source values remain **NOT RECOVERED**. Session 30 reviewed M5 carry-forward/baseline/decision files, CF-M5-07 history, recovered 214 parser register, B0 senior review/audit/handoff, recovered snapshot handover text, Sessions 13/18/19, immutable audit branch/PR #1 and alternate B2 branch. The original M5 carry-forward file's three-commit history shows CF-M5-07 first appears on 2026-11-21 and records counts, not item IDs/definitions.

Two binary B0 workbooks and preserved ZIP packages are present but were not parsed. They remain explicit recovery leads. No replacement IDs or inferred mappings were created; R-001/R-002 remain BLOCKED / OWNER_DECISION_REQUIRED. The 13+2 population is not equated with the 19/44 populations.

## 3. Row-level registers created

- `B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION30.csv` — 19 unique rows mapped one-to-one to the 19 `PARSER_TAXONOMY_DIFFERENCE` source rows. Four observed WordPress HTML/profile cases (not WordPress REST reader acceptance), one robots-blocked, one wrong-route scope mismatch, one document archive, one robots timeout and eleven P4-label-only/no-direct-capture rows.
- `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv` — 44 unique rows mapped one-to-one to the 44 `LISTING_ROUTE_LITERAL_DIFFERENCE` source rows. Twenty-eight P4 candidates remain unfetched; sixteen rows have qualified evidence-specific states.

Both registers preserve original values, source pointers, identity limitations, decisions, confidence, next actions and an explicit no-canonical-change boundary.

## 4. Cache-qualified public route observations

The web reader returned extracts marked crawled approximately 3–4 months before this session; they are not fresh live captures:
- Alipurduar recruitment page shows an empty cached state; footer says last updated 06-Aug-2026.
- Bankura recruitment page shows two 2026 entries in the cached extraction; existing P4 fixture shows page 1 declared 42 pages but page 2 empty/no next link.
- Birbhum recruitment URL fetch failed; this does not prove the route is retired.
- Kolkata Collectorate notices page shows mixed tenders/quotations and retired-employee engagement.
- MEELS advertisements page shows mixed EOI, scholarship, essay competition and tenders.
- SCERTWB notifications page shows tenders/quotations in the cached slice, not recruitment.
- WBCSC NoticeBoard shows recruitment requisitions; existing P4 capture has 15 first-page rows and enabled Next/Last controls, so pagination remains partial.
Exact URLs and limitations are recorded in `B2_SESSION30_HISTORICAL_13_2_RECOVERY_AND_ROW_LEVEL_ADJUDICATION.md`.

## 5. Control updates and validation

Updated B2 README, residual R-001/R-002/R-003/R-010/R-011, current state, work register, decision D-PC-033, blockers, evidence index, session log and archive index.

Structural checks: 19/19 family rows and 44/44 route rows, unique discrepancy IDs and exact category mapping. No original 13+2 IDs invented. No canonical/assignment/family/route/reader/app/DB/migration/security/deployment/production changes.

Not run: binary workbook/ZIP extraction, Python reproduction validator, app build, reader runtime, pagination automation, CI, DB/schema, deployment or production test.

## 6. Ending disposition

B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED. PR #10 remains open/draft/unmerged. No junior involvement.

**Next:** inspect B0 binary workbooks/ZIP contents for original 13+2 list; then continue fresh first-party route captures and 268-row identity adjudication without canonical writes.


### Ending checkpoint

Evidence commit `9c4c13701a93c70cb1b8ea6bafe7de3a20115408`; residual/control commit `2db9a50145c95879a6e460c991f763d9b1e6e519`; archive/report commit `2948e52d49b377430e6bb481c17c7e1f9426d11a`; final ending checkpoint commit follows. Row-level validation: 19/19 family and 44/44 route rows unique and mapped to source discrepancy categories. Historical 13+2 remains unrecovered; binary workbook/ZIP leads unparsed. B2 remains IN_PROGRESS / NOT ACCEPTED; B3 not started.


**Final verified ending SHA:** `bc5ffe63c6126279e5b985e76c1c1b0419493fa0`. PR #10 remains open/draft/unmerged.
