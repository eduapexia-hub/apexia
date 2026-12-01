# B2G-1 F07 — 59-edge authority relationship audit (Session 122)

**Date:** 2026-12-01  
**Branch / starting HEAD:** `senior/b2g-1-data-foundation-2026-12-01` / `e6c488162f2772574a7af41894667ef44e60886d`  
**Status:** READ-ONLY EDGE INVENTORY + EVIDENCE-LED TRIAGE; NOT OWNER-APPROVED FOR CANONICAL MUTATION  
**Population:** 59 `exam_authority` edges, 35 exam records, 268 authority identities.  
**Snapshot verification:** parsed the exact committed `relations.json`, `exams.json`, and `authorities.json`; confirmed 59 unique relationship rows and role count 59/59 `conducting`.

## Executive result

This pass enumerated every current edge and assigned an explicit preliminary disposition. It does **not** yet satisfy F07 acceptance: the generic authority-homepage candidate CSV is explicitly discovery-only, some rows still need exact cycle/notice first-party proof, and the approved role/cycle contract is absent. The matrix therefore separates supported board identity from supported cycle-specific relationship and flags aliases, overbroad exam families, and contradictions. No edge is represented as fully accepted solely from a homepage URL.

## Edge-by-edge disposition

| # | Exam | Current authority | Current role | Preliminary disposition | Evidence-led note |
|---:|---|---|---|---|---|
| 1 | `audit-accounts` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 2 | `audit-accounts` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 3 | `clerkship` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 4 | `clerkship` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 5 | `coop-bank` | `mscwb-org` | `conducting` | CONTRADICTED / COMPOSITE SCOPE | MSCWB remit is ULB recruitment, not co-operative recruitment. Co-operative Commission jurisdiction depends on employer, CCE status and post group; no global replacement is supported. |
| 6 | `excise-constable` | `prb-wb-gov-in` | `conducting` | CONDUCTING BODY SUPPORTED; CYCLE SPLIT REQUIRED | WBPRB is the evidenced recruitment/conducting body. WBP and KP routes and different post/cycle schemes must remain separately scoped. |
| 7 | `fire-operator` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 8 | `fire-operator` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 9 | `food-si` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 10 | `food-si` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 11 | `forest-service` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 12 | `forest-service` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 13 | `gp-ps` | `dlsasouth24pgns-org` | `conducting` | CONTRADICTED | DLSA/WBSLSA are not the district Panchayat recruitment committees. P&RD framework establishes district-level selection committees; notice/district cycle required. |
| 14 | `gp-ps` | `wbslsa-bangla-gov-in` | `conducting` | CONTRADICTED | DLSA/WBSLSA are not the district Panchayat recruitment committees. P&RD framework establishes district-level selection committees; notice/district cycle required. |
| 15 | `hc-clerical` | `calcuttahighcourt-gov-in` | `conducting` | PARTIALLY SUPPORTED / OVERBROAD FAMILY | Valid for High Court Appellate/Original Side cycles only. These exam families also include district courts; add distinct court/recruitment-committee actors by cycle. Stenographer Session 120 exposes missing City Civil/Jhargram identities. |
| 16 | `hc-clerical` | `chc-formflix-org` | `conducting` | ROLE MISCLASSIFIED / CYCLE LINK UNPROVEN | Entity is an application portal, not an exam conductor. Verify exact official notice portal per cycle; High Court paper applications and district-court routes differ. |
| 17 | `hc-groupd` | `calcuttahighcourt-gov-in` | `conducting` | PARTIALLY SUPPORTED / OVERBROAD FAMILY | Valid for High Court Appellate/Original Side cycles only. These exam families also include district courts; add distinct court/recruitment-committee actors by cycle. Stenographer Session 120 exposes missing City Civil/Jhargram identities. |
| 18 | `hc-groupd` | `chc-formflix-org` | `conducting` | ROLE MISCLASSIFIED / CYCLE LINK UNPROVEN | Entity is an application portal, not an exam conductor. Verify exact official notice portal per cycle; High Court paper applications and district-court routes differ. |
| 19 | `hc-ldc` | `calcuttahighcourt-gov-in` | `conducting` | PARTIALLY SUPPORTED / OVERBROAD FAMILY | Valid for High Court Appellate/Original Side cycles only. These exam families also include district courts; add distinct court/recruitment-committee actors by cycle. Stenographer Session 120 exposes missing City Civil/Jhargram identities. |
| 20 | `hc-ldc` | `chc-formflix-org` | `conducting` | ROLE MISCLASSIFIED / CYCLE LINK UNPROVEN | Entity is an application portal, not an exam conductor. Verify exact official notice portal per cycle; High Court paper applications and district-court routes differ. |
| 21 | `hc-steno` | `calcuttahighcourt-gov-in` | `conducting` | PARTIALLY SUPPORTED / OVERBROAD FAMILY | Valid for High Court Appellate/Original Side cycles only. These exam families also include district courts; add distinct court/recruitment-committee actors by cycle. Stenographer Session 120 exposes missing City Civil/Jhargram identities. |
| 22 | `hc-steno` | `chc-formflix-org` | `conducting` | ROLE MISCLASSIFIED / CYCLE LINK UNPROVEN | Entity is an application portal, not an exam conductor. Verify exact official notice portal per cycle; High Court paper applications and district-court routes differ. |
| 23 | `hrb-services` | `hrb-wb-gov-in` | `conducting` | BOARD IDENTITY SUPPORTED; ROLE/CYCLE SCOPE REQUIRED | WBHRB is the recruiting board for reviewed Staff Nurse/Pharmacist cycles; separate medical-post cycles and primary archive provenance remain open. |
| 24 | `hrb-services` | `wbhrb-in` | `conducting` | ALTERNATE DOMAIN / DUPLICATE IDENTITY REVIEW | Same named WBHRB entity; no evidence here that this is a separate recruiting authority. Verify canonical host/redirect and retain as alias/source-host only if supported. |
| 25 | `icds-supervisor` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 26 | `icds-supervisor` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 27 | `jail-warder` | `prb-wb-gov-in` | `conducting` | CONDUCTING BODY SUPPORTED; CYCLE SPLIT REQUIRED | WBPRB is the evidenced recruitment/conducting body. WBP and KP routes and different post/cycle schemes must remain separately scoped. |
| 28 | `judicial-service` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 29 | `judicial-service` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 30 | `kps` | `psc-wb-gov-in` | `conducting` | CONTRADICTED AS SOLE/ORIGINAL CONDUCTOR | PSC is the documented successor/finaliser; original WBSSC conducted the 2016 cycle. Cycle-scoped successor role candidate; add historical WBSSC identity only after approved contract. |
| 31 | `kps` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 32 | `misc-services` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 33 | `misc-services` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 34 | `municipal-fso` | `mscwb-org` | `conducting` | CONDUCTING BODY SUPPORTED; EMPLOYER/CYCLE SCOPE REQUIRED | WBMSC is the statutory recruitment channel for ULB/development-authority cycles. Employer varies (e.g., KMC, NKDA, Changrabandha); broad exam family must not imply one employer or universal scheme. |
| 35 | `municipal-ja` | `mscwb-org` | `conducting` | CONDUCTING BODY SUPPORTED; EMPLOYER/CYCLE SCOPE REQUIRED | WBMSC is the statutory recruitment channel for ULB/development-authority cycles. Employer varies (e.g., KMC, NKDA, Changrabandha); broad exam family must not imply one employer or universal scheme. |
| 36 | `municipal-mazdoor` | `mscwb-org` | `conducting` | CONDUCTING BODY SUPPORTED; EMPLOYER/CYCLE SCOPE REQUIRED | WBMSC is the statutory recruitment channel for ULB/development-authority cycles. Employer varies (e.g., KMC, NKDA, Changrabandha); broad exam family must not imply one employer or universal scheme. |
| 37 | `municipal-sae` | `mscwb-org` | `conducting` | CONDUCTING BODY SUPPORTED; EMPLOYER/CYCLE SCOPE REQUIRED | WBMSC is the statutory recruitment channel for ULB/development-authority cycles. Employer varies (e.g., KMC, NKDA, Changrabandha); broad exam family must not imply one employer or universal scheme. |
| 38 | `mvi` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 39 | `mvi` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 40 | `power-je` | `wberc-gov-in` | `conducting` | CONTRADICTED | WBERC is the statutory electricity regulator, not the employer/conductor for WBSEDCL/WBSETCL recruitment. |
| 41 | `power-je` | `wbsedcl-in` | `conducting` | PARTIALLY SUPPORTED / OVERBROAD FAMILY | Valid only for separately evidenced WBSEDCL cycles. Existing family also covers WBSETCL; add WBSETCL per its own cycle after cycle split. |
| 42 | `power-oe` | `wberc-gov-in` | `conducting` | CONTRADICTED | WBERC is the statutory electricity regulator, not the employer/conductor for WBSEDCL/WBSETCL recruitment. |
| 43 | `power-oe` | `wbsedcl-in` | `conducting` | PARTIALLY SUPPORTED / OVERBROAD FAMILY | Valid only for separately evidenced WBSEDCL cycles. Existing family also covers WBSETCL; add WBSETCL per its own cycle after cycle split. |
| 44 | `prb-constable` | `prb-wb-gov-in` | `conducting` | CONDUCTING BODY SUPPORTED; CYCLE SPLIT REQUIRED | WBPRB is the evidenced recruitment/conducting body. WBP and KP routes and different post/cycle schemes must remain separately scoped. |
| 45 | `prb-si` | `prb-wb-gov-in` | `conducting` | CONDUCTING BODY SUPPORTED; CYCLE SPLIT REQUIRED | WBPRB is the evidenced recruitment/conducting body. WBP and KP routes and different post/cycle schemes must remain separately scoped. |
| 46 | `primary-tet` | `wbbeprimary-org` | `conducting` | ALTERNATE DOMAIN / ROUTE UNVERIFIED | Appears to be an alternate WBBPE domain/route; not a second authority. Verify exact official link/redirect before keeping as portal or legacy host. |
| 47 | `primary-tet` | `wbbpe-wb-gov-in` | `conducting` | BOARD SUPPORTED; CYCLE/TEST TYPE REQUIRED | WBBPE is the first-party body for Primary TET-2022; TET is an eligibility test, not appointment recruitment. |
| 48 | `sae-psc` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 49 | `sae-psc` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 50 | `set` | `wbcsc-org-in` | `conducting` | CONDUCTING BODY SUPPORTED | WBCSC administers the State Eligibility Test; retain with exact SET cycle and eligibility-test semantics. |
| 51 | `slst` | `old-westbengalssc-com` | `conducting` | LEGACY SITE / NOTICE HOST, NOT SECOND CONDUCTOR | Old site is legacy notices/host; do not count it as a second conducting authority. Verify per-notice historical host role. |
| 52 | `slst` | `westbengalssc-com` | `conducting` | CENTRAL COMMISSION SUPPORTED; CYCLE/ROLE SCOPE REQUIRED | Central School Service Commission is the relevant commission; 2025 Rules distinguish recruitment routes and Regional Commission functions. Model notice/cycle scope. |
| 53 | `upper-primary-tet` | `old-westbengalssc-com` | `conducting` | LEGACY SITE / NOTICE HOST, NOT SECOND CONDUCTOR | Old site is legacy notices/host; do not count it as a second conducting authority. Verify per-notice historical host role. |
| 54 | `upper-primary-tet` | `westbengalssc-com` | `conducting` | CENTRAL COMMISSION SUPPORTED; CYCLE/ROLE SCOPE REQUIRED | Central School Service Commission is the relevant commission; 2025 Rules distinguish recruitment routes and Regional Commission functions. Model notice/cycle scope. |
| 55 | `wbcs` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 56 | `wbcs` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 57 | `wbmsc-services` | `mscwb-org` | `conducting` | CONDUCTING BODY SUPPORTED; EMPLOYER/CYCLE SCOPE REQUIRED | WBMSC is the statutory recruitment channel for ULB/development-authority cycles. Employer varies (e.g., KMC, NKDA, Changrabandha); broad exam family must not imply one employer or universal scheme. |
| 58 | `wssc-group-cd` | `old-westbengalssc-com` | `conducting` | LEGACY SITE / NOTICE HOST, NOT SECOND CONDUCTOR | Old site is legacy notices/host; do not count it as a second conducting authority. Verify per-notice historical host role. |
| 59 | `wssc-group-cd` | `westbengalssc-com` | `conducting` | CENTRAL COMMISSION SUPPORTED; CYCLE/ROLE SCOPE REQUIRED | Central School Service Commission is the relevant commission; 2025 Rules distinguish recruitment routes and Regional Commission functions. Model notice/cycle scope. |

## Evidence anchors already present in the repository

- PSC identity/legacy-host migration and exam-cycle sources: `docs/b2g/B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`, `B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`, Sessions 100, 103, 104, 108 and 119. Primary source families include PSC notice/result/scheme PDFs and the official PSC migration notice.
- Co-operative remit: Co-operation Department organisational structure and official WBCS Act/Rules; Calcutta High Court judgment dated 09-07-2026. CCE status and Group-D exceptions prevent a global WEBCSC substitution.
- Panchayat: P&RD Order 5198-PN/O/III/2E-12/2012 (28-08-2023) and 2007 recruitment rules establish district-level selection committee framework.
- WBMSC: UDMA Order 127(Law), 03-03-2025; first-party WBMSC Ads 09/2025 and 12/2025. These establish WBMSC as channel but show different employers and post-specific cycles.
- Power utilities: WBERC statutory objectives/functions; WBSETCL REC/2026/04; WBSEDCL MPP/2025/04 and MPP/2017/04. WBERC is regulator; utility recruitment is employer-specific.
- Court recruitment: High Court notice 2026-RG and follow-up; City Civil Court Employment Notification 01-2024; Jhargram Judgeship Notification 01/RC-24 and 03/RC-24. See Session 120 report.
- WBSSC: official recruitment FAQ and Gazette Rules 2025 distinguish Central Commission, legacy notice host and Regional Commission functions. See Session 119 report.
- WBHRB: Staff Nurse GNM 2025 and Pharmacist Grade III 2023 source reviews in Session 116; official archive retrieval remains outstanding.
- WBPRB: official Excise Constable 2019 and Warder 2023 schemes plus current recruitment portal; Constable/SI cycle splits documented in Session 101.
- WBBPE: official TET-2022 guideline and board site; alternate domain still requires host/redirect verification.
- WBCSC: official SET portal and SET cycle materials.

## Remaining F07 closure requirements

1. For each edge, bind an exact cycle/notice (or explicitly scoped legacy-cycle identity), authority role, first-party URL, evidence excerpt/page and verification date. The current authority-homepage candidate CSV is not sufficient.
2. Resolve 11 PSC legacy-domain duplicate edges and the alternate-domain edges for WBHRB/WBBPE/WBSSC without treating a host alias as a separate authority.
3. Resolve the KPS historical WBSSC → PSC succession as cycle-scoped relationships; add no authority identity or role without approved contract and exact scope.
4. Split or scope the composite co-operative, Panchayat, High Court/district-court, power-utility, WBMSC, WBHRB, WBP/KP and WBSSC exam families before final edge decisions.
5. Establish the approved role vocabulary and relationship schema, including cycle/notice identity, exact source URL, evidence grade, effective dates and scope note; run consumer impact analysis.
6. Produce the exact before/after relation diff and independent source check; obtain explicit approval for canonical mutation. Preserve original 59-edge history.

## Non-actions / safety

No canonical JSON/CSV, generated exports, authority rows, relation edges, application code, database/Supabase, production, security/RLS, deployment, secrets, billing or paid resources were changed. No test pass or F07 acceptance is claimed. B2F G-11 remains deferred/open. B2G-1 remains not accepted/not sealed.
