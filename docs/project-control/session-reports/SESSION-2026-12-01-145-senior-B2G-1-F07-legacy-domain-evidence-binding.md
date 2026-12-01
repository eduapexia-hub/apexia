# Senior Session 145 — F07 PSC and WBSSC legacy-domain evidence binding

**Date:** 2026-12-01  
**Role:** Sole Senior / project controller  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `c3ece26c5c4566b331a84f64798e83c2c05dfdef`  
**Final ledger SHA:** `0eaa2f6cbb35fd6f1d4047c3d7172b8ef9672e86`  
**PR:** #15 OPEN / DRAFT / UNMERGED

## Task
Continue the F07 cycle/evidence ledger by binding high-leverage PSC and WBSSC legacy/current domain findings to the exact affected legacy edge rows. This is an evidence-ledger update only, not a canonical relationship migration.

## Findings and updates
1. **PSC legacy domain:** 12 rows (#2, #4, #8, #10, #12, #26, #29, #31, #33, #39, #49, #56) now point to first-party PSC Important Announcement No. 122/2024 (01-02-2024). It confirms migration to `psc.wb.gov.in` and that `wbpsc.gov.in` no longer exists as the Commission website. These rows are marked as domain-alias provenance, not separate conducting authorities. Edge #31's KPS context is retained: canonical PSC edge #30 carries the KPS successor/finalisation evidence.
2. **WBSSC old/current host:** six rows (#51–54, #58–59) now have first-party host evidence pointers. The current Commission portal directs 2nd SLST(AT) 2025 candidates to the old site; the old site remains an official notice host, not a second Commission/conductor. Edge #51 is scoped to the 2nd SLST(AT) 2025 notice-host role. Edges #53 and #58 remain host-identity-only without exact cycle binding. Edges #52, #54 and #59 confirm current Commission identity only; #54 remains specifically blocked on eligibility-test vs recruitment cycle separation.
3. Reconciled the combined ledger at 59 rows / 15 columns / 59 unique edge keys, with no change to the canonical relation population.

## Exact coverage at final ledger SHA
- 59 current edges retained unchanged; 35 exam families; 17 linked authority identities.
- 22 rows have bounded identity/cycle/alias evidence dispositions; this is **not** 22 accepted relationship assignments.
- 22 rows carry first-party source URLs.
- Five rows have a specific cycle-tracking ID (P&RD DLSC 2024, KPS 2016, WBSEDCL MPP/2025/04 JE, and WBSSC 2nd SLST(AT) 2025; the P&RD cycle ID applies to two contradictory legacy edges).
- 37 rows remain `UNBOUND_TO_EXACT_CYCLE_OR_NOTICE`.
- Existing bounded dispositions remain: two Panchayat contradictions, one KPS successor/finalising authority, one WBSEDCL partial scope, one exact WBSSC old-host notice cycle; PSC alias and remaining WBSSC rows are identity/host dispositions only.

## Verification and safety
The ledger was re-parsed: 59 rows, 15 columns, 59 unique keys; all evidence-artifact pointers resolve; no unescaped CSV or malformed rows; PR #15 head remained on the working branch. No `relations.json`, `exams.json`, `authorities.json`, `NUMBERS.json`, application code, generated HTML, production/database/Supabase, security/RLS, deployment, Actions, secrets, billing or paid resources changed. No runtime tests/build were run.

## Next work
1. Bind remaining 37 rows to exact cycle/notice and first-party role evidence or explicit unresolved/contradicted disposition. Prioritise co-operative, Panchayat remainder, High Court/district judiciary, WBHRB, WBBPE, power utilities, WBMSC, WBP/KP, WBCSC and PSC current-cycle roles.
2. Complete the additive role/cycle contract and role-aware consumer migration proposal; obtain explicit owner approval before schema/code/canonical changes.
3. Continue F03 35-exam source coverage, post provenance, WB-DA evidence, vacancy/post, department, snapshot, trust and rollback gates.
4. Keep B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

