### Remaining post provenance triage — Session 80

The 11 rows still lacking accepted external source evidence are explicitly triaged in `B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md`: six co-operative posts without exact first-party notices; composite/alias or scope issues for combined assistant-teacher, LDC, special-education and SDO rows; and one Machine Learning Engineer with no official source found. No canonical post edits.

### External official post-source verification — Session 80

The historical corpus remains 321/348 internally traced and 27/348 internally untraced. A separate official-source audit now verifies 10 of those 27 internal-untraced rows: three Child Helpline posts (DCRT Memo 1273/CRT), four school-teaching posts (WBBPE/WBSSC), and three college-service posts (WBCSC). Twelve have exact source matches, four require identity/title review, and eleven internal-untraced posts still lack external source records. The public `posts.json` `source_url` remains null for all 348 rows; no canonical post data changed. See `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`.

### PSC exam content/cycle review — Session 80

Targeted first-party review of 12 PSC-linked exam records identified six rows requiring cycle/content correction: `sae-psc` title/subjects conflict with official Junior Engineers Advt. 09/2022; `mvi` conflates 2019 Non-Technical and 2024 Technical cycles; `icds-supervisor` omits Female Only and AWW/CW scope; `kps` omits original WBSSC authority and the 150-mark two-part written scheme; `misc-services` current post list is incomplete against the 19-post 2024 detailed advertisement; `forest-service` omits the Sub-Ordinate Forest Service in the official 2018 cycle title. See `B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`. F03 remains HIGH / OPEN; no canonical exam rows changed.

### Vacancy/post reconciliation and notice freshness — Session 80

All seven vacancy notices were reviewed against official district/department pages. The official CMOH/Samiti/1039 PDF lists four Purulia Health roles and names the District Level Selection Committee; CMOH/Samiti/990 lists eight AYUSH roles and also names the District Level Selection Committee. The official Bankura and Purulia notice pages confirm the other notice titles/date windows. A candidate matrix proposes 12 vacancy_post edges across five vacancies and seven new post identities, but no canonical edge or post was added. vac-003's 2 MB attachment and the original Bankura Memo 5863 PDF could not be read; no mapping is inferred. Full details: `B2G-1_VACANCY_POST_RECONCILIATION_2026-12-01.md`.

Two existing post rows have department context conflicts: `staff-nurse` points to UDMA while the Purulia CMOH notice is Health & Family Welfare; `additional-inspector-bcw-td` points to Animal Resources Development while the Bankura notice is BCW & TD. The hidden DB `post_department` table has 238 rows but public export has 0, preventing safe reconciliation.

Notice-state freshness: `relations.meta.exported_on=2026-11-22`; `vac-007` end date 2026-11-19 but stored `public_state=closing-soon`, stale at export; `vac-006` end date 2026-11-26 and state=open was valid at export but is expired as of 2026-12-01. F16 MEDIUM / OPEN. The enhanced validator now warns on stale state at export date.

### Exam-authority semantics — additional Session 80 finding

All 59 `exam_authority` edges currently use role `conducting`. Primary-source review identified material mismatches: `coop-bank` is linked to the Municipal Service Commission despite a cooperative-service framework; `gp-ps` is linked to DLSA/WBSLSA despite P&RD's district-level selection committee framework; `power-je`/`power-oe` link to regulator WBERC while WBSETCL is missing; and the Calcutta High Court application portal is marked conducting. See `B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`. F07 is now HIGH / OPEN. No canonical edges were edited.

## Session 80 — historical lineage, WB-DA semantics and export maintenance (2026-12-01)

Read-only historical source reconciliation now distinguishes internal corpus trace from first-party verification. All 35 current exams map by normalized name to 35 historical exam records with 56 source-row references (32 in `1stSearch__CSV.pdf.txt`, 24 in `2search__CSV.txt`); current `source_url` remains null for 35/35. The 348-row post provenance ledger reconciles exactly to the public post population: 321 internally traced (263 W2-source-line, 50 M1-exact, 5 M3-token-set, 3 M2-normalised) and 27 explicitly UNTRACED (14 no matching line in the corpus; 13 alias-only). Current `source_url` remains null for 348/348. Internal corpus matches are not official-source verification. Full detail: `B2G-1_SOURCE_LINEAGE_AUDIT_2026-12-01.md`.

WB-DA denominator semantics are reconciled: historical `registers_m1.json` contains the original eight named authorities, matching current `named=8`; current `total=21` and `members=21`. The 13 additional members are research-added and have null canonical `evidence_url`; all 21 current member names now match the official UDMA enumerated list in `docs/b2g/evidence/wbda-udma-source-2026-12-01.json`. The source page's narrative says “21 other” after describing KMDA while the table enumerates 21 including KMDA, so the statewide denominator remains qualified. F08/F12 are RESOLVED WITH QUALIFICATIONS; row-level evidence linkage and source-count interpretation remain under F02.

Department counts are distinct observed populations: 50 `jobs.department` rows (also 50 recovered seed tuples), 46 authority rows with category `departments`, 53 IGOD directory observations, 40 corpus blocks (37+3), and an untraced prior 47 count. These are not interchangeable denominators. Exact 50-row DB identity/relation reconciliation remains unavailable; departments and `post_department` remain withheld. F10 stays OPEN.

A guarded static exporter was added at `app/jobs/_gen/static-csv.mjs`. Default `--check` is read-only; writes require both `--write` and `--confirm-static-csv-overwrite`. It was not run in this session. F15 is IMPLEMENTED / AWAITING OWNER CHECK. The offline validator now checks historical exam/post lineage and WB-DA semantics; Session 79's runtime PASS applies to the prior validator version, so the enhanced version needs a fresh owner-run Termux execution.

No canonical JSON/CSV, generated output, DB, Supabase, production, secrets, Actions, billing or deployment changes. B2G-1 remains IN PROGRESS / NOT ACCEPTED.

---

## Session 78 — six-download export audit and validator expansion (2026-12-01)

The Session 77 audit was extended to all six public CSV downloads listed in `app/jobs/_gen/build.mjs`. At data SHA `d8cad70001b9a48d4de221022497d0d78c292a06`, all six conform to their observed export contracts: authorities 268/268, exams 35/35, posts 348/348, notices 7/7 (row-order comparison because the public projection has no stable ID), registers 4/4 (members JSON parsed to the same array), and vacancies 7/7 (byte-for-byte match to the pure `vacancyRows()` + `buildVacanciesCsv()` output). The feed generator's write/delete `generate()` function was not called.

The offline validator now checks all six downloads. Static CSVs use declared ordered projections and legacy `cell()` serialization; vacancies.csv is compared with the pure in-memory feeds builder. Synthetic fixtures now cover projection omissions, multiline normalization, JSON-array cells and positional notice rows. **Corrected six-download Termux execution remains pending.**

The original `apexia_kit/tools/m1c_exports.py` is absent from the current tree. The M4 script reproduces its `cell()` behavior and posts projection, but no maintained in-repository generator exists for the five static CSV downloads. F15 remains OPEN. Do not regenerate or hand-edit those files without a separately reviewed maintenance plan. No canonical JSON/CSV, RSS, sitemap, HTML, database or production file was changed. See `docs/project-control/session-reports/SESSION-2026-12-01-78-senior-B2G-1-six-download-audit-and-validator-expansion.md`.

---

## Session 77 — export-contract audit and validator correction (2026-12-01)

Session 76's initial validator run is retained as observed runtime evidence, but its CSV failure interpretation is superseded. The authorities and posts CSVs are ordered public projections, not full JSON mirrors: authorities omits `name_bn` and `contact_source`; posts omits `department_slug`. The M4 `regen_public_posts.py` script explicitly writes the four-column posts projection and reproduces the legacy `m1c_exports.cell()` serializer (split lines, trim, drop empty lines, join with ` | `).

At exact data SHA `d8cad70001b9a48d4de221022497d0d78c292a06`, an independent read-only comparison using those declared projections and the exact cell rule found 0 residual differences: authorities 268/268, exams 35/35, posts 348/348. The 41 raw exam differences are all the legacy newline-to-` | ` representation, and already existed in the original M1b export commit `dab028c1a04bbfcf51ca3ceec5be45cc7654ebaa`. Session 74's five authority whitespace-only and zero post differences are consistent with the common-field comparison. Session 76's two header failures were false positives from requiring full JSON headers.

The validator now declares ordered projection headers and compares via legacy `cell()`; fixtures cover projection omissions and newline encoding. **Corrected runtime execution is pending**; do not claim a validator PASS until the owner runs the updated snapshot. The original `apexia_kit/tools/m1c_exports.py` is not present in the current tree, so in-repo regeneration of all three legacy CSVs remains a maintainability finding. No canonical data or CSV was modified. See `session-reports/SESSION-2026-12-01-77-senior-B2G-1-export-contract-audit-and-validator-correction.md`.

---

## Session 76 — exact-snapshot validator execution addendum (2026-12-01)

The owner executed the committed offline validator locally in native Termux with Node.js v24.22.3 against pinned SHA `d8cad70001b9a48d4de221022497d0d78c292a06`. ZIP integrity and extraction passed; fixture-only mode returned PASS. Full validation returned BLOCKED — 8 checks passed, 4 warnings, 16 failures. Six relation families were scanned (authority_post 380, exam_post 145, exam_authority 59, register_member 70, notice_vacancy 7, vacancy_post 0); departments remain withheld.

Exact-snapshot inspection confirmed three parity/schema blockers: (1) authorities JSON has `name_bn` and `contact_source` fields absent from authorities.csv; (2) posts JSON has `department_slug` absent from posts.csv; (3) exams have 41 strict field differences: 25 stages, 12 subjects and 4 posts_covered. The validator's console truncates field values to 100 characters; independent parsing of the exact snapshot confirmed the difference count and distribution. Session 74 had reported five authority whitespace-only differences and posts parity PASS, so that discrepancy must be reconciled against snapshot/history and not silently overwritten.

Warnings remain: all 35 exams and 348 posts lack source_url; WB-DA total=21/named=8/members=21 semantics unresolved; no vacancy-post edges exist. No canonical JSON/CSV, relation, generated output, database, production, billing, Actions or deployment change occurred. Do not regenerate or repair exports until schema authority, generator path, consumers and rollback are reviewed. Full evidence: `docs/project-control/session-reports/SESSION-2026-12-01-76-senior-B2G-1-exact-snapshot-validation.md`. B2G-1 remains IN PROGRESS / NOT ACCEPTED.

---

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


## 8. Row-level reconciliation and export parity audit — 2026-12-01 (Session 74)

**Snapshot:** B2G-1 working branch before this documentation-only audit; source arrays were fetched in full and inspected in memory. No source dataset or application file was edited.

### 8.1 Identity and relation audit

- Primary IDs are unique: 268 authority slugs, 35 exam slugs, 348 post slugs, 4 register keys, 7 vacancy slugs and 7 immutable notice keys. No duplicate authority host values were found among populated hosts.
- All tested endpoints resolve and no duplicate edge tuples were found: authority_post 380/380; exam_post 145/145; exam_authority 59/59; register_member 70/70; notice_vacancy 7/7. All 7 vacancy authority slugs resolve. Date values in the 7 vacancy and 7 internal notice records pass strict YYYY-MM-DD calendar-date validation where populated.
- Exam authority_slugs free-text values all resolve to authority slugs; every one of the 35 exams has at least one corresponding exam_authority relation. The relation role observed is conducting (59 edges).
- The 7 notice-vacancy links resolve against relations.notices[].notice_key and vacancy slug. Each vacancy resolves to exactly one notice under the generator's current rule: exact normalized memo/notice_ref; for records with no memo, exact normalized title. No fuzzy slug join was used.
- Two Purulia health recruitment notices share the same truncated display slug (recruitment-notification-under-department-of-health-family-welfare-office-of-the) but have distinct notice_key values ending 4a3377cc and 98584f30, and distinct memo references. This is a confirmed collision in display slug, not an orphan; notice_key is the only safe identity key for these records.
- All four register member arrays match the exported register_member relation sets exactly (70 total members, no duplicate members or dangling authority slugs). However, WB-DA declares total=21, named=8, and lists 21 member slugs while the other registers list 7/7, 11/11 and 31/31 respectively. The data does not explain what named means, so denominator semantics remain unresolved and must not be inferred.
- vacancy_post remains empty (0 edges); every vacancy's posts array is empty. This is an absent relationship population, not a dangling-reference defect.

### 8.2 CSV ↔ JSON parity

The CSV files were parsed with an RFC-4180-style in-memory parser and compared field-by-field against the paired JSON projection:

| Pair | Rows | Strict field differences | Whitespace-only differences | Result |
|---|---:|---:|---:|---|
| authorities JSON ↔ CSV | 268 | 5 | 5 | Equivalent after line-ending/whitespace normalisation; exact byte-value parity not established |
| exams JSON ↔ CSV | 35 | 41 | 0 | **FAIL — substantive field divergence** |
| posts JSON ↔ CSV | 348 | 0 | 0 | PASS for compared fields |

Exam CSV differences: stages 25 fields, subjects 12 fields, posts_covered 4 fields. Examples include embedded newline content being replaced by a separator or omitted (Written Exam, newline Interview versus Written Exam, pipe Interview; Written Exam, Typing newline Test versus Written Exam, Typing pipe Test). Do not treat these as harmless whitespace differences; the exported field values differ. Authority CSV's five differences are in address and disappear after whitespace/line-ending normalisation. No CSV was regenerated and no JSON/CSV values were changed.

vacancies.csv has 7 data rows matching the 7 vacancy records by population; this audit did not certify every generated output field against a fresh local invocation of the feed generator. Its source is relations.vacancy[], not a nonexistent vacancies.json.

### 8.3 Source lineage and provenance

- All 35 exam rows have source_url=null; their authority links resolve, but no first-party source evidence is attached in this public export. Stages, subjects and posts covered remain free text.
- All 348 public post rows have source_url=null. All 348 slugs match the historical 348-row DB post export one-to-one; that historical artifact contains corpus_id, origin, source_file, snapshot_at, exam_link_state and other fields. The historical reconciliation records 27 post rows as untraced_csv_rows; those 27 slugs remain explicitly listed in post_reconciliation.json. Exact identity match to a historical export is not the same as first-party source verification.
- docs/NUMBERS.json records 132 posts linked to at least one examination, 216 without an exam link, 145 exam-post edges and only 16 exam-post edges carrying a file and line. The public relation export omits those evidence details; do not claim the remaining links are independently source-verified from the public files alone.
- Authority gaps remain 50/268 without host and 42/268 without source_url. These are missing-value counts, not proof those authorities are invalid.

### 8.4 Department discrepancy — still blocked

docs/NUMBERS.json gives 46 authorities in category departments; relation metadata records 50 rows in jobs.department; earlier handover states 47. The same numbers file records 37 department corpus blocks and 3 rows added in W1, but that arithmetic alone does not reconcile the database's 50 department identities or the 47 handover count. relations.departments and post_department remain withheld from the public export. No attempt was made to unhide or infer the missing rows.

### 8.5 Disposition

The row-level identity and tested edge checks pass with the qualifications above. CSV/JSON parity fails for exams. Exam/post source evidence remains incomplete; 27 post records remain listed as untraced; register denominator semantics and department identities remain unresolved; vacancy-post links remain absent. B2G-1 therefore remains **IN PROGRESS / NOT ACCEPTED**. Next: implement deterministic offline validators and fixtures, run them on a locally available exact snapshot, define versioned schema contracts and compatibility policy, and disposition findings. No canonical data edits, database queries/writes, schema migration, Actions, paid resources, merge or deployment were performed.


## 9. Offline validator implementation — Session 75

Added `app/jobs/_tests/assert-b2g1-data-foundation.mjs` as a standalone, read-only Node.js validator, with synthetic regression fixtures at `app/jobs/_tests/fixtures/b2g1-data-foundation.json`. Coverage includes stable IDs, duplicate relation edges, endpoint integrity, exam-authority assignments, populated date validity, exact memo/reference and no-memo title notice matching, register member-array parity, and paired JSON/CSV field parity. Authority parity permits whitespace-equivalent differences only; exam and post parity are strict.

The initial validator treated raw multiline JSON values as strict CSV mismatches. Sessions 77–78 corrected this by enforcing declared CSV projections and the legacy `cell()` serializer across all six downloads; the independent exact-SHA audit found zero residual export differences. The validator remains read-only. Missing exam/post provenance, unresolved register denominator semantics and absent vacancy-post links remain warnings, not silently accepted. Departments must remain withheld.

**Execution status: NOT RUN / NOT VERIFIED.** The repository connector provides file operations, not a local Node.js runtime. No Codespace or Actions workflow was started. The prior Session 74 parity numbers are baseline audit evidence, not output from this new validator. Invocation and interpretation are documented in `docs/b2g/B2G-1_OFFLINE_VALIDATION.md`.

B2G-1 remains **IN PROGRESS / NOT ACCEPTED** until the validator is executed against an exact snapshot and the remaining provenance, register, department, compatibility and rollback gates are resolved. No canonical JSON/CSV, generated output, application behavior, database, schema, production, billing or deployment changes were made.
