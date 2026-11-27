# Apexia Jobs — Senior Session 22: B1.3 completion and B1.4 independent route verification

- **Session ID:** 2026-11-27-22
- **Date/timezone:** 27 November 2026, Asia/Kolkata
- **Role:** Senior project controller / source-universe evidence auditor
- **Scope:** M5 / B1.3 and B1.4 only; stop after B1.4
- **Repository:** `eduapexia-hub/apexia`
- **Development base verified by branch comparison:** `jobs/m5-primary-recovery@06eae4effcdafcb11f50de1636e66e7bb10bea91`
- **Prior B1 evidence branch:** `senior/m5-b1-source-universe` (PR #9; not merged)
- **Session branch:** `senior/m5-b1-3-4-verification-2026-11-27`
- **Core B1 work-register commit:** `82e775065e662fe75301bdf9ae97c58ede35c679`; the report/index were initially committed at `e7c12da7262b63a5dec8d560f81f2eb8e14fa362`, then follow-up link/CSV/control corrections were committed through `b73cab37850f35ccb92c7d14a4c330ce0e06553f`.

## 1. Owner instruction and scope boundary

The owner asked to continue the prior B1 work, finish the remaining B1.3 work, repair broken links, complete B1.4 and stop. No B1.5 or B1.6 execution was started in this session. The existing Session 21 branch already contained B1.1–B1.6 evidence-stage deliverables; this session independently rechecked B1.3/B1.4 and corrected a broken route reference. The earlier evidence branch and PR #9 were not merged. No owner approval to merge or change canonical data was inferred.

## 2. Context and repository recovery

Read the owner-supplied master development/governance prompt and the current GitHub project-control records relevant to B1, including the control-centre README, current state, roadmap, work register, blockers, decisions, acceptance gates, evidence index, session log and session-report archive index. Read the B1.2 coverage matrix, B1.3 candidate/secondary-triage READMEs and CSVs, B1.4 shared-route report and route matrices, B1.5 crosswalk/alias report, and B1.6 ledger/gap report.

GitHub showed PR #9 as an open documentation/evidence package titled “docs: complete B1 source-universe evidence stages and record remaining scope gaps.” Its change list contains the B1.2–B1.6 evidence files and project-control updates. No PR reviews or inline review threads were returned. The B1 evidence branch compares as 60 commits ahead of the development base SHA above. It is not merged and remains subject to owner review.

## 3. B1.3 — independent completion check

### Population and denominators

- Primary official-index candidate CSV: **232 data rows × 20 columns**.
- Secondary IGOD triage CSV: **105 data rows × 24 columns**.
- B1.6 master ledger already present on the prior branch: **495 source observations × 20 columns**, grouped as 154 prior accepted observations + 232 new official-index candidates + 105 secondary IGOD observations + four PEIR minority-share JV observations.
- Candidate identity crosswalk: **232 rows × 16 columns**.
- Known-gap register: **12 rows × 6 columns**.

The 495 rows are source observations, not unique authorities, websites, employers or active recruiters. The cross-population overlap is preserved. No unique-source total is claimed.

### Structural validation

An RFC4180-aware parser was run against the retrieved CSV content. All rows in the checked files have consistent field widths; no duplicate IDs were found in the candidate, triage, route, PSU, crosswalk, master-ledger or known-gap registers. Specifically, the shared-route map is 15 × 12 and the PSU/SPSE route matrix is 40 × 14. Blank site or route fields are retained where no first-party URL was verified; they were not filled by guessing.

### B1.3 disposition

B1.3 is **COMPLETE WITH INDEX-VISIBILITY QUALIFICATIONS**. The 26 unenumerated IGOD results (eight Academy/Institution and 18 Others), dynamic P&RD Panchayat Samiti/Gram Panchayat selectors, non-exhaustive Finance PSU list and 186 primary unmatched identity observations remain open and are not converted into negative findings or new canonical authorities.

## 4. B1.4 — independent route and link verification

### Shared-route map

The 15-row route map separates the organisation/source owner, notice publisher, statutory selection authority, application system, route status and non-claims. The separate 40-row PSU/SPSE matrix preserves verified, historical, shared-parent, identity-only, no-career-route and winding-up-exclusion cases. Tenders/EOIs are not treated as recruitment.

### Confirmed route evidence

- **WBMSC / UDMA:** UDMA Order No. 127(Law)/UDMA-15011(16)/191/2024-LS-MA dated 3 March 2025 supports the shared statutory route for prescribed ULB/Development Authority recruitment, subject to statutory exceptions. UDMA's Recruitment Notices page is search-indexed with dated notice rows; direct retrieval by the web reader was inconsistent (404/timeout), so no alternate route was guessed.
- **WBMSC application portal link repair:** the vendor-hosted root URL `https://mscwbonline.applythrunet.co.in` returned 404 on direct open. The `/login.aspx` landing page was opened and displays West Bengal Municipal Service Commission branding and Webel Technology Ltd facilitation. The route map's application URL was corrected to `https://mscwbonline.applythrunet.co.in/login.aspx`. Its latest readable page capture is cached/dated, so this is an observed landing-page reference, not a guarantee of present-time service availability. The earlier evidence URL `ApplicationDoc/02of2026.pdf` also returned 404; it was replaced with the readable Commission Advertisement 09 of 2025 PDF (`https://mscwbonline.applythrunet.co.in/ApplicationDoc/09of2025.pdf`), which identifies `www.mscwb.org` and records a 31 October 2025 application deadline. That advertisement is historical, not a current vacancy.
- **P&RD / WBPRMS:** the P&RD homepage was opened and its “Registration in Panchayat Recruitment Portal” link was found pointing to `https://wbprms.in`. The indexed WBPRMS page identifies itself as a Department of Panchayats & Rural Development, Government of West Bengal initiative and shows zero ongoing drives/posts/vacancies in that snapshot. Direct portal open still returned no readable lines. The route therefore remains **PARTIALLY_VERIFIED**; the zero-drive snapshot is transient and does not prove absence of recruitment.
- **Other readable official routes:** WBPSC notifications, WBPHIDCL recruitments, WBSIDCL recruitment, WBSEDCL careers, WBSETCL careers, Saraswaty Press appointments and the WBAIC historical recruitment PDF were readable in the current check.
- **Retrieval limitations:** direct fetch timeouts, 403/406 responses, no-readable-lines responses or search-tool inaccessibility for WBPRB, WBSSC, WBCSC, WBBPE, WBHRB, WBIC, DPL and other official hosts are not classified as broken links without evidence. WBPSC current site is `psc.wb.gov.in`; the official migration notice says the old `wbpsc.gov.in` host no longer exists.

### B1.4 disposition

B1.4 is **COMPLETE WITH ROUTE QUALIFICATIONS** as a shared-route and high-level official-source verification pass. It does not assert that every one of the 232 new candidate organisations has an individually verified website or career page. The 40-row PSU/SPSE matrix explicitly retains unresolved route cases and excludes six PEIR winding-up/non-functional entities from the active recruiter count.

## 5. GitHub changes made

All changes are documentation/evidence-only and are on the session branch, not the development branch:

1. Updated `docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/README.md` to remove stale “next work” instructions and reflect B1.1–B1.6 stage dispositions and the live B1/R1 limits.
2. Updated `B1.3_NEW_OFFICIAL_INDEX_CANDIDATES_README.md` to close its stale “Next stage: B1.4” handoff.
3. Updated `B1_SHARED_RECRUITMENT_ROUTE_MAP.csv` so B1-ROUTE-001 points to the observed WBMSC login landing page rather than the failing portal root, and records the retrieval caveat.
4. Updated `B1.4_SHARED_RECRUITMENT_ROUTE_VERIFICATION.md` with the P&RD/WBPRMS recheck, WBMSC link repair, route qualifications and B1.4 acceptance boundary.
5. Updated `CURRENT_STATE.md` and the B1 row in `WORK_REGISTER.csv` with Session 22 verification and current limitations.

No canonical authority JSON, application source, parser/reader, database/schema/migration, Cloudflare configuration, build or deployment file was changed.

## 6. Tests and verification limits

- CSV structural validation: PASS for consistent row widths and no duplicate IDs across the checked evidence registers.
- No application lint, typecheck, unit/integration test or production build was run because no application code changed.
- No deployment, Cloudflare preview, production state, Supabase schema or live database write is claimed.
- Direct URL failures are distinguished from actual broken links. The WBMSC application root and the stale `02of2026.pdf` notice reference were replaced with the observed `/login.aspx` landing page and readable `09of2025.pdf` historical advertisement; both retain cache/expiry qualifications.

## 7. Open gaps and blockers

- **PC-B-001 remains OPEN:** eight IGOD Academy/Institution and 18 IGOD Others results are not individually exposed; P&RD lower-tier selectors remain unenumerated; Finance's 29 important SPU entries are not a complete PSU census; 186 primary and 44 secondary observations remain without exact/curated alias match.
- **PC-B-005 remains OPEN:** central-government employers/institutions in West Bengal remain a separate lane pending owner scope decision.
- B2 / CF-M5-07, B3, B4, B5, B6, B7, B8 and later M5 gates remain separate work packages. This session does not close them.
- M5 remains IN_PROGRESS / NOT ACCEPTED. M6 remains CLOSED.

## 8. Precise handoff and stop point

**Stop point reached: B1.4.** No B1.5/B1.6 work was started in this session; their existing Session 21 evidence files were only read to understand the prior handoff. The owner should review the updated documentation-only branch/PR before any merge. Do not merge to `jobs/m5-primary-recovery`, alter canonical data, deploy, or start M6 without the approvals required by the master protocol.



### Project-control CSV note

The B1 row in `WORK_REGISTER.csv` was normalized to the 11-column header after detecting a duplicate trailing date field. A separate pre-existing `PC-001` row still has 12 values against the 11-column header; it was left untouched because it is outside this B1 task and should be corrected in a dedicated control-record cleanup. This does not affect the B1 evidence CSV validation above.
