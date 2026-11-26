# Apexia Jobs — Senior Session 18: B0 historical baseline recovery acceptance and B1/B5 handoff

- **Date:** 2026-11-27 (Asia/Kolkata).
- **Agent role:** Senior owner / independent reviewer.
- **Milestone:** M5 — B0 historical source recovery; B1 official-source discovery; B5 syllabus source research.
- **Repository:** `eduapexia-hub/apexia`.
- **Development baseline verified before review branch creation:** `jobs/m5-primary-recovery@dc34a04ebebd4bb651974a77edcc022ad2509623`.
- **Junior submission:** `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`, parent `ce08d9326e0c5654d41ce9b4e6109ac0bec96e70`.
- **Senior review branch:** `senior/m5-b0-recovered-baseline-review`, created directly from the verified development SHA above.
- **Senior branch work:** evidence reviews and project-control changes only; no application or canonical data modifications.

## 1. Owner request

Owner directed senior to inspect the junior's new GitHub recovery submission, repair omissions where possible, restore B0 to an active/completed state, and continue B1 comprehensively. No more junior tasks or rework were issued.

## 2. Submission inspection and exact material

The junior commit adds a 5.59 MB recovery ZIP and its unpacked evidence tree under `docs/project-control/evidence/research-recovery-20261124/`. The recursive commit tree was complete (not truncated), with 3,948 total entries. The commit is a child of the earlier J-SOURCE-003 PR #5 submission; it contains evidence/research additions and no application-source changes.

Reviewed source groups:
- `01_B0_historical_recovery/`: historical 214-row parser register, recovered snapshot, generator/seed inputs, source manifests, 54-row non-corpus audit, and P4/62-assignment comparison.
- `02_AB0_BB0_review/`: the junior's detailed comparison of the alternate AB0 and BB0 packages.
- `03_official_additions_and_syllabus/`: 25 proposed official-site additions and 21 public syllabus-source entries.
- `04_CAG_files_pending.md`: missing CAG-file statement.
- `SENIOR_REVIEW_PROMPT.md`, `START_HERE.md`, `FILE_MANIFEST.sha256`.

The 443 MB source workspace ZIP cited in the manifest was not included. Its archive SHA-256 and CRC result are manifest-reported; no whole-source-archive checksum or CRC rerun is claimed. The small submission ZIP's raw binary was not decoded by the connected GitHub text-file interface; its outer checksum is not independently recomputed. These limitations are explicit in the senior review.

## 3. Independent recovery checks

### Historical 214 baseline

- Recovered JSON contains 214 authority rows with a historical parser field.
- 214 unique hosts and 214 unique slugs.
- Exact current-corpus comparison: 214/214 host, 214/214 slug, 214/214 name, 214/214 historical entry URL vs current `source_url`, and 214/214 lifecycle status.
- Current 268-row catalogue remains 214 `corpus`, 40 `named-no-URL`, 14 `research-added`.
- Historical parser distribution: custom 101, NIC 91, S3WaaS 22.
- Historical name-source distribution: corpus-text 156, host-expansion 50, official-site 7, directory-mirror 1.
- Historical `watch[]` data exists on 80 hosts, with watch-route values not populated for every host. This is not a complete list of 214 verified current recruitment routes.

### Hash verification

Fourteen core extracted source files were independently checked against the per-file values in `recovery_source_manifest.json`; all 14 SHA-256 values matched. The verified set includes:
- recovered `authorities.json` (247,614 bytes; SHA-256 `14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27`);
- generator and four seed modules;
- `name_resolutions.json`, `universe.json`, `registers_m1.json`;
- source-routing and corpus manifests;
- P4 parser, S3WaaS parser and reach-lab source.

The generator was inspected as text. It points at hard-coded workspace paths and must only be replayed in an isolated copied workspace with output paths redirected; it was not run against Apexia. The junior's report of a byte-identical output replay is retained as a junior-reported result, not claimed as a senior rerun.

## 4. Senior B0 decision

**ACCEPTED WITH QUALIFICATIONS — the historical 214-row parser baseline is recovered. B0's historical source-recovery deliverable is complete.**

This removes the original-artifact-unavailable blocker for B0. It does not pass the detailed source identity/route/family gate:
- 19 of the 62 later M5 assignment rows have a literal difference between the recovered three-value historical parser and the later four-value M5 family field.
- The earlier CF-M5-07 register's 13 family and 2 listing disputes remain open; this denominator is retained separately from the 19 literal differences.
- Seven historical public-label values differ from the current canonical `public_label`.
- M5-FA-023 remains the high-priority `msduniv.ac.in` / MAKAUT vs Murshidabad University identity conflict.
- The later 62-row P4 assignment register remains a reconstruction and is not promoted to the original 214 source.
- The other 152 historic corpus hosts do not receive inferred modern reader families from this recovery.

For that reason, the senior decision closes the B0 historical-recovery deliverable but leaves B2/CF-M5-07 and B6 evidence work open. G-02 remains FAIL until the complete authority ↔ host ↔ route ↔ reader-family relationships are adjudicated. No field in the canonical authority catalogue was rewritten.

## 5. Separate 54-row audit decision

The submitted 54-row audit reconciles to the 54 current non-corpus rows by slug exactly, without leftovers or extras. It is a distinct population, not 54 additional websites.

Evidence-level interpretation:
- 31 named entities with historical name evidence only; their candidate websites remain unverified.
- 19 development-authority members corroborated by UDMA directory membership only; their own-domain sites remain unverified.
- one district-government-published corporate link not independently live/ownership verified;
- one CEO portal row with purpose/flow unconfirmed;
- one High Court/district judiciary distributed route;
- one WBPHIDCL site identity with HTTP 500 direct retrieval and unresolved recruitment endpoint.

Therefore the count of 40 `named-no-URL` rows must not be described as 40 validated websites. The 54 audit is accepted as an audit with explicit evidence levels, not as site or recruitment-route acceptance.

## 6. AB0 and BB0

Senior agrees with the bounded conclusion that BB0 is more useful as an evidence-only source desk proposal, but neither archive is to be merged or deployed as supplied.

- AB0 is an alternate software architecture: newer Next/React scaffold, Drizzle/direct PostgreSQL path, dynamic API/cron model and proposed migration/seeding. This conflicts with Apexia's existing static-export/Cloudflare Pages architecture and B8 persistence/security controls. The permissive missing-CRON-secret behavior and lack of an approved RLS/identity contract are additional blockers.
- BB0 has safer evidence and no-write boundaries, but its 179 mixed-lane rows are not 179 verified recruitment sites. The supplied review identifies only eight populated recruitment URLs, 69 secondary-directory/unfetched homepages, limited fetch logs, incomplete file-hash coverage, two views that can drift, and an unsafe static HTML `innerHTML`/URL-scheme pattern. It is not ready for public deployment.
- Neither package recovers the original 214 parser file, closes B2, or passes M5.
- Neither prototype code nor data was copied into application paths or executed.

## 7. B1 judiciary/board source additions

The new CSV contains 25 unique hostnames, with no exact hostname overlap against the 268 current catalogue hosts:
- 22 district judiciary sites;
- two Kolkata special-court sites;
- one West Bengal Khadi & Village Industries Board site.

The official eCourts West Bengal selector lists 25 court sites, including City Civil Court Calcutta. City Civil is already in the 268 current corpus, leaving 24 new court hosts; adding WBKVIB yields 25 discovery additions. The current directory search result includes Alipurduar, whereas an older indexed snapshot omits it. A direct Alipurduar site result is current and identifies the District Court, exposes a Recruitments section and shows dated 2026 notifications; it proves recruitment-related site content but not an open application on the review date.

WBKVIB's first-party site states statutory status under Act XIV of 1959 and departmental affiliation. A separate `wbkhadi.com` marketplace is not counted as another Board website. The Board's recruitment route remains unverified.

These 25 rows are accepted as B1 official-site discovery evidence only. They are not appended to canonical data, not treated as 25 recruiting authorities and not used to infer active vacancies.

## 8. B5 syllabus research

The package contains 21 public syllabus-source rows across WBCHSE, BCKV, UBKV, WBUAFS, WBUHS, WBSCVET/technical-vocational council, NUJS and Aliah University. These provide starter links to curriculum pages, course lists, base syllabus PDFs and revision notices. They do not form a full syllabus tree, do not cover all 35 current exam records, and do not establish every document's current academic session. B5 remains OPEN.

Senior added session/version/provenance metadata requirements and linked the official WBCHSE curriculum/syllabus and annual-work-plan pages as current verification context. Do not treat a revision notice as a full syllabus, or an institution website as proof that every linked syllabus is current.

## 9. CAG files

Three CAG files remain absent from the supplied handoff, and the exact filenames were not provided. They are not fabricated or substituted. This does not invalidate the recovered 214 source register; it remains a separate owner evidence request.

## 10. Senior work performed and files

Created the senior review branch directly from the live development baseline and added:
- `docs/project-control/evidence/B0-RECOVERED-HISTORICAL-BASELINE/SENIOR_REVIEW.md`
- `docs/project-control/evidence/B1-SOURCE-UNIVERSE-ADDITIONS/JUDICIARY-WBKVIB-2026-11-24.md`
- `docs/project-control/evidence/B5-SYLLABUS-SOURCE-STARTER/2026-11-24-public-source-starter.md`

Project-control updates were completed in this review branch: B0/B1/B2/B5 work register; residual CF-M5-07 blockers; D-PC-024 and AD-M5-16 decisions; acceptance-gate addendum (G-02 remains FAIL); current state; evidence index; roadmap; session log and archive index. The M5 carry-forward register now supersedes the old missing-artifact note while preserving the detailed family gap.

## 11. Tests / deployment / data changes

- No application tests were run; this was an evidence/provenance review and project-control update.
- No Python generator replay is claimed.
- No ZIP binary hash or 443 MB archive CRC was independently recomputed.
- No canonical source URL, authority host/name, alias, parser, family, route role, exam, syllabus, reader, app, DB, migration, Cloudflare or production file changed.
- No Cloudflare preview or production deployment is claimed.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.

## 12. Next sequence

1. B1 continues senior-only: reconcile the 25 judiciary/Board leads with prior J-SOURCE-001/002/003 and WBSCHE batches; then continue other official populations without re-auditing accepted slices.
2. B2: resolve the seven historical public-label differences, 13 family / 2 listing decisions, 19 old/new family-label differences and M5-FA-023 through row-specific evidence. Keep all old and new values.
3. B3 roles: distinguish authority, employer, publisher, exam-conducting body, notice feed and application portal.
4. B5: version and extract the 21 syllabus leads, then reconcile against the 35 exam records and exact cycles.
5. B6/B7/B8 remain gated by their stated dependencies; no persistence design or writes before owner-approved B8 contract.
6. B9/B10 remain final integration and explicit owner acceptance gates; M6 is not opened.

**Handover:** Historical B0 artifact recovery is complete with qualifications. The detailed identity/family/route crosswalk is not complete. B1 can move forward independently, but do not close G-02 or edit canonical data until B2/B6 row-level adjudication is complete.


## Session 18 follow-through — evidence preservation and final bookkeeping

- The exact junior recovery tree was copied into this senior review branch as an immutable evidence snapshot. Source commit: `9405dd946a91817b1274475d127448eba754c621`; exact prefix copied: `docs/project-control/evidence/research-recovery-20261124/`; 120 blob files, 9,684,508 bytes, zero path collisions. The copy reused the exact Git blob SHAs and did not edit or reserialize the files. Senior-copy commit: `4496c392d0761d2b3c952672cc9dbb9ad40ce483`.
- The senior evidence/controls were authored on `senior/m5-b0-recovered-baseline-review`, based on `jobs/m5-primary-recovery@dc34a04ebebd4bb651974a77edcc022ad2509623`, then merged into the development branch via PR #6 at `d566cc0e131516f15b9daa64260b0355e2167b5a`. PR #7 separately copied the original outer handoff ZIP into development and merged at `e353c70107c4ac6c09a49a9698e434b992dad515`. Neither PR targets `main` or deploys.
- Additional control updates: `docs/m5/M5_CARRY_FORWARD.md` appends the 2026-11-27 CF-M5-07 recovery finding while preserving the 13+2 dispute register; `docs/m5/M5_DECISIONS.md` appends AD-M5-16. B0 historic source-recovery is completed with qualifications, while B2 and B6 remain open/partial.
- The evidence snapshot was preserved separately from its review overlay; original junior commit history was not cherry-picked, and no original package files were overwritten.


## Post-merge verification — 2026-11-27

- PR #6 merged into `jobs/m5-primary-recovery` at `d566cc0e131516f15b9daa64260b0355e2167b5a`.
- Post-merge tree audit identified that the 120-file unpacked handoff folder had been copied but the separately stored outer ZIP at `docs/project-control/evidence/research-recovery-20261124.zip` had not yet been copied (it is a sibling of the folder). The exact original blob was preserved in PR #7; blob SHA `ece4e3319d260a6042824e47d23b0df22887d893`, size 5,585,596 bytes. PR #7 merged at `e353c70107c4ac6c09a49a9698e434b992dad515`.
- Final recursive development-tree check: outer ZIP present; all 120 files under the unpacked handoff folder present (9,684,508 bytes); senior review present; tree not truncated.
- No workflow runs or combined CI status entries were returned for merge commit `e353c701...`; no Cloudflare build/preview/production or test pass is claimed. No app/runtime/canonical data change.
