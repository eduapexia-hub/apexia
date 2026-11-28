# B2 Identity Reconciliation — Baseline Population & Structural Audit

**Status:** IN PROGRESS / NOT ACCEPTED — Session 45 independently revalidated Session 44's WBSIDCL route and pagination evidence and repaired the full offline regression workflow. 236 M5 tests + 5 targeted WBSIDCL evidence tests PASS; 20 B2 CSVs / 1,756 rows and final integrity PASS. This does not resolve the original 13-family + 2-listing disputes or close B2.
**Date:** 2026-11-28 (Asia/Kolkata)
**Active branch:** `senior/m5-b2-identity-reconciliation-2026-11-27` (PR #10; sole active B2 branch). **Historical predecessor:** `senior/b2-identity-reconciliation-2026-11-27` (retained for provenance only; do not push new work there). See `docs/project-control/BRANCH_AUTHORITY.md`.
**Development base:** `271595d05963fc1414fd3edf3afd3d057475b30e`
**Senior-only:** no junior task, execution, or review dependency.
**Scope stop:** B2 only; B3 not started; M6 remains closed.

## Latest checkpoint — Senior Session 48 (2026-11-28)

- Reconciled Sessions 31–37 source-review rows against the 54-row non-corpus canonical crosswalk: 53 exact canonical keys + one Session 35 Kalyani mapping; 54/54 covered; zero remaining unreviewed rows; no canonical/assignment changes.
- Added `B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv`; updated aggregate dispositions and residual register. R-003 remains NOT_ADJUDICATED for the 268-authority population; R-005 is SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS for the 54-row subset.
- R-010/R-011 remain OPEN; M5-FA-055 current page evidence supports custom PHP/HTML but recorded M5 family assignment remains NIC; no promotion. R-022 PARTIALLY_VERIFIED. The 54/54 coverage does not mean all 54 have standalone hosts/current recruitment feeds or that all 268 legal identities are resolved.
- Validation [run 46123252863](https://github.com/eduapexia-hub/apexia/actions/runs/46123252863) PASS: 258 M5 tests + 6 Session48 + 3 Session47 + 4 Session46 + 5 Session45 targeted tests; B2/final integrity PASS.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; G-02 FAIL; CF-M5-07 OPEN; M5 not accepted; B3 not started; M6 closed.

## Latest checkpoint — Senior Session 47 (2026-11-28)

- M5-FA-003 cached page 1 is ITEMS / 4 rows with a Page 1 of 42 label and explicit page-2 link; cached page 2 is explicit EMPTY (“No notice matched this category”) with no pagination controls. This does not prove archive completeness.
- Fresh robots-first run [46121631461](https://github.com/eduapexia-hub/apexia/actions/runs/46121631461) returned HTTP 204 / 0-byte robots response; both routes skipped fail-closed. No page GET or bypass.
- Added Session47 row-level CSV and three live-capture result tests. Validation run [46121742658](https://github.com/eduapexia-hub/apexia/actions/runs/46121742658) PASS: 252 M5 tests + 3 Session47 + 4 Session46 + 5 Session45 targeted tests; B2/final integrity and existing bounded checks PASS.
- Bankura pagination remains OPEN; no canonical/assignment change. B2 IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; R-003 open; G-02 FAIL; CF-M5-07 OPEN; M5 not accepted; B3 not started; M6 closed.

## Latest checkpoint — Senior Session 46 (2026-11-28)

- M5-FA-001 Alipurduar's three robots-first capture runs [46120750543](https://github.com/eduapexia-hub/apexia/actions/runs/46120750543) and [46120782701](https://github.com/eduapexia-hub/apexia/actions/runs/46120782701) each received HTTP 204 / 0-byte `robots.txt`; route GET was skipped as `ROBOTS_UNAVAILABLE`. This is not an empty-page, retired-route or no-vacancy finding.
- Added one-row Session 46 route adjudication CSV and four fail-closed policy tests. Validation run [46121138276](https://github.com/eduapexia-hub/apexia/actions/runs/46121138276) PASS: 243 M5 tests + 4 Session 46 tests + 5 Session 45 tests; existing B2/final integrity and bounded checks PASS.
- No canonical, assignment, family, reader, application, DB/schema, security or deployment change. B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; R-003 open; G-02 FAIL; CF-M5-07 OPEN; M5 not accepted; B3 not started; M6 closed.
- Next senior subtask: M5-FA-003 Bankura page-1 42-page declaration vs cached page-2 empty/unrecognised snapshot.

## Latest checkpoint — Senior Session 45 (2026-11-28)

- Validation run [46120245668](https://github.com/eduapexia-hub/apexia/actions/runs/46120245668) PASS on tested SHA `ed1fe4880f3a046e883badb1edac5b3741301a1e`: 236 M5 offline tests + 5 targeted WBSIDCL evidence tests PASS; 20 CSVs / 1,756 rows; final integrity, route capture, project-control, reader/profile and identity-continuity checks PASS.
- Session 44 M5-FA-057 route evidence independently rechecked: 3 notice-board pages, 10/10/8 = 28 items, page 3 terminal; 13 routes, 12 HTTP 200 and one negative 404; four PDF hashes/source-run IDs/source URLs/extraction modes verified.
- CI repaired to install pinned pypdf 5.3.0, Poppler and Tesseract; test path filters cover Session 44/45; validation receipt push uses rebase to avoid non-fast-forward race.
- Session 43 and 44 reports indexed; Session 45 report archived. No canonical, assignment, family, production reader, app, DB/schema/migration, security or deployment changes.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN / NOT ADJUDICATED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.

## Latest checkpoint — Senior Session 44 (2026-11-28)

- M5-FA-057 general root, mixed notice-board and dedicated recruitment route remain distinct.
- The mixed notice board contains two historical recruitment notices on page 3; dedicated recruitment page contains one 2026 retired-officers engagement notice now closed. The 2025 Consultant Task Force and Technical Advisor processes are historical/closed. A textile-park RFP corrigendum is procurement, not recruitment.
- No external origin, application submission, canonical identity change or assignment change. Session 44 route row is evidence-only; full historical archive completeness is not claimed.

## 1. Purpose and boundary
B2 reconciles distinct relationships among authority identities, official hosts, historical source hosts, source routes, recruitment roles, aliases, shared hosts, vendor/application portals, lifecycle states and reader evidence. Slug/name equality is only a structural join—not proof of legal identity or route ownership. Historical parser metadata, P4 family labels and observed reader dispositions are separate concepts.

No canonical catalogue, P4 assignment, source family, application, reader/parser, database, schema/migration, security, Cloudflare or production changes are made in this evidence branch.

## 2. Source populations — keep denominators separate
- Canonical catalogue: **268** authority rows (214 origin=corpus, 40 named-no-URL, 14 research-added).
- Recovered historical parser register: **214** rows.
- P4 readiness snapshot: **145 hosts checked** (62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER). The reconstructed M5 assignment register contains only the **62 LIST-PARSEABLE** hosts. These denominators are distinct and status-qualified.
- B1 primary identity candidate crosswalk: **232** observations.
- B1 secondary IGOD triage: **105** observations.
- B1 master ledger: **495** observations (not 495 sites or authorities).
- Separate B0 non-corpus audit: **54** records; not 54 verified sites.

## 3. Baseline comparison result
| Comparison | Result | Interpretation |
|---|---:|---|
| Historical 214 rows join to current 214 corpus by slug | 214/214 | Structural match |
| Host, name, entry/source URL, lifecycle status equality | 214/214 each | Exact values, not identity adjudication |
| 62 P4/M5 assignment rows join by slug | 62/62 | Structural join |
| P4 assignment host vs canonical host | 62/62 exact | Host equality alone does not prove authority/route relationship |
| P4 assignment host vs historical host | 62/62 exact | Host equality |
| Historical parser vs M5 family literal difference | **19/62** | Taxonomy differences; separate from the earlier 13 family + 2 listing adjudication denominator |
| Historical entry URL vs P4 listing URL literal difference | **44/62** | Route deltas; not automatically defects |
| Same route delta after simple protocol/www/trailing-slash normalization | **43/62** | Normalized comparison still differs |
| Historical/current public-label differences | **7** | Lifecycle/public-label adjudication required |

The row-level values and comparisons are preserved in:
- `B2_CANONICAL_268_STRUCTURAL_AUDIT.csv` (268 rows);
- `B2_P4_62_ASSIGNMENT_CROSSWALK.csv` (62 rows);
- `B2_DISCREPANCY_REGISTER.csv` (19 parser differences + 44 route deltas + 7 public-label differences = 70 rows).

## 4. Seven public-label differences — high-priority source follow-up
1. `wbpsc.gov.in` — PSC migration notice says the current site is `psc.wb.gov.in`, and legacy URL no longer exists.
2. `wbbeprimary.org`, `wbbpe.org`, `wbbprimaryeducation.org` — WBBPE's 23 May 2025 notice says `wbbpe.org` and `wbbprimaryeducation.org` would be discontinued from 26 May 2025 and replaced by `wbbpe.wb.gov.in`; retain historical links as historical, not official-current.
3. `old.westbengalssc.com` — current commission site refers to this old site for a specific exam-cycle information lane; blanket retired/current label requires route- and cycle-specific treatment.
4. `wbmsc.com` — first-party site is the West Bengal Madrasah Service Commission; this is a distinct commission and must not be merged with Municipal Service Commission or Medical Services Corporation because the acronym collides.
5. `hmcgov.in` — older Howrah Municipal Corporation domain; current district/UDMA links point to `myhmc.in`. Historical/canonical role requires further redirect and notice-route checks.

Evidence leads (first-party/public official sources):
- PSC migration announcement: https://psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement
- WBBPE discontinuation notice: https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf
- WBBPE current host: https://wbbpe.wb.gov.in/
- WBSSC current recruitment route: https://www.westbengalssc.com/otr/recruitment/
- WBMSC first-party site: https://www.wbmsc.com/
- Howrah District current HMC link: https://howrah.gov.in/public-utility/howrah-municipal-corporation/

## 5. Taxonomy and route deltas
- The **19** literal legacy parser/M5 family differences have row IDs in the discrepancy register. They must not be automatically fixed. Some represent broad historical parser enums versus finer reader/platform families (e.g. WordPress), some may represent real platform conflicts, and some are unverified.
- The **13 family + 2 listing** legacy adjudication denominator is preserved as a separate unresolved control. Its original row list/definition was not found in the current inspected project-control tree. Do not equate it with 19 parser differences or assume it is a subset until source records are recovered.
- **44** literal historical-entry/P4 listing-route deltas (43 after simple normalization) include root-home versus recruitment-route differences, rejected/truncated routes and captured route qualifications. Route changes are not automatically errors. The evidence register preserves old/current values and source dispositions.
- Public-label mismatch count is seven, not zero. Do not compare historical labels against assignment CSV (it has no public-label field).

## 6. Identity and alias work
- Current 268 records: 50 missing host; 42 missing source URL. These are classification targets—not automatically defects.
- Current snapshot has no repeated normalized hostnames; it has one duplicate normalized-name group (two WBBPE legacy-domain records). Alias register already has 24 evidence groups including shared vendor/application hosts, parent host, same-entity candidates and explicit non-merges.
- B1 crosswalk 232: 31 exact, 15 curated alias, 186 unresolved; no exact/curated alias match does not prove a new legal entity.
- Keep 54 non-corpus audit separate. Named-no-URL and research-added records are not automatically websites/recruiters.
- High-priority conflict M5-FA-023 remains: `msduniv.ac.in` is associated in P4 assignment with MAKAUT, but first-party domain evidence identifies Murshidabad University. MAKAUT's first-party host is `makautwb.ac.in`. Preserve original values pending a documented, reversible adjudication.

## 7. Adjudication method
For each material record/conflict: stable record IDs; old/current source values; primary-source URL and observed date; authority/host ownership evidence; route ownership and recruitment-role distinction; competing hypotheses; confidence; disposition; downstream impact; and reversal path. Distinguish VERIFIED, PARTIALLY VERIFIED, UNVERIFIED, CONTRADICTED, BLOCKED and NOT APPLICABLE. No missing-data inference or forced merges.

## 8. Next senior actions
1. Continue source-backed adjudication of the seven label differences and high-priority MAKAUT/Murshidabad identity conflict.
2. Locate/recover original definitions and row IDs for the 13 family + 2 listing adjudications.
3. Reconcile remaining 50 hostless/42 URL-less canonical rows, starting with university/development-authority candidates, against B1 sources and first-party directories.
4. Reconcile shared-host/vendor/application/alias groups; distinguish employer, authority, recruitment publisher, exam conductor and application vendor.
5. Keep all 145 P4 readiness outcomes in the population; only 62 LIST-PARSEABLE hosts have the current reconstructed M5 assignments.
6. Keep reader profile/pagination proof separate from identity and family labels.
7. Independently validate registers and update continuity records before any B2 completion claim.

**B2 remains OPEN.** No B3 work has started.


### Session 24 data-count correction note
The P4 readiness snapshot is a **145-host** check: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. The 62-row M5 assignment CSV is only the parseable subset. This clarification supersedes the earlier interim wording that said the 145-host population had not been found.


## Public-label adjudication register added — Session 24
A seven-row source-linked decision register now exists at `B2_PUBLIC_LABEL_ADJUDICATION.csv`. It separates the label delta from current lifecycle state and records findings, recommendations, confidence, primary-source URLs and reversal conditions.
- **VERIFIED:** WBPSC migration; WBBPE discontinuation of `wbbpe.org` and `wbbprimaryeducation.org`; current WBMSC official host.
- **PARTIALLY VERIFIED:** old WBSSC host is referenced for an exam-specific notice lane; Howrah's old `hmcgov.in` vs current `myhmc.in` route relationship.
- **UNVERIFIED:** `wbbeprimary.org` is not named in the WBBPE discontinuation notice, so it cannot be grouped automatically with the other WBBPE legacy domains.
These are evidence recommendations only. No public_label/status/URL canonical fields were changed. The WBMSC merger/successor meaning remains unresolved even though the first-party site is confirmed as the active Madrasah Service Commission.


## Hostless canonical rows — first-pass B1 crosswalk (Session 24)
Added `B2_HOSTLESS_50_RECONCILIATION.csv` containing all 50 canonical records without a host. **20** link to B1.3 candidates through exact normalized-name crosswalks; **30** have no B1 crosswalk match in this register. The 20 are still identity/host-unverified: candidate official-directory and shared recruitment-route evidence does not establish each authority's individual website or current vacancy. In particular, 19 of the exact matches are development-authority identities and one is Chandannagore Municipal Corporation; the UDMA/WBMSC shared-route evidence is preserved without inventing hosts. This is a first-pass join, not canonical repair or legal-identity adjudication.


## Hostless university mapping — official directory reconciliation
Added `B2_HOSTLESS_28_UNIVERSITY_HOST_MAP.csv` with 28 hostless canonical university identities mapped to website links listed by the West Bengal State Council of Higher Education (WBSCHE) directory. These are **official-directory host candidates**, not 28 first-party pages fully re-captured or 28 recruitment routes verified. Direct site rechecks are qualified; a few surfaced/verified routes are noted in the register. The hostless 50-row crosswalk now integrates this university mapping and the separate 20 B1 candidate crosswalk links: 28 university directory host candidates + 20 B1 name-crosswalk candidates, with 2 remaining hostless identities (High Court/district judiciary route and WBPHIDCL) not matched in either source register. No canonical host/source URL is populated.

WBSCHE source directory: https://wbsche.wb.gov.in/universities
This map also provides current directory evidence for MAKAUT (`makautwb.ac.in`) and Murshidabad University (`murshidabaduniversity.ac.in`), supporting the existing M5-FA-023 host/identity conflict. It strengthens the recommended separation but does not by itself establish the historical `msduniv.ac.in` host's full lifecycle or recruitment route.


### Hostless register integration correction — Session 24
The 50-row hostless register now integrates the 28-row university directory map and the 20 separate B1 candidate crosswalk matches. Validation confirms **50 unique canonical slugs; 28 WBSCHE directory host candidates; 20 B1 candidate name links; 2 records with neither mapping**. These groups are disjoint. The 28 directory hosts are candidate host mappings, not 28 direct-site/recruitment-route validations. The 20 B1 candidates have no individual official host established. The two remaining unmapped identities are the High Court/district judiciary route and WBPHIDCL recruitment route.


## University recruitment-route research — Session 24
Added `B2_UNIVERSITY_RECRUITMENT_ROUTE_REGISTER.csv` for the 28 hostless universities (not the full state-university universe). **13** first-party recruitment/career/official-notice routes are verified, **1** Burdwan employment route is partial, and **13** recruitment-route items remain open, plus one separate Hindi University domain/content integrity concern. Recruitment route URLs are integrated into the university host map and the 50-row hostless crosswalk. This is a route-discovery pass, not exhaustive capture/pagination or recruitment-role classification. Verified route pages can include mixed notices; the job reader/classifier must distinguish actual recruitment from non-job notices.


## Shared municipal recruitment route and acronym collision
Added `B2_SHARED_MUNICIPAL_ROUTE_22.csv` and `CONFLICT-002-WBMSC-ACRONYM-COLLISION.md`. Primary-source UDMA Order 127(Law), 03-03-2025 and WBMSC Act §7 support a shared Municipal Service Commission route for prescribed direct-recruitment categories, subject to §7(3) exceptions. The route map covers all 21 UDMA-listed Development Authorities plus Chandannagore Municipal Corporation (22 rows). Of the 21 DAs, 19 are hostless and two have canonical hosts. The 2026 Advertisement No. 02 names 13/21; eight are not named in that specific advertisement (six hostless and two hosted). Requisition channels are differentiated: DAs/Municipal Corporations through UDMA; municipalities/NAAs through DLB.
**Critical acronym/domain guard:** three distinct bodies—Municipal Service Commission (`mscwb.org` / advertised `www.mscwb.org`), Medical Services Corporation (`wbmsc.gov.in`), and Madrasah Service Commission (`wbmsc.com`). Municipal Service Commission's application portal is `mscwbonline.applythrunet.co.in`. Do not merge them or assign the Municipal route to `wbmsc.com` or `wbmsc.gov.in`. Direct capture of Municipal domains/alias remains pending; the official ad and branded application portal were retrieved.


### Shared route register validation
Independent parse confirms 22 unique rows: all 21 Development Authorities + Chandannagore Municipal Corporation. Advertisement No. 02/2026 specifically names **13/21** DAs; the eight not named are Asansol Durgapur, Birsingha, Digha Sankarpur, Haldia, Kolkata Metropolitan Development Authority, Midnapore Kharagpur, Newtown Kolkata and Siliguri Jalpaiguri. Two of the eight already have canonical hosts (Haldia and KMDA); six are hostless. The legal shared route remains supported for prescribed recruitment scope, but specific current vacancies are not claimed for those eight. The register retains Tarakeswar/Tarkeshwar, Changrabandha/Changra Bandha and Gazaldoba/Gazoldoba variants.


### Shared route population correction
The shared Municipal Service Commission register is now `B2_SHARED_MUNICIPAL_ROUTE_22.csv` and covers **all 21 Development Authorities in the official UDMA directory plus Chandannagore Municipal Corporation (22 rows)**. Of 21 DAs, 13 appear in Advertisement #02/2026 and 8 do not; two of those eight (Haldia and KMDA) have canonical hosts, while six remain hostless. This supersedes earlier interim descriptions of a 19-DA-only register and 6 not-in-ad count. The 19 hostless DAs are a subset of the full 21. The original 20-row file is removed.


## Non-corpus 54-row audit crosswalk
Added `B2_NONCORPUS_54_RECONCILIATION.csv`, linking all 54 canonical non-corpus rows (40 named-no-URL + 14 research-added) to the recovered B0 audit. Structural validation confirms 54/54 slug, name, origin, host and source URL comparisons match the B0 audit. The audit has candidate URL leads for **38/54**; these remain discovery leads, not verified official hosts. Row-level historical provenance, public evidence sources, note gaps and next verification steps are preserved. The first generator had a field-name mismatch that left candidate URLs blank; this was detected in validation and corrected before the current version was accepted.


## Full P4 145-host reconciliation — major baseline finding
Added `B2_P4_145_HOST_RECONCILIATION.csv` and independently parsed the complete P4 readiness population. **145/145 unique P4 hosts match exactly one canonical host and one historical host; no duplicate P4 hostname and no unmatched host in this population.** The 62 LIST-PARSEABLE hosts are the 62 assignment rows. The other 83 are non-parseable states (46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER) but still structurally link by host to canonical and historical records. This materially closes the P4↔canonical/historical host crosswalk gap at structural level. It does **not** independently prove legal authority identity, host ownership, recruitment route correctness, parser correctness, or that a failed page is broken.


## Family taxonomy reconciliation
Added `B2_FAMILY_TAXONOMY_RECONCILIATION.md`. It separates P4 platform family, historical parser enum and M5 reader implementation family. On the 145-host population: 17 P4/historic labels exact, 82 nonblank taxonomy differences, 46 P4 family labels missing. On the 62 assignment rows: `family_p4` matches P4 readiness 62/62; M5 reader vs historic parser 43 exact/19 literal differences; M5 reader vs P4 platform 25 exact/37 literal differences. These comparisons are cross-dimension evidence, not defect counts; no family labels are bulk-mapped or canonical fields changed.


## Canonical population accounting — structural closure
Added `B2_CANONICAL_POPULATION_RECONCILIATION.md`. Current canonical population is 268/268 structurally accounted: 214 corpus rows exact to recovered historical parser data (name/host/source URL/status; public label 207 exact, 7 deltas) plus 54 non-corpus rows exact to B0 audit (40 named-no-URL +14 research-added). All 268 retain `NOT INDEPENDENTLY ADJUDICATED` for legal identity. This closes population bookkeeping only; B2 overall remains open.


## Senior Session 25 — independent crosswalk recheck and row-level B2 supplements

This session continued on the existing senior B2 branch and draft PR #10. A second independent parse/reconciliation was run; it was not used to overwrite Session 24's primary registers.


### Independent population checks

- `B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv`: 268 rows/268 unique slugs; adds B1 candidate IDs/names/match types to each canonical row. This is an identity-observation crosswalk, not legal-identity proof.
- `B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv`: 214/214 historical rows independently match current corpus by host/name/entry-source URL/status; blank/null entry values were normalized as equivalent for comparison. Public-label values remain a separate 7-row difference set.
- `B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv`: 62/62 assignments independently match canonical slug/host/name. All 62 assignment hosts are in the 145-host P4 LIST-PARSEABLE subset. This is structural concordance, not a first-party identity or reader-family validation.
- `B2_UNRESOLVED_186_PRIMARY_CANDIDATES.csv`: the 186 B1 primary unmatched observations isolated for carry-forward; they are not new canonical entities.
- `B2_24_ALIAS_HOST_REVIEW.csv`: all 24 B1.5 alias/shared-host/non-merge groups synthesized row-by-row. 18 high-confidence relationship dispositions, five medium-confidence candidates, one low-confidence alternate. It carries forward B1 evidence; it does not claim 24 fresh live source captures. Unverified host/redirect claims remain open.
- `B2_DUPLICATE_NAME_GROUPS.csv`: one duplicate normalized-name group, two WBBPE legacy-host records. Keep host-level evidence/history; never deduplicate only by display name.
- `B2_CONFLICT_REGISTER_INDEPENDENT.csv`: independent conflict summary across identity, label, family, route, shared-host, alias and unresolved-candidate issues.

### Population-level independent validation

- The 145 P4 hosts are unique. Session 24's P4 crosswalk verified **145/145 map to exactly one current canonical host and one historical host**; Session 25 independently re-parsed and verified 145/145 canonical host mappings. The 62 parseable hosts are exactly the assignment subset; the other 83 P4 records are readiness states, not unassigned parseable readers.
- Canonical origin: 214 corpus + 40 named-no-URL + 14 research-added = 268. Hostless: 50 (37 named-no-URL and 13 research-added); four non-corpus records have host values. All 54 non-corpus rows match the B0 audit by slug/name/origin/host/source URL. The 54-row existing reconciliation remains the primary record; this independent check is supplementary.
- The 268-row snapshot has 218 non-empty unique hosts and 50 hostless records. Exact normalized display names are 267 across 268 rows; only the WBBPE legacy-domain group is duplicated.

### Session 25 official-source adjudication updates

- **Conflict 001 is upgraded to HIGH-CONFIDENCE IDENTITY/HOST MISMATCH CONFIRMED.** WBSCHE lists MAKAUT at `makautwb.ac.in` and Murshidabad University separately at `murshidabaduniversity.ac.in`. The current first-party `msduniv.ac.in/General-notice.aspx` page identifies Murshidabad Maharaja Krishnath University and shows a 19-Nov-2026 Guest Teacher walk-in notice. A 17-Nov-2026 official registrar PDF hosted at `msduniv.ac.in` confirms university identity/host. MAKAUT's current career page lists current vacancies. The current M5-FA-023 results-notice route is not a recruitment listing; `General-notice.aspx` is the verified recruitment-notice route candidate. See updated Conflict 001.
- Public-label adjudication remains seven rows. WBPSC migration and the two WBBPE discontinued hosts are confirmed; `wbbeprimary.org` remains unverified; WBSSC's old host is exam-specific; WBMSC's current official site is confirmed; `hmcgov.in` is likely legacy because official district and 2025 recruitment evidence link to `myhmc.in`, but formal migration proof is still absent.

### B2 remains incomplete

- The exact original **13 family + 2 listing dispute IDs/definitions** remain unrecovered. They are not mapped to the 19 literal family-label or 44 route deltas.
- 186 primary and 44 secondary unmatched candidate observations remain B1 carry-forward.
- Host ownership/route evidence remains incomplete for the 50 hostless and 42 source_url-less records; 28 directory-linked university hosts are candidate mappings, not all recruitment routes verified.
- The 24 alias groups have a row-level synthesis, but medium/low confidence hosts/redirects and all direct captures remain open.
- No canonical authorities, assignment data, source-family/reader code, app, DB, schema/migration, Cloudflare or production changes. No app tests/build/deployment claimed. B3 not started; M6 closed.

**Continuation branch:** `senior/m5-b2-identity-reconciliation-2026-11-27` (draft PR #10, unmerged). A temporary second branch was created during branch-name recovery; its independent data artifacts were copied into this existing B2 branch. No second PR was opened.


### B1 candidate crosswalk — multi-match finding

Independent association analysis of the 232-row B1.5 crosswalk found **46 unique candidate observations mapped to 51 canonical-row associations**: 41 candidates map to one canonical row, while five map to two rows each. The five are `B1-CAND-175` (WBSWC, exact), `B1-CAND-177` (Forest Development Corporation, curated alias), `B1-CAND-180` (Medical Services Corporation main + recruitment hosts, curated alias), `B1-CAND-196` (Tourism Development Corporation, exact), and `B1-CAND-227` (WBSSC current + old host, curated alias). This is a relationship/host-role ambiguity. It is not a count of five new authorities and does not authorize merging host records. Row-level dispositions are in `B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv`; conflict ID `B2-CONFLICT-019` was added to the independent conflict register.

### Five multi-match candidates — source-rechecked

The five multi-match cases now have source-specific B2 dispositions in `B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv`: 

- **WBSWC:** `warehousingwb.com` is the official main site and links `wbswc.in` as a Hire Godown Space service route. The `.in` page itself is unreadable to this browser; relationship/role is confirmed by the first-party link, not redirect equivalence.
- **WBFDCL:** both `wbfdc.com` and `wbfdc.net` are currently readable and identify West Bengal Forest Development Corporation Ltd. The `.com` host publishes notices/tenders; `.net` serves booking/resort functions and shares corporation headquarters/contact details. Same entity; distinct host functions.
- **WBMSCL:** the main `wbmsc.gov.in` recruitment site and `wbmsclrecruitment.in` portal are both branded as the same corporation and publish matching recruitment/call-letter/application material. The readable main page did not expose a direct cross-link to the portal; portal authorization remains qualified.
- **WBTDCL:** `wbtdcl.com` and `wbtdcl.wbtourismgov.in` remain inaccessible/readability-limited in this pass; exact-name candidate relationship is open pending official host capture.
- **WBSSC:** the current official recruitment page expressly directs 2nd SLST(AT) 2025 candidates to the old host for notices/information. Keep the legacy host exam-cycle scoped.

The 24-row alias review confidence totals remain 19 HIGH / 4 MEDIUM / 1 LOW, but status notes now distinguish confirmed core host relationships from unresolved host/redirect/portal details. No host record was deleted or merged.
### Route-difference count correction — Session 25

An independent URL normalizer (lowercase host, remove `www`, ignore scheme, trim trailing path slashes, preserve query) was applied to all 44 `LISTING_ROUTE_LITERAL_DIFFERENCE` rows. It matches the register's `route_norm_diff` values on all 44 rows:

- **36 normalized-different** URLs;
- **1 normalized-equivalent** URL pair (raw strings differ);
- **7 no-current-route** rows (comparison unavailable).

Session 24's `43 normalized` summary is incorrect and is superseded by this result. Do not count missing current routes as normalized differences. Row-level output: `B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv`; conflict `B2-CONFLICT-020` records the correction.
### Independent non-corpus and P4 recheck files

- `B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv` independently joins all 54 non-corpus records to the recovered B0 row audit. The set is 54/54; it identifies 50 hostless (37 named-no-URL, 13 research-added) and four non-corpus rows with recorded hosts.
- `B2_INDEPENDENT_145_P4_HOST_RECHECK.csv` independently parses 145 P4 host rows and matches 145/145 to canonical host records. This supplementary file does not replace the primary 145-row canonical/historic crosswalk.
- `B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv` normalizes all 44 route-difference rows and matches the existing register's true/false/blank statuses 44/44.

**Session 25 alias-review correction:** row-shape validation found the first generated review omitted B1 confidence values and had inconsistent widths. The CSV was rebuilt from the source B1.5 register with all 24 rows/16 columns, original B1 confidence preserved (**18 HIGH / 5 MEDIUM / 1 LOW**), and complete B2 research fields. Corrected B2 confidence distribution: **19 HIGH / 4 MEDIUM / 1 LOW**; the earlier B2 18/5/1 count is superseded.

### Session 26 — two previously hostless route records rechecked

- `high-court-district-judiciary-route`: Official High Court district recruitment index and a district-court page establish a distributed district-judiciary recruitment route, with host candidates `calcuttahighcourt.gov.in` and district-specific `*.dcourts.gov.in`. District-level vacancies/application routes vary. High Court direct fetch timed out; no canonical promotion.
- `wbphidcl-for-its-own-competitive-contract-recruitment`: First-party indexed pages identify `wbphidcl.com` / `www.wbphidcl.com`, a recruitment index, and advertisement 03/2025 recruitment/application/exam/admit-card content. Direct fetch timed out/HTTP 500; candidate host and route are identified but not promoted.
- Row-level evidence and limitations: `B2_HOSTLESS_TWO_ROUTE_SOURCE_RECHECK.csv`. Both remain direct-capture-open and B2-qualified; this is not a host promotion or canonical change.


### Senior Session 27 — independent audit and historical recovery correction

- Owner authorized senior-only B2 continuation. No juniors and no B3/M6 work.
- Fresh branch inspection located preserved historical recovery materials in `evidence/research-recovery-20261124/01_B0_historical_recovery/`, including the 214-row historic parser CSV and handoff. Older availability statements are superseded; 13+2 original dispute IDs/definitions remain unrecovered.
- Independently parsed ten registers: expected row counts 268/214/54/145/62/44/70/50/24/5; zero duplicate keys in the tested key columns. Field checks and corrected route outcomes are documented in the Session 27 audit report.
- Added `B2_SESSION27_INDEPENDENT_CSV_INTEGRITY_AUDIT.md`; updated project-control work register, current state and evidence index. No canonical, assignment, reader/app, database, schema, migration, deployment or production change. No tests/build claimed.

### Session 27 — independent integrity/shape audit supplement

- Ten key registers independently quote-parsed with expected row counts and zero duplicate keys in tested primary-key columns; seven high-value registers also had zero row-width errors.
- B1 crosswalk dispositions: 213 historical continuity rows with qualifications, 54 non-corpus rows with host/route unverified, and one high-priority identity conflict. This does not mean 268 legal identities independently verified; the canonical structural audit marks all 268 NOT INDEPENDENTLY ADJUDICATED.
- Alias review has 24 rows/16 columns, zero width errors; five multi-match dispositions have 12 columns/zero width errors; public-label 7 statuses (4 verified/2 partial/1 unverified); hostless register 50 rows (20 B1 name links, 28 university directory candidates, 2 route candidates with direct capture open). Details are in the Session 27 audit report.

### Session 27 source-recheck addendum — WBBPE alias group
- Official notice: `https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf` names `wbbpe.org` and `wbbprimaryeducation.org` as discontinued/replaced by `wbbpe.wb.gov.in`.
- Additional pages observed: `https://wbbeprimary.org/` and `https://wbbprimary.org/`; both display Board naming/contact and older notice content. They are distinct spelling candidates not named in the migration notice; official linkage, ownership, redirect and recruitment-route status remain unverified. Possible mirror/clone/impersonation risk is recorded without asserting fraud.
- Source note: `B2_WBBPE_LOOKALIKE_HOST_RECHECK_SESSION27.md`; alias group `B1-ALIAS-001` updated, MEDIUM confidence retained. No canonical change.

### Session 27 HMC source recheck
- Evidence note: `B2_HMC_CURRENT_HOST_ROUTE_RECHECK_SESSION27.md`. Current `myhmc.in` verified through Howrah District official pages and an HMC-issued 2025 recruitment corrigendum. Old `hmcgov.in` is retained as historical/legacy candidate only; formal migration/redirect remains unverified. Public-label row updated with qualified confidence; no canonical change.

### Session 27 university-route recheck
- Evidence note: `B2_UNIVERSITY_ROUTE_RECHECK_SESSION27.md`. Updated five routes: Jadavpur direct recruitment archive verified; Sanskrit College first-party recruitment content partial; DHU direct recruitment notices verified; SRMUJ recruitment evidence verified on alternate `.ac.in` host with directory `.org` alias open; DDU route remains open after direct page inspection. Tally now 16 direct verified (one host-qualified), 2 partial, 9 open, 1 integrity concern.

## Senior Session 28 — final audit and acceptance disposition (2026-11-27)

- Closeout package and independent CSV integrity audit completed. Twenty CSV registers (1,756 rows) passed expected row counts, consistent row widths, nonblank unique key checks and cross-register checks with zero failures. See B2_FINAL_REPRODUCIBLE_VALIDATION_RESULTS.md and validate_b2_final_integrity.py.
- Historic checks: 214/214 host, name, normalized URL and status matches; public-label 207/214. P4 host 145/145. Assignment slug/host/name 62/62. Route register 44/44. Discrepancies partition 19 family + 44 route + 7 public-label. Routes normalize to 36 different, 1 equivalent, 7 missing. Hostless partition 28 directory candidates, 20 B1 candidate associations, 2 neither.
- Bounded recovery search across current/earlier B2 materials, control/session files, audit dossier and Library did not recover original 13-family + 2-listing dispute IDs/definitions. They remain separate from 19/44 populations. No inferred adjudications or canonical promotions.
- **Formal B2 acceptance withheld.** B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 not ready/not started; M6 closed. Residual exceptions are proposed/open, not owner-accepted.
- No canonical, assignment, reader/app, DB/schema/migration, security, deployment or production changes; no juniors; PR #10 remains open draft.


# B2 Session 29 — Current official-source and host-relationship rechecks

**Check date:** 2026-11-28 (Asia/Kolkata)  
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Starting HEAD:** `73a4816da1ccc1292a04d53c3ace4d1adf69dbc6`  
**Scope:** B2 identity, host, official-route and alias evidence only. No canonical data changes.

## 1. MAKAUT / Murshidabad University — Conflict 001

**Evidence-level adjudication: identity/host/route mismatch CONFIRMED; canonical correction remains approval-gated.**

- WBSCHE's official State University directory separately lists MAKAUT at `makautwb.ac.in` and Murshidabad University at `murshidabaduniversity.ac.in`: https://wbsche.wb.gov.in/universities (opened 2026-11-28).
- MAKAUT's first-party Career page identifies the university and displays recruitment notices, including a Training Placement Officer notice with a 04-12-2026 deadline: https://makautwb.ac.in/page.php?id=211.
- Murshidabad Maharaja Krishnanath University's first-party General Notice page lists a 19-11-2026 Guest Teacher walk-in interview and related recruitment/selection notices: https://msduniv.ac.in/General-notice.aspx.
- This confirms `msduniv.ac.in` is a Murshidabad University host, not MAKAUT. The General Notice route is recruitment-relevant; the P4 Results Notice route is a separate lane.

**Disposition:** preserve canonical and assignment values pending separate explicit owner approval. Keep both Murshidabad host observations until redirect/canonical alias evidence is captured.

## 2. WBTDCL — B1-ALIAS-005

- Official Department of Tourism page identifies WBTDCL and lists `https://www.wbtdcl.com/` as its website/online-booking link: https://www.wbtourism.gov.in/contact-us.
- Government of West Bengal page identifies WBTDCL as a Tourism Department unit: https://wb.gov.in/departments-details.aspx?id=D171020182119249&page=Tourism.
- Direct HTTPS opening of `https://www.wbtdcl.com/` returned 404 on 2026-11-28.
- `https://wbtdcl.wbtourismgov.in/` is WBTDCL-branded and exposes tourism booking/service content. No direct official cross-link/redirect or recruitment route was established in this check.

**Disposition:** entity attribution supported; exact host alias/canonical relationship and recruitment relevance remain unverified. Keep both records; no merge or host promotion.

## 3. Co-operative Service Commission — B1-ALIAS-008

- Live `https://webcsc.org/` identifies the West Bengal Co-operative Service Commission, provides its Kolkata address/contact and displays 2025 recruitment advertisements/notices and application links.
- Direct access to `https://webcsc.org.in/` was unavailable; no first-party cross-link/redirect was found.

**Disposition:** `webcsc.org` is the currently evidenced Commission host; .org.in remains unverified.

## 4. Madrasah Service Commission — B1-ALIAS-009 / Conflict 002

- Official recruitment notification dated 10-03-2026 at `https://wbmsc.com/2026/notice_recruitment_hm_nt.pdf` identifies the West Bengal Madrasah Service Commission and names `www.wbmsc.com` as its official website.
- On 2026-11-28, `https://www.wbmsc.com/` and `https://wbmsc.co.in/` root pages displayed generic CentOS-WebPanel test pages.
- A Commission verification letter is hosted at `https://srv1.wbmsc.co.in/trf23/29717.pdf`; document-host use does not establish root alias or current recruitment route.

**Disposition:** preserve distinct Municipal Service Commission, Medical Services Corporation and Madrasah Service Commission identities. Record root availability exception and keep .co.in alias unverified.

## 5. State Election Commission — B1-ALIAS-012

- `https://portal.wbsec.org/` identifies the State Election Commission and presents GEMS login.
- `https://portal.wbme.org/` identifies the same Commission and presents public election-results/contesting-candidate services.
- Both show the Commission's Kolkata address/contact; no redirect/canonical link/cross-link between the hosts was evidenced.

**Disposition:** same-body attribution supported; distinct service endpoints, not proven aliases. Preserve both.

## 6. Validation boundary

These checks do not complete adjudication of all 268 identities, 50 hostless rows, 42 source-URL gaps, 24 alias groups or 44 route deltas. The original 13-family + 2-listing dispute IDs/definitions remain unrecovered and distinct from the 19 family/44 route populations. No canonical authority, assignment, source route, reader/family, app, DB, migration, security, Cloudflare, deployment or production data was changed. B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; B3 not started; M6 closed.


## Senior Session 29 — post-edit validation receipt

The four alias-review row updates and residual-register updates were re-audited after commit. Independent quote-aware parsing of all 20 CSV registers at SHA `a816ec055fc4503321784de80240a43f15cc49cb` passed expected row counts, widths, nonblank unique keys and all cross-register checks: 1,756 rows, zero failures. Full register-by-register details are in `B2_SESSION29_POST_EDIT_CSV_VALIDATION.md`. The Python reproduction script remains unexecuted locally; no app/reader/CI/database/deployment tests are claimed. This does not close B2/G-02.


### Session 29 public-label refinement — WBMSC

The seven-row public-label register now records that the 10-03-2026 official recruitment PDF identifies `www.wbmsc.com` as the Madrasah Service Commission's official website, while direct root checks on 2026-11-28 returned generic CentOS-WebPanel test pages. `srv1.wbmsc.co.in` hosts a Commission verification document, but this does not establish the .co.in root as an alias. Retain the evidence-backed Official identity label with a separate current-availability exception; keep merger-pending status and alias uncertainty open. No canonical host or route change.


## Senior Session 29 — latest post-edit integrity audit

After the WBMSC public-label evidence refinement, the full 20-register quote-aware audit was rerun at SHA `e9c72a784c3cae8829d0afd47705a3e57cfa3d6e`. Result: PASS — 1,756 data rows, zero row-count/width/key/cross-register failures. Additional checks: canonical population 268 = 214/40/14; 50 hostless; 42 source-URL-less; zero duplicate normalized hosts; one duplicate normalized-name group; P4 145 states = 62/46/21/16; 62 assignments; hostless candidate groups are disjoint (28/20/2). Full receipt: `B2_SESSION29_POST_EDIT_CSV_VALIDATION.md`.


## Senior Session 30 — historical recovery and row-level family/route adjudication (2026-11-28)

- `B2_SESSION30_HISTORICAL_13_2_RECOVERY_AND_ROW_LEVEL_ADJUDICATION.md` records source paths inspected. Original 13+2 identifiers remain unrecovered; B0 binary workbooks/ZIPs are present but not parsed.
- `B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION30.csv` provides 19 row-level dispositions. Four WordPress HTML profiles do not prove WordPress REST reader acceptance; blocked/unassessed/non-recruitment rows remain qualified.
- `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv` provides 44 row-level route dispositions: 28 P4 candidates not fetched, 16 qualified evidence-specific states. Historical 13+2 is not substituted by 19/44.
- No canonical/assignment/family/route/reader changes; B2 remains IN_PROGRESS / NOT ACCEPTED.


## Senior Session 31 — historical recovery and P4 route capture (2026-11-28)

- Parsed four preserved B0 Excel workbooks and three ZIP archives. The WAVE_STATE checkpoint recovers aggregate 13-family / 2-listing decision counts; the original family_reconciliation/adjudication_register/host_profiles/db_watch_config files and original row-level IDs/values remain missing. R-001/R-002 and B2-CONFLICT-010/011 remain open.
- Robots-first capture run 46057763348 checked all 28 previously unfetched P4 candidates. Nine route GETs returned HTTP 200; 19 were skipped because robots returned 204/403 or disallowed the path. Nine content dispositions and 19 blocked dispositions are in B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv. Raw evidence and hashes are in route-captures/run-46057763348/.
- The 9 captures include SUDA, WBSETCL and WBSSC recruitment-listing candidates; other captured pages are trial-mode, rules-reference, mixed notice or non-recruitment content. Pagination and route ownership remain to be reviewed. No route or reader was promoted.
- All 268 canonical identity rows remain NOT INDEPENDENTLY ADJUDICATED. The 186 unmatched B1 primary observations remain separate and unadjudicated.
- Final validation run 46060170354 passed both B2 CSV validators (20 files / 1,756 rows / zero failures), 24/24 unique residual register rows, WORK_REGISTER B2 IN_PROGRESS, 215 M5 offline unit tests, 28-row route-capture integrity, four latest-capture WordPress HTML reader profiles (1/8/26/4 items), the 15-row family/reader addendum and the 14-row non-corpus identity addendum. Eleven P4-only rows and 40/54 non-corpus identity rows remain unresolved.
- B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; B3 not started; M6 closed. No canonical, assignment, app, reader, DB, security, deployment or production changes; no junior involvement.


See B2_ROW_LEVEL_FAMILY_READER_ADJUDICATION_SESSION31.csv and B2_SESSION31_WORDPRESS_READER_CONTRACT_REVIEW.md for row-level reader/family outcomes.

See B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION31.csv and B2_SESSION31_NONCORPUS_IDENTITY_REVIEW.md for the 14-row identity/host evidence batch; no canonical host or source URL was changed.


## Senior Session 32 — independent review of Session 31 route captures

- Added `B2_SESSION32_ROUTE_REVIEW.md`: independently inspected all nine preserved HTML bodies and embedded links, then checked public official pages on 2026-11-28.
- Three recruitment/employment route profiles are evidenced (SUDA, WBSETCL, WBSSC); WBSIDCL has a distinct recruitment page separate from the P4 mixed notice/circular route. WBTDCC is a mixed notice board with historic/cancelled recruitment records. ICDS is explicitly trial-mode; WBFDCL and WBSTCB captured routes are non-recruitment; IWD is a rules/reference page on a qualified vendor host.
- WBSIDCL notice/circular controls expose three pages; no full pagination completeness claim. SUDA archive, WBSETCL host/cycle, WBSSC old/new cycle routes and WBTDCC cancellation/history remain follow-up items.
- No route/reader promotion, canonical/host/alias/assignment change, app/runtime/DB/deployment change. B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; B3 not started; M6 closed.

See `B2_SESSION32_ROUTE_REVIEW.md` for row-level dispositions, source URLs and next actions.


Session 32 also inspected selected linked notice documents and application destinations; see `B2_SESSION32_NOTICE_LINK_FOLLOWUP.md`. WBSETCL REC/2026/04 is confirmed as a current 202-vacancy notice (deadline 15-Dec-2026); SUDA notice PDFs confirm municipality-issued historical notices; WBSIDCL's separate recruitment notice is expired; WBSSC legacy PDF is cycle-specific requisition data; WBTDCC cancellation is supported by the first-party notice-board row, while its linked PDF was inaccessible. No reader/route promotion or canonical changes.


## Senior Session 32 — six-row non-corpus university identity batch

- Added `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv` and `B2_SESSION32_NONCORPUS_UNIVERSITY_IDENTITY_REVIEW.md`.
- Six additional rows reviewed: Jadavpur University, University of Calcutta, University of Burdwan, University of Kalyani, University of North Bengal and Presidency University. Cumulative non-corpus evidence review is 20/54 (14 Session 31 + 6 Session 32); 34 remain open.
- Jadavpur domain transition remains unresolved; Kalyani recruitment index exposes eight pages and explicit status/expiry/download fields; NBU has a university-maintained recruitment service subdomain; Presidency announcements include current recruitment advertisements; Calcutta/Burdwan host identity is supported but recruitment routes remain open.
- No canonical host/source URL, alias, assignment, route or reader changes; no automated tests claimed.


## Senior Session 33 — historical recovery and six further identity adjudications (2026-11-28)

Cumulative source-first review now covers **26/54** non-corpus identity rows (Session 31: 14; Session 32: 6; Session 33: 6), leaving **28 open**. Session 33's six-row addendum is B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION33.csv. All six rows retain NONE for canonical/assignment changes.

Key findings:
- Harichand Guruchand University: current first-party host candidate is harichandguruchanduniversity.ac.in. WBHED's listed .com URL redirected off-domain on 28-Nov-2026; no alias or recruitment route accepted.
- Hindi University: dedicated recruitment category confirmed; 2026 notices include retired-officer and contractual engagements, with observed application dates passed.
- Mahatma Gandhi University: mguwb.ac.in is the current first-party host candidate and recruitment route; mguwb.org.in is linked from the current site for Achievement content and listed by WBHED, but is not proven a blanket alias.
- Murshidabad University: current first-party Registrar notice dated 19-Nov-2026 confirms msduniv.ac.in and Guest Teacher interviews. WBSCHE separately lists murshidabaduniversity.ac.in; redirect/alias status remains open. Conflict 001 updated, no canonical changes.
- Netaji Subhas Open University: wbnsou.ac.in and the dedicated 2026 project-recruitment route confirmed; project appointments remain distinct from substantive recruitment.
- Rabindra Bharati University: first-party recruitment archive confirmed; 06-Nov-2026 teaching and non-teaching cancellation releases must override stale historical vacancy rows.

The original 13 family + 2 listing row-level records remain unrecovered. Aggregate WAVE_STATE counts are preserved; the deeper scan harness has no verified execution result/report and is not counted as recovery. R-001/R-002 remain BLOCKED. B2 remains OPEN / NOT ACCEPTED; B3 not started.


## Senior Session 34 — six UDMA/municipal identity adjudications (2026-11-28)

Cumulative source-first review now covers **32/54** non-corpus identity rows (Session 31: 14; Session 32: 6; Session 33: 6; Session 34: 6), leaving **22 open**. Session 34's addendum is B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION34.csv.

- UDMA's official roster lists 21 Development Authorities; the 13-Jun-2016 order authorizes Municipal Service Commission selection of personnel for all DAs under UDMA, subject to statutory scope.
- ADDA's first-party site carries a verified but expired 2025 Junior Assistant Planner notice; the homepage also renders unrelated casino/SEO text, recorded as a content-integrity warning. No fraud conclusion is drawn.
- Burdwan DA has a dedicated first-party Recruitment page, but its content is dynamically loading and no rows were captured.
- Chandannagore's 2025 notice was for seven purely temporary contractual teachers at its municipal school; application closed 30-Jun-2025. It is not a current general Corporation staff vacancy.
- Bakreswar, Birsingha and Changra Bandha DA identities are supported by UDMA roster/creation/activity records; no individual host or direct recruitment feed is invented.

The original 13 family + 2 listing row-level IDs and provenance remain unrecovered. The WBSSC Group-D revisionNote reference in AB0 HANDOFF.md is treated as a separate B0 lead, not mapped to the 13+2 population. B2 remains OPEN / NOT ACCEPTED; B3 not started.


## Session 36 — six additional source-first reviews

`B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION36.csv` records six additional non-corpus rows. Cumulative review count is 44/54, leaving 10. The GBDA domain conflict is explicitly blocked from current host/recruitment use pending authority confirmation. The CEO office site is not treated as an employment application portal; JDA planning notices are not recruitment; the Calcutta High Court District Judiciary route is a multi-judgeship index; WBPHIDCL's own recruitment category is distinct. No canonical or assignment changes. Structural receipt: `B2_SESSION36_VALIDATION_RESULTS.md`; this is not a CI or M5 acceptance result.
