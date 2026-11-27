# Apexia Jobs — Senior Session 24: B2 identity reconciliation baseline and discrepancy audit

- **Session ID:** 2026-11-27-24
- **Date/timezone:** 27 November 2026, Asia/Kolkata
- **Role:** Senior project controller / lead developer / identity reconciliation auditor
- **Owner instruction:** continue B2 only; no junior involvement; stop before B3
- **Repository:** eduapexia-hub/apexia
- **Development base:** jobs/m5-primary-recovery @ 271595d05963fc1414fd3edf3afd3d057475b30e
- **Evidence branch:** senior/m5-b2-identity-reconciliation-2026-11-27
- **PR:** #10 (draft, evidence/control only)

## 1. Scope and safety
B2 was activated after the owner expressly authorised senior-only continuation. This session established a reproducible structural baseline across canonical authority identities, recovered historical parser records and the P4-derived M5 assignments. It did not change canonical data or application state. B3 was not started; M6 remains closed.

## 2. Source populations recovered and independently parsed
- Current `public/data/jobs/authorities.json`: 268 records (214 origin=corpus, 40 named-no-URL, 14 research-added).
- Recovered historical parser register: 214 records.
- Current inspected `docs/m5/evidence/register_source/P4_PARSE_READINESS.md`: 62 host entries, not 145. The current P4-derived `M5_FAMILY_ASSIGNMENTS.csv` is 62 rows. A distinct 145-host population was not located in this snapshot and must not be assumed equivalent.
- B1 candidate identity crosswalk: 232 rows.
- B0 non-corpus audit: 54 rows.
- B1 source observation ledger: 495 rows (observations, not websites).

## 3. Structural reconciliation metrics
- 214/214 historic rows join to current corpus by slug.
- Exact equality for canonical/historic host, name, entry/source_url and lifecycle status: 214/214 each.
- 62/62 assignment rows join to canonical by slug.
- 62/62 P4 assignment hosts match canonical hosts and 62/62 match historical hosts.
- 19/62 literal legacy-parser vs M5-family differences.
- 44/62 literal historic entry vs P4 listing URL differences; 43 remain different after simple protocol/www/trailing-slash normalization.
- Seven historic/current public-label differences in the 214 corpus.
- Current 268 records have 50 missing hosts and 42 missing source URLs.
- Current snapshot has no duplicate normalized hosts and one duplicate normalized-name group (two WBBPE legacy-domain records).
- B1 crosswalk: 31 exact matches, 15 curated aliases, 186 unmatched; unresolved is not equivalent to a new legal entity.

## 4. Artifacts added / updated
- `B2_CANONICAL_268_STRUCTURAL_AUDIT.csv` — 268-row record-level comparisons, including historic values, P4/M5 assignment fields and identity caveat.
- `B2_P4_62_ASSIGNMENT_CROSSWALK.csv` — enriched 62-row assignment-to-canonical/historical crosswalk.
- `B2_DISCREPANCY_REGISTER.csv` — 19 parser taxonomy differences, 44 route deltas and 7 historic/current public-label differences (70 rows).
- `README.md` — scope, counts, interpretation, source leads and next work.

## 5. Seven public-label deltas — evidence leads
- WBPSC legacy host: official migration notice identifies `psc.wb.gov.in` as current and says `wbpsc.gov.in` no longer exists.
- WBBPE old domains: Board notice states `wbbpe.org` and `wbbprimaryeducation.org` to be discontinued from 26 May 2025 and replaced by `wbbpe.wb.gov.in`. `wbbeprimary.org` remains an additional alternate record and needs route-specific linkage.
- Old WBSSC site: current commission route references `old.westbengalssc.com` for a particular examination cycle, so a blanket lifecycle label is inappropriate.
- `wbmsc.com`: first-party site identifies the West Bengal Madrasah Service Commission. Keep it distinct from the Municipal Service Commission and Medical Services Corporation acronym collisions.
- `hmcgov.in`: historical Howrah Municipal Corporation site; current Howrah district/UDMA pages link to `myhmc.in`. More direct redirect and notice-route evidence is still needed.
Official-source URLs are included in the B2 README and discrepancy register; source evidence is time-bounded.

## 6. Discrepancy definitions and limitations
- The 19 parser-family differences are a literal comparison of historic parser values to M5 family values. They are not automatically defects; broad legacy parser labels and modern reader families differ in taxonomy.
- The 13 family + 2 listing adjudications remain a separate carry-forward denominator. Their original row IDs/definitions were not located in the inspected project-control files. Do not map them to the 19/44 groups without provenance.
- The 44 route differences compare historic entry/root URLs to P4-derived listing URLs; they include intentional listing routes, blank routes caused by truncation/robots or scope rejection, and other differences. Route deltas are not automatically wrong.
- Public-label comparison was made against the canonical catalogue, not the P4 assignment CSV (which does not contain a public-label field).

## 7. High-priority unresolved identity conflict
M5-FA-023 still maps `msduniv.ac.in` to a MAKAUT-labelled record despite official Murshidabad University evidence on that host. MAKAUT's first-party host is `makautwb.ac.in`. The evidence report remains open; no canonical/assignment change was made.

## 8. Validation
- Source CSVs were parsed independently in-session and row populations reconciled.
- Generated baseline CSVs contain 268 and 62 rows respectively.
- Discrepancy register population: 70 records (19 + 44 + 7), stable IDs retained for assignment/history references.
- No canonical data, P4 assignment, application source, reader/parser, DB/schema/migration, security, Cloudflare or production changes.
- No app build, unit/integration tests or deployment claimed (documentation/evidence-only).
- No junior task or junior involvement.

## 9. Git integration
- Created senior evidence branch from exact verified development HEAD `271595d05963fc1414fd3edf3afd3d057475b30e`.
- Added/updated three baseline artifacts and discrepancy register.
- Draft PR #10 opened: https://github.com/eduapexia-hub/apexia/pull/10
- PR #10 targets `jobs/m5-primary-recovery`, remains DRAFT and unmerged. Head SHA will be re-read during later B2 verification.

## 10. Next senior-only B2 work
1. Continue official-source investigation and adjudicate the seven label deltas with route/lifecycle-specific evidence and reversal paths.
2. Resolve or formally retain M5-FA-023 with a documented authority-host-route disposition.
3. Recover the original row IDs/definitions for the 13 family + 2 listing decisions.
4. Work through remaining 50 hostless / 42 URL-less canonical rows using B1 candidate evidence and official source directories, prioritising identity confidence.
5. Reconcile shared-host, alias, vendor, application and non-merge groups; do not collapse legal entities.
6. Determine whether the referenced 145-host population is a separate snapshot; current checked P4 file is 62 rows.
7. Run independent integrity checks on the evolving registers, update project controls and session report before further writes.

**Stop point:** B2 is active and incomplete. B3 was not started.


## Data-count correction addendum (same session, after recovery-file cross-check)
The earlier session text incorrectly stated that the 145-host P4 population was not located. A direct inspection of the recovered P4 readiness snapshot shows **145 hosts checked**, comprising 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. The current 62-row M5 assignment register is the parseable subset, not the total readiness population. This correction supersedes the erroneous 145-vs-62 statement elsewhere in this report. The population and per-host status are retained as distinct; the other 83 states are not reader assignments.


## Public-label source adjudication progress
Added `B2_PUBLIC_LABEL_ADJUDICATION.csv` (7 rows) with source URLs, evidence statuses, recommended dispositions, confidence and reversal conditions. Initial outcomes: WBPSC migration and two WBBPE legacy-host discontinuation cases are source-verified; WBMSC current host is first-party verified but merger/successor semantics remain unresolved; old WBSSC is exam-cycle-specific; HMC old/current host relationship is partially verified; `wbbeprimary.org` is unverified because it is not named in the Board's discontinuation notice. No canonical label, status, host or URL changes were made.


## Hostless-record crosswalk progress
Created `B2_HOSTLESS_50_RECONCILIATION.csv` for all 50 canonical hostless records. 20 match B1.3 candidate rows through exact normalized-name crosswalks; 30 have no B1 crosswalk match. The 20 exact name matches remain host/identity-unverified and are not promoted; candidate evidence is qualified as shared UDMA/WBMSC route or official directory lead, not proof of an individual website or vacancy. No canonical additions or edits.


## Hostless 50-row crosswalk added
Added `B2_HOSTLESS_50_RECONCILIATION.csv`: 50 canonical hostless records; 20 have exact-normalized-name crosswalk links to B1.3 candidates, 30 have no crosswalk match. Candidate evidence is not proof of a host or legal identity; no canonical records were changed. The README, work register, current state, session log, evidence index and PR description now include this artifact.


## Official university directory mapping and MAKAUT conflict follow-up
Added `B2_HOSTLESS_28_UNIVERSITY_HOST_MAP.csv`, a 28-row mapping of hostless canonical universities to website hosts linked from WBSCHE's official directory. Updated the 50-row hostless register to integrate it. Structural validation: 50 unique hostless slugs, 28 official-directory host candidates, 20 separate B1.3 candidate-name matches, and 2 identities with neither mapping (High Court/district judiciary route; WBPHIDCL). The 28 hosts are directory-linked candidates; recruitment routes and full first-party verification remain pending.
Added a B2 evidence addendum to Conflict 001: official WBSCHE directory lists MAKAUT at `makautwb.ac.in` and Murshidabad University at `murshidabaduniversity.ac.in`; MAKAUT's first-party careers route `/page.php?id=211` confirms recruiting notices. Recommended mapping keeps `msduniv.ac.in` away from MAKAUT and as a Murshidabad legacy/alternate candidate, with direct Murshidabad recapture pending. No canonical/assignment edit.


## University recruitment route research progress
Added `B2_UNIVERSITY_RECRUITMENT_ROUTE_REGISTER.csv` for the 28 hostless universities, with exact directory-linked host candidates, route URL, evidence status and notes. After population correction (Rabindra Bharati is not hostless; Kanyashree is), 13 first-party recruitment/career/notice routes are verified, 1 Burdwan employment route is partially verified, and 13 recruitment-route items remain open, plus one separate Hindi University domain/content integrity concern. The route links were integrated into the host map and 50-row hostless crosswalk. This is discovery evidence only; not exhaustive capture/pagination or recruitment-role adjudication. Hindi University is flagged for domain/content integrity concerns rather than used as a recruitment source.


## Shared municipal recruitment route and acronym-collision finding
Created `B2_SHARED_MUNICIPAL_ROUTE_22.csv` (all 21 UDMA-listed Development Authorities + Chandannagore Municipal Corporation) and `CONFLICT-002-WBMSC-ACRONYM-COLLISION.md`. Primary-source UDMA Order 127(Law), 03-03-2025 and the WBMSC Act §7 establish shared statutory route for prescribed direct-recruitment scope, subject to §7(3) exclusions. UDMA is the requisition channel for DAs/Municipal Corporations; DLB for municipalities/NAAs. Advertisement No. 02/2026 specifically names 13 of the 21 DAs; eight remain covered by legal scope but have no specific ad identified in this pass. Key acronym/domain correction: three distinct bodies—Municipal Service Commission (`mscwb.org` / advertised `www.mscwb.org`), Medical Services Corporation (`wbmsc.gov.in`) and Madrasah Service Commission (`wbmsc.com`). Municipal Commission's application portal is `mscwbonline.applythrunet.co.in`; direct site/alias capture remains pending. This route evidence is not a canonical host assignment.


## Shared-route population validation addendum
Independent parsing confirms the 22-row route register covers all 21 DAs + Chandannagore. Advertisement No. 02 names 13/21 DAs; eight not named: Asansol Durgapur, Birsingha, Digha Sankarpur, Haldia, Kolkata Metropolitan Development Authority, Midnapore Kharagpur, Newtown Kolkata and Siliguri Jalpaiguri. Six are hostless and two have canonical hosts. Shared statutory route remains supported for prescribed scope; specific vacancies are not claimed for those eight. Alias spellings are retained.


## Shared route population correction
The shared route register was expanded and renamed to `B2_SHARED_MUNICIPAL_ROUTE_22.csv`: 21 DAs from the official UDMA directory + Chandannagore Municipal Corporation. Of 21 DAs, 13 are named in the 2026 ad and 8 are not (Asansol Durgapur, Birsingha, Digha Sankarpur, Haldia, KMDA, Midnapore Kharagpur, Newtown Kolkata, Siliguri Jalpaiguri). Two of the eight (Haldia/KMDA) already have canonical hosts; six remain hostless. This supersedes the earlier 19-DA-only route-register description and the 6-not-in-ad count. Original 20-row file removed.


## Non-corpus 54-row crosswalk progress
Created `B2_NONCORPUS_54_RECONCILIATION.csv`, matching 54 canonical non-corpus records (40 named-no-URL and 14 research-added) to the recovered B0 audit. Structural checks: 54/54 exact slug/name/origin/host/source URL comparison. 38/54 have candidate URL leads in the B0 evidence; those remain unverified discovery leads. Historical provenance, evidence sources, row-note gaps and next verification steps are preserved. A validation pass found the initial generator referenced the wrong CSV header for candidate URL(s); the field mapping was corrected and the current register rechecked before acceptance.


## Full 145-host P4 crosswalk — major finding
Added `B2_P4_145_HOST_RECONCILIATION.csv`. Independent parsing confirms 145 unique P4 hosts; **all 145 match exactly one current canonical host and one recovered historical host**. The 62 LIST-PARSEABLE hosts match the 62 assignments. The remaining 83 statuses (46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER) also match canonical/historical hosts structurally. This closes the 145-host population crosswalk at structural level; it does not prove legal authority identity, source ownership, route correctness, reader correctness or live-host failure.


## Family taxonomy reconciliation analysis
Created `B2_FAMILY_TAXONOMY_RECONCILIATION.md`. The 145-host P4 platform-family labels compare to historical parser enum: 17 exact, 82 nonblank differences, 46 missing P4 family values. The 62 assignment rows have `family_p4` exact to readiness 62/62; M5 reader vs historic parser is 43 exact/19 differences; M5 reader vs P4 platform is 25 exact/37 literal differences. P4 platform, legacy parser and M5 reader labels are different taxonomy dimensions; these are not defect counts and no bulk remapping was applied.


## Canonical population accounting — structural closure
Created `B2_CANONICAL_POPULATION_RECONCILIATION.md`. The 268 canonical records are structurally accounted: 214/214 corpus rows exact against historical parser data on name/host/source URL/status (public label 207 exact, 7 differences) plus 54/54 non-corpus rows exact to B0 audit (40 named-no-URL + 14 research-added). All 268 remain explicitly not independently adjudicated for legal authority/source identity. This closes structural population bookkeeping, not B2 overall.
