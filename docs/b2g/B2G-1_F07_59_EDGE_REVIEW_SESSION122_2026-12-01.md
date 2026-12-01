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
| 24 | `hrb-services` | `wbhrb-in` | `conducting` | DOMAIN CONFLICT / NOT RESOLVED | Current WBHRB site declares wbhealthprotal.org its only official website; hrb.wb.gov.in is referenced in a 2026 notice copy but timed out during direct retrieval; wbhrb.in failed direct retrieval and a third-party copy of a 2023 memo alleges it is spurious. Do not merge, retain or delete either edge until the original first-party domain notice and redirect evidence are inspected. |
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
| 46 | `primary-tet` | `wbbeprimary-org` | `conducting` | ALTERNATE HOST IDENTITY UNRESOLVED | The canonical host is exactly wbbeprimary.org (not wbbpeprimary.org). The live site carries historical WBBPE notices, but the 2025 official migration notice names wbbpe.org and wbbprimaryeducation.org as discontinued, not wbbeprimary.org. Do not conflate these spellings or assert the host's official status without a first-party link/redirect. |
| 47 | `primary-tet` | `wbbpe-wb-gov-in` | `conducting` | BOARD SUPPORTED; CYCLE/TEST TYPE REQUIRED | WBBPE is the first-party body for Primary TET-2022; TET is an eligibility test, not appointment recruitment. |
| 48 | `sae-psc` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 49 | `sae-psc` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 50 | `set` | `wbcsc-org-in` | `conducting` | CONDUCTING BODY SUPPORTED | WBCSC administers the State Eligibility Test; retain with exact SET cycle and eligibility-test semantics. |
| 51 | `slst` | `old-westbengalssc-com` | `conducting` | SAME COMMISSION'S OFFICIAL LEGACY HOST; NOT A SECOND CONDUCTOR | The current Commission portal expressly directs 2nd SLST(AT) 2025 candidates to the old site; the old site carries live 2026 notices. Treat it as the same authority's official cycle-specific notice host, not a separate conductor. |
| 52 | `slst` | `westbengalssc-com` | `conducting` | CENTRAL COMMISSION SUPPORTED; CYCLE/ROLE SCOPE REQUIRED | Central School Service Commission is the relevant commission; 2025 Rules distinguish recruitment routes and Regional Commission functions. Model notice/cycle scope. |
| 53 | `upper-primary-tet` | `old-westbengalssc-com` | `conducting` | SAME COMMISSION'S OFFICIAL LEGACY HOST; NOT A SECOND CONDUCTOR | The current Commission portal expressly directs 2nd SLST(AT) 2025 candidates to the old site; the old site carries live 2026 notices. Treat it as the same authority's official cycle-specific notice host, not a separate conductor. |
| 54 | `upper-primary-tet` | `westbengalssc-com` | `conducting` | CENTRAL COMMISSION SUPPORTED; CYCLE/ROLE SCOPE REQUIRED | Central School Service Commission is the relevant commission; 2025 Rules distinguish recruitment routes and Regional Commission functions. Model notice/cycle scope. |
| 55 | `wbcs` | `psc-wb-gov-in` | `conducting` | SUBSTANTIVELY SUPPORTED; CYCLE SCOPE REQUIRED | PSC is the evidenced recruiting/conducting body for reviewed cycles. Replace catch-all role only under approved cycle-scoped role contract; generic homepage alone is not edge evidence. |
| 56 | `wbcs` | `wbpsc-gov-in` | `conducting` | DUPLICATE / LEGACY DOMAIN | Same PSC identity, not an independent conducting authority. Retain only as historical/legacy host provenance if needed; do not count as a second conductor. |
| 57 | `wbmsc-services` | `mscwb-org` | `conducting` | CONDUCTING BODY SUPPORTED; EMPLOYER/CYCLE SCOPE REQUIRED | WBMSC is the statutory recruitment channel for ULB/development-authority cycles. Employer varies (e.g., KMC, NKDA, Changrabandha); broad exam family must not imply one employer or universal scheme. |
| 58 | `wssc-group-cd` | `old-westbengalssc-com` | `conducting` | SAME COMMISSION'S OFFICIAL LEGACY HOST; NOT A SECOND CONDUCTOR | The current Commission portal expressly directs 2nd SLST(AT) 2025 candidates to the old site; the old site carries live 2026 notices. Treat it as the same authority's official cycle-specific notice host, not a separate conductor. |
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

## Session 122 primary-source domain recheck addendum

### PSC domain transition — resolved

PSC's own Important Announcement No. 122/2024, dated 01-02-2024, says the official website migrated to psc.wb.gov.in and that wbpsc.gov.in no longer exists as the Commission website. First-party PDF: https://www.psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement. The wbpsc-gov-in relation is a legacy host/notice provenance record, not a second conducting authority. Preserve it only if needed for historical source provenance; do not count it as an independent authority.

### WBBPE host transition — partial, spelling-sensitive

First-party Notice 1082/WBBPE/2025, dated 23-05-2025, discontinues wbbpe.org and wbbprimaryeducation.org from 26-05-2025 and replaces them with wbbpe.wb.gov.in: https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf. The current canonical alternate authority row is exactly wbbeprimary.org (not wbbpeprimary.org, and not either domain named in the notice). The wbbeprimary.org site is live and exposes historical Board notices, but no first-party evidence inspected here connects that exact host to the discontinued domains or confirms its present official status. Keep the edge unresolved; do not treat it as a second Board or as proven alias.

### WBSSC old/new host — same Commission, cycle-specific official notice hosting

The current official portal at https://westbengalssc.com/otr/recruitment/ explicitly tells candidates seeking notices/information for 2nd SLST(AT) 2025 to refer to the old website. It links vacancy material to old.westbengalssc.com. The old-site page https://old.westbengalssc.com/sscorg/wbssc/home/ carries active 2026 Commission notices and itself identifies westbengalssc.com as the official website. Therefore the old host is not a second Commission or second conducting authority, but it is still an official, cycle-specific notice host for 2nd SLST(AT) 2025 and other continuing notices. The current old-westbengalssc-com authority row should not be described as merely abandoned or non-official. Its relationship role should be notice_publisher/legacy_host only if the approved contract supports it; conducting remains the Central Commission.

### WBHRB domains — unresolved conflict

The current Board site https://wbhealthprotal.org/ labels itself 'Only Official Website'; its About page says WBHRB selects and recommends candidates for direct recruitment. A copy of a 30-01-2026 Staff Nurse notice carries hrb.wb.gov.in as website, but direct retrieval of that host timed out. Direct retrieval of wbhrb.in failed; a third-party copy of Memo 1902 (21-11-2023) alleges wbhrb.in is a spurious site, but the original memo has not been recovered from the Board's first-party notice archive. Do not promote the alternate wbhrb.in edge or delete it solely on the third-party copy. Keep both host records under review until original Memo 1902 and authoritative redirect/host history are verified.

## Consequence for F07

PSC legacy alias is now supported as a distinct legacy-host provenance record but not a second authority; WBBPE alias remains unresolved due exact-domain spelling mismatch; WBSSC old host is confirmed as an official notice host for specific cycles, not a second conductor; WBHRB's alternate host remains unresolved because source evidence conflicts. These findings refine the provisional edge matrix only. No canonical authority or relation row was changed.
