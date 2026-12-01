# B2G-1 F07 — Panchayat recruitment committee authority audit (Session 124)

**Date:** 2026-12-01  
**Scope:** F07 edges #13–14 — `gp-ps` ↔ DLSA South 24 Parganas / WBSLSA.  
**Disposition:** CURRENT LEGAL-SERVICES AUTHORITY ASSIGNMENTS CONTRADICTED BY FIRST-PARTY PANCHAYAT RECRUITMENT FRAMEWORK; EXACT DISTRICT/CYCLE MAPPING STILL OPEN.  
**Canonical changes:** none.

## Executive finding

The two current `gp-ps` authority relationships point to legal-services bodies:
- `dlsasouth24pgns-org` — District Legal Services Authority, South 24 Parganas;
- `wbslsa-bangla-gov-in` — West Bengal State Legal Services Authority.

The first-party Panchayats & Rural Development Department (P&RD) Order No. 5198-PN/O/III/2E-12/2012 dated 28-08-2023 expressly reconstitutes District Level Selection Committees (DLSCs) for recruitment to Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad establishments. The 27-02-2024 P&RD notification then directs those DLSCs to take action on 6,652 direct-recruitment vacancies under the three-tier Panchayat institutions. Neither order identifies DLSA or WBSLSA as the recruiting committee.

Therefore the existing legal-services authority assignment is contradicted for this stated Panchayat recruitment scope. The correct model is not simply “P&RD conducts every exam”: P&RD issues the framework/oversight, district DLSCs handle recruitment under the relevant rules, and the employing Panchayat institution is post- and district-specific. A statewide generic `gp-ps` exam record may be the wrong abstraction.

## First-party evidence

### 1. P&RD Order No. 5198-PN/O/III/2E-12/2012 — 28-08-2023

Official PDF:
https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf

The order invokes section 212 of the West Bengal Panchayat Act, 1973 and reconstitutes a DLSC in each district for recruitment through Employment Exchange, open newspaper advertisement, promotion or otherwise to posts under Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad establishments. The listed committee includes the District Magistrate as Chairperson, Zilla Parishad/Mahakuma Parishad officers, a nominated SDO, the District Panchayat & Rural Development Officer as Member Secretary, and nominated WBCS officers. Technical-post recruitment also requires the Executive Engineer as an invitee member. Separate hill-area committees are specified for Darjeeling and Kalimpong under GTA jurisdiction.

Primary search result with the full order text: `turn844071search7`. The order's forwarding page is also indexed at `turn844071search9`. Direct PDF opening timed out during this session; the search result exposed the official PDF text. Treat the source as first-party indexed text, not a locally downloaded/byte-inspected attachment.

### 2. P&RD Notification No. I/488949/2024-PRD-30011/85/2023-PRI — 27-02-2024

Official P&RD document host:
https://pnrdblob.blob.core.windows.net/public/PNRD_HRMS_PROD/BULLETINBOARD_IMG/f71af53b-09f1-4906-b5c8-357c96565feb-Order%20Copy.pdf

The notification records 6,652 proposed vacancies in three-tier Panchayat bodies and directs the district DLSCs, including the hill-area DLSCs, to undertake direct recruitment in strict adherence to extant recruitment rules and departmental orders. Primary search result with the first page text: `turn844071search8`. It is a general direction for the identified vacancy programme; it does not establish one universal exam scheme for every post/district.

### 3. District administrative corroboration

Purulia District Government's official Panchayat & RD page states that the District Panchayat & Rural Development Officer monitors appointments to regular Gram Panchayat and Panchayat Samiti vacancies and acts as Member Secretary of the DLSC:
https://purulia.gov.in/panchayat-and-rd/

Primary result: `turn844071search0`. This is a district-level corroboration, not a substitute for the exact district notice.

## Existing graph and candidate roles

The branch snapshot contains:
- `gp-ps` exam row: Gram Panchayat and Panchayat Samiti Recruitment; broad list of six post categories; no exam-specific `source_url`.
- Existing `prd-wb-gov-in` and `wbprd-gov-in` / older P&RD identities already exist in `authorities.json`.
- Existing `wbprms-in` identity is named West Bengal Panchayat Recruitment Management System and is labelled with apply/notices/conducts roles in the authority table. Its precise relationship to each 2024 cycle still needs the actual notice/application workflow.
- No district DLSC authority identity is presently listed in the inspected authority population. Do not invent one universal DLSC identity: committees are district-specific and have separate hill-area composition.

Provisional conceptual distinction (not a canonical proposal):
- P&RD: issuing department / framework / oversight.
- District DLSC: district-specific recruiting/selection committee for covered cycles.
- Panchayat institution: employer / appointing establishment as stated by the notice.
- WBPRMS: application/notice portal only when the exact notice proves the workflow.
- DLSA/WBSLSA: not Panchayat recruitment committees under the inspected framework.

## Evidence grade and closure boundary

| Question | Finding | Grade |
|---|---|---|
| Are DLSA South 24 Parganas / WBSLSA supported as Panchayat DLSCs? | No; official order defines a different committee and membership. | CONTRADICTED |
| Does P&RD establish the statewide framework? | Yes, Order 5198 and 2024 notification. | FIRST-PARTY FRAMEWORK CONFIRMED |
| Is one DLSC entity sufficient for every district/cycle? | No; committee composition is district-specific, with separate hill-area arrangements. | REJECTED |
| Does WBPRMS conduct every cycle? | Not established by these two orders. | NOT PROVEN |
| Can exact relation changes now be made? | No; exam family/post/district/cycle and role contract remain unresolved. | NOT AUTHORIZED |

## Required closure work

1. Split `gp-ps` into district/notice/post-specific recruitment cycles, including promotion vs direct recruitment and hill-area routes.
2. Recover exact district recruitment notices and their issuing/selection committee composition for each of the six current post categories.
3. Bind each cycle to its employing Panchayat institution, DLSC, P&RD order/rules and exact official notice URL.
4. Verify whether WBPRMS is the application/notice portal for that exact cycle; do not infer conducting authority from portal metadata.
5. Preserve DLSA/WBSLSA only if a separate legal-services recruitment relationship is independently evidenced; do not attach them to Panchayat recruitment.
6. Prepare exact edge diff, new district committee identity design (if needed), source ledger, consumer impact and rollback; obtain explicit approval before canonical changes.

## Safety and status

No canonical JSON/CSV, generated export, authority row, relationship, application code, database/Supabase, production, secret, Actions, billing or deployment was changed. No tests or Termux validation were run.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
