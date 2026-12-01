# WB-DA 13-row canonical evidence_url patch proposal — Session 146

**Status:** EXACT PATCH PROPOSAL / AWAITING OWNER APPROVAL / NOT APPLIED  
**Branch snapshot:** `senior/b2g-1-data-foundation-2026-12-01` at `8a7abc7a87dff0189c15a3c46e1517ae9a22ab04`  
**Target file:** `public/data/jobs/relations.json`  
**Target collection:** `research_added_evidence[]`  
**Change scope:** exactly 13 existing objects; `evidence_url: null` → `https://udma.wb.gov.in/bengali/history`  
**Excluded:** CEO West Bengal row `ceowestbengal-wb-gov-in`; all 8 original-source WB-DA members; every other relation, authority, register, post, exam, metadata or source field.

## Exact source basis

Evidence record `B2G1-EV-WBDA-001` identifies the publisher as the Department of Urban Development & Municipal Affairs, Government of West Bengal. Source URL: https://udma.wb.gov.in/bengali/history

- Captured: 2026-12-01
- Source page footer last updated: 2025-10-10
- Evidence location: Development Authorities table, extracted page lines 246-269; contextual narrative at lines 79-81; page last-updated footer lines 298-302
- Capture method: Official webpage text extraction via browser retrieval; names transcribed from the enumerated table and matched to current authority slugs
- Normalized excerpt SHA-256: `581a7ea5ddcb5f3d25fe446b864a87a04bac1e59e0d9f6f962137c056740b574`
- Raw HTML archive: **not available** (`raw_capture_archived=false`).

All 13 research-added WB-DA names are exact normalized matches to entries in the official enumerated Development Authorities table. The existing evidence JSON records each exact source name, current canonical authority name and slug. The patch adds only the official page URL as the row-level identity evidence pointer; it does not alter any name or membership.

## Source qualification

The page enumerates 21 named Development Authorities, including KMDA. Its surrounding narrative says “the 21 other Development Authorities” after describing KMDA, which could imply 22. Therefore:

- This source supports that each of the 13 named authorities appears in the official enumerated table.
- It does **not** establish that the statewide total is exactly 21.
- It does not establish each body's current operational status, current statutory powers, employer/recruitment role, contact details or any live vacancy.
- Keep the existing denominator qualification; do not change `registers.json.total`, `registers.json.named`, WB-DA membership or any count.

## Exact diff contract

The attached CSV contains exactly 13 proposed rows. Each row has:
- canonical slug and name;
- current null value;
- proposed official source URL;
- evidence ID and exact source location;
- explicit identity-only scope limit;
- `AWAITING_OWNER_APPROVAL` status.

If approved, the implementation must:
1. Re-fetch the exact target branch head and confirm all 13 current values remain null.
2. Change only these 13 `evidence_url` values in `relations.json`; preserve order, every other field and every other row.
3. Verify a JSON semantic diff of exactly 13 scalar changes and no other changes.
4. Run the exact-SHA offline validator and any relevant read-only checks in Termux; do not use exporter write mode.
5. Update evidence/control records and recheck PR #15. No merge, deploy, production or database write.

No changes have been made. Owner approval is required before applying the patch.
