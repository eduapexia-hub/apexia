# Senior Session 125 — F07 KPS original authority / PSC succession audit

**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting checkpoint:** Session 124; branch/PR head checked before this audit.  
**PR #15:** OPEN / DRAFT / UNMERGED.

## Work completed

Continued F07 by auditing the two current KPS authority edges. The official West Bengal Administrative Tribunal judgment O.A. 536/2018 identifies Advertisement 04/WBSSC/2016 as issued by the **West Bengal Staff Selection Commission**, records the 16-06-2017 repeal and says PSC West Bengal took charge of the recruitment in 2018. PSC's own 06-10-2018 recommendation result explicitly says KPS Recruitment Examination 2016 was “conducted by erstwhile WBSSC & finalized by WBPSC”.

This resolves the key acronym collision: the former West Bengal Staff Selection Commission is not the current West Bengal Central School Service Commission. The existing `westbengalssc-com` authority is the latter and must not be reused for KPS 2016. The current KPS graph omits the former Staff Selection Commission and labels PSC plus its legacy host both as conducting.

Evidence note: `docs/b2g/B2G-1_F07_KPS_WBSSC_PSC_SUCCESSION_SESSION125_2026-12-01.md`.

## Remaining evidence limits

The 2016 advertisement itself and Gazette/PSC notifications are not yet recovered from their issuing archives as standalone first-party attachments. The Tribunal judgment and PSC result are first-party evidence of the institutional sequence and cycle. Exact authority identity metadata and role vocabulary still need contract approval. No canonical relation/authority diff was applied.

## Tests / non-actions

No runtime test, build, CI run or Termux command. No canonical JSON/CSV, generated exports, app code, database/Supabase, production, RLS/security, deployment, secrets, billing or paid resources changed. No merge.

## Next actions

1. Continue remaining F07 cases: courts/district judiciary, WBHRB/WBBPE host identities, WBMSC employer/cycle, power utilities, WBP/KP split, remaining PSC and WBSSC aliases.
2. Finish F03 cycle/source coverage and remaining provenance, vacancy/post and department blockers.
3. Approve a role/cycle contract, prepare exact authority/edge diff, review consumers and rollback, then obtain explicit approval before canonical edits.
4. Final owner Termux validation must be pinned to exact candidate SHA.

## Honest status

F07 HIGH / OPEN; F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED.
