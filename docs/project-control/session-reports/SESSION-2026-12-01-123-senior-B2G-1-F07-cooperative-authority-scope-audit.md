# Senior Session 123 — F07 co-operative authority scope audit

**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `7b68a4edc857788333ddc7f796fca5001c614d5f` (live PR #15 head confirmed before writes)  
**PR #15:** OPEN / DRAFT / UNMERGED.

## Work completed

Continued the F07 edge-by-edge audit, concentrating on the co-operative recruitment relationship (F07 matrix edge #5: `coop-bank` → `mscwb-org`). Re-inspected the official West Bengal Co-operative Societies Rules, 2011, hosted by the Co-operation Department, and recorded the relevant provisions in:

`docs/b2g/B2G-1_F07_COOPERATIVE_AUTHORITY_SCOPE_SESSION123_2026-12-01.md`

The legal review confirms:
- Rule 105 distinguishes vacancies required to be reported to the Co-operative Service Commission from other society-notified vacancies.
- Rule 104A(3) excludes CCEs from the general rule and gives them autonomy to set recruitment policy.
- Rule 106 expressly excludes CCEs from the general Appendix recruitment regime.
- Rule 105A has a separate selection-committee structure and specific Fifth Schedule / named bank-post exclusions.
- Appendix clauses 1, 6 and 7 define groups, make the Board the appointing authority, and distinguish Group-D selection from the general written-plus-interview route.

The existing MSCWB relationship is unsupported for the co-operative scope. WEBCSC is a statutory route for some recruitment, not a universal replacement. Employer, CCE status, group, post, notice and Commission reportability must be proven per cycle. The six co-operative post records without external source evidence remain an important blocker.

## Evidence and limitations

Preferred primary source: Co-operation Department consolidated Rules PDF:
https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf

Inspected provisions: Rules 104A–106 and Appendix clauses 1, 6, 7 (printed pp. 39–44). The P&RD DLSC order PDF was also attempted in this session but timed out; no new Panchayat evidence is claimed.

The existing F07 matrix remains the 59-edge inventory; this addendum is a focused statutory-scope supplement, not edge acceptance. No exact cycle/employer notice was found for the generic co-operative row. No global WEBCSC replacement or canonical edge deletion is justified.

## Tests, non-actions and safety

- No runtime test, build, CI run or Termux command executed.
- No canonical JSON/CSV, generated exports, application code, database/Supabase, production, RLS/security, deployment, secrets, billing or paid resources changed.
- No PR merge or branch retargeting.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Next actions

1. Continue F07 with district Panchayat DLSC and KPS succession exact cycle-source binding; then court, power-utility, WBMSC and aliases.
2. Recover first-party source notices for the six co-operative posts and classify employer/CCE/group/reportability.
3. Continue F03 35-exam cycle/source coverage, then provenance, vacancy/post and department blockers.
4. Complete approved role/cycle contract, exact diff, consumer impact and rollback; do not mutate canonical data without explicit approval.
5. Run owner-side Termux checks only against the final exact candidate SHA.

## Honest status

F07 HIGH / OPEN; F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED.
