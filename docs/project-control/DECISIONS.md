# Decisions and Adjudications

This file records project-control decisions. Owner approval is distinguished from senior working decisions and recommendations.

## D-PC-001 — Development branch is the active project base

- **Date:** 2026-11-25
- **Authority:** Verified live repository state; consistent with the master protocol.
- **Decision:** Use `jobs/m5-primary-recovery` at `362ca5939d7d1e3e086837abc5cf0c3972450c0c` as the development base for this bootstrap. Do not use default `main` merely because it is the repository default.
- **Reason:** M5 work and the audit PR are based on this branch.
- **Status:** VERIFIED.

## D-PC-002 — Keep the three historical source populations distinct

- **Date:** 2026-11-25
- **Authority:** Independent audit and repository evidence.
- **Decision:** Do not equate the 268 identity rows, 145 P4 host-readiness rows and 62 reconstructed M5 assignments. Retain their own identifiers, counts, provenance and relationship records.
- **Reason:** They represent unlike populations and the historical crosswalk is missing.
- **Status:** ACTIVE.

## D-PC-003 — No source-family assignment from target counts

- **Date:** 2026-11-25
- **Authority:** Existing M5 decisions and audit.
- **Decision:** A family is assigned only from host-specific route evidence or recovered approved provenance. Do not force rows into S3WaaS/WordPress/custom/NIC totals to make the totals balance.
- **Reason:** The old 214-row parser mapping and P4-derived M5 assignment data disagree.
- **Status:** ACTIVE.

## D-PC-004 — Existing examination subjects and stages are unverified research leads

- **Date:** 2026-11-25
- **Authority:** Current 35-row `exams.json` audit and F1 register.
- **Decision:** Preserve the existing stage/subject strings for investigation, but do not label them official syllabus or promote them into the syllabus engine without the exact official source and section evidence.
- **Reason:** All 35 records have `source_url: null`; recorded topic coverage is missing for 35/35.
- **Status:** ACTIVE.

## D-PC-005 — Job-portal and exam-route catalogues remain separate

- **Date:** 2026-11-25
- **Authority:** Senior architecture recommendation; owner confirmation not yet requested.
- **Decision:** Model all in-scope government/public-body websites separately from examination routes. Each exam route links to its conducting authority, recruiting employer, application portal and relevant posts where evidence exists.
- **Reason:** A publisher, employer, exam-conducting body and application portal are not always the same organisation.
- **Status:** PROPOSED — no canonical schema changed.

## D-PC-006 — Preserve owner-locked gold/yellow UI system

- **Date:** 2026-11-25
- **Authority:** Existing design tokens and prior owner-approved product direction.
- **Decision:** Keep the existing gold `#FFC400`, cream `#FFFDF5`, ink `#451A03` and derived warm surfaces. Prioritise usability and clear labels over cosmetic redesign.
- **Reason:** The design-token file explicitly marks the palette as owner-locked.
- **Status:** ACTIVE.

## D-PC-007 — Do not promote counts, search results or HTTP responses as completeness proof

- **Date:** 2026-11-25
- **Authority:** Master protocol and audit.
- **Decision:** Counts are discovery denominators only. Each website/route must be source verified, its role evidenced, and exclusions/missing/inaccessible states recorded.
- **Status:** ACTIVE.

## D-PC-008 — No speculative persistence changes

- **Date:** 2026-11-25
- **Authority:** Master protocol, existing M5 decision AD-M5-14 and audit.
- **Decision:** Do not create `job_notices` DDL, repurpose `feed_items.raw`, perform migrations or write to Supabase until deployed schema is inspected read-only and the owner approves a persistence contract.
- **Status:** ACTIVE.

## D-PC-009 — Project-control bootstrap stays on an isolated branch pending review

- **Date:** 2026-11-25
- **Authority:** Master protocol §18.
- **Decision:** Create project-control documents on `work/senior-project-control-bootstrap` and open a PR into `jobs/m5-primary-recovery`. Do not bypass owner review or merge this branch from this session.
- **Status:** SUPERSEDED / COMPLETED BY D-PC-010.


## D-PC-010 — Project-control bootstrap merged and verified

- **Date:** 2026-11-25
- **Authority:** Live GitHub PR metadata and development-branch listing.
- **Observed state:** PR #2 is CLOSED / MERGED. Its merge commit `a783d659443953086eeda0f5bfd82b35f5542788` was independently confirmed as the `jobs/m5-primary-recovery` branch HEAD immediately after merge.
- **Scope:** 14 files changed, 1,028 additions, zero deletions; PR #2's description and changed-file scope are documentation-only.
- **Audit preservation:** PR #1 remains OPEN / UNMERGED and its branch/dossier were not modified.
- **Status:** VERIFIED.

## D-PC-011 — J-SOURCE-001 authorised for bounded execution

- **Date:** 2026-11-25
- **Authority:** Senior task-control decision under master protocol v84173, following verified PR #2 merge and official-source preflight.
- **Decision:** Move J-SOURCE-001 to READY. Its scope, allowlist, evidence requirements and stop conditions remain unchanged. The exact working-branch base SHA must be copied from the senior's execution prompt after resolving the live development HEAD; the junior must not infer a base from a historical report.
- **Evidence preflight:** IGOD's West Bengal departments page currently surfaces 53 results; both WB Government department indexes are surfaced as official comparison sources. This is a discovery lead only, not row-level capture or proof that the lists are identical.
- **Constraints:** No canonical data changes, parser/family decisions, architecture changes, database work, deployment or merge authority is delegated.
- **Status:** SUPERSEDED BY D-PC-012 — PR #3 received; senior review requires rework.



## D-PC-012 — J-SOURCE-001 PR #3 requires rework; submission not accepted

- **Date:** 2026-11-25
- **Authority:** Senior independent review of the exact PR head and the authority corpus at the assigned base SHA.
- **Reviewed submission:** PR #3, head `d8d81ca330b8fc705f9474f4cbaf44aaf2969b8a`, based on `jobs/m5-primary-recovery@ca71f78c3b49da2f2d092758afaf9aa3812ad66b`.
- **Scope finding:** Exactly the three task-allowlisted files changed. No application or canonical data file was in the PR.
- **Validation finding:** Independent CSV parse confirmed 53 data rows, exact 18-column header, every row 18 columns, zero duplicate exact rows, valid enum values and capture date on all rows. Basic structure PASS.
- **Evidence/research finding:** NOT ACCEPTED. Chief Electoral Officer is already represented in the 268-row corpus (`wbceo-in` exact-name office identity plus a separate application-portal row); the NO_MATCH/six-gap claim is wrong. MEELS is overclassified from an “Advertisements” heading without staff recruitment evidence. Transport notice names WBTIDCL and is historical; P&RD examples name WBSRLM, a distinct society. Blocked/no-page cases are over-coded as NO_EVIDENCE_IN_REVIEWED_PATHS. Wayback replay URLs are placed in `observed_canonical_url`. The WB-index arithmetic/Food Processing narrative and 17 BLOCKED rows' explanation do not reconcile. The 2024-06-09 Minorities Affairs archive capture is stated too broadly as a current live defacement.
- **Decision:** Set J-SOURCE-001 to `REWORK_REQUIRED`. PR #3 remains OPEN / UNMERGED and must not be merged. Rework stays within the original three paths; no canonical data or app changes are authorised.
- **Review record:** Detailed findings and corrections posted as PR #3 conversation comment [7168780934](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7168780934). The GitHub formal REQUEST_CHANGES review endpoint did not accept a review object because the connected author cannot request changes on its own PR; the decision is preserved in the PR conversation and these project-control records.
- **Status:** ACTIVE — awaiting corrected junior resubmission and repeated senior review.



## D-PC-013 — J-SOURCE-001 corrected resubmission still requires rework

- **Date:** 2026-11-25
- **Authority:** Senior independent review of PR #3 exact head `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7`, based on `jobs/m5-primary-recovery@0239c14c597f840345b99c860277a2b4395ecb97`.
- **Positive findings:** Three-path scope preserved; 53×18 CSV structure and zero duplicates independently verified; all match/role/evidence totals reproduce; all EXACT/ALIAS slugs exist in the base corpus; CEO and first-round role/blocked/archive/security corrections substantially pass.
- **Defects:** Food Processing Industries and Horticulture is present in the 268-row corpus as `wbfpih-gov-in`, contrary to README statements that it is absent. The claimed row-level A↔B crosswalk does not list the 36 exact correspondences. Several ALIAS relationships rely on blocked, unlinked, service-portal or unusable archive evidence without first-party proof of the alias relationship. PR body remains stale with first-submission SHA, counts and claims.
- **Decision:** `REWORK_REQUIRED`, NOT ACCEPTED. PR #3 remains OPEN / UNMERGED. Keep original three-file task allowlist; PR description may be updated as metadata. No canonical data/app changes authorised.
- **Review communication:** Detailed comment [#7170111227](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7170111227).
- **Status:** ACTIVE — awaiting corrected resubmission and further senior review.


## D-PC-014 — J-SOURCE-001 accepted with qualifications and merged

- **Date:** 2026-11-26
- **Authority:** Senior third independent review following the owner's explicit instruction to stop cycling the junior after repeated rework and complete the remaining bounded corrections at senior level.
- **Reviewed submission:** PR #3 junior head `a64cb23860363abd62a551e3d98867dd57876695`, based on `jobs/m5-primary-recovery@7ba45ffb681274c33c03ea5b232cf0dc980c4703`.
- **Senior correction:** Commit `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0` corrected CID temporal wording and separated the 2026 S&T&BT image-only Project Fellow notice from the distinct 2023 JRF/SRF notice for issuer attribution.
- **Positive evidence:** Exactly three permitted paths; 53×18 CSV; no duplicate rows; match counts 35/7/7/4; role counts 30/15/5/3/0; evidence counts 37/10/3/2/1; 49-row A↔B crosswalk with all 54 B entries accounted; Food Processing correctly present in the 268-row corpus; eight recruitment route rows with employer/publisher distinctions.
- **Qualifications:** Four NO_MATCH findings remain research candidates and are not approved for canonical addition; two IGOD entries remain no-hyperlink/AMBIGUOUS; ten BLOCKED and three UNVERIFIED rows remain; Minorities Affairs archive security evidence remains time-bounded; Finance CDX evidence requires refresh; SUDA-linked PDF unavailable; raw 60-capture bundle not committed, so all 39 junior-reported quotation comparisons were not independently reproduced by the senior.
- **Decision:** Accept J-SOURCE-001 for the specified 53-IGOD-department discovery register only. This does not establish the entire West Bengal official-source universe, does not adjudicate exam-conducting roles, and does not authorise canonical data additions.
- **Merge:** PR #3 CLOSED / MERGED through the standard GitHub merge operation, merge commit `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`; development branch HEAD verified at that SHA. Three file paths changed; no application/canonical/DB/deployment configuration paths changed.
- **Supersession:** D-PC-013 remains historical evidence of the second review but is superseded for the current J-SOURCE-001 outcome by this decision.
- **Separate technical follow-up:** Cloudflare Workers and Pages bot reported Build failed (PR comment #7168400663); track under PC-B-008. The merge was not force-merged and no check was bypassed.
- **Status:** ACTIVE — task complete; broader source discovery and all M5 gates remain open.


## D-PC-015 — Cloudflare failure traced to deleted repository tree; restore intact project tree

- **Date:** 2026-11-26
- **Authority:** Owner-provided Cloudflare log and independent GitHub commit/tree comparison.
- **Evidence:** Log shows clone/checkout of `84c842b`, then `npm run build` and ENOENT for root `/opt/buildhome/repo/package.json`. Parent `0239c14c` had 3,703 entries; senior documentation commit `7ba45ffb` had 11 entries and removed the application/build files.
- **Decision:** Restore the intact tree from `0239c14c` plus current project-control/evidence overlays. Do not alter Cloudflare root settings, add a dummy manifest or weaken the build command.
- **Recovery:** `858688166dc12d9c9418cc809422f5a920951f14`; root package and app tree restored. Cloudflare Pages check PASSED on this commit. Python-reader and three capture checks also passed.
- **Subsequent capture automation:** `31b756d` (Bidhannagar capture), `2f77228` (four custom-host captures), and `c9ae801` (WordPress host captures) are subsequent evidence-only commits. Latest head check remains in progress.
- **Status:** ACTIVE — ENOENT repaired; close PC-B-008 after latest head Cloudflare check succeeds.

## 2026-11-26 — Senior verification notes (Session 08)

### D-PC-016 — B9/B10/B11 are terminal control gates, not the only remaining work
- **Status:** Senior verification note; no scope change.
- **Evidence:** Live work register at 8943cfb4 records B0–B8 as six OPEN, two PARTIAL and one BLOCKED packages; B9 OPEN, B10 NOT_STARTED and B11 DEFERRED. B9 depends on B3–B8.
- **Decision:** Report B9 and B10 as the final M5 control gates and B11 as the separate M6 authorization bridge, while explicitly stating that nine upstream B0–B8 packages remain unfinished. Do not describe “two tasks left” as the whole remaining workload.
- **Authority:** Interpretation of current work records only; not owner acceptance or scope change.

### D-PC-017 — Do not replace the missing 214-authority crosswalk by inference
- **Status:** BLOCKED pending source recovery or owner approval.
- **Evidence:** The original 214-row parser/family file was absent from the audited tree and was not found in inspected current development, main/M4, pre-truncation or selected retained work trees. The historical archive path is unavailable in this session; no original JSON/Git bundle was accessible from the Library.
- **Decision:** Keep B0 blocked. Preserve 268, 145 and 62 as separate populations. Do not infer family assignments from target totals or promote the reconstructed 62-row P4 register to an authoritative replacement.
- **Smallest next action:** Recover original data/authorities.json or a sanitized Git object bundle, or obtain separate owner approval for a replacement crosswalk method.

### D-PC-018 — Preserve legacy A–P M5 execution requirements until individually reconciled
- **Status:** Carry-forward review OPEN; no unilateral scope reduction or expansion.
- **Evidence:** The 23-Nov-2026 APEXIA_M5_FINAL_EXECUTION_DIRECTIVE in the connected Library defines additional A–P evidence requirements not itemised one-for-one in the current B0–B11 register. No current owner-approved decision explicitly drops every such item.
- **Decision:** Map legacy requirements to R2/R6/R7/R8/R9 and verify their evidence state. Any actual scope reduction, deferral or exception requires owner approval. See MASTER_ROADMAP.md and Session 08 report.


### D-PC-019 — Accept J-SOURCE-002 with qualifications; keep WBIDC and WBIIDC distinct
- **Date:** 2026-11-26
- **Authority:** Senior independent review of PR #4 plus first-party Government/organization sources; no owner scope change.
- **Decision:** Accept J-SOURCE-002 for its bounded 21 direct IGOD Boards / Undertakings entries and archived 18-link WB Government cross-check only. No source-universe completeness claim and no canonical data changes.
- **Identity adjudication:** WBIDC and WBIIDC are distinct. The Government of WB Silpa Sathi Help Desk lists separate WBIDC and WBIIDC service entries with different dealing officers; the WBIIDC official profile identifies WBIIDC as a statutory organization; WBIDC's first-party memorandum identifies `www.wbidc.com` as West Bengal Industrial Development Corporation Ltd. Therefore `wbidc-com` is not a WBIIDC alias. The junior's WBIIDC AMBIGUOUS-to-corpus label is superseded by NO_MATCH for the current 268-row corpus snapshot. The original junior CSV remains an immutable submission snapshot; the senior overlay is controlling for future reconciliation.
- **Directory conflict:** the archived WB Government directory row labelled WBIIDC but linking to `www.wbidc.com` is internally inconsistent. Keep it as one conflicted directory record; do not assign it as a canonical host for either organization until a live directory capture or source correction resolves it.
- **Other boundaries:** WBTC's linked page verifies a WBTC-branded government portal but does not collapse `wbtconline.in` into the `wbtc.co.in` corporate-host record. Sabooj Sathi remains a nested scheme child outside the 21 direct-card denominator. Three route findings remain historical; WBKVIB's PDF was not opened. Eleven original destination failures remain non-negative findings; the senior profile check partially verifies WBIIDC identity only.
- **Evidence:** `docs/project-control/evidence/J-SOURCE-002/SENIOR_REVIEW.md`; https://trainingss.wb.gov.in/helpdesk ; https://wbiidc.wb.gov.in/profile ; https://www.wbidc.com/assets/doing_business/Memorandum.pdf ; https://wbtconline.in/home .
- **Status:** ACTIVE for future source reconciliation; no canonical row or source-family assignment made. B1 remains OPEN; B0 remains BLOCKED; M5 remains OPEN / NOT ACCEPTED.


## D-PC-020 — Accept J-SOURCE-003 with qualifications and merge PR #5

- **Date:** 2026-11-26
- **Authority:** Senior independent review following the owner's instruction to take direct responsibility for M5 B0–B8 and avoid further junior rework/assignments.
- **Submission:** J-SOURCE-003, PR #5, junior head `ce08d9326e0c5654d41ce9b4e6109ac0bec96e70`, assigned base `6278e65f4ea61181cd89db4b814994b060aa8af4`.
- **Independent verification:** 18-row/18-column CSV and unique direct-entry denominator; manifest reconciled; all nine capture SHA-256 references verified; 268-row corpus inspected and all five referenced slugs exist. No canonical data or application files changed.
- **Senior adjudication:** NKDA first-party site confirms the existing `newtown-kolkata-development-authority` corpus candidate is the same named authority despite spacing. Additional first-party route evidence was found for several destinations whose junior fetch attempts failed; the original failures remain unresolved/non-negative. Employer, publisher, application portal and exam-conducting authority remain distinct.
- **Decision:** ACCEPTED_WITH_QUALIFICATIONS for the 18 direct IGOD E051 entries only. Original CSV/captures/report remain an immutable submission snapshot; `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md` is the controlling senior supplement. No canonical row, host, alias, source-family, reader or exam-conducting assignment is changed.
- **Merge:** PR #5 CLOSED / MERGED at `56d85cd127a41dfea307d94be6c065db01cd7056`. Senior comment [#7189554354](https://github.com/eduapexia-hub/apexia/pull/5#issuecomment-7189554354). PR #1 remains OPEN / UNMERGED and the audit branch is unchanged.
- **Qualifications:** 12 fetch-tool errors remain in the original manifest; Veterinary Council remains unlinked; date/time and raw-capture limitations remain explicit; no post-merge Cloudflare check or production deployment is claimed.
- **Status:** ACTIVE for future source reconciliation; B1 remains OPEN; B0 remains BLOCKED; M5 remains OPEN / NOT ACCEPTED; M6 remains CLOSED.


## D-PC-021 — B0 original 214-authority crosswalk not recovered; preserve blocker

- **Date:** 2026-11-26
- **Scope:** B0 recovery investigation; historical `data/authorities.json` (214 parser records) and associated crosswalk/reconciliation/adjudication artifacts.
- **Evidence:** `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`; current development tree and 18 other reachable branch trees inspected; all untruncated; path-history queries returned zero commits for the missing source/crosswalk paths on five key refs; Library M5 progress report says its separate `jobs/m5-readers` recovery chain was local/unpushed and original .git/bundles/reflogs were absent.
- **Surviving evidence:** 268-row current authority JSON without parser field; 145-host historical P4 snapshot; 62-row P4-derived assignment CSV with 62 matching authority slugs but no authority_id/corpus_id and reconstructed family values. These populations are not interchangeable.
- **Decision:** Do not fabricate or promote a replacement 214-authority crosswalk. Keep B0 BLOCKED until the original source/provenance is recovered or the owner explicitly approves a separately labelled replacement with row-level evidence, conflict decisions and reversal paths.
- **Nuance:** The M5_PROGRESS_REPORT's Option B is a labelled 62-assignment reconstruction and does not recover or replace the 214-authority parser crosswalk.
- **Impact:** B2 global reconciliation remains open; B1 source discovery can proceed independently. No canonical data or family assignments changed.


## D-PC-022 — Record B1 university directory discovery as evidence only

- **Date:** 2026-11-26
- **Source:** WBSCHE official universities directory, `https://wbsche.wb.gov.in/universities`, a statutory body under the Department of Higher Education, Government of West Bengal.
- **Finding:** WBSCHE lists 31 State Universities, matching the 31 `state university` records in the current 268-row authority corpus. Twenty-eight records have no current `source_url`; three already have one. The directory provides a linked website candidate for all 31.
- **Senior evidence:** `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md` records all 31 links, existing URLs, recruitment-route evidence, domain discrepancies and retrieval limitations.
- **Critical source-integrity decision:** do not use WBSCHE's `rrgu.org` link; it currently serves unrelated spam-like content. The existing `ranirashmonigreenuniversity.ac.in` site is the current first-party candidate. Keep Jadavpur and Darjeeling domain mismatches unresolved; Hindi University legacy/current cross-link is recorded.
- **Disposition:** B1 batch accepted as discovery evidence only. No canonical `source_url`, host, alias, role, family or exam-conducting field changed. Employer/publisher is not the same as competitive-exam conducting authority.
- **Next:** six universities under departmental purview; keep private/deemed populations separate. B1 remains IN_PROGRESS; B0 remains BLOCKED; B2 remains OPEN.


## D-PC-023 — Record six departmental universities and M5-FA-023 identity conflict

- **Date:** 2026-11-26
- **Source:** WBSCHE official universities directory and first-party university recruitment/source pages.
- **B1 finding:** six universities under departmental purview (BCKV, WBUAFS, WBNUJS, UBKV, WBUHS, Aliah) are absent from the current 268-row authority corpus. First-party recruitment routes are verified or partially verified for all six; domain/retrieval qualifications are documented in B1 Batch 02.
- **B2 finding:** `M5-FA-023` maps `msduniv.ac.in` to a MAKAUT-labelled record, but an official Murshidabad University PDF hosted on that domain identifies Murshidabad University. The 268-row corpus separately has `makaut` and `murshidabad-university` records with no source URLs/hosts. MAKAUT's first-party website is `makautwb.ac.in`.
- **Decision:** record as HIGH-CONFIDENCE IDENTITY/HOST MISMATCH CANDIDATE. Preserve the current canonical and P4 values; do not reassign M5-FA-023, alter source family or edit authority data until B0 provenance and B2 row-level adjudication are complete.
- **Correction:** the 62-row CSV's 62 slug matches are syntactic only, not validated real-world identity matches. B0 recovery audit now contains an addendum clarifying M5-FA-023.
- **Evidence:** `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`; `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.


## D-PC-024 — Accept recovered historical 214-row parser baseline; close B0 source-recovery blocker with qualifications

- **Date:** 2026-11-27.
- **Authority:** Senior independent review of `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`; exact current development baseline `dc34a04ebebd4bb651974a77edcc022ad2509623` was read before opening the senior review branch.
- **Recovered source:** `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/authorities.json` plus its generator, source seeds, name-resolution data, measured universe, source-routing and corpus manifests. It contains 214 rows with historical parser values custom=101, nic=91 and s3waas=22.
- **Independent reconciliation:** 214/214 unique hosts and slugs; exact 214/214 match against current `origin=corpus` records on host, slug, name, recovered `entry` vs current `source_url`, and lifecycle status. Fourteen core files independently SHA-256 matched the recovery source manifest.
- **Integrity qualification:** the original 443 MB workspace ZIP was not included; its archive hash and CRC result remain claims in the source manifest. The 14 core extracted files have independently verified per-file hashes; the generator replay has not been rerun by senior.
- **Decision:** ACCEPTED_WITH_QUALIFICATIONS for the historical source-recovery deliverable. B0's prior BLOCKED state due to missing historical artifact is closed; B0 status is COMPLETED WITH QUALIFICATIONS. The recovered file is immutable evidence only and is not copied into current canonical `authorities.json`.
- **Explicit residuals:** CF-M5-07 remains OPEN for 13 family + 2 listing decisions; 19 literal old-parser/M5-family differences are a separate taxonomy-comparison denominator; seven historical public labels differ from present canonical labels; M5-FA-023 remains a high-priority identity conflict; only 62 P4-derived M5 assignment rows have detailed later reader-family assignments. Do not infer families for the other 152 historic hosts. G-02 remains FAIL, B2 remains OPEN and B6 remains PARTIAL.
- **54-row audit:** accepted as a separate audit exactly reconciling to 54 non-corpus current records. It is not a 54-site verification; 31 named-no-URL rows and 19 UDMA directory-membership rows remain unverified as standalone sites.
- **B1:** 25 new exact-host evidence candidates accepted for discovery only (22 district judiciary, two special courts, one WBKVIB). No canonical additions. B1 remains IN_PROGRESS.
- **B5:** 21 syllabus-source rows accepted as starter leads only; B5 remains OPEN.
- **AB0/BB0:** preserve as research/design proposals only; no code/data integration, execution, deployment, schema or persistence change.
- **Missing CAG files:** still absent, with exact names unknown; no substitutes.
- **Supersession:** this decision supersedes only the old B0 BLOCKED status in D-PC-017/D-PC-021 because the historical 214 source is now recovered. It does not supersede their safety rules against inferring families, changing canonical data or force-matching 268/145/62 populations.
- **Evidence:** `docs/project-control/evidence/B0-RECOVERED-HISTORICAL-BASELINE/SENIOR_REVIEW.md`; `docs/project-control/evidence/B1-SOURCE-UNIVERSE-ADDITIONS/JUDICIARY-WBKVIB-2026-11-24.md`; `docs/project-control/evidence/B5-SYLLABUS-SOURCE-STARTER/2026-11-24-public-source-starter.md`; Senior Session 18 report.
- **No implementation change:** no canonical data, family, route, reader, app, database, migration, Cloudflare or production changes.


## D-PC-025 — B1 evidence-stage completion with R1 kept partial/open

- **Date:** 2026-11-27
- **Decision owner:** Senior project controller (evidence disposition only; owner scope approval not assumed)
- **Decision:** Accept the completion of B1.1–B1.6 as evidence-consolidation and route-discovery deliverables. Keep B1/R1 status PARTIAL / OPEN and PC-B-001 OPEN because the IGOD static category pages expose 26 fewer named rows than their published counts, P&RD lower-tier selectors are not enumerated, Finance's PSU list is non-exhaustive, and 186 primary plus 44 secondary identity crosswalks remain open. Keep PC-B-005 OPEN until the owner decides central-government scope.
- **Controls:** No canonical authority JSON additions/edits, no application code, no database/migration or deployment. Four PEIR minority-share JVs remain outside the State-owned PSU count. Six winding-up SPSEs are excluded from active recruiter count.
- **Evidence:** B1.6 master ledger, gap register, shared route map, PSU/SPSE matrix and Session 21 report.
- **Rationale:** Do not misrepresent source-observation counts as unique employers or claim exhaustive coverage when known source-index and scope gaps remain.


## D-PC-026 — Owner-authorised B1 evidence-phase seal with qualifications

- **Date:** 2026-11-27
- **Decision authority:** Owner instruction in the current session, following request for a thorough audit of all B1.1–B1.6 subsections and formal closure before B2.
- **Decision:** Formally seal the bounded B1.1–B1.6 evidence phase as **COMPLETE WITH QUALIFICATIONS**. Accept the deliverables as a coherent, provenance-backed evidence package: 154 prior observations; 232 primary official-index candidates; 105 secondary IGOD observations; 15 shared recruitment-route observations; 40 PSU/SPSE route observations; 232-row first-pass crosswalk; 24-row alias/shared-host/non-merge register; 495-row master source-observation ledger; and 13-row known-gap register. Include Session 23 corrections to the J-SOURCE-001 row shape, source-evidence pointers, UDMA cross-index provenance, Panchayat denominators and project-control CSV shape.
- **Qualification / non-waiver:** This decision closes the B1 evidence phase only. It does not claim an exhaustive West Bengal source universe and does not waive PC-B-001 or PC-B-005. The 26 unexposed IGOD rows, incomplete P&RD hierarchy, non-exhaustive PSU list, unmatched identity observations and central-government scope decision remain open. G-01 remains NOT PASSED.
- **Next-workstream boundary:** B2 is the next dependent workstream but remains OPEN / NOT STARTED. This decision does not authorise B2 execution in this session, canonical data changes, application changes, database/migration writes, deployment, M5 acceptance or M6.
- **Integration authority:** PR #9 was merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07 after the owner-authorised exact-head check (reviewed PR head 874c0e6d0d4d897c3da769c9d2e791cc2dfa858b). The diff contained no application/canonical-data paths. GitHub rejected an APPROVE review from the PR author account (self-approval is disallowed); no review threads existed, and the owner explicitly authorised integration.
- **Evidence:** B1.1–B1.6 ledger package; Session 21/22 reports; Senior Session 23 closeout report; normalized J-SOURCE-001 derivative; updated project-control records.

## D-PC-028 — Correct B2 route-difference normalization count

- **Date:** 2026-11-27
- **Authority:** Senior independent audit of the existing 44-row B2 discrepancy register.
- **Finding:** The 44 route-difference rows normalize to 36 different, 1 equivalent and 7 missing-current-route. Independent normalization matched the register status for 44/44. Session 24's '43 normalized' summary is wrong and superseded.
- **Decision:** Report 36 normalized differences, 1 equivalent route pair and 7 unavailable comparisons. Keep missing routes separate; route deltas do not prove defects.
- **Evidence:** `B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv`; `B2-CONFLICT-020`.
- **Status:** VERIFIED.

## D-PC-029 — Preserve five multi-match B1 candidate host relationships

- **Date:** 2026-11-27
- **Authority:** Senior independent candidate-to-canonical association analysis and targeted first-party source rechecks.
- **Finding:** 46 unique matched B1 candidate IDs create 51 canonical associations; five candidates map to two canonical records each (two exact-name, three curated alias).
- **Decision:** Do not count these as five new authorities and do not automatically merge the ten host records. Resolve entity/host/route role separately; retain all evidence and use reversible merges only after official host/link/redirect proof.
- **Evidence:** `B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv`; `B2_CONFLICT_REGISTER_INDEPENDENT.csv`; B1.5 candidate crosswalk.
- **Status:** ACTIVE — four relationships source-rechecked with qualifications; WBTDCL remains open.

## D-PC-030 — B2 final closeout audit does not grant acceptance

- **Date:** 2026-11-27
- **Authority:** Senior B2 final independent audit; owner authorised continuation, not an exception waiver or M5 acceptance.
- **Finding:** Twenty B2 CSVs / 1,756 rows passed independent shape/key/cross-register checks. Original 13-family + 2-listing dispute IDs/definitions remain unrecovered; legal identity, host, route and family adjudication is incomplete.
- **Decision:** Complete the B2 closeout package and residual register, but withhold formal B2 acceptance. Keep B2 IN_PROGRESS / NOT ACCEPTED, G-02/CF-M5-07 FAIL/OPEN, M5 NOT ACCEPTED and B3 blocked. No residual exception is owner-accepted. No canonical/application/reader/DB/deployment change.
- **Evidence:** B2 Session 28 acceptance report, residual register and validation results/script.
- **Status:** ACTIVE; owner review required.


## D-PC-032 — Session 29 evidence recheck and post-edit integrity result

- **Date:** 2026-11-28
- **Authority:** Owner authorised B2 continuation only; no waiver or canonical-data change approval.
- **Finding:** Current official-source rechecks confirmed the MAKAUT/Murshidabad mismatch and refined four alias/portal dispositions. A fresh quote-aware audit of all 20 B2 CSVs after Session 29 edits passed expected row counts, widths, nonblank unique keys and the previously specified cross-register comparisons (1,756 rows; zero failures).
- **Decision:** Retain evidence-level updates and report the exact audit method/result. Do not change canonical authorities, assignments, routes or families without the required separate owner approval. Keep B2 IN_PROGRESS / NOT ACCEPTED; B3 blocked.
- **Evidence:** `B2_SESSION29_SOURCE_RECHECK.md`; `B2_SESSION29_POST_EDIT_CSV_VALIDATION.md`; commits `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36` and `a816ec055fc4503321784de80240a43f15cc49cb`.
- **Status:** ACTIVE.


## D-PC-033 — Session 30 row-level family/route disposition without historical-scope substitution

- **Date:** 2026-11-28
- **Authority:** Owner authorised B2 continuation only; no canonical-change or exception waiver.
- **Decision:** Create separate evidence-only registers for the 19 literal historical-parser/M5-family differences and 44 historical-entry/P4 route differences. Preserve each original row ID/value and mark unresolved/blocked evidence explicitly. Do not map these populations to the historical 13 family + 2 listing disputes.
- **Findings:** 19 family rows: 4 observed WordPress HTML profiles (not WordPress REST reader acceptance), 1 robots blocked, 1 wrong route scope, 1 document archive, 1 robots timeout, 11 P4 label-only. 44 route rows: 28 P4 candidates not fetched, 16 qualified evidence-specific states. Historical 13+2 IDs remain unrecovered; B0 binary workbooks/ZIPs remain unparsed leads.
- **Canonical policy:** No canonical, assignment, route or family values changed. M5-FA-023 correction remains separately owner-approval gated.
- **Evidence:** `B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION30.csv`, `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv`, `B2_SESSION30_HISTORICAL_13_2_RECOVERY_AND_ROW_LEVEL_ADJUDICATION.md`.
- **Status:** ACTIVE; does not close CF-M5-07/G-02 or accept B2.


## D-PC-034 — Accept and selectively integrate B2-A; preserve B2-G/H and M5 gates

- **Date:** 2026-11-28
- **Authority:** Senior independent review under ApexJobMasterGPT.md v2.0 and the B2-A task packet; owner retains final M5 and consequential merge authority.
- **Reviewed submission:** `work/junior-b2-B2-A-session49-recovery-2026-11-28@2e23d9ee3faec06302bda059e46ecfc0c2c2fc34`.
- **Decision:** ACCEPTED WITH QUALIFICATIONS for B2-A task deliverable only. Senior selectively integrated the five allowlisted artifacts into `senior/m5-b2-identity-reconciliation-2026-11-27` under PR #10; no whole-branch merge.
- **Evidence:** `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SENIOR_REVIEW_AND_B2A_SEAL.md`; Session49 route overlay independent structural/key/path audit; 24-row inventory; 14-row gap matrix; Session52 report.
- **Qualifications:** contemporaneous Session49 report absent; R-001/R-002 remain blocked; R-003 not adjudicated; R-005 qualified; R-010/R-011 open; R-022 partial. Historical CI does not validate new B2-A files; no application/security/runtime/deployment test was claimed.
- **Integration boundary:** PR #10 remains OPEN / DRAFT / UNMERGED. The junior branch is not PR #10 head. B2-A selective integration is not B2-H final integration/seal.
- **B2-G:** must be a read-only independent audit by a reviewer who did not author/materially implement B2-A–F; identity/conflict declaration, exact frozen SHA, complete evidence review, stable findings and closure proof required.
- **B2-H:** requires B2-G PASS, complete PR #10 review and explicit owner authorisation for consequential merge/seal. B2 seal is separate from M5 acceptance.
- **Unchanged status:** B2 IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.


## D-PC-035 — Authorise B2-B bounded evidence collection; reserve adjudication to senior

- **Date:** 2026-11-28 (Asia/Kolkata).
- **Authority:** Senior project controller under ApexJobMasterGPT.md v2.0 and the accepted B2-A inventory; owner instruction authorises senior preparation and junior task activation.
- **Decision:** B2-B is READY for isolated source-first identity/family evidence collection only. It is not an acceptance of B2, G-02, CF-M5-07 or M5.
- **Task:** `B2-B — Source-first identity and family evidence reconciliation`; exact task packet in `docs/project-control/JUNIOR_TASKS.md`.
- **Base:** `senior/m5-b2-identity-reconciliation-2026-11-27@3e5aa0eb21b86bd83d446639e23577bb4e14a5d4`.
- **Junior branch:** `work/junior-b2-B2-B-identity-family-evidence-2026-11-28`, created from the exact base SHA.
- **Scope:** Evidence dossier for 268 canonical identities, 145 P4 readiness hosts, 62 assignments and 19 literal family differences. The original 13 family + 2 listing disputes and 54 non-corpus source-review population remain separate.
- **Reserved authority:** Junior may collect/compare primary evidence and recommend questions; senior alone adjudicates identity/family/alias/route/reader assignments and controls integration. No canonical, family, reader, route, assignment, architecture, DB, security or deployment edits.
- **Local working tree:** Junior's prior B2-A working tree is not observable through GitHub. Preserve and reconcile all staged, unstaged and untracked changes before branch switch; no destructive cleanup.
- **Integration:** Existing PR #10 only, by senior selective integration after independent review. Junior branch is not PR #10 head; no second PR, merge, retarget, deployment or force update.
- **Separate gates:** B2-A remains ACCEPTED WITH QUALIFICATIONS; B2 remains IN_PROGRESS / NOT ACCEPTED; B2-G remains blocked until A–F are accepted/frozen and an independent reviewer is appointed; B2-H remains blocked until G PASS and owner authorisation; M5 remains NOT ACCEPTED.
- **Evidence limitation:** PR #10 issue state was retrieved as OPEN, but the connector did not expose live head/base/draft fields. Current PR metadata must be independently rechecked before integration.
- **Status:** ACTIVE; B2-B task readiness only.


## D-PC-036 — Owner direction: retire junior execution; senior-only B2-B

- **Date:** 2026-11-28 (Asia/Kolkata).
- **Authority:** Explicit owner instruction in chat.
- **Decision:** No further junior agents, junior branches or junior approval dependencies are to be used. The senior is the sole developer and project controller unless the owner explicitly reverses this direction. Historical junior records/branches are retained, not deleted, for auditability.
- **B2-B execution:** Senior executed directly on `senior/m5-b2-identity-reconciliation-2026-11-27` under existing PR #10. No junior branch was used.
- **Disposition:** B2-B ACCEPTED WITH QUALIFICATIONS as an evidence dossier only. Structural row coverage is 268 identities, 145 P4 hosts, 62 assignments and 19 literal family differences; 184 source-reference manifest entries. The 214 historic corpus rows remain continuity-only for current legal identity; 54 non-corpus reviews retain prior-evidence qualifications; original 13+2 dispute IDs/definitions remain unrecovered; all-row fresh external verification and independent SHA-256 computation were not completed.
- **Prohibited inference:** This does not accept B2, pass G-02, close CF-M5-07, pass B2-G, authorise B2-H/merge, or accept M5. M5-FA-023 remains a high-priority unresolved identity/host conflict.
- **Next:** Stop after B2-B and report to owner. Do not start B2-C until owner is updated and gives the next instruction.


## D-PC-037 — Owner authorises senior-only B2-C execution

- **Date:** 2026-11-28 (Asia/Kolkata).
- **Authority:** Explicit owner instruction in chat after the senior-only B2-B handoff.
- **Decision:** Begin B2-C (route, pagination and lifecycle reconciliation) directly as the sole senior developer/controller on the active B2 branch and existing PR #10. No junior agent, junior branch, junior token or junior approval dependency.
- **Scope:** Establish and reconcile the 44-row route discrepancy population, permitted source evidence, pagination/terminal-state observations and recruitment lifecycle. B2-D/E/F/G/H remain separate work packages.
- **Controls:** Preserve the Session30 baseline and Session49 overlay; retain 19 family differences, original 13 family disputes and original 2 listing disputes as separate populations. Robots unknown/denied/tool errors fail closed; no bypass, URL reconstruction, cross-origin redirect, canonical/assignment change, deployment or production action without separate authority.
- **Initial disposition:** B2-C IN_PROGRESS. The 44-row register and offline integrity workflow are committed; exact-SHA run 46148577338 PASS. Route correctness, current external evidence, lifecycle and pagination closure remain open. This does not accept B2, pass G-02, close CF-M5-07, authorise B2-H or accept M5.
- **Status:** ACTIVE.


## D-PC-038 — B2-D evidence-integrity disposition and recovered historical 214 register

- **Date:** 2026-11-28 (Asia/Kolkata).
- **Authority:** Senior project controller applying the owner-approved senior-only execution model; no owner exception or scope substitution is granted.
- **Decision:** Accept the recovered historical 214 parser register as a source-recovery fact with qualifications. The JSON and derived CSV contain 214 unique rows; the JSON SHA-256 matches the recorded reproduction hash; JSON/CSV key fields and current origin=corpus slug/host cohort match 214/214; B2-B host/name/source-URL comparisons match 214/214. This supersedes older “214 register missing” notes only for the coarse historical parser register.
- **Qualification:** all 214 current legal-identity statuses remain UNVERIFIED. Coarse parser labels custom/nic/s3waas do not establish detailed P4/M5 family mapping, runnable reader profiles or legal identity. The immutable audit dossier is not edited.
- **B2-D bounded result:** 54/54 source-review record integrity verified, 183 recorded HTTP(S) references across 72 hosts, 53 exact keys plus one explicit Kalyani mapping, eight focused tests PASS in Actions run 46153820568 on candidate SHA 9b0c26bd1c3da0836cdaf93c8bad01b3fcc72c1f. The 183 URLs are historical Session31–37 references, not 183 new live checks.
- **Not accepted:** original 13 family + 2 listing dispute IDs/definitions/compared values/decisions remain unrecovered; family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json remain absent. R-001/R-002 remain BLOCKED. No owner-approved replacement method exists.
- **Non-changes:** no canonical, assignment, host, URL, reader, route, application, database, migration, security, deployment or production changes.
- **Status:** B2-D IN_PROGRESS / BLOCKED / NOT ACCEPTED; B2 overall IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.


## D-PC-039 — Owner-approved B2-D bounded replacement recovery-disposition method

- **Date:** 2026-11-28 (Asia/Kolkata).
- **Authority:** Explicit owner approval in chat: “Option 2 plz.”
- **Decision:** Implement a bounded replacement recovery/disposition method for the unavailable original 13 family + 2 listing dispute records. New IDs are B2D-RF-001–013 and B2D-RL-001–002. They record only that original row-level evidence is not recovered in the preserved evidence set; original IDs/definitions/compared values/source pointers/individual decisions remain NOT_RECOVERED or UNKNOWN.
- **Non-substitution:** The replacement records are not mapped to the separate 19 family or 44 route discrepancy populations, nor to 214 historical parser rows, 62 P4-derived assignments, 54 non-corpus reviews or 268 canonical identities.
- **Acceptance effect:** B2-D is COMPLETE_WITH_QUALIFICATIONS as a bounded evidence/recovery-disposition deliverable only. R-001/R-002 remain open as substantive historical-source/content limitations; R-003 remains NOT_ADJUDICATED; R-005 remains SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS. No waiver of G-02/CF-M5-07/B2/M5.
- **Validation:** Actions run 46155561898 PASS on exact candidate SHA 7b9d5a6b3a436f0b25f6ebbee6491bbe317393cf; existing B2-D tests 8/8 and replacement tests 5/5 PASS; replacement population 15/15.
- **Scope boundary:** B2-E remains NOT STARTED and is not begun by this decision. B2-F/G/H remain separately gated. No canonical, assignment, host, URL, reader, route, application, database, migration, security, deployment or production changes.
- **Status:** ACTIVE as a carry-forward risk/acceptance method; B2-D COMPLETE_WITH_QUALIFICATIONS; B2 overall NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.


## D-PC-037 — Owner-directed B2-F start with read-only/non-production boundary

- **Date:** 2026-11-28
- **Authority:** Owner instruction in the current session: start B2-F only and do not proceed to B2-G.
- **Decision:** Begin B2-F runtime/deployment acceptance. This authorises bounded repository investigation and non-production validation on the existing PR #10 path. It does not authorise production deployment, live database writes, schema/migration changes, RLS/auth/permission changes, secret actions or destructive operations.
- **Status:** ACTIVE — B2-F IN_PROGRESS / BLOCKED pending actual environment evidence. B2-G/H remain NOT STARTED.

## D-PC-038 — Keep completed B2-E validator separate from later B2-F scope

- **Date:** 2026-11-28
- **Reason:** B2-E's strict whole-PR allowlist rejected B2-F files on the shared PR before running regression tests. This is a scope-boundary rejection, not a B2-E code regression.
- **Decision:** Preserve B2-E exact-SHA PASS evidence and make its workflow manual-only on the active branch. B2-F has its own static-export workflow. Any future B2-E revalidation must use a separately scoped candidate and explicit review; do not weaken the B2-E allowlist.


## D-PC-040 — B2-F security remediation remains validation-only pending production recovery and approval (2026-11-28)

Senior decision: keep all schema/security candidate changes in the isolated Free validation project. Do not apply production ACL/RLS/view/function/default-privilege/Auth changes until the exact SQL is reviewed, impact is documented, a full backup/recovery path is proven and the owner explicitly approves the production change set. The owner's broad request to complete B2-F authorised staging work, not a waiver of the master protocol's production gate. The validation project is not production and its PASS results do not close production findings.

## D-PC-041 — Do not invent Stage1/Stage2 persistence contract (2026-11-28)

Senior decision: Stage1/Stage2 remain in-memory until the owner approves a concrete persistence contract. No table, field mapping, write path or read-back test is to be invented from the current job schema. The checked-in Stage2 reconciliation record remains the controlling evidence; no Stage1/Stage2 data was written in Session 69.
