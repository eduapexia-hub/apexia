# Apexia Jobs — Senior Session 23: B1 formal closeout and integrity audit

- **Session ID:** 2026-11-27-23
- **Date/timezone:** 27 November 2026, Asia/Kolkata
- **Role:** Senior project controller / independent B1 acceptance auditor
- **Owner instruction:** audit every B1 subsection (B1.1–B1.6), correct remaining defects, formally seal B1, and stop without starting B2
- **Repository:** eduapexia-hub/apexia
- **Development base:** jobs/m5-primary-recovery
- **Evidence branch / PR:** senior/m5-b1-source-universe / PR #9
- **Prior B1 verification:** Senior Session 21 and Session 22 reports

## 1. Final disposition

**B1.1–B1.6 evidence phase: SEALED — COMPLETE WITH QUALIFICATIONS.**

The owner explicitly instructed formal B1 closure after a complete audit. This decision accepts the bounded B1 evidence deliverables and their documented qualifications. It does not waive known gaps, claim an exhaustive West Bengal recruitment-source universe, pass G-01, accept M5, or authorise canonical-data/application changes.

- **PC-B-001 remains OPEN:** hidden IGOD category results, incomplete Panchayat enumeration, non-exhaustive PSU discovery and unmatched identity observations remain.
- **PC-B-005 remains OPEN:** central-government employers/institutions in West Bengal remain a separate scope lane pending an owner decision.
- **G-01 remains NOT PASSED** for global source-universe completeness.
- **B2 remains OPEN / NOT STARTED.** No B2 task or identity adjudication was performed in this session.
- **M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.**

## 2. B1.1 — prior accepted evidence consolidation and source integrity

The 154 prior source observations reconcile as:
- J-SOURCE-001: 53 department observations
- J-SOURCE-002: 21 Boards / Undertakings observations
- J-SOURCE-003: 18 Statutory / Autonomous observations
- WBSCHE Batch 01: 31 state universities
- WBSCHE Batch 02: six departmental-purview universities
- Judiciary / WBKVIB additions: 25 observations

### Source CSV correction

An independent RFC4180 parse found one defect in the currently committed raw J-SOURCE-001 CSV: 53 data rows, but CSV row 44 (Science and Technology and Biotechnology Department) contains 19 fields against the 18-column header. An unquoted comma split the final unresolved-issue sentence into the reviewer-notes column. The prior J-SOURCE-001 README §8.1 output claiming all rows had 18 fields was stale relative to the current committed raw CSV blob and could not be reproduced.

- Preserved the original DEPARTMENT_DISCOVERY.csv unchanged.
- Added DEPARTMENT_DISCOVERY_NORMALIZED.csv with 53 data rows ×18 fields.
- Rejoined the split unresolved-issue sentence and restored the original reviewer note from the raw row.
- Corrected the affected B1.1 ledger row B1-SRC-043 and the matching B1.6 master-ledger unresolved-issue text.
- Updated the J-SOURCE-001 README with an append-only correction note; the previous output is not silently rewritten.

### Master-ledger provenance

The 495-row master ledger previously pointed all 154 prior observations to the B1_SOURCE_UNIVERSE_LEDGER.csv consolidation file. This did not meet the README's claim that each row pointed to its specific source evidence. All 495 source_evidence_file values now point to the relevant batch file:
- J-SOURCE-001 to the normalized working copy (raw source remains linked by the B1.1 source_record_url)
- J-SOURCE-002 / J-SOURCE-003 to their exact source CSVs
- WBSCHE and judiciary/WBKVIB batches to their exact source reports
- B1.3 primary candidates, IGOD secondary triage and PEIR JV observations to their exact registers

## 3. B1.2 — official source categories and denominators

The 26-family coverage matrix remains complete as a source-index map, with denominator qualifications made explicit.

### UDMA municipality / NAA reconciliation

The earlier 120-versus-121 discrepancy is now explained as a cross-index difference:
- Current English UDMA Municipality Information page: serials 1–119.
- Legacy English UDMA municipality page: 120 entries, including Tamralipta.
- UDMA Bengali directory: includes Old Malda, also listed by the Malda District official municipality page.

The 121 B1.3 rows are therefore **121 cross-indexed candidate observations**, not a single current consolidated UDMA denominator. Candidate B1-CAND-096 (Old Malda) and B1-CAND-116 (Tamralipta) now cite their actual source pages in the candidate CSV, crosswalk and master ledger. Current inclusion in one consolidated UDMA roster remains unconfirmed and is recorded as B1-GAP-013.

### Panchayat denominator correction

The P&RD static directory exposes 20 named rows and dynamic lower-tier selectors. A PIB/eGramSwaraj state table generated 13 July 2026 reports:
- 23 Zila Panchayat equivalents (22 onboarded)
- 345 Block Panchayat equivalents
- 3,339 Gram Panchayat equivalents

Three district-level equivalents are not reconciled to the 20 visible P&RD names; the PS/GP identities remain unenumerated. B1-GAP-003 and the coverage matrix now record the published denominators rather than treating 20 visible names as the full rural local-government population.

## 4. B1.3 — primary expansion and secondary IGOD triage

- Primary official-index candidate register: **232 rows ×20 columns**.
- Secondary IGOD triage: **105 rows ×24 columns**.
- The official IGOD Academies / Institutions page declares 33 results but exposes 25 named rows in static text.
- The official IGOD Others page declares 42 results but exposes 24 named rows in static text.
- Session 23 re-opened both official pages; the same 8 +18 = **26 unexposed rows** remain. No names were invented or inferred.
- The 105-row secondary triage comprises 31 exact current-catalogue matches, 25 duplicates of B1.3 candidates, five duplicates of earlier WBSCHE evidence and 44 unmatched observations.

## 5. B1.4 — route verification and repairs

- Shared recruitment-route map: **15 rows ×12 columns**.
- PSU/SPSE route matrix: **40 rows ×14 columns**.
- PEIR minority-share JV supplement: four observations, kept outside the majority-owned State PSU count.
- Route map retains verified, partially verified, old-site exception, unverified alternate, service-portal and no-recruitment-route distinctions.

### WBMSC link repairs

- The vendor-hosted application root returned 404; the map now uses the observed WBMSC-branded Webel-hosted /login.aspx landing page.
- The prior ApplicationDoc/02of2026.pdf reference returned 404; it was replaced with the readable official-hosted Advertisement 09 of 2025 PDF. Its 31 October 2025 deadline has expired; it is historical route evidence, not a current vacancy.
- The login-page content is cached/dated, so present-time portal availability is not guaranteed.

### Direct route recheck

Readable official pages were obtained for UDMA Recruitment Notices, WBPSC notifications, WBPRB recruitments, WBSSC recruitment, WBCSC Online, WBBPE notices, WBHRB, WBIC notices and the Clinical Establishment service login. The Clinical Establishment page is explicitly a service portal, not a recruitment application.

P&RD's directory still exposes dynamic selectors without a readable static results table; WBPRMS still has no readable lines. The Health & Family Welfare portal and WBERC careers URL returned reader cache misses; WBHRC was inaccessible through this reader. These are retrieval limitations, not proof that the URLs are dead. No current vacancy or exhaustive recruiter claim is made.

## 6. B1.5 — first-pass identity / alias / shared-host reconciliation

- Candidate crosswalk: **232 rows ×16 columns**, with one-to-one ID coverage of all 232 B1.3 candidates.
- Match dispositions: **31 exact normalized-name matches; 15 curated manual alias matches; 186 no exact/curated alias match**.
- Secondary IGOD triage: **44 unmatched** after 31 exact matches and 30 duplicate observations.
- Alias/shared-host/non-merge register: **24 rows** covering alternate domains, shared vendor/application hosts, duplicates and explicit non-merges.

The 186 +44 unmatched observations remain unresolved identity work. They are not promoted as new canonical authorities, and no canonical data is edited. B1.5 is complete as a first-pass crosswalk deliverable; the remaining adjudication is a separate identity-reconciliation task.

## 7. B1.6 — final ledger and known gaps

- Master source-observation ledger: **495 rows ×20 columns**, with unique record IDs.
- Known-gap register: **13 rows ×6 columns**, with stable unique gap IDs.
- The 495 observations are not 495 unique organisations, websites or active recruiters.
- The 13 gaps preserve source-index, route, identity, denominator and scope limitations, including the newly explicit UDMA roster-version discrepancy.

## 8. Project-control integrity

- Normalized the B1 and pre-existing PC-001 rows in WORK_REGISTER.csv; every data row now matches the 11-column header.
- Updated B1 status to COMPLETE_WITH_QUALIFICATIONS.
- Kept PC-B-001 and PC-B-005 OPEN and unwaived.
- Updated current state, roadmap, blockers, acceptance gates, decision log, evidence index, session log and archive index.
- Added owner-authorised decision D-PC-026.
- B2 remains OPEN / NOT STARTED.

## 9. Validation and change boundary

### Evidence checks

- RFC4180 shape checks: PASS for all B1 registers after correction.
- Stable ID checks: PASS; no duplicate IDs in the checked B1 registers.
- Candidate-to-crosswalk identity set: PASS, 232/232.
- Master ledger: PASS, 495 unique record IDs.
- Known gaps: PASS, 13 unique IDs.
- Work register: PASS, all data rows conform to 11-column header.
- Source evidence pointers: PASS, each source_batch_id maps to its exact batch evidence file.

### Non-changes

- No canonical authority JSON additions/edits.
- No application source, parser/reader, database, schema, migration or security changes.
- No Cloudflare configuration, build or deployment.
- No production writes.
- No application tests are claimed because this was an evidence/documentation-only closeout.

## 10. GitHub integration and stop point

PR #9 was merged into the canonical development branch jobs/m5-primary-recovery at merge commit 01a1cc8ea54b5064a4029565c259e919faea8e07. The reviewed PR head was 874c0e6d0d4d897c3da769c9d2e791cc2dfa858b; the merge operation used that exact expected head SHA. The merged diff contains documentation/evidence and project-control files only, with no canonical application/data changes. GitHub rejected a formal APPROVE review from the PR author account because self-approval is disallowed; no review threads existed. The merge proceeded under the owner's explicit integration instruction.

**Stop point reached: B1 sealed with qualifications.** Do not start B2 in this session. M5 acceptance and M6 remain separate gates.
