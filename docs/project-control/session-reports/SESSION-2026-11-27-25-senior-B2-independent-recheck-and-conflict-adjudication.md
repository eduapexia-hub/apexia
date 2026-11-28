# Apexia Jobs — Senior Session 25: B2 continuation, independent recheck, and conflict adjudication

- **Session ID:** 2026-11-27-25
- **Date/timezone:** 27 November 2026, Asia/Kolkata
- **Role:** Senior project controller / identity and route auditor
- **Owner instruction:** Continue B2 intensively, senior-only, no juniors; stop before B3
- **Repository:** eduapexia-hub/apexia
- **Development base:** jobs/m5-primary-recovery
- **Continuation branch:** senior/m5-b2-identity-reconciliation-2026-11-27
- **Existing draft PR:** #10 (open, draft, unmerged)

## 1. Disposition

**B2 remains IN_PROGRESS.** Session 25 produced an independent validation layer, source-backed adjudications, and corrections to the prior checkpoint. It does not claim B2 completion or M5 acceptance.

The previous B2 branch and PR #10 were recovered after an initial branch-name mismatch. A temporary parallel branch `senior/b2-identity-reconciliation-2026-11-27` was created during recovery; all useful supplementary artifacts were copied to the original B2 branch and indexed here. No separate PR was opened. The original branch/PR remains the continuity point.

## 2. Independent population validation

### Canonical and historical identity

- Current catalogue: **268 rows / 268 unique slugs**.
- Non-empty canonical hosts: **218**, all unique; hostless: **50**.
- Normalized display names: **267 unique**; one duplicate-name group contains two WBBPE legacy-domain rows. No host duplicates were found in this snapshot.
- Re-parsed recovered historical corpus: **214 rows / 214 unique slugs**. **214/214** match current canonical rows by host, normalized name, entry/source URL (empty and null normalized as equivalent), and status. Historical public-label is separate: 207 exact, 7 different.
- Canonical origin counts: 214 corpus, 40 named-no-URL, 14 research-added. All 54 non-corpus records match the B0 row audit by slug/name/origin/host/source URL. Four non-corpus records have hosts; 50 remain hostless (37 named-no-URL and 13 research-added).
- Historical parser distribution remains historical metadata: custom 101, NIC 91, S3WaaS 22; it is not operational reader evidence.

Supplemental row-level rechecks: `B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv`, `B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv`, `B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv`, and `B2_DUPLICATE_NAME_GROUPS.csv`.

### P4 and M5 assignment populations

- P4 readiness snapshot: **145 unique hosts** — 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER.
- Existing Session 24 P4 reconciliation verified 145/145 exact single matches to current canonical and historic host records. Session 25 independently re-parsed the 145 and verified 145/145 canonical-host matches.
- **62/62** assignment rows match canonical slug, host and name. All 62 are exactly the P4 parseable subset. The other 83 are nonparseable readiness states, not unassigned parseable readers.
- Family taxonomy remains separate. Historic parser vs M5 reader: 43 literal matches / 19 label differences. P4 platform vs M5 reader: 25 literal matches / 37 differences. P4 family label in assignments matches P4 readiness 62/62. The 19 literal differences are not automatically defects and are not the separate 13-family dispute denominator.

Supplemental rechecks: `B2_INDEPENDENT_145_P4_HOST_RECHECK.csv`, `B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv`, `B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv`.

## 3. Route-difference count correction

The 70-row discrepancy register consists of 19 parser-family rows, 44 listing-route rows and 7 public-label rows.

Independent URL normalization was applied to all **44** listing-route rows (lowercase host, strip `www`, ignore scheme, trim trailing path slash, preserve query):

- **36 normalized-different**
- **1 normalized-equivalent**
- **7 no-current-route** (comparison unavailable)

The independent result matches the existing register's true/false/blank `route_norm_diff` values **44/44**. Session 24's “43 normalized” summary is incorrect and is superseded by Session 25. No route difference is assumed to be a defect: route candidates require source evidence and role review.

Artifact: `B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv`; conflict ID **B2-CONFLICT-020**.

## 4. B1 candidate identity association analysis

- B1 primary crosswalk: 232 candidate observations; 31 exact normalized-name and 15 curated-alias matches (46 unique candidate IDs), 186 unmatched.
- The 46 unique matched candidate observations create **51 candidate-to-canonical-row associations**. **Five candidates map to two canonical rows each** (two exact-name, three curated-alias), while 41 map one-to-one.
- Five multi-match cases: B1-CAND-175 WBSWC; B1-CAND-177 Forest Development Corporation; B1-CAND-180 Medical Services Corporation main + recruitment; B1-CAND-196 Tourism Development Corporation; B1-CAND-227 WBSSC current + old host.
- These are entity/host-role relationships, not five additional organisations. Host-level rows and source history remain preserved; no canonical merges applied.
- Secondary IGOD triage: 105 observations; 44 unmatched remain carry-forward. Do not sum the 186 primary unmatched and 44 secondary unmatched as unique authorities.

Artifacts: `B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv`, `B2_UNRESOLVED_186_PRIMARY_CANDIDATES.csv`, `B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv`, and `B2_CONFLICT_REGISTER_INDEPENDENT.csv`.

## 5. Five multi-match cases — source rechecks

- **WBSWC (B1-CAND-175):** official `warehousingwb.com` identifies West Bengal State Warehousing Corporation and links `wbswc.in` as “Hire Godown Space.” `wbswc.in` itself was unreadable in this browser. Relationship/service-host role is confirmed by first-party link; no redirect equivalence is claimed.
- **WBFDCL (B1-CAND-177):** `wbfdc.com` and `wbfdc.net` are both current readable sites identifying West Bengal Forest Development Corporation Ltd. The .com site exposes notices/tenders and corporate contact; .net is booking/resort-facing and shares corporation headquarters/contact. Same entity, distinct host functions.
- **WBMSCL (B1-CAND-180):** `wbmsc.gov.in` is the first-party recruitment-notice site; `wbmsclrecruitment.in` is separately branded WBMSCL and publishes matching recruitment/call-letter/application content. Direct cross-link from the main readable page to the portal was not found; portal authorization remains qualified.
- **WBTDCL (B1-CAND-196):** both host pages were unreadable/inaccessible. Exact-name association remains open pending official host capture.
- **WBSSC (B1-CAND-227):** the current first-party recruitment page explicitly sends 2nd SLST(AT) 2025 candidates to the old host for notices/information. Keep the old host exam-cycle scoped.

## 6. High-priority conflict 001 — MAKAUT vs Murshidabad

**Identity/host mismatch confirmed with high confidence; canonical changes not applied.**

First-party evidence:
- WBSCHE's official state-university directory lists MAKAUT with `makautwb.ac.in` and Murshidabad University separately with `murshidabaduniversity.ac.in`.
- Current `msduniv.ac.in/General-notice.aspx` identifies Murshidabad Maharaja Krishnath University, Berhampore and lists recruitment-related Guest Teacher notices (including 19 November 2026).
- Registrar notice dated 17 November 2026 hosted on `msduniv.ac.in` identifies the university and its website and lists selected Guest Teachers.
- MAKAUT's current Career page lists vacancy/recruitment notices, including TPO with a 4 December 2026 deadline.

Evidence URLs:
- https://wbsche.wb.gov.in/universities
- https://msduniv.ac.in/General-notice.aspx
- https://msduniv.ac.in/Notice/677ea436b4414692a9cccd09dc72be7f.pdf
- https://msduniv.ac.in/Pdf/Regulations/MU%20Exam%20Regulations_2024.pdf
- https://makautwb.ac.in/page.php?id=211

Adjudication:
- `msduniv.ac.in` is a current official Murshidabad University host, not MAKAUT.
- MAKAUT's directory-linked official host is `makautwb.ac.in`.
- `murshidabaduniversity.ac.in` and `msduniv.ac.in` are both official host observations; preserve both until canonical/redirect relationship is directly captured.
- M5-FA-023's `Results-notice.aspx` is not a recruitment listing. `General-notice.aspx` is the verified recruitment-notice route candidate.
- Proposed reversible correction: merge/reassign the host-based `msduniv-ac-in` row to the existing Murshidabad University identity, retain the old slug/host as alias/history, and populate the separate MAKAUT `makaut` row with `makautwb.ac.in`. Snapshot before any change.

No canonical authority, assignment, source family or application change was applied. The previous Session 24 direct-capture limitation is superseded by this current-page/PDF evidence.

## 7. Public-label adjudication (7)

- WBPSC: official migration confirms `wbpsc.gov.in` is retired; `psc.wb.gov.in` is current.
- WBBPE: official notice confirms `wbbpe.org` and `wbbprimaryeducation.org` discontinued from 26 May 2025, replaced by `wbbpe.wb.gov.in`.
- `wbbeprimary.org`: similar spelling, but not named in the notice; remains unverified.
- WBSSC old host: exam-specific 2nd SLST(AT) 2025 legacy route; not blanket-retired.
- WBMSC.com: current official Madrasah Service Commission host confirmed; merger/successor semantics remain open. Keep separate from Municipal Service Commission and Medical Services Corporation.
- HMC `hmcgov.in`: likely legacy. Current official district page and 2025 HMC recruitment PDF point to `myhmc.in`; formal migration notice/redirect not found, so confidence MEDIUM.

Row-level public-label adjudication remains in `B2_PUBLIC_LABEL_ADJUDICATION.csv`.

## 8. Alias/shared-host review

All 24 B1.5 groups have row-level B2 synthesis in `B2_24_ALIAS_HOST_REVIEW.csv`: 18 HIGH, 5 MEDIUM, 1 LOW. The review preserves non-merges for shared government hosts, ApplyThruNet, WBMSC acronym collision, different legal bodies and duplicate evidence. Some medium/low host redirects and ownership remain unverified; this is a synthesis of B1 evidence plus targeted rechecks, not 24 fresh captures.

## 9. Validation and limits

- CSV parser checks: expected row counts and consistent column widths for the supplemental registers.
- 268 unique canonical slugs; no canonical host duplicates; 267 normalized names.
- 214/214 historical key-field exact matches; 62/62 assignment slug/host/name concordance; 145/145 P4-to-canonical host match; 54/54 non-corpus set match.
- 46 unique matched B1 candidate IDs / 51 associations / five multi-matches; 186 unmatched primary candidate rows.
- 44 route recheck matches register status 44/44; 36 different, 1 equivalent, 7 missing.
- 24 alias rows; confidence count 18/5/1; 5 multi-match candidate rows.
- No application build, unit/integration tests, live reader, pagination, DB, deployment or production test run. This session was data/evidence/control-only.

## 10. Change boundary and stop rule

- No canonical `authorities.json`, M5 assignment/family, reader code, application, database/schema/migration, Cloudflare or production changes.
- No junior agents or junior tasks.
- B2 remains OPEN/IN_PROGRESS. The exact 13 family + 2 listing dispute IDs/definitions remain unrecovered; route/family discrepancies, 186/44 unmatched B1 candidates, hostless/URL-less rows, and some host/redirect verification remain open.
- M5 remains NOT ACCEPTED. M6 remains CLOSED. **B3 is not started.**

## 11. Next senior work

1. Recover exact source IDs/definitions for the 13 family and 2 listing disputes; do not map them to the 19/44 denominators.
2. Review unresolved hostless/URL-less identity and route cases (including 50 hostless, 42 source_url-less and 38 candidate URL leads).
3. Resolve the five multi-match host-role relationships with official redirect/cross-link captures; preserve distinct routes where needed.
4. Complete row-level family and route adjudication using dated first-party evidence and reproducible captures.
5. Re-run all validations on the final B2 branch head and produce final B2 gate recommendation. No B3.


**Session 25 alias-review correction:** row-shape validation found the first generated review omitted B1 confidence values and had inconsistent widths. The CSV was rebuilt from the source B1.5 register with all 24 rows/16 columns, original B1 confidence preserved (**18 HIGH / 5 MEDIUM / 1 LOW**), and complete B2 research fields. Corrected B2 confidence distribution: **19 HIGH / 4 MEDIUM / 1 LOW**; the earlier B2 18/5/1 count is superseded.
## Session 25 follow-up validation correction

The 24-row alias review was repaired after shape validation. The first generated copy omitted source B1 confidence and had inconsistent row widths; the corrected file is 24/24 rows ×16 columns, with B1 confidence preserved at 18 HIGH / 5 MEDIUM / 1 LOW and B2 confidence at **19 HIGH / 4 MEDIUM / 1 LOW**. The previous B2 18/5/1 count is superseded.

Additional source rechecks are reflected in the multi-match file: WBSWC official main-site link establishes the service-host relationship; WBFDCL .com/.net identify the same corporation with distinct roles; WBMSCL recruitment portal linkage remains qualified; WBTDCL remains inaccessible; WBSSC old host is exam-cycle scoped. The supplementary CSVs were all revalidated for row counts and consistent column widths.