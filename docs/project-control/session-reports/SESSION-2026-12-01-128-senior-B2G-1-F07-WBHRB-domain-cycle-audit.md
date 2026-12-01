# Senior Session 128 — F07 WBHRB domain and health-cycle audit

**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting checkpoint:** Session 127; PR #15 head verified before writes.  
**PR #15:** OPEN / DRAFT / UNMERGED.

## Work completed

Inspected WBHRB's current first-party homepage, About Us and advertisement archive. The site `wbhealthprotal.org` labels itself “Only Official Website”; the About page confirms WBHRB's mandate to select/recommend candidates for direct recruitment to posts where the appointing authority is the State Government in H&FW or subordinate authority.

The current exam row links `hrb.wb.gov.in` and `wbhrb.in`, while the authority population contains `wbhealthprotal.org` but the exam row omits it. No first-party migration or redirect evidence for either alternate domain was recovered. Both remain unverified historical/domain candidates; do not treat them as separate conductors or call them fraudulent.

The Board's own archive identifies distinct GDMO, Medical Officer Specialist, Homoeopathic Medical Officer, Physiotherapist, Pharmacist and Staff Nurse advertisements across different years. The HMO and Physiotherapist PDF links returned 404; their exact selection schemes remain unverified. The generic `hrb-services` row cannot carry one universal selection scheme.

Evidence note: `docs/b2g/B2G-1_F07_WBHRB_DOMAIN_AND_CYCLE_SCOPE_SESSION128_2026-12-01.md`.

## Evidence limitations

- The current WBHRB site self-declaration supports the current host but does not prove that alternate domains were never historically official.
- Original HMO/Physiotherapist ad PDFs were linked in the official archive but returned 404.
- No canonical diff applied; exact cycle/source recovery remains open.

## Tests / non-actions

No runtime test, build, CI run or Termux command. No canonical JSON/CSV, generated exports, app code, database/Supabase, production, RLS/security, deployment, secrets, billing or paid resources changed. No merge.

## Next actions

1. Continue remaining F07 WBMSC employer/cycle and PSC/PRB/WBBPE alias/source checks.
2. Recover HMO/Physiotherapist originals and first-party alternate-domain history if available.
3. Continue F03, provenance and technical acceptance.
4. No canonical changes until approved role/cycle contract, exact diff, consumer review, rollback and explicit owner approval.
5. Final owner Termux validation against exact candidate SHA.

## Honest status

F07 HIGH / OPEN; F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED.
