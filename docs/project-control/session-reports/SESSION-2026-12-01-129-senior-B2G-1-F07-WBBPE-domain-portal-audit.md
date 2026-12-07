# Senior Session 129 — F07 WBBPE alternate-domain and portal audit

**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting checkpoint:** Session 128; PR #15 head verified before writes.  
**PR #15:** OPEN / DRAFT / UNMERGED.

## Work completed

Inspected WBBPE's official 23-05-2025 website migration notice. It expressly discontinues `wbbpe.org` and `wbbprimaryeducation.org` from 26-05-2025 and replaces them with `wbbpe.wb.gov.in`. It does not name the distinct spelling `wbbeprimary.org`. The disputed host displays WBBPE-branded historic notices but no first-party link from current WBBPE to that domain was found; its official/legacy classification is unsupported. Retain as unverified, not fraudulent.

The authority snapshot also contains `wbbpeonline-com`. WBBPE's official Notification 121/WBBPE/2026 dated 19-01-2026 explicitly directs Primary Teacher Recruitment 2025 candidates to `wbbpeonline.com/dashboard` for interview call letters. This is a recruitment portal relationship, distinct from Primary TET 2022. The 2025 recruitment should be its own cycle, not merged into the TET eligibility exam.

Evidence note: `docs/b2g/B2G-1_F07_WBBPE_DOMAIN_AND_PORTAL_SCOPE_SESSION129_2026-12-01.md`.

## Evidence limitations

- No first-party link/redirect history for `wbbeprimary.org` recovered.
- The official migration notice names only `wbbpe.org` and `wbbprimaryeducation.org` as discontinued; do not conflate spelling.
- Original 2025 Primary Teacher Recruitment notifications 2141/2025 and 2367/2025 should be captured alongside the 2026 call-letter notice for full cycle evidence.
- No canonical diff applied.

## Tests / non-actions

No runtime test, build, CI run or Termux command. No canonical JSON/CSV, generated exports, app code, database/Supabase, production, RLS/security, deployment, secrets, billing or paid resources changed. No merge.

## Next actions

1. Continue F07 with PSC/PRB remaining aliases and WBMSC cycle/employer roles.
2. Recover official history for `wbbeprimary.org` and original 2025 Primary Teacher Recruitment notices.
3. Continue F03 source/cycle coverage, provenance and technical acceptance.
4. No canonical changes until approved role/cycle contract, exact diff, consumer review, rollback and explicit owner approval.
5. Final owner Termux validation against exact candidate SHA.

## Honest status

F07 HIGH / OPEN; F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED.
