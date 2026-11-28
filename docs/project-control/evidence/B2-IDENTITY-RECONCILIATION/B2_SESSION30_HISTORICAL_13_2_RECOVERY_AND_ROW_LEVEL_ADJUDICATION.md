# B2 Session 30 — Historical 13+2 dispute recovery and row-level adjudication

**Date:** 2026-11-28 (Asia/Kolkata)  
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Starting HEAD:** `e143aa7a54286c3fdef0e3b916f9bbf69453b81e`

## 1. Historical 13-family + 2-listing recovery

The original 13 family + 2 listing dispute population remains **NOT RECOVERED**. No original row IDs, definitions, source values or decisions were found in inspected text evidence. No substitute IDs or inferred mappings were created.

Inspected: ApexJobMasterGPT.md v2.0; archive README and Sessions 29/28/27; M5_CARRY_FORWARD.md, M5_BASELINE.md, M5_DECISIONS.md and P4_PARSE_READINESS.md; recovered 214 parser register and B0 senior review; B0 original-crosswalk recovery audit; B0 handoff and recovered snapshot handover text; Sessions 13/18/19; immutable audit branch/PR #1; alternate B2 branch. Git history for M5_CARRY_FORWARD.md contains three commits; CF-M5-07 first appears in the M5 start commit on 2026-11-21 and records counts without row IDs or definitions.

Two binary B0 workbooks and preserved ZIP packages are present but their binary contents were not parsed in this session. They remain next recovery leads; their presence is not evidence that they contain the 13+2 list. R-001/R-002 remain BLOCKED / OWNER_DECISION_REQUIRED. The 13+2 population is not equated with the 19/44 populations.

## 2. Family adjudication — 19/19 rows

Created `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION30.csv`, one row per original `PARSER_TAXONOMY_DIFFERENCE` discrepancy. Results: 4 observed WordPress HTML profiles (not reader acceptance); 1 robots-blocked; 1 route-scope mismatch; 1 document archive/non-recruitment; 1 robots timeout; 11 P4-label-only/no direct capture. Historic parser, P4 family and M5 reader taxonomy remain separate; no automatic mapping.

## 3. Route adjudication — 44/44 rows

Created `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv`, one row per original `LISTING_ROUTE_LITERAL_DIFFERENCE` discrepancy. Results: 28 P4 route candidates not yet fetched; 16 evidence-specific qualified states (including official route/mixed content, pagination partial, identity-route mismatch, content mismatch, robots/truncated/cross-origin blocks, historical archive, document archive and scheme-only difference). No route promotion or canonical/assignment change.

## 4. Cache-qualified public source observations

Web reader returned page extracts marked crawled approximately 3–4 months before this session; they are not fresh live captures:
- Alipurduar recruitment: `https://alipurduar.gov.in/notice_category/recruitment/` cached empty state; footer Last Updated Aug 06, 2026.
- Bankura recruitment: `https://bankura.gov.in/notice_category/recruitment/` cached two 2026 entries; existing P4 page-2 fixture remains empty/no-next despite page-1 declaration of 42.
- Birbhum recruitment URL fetch failed; this is not proof of retirement.
- Kolkata Collectorate notices: `https://kolkatacollectorate.wb.gov.in/notices/` mixed tenders/quotations and retired-employee engagement.
- MEELS advertisements: `https://meels.wb.gov.in/advertisements/` mixed EOI, scholarship, essay competition and tenders.
- SCERTWB notifications: `https://scertwb.org/notifications/` cached tenders/quotations; no recruitment evidence in that slice.
- WBCSC NoticeBoard: `https://wbcsc.org.in/wbcsc/NoticeBoard.aspx` recruitment requisitions present; existing capture has 15 first-page rows and Next/Last controls, so pagination remains partial.

## 5. Validation / limits

19 family rows and 44 route rows each have unique IDs and map to their corresponding source discrepancy category. No Python validator, app/reader build, pagination automation, CI, database/schema, deployment or production test run. Binary workbook/ZIP extraction not done. Full 268-row legal identity remains open; M5-FA-023 is one adjudicated identity/route mismatch, not proof for the other 267 rows.

**Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 not started; M6 closed.
