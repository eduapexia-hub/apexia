# Senior Review — Recovered Historical 214-Authority Parser Register

**Review date:** 27 November 2026 (Asia/Kolkata)  
**Reviewer:** Senior project owner / independent reviewer  
**Submission:** `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`  
**Development baseline:** `jobs/m5-primary-recovery@dc34a04ebebd4bb651974a77edcc022ad2509623`  
**Review branch:** `senior/m5-b0-recovered-baseline-review`  
**Scope:** B0 source recovery and reconciliation; associated 54-row audit; AB0/BB0 comparative packages; 25 proposed official sites; syllabus starter research.  
**Change boundary:** Evidence/control documentation only. No canonical catalogue, parser, reader, application, database, migration, deployment or production changes.

## 1. Decision

### B0 historical-source recovery: ACCEPTED WITH QUALIFICATIONS

The recovered historical 214-row parser register is accepted as the recovered historical baseline for the 214 current `origin=corpus` authorities. The evidence now available is materially stronger than the previously inspected 62-row reconstruction:

1. The recovered source JSON contains 214 authority rows, each with a populated historical `parser` field.
2. Its 214 unique hosts and 214 slugs match the current 214 `origin=corpus` records exactly.
3. Host, slug, name, source entry URL, and lifecycle status match the current corpus cohort 214/214. The historical `entry` URL matches the current `source_url` field for all 214.
4. Fourteen core source files were independently SHA-256 checked against `recovery_source_manifest.json`; all 14 matched, including the recovered JSON, generator, seed modules, `universe.json`, `name_resolutions.json`, `registers_m1.json`, corpus manifest, source-routing file, P4 parser and reach-lab source.
5. The recovered generator and its inputs are preserved in the handoff tree, allowing a future isolated reproduction. The junior reports a byte-identical generator replay; this review has not independently rerun that generator.

**B0 status decision:** the missing historical 214-row source artifact is no longer a blocker. B0 may be marked **COMPLETED WITH QUALIFICATIONS** for the historical source-recovery deliverable. The recovered values remain evidence-only; this decision does not write the old parser field into the current canonical JSON.

### What is not closed by this decision

This acceptance does **not** pass the global identity/family/route gates:
- The historical parser enum is a coarse legacy classification (`custom`, `nic`, `s3waas`), not proof that an operational M5 reader exists.
- The later M5/P4 reader-family layer is a different taxonomy. Nineteen of the 62 literal historical-parser / M5-family labels differ; no automatic mapping is authorised.
- The previously recorded 13 family and 2 listing disputes remain open pending row-level evidence and decision.
- Seven historical public labels differ from the present canonical labels and must not be flattened.
- M5-FA-023 remains a known high-confidence identity/host conflict (Murshidabad University vs MAKAUT).
- The detailed 214-host operational reader/family coverage is not complete. Only 62 hosts have a later P4-derived M5 assignment set; the 145-host P4 readiness snapshot is not a 214-host family table.
- G-01/G-02/G-03, B2, B6 and all downstream M5 acceptance gates remain open/partial/fail as recorded below.

This deliberately separates **recovery of the historical source of truth** from **modern identity adjudication and reader engineering**. B1 source-universe discovery can proceed independently. B2 must not close until identity, alias, family and route reconciliation is complete.

## 2. Submission and archive provenance

The junior submission is present on the branch above. Its commit adds a 5.59 MB ZIP and an unpacked evidence tree. It does not alter application or canonical data.

The source manifest states that the recovered files were selectively extracted from a 443,860,271-byte workspace archive with SHA-256 `d48e26bf2a7091a208e1b7cf39fc954f018fc82f267f0171282fa6aeda8fc7a9`, 14,081 ZIP entries and a successful `ZipFile.testzip()` result. The recovery source manifest records 89 selected files and their individual SHA-256 values.

**Integrity qualification:** the 443 MB original workspace ZIP was not included in the GitHub handoff; therefore its whole-archive SHA-256 and ZIP CRC result are retained as manifest-reported, not independently recomputed. The small handoff ZIP's binary bytes were not available through the connected GitHub text-file interface, so its outer ZIP checksum was not independently recomputed here. This does not negate the independently checked per-file evidence listed above, but the distinction must remain visible.

### Independently checked core files

All 14 files listed below matched their SHA-256 values in the recovery source manifest:

- `apexia_synthesis/data/authorities.json` — 247,614 bytes; SHA-256 `14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27`.
- `apexia_kit/tools/gen_authorities.py`.
- `apexia_kit/data/name_resolutions.json`.
- `apexia_synthesis/data/universe.json`.
- `apexia_synthesis/data/registers_m1.json`.
- `apexia_synthesis/corpus/manifest.json`.
- `apexia_synthesis/data/source-routing.json`.
- `apexia_kit/tools/seed_bodies.py`, `seed_commission.py`, `seed_departments.py`, `seed_districts.py`.
- `apexia_kit/tools/p4_parse.py`, `parser_s3waas.py`, and `reach_lab.py`.

The source generator itself documents its inputs and transformations: measured hosts in `universe.json`, curated seed modules, name-resolution rows and a bounded set of explicit overrides. The generated 214-row JSON carries `generatedBy: gen_authorities.py`. The generator has hard-coded source/output roots in its original workspace form; it must only ever be replayed in a copied, isolated work directory with input/output paths explicitly redirected. Never run it against an Apexia checkout or live project paths.

## 3. Exact reconciliation to the current 268-row catalogue

| Population | Count | Review finding |
|---|---:|---|
| Current authority rows | 268 | Current development baseline |
| Current `origin=corpus` rows | 214 | Exact host/slug/name/source-entry match to recovered baseline |
| Current `origin=named-no-URL` rows | 40 | Kept separate; no website inferred from name alone |
| Current `origin=research-added` rows | 14 | Kept separate; no automatic promotion |
| Historical recovered parser rows | 214 | 214 unique hosts, 214 unique slugs |
| P4 host-readiness snapshot | 145 | Historical readiness set, not identity universe |
| Later M5 reconstructed assignment rows | 62 | P4-derived and not the original source |

### Historical parser distribution

| Recovered historical parser value | Rows |
|---|---:|
| `custom` | 101 |
| `nic` | 91 |
| `s3waas` | 22 |
| **Total** | **214** |

Other historical fields include category, roles, confidence, lifecycle status, entry URL, watch URL list, cadence, corpus filenames and count, name-resolution source and notes. Confidence labels (A=62, B=40, C=106, legacy=6) describe the recovered corpus-source count rule; they are not parser-family confidence or runtime health.

The recovered name-source counts are 156 `corpus-text`, 50 `host-expansion`, 7 `official-site` and 1 `directory-mirror`. Therefore a row's recovered entity name is not necessarily printed verbatim in the original corpus even though its host is part of the corpus universe. The `nameSource`/evidence fields must be retained.

### The seven historical public-label differences

For every other field checked in the 214-row comparison, the historical and current rows matched. The following seven historical public labels differ from current `public_label`; the current file presently labels them Official:

| Slug | Recovered historical public label | Current canonical label |
|---|---|---|
| `wbpsc-gov-in` | Retired domain | Official |
| `wbbeprimary-org` | Retired domain | Official |
| `wbbpe-org` | Retired domain | Official |
| `wbbprimaryeducation-org` | Retired domain | Official |
| `old-westbengalssc-com` | Retired domain | Official |
| `wbmsc-com` | Successor named in notice | Official |
| `hmcgov-in` | Retired domain | Official |

These are a real historical/current metadata conflict. Preserve both source values. B2 must adjudicate the current identity and lifecycle semantics with first-party evidence before changing any canonical display, trust, host or successor link. In particular, do not collapse the Madrasah Service Commission host `wbmsc.com` with the separately named Medical Services Corporation domain `wbmsc.gov.in`.

## 4. Do not conflate parser metadata, page family and reader completion

The three levels are different and need separate fields in the future M5 source model:

1. **Historical parser declaration** — what the old seed/generator assigned to the host (`custom`, `nic`, `s3waas`). This is now recovered historical metadata, not a test result.
2. **Observed page/platform family** — what dated page captures/P4 evidence support (`custom-html`, `custom-asp-jsp`, `wordpress`, `s3waas`, `nic-portal`). This can change by route and may be unobserved.
3. **Operational reader disposition** — whether a reader profile has fixtures, test results, pagination proof and a publish-safe terminal state (verified, partial, blocked, non-reader, not assessed, etc.).

The later M5 assignment CSV has 62 rows: 25 S3WaaS, 7 WordPress REST, 28 custom and 2 NIC. Its old-parser-to-M5-family literal cross-tab is:

| Historical parser | M5 custom | M5 NIC | M5 S3WaaS | M5 WordPress REST | Total |
|---|---:|---:|---:|---:|---:|
| custom | 27 | 2 | 2 | 6 | 37 |
| nic | 1 | 0 | 7 | 1 | 9 |
| s3waas | 0 | 0 | 16 | 0 | 16 |
| **Total** | **28** | **2** | **25** | **7** | **62** |

Nineteen M5 assignment IDs differ literally between the old parser value and the later family value:
`M5-FA-002`, `006`, `008`, `011`, `014`, `015`, `021`, `022`, `028`, `032`, `037`, `041`, `047`, `048`, `049`, `051`, `055`, `060`, `061`.

Some differences may reflect the fact that WordPress is a detailed subtype of a broader legacy custom parser, while others are real conflicts or remain unassessed. Do not treat the 19 literal differences as the same denominator as the previously recorded 13 family and 2 listing adjudications; retain both until the old register's exact dispute definitions are reconciled. Several example risks:
- M5-FA-002 Anagraha: robots fetch timed out; no list capture.
- M5-FA-008 City Civil Court, M5-FA-011 Dakshin Dinajpur, M5-FA-015 Hooghly, M5-FA-021 Kolkata Collectorate, M5-FA-022 MEELS, M5-FA-028 Purba Bardhaman, M5-FA-047 WBJEEB and M5-FA-061 West Bengal NALSA were not assessed for an operational profile in the cited register.
- M5-FA-032 SCERTWB, M5-FA-037 Warehousing, M5-FA-060 WBTIDCL have verified HTML profiles but their assignment reconciliation remains open.
- M5-FA-041 WBGDRB has a captured route-content scope mismatch: the route is Railway NTPC, not a WBGDRB recruitment feed.
- M5-FA-051 WBMSC robots fetch timed out; no recruitment list body exists.
- **M5-FA-023 remains separately flagged:** `msduniv.ac.in` is assigned to a MAKAUT-labelled row, while first-party evidence identifies Murshidabad University. The 214 slug match does not cure the identity error.

The 145-host P4 snapshot is 21 LIST-NOT-FOUND, 62 LIST-PARSEABLE, 16 NEEDS-BROWSER and 46 NO-ANSWER-HERE. It is a historical source-readiness observation, not today's reachability. Only 62 rows have later detailed reader-family assignments. The other 152 historical hosts must not receive invented detailed reader families merely to fill a matrix.

## 5. The separate 54-row non-corpus audit

The submitted 54-row audit matches the 54 current non-corpus authority slugs exactly: 54/54 unique slugs, no audit-only row and no current-non-corpus-only row.

| Current provenance / evidence assessment | Rows | What it proves |
|---|---:|---|
| `named-no-URL`, historic name entry only; candidate URLs unverified | 31 | Entity/name membership, not owned website or recruitment route |
| `research-added`, UDMA directory establishes DA membership/listing only; own-domain candidates unverified | 19 | Directory membership, not standalone site or recruitment endpoint |
| District-government link to a corporation website | 1 | Published link, not current resolution or ownership |
| CEO portal row | 1 | Host/source recorded; purpose and application flow unconfirmed |
| High Court/district judiciary route | 1 | Distributed notice/recruitment route, not one hiring portal |
| WBPHIDCL | 1 | Strong site identity evidence, but direct fetch returned HTTP 500; recruitment endpoint unresolved |
| **Total** | **54** | Separate population, not 54 additions |

The owner's earlier estimate that around 40 of the 54 were validated is not supported by the audit's detailed evidence levels. Forty is the count of `named-no-URL` rows, not a count of verified websites. No 54-row record should be promoted to a website, recruiter or application endpoint solely because it has a candidate URL or source-register membership.

## 6. AB0 / BB0 review outcome

The junior's comparative review is accepted as a useful evidence/proposal assessment, with these senior confirmations:

- **BB0 is the better fit as a future evidence-only source desk proposal**, because its labels, exclusions, confidence, conflicts and no-canonical-write boundary are substantially safer.
- **AB0 is not suitable for copying into this project.** Its Next 16/React 19.2 + Drizzle/pg scaffold and dynamic API/cron assumptions do not match the existing Next 15 static-export / Cloudflare Pages architecture. Its direct PostgreSQL path, proposed migration/seeding and missing-CRON-secret permissive authorization are incompatible with the B8 gate and need a separate approved architecture/security review.
- **BB0 is not ready for public deployment.** Its static HTML uses unsanitized `innerHTML` interpolation and does not sufficiently constrain URL schemes; its two read-only views can drift; its manifest hashes only six JSON data files rather than every placed artifact; the claimed sandbox validation logs are missing. The 179-row register is mixed-lane (only 147 marked in the all-sources view, only 8 recruitment URLs, 69 secondary-directory-only/unfetched entries in the inspected dossier) and is not 179 verified recruiting websites.
- AB0 and BB0 counts, IDs, exam lists and schemas must not be concatenated or merged. The supplied JS/TS was not executed; neither archive was installed or deployed; neither is an implementation approved for Apexia.
- Preserve the AB0/BB0 deep-review dossier as a design/evidence reference. No source, config, UI or data from either ZIP is copied into application paths.

## 7. Three CAG files remain missing

The submission states that the three files referred to as “CAG files” were not present in the junior workspace or supplied AB0/BB0 and B0 archives. The handoff does not supply their exact filenames. No file is guessed, fabricated, renamed or replaced.

This is a separate evidence-request item; it does not invalidate the integrity of the 214 recovered register, and it must not be used to imply that the missing files were reviewed.

## 8. Stronger data foundation — target logical model

The recovered material is a valuable historical base, but the job engine must not make one `family` or `source_url` field carry every meaning. Keep the following independent, source-backed layers:

| Layer | Meaning | Minimum durable fields |
|---|---|---|
| Authority identity | Government body/institution/employer or publisher identity | Stable authority ID, legal/display name, jurisdiction, parent, lifecycle, alias/identity evidence |
| Site/host identity | One owned/operated website or service domain | Stable site ID, hostname, official ownership evidence, redirects, alias/shared-host relationship |
| Source route | A specific listing, notices, recruitment, result or application URL | Route ID, site ID, URL/path, route purpose, role(s), dated evidence, robots/fetch disposition |
| Historical parser metadata | Preserved old data value | Original parser, source artifact hash, recovery date, legacy status; immutable |
| Observed platform family | Dated evidence about the actual route/site platform | Family, observed route, capture/hash, date, method, confidence and reviewer |
| Reader profile | An implemented parser's capability | Reader ID/version, host/route binding, supported states, fixture hashes, tests, pagination proof, errors |
| Recruitment/exam role | What the body or route actually does | Employer, publishes notice, conducts exam, receives application, directory/referral; evidence per role |
| Notice/classification | A captured official notice and its type | Source URL, exact source text, published date, application date, kind, evidence/capture, classifier result |
| Syllabus provenance | A particular curriculum version/document | Issuer, programme, qualification, academic session, subject, stage/semester, paper/course code, unit/topic hierarchy, effective date, PDF/page/hash |

Use immutable evidence references with retrieval timestamp, original URL, final URL, status, capture hash and extraction method. Keep `not assessed`, `not found in reviewed path`, `blocked`, `timeout`, `no current item`, `historical archive` and `verified empty` distinct. A reachability failure is not a negative source finding, and an authority home page is not a recruitment route.

No schema or application change is authorised by this logical model. It is the design boundary for B2/B3/B6/B7 and later integration.

## 9. Disposition and next work

| Item | Senior disposition | Next owner/workstream |
|---|---|---|
| Historical 214 parser register | ACCEPTED WITH QUALIFICATIONS as recovered baseline | B0 source-recovery record closed; preserve immutable copy/hash |
| 13 family / 2 listing disputes | OPEN; retain previous denominator | B2/B6, row-level evidence and decisions |
| 19 old-parser / M5-family literal differences | OPEN; taxonomy differences, not auto-corrected | B2/B6, one row at a time |
| Seven public-label mismatches | OPEN | B2 lifecycle/domain adjudication |
| M5-FA-023 | HIGH PRIORITY OPEN | B2 identity adjudication |
| 54 non-corpus audit | ACCEPTED AS AUDIT / NOT AS 54 VERIFIED SITES | B1 source discovery and B2 identity review |
| 25 judiciary/board hosts | ACCEPT AS B1 DISCOVERY EVIDENCE ONLY | B1 source universe, then B2/B3 role and identity |
| 21 syllabus-source records | ACCEPT AS B5 STARTER LEADS ONLY | B5 issuer/version/subject extraction |
| AB0/BB0 | ARCHIVE AS DESIGN/RESEARCH ONLY | no code copy; separate owner-approved design review if needed |
| Three CAG files | MISSING / NOT REVIEWED | owner to identify/provide exact originals |

**No canonical update is made.** The recovered 214 JSON, CSV, generators, 54 audit, 25 leads and syllabus starter remain immutable evidence. Current `public/data/jobs/authorities.json`, `M5_FAMILY_ASSIGNMENTS.csv`, source aliases, roles, parser/reader assignments, exams, syllabus corpus, Stage 1/Stage 2 persistence and deployed data are unchanged.

## 10. Final senior ruling

B0's historical source-recovery objective is now satisfied with explicit qualifications. B0 should no longer remain BLOCKED on the missing 214 artifact. The completed source-recovery deliverable does not close the detailed 214/145/62 family/identity reconciliation or any global M5 acceptance gate. B1 may proceed independently and comprehensively using the newly recovered court/board source set and the existing WBSCHE/IGOD batches. B2 and B6 remain responsible for the detailed mapping; M5 remains NOT ACCEPTED and M6 remains CLOSED.
