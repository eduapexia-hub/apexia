# Senior Session 126 — F07 court / district judiciary authority scope audit

**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting checkpoint:** Session 125; PR #15 head verified before writes.  
**PR #15:** OPEN / DRAFT / UNMERGED.

## Work completed

Audited F07 edges #15–22 for four composite judicial recruitment families (`hc-clerical`, `hc-groupd`, `hc-ldc`, `hc-steno`) and the two existing authority identities.

First-party records confirm:
- Bankura Judgeship's 2024 staff recruitment was issued by the District Judge and handled by the District Recruitment Committee; the notice defines post-specific exams and gives the committee qualifying-mark discretion.
- City Civil Court's 2024 Stenographer/Group-D recruitment was issued by its Registrar.
- Dakshin Dinajpur's 2026 Fast Track Court notice is signed by the Chairman, District Recruitment Committee, Dakshin Dinajpur District Judiciary.
- High Court Formflix use is verified for the distinct 2024 Lower Division Assistant recruitment on the High Court Appellate/Original Side establishments, not for all district judiciary cycles.

Conclusion: `calcuttahighcourt-gov-in` is not a universal conducting authority for district court recruitment. District committees and court/Registrar authorities must be bound per cycle. `chc-formflix-org` is an application/admit-card portal, not a conductor; its use must be notice-specific. The generic exam families are overbroad and should be split by establishment/district/cycle.

Evidence note: `docs/b2g/B2G-1_F07_COURT_DISTRICT_JUDICIARY_AUTHORITY_SCOPE_SESSION126_2026-12-01.md`.

## Evidence limitations

The Bankura and Dakshin Dinajpur notices are first-party documents hosted on the High Court domain; City Civil Court notice is also High Court-hosted and signed by its Registrar. The High Court Recruitment (District Judiciary) index provides discovery/central publishing but is not itself proof of the conducting committee. No exhaustive per-district notice inventory or cycle decomposition was completed. No exact canonical diff was prepared.

## Tests / non-actions

No runtime test, build, CI run or Termux command. No canonical JSON/CSV, generated exports, application code, database/Supabase, production, RLS/security, deployment, secrets, billing or paid resources changed. No merge.

## Next actions

1. Continue F07 with WBHRB domain/authority conflict and medical-post cycle evidence.
2. Audit WBMSC employer/cycle split and WBERC vs WBSEDCL/WBSETCL employer/conductor edges.
3. Complete remaining PSC/PRB/WBBPE/aliases.
4. Continue F03 and provenance/technical acceptance only after F07 inventory is evidence complete.
5. No canonical edits until approved role/cycle contract, exact diff, consumer review, rollback and explicit approval.
6. Final owner Termux validation against exact candidate SHA.

## Honest status

F07 HIGH / OPEN; F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED.
