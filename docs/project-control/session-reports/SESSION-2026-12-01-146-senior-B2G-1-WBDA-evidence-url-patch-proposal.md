# Senior Session 146 — WB-DA 13-row evidence_url patch proposal

**Date:** 2026-12-01  
**Role:** Sole Senior / project controller  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `8a7abc7a87dff0189c15a3c46e1517ae9a22ab04`  
**Proposal commit:** `106f554afe3ca00e650f2240bf94997d4594a4fa`  
**PR:** #15 OPEN / DRAFT / UNMERGED

## Task
Continue beyond F07 to reduce the B2G-1 evidence-pointer gap for the WB-DA register. Reviewed `relations.json`, the 21-name official UDMA source capture and current authority records. Prepared an exact 13-row proposal only; no canonical value was changed.

## Exact proposal
Files:
- `docs/b2g/B2G-1_WBDA_13_EVIDENCE_URL_PATCH_PROPOSAL_SESSION146_2026-12-01.csv`
- `docs/b2g/B2G-1_WBDA_13_EVIDENCE_URL_PATCH_PROPOSAL_SESSION146_2026-12-01.md`

Target: exactly 13 existing `relations.research_added_evidence[]` objects whose slugs are WB-DA register members and whose `evidence_url` is currently null. Proposed value for each: `https://udma.wb.gov.in/bengali/history`.

The source evidence ID is `B2G1-EV-WBDA-001`; publisher is the Department of Urban Development & Municipal Affairs, Government of West Bengal; source capture date 2026-12-01; page footer last updated 2025-10-10; table lines 246–269. Each of the 13 canonical authority names exactly matches an enumerated official table name after normalization. The source capture records the normalized excerpt SHA-256 and each source-name/slug mapping.

Explicit limitations:
- Raw HTML archive is not available (`raw_capture_archived=false`).
- The same page narrative says “21 other Development Authorities” after describing KMDA, while the enumerated table lists 21 names including KMDA. Do not assert an unqualified statewide total of exactly 21.
- This URL supports identity/listing only; not current operational status, legal powers, employer/recruitment role, contact details or live vacancies.
- The proposal excludes all 8 original-source WB-DA members and the separate CEO West Bengal research-added evidence row. No `registers.json`, authority identity, membership, count or metadata changes are proposed.

## Exact-SHA verification
At proposal commit `106f554afe3ca00e650f2240bf94997d4594a4fa`:
- CSV has 13 data rows and 9 columns.
- All 13 slugs exist in the WB-DA register member set and in `research_added_evidence[]`.
- All 13 current canonical `evidence_url` values remain null.
- All 13 proposed values equal the exact source URL in evidence record `B2G1-EV-WBDA-001`.
- Compare from the starting SHA shows only the two proposal documents changed; `relations.json` is unchanged.
- PR #15 remains OPEN / DRAFT / UNMERGED.

## Disposition and next step
**AWAITING OWNER APPROVAL — NOT APPLIED.** The exact patch is ready for a bounded approval decision. If approved, apply only those 13 scalar `evidence_url` values, preserve all other fields/order, verify a 13-field-only semantic diff, and run the exact-SHA offline validator in Termux. Do not change denominator semantics, CEO row, membership, register counts, production or database. No runtime tests were run in Session 146.

F07 remains HIGH / OPEN; the 59-edge ledger has 37 exact cycle/notice rows still unbound. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.
