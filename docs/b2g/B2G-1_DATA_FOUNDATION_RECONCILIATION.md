# B2G-1 — Data Foundation Reconciliation

**Date:** 2026-12-01  
**Status:** IN PROGRESS — inventory and contract design; canonical data not modified  
**Base:** `senior/b2g-0-blueprint-reconciliation-2026-12-01` @ `dde24f8b209dec363d58554e3f36ebb09cbfcfde`  
**Working branch:** `senior/b2g-1-data-foundation-2026-12-01`

## 1. Purpose and scope

B2G-1 reconciles the Jobs Grand Blueprint's data foundation with the live repository's current public datasets, relationship export, build-time integrity rules and historical evidence. This first slice inventories actual contracts, identifies unsafe or ambiguous fields/relationships, and defines the evidence needed before any schema or canonical-row change.

**No canonical dataset, database, migration, public interface, generated artifact or application code is changed in this slice.** The next implementation step depends on resolving the explicit data contract and provenance gaps below. This is not a claim that the data foundation is complete.

## 2. Exact source snapshot and files inspected

Repository: `eduapexia-hub/apexia`  
Base ref: `senior/b2g-0-blueprint-reconciliation-2026-12-01`  
Base SHA: `dde24f8b209dec363d58554e3f36ebb09cbfcfde`

| File | Observed shape at base SHA | Git blob SHA |
|---|---|---|
| `public/data/jobs/authorities.json` | 268 rows | `49b08381ec2af26409c3714860d9a094c4295b2d` |
| `public/data/jobs/authorities.csv` | CSV mirror, 268-row identity population | `25e2824bb6d97bf622dc29d704bec1409fae96ec` |
| `public/data/jobs/exams.json` | 35 rows | `5bf9c33877578fe0a68d1574d2ffad488296071b` |
| `public/data/jobs/exams.csv` | CSV mirror | `3eb35720641aa5fe87fc5948a6b2a17a6b9b8a5f` |
| `public/data/jobs/posts.json` | 348 rows | `452cc48959af428d2994a44c1d4d87c96f4b4682` |
| `public/data/jobs/posts.csv` | CSV mirror | `069e302ab604d6327f62b66eb8ffaebe5cf437c4` |
| `public/data/jobs/registers.json` | 4 register records | `895fffc3e082649ad4153d1741be93e64d83cac3` |
| `public/data/jobs/relations.json` | public relationship export + metadata | `12247f7611e666a4f8afc21ee3841ecb8ee91f55` |
| `public/data/jobs/notices.json` | 7 notice rows | `eee39799ff103b1ff3a151914e55579e6b10213a` |
| `public/data/jobs/vacancies.csv` | 7-row CSV export | `ed7d9db1d1066ed3213bdd2912bfec8d2494cbd3` |
| `app/jobs/_gen/build.mjs` | build-time dataset loading, counts, relation and dangling-reference checks | `a1ba516c62098470848fae67060f36757d7daca2` |
| `app/jobs/_gen/feeds.mjs` | deterministic CSV/RSS/sitemap generation | `3087de5c2b05a7a5c09ca7b30aced0245f0f0838` |
| `docs/m4/evidence/reconciliation/db_posts.json` | 348 historical DB-export post rows | `84e538749657e2cc25301bd55ebe1135fcea247a` |
| `docs/m4/evidence/reconciliation/post_reconciliation.json` | recorded post reconciliation result | `7cc4e99707df0c6a9599ac2920e961a0143a4a0f` |

The file `public/data/jobs/vacancies.json` does not exist at this ref (GitHub returned 404). Vacancy records are present in `relations.json` and emitted to `vacancies.csv`; do not assume a JSON vacancy source exists.

## 3. Observed repository model

### 3.1 Entity records

- **Authority:** `slug`, `name`, optional `name_bn`, `host`, `category`, comma-delimited `roles`, `public_label`, `status`, `origin`, `source_url`, contact fields and `contact_source`.
- **Exam:** `slug`, `name`, comma-delimited `authority_slugs`, free-text `stages`, `subjects`, `posts_covered`, `source_url`.
- **Post:** `slug`, `name`, `group_code`, `department_slug`, `source_url`.
- **Register:** `key`, `title`, declared `total`, `named`, and authority `members[]`.
- **Notice:** public projection includes `host`, `kind`, `title`, `memo`, `href`, `start_date`, `end_date`, `public_state`.
- **Vacancy:** rows are currently held under `relations.vacancy[]`, with `slug`, `title`, `authority_slug`, `posts[]`, `notice_ref`, dates, `kind`, `source_url`, `selection_method`.
- **Relations:** authority↔post, exam↔post, exam↔authority, register↔authority, department↔post (withheld), notice↔vacancy, plus vacancy↔post (currently empty), contacts and research-added evidence.

These are observed shapes, not yet a fully approved future schema. Current string-packed fields and relation exports must be assessed before normalising them.

### 3.2 Relationship counts in `relations.json.meta`

| Relation | DB metadata count | Public export count |
|---|---:|---:|
| departments | 50 | 0 (withheld) |
| post_department | 238 | 0 (withheld) |
| authority_post | 380 | 380 |
| exam_post | 145 | 145 |
| exam_authority | 59 | 59 |
| register_member | 70 | 70 |
| vacancy | 7 | 7 |
| notices | 7 | 7 |
| notice_vacancy | 7 | 7 |
| vacancy_post | 0 | 0 |
| authority_contact | 268 | 268 |
| research_added_evidence | 14 | 14 |

The export metadata states departments are withheld because the database has 50 department rows while `docs/NUMBERS.json` has 46 and a prior handover has 47. No department count is published. This gate remains correct and must not be bypassed.

## 4. Material data-quality and contract findings

### F-01 — Authority identity, host and route are conflated in a flat record
The authority row has one `host` and one `source_url`, while the blueprint needs separate homepage and recruitment/deep routes, and the governance model distinguishes identity, host, route and assignments. Shared hosts, multiple routes, vendors and parent/child authorities cannot be represented safely by assuming one authority = one host = one route. **Action:** model explicit source/host/route assignments with stable IDs and evidence; preserve existing authority slugs as identity keys pending approved crosswalk.

### F-02 — Trust and source evidence are not first-class in the public entity contract
Authority rows expose `public_label: "Official"`, `status`, `origin`, and `source_url`, but do not expose the blueprint's A/B/C/Legacy evidence tier, a review record, capture date, source evidence location or independent reviewer. B2G-0 already ruled that the repository's evidence-state vocabulary is richer than blueprint tiers. **Action:** define a private/internal evidence ledger and a derived public trust projection; do not convert "Official" or active to VERIFIED.

### F-03 — Exam content is free text and source-less
All 35 current exam records have `source_url=null` per the project-control roadmap and inspected examples. `stages`, `subjects` and `posts_covered` are free-text strings containing alternate descriptions separated by pipes/newlines. They do not provide structured ordered stage/paper/subject relations or source excerpts. **Action:** retain verbatim source statements, create sourced structured child records only after first-party evidence and adjudication. Existing exam rows are discovery seeds, not verified exam coverage.

### F-04 — Post records are sparse and provenance is missing
The 348 public post rows expose only name, group code, department slug and source URL. Example rows have null `source_url`; group and department are frequently null. Historical DB export includes richer fields (`corpus_id`, `origin`, `source_file`, `qualification`, `selection`, `exam_hint`, `authority_label`, `snapshot_at`) but is a historical evidence artifact, not the live public contract. **Action:** reconcile 348 post identities and preserve source lineage before enriching/publishing post qualifications or selection claims.

### F-05 — Vacancy entity and vacancy↔post linkage are incomplete
No `vacancies.json` exists; 7 vacancy objects live in `relations.json` and are exported to CSV. `vacancy_post` count is zero while the blueprint expects vacancy → post(s), stages, qualifications and apply/notice links. Some current records are panels or cancellations, not open applications. **Action:** establish notice/recruitment-cycle/vacancy/post semantics; do not equate every notice with an open vacancy or infer post links from titles.

### F-06 — Notice and vacancy records use different identity conventions
Notice records use `notice_key`/notice slug and source href; vacancy records use `slug` and `notice_ref`. Build logic documents that notice slugs may collide after 80-character truncation and uses `notice_key` for uniqueness. **Action:** retain stable immutable notice IDs and explicit foreign keys; never join on truncated slug or fuzzy title without a deterministic unique match and reviewed exception.

### F-07 — Authority roles are a packed string
`roles` is comma-delimited text and does not directly model the blueprint's distinctions between employer, exam-conducting body, notice publisher, application portal/vendor and master directory. `exam_authority[]` currently has a role value, but authority-level role and exam-level role are not a normalised, evidence-backed role taxonomy. **Action:** keep distinct role assignments with source/effective dates and evidence; no global string rewrite in this phase.

### F-08 — Registers mix named membership and declared totals
Four registers expose `total`, `named` and a member array; e.g. the WB-DA register declares 21 total but lists 21 member slugs while `named` is 8. These fields may have different historical meanings and cannot be assumed equivalent. **Action:** document the meaning and source of each register denominator; validate membership uniqueness and identity references before using totals in public counts.

### F-09 — CSV/JSON parity and generated outputs need reproducible integrity checks
CSV and JSON files exist for authorities, exams and posts; vacancies CSV is generated from relations. Build script checks selected counts, relation endpoints, duplicate IDs and generated totals. This is valuable but does not establish source accuracy, semantic correctness or full completeness. **Action:** build a standalone offline validation suite for CSV↔JSON parity, required/optional fields, stable IDs, date format, relation endpoints, uniqueness, and provenance completeness, with fail-closed handling for ambiguous joins.

### F-10 — Departments deliberately withheld; do not publish or unhide
The build script explicitly keeps departments and post_department out of public pages due unresolved 50/46/47 counts. The discrepancy is a known hold, not a missing toggle. **Action:** preserve withholding until exact row-level reconciliation, source evidence and an owner-approved publication decision.

## 5. Proposed target logical contract (design only; not implemented)

The blueprint requires the following distinct concepts. A later schema proposal should represent them separately:

1. **Authority identity** — enduring legal/public body or responsible organisation, stable canonical ID, names/aliases, lifecycle state.
2. **Host** — domain/host identity, shared-host and vendor relationships, technical operator where evidenced.
3. **Source route** — homepage, recruitment landing page, notices, results, application portal, official syllabus, archive; route belongs to a host and is assigned to one or more authorities with explicit role/evidence.
4. **Authority-role assignment** — employer/direct recruiter, exam-conducting body, notice publisher, application operator/vendor, umbrella directory; effective dates and evidence.
5. **Exam/recruitment route** — distinct exam or recruitment route with responsible conducting authority, applicable cycle, stage sequence and official source.
6. **Post/designation** — canonical role/designation; group, department and qualifications are nullable until sourced.
7. **Exam-post / authority-post / department-post relations** — explicit typed edges with provenance and uncertainty; no inferred links.
8. **Recruitment cycle / vacancy** — one cycle-specific opportunity, not the same entity as an exam or a notice.
9. **Notice/document** — immutable source artifact and notice identity, kind (advertisement, corrigendum, result, schedule, cancellation, panel etc.), issuer, published/effective dates and capture evidence.
10. **Notice-vacancy / vacancy-post / vacancy-stage links** — explicit reviewed relationships.
11. **Syllabus source and structured syllabus nodes** — separate official scheme/syllabus artifact, stage, paper, subject, topic and subtopic; editorial learning taxonomy must remain distinct.
12. **Evidence record** — canonical source URL, source type, capture/check time, publication/effective date, exact page/section/excerpt, extraction method/version, raw and normalised value, reviewer, status, conflicts and history.
13. **Trust projection** — derived from evidence and source status; blueprint A/B/C/Legacy tiers are display taxonomy only if formally mapped, not an authority for verification.

### Non-negotiable invariants for any future implementation

- Every relation endpoint must resolve to a canonical entity; no fuzzy joins or implicit role inference.
- Every factual claim has source evidence and a verification state; source-less facts remain explicitly unverified.
- Authority identity, host, route, exam, post, recruitment cycle, notice and syllabus are distinct entities.
- Recruitment-source, exam-route, official-syllabus and learning-content completeness are measured separately.
- Preserve original source text and record normalisation; conflicting official values remain visible as conflicts.
- Dates are nullable and must be validated as calendar dates; never invent a deadline or "open" state.
- Notices, panels, results and cancellations are not interchangeable with active application vacancies.
- Stable IDs and explicit foreign keys govern joins; titles, hosts and truncated slugs are not join keys.
- No public trust/verified badge without an evidence-backed, reviewable rule.
- No destructive cleanup, canonical data edit, schema migration or live write without separate scoped approval.

## 6. B2G-1 remaining work and acceptance criteria

B2G-1 remains IN PROGRESS. To seal it, the senior must:
1. Reconcile the logical model above against the actual deployed/local Jobs schema and historical export without exposing production credentials or performing writes.
2. Produce a row-level identity and relationship audit for authority, exam, post, register, notice and vacancy entities; identify duplicate/orphan/ambiguous links with exact IDs.
3. Reconcile source lineage for 35 exams and 348 posts; preserve all unverified records and distinguish discovery seeds from verified facts.
4. Resolve register denominator semantics and department 50/46/47 discrepancy from evidence; department publication remains blocked pending owner decision.
5. Define versioned JSON/CSV schemas and migration/compatibility strategy; include no-breaking-change policy for existing generated pages and consumers.
6. Specify source-evidence record schema and derived trust rules; do not collapse blueprint tiers into verification statuses.
7. Add and run offline deterministic validators against the exact candidate SHA (no network, no secrets, no Actions) covering parity, uniqueness, endpoint validity, date values, provenance and ambiguity.
8. Produce a reviewed implementation plan with exact files and rollback path. Any canonical dataset/schema migration remains a separate approval boundary.

**Current disposition:** IN PROGRESS — foundational inventory and logical contract design documented; no canonical data changes; no validation suite yet added/run. B2G-2 and later packages must wait for B2G-1 acceptance unless a recorded dependency review says otherwise.

## 7. Read-only row-level integrity scan — exact base snapshot

A deterministic in-memory scan was run over the complete JSON arrays fetched from the exact B2G-0 base ref (no repository data was changed). This is a read-only diagnostic, not yet a committed reusable validator or full CSV parity test.

| Check | Result |
|---|---:|
| Authority rows / duplicate slugs | 268 / 0 |
| Exam rows / duplicate slugs | 35 / 0 |
| Post rows / duplicate slugs | 348 / 0 |
| Register rows / duplicate keys | 4 / 0 |
| Notice keys / duplicate keys | 7 / 0 |
| Vacancy rows / duplicate slugs | 7 / 0 |
| authority_post dangling endpoints | 0 / 380 |
| exam_post dangling endpoints | 0 / 145 |
| exam_authority dangling endpoints | 0 / 59 |
| register_member dangling endpoints | 0 / 70 |
| notice_vacancy dangling notice/vacancy endpoints | 0 / 7 |

Missing-value counts from complete arrays:
- Authorities: 50/268 have no host; 42/268 have no source_url.
- Exams: 35/35 have no source_url.
- Posts: 348/348 have no source_url; 234/348 have no group_code; 133/348 have no department_slug.
- Vacancy-post links: 0/7.
- Observed vacancy kinds: panel, application-window, cancellation. Observed notice kinds: panel, recruitment, cancellation.

The scan found no duplicate primary slugs/keys in these six JSON collections and no dangling endpoints in the five tested relation families. This does **not** establish official-source correctness, complete population coverage, semantic validity, date correctness, source provenance, CSV↔JSON parity or that every intended relation has been modelled. In particular, zero dangling links can coexist with incomplete or wrongly assigned links.
