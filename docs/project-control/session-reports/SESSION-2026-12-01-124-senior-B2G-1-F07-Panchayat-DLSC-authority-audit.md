# Senior Session 124 — F07 Panchayat recruitment authority audit

**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting checkpoint:** Session 123 completed; live branch head verified before this audit.  
**PR #15:** OPEN / DRAFT / UNMERGED.

## Work completed

Continued F07 by reviewing the two `gp-ps` authority edges currently assigned to DLSA South 24 Parganas and WBSLSA. First-party P&RD Order 5198-PN/O/III/2E-12/2012 (28-08-2023) establishes district-level selection committees for recruitment to Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad establishments. P&RD Notification I/488949/2024-PRD-30011/85/2023-PRI (27-02-2024) directs those DLSCs to undertake the identified 6,652-vacancy direct-recruitment programme. Purulia District Government independently describes the DPRO as DLSC Member Secretary and appointment-monitoring officer.

The existing DLSA/WBSLSA relationships are contradicted for the stated Panchayat recruitment scope. P&RD is the framework/issuing department; DLSCs are district-specific selection committees; employers are the Panchayat institutions; WBPRMS is only a possible portal role pending cycle-specific verification. A universal DLSC identity or global WBPRMS conductor role must not be invented.

Evidence note: `docs/b2g/B2G-1_F07_PANCHAYAT_DLSC_AUTHORITY_SCOPE_SESSION124_2026-12-01.md`.

## Evidence limitations

- Official P&RD Order 5198 search result exposed the official PDF text; direct PDF opening timed out during this session. The source was not locally downloaded or byte-inspected.
- The 27-02-2024 P&RD notification was retrieved as first-party indexed text from the official P&RD document host.
- These orders establish the framework but do not map each of the six post categories to a particular district notice, employer, DLSC or application portal.
- No canonical edge diff was produced or applied.

## Tests / non-actions

No runtime test, build, CI run or Termux command. No canonical JSON/CSV, generated exports, app code, database/Supabase, production, RLS/security, deployment, secrets, billing or paid resources changed. No PR merge.

## Next actions

1. Continue F07 with KPS original WBSSC → PSC succession and exact cycle role proof.
2. Complete court / district-court, power utility, WBMSC, WBHRB and remaining aliases/composite edge source bindings.
3. Continue F03 source/cycle coverage, provenance and technical acceptance.
4. No canonical mutation until role/cycle contract, exact evidence, owner-approved diff, consumer review and rollback are complete.
5. Keep owner-side Termux validation for final exact SHA.

## Honest status

F07 HIGH / OPEN; F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED.
