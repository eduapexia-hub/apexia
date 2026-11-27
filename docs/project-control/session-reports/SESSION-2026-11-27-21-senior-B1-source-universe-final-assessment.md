# Apexia Jobs — Senior Session 21: B1 source-universe development and final assessment

- **Session ID:** 2026-11-27-21
- **Date/timezone:** 27 November 2026, Asia/Kolkata
- **Role:** Senior developer / source-universe architect / evidence auditor
- **Workstream:** M5 / B1 / R1 — Official source universe discovery
- **Development base:** `jobs/m5-primary-recovery@06eae4effcdafcb11f50de1636e66e7bb10bea91`
- **Evidence branch:** `senior/m5-b1-source-universe`
- **Final B1 evidence ledger:** `docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.6_MASTER_SOURCE_UNIVERSE_LEDGER.csv`

## 1. Owner instruction

Owner authorised B1 development and required the senior assistant to proceed independently without involving the junior developer. Owner requested explicit B1.1–B1.6 progress checkpoints, comprehensive source discovery, no unnecessary repeated work, and strict evidence/logic review.

No junior was contacted, assigned or relied upon. No canonical application data or source-code change was authorised or made.

## 2. B1.1 — Existing evidence consolidation (COMPLETE)

Consolidated six existing accepted source batches into `B1_SOURCE_UNIVERSE_LEDGER.csv`:
- 53 IGOD State Departments (J-SOURCE-001);
- 21 IGOD Boards/Undertakings (J-SOURCE-002);
- 18 IGOD Statutory/Autonomous Bodies (J-SOURCE-003);
- 31 WBSCHE State Universities;
- six WBSCHE Departmental-purview Universities;
- 25 judiciary/WBKVIB additions.

Total: 154 source observations. 111 had observed hosts; 43 had no comparable host. 106 distinct observed hostnames. 52 source observations exactly matched current 268 catalogue hosts (48 distinct matched hostnames). Five department identities share `wb.gov.in`; WBKVIB is repeated in two batches and is one entity with two evidence references.

## 3. B1.2 — Official source-category coverage matrix (COMPLETE)

Created `B1_OFFICIAL_SOURCE_COVERAGE_MATRIX.csv` and Markdown explanation. The matrix maps IGOD categories, UDMA municipal corporations/municipalities/development authorities, P&RD Panchayat directory, WBSCHE universities, eCourts, Finance PSU index and PEIR SPSE/JV lists.

Material findings:
- IGOD 53 departments, 3 attached offices, 7 commissions/committees, 13 directorates/commissionerates, 18 statutory/autonomous bodies, 21 boards/undertakings, 33 academies/institutions, 23 districts, 7 schemes, 42 Others, 21 local-government bodies and five Panchayati Raj entries.
- UDMA lists seven municipal corporations, 121 municipalities/NAAs and 21 development authorities. Older UDMA history table omits Asansol despite saying seven corporations; history narrative implies 22 development authorities while current dedicated page lists 21 including KMDA.
- WBSCHE lists 31 state universities, six departmental universities, 11 private universities and one deemed university. Private/deemed are excluded from the state-government employer count pending scope expansion.
- Finance FY2026-27 lists 29 important SPUs/corporations; PEIR lists ten controlled SPSE rows and four minority-share JV companies. These are not a complete PSU census and must not be summed.
- Central-government scope remains a separate owner decision.

## 4. B1.3 — Expanded official directory evidence (COMPLETE WITH INDEX-VISIBILITY QUALIFICATIONS)

Created `B1.3_NEW_OFFICIAL_INDEX_CANDIDATES.csv` with 232 official-directory observations:
- 121 municipalities/NAAs;
- seven municipal corporations;
- 21 development authorities;
- 20 visible Zilla Parishad/Mahakuma Parishad entries;
- 29 Finance PSU entries;
- 11 named entity observations from ten PEIR SPSE rows (Saraswaty Press + WBTBCL parent/subsidiary);
- 13 directorates/commissionerates;
- seven commissions/committees;
- three attached/subordinated offices.

Added a 105-row secondary IGOD triage file for districts, local government, Panchayati Raj, academies/institutions, Others and schemes. The static capture exposed 25 of 33 Academies and 24 of 42 Others results; eight and 18 respectively remain unenumerated. All 23 district identities were crosswalked to current catalogue; 22 linked hosts matched. All 21 IGOD local-government entries map to the UDMA candidate population; four of five PRI entries map to P&RD rows; Barrackpore is a subdivision, not a PRI. Five visible Academy rows duplicate earlier WBSCHE university evidence.

## 5. B1.4 — Official identity and recruitment-route verification (COMPLETE WITH QUALIFICATIONS)

Created a 16-row shared recruitment-route map and a 40-row PSU/SPSE route matrix.

Verified route families:
- WBMSC / UDMA statutory urban-local-body and Development Authority route, supported by the 2018 Act and 03-03-2025 UDMA order; statutory exceptions under section 7(3) retained.
- P&RD official site links WBPRMS; portal content itself was not directly readable, so route remains partial.
- WBPSC current `psc.wb.gov.in` route; legacy `wbpsc.gov.in` no longer current per official migration notice.
- WBPRB official recruitment route.
- WBSSC current portal with a specific old-site exception for 2nd SLST(AT) 2025.
- WBCSC application route via `wbcsconline.in`.
- WBBPE official .gov.in notices.
- WBHRB official .gov.in host `hrb.wb.gov.in`; `wbhrb.in` and `wbhealthprotal.org` are not promoted as canonical.
- WBIC notices include P&AR selection to State Information Commissioner and historical casual Software Developer notice.
- WBERC has official Careers and archive-careers routes.
- Health & Family Welfare district/mission application portal is distinguished from WBHRB.
- Clinical Establishment portal is a licensing/service portal, not a recruitment route.

PSU route evidence includes verified routes/pages for WBPHIDCL, WBSIDCL, DPL, WBSETCL, WBSEDCL, WBIDC, Saraswaty Press and WBAIC; other companies are marked site-only, parent-department route, historical route, no-career-page or identity-only unresolved. Tender/EOI pages are not treated as recruitment.

PEIR identifies six SPSEs as winding-up/non-functional: NPT, NISCO, Lily Products, KSGL, CPEL and WBPAPL. They remain in historical source evidence but are excluded from active recruiter count.

PEIR also lists four minority-share JVs with 10–26% Government shareholding. These are captured separately and excluded from the majority-owned State PSU count pending owner scope approval.

## 6. B1.5 — Identity, duplicate, alias and shared-host reconciliation (COMPLETE FIRST-PASS)

Created `B1.5_CANDIDATE_IDENTITY_CROSSWALK.csv` and `B1.5_SHARED_HOST_ALIAS_AND_ENTITY_REGISTER.csv`.

For 232 primary candidates:
- 31 exact normalized-name matches to the current 268 catalogue;
- 15 curated manual alias matches;
- 186 without exact/curated alias match, retained for manual identity review.

For 105 secondary IGOD observations:
- 31 current catalogue matches;
- 25 duplicates of the new UDMA/P&RD candidate population;
- five duplicates of prior WBSCHE evidence;
- 44 without exact match, with explicit role/scope disposition.

Current 268 catalogue snapshot: 268 rows, 218 non-empty distinct hosts, 50 hostless records, 267 normalized names, one duplicate WBBPE legacy-name group. Twenty of 31 exact-name matches are hostless (19 Development Authorities and one Municipal Corporation).

Acronym collisions were explicitly separated: West Bengal Municipal Service Commission (`mscwb.org`), West Bengal Medical Services Corporation Ltd (`wbmsc.gov.in`) and West Bengal Madrasah Service Commission (`wbmsc.com`) are different legal bodies. Parent/child and similar-name false merges were also prevented.

## 7. B1.6 — Master ledger and final gap assessment (COMPLETE)

Created `B1.6_MASTER_SOURCE_UNIVERSE_LEDGER.csv` with **495 source observations**:
- 154 previously accepted observations;
- 232 new official-index candidates;
- 105 secondary IGOD observations;
- four PEIR minority-share JVs.

Each row preserves its original source record ID and source-evidence filename; full source-specific fields remain in the linked source CSVs. The master ledger adds normalized identity, route, host, crosswalk, evidence and disposition fields. Created `B1.6_KNOWN_GAPS_AND_SCOPE_DISPOSITIONS.csv` and the final master-ledger README.

## 8. Final B1/R1 status

**B1.1 through B1.6 evidence stages are complete. B1/R1 remains PARTIAL / OPEN, not fully accepted.**

The critical blocker PC-B-001 remains OPEN because the exhaustive independent official-source inventory is not yet established. Specifically:
1. 8 IGOD Academy/Institution results and 18 IGOD Others results were not individually exposed in the static capture.
2. Dynamic P&RD Panchayat Samiti/Gram Panchayat selectors remain unenumerated.
3. Finance's 29 PSU entries are not an exhaustive census; PEIR's SPSE and JV lists are separate populations.
4. 186 primary candidate and 44 secondary observations still have no exact/curated alias match; their dispositions are explicit but identity review remains open.
5. Central-government scope PC-B-005 remains an owner decision. Do not merge central institutions into the state-government denominator without approval.

No claim is made that all West Bengal government recruitment websites are covered. The 495 rows are source observations, not unique authorities or recruiters.

## 9. Project-control / technical boundary

- B0 remains COMPLETED WITH QUALIFICATIONS for historical 214-row source recovery.
- B1/R1 remains PARTIAL / OPEN; PC-B-001 and PC-B-005 remain open.
- B2/CF-M5-07 remains OPEN; the 268/145/62 authority/host/assignment reconciliation is not closed by B1.
- M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- No canonical authority JSON rows changed.
- No application code, parser/reader, database, schema, migration, Cloudflare configuration, build or deployment changed.
- No tests or deployment are claimed.
- No junior developer was involved.
- The evidence branch is isolated; changes are proposed through a documentation-only PR and are not merged without owner approval.

## 10. Next action / owner decision

B1 evidence work is consolidated and ready for owner review. One scope decision is required before central-government discovery can be included: should Apexia cover central-government employers and institutions located in or recruiting for West Bengal, or should B1 remain limited to West Bengal State and local-government employers?
