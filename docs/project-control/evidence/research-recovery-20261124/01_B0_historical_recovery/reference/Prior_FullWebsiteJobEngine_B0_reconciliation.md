# FullWebsite&job Engine — B0 Recovery & Source Reconciliation

**Prepared:** 24 November 2026  
**Scope:** Publicly visible Drive folder contents and the four prototype snapshots it references; comparison against the prior B0 recovery materials and current M5 recovery branch.  
**Status:** Research artifact only. No Apexia source tree, branch, database, or deployment was changed.

## Executive finding

The newly investigated Drive material is useful for recovering **source-list history, project direction, and some prototype implementation logic**. It does **not** recover the missing original **214-row B0 parser/family crosswalk**, and it does not establish that any single website list is the canonical or complete corpus.

Two related but distinct sets of materials were reviewed:

1. **“FullWebsite&job Engine”** — four compact Next.js/TypeScript ZIP snapshots plus four DOCX directive/handoff documents. The snapshots contain several differently scoped website directories, exam guides, static job lists, and—in one prototype—an HTML notice collector.
2. **A separate public Drive source folder** containing five research subfolders and 21 child documents (PDF, DOCX, Markdown) about West Bengal government websites, job recruitment, competitive exams, and the broader recruitment ecosystem. These research lists overlap with the prototypes, but they are not a parser-family map.

The most concrete newly recovered implementation logic is in `senior-web-development-architect_1/src/lib/sync.ts`: a prototype live-notice collector with 15 hard-coded sources, two special parsing modes, a generic anchor/keyword parser, simple title classification/date extraction, and database upsert/status tracking. This is not evidence that the collector ran in production, was deployed, or corresponded to the old B0 routing logic.

## What was fetched and preserved

### Drive folder 1 — prototype snapshots

Public listing: [FullWebsite&job Engine](https://drive.google.com/drive/folders/1s5SefBdDqREJhlTPRJrvaRfGqXORuQvU)

All eight visible items were downloaded, hashed, and stored under `/home/user/Drive_B0_materials/`:

- Four ZIP snapshots: `senior-web-development-architect`, `senior-web-development-architect (1)`, `senior-web-development-lead`, and `senior-web-development-lead (1)`.
- Four DOCX directive/handoff documents: `Senior_Architect_Command_Directive.docx`, `Senior_Agent_Accepted.docx`, `Untitled_document_1.docx`, and `Untitled_document_2.docx`.

The four ZIPs passed `zipfile.testzip()` and were safely extracted into separate directories under `extracted/`. They contain 129 extracted files in total (56 `.tsx`, 48 `.ts`, 12 `.json`, 8 `.mjs`, 4 `.css`, and 1 `.md`). Every extracted file was read for a whole-tree static scan and SHA-256 inventory; the scan records per-file line/import/export/route counts and markers for network calls, database mutations, admin/auth, parser/scrape, and TODO/placeholder text. Relevant data, collector, database, API, and directive files were then reviewed in detail. Nothing was executed. All four DOCX files were converted to readable text under `doc_text/` and reviewed. The directives overlap but are not duplicates; they describe intended work and examples, not proof that every requirement was implemented or approved. One directive explicitly says its author cannot open Drive and asks the Junior Agent to provide a Phase 0 audit first; another asks for extraction/deduplication but then calls for UI components in the same “Phase 1”; the accepted handoff says stop after Phase 0 and wait for approval before design or code. These are conflicting workflow instructions, so they cannot establish that implementation was authorized or completed.

### Drive folder 2 — source research documents

Public listing: [source folder](https://drive.google.com/drive/folders/1puLKe7Dy3rJMVS5X6kknq4UxqVkxagsm)

Its five visible subfolders and **all 21 visible child files** were downloaded into `raw_sources/`, hashed in `raw_sources/source_manifest.json`, and text-extracted into `source_text/`:

| Subfolder | Files downloaded |
|---|---|
| `1stSearch` | `Adhoc.pdf`, `CSV.pdf`, `WebsiteLists` (Google Doc export), `West Bengal Government Competitive Exams List.md` |
| `2search` | `CSV` (Google Doc export), `West Bengal Government Competitive Examinations Directory.pdf`, `West Bengal Government Competitive Exams Directory.md` |
| `Ecosystem` | `Ecosystem A.pdf`, `Ecosystem B.pdf`, `Ecosystem C.pdf`, `Ecosystem D.pdf` |
| `Test+recruitment` | `A` (Google Doc export), `B(Best).pdf` |
| `WebsitesTotalJobs` | `Volume 1.pdf`, `Official West Bengal Government job-recruitment-related websites` (Google Doc export), `BestOne` (Google Doc export), `Nice` (Google Doc export), `Volume_2.pdf`, `Volume_3.pdf`, `Volume_4.pdf`, `Volume_5.pdf` |

PDFs were converted with `pdftotext -layout`; Google Docs were exported as DOCX and parsed with `python-docx`; Markdown was retained as text. The extracted text totals roughly 540 KB. The downloaded original files total 2,336,094 bytes. Per-file Drive IDs, paths, byte counts, and SHA-256 hashes are in the manifest and the workbook.

**Access provenance:** This was public-page and direct-export/download retrieval. The Drive connector was disconnected and no API key/OAuth/service-account credential was available. This was not an authenticated Google Drive API fetch.

## What the directives say—and where they conflict

The four directive/handoff documents describe a proposed **Job Portal** inside a broader education platform, not the B0 collection pipeline itself. Their recurring product model is two linked areas: (A) current West Bengal and relevant central job notices, and (B) an A–Z directory of official recruiting/exam bodies plus job-listing/aggregator sites. They call for source traceability, verified dates, job status/expiry/archive, search and filters, authority/aggregator classification, responsive accessible UI, a safe-official-link model, and quality evidence before calling work complete. Later work (Syllabus Engine, Learner Engine, final system QA) is described as a subsequent roadmap.

The most rigorous accepted handoff specifies a Phase 0 audit before any design or coding: inventory every file; retain source-level provenance; extract raw entries; allow dual classification; record deduplication/merge and rejection reasons; prove the raw-to-unique reconciliation; and check URLs. It says to stop and send the audit report for approval before Phase 1. The Senior Architect command file points to the same research-folder ID that was fetched here and describes a harmonized master directory, but its example Python is a schema sketch with defaults/placeholders, not an executable proof of reconciliation. Other directive versions differ in labels, required fields, URL strictness, routing, and when implementation begins. One asks official apply links to be on `.gov.in`/official-board domains, while the actual lists include legitimate non-`.gov.in` authority domains; this rule would need clarification before use. The newest document titles or “accepted” labels do not, by themselves, prove user approval or implementation completion.

These documents help explain project intent and expected process, but **they do not specify or reconstruct the missing 214 B0 parser-family rows**. Keep their website-directory classification (`conducting body` vs `aggregator`) separate from a parser-family taxonomy unless an explicit record-level mapping is found.

## What is in the four project snapshots

The snapshots are separate versions, with distinct data shapes and scopes. They should not be collapsed into a single “source of truth.”

| Snapshot | Main observed data/logic | Counts established from file contents |
|---|---|---|
| `senior-web-development-architect` | Broad A–Z site directory (`src/data/sites.ts`) and hand-curated jobs (`src/data/jobs.ts`); comments say it merges several research volumes. | 185 site rows / 156 unique normalized primary domains; 25 hand-curated job records. |
| `senior-web-development-architect (1)` (extracted directory name `senior-web-development-architect_1`) | Expanded directory and 24 exam-family guide entries; live notice feed, source status, API, and DB schema; generic and two special source parsing modes. | Directory: 164 tuple rows plus 23 generated district rows = 187 entries / 182 unique primary domains. Exam guide: 24 entries. Collector: 15 source IDs. |
| `senior-web-development-lead` | `official-sources.ts`, a separate official-source directory; a static seeded job board with richer metadata and verification dates; source-directory/job UI. | Official sources: 223 records and 223 unique slugs, URLs, and normalized domains. Seed jobs: 63 unique slugs. |
| `senior-web-development-lead (1)` (extracted directory name `senior-web-development-lead_1`) | Another role-oriented directory schema, exam explorer, and a separate static jobs seed. | Directory: 117 records / 113 unique primary domains. The job seed file contains a different set from the 63-record lead snapshot. |

### Static job data is not a live crawl result

The 63 records in `senior-web-development-lead/src/data/seed-jobs.ts` state `verifiedOn: 2026-11-18` for every row. The file comments label it a verified snapshot plus official Health & Family Welfare feed records. In the data itself, 60 rows have origin `official-health-feed` and three have origin `curated-official-notice`; 55 are `open`, six `upcoming`, and two `notice`. They have four distinct `sourceDomain` values. These are source-file claims and embedded snapshot records—not a test run or independent verification as of this report date.

The different static jobs files are not interchangeable: the architect snapshot has 25 rows, lead has 63, and lead_1 has its own 14-row seed (based on the checked `slug` count). The list contents/status schemas differ. No reconciliation establishes which version superseded another.

### Recovered collector/“road logic” visible in code

In `senior-web-development-architect_1/src/lib/sync.ts`:

- Fifteen source IDs are hard-coded in `SOURCES`; two sources use special modes (`mscwb`, `wbssc`) and the other 13 use `generic`.
- The collector requests a public HTML page with a browser-like user agent and a 14-second timeout.
- It strips comments/scripts/styles, extracts anchor title/URL pairs using a regular expression, resolves relative URLs, and applies mode-specific or generic keyword filters.
- Generic matching uses recruitment/notice keywords, suppresses navigation/noise and tender/policy terms, requires a minimum title length, de-duplicates by lowercased title, and caps output at 60 links per source.
- It heuristically classifies notices into vacancy, admit, result, schedule, interview, or notice; extracts dates/years from titles; hashes source ID + title for a key; then upserts notice rows and per-source status into a database.
- The API/UI can expose the feed and a sync route; a helper refreshes at most every three hours. A global promise lock prevents simultaneous duplicate sync runs in one process.

This is simple **prototype HTML-anchor extraction**, not evidence of a robust parser family library. It is host-specific only for two special cases, with generic keyword logic for the rest. It does not define or recover the former 214-row family assignment table. The collector source list has 15 sites, not 214. No reviewed file links the research lists to the old 214 parser/family rows.

### Prototype data/runtime patterns and review flags

The four snapshots do not share one persistence/update design. The architect snapshot auto-seeds Postgres from bundled lists and exposes a seed API whose `POST` path clears and reseeds job/site tables. The architect_1 variant stores scraped links/status in the database and exposes sync endpoints. The lead snapshot creates PostgreSQL tables, seeds the 223-source list and static job records, and has a health-feed refresh route. The lead_1 snapshot auto-creates tables and seeds directory/exam/job data, computes display status from dates, and exposes CRUD-style endpoints. These are code patterns observed in archived ZIPs, not evidence of a live database or actual use.

Static security review found prototype routes that warrant review before any deployment: the architect `/api/seed` `POST` calls a destructive `reseed()` with no visible authorization check; the architect_1 sync route is a public `GET` that can trigger network fetches and database writes; the lead refresh route also offers `GET`/`POST` for a database-updating sync; and lead_1 `/api/jobs` has a fallback admin key literal (`apexia-admin`) if `ADMIN_KEY` is unset. I did **not** run the applications or call these endpoints. Treat these as source-code review findings—not proof that any endpoint is exposed in production or that a live database is affected.

## Website-list reconciliation

### Counts and overlap

The four directories are differently scoped: broad A–Z includes private and central sites as well as state sources; some rows are generated districts; role-based directories classify authorities differently; alternative URLs are handled differently. Therefore row counts and intersections are descriptive only.

Previously computed normalized primary-domain comparisons:

- Lead snapshot `official-sources.ts` ↔ architect `sites.ts`: **93** shared domains.
- Official sources ↔ architect_1 directory: **168**.
- Official sources ↔ lead_1 directory: **104**.
- Architect `sites.ts` ↔ architect_1: **93**.
- Architect `sites.ts` ↔ lead_1: **58**.
- Architect_1 ↔ lead_1: **98**.

Comparison with the current M5 recovery branch (`/var/tmp/apexia_scratch/junior-J-SOURCE-003`, `origin/jobs/m5-primary-recovery`) found 268 authority JSON records and 218 unique `host` domains, including a 214-record/214-domain corpus-origin subset. Of the 223 lead official-source domains, 213 match that corpus host set. Ten do not: `gdmoreg.wbhealth.gov.in`, `icdswbcdpo.org`, `ice.gov.in`, `ngalssc.com`, `ngalssc.org`, `ssc.gov.in`, `sscer.org`, `wbgedcl.in`, `wbpar.gov.in`, and `westbengalforest.com`. `westbengalssc.org` was present in the compared corpus host set but not in the lead 223-domain set. These are field-normalized host-overlap observations only; they do not prove that the ten are missing, invalid, or wrongly assigned, nor that the corpus-only host should have been included.

Comparison against older recovered lists is similarly approximate:

- AB0 primary registry: 157 records / 157 unique domains; 62 shared domains with the 223 lead official sources.
- BB0 source register: 179 homepage/recruitment URL rows / 125 distinct normalized domains; 71 shared domains with the lead official sources.

The compared data fields and URL granularity differ. None of these overlap figures is a completeness score.

### Research-folder text confirms history, not mapping

The 21 research files contain overlapping official-site directories, exam directories, job-recruitment lists, and broader ecosystem notes. They provide richer authority/role context, including distinctions among recruiting bodies, employers, application portals, notice publishers, district-level recruitment, and conducting exam bodies. Some files contain duplicate or older domains, cross-links, and broad claims that must be checked against current official sources before operational use.

The source documents are not just clean lists: several are long narrative/research documents, some contain directories and recruitment-process explanations, and the PDF text layout can split URLs or table rows. A conservative text scan yielded 751 URL/domain mentions across 212 normalized hosts after filtering obvious layout fragments. This is mention indexing, not a count of unique valid websites. The workbook includes context snippets and source-line locations so findings can be audited.

One useful example of historical/domain conflict: materials refer to School Service Commission resources at `westbengalssc.com` and also mention older/helpdesk variants. A different scraped corpus contained `westbengalssc.org`. Similarity of names does not establish common ownership or that one is an alias. Preserve each source's exact URL and role rather than silently merging them.

## Evidence, inference, and limits

### Directly observed in files

- The 223-entry official source dataset and its trust/category labels.
- The four different prototype directory structures and different static job seeds.
- The explicit 15-source collector implementation and its generic/special-mode heuristics.
- Research-folder documents with website/exam/job content and overlapping versions.
- Several snapshot comments describing intended source materials and verification dates.

### Supported inference (not an asserted repository fact)

- The product direction appears to have evolved from a curated A–Z site/job directory toward a richer authority directory, an exam guide, and a monitored notice feed, with a later source registry and dated seed jobs. The distinct snapshots and repeated material support a staged-prototype interpretation, not a proven commit/deployment timeline.
- List overlap shows substantial reuse and consolidation, but also scope changes, alternate URL choices, and additions/deletions. It cannot reconstruct parser/family assignments row by row.

### Not established

- The original missing B0 214-row parser/family crosswalk.
- The exact previous agent’s intended final website list or complete source corpus.
- Whether any prototype ran, was deployed, or populated a live production database.
- Whether URLs were reachable/current at the time of this file-only comparison.
- A one-to-one relationship between the 223 official sources, 15 collector sources, AB0/BB0 lists, or the M5 corpus.
- A current operational job count/status. Embedded job data is dated to 18 November 2026 and should not be presented as current without fresh official verification.

## Deliverables and provenance paths

- **Primary analysis workbook:** `/home/user/Drive_B0_materials/FullWebsiteJobEngine_B0_reconciliation.xlsx` — eight sheets: read-me, source inventory, domain rollup, line-level domain mentions, all 223 official sources, all 63 seed jobs, extracted project file inventory with SHA-256, and reconciliation summary.
- **This report:** `/home/user/Drive_B0_materials/FullWebsiteJobEngine_B0_reconciliation.md`.
- **Repeatable workbook builder:** `/home/user/Drive_B0_materials/build_reconciliation.py`.
- **Original source downloads and hashes:** `/home/user/Drive_B0_materials/raw_sources/source_manifest.json`.
- **Four project snapshots and hashes:** `/home/user/Drive_B0_materials/download_manifest.json`.
- **Extracted project snapshots:** `/home/user/Drive_B0_materials/extracted/`.
- **Extracted source research text:** `/home/user/Drive_B0_materials/source_text/`.
- **Prior B0 evidence workbook:** `/home/user/Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx`.

No Apexia code/data was changed. No branch, PR, database write, migration, seed, deployment, or implementation action was taken.
