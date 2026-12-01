# Senior Session 127 — F07 power utility recruitment authority audit

**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting checkpoint:** Session 126; PR #15 head verified before writes.  
**PR #15:** OPEN / DRAFT / UNMERGED.

## Work completed

Audited F07 edges #40–43 for `power-je` and `power-oe`. First-party company notices confirm WBSEDCL MPP/2025/04 (24-11-2025) is recruitment under WBSEDCL, while WBSETCL REC/2026/04 (25-11-2026) is direct recruitment by WBSETCL and includes JE Electrical Grade-II and Office Executive. WBSETCL is already a separate authority identity but is missing from both exam-authority lists.

WBERC's official section 86 functions page describes statutory electricity regulation (tariffs, procurement, licensing, transmission/wheeling, disputes, grid code and service standards), not recruiting for WBSEDCL/WBSETCL. Current WBERC conducting edges are contradicted; its authority master role metadata also says employer and should be corrected only under the approved role vocabulary.

Evidence note: `docs/b2g/B2G-1_F07_POWER_UTILITY_AUTHORITY_SCOPE_SESSION127_2026-12-01.md`.

## Remaining evidence limits

The cited notices prove only the named WBSEDCL and WBSETCL cycles. They do not establish a single shared exam scheme or portal across companies or years. Earlier cycles need separate notification evidence. No canonical relation or authority changes were applied.

## Tests / non-actions

No runtime test, build, CI run or Termux command. No canonical JSON/CSV, generated exports, app code, database/Supabase, production, RLS/security, deployment, secrets, billing or paid resources changed. No merge.

## Next actions

1. Continue F07 with WBHRB domain conflict and separate medical-post cycles.
2. Audit WBMSC employer/cycle relationships and remaining PSC/PRB/WBBPE aliases.
3. Continue F03 source/cycle coverage and provenance gaps.
4. Complete cycle-aware role contract, exact diff, consumer review, rollback and explicit approval before canonical changes.
5. Final owner Termux validation against exact candidate SHA.

## Honest status

F07 HIGH / OPEN; F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED.
