# Apexia Jobs — Senior Session 19: B0 recovery verification and B1 transition

- **Session ID:** 2026-11-27-19
- **Date/timezone:** 27 November 2026, Asia/Kolkata
- **Agent role:** Senior Project Controller
- **Milestone/work:** M5 — B0 historical-source recovery verification; B1 continuity and next-stage handover
- **Repository / branch:** `eduapexia-hub/apexia` / `jobs/m5-primary-recovery`
- **Verified starting HEAD:** `e57f0e9febc27aba69b74f7e1823795984926ec0`
- **Scope:** Verify the other senior session's B0 approval and merges, independently recheck the recovered register and source hashes, resolve stale project-control wording without deleting historical records, and confirm the next B1 work boundary.

## 1. Executive decision

**B0 historical-source recovery is confirmed COMPLETED WITH QUALIFICATIONS.** This is not merely a statement in a PR description: PR #6 (senior review/integration) and PR #7 (outer ZIP preservation) are both CLOSED / MERGED into the active development branch. The recovered evidence, senior review and control decisions are present on the current branch.

The completion boundary is the recovery and acceptance of the historical 214-row parser baseline. It does **not** complete the modern authority ↔ host ↔ route ↔ observed-family ↔ operational-reader mapping. CF-M5-07 remains OPEN for that detailed reconciliation; B2 remains OPEN, B6 remains PARTIAL, and G-02 remains FAIL.

M5 remains IN PROGRESS / NOT ACCEPTED. M6 remains CLOSED.

## 2. Repository, pull requests and evidence preservation

The live branch ref at the start of this session was `e57f0e9febc27aba69b74f7e1823795984926ec0`.

- **PR #6:** “M5 B0: accept recovered historical baseline; activate B1 evidence” — CLOSED / MERGED on 26 November 2026 at 18:58:15 UTC. Merge commit: `d566cc0e131516f15b9daa64260b0355e2167b5a`.
- **PR #7:** “Preserve original M5 research recovery handoff ZIP” — CLOSED / MERGED on 26 November 2026 at 18:59:16 UTC. Merge commit: `e353c70107c4ac6c09a49a9698e434b992dad515`.
- The outer handoff ZIP is at `docs/project-control/evidence/research-recovery-20261124.zip`, 5,585,596 bytes, Git blob SHA `ece4e3319d260a6042824e47d23b0df22887d893`.
- The unpacked evidence folder contains 120 files totalling 9,684,508 bytes. The complete recursive development tree was not truncated.
- The four commits after the PR #7 merge and before this session's review are documentation/control updates only. No application or canonical dataset path was changed in those commits.
- The immutable independent audit PR #1 and its audit branch were not modified.

## 3. Independent recheck of the recovered 214-row source

I fetched and parsed the recovered JSON, the current 268-row authority catalogue, the 214-row CSV and the recovery source manifest from the live development branch.

### Population and row-level comparison

- Recovered historical parser register: **214 rows**.
- Unique recovered slugs: **214**.
- Unique recovered hosts: **214**.
- Current authority catalogue: **268 rows**, of which **214** have `origin=corpus`.
- Current corpus subset: **214 unique slugs** and **214 unique hosts**.
- Every recovered row has a populated historical parser value.
- The recovered rows were matched by slug to the current `origin=corpus` subset. Independent comparisons returned **zero mismatches** across all 214 rows for: host, slug, name, historical `entry` URL versus current `source_url` value, and lifecycle status.

The historical parser distribution is `custom=101`, `nic=91`, `s3waas=22`. The recovered name-source distribution is `corpus-text=156`, `host-expansion=50`, `official-site=7`, `directory-mirror=1`. Historical watch data is present on 80 hosts, with 95 watch-route entries; it is not a verified current recruitment route for every host.

The accompanying CSV has 214 data rows and 28 columns per row. It is a historical register export, not a modern route/reader acceptance table.

### Independent SHA-256 verification

I recomputed SHA-256 over the exact UTF-8 file contents retrieved from GitHub for the 14 core files explicitly listed in the senior review. **All 14 hashes matched** the corresponding entries in `recovery_source_manifest.json`. The set includes the recovered authority JSON, generator, four seed modules, name-resolution data, measured universe, M1 register data, corpus manifest, source-routing data, P4 parser, S3WaaS parser and reach-lab source.

The recovered authority JSON is 247,614 bytes and has SHA-256 `14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27`.

### Integrity qualifications that remain

- The manifest describes a **443,860,271-byte original workspace ZIP**, with a reported SHA-256 and successful ZIP CRC test. That original large workspace archive is not included in the handoff, so its whole-archive hash and CRC were not independently re-run in this session.
- The 5.59 MB handoff ZIP itself is preserved byte-for-byte as an original Git blob, but its outer ZIP checksum/CRC was not independently recomputed here.
- The senior did not rerun the historical generator. Its source and inputs are preserved, and the junior's reported replay result remains attributed to the junior. The generator has hard-coded historical workspace paths; it must only be tested in an isolated copied workspace with output paths redirected, never against the live Apexia checkout.
- These are documented provenance qualifications, not reasons to keep the missing-artifact blocker open.

## 4. Correct interpretation of the 268 catalogue and the “300 websites” estimate

| Current catalogue group | Rows | Correct interpretation |
|---|---:|---|
| `origin=corpus` | 214 | Reconciled to the recovered historical source register |
| `origin=named-no-URL` | 40 | Historical named-body records; not 40 verified standalone websites |
| `origin=research-added` | 14 | Later research records; source URLs often evidence directory membership rather than an owned site |
| **Total** | **268** | Authority records, not a verified-live-website count |

A separate 54-row audit matches the 54 non-corpus slugs; it does not create 54 additional websites. In that audit, 31 records have name evidence only, 19 have UDMA directory-membership evidence only, and four have individual partial evidence. Do not describe the 40 named-no-URL records or the full 54-row audit as validated websites.

The 25 net-new B1 host candidates (22 district judiciary sites, two special courts and one WBKVIB site) are also a separate evidence population. A simple arithmetic sum of 268 catalogue rows plus 25 discovery candidates is 293 records, but **293 is not a count of 293 verified unique websites, recruitment portals or active recruiters**. Other B1 batches overlap the current catalogue and one another; they require explicit identity/host deduplication before any aggregate count can be claimed.

B1 is therefore a source-universe discovery and reconciliation workstream, not a confirmed “300 websites” tally. The next work must retain separate denominators for authority entities, distinct official hosts, source routes, recruiting employers, exam-conducting bodies, application portals and reader profiles.

## 5. Residual work is deliberately not absorbed into B0

The recovered historical parser declaration, observed page/platform family and operational-reader disposition are three separate dimensions.

- The previous **13 family and 2 listing adjudications** remain open under CF-M5-07.
- **19 literal historical-parser/M5-family differences** among the 62 P4-derived M5 assignments remain a separate denominator.
- **Seven historical/current public-label differences** remain for lifecycle/domain review.
- **M5-FA-023** remains a high-priority identity conflict: `msduniv.ac.in` is evidenced as Murshidabad University, while the corresponding reconstructed assignment labels it MAKAUT.
- The 62-row P4-derived M5 assignment register remains reconstructed. Do not infer detailed modern reader families for the other 152 historical corpus hosts.
- The 145-host P4 readiness snapshot is historical source-readiness evidence, not a current 214-host platform or operational-reader map.
- G-02 remains FAIL until authority identity, site/host, route, observed family and operational reader relationships have row-level evidence and adjudication.

No canonical authority JSON, source URL, host, alias, family, recruitment role, exam or syllabus record was changed in this session.

## 6. Other recovered populations and their boundaries

- **54-row non-corpus audit:** accepted as an audit with its evidence levels and limitations, not as 54 verified websites.
- **25 B1 additions:** accepted as discovery leads only. Court-site existence does not prove that each court is an independent recruiting authority or has a current vacancy feed.
- **21 B5 syllabus-source rows:** accepted as starter leads only. They do not supply a complete syllabus hierarchy or establish current academic session/version for every document.
- **AB0 / BB0:** preserved as design/research references only. No code/data integration, execution or deployment was approved. AB0 conflicts with the current static-export/B8 boundary; BB0 requires security, integrity and view-consistency remediation before public use.
- **Three CAG files:** still reported missing, with exact filenames not supplied. No replacement files were fabricated.

## 7. B1 continuation and ownership

B1 is the active next workstream and remains **IN_PROGRESS**. Existing accepted discovery slices are bounded evidence, not proof of source-universe completeness: 53 IGOD departments (J-SOURCE-001); 21 direct IGOD Boards / Undertakings cards (J-SOURCE-002); 18 direct IGOD Statutory / Autonomous Bodies cards (J-SOURCE-003); 31 WBSCHE-listed State Universities; six universities under departmental purview; and 25 net-new court/Board host candidates (24 court hosts plus WBKVIB).

These populations must not simply be added together: they overlap with existing catalogue rows and each other. Senior-owned B1 should consolidate the current evidence ledger, deduplicate by source-supported organisation and host relationships, retain inaccessible/no-link/ambiguous records, and continue through remaining government source categories without restarting accepted batches or upgrading candidates to canonical records.

The owner-directed senior-only instruction remains in force: no new junior assignment or rework is issued. Senior owns B1–B8 execution and independent integration/review.

## 8. Tests, deployments and non-changes

- This session performed read-only GitHub/file inspection and independent data/hash comparisons, plus project-control documentation updates.
- No application/unit-test suite was run; no application code changed.
- No generator replay, database/schema inspection, migration, Supabase write, Cloudflare configuration change or production deployment occurred.
- PR #6/#7 evidence merges do not constitute M5 acceptance.
- M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.

## 9. Next actions

1. Continue B1 as a senior-owned source-universe ledger/reconciliation stream, preserving the accepted batches and their limitations.
2. Run B2 row-level authority/site/host/route reconciliation using the recovered historical source as immutable evidence; resolve each outstanding conflict with dated first-party support and a reversible decision.
3. Keep B3/B4/B5/B6/B7/B8 as distinct dependent work packages. B8 still requires read-only deployed Supabase schema inventory and owner-approved persistence design before any database change.
4. Only after upstream gates are evidenced should B9 final integration/regression proceed. B10 still requires explicit owner acceptance; B11/M6 remains closed.

**Handover:** B0 historical source recovery is completed with qualifications and is no longer blocked by the missing artifact. The modern crosswalk and broader source-universe completeness remain open. B1 is the active next workstream; M5 and M6 are not closed/opened respectively.
