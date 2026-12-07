# Senior Session 288 — KPS, co-operative route and P&RD issuer-portal resolution

**Date:** 2026-12-07  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `5f83267ab391266cf8a7e0dfa1a236b2946c6c48`  
**Scope:** Continue only the exact Session 276-approved 29-candidate source-acquisition scope. This session checked B4C-065, B4C-068 and P&RD portal lineage relevant to B4C-033/069. No scope expansion.

## 1. Bootstrap and boundary

- Re-read the current-state record, Session 287 report, 69-row B4C inventory, 35-family crosswalk, Session 276 approval, evidence ledger and append-only overlay.
- Verified the named development branch matched starting HEAD before work.
- Work remained manual/read-only against public official pages. The Session 276 stop rules remain binding: no broad crawling, automated polling, paid services, login/CAPTCHA bypass, third-party substitution, canonical data/DB/schema writes, Actions/runtime, secrets/account access, deployment, merge, PR closure or billing.

## 2. B4C-065 — Krishi Prayukti Sahayak

Ran exact public-source searches scoped to the official WBPSC domain and the Agriculture Department domain for “Krishi Prayukti Sahayak”, recruitment, advertisement and syllabus.

No matching issuer-hosted advertisement, scheme, syllabus, result or official cycle index entry was returned in this pass. This is a bounded search result, not proof that no such recruitment ever existed. No third-party copy was promoted and no candidate status changed. B4C-065 remains UNVERIFIED / unresolved according to the base inventory.

## 3. B4C-068 — co-operative employer-specific route

Rechecked the official Co-operation Department portal and its West Bengal Co-operative Societies Rules, 2011:

- Rule 105 requires co-operative societies to notify vacancies and permits selection committees to use tests/interviews as they consider expedient.
- Rule 105A defines selection committee composition by society type.
- Rule 106 and the Appendix set recruitment/conditions of service for societies subject to the stated exclusions and applicable contracts.
- The official Rules distinguish co-operative credit structure entities, which may make their own recruitment/posting/compensation policy.

These provisions confirm that the route is employer/society-specific and does not establish a universal co-operative recruitment examination. No exact bank/society, post/group, employer notice or exam scheme was identified for B4C-068 in this bounded pass. B4C-068 remains UNVERIFIED / unresolved; statutory framework is not counted as a recruitment cycle.

## 4. P&RD issuer portal lineage — B4C-033 / B4C-069

Inspected the legacy P&RD portal at `https://wbprd.wb.gov.in/`. Its page explicitly describes itself as the official P&RD Department site and links “Please Visit Our New Website” to `https://prd.wb.gov.in/`. The new official portal's notifications index is at `https://prd.wb.gov.in/notifications`.

The indexed legacy page itself has only minimal rendered content and no visible Secretary (GP) bulletin link. The current notifications index page inspected in Session 287 did not surface the target 2024–2025 Secretary (GP) bulletin. Exact official-domain searches did not locate that bulletin.

This establishes the official portal lineage from the legacy domain to the new P&RD domain; it does **not** establish issuer control of the separate Azure Blob hostname `pnrdblob.blob.core.windows.net`. The exact blob locator remains unverified. Under Session 276's stop rule it was not opened or downloaded. B4C-033 and B4C-069 remain at their existing review-required/unverified statuses.

Added evidence row `S288-PNRD-PORTAL-001` for the official legacy-to-current portal link only. No recruitment-cycle or candidate adjudication was made.

## 5. Source custody and non-actions

- Only browser-readable official page/rule text was inspected; no original recruitment-document bytes were obtained.
- No SHA-256, file size, MIME type or page-count custody claim is made.
- No candidate adjudication, base inventory, 35-family crosswalk, canonical application data or denominator changed.
- No tests, builds, Actions, runtime, DB/schema writes, secrets/account access, deployment, billing, paid services, merge or PR closure occurred.
- No independent reviewer participated.

## 6. Gate status

**B2G-7.0 remains IN PROGRESS / ENTRY GATE NOT MET.**

- B4/R4: PARTIAL.
- B5/R5: OPEN.
- 35-family official-index completeness: NOT PERFORMED.
- Recruitment-cycle/stage/paper/subject/topic denominator: NOT FROZEN.
- Independent review: OUTSTANDING.
- B2G-7.1 onward: gated.
- B2G-8/9: PLANNED / NOT STARTED.
- M5: NOT ACCEPTED.
- B2F G-11: DEFERRED / OPEN / NOT SEALED.
- Separate M6: CLOSED / NOT ELIGIBLE.

## 7. Exact next work

1. Treat the 29-ID source queue as individually dispositioned only where supported; do not infer all are cycles or all are verified.
2. Prepare the separate 35-family official-index completeness matrix with one auditable disposition per family, distinguishing found, not found after bounded search, unresolved, and not applicable.
3. Reconcile the 69 candidate rows to the distinct recruitment-cycle population, retaining separate framework, eligibility-test, indicative, promotion, limited-departmental, draft and unresolved populations.
4. Freeze stage/paper/component/subject/topic denominator only after cycle inclusion/exclusion and source-role decisions are independently reviewable.
5. Obtain independent review before any B2G-7.0 seal recommendation.

**Disposition:** No exact KPS cycle or employer-specific co-operative recruitment route was recovered. The official P&RD portal lineage is now established, but the target Secretary GP bulletin and Azure Blob issuer control remain unverified. B2G-7.0 remains open.
