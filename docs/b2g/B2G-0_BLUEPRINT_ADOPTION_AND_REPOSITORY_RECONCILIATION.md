# B2G-0 — Blueprint Adoption and Repository Reconciliation

**Date:** 2026-12-01  
**Status:** SEALED — documentation/reconciliation scope only  
**Owner authority:** User instruction in this session: adopt the uploaded *05 — Grand Blueprint: The APEXIA Jobs Universe* as the Jobs product reference, reconcile it against the repository, create whatever documentation is needed, and allow B2G to proceed independently while B2F G-11 remains deferred.  
**Repository base verified:** `senior/m5-b2f-acceptance-2026-11-29` @ `6caed65ead9599740e3024f808a75fb2370aae56`  
**Working branch:** `senior/b2g-0-blueprint-reconciliation-2026-12-01`

## 1. Authority and source hierarchy

1. Owner-approved decisions and the live repository's project-control records govern execution, security, evidence and acceptance.
2. The uploaded PDF is adopted as the **primary Jobs product/UX north star**: information architecture, user journeys, editorial honesty, performance intent and the proposed M1–M9 capability sequence.
3. Existing source datasets, architecture, code, tests and prior audit records establish what is currently implemented or verified. The PDF does not overwrite them.
4. Any difference between the blueprint and repository is a reconciliation item, not permission to silently replace canonical data, schemas, security rules, runtime infrastructure or acceptance gates.

The PDF's M1–M9 labels are blueprint milestones only. They are not repository M5 gates G-01…G-13, existing work-register B0…B11/R0…R11, or this additive B2G-0…B2G-9 execution track.

## 2. Repository reality reviewed

At the verified base SHA the repository already contains a substantial Jobs implementation and evidence footprint; B2G is not a greenfield build. The reviewed tree includes:
- `app/jobs/pages/jobs.js`, `app/jobs/pages/search.js`: existing Jobs hub/search page implementations.
- `app/jobs/_data/`: data documentation and search-alias provenance.
- `app/jobs/_gen/`: generated Jobs assets.
- `app/jobs/_watch/`: reader, discovery, persistence, source-capture and source-family/watchdog code.
- `app/jobs/_tests/m4/`, `app/jobs/_tests/m5/`, `app/jobs/life/`: existing test and related application areas.
- `public/data/jobs/`: canonical public Jobs data (including authority and exam inventories).
- `docs/m4/`, `docs/m2b/`, `docs/m5/`, `docs/project-control/`: prior UX, test, evidence and governance records.

Repository project-control records at this SHA describe distinct workstreams: R1 source universe; R2 authority/host/route reconciliation; R3 role classification; R4 exam inventory; R5 syllabus handoff; R6 readers; R7 classifier; R8 persistence; R9 integration/regression; R10 M5 acceptance; R11 M6 proposal. Those remain authoritative and retain their existing IDs/statuses.

## 3. Blueprint-to-repository reconciliation matrix

| Blueprint area | PDF requirement / intent | Existing repository evidence | B2G disposition |
|---|---|---|---|
| Authority universe | 218 unique official hosts, 14 categories; named bodies without URLs; district coverage | 268 authority identity corpus; historic 145 P4 hosts and 62 M5 assignments are separate populations; R1 qualified and R2 open | Reconcile identities, hosts, routes and category taxonomy; do not replace existing populations with 218 |
| Confidence/trust | A/B/C/Legacy tiers, inherited from corpus | Repository evidence vocabulary and source provenance are richer and use VERIFIED/PARTIALLY VERIFIED/UNVERIFIED/CONTRADICTED/BLOCKED/NOT APPLICABLE | Keep repository evidence vocabulary canonical; create a documented display mapping only after review; never convert unverified to verified |
| Exam inventory | 55 rows / 38 distinct exams across two source tables, linked to bodies, posts, stages and subjects | `public/data/jobs/exams.json` has 35 records with `source_url=null` per project-control evidence; R4 PARTIAL | Treat PDF tables as research input requiring row-level source and duplicate/route reconciliation; no canonical promotion yet |
| Post/role model | Group A/B/C post tables; employer vs examiner vs publisher vs apply portal distinctions | Existing authority role workstream and R3 not started; R2 adjudications open | Preserve distinct role relations and direct recruitment lane; don't infer roles from host ownership |
| Hub UX | One /jobs hub, three vertically stacked shelves: Open Right Now; Every Website A–Z; Exam Websites; unified search | Existing Jobs page/search and generated indexes are present; M4 evidence exists | Audit and adapt existing implementation; no parallel hub or router |
| Detail UX | Vacancy, authority and exam detail pages; saved, policy, offline and not-found | Existing route/test structure exists; M4 route evidence and tests present | Compare route-by-route and record gaps; do not assume complete coverage from file presence |
| Watchdog Tier 1 | Cloudflare Worker cron, source diffing, Supabase append-only notice store, publish gate | Existing `app/jobs/_watch/` reader/discovery/persistence code and separate B2F persistence/security work | Architecture review required; no duplicate Worker/database, no live write, no auto-publish implementation under B2G-0 |
| Watchdog Tier 2 | GitHub Actions hourly browser audit/news wire/archive corroboration | Existing capture/test workflows and user-directed $0 Actions usage stop | Actions execution prohibited; future design must have a non-billable verified path and owner review |
| Learning handoff | examSlug → syllabusEngineSlug, official syllabus or explicit not-mapped state | R5 syllabus handoff NOT STARTED; current exam sources unverified | Keep separate syllabus completeness dimension; no fabricated or inferred syllabus mapping |
| PWA/offline | Saved items, offline sheet, SW versioning and cold offline read | Existing app PWA/service-worker implementation requires targeted route verification | Audit existing behaviour; do not assume or duplicate |
| QA/performance | Accessibility, Lighthouse, browser screenshots and numeric budgets | Existing M4/M5 test/evidence structure; blueprint targets are not yet measured here | Treat targets as proposed acceptance goals; establish reproducible measurements before claims |

## 4. Denominator and source discrepancies — explicitly unresolved

1. **218 hosts** in the PDF is not the same denominator as **268 authority identities**, **145 historical P4 hosts**, or **62 reconstructed M5 assignments**. No arithmetic reconciliation is valid without a row-level crosswalk and definitions.
2. The PDF states **55 exam rows across 38 distinct examinations**; repository records state **35 existing exam records**, all historically lacking official source URLs. Rows, distinct exams and repository records are not interchangeable.
3. PDF tiers (61 A, 41 B, 116 C, 4 legacy) are a corpus-level confidence model; repository evidence states are evidence-review outcomes. No direct one-to-one equivalence is approved.
4. PDF's proposed Tier 1/2 watchdog stack (Cloudflare Worker, Supabase, GitHub Actions, external corroboration) is a proposal, not evidence of existing deployment or free availability under the owner's account. No such resources may be created or enabled by this adoption.
5. The PDF's automatic publish rule (Tier-A official domain or two independent credible sources) is not approved as a live production publish gate. The existing fail-safe classifier, provenance and human/security controls must be reconciled first.
6. PDF performance goals (<1.0s LCP on 4G budget Android, ≤90 KB gzip added JS, <16ms search, 60fps list) are targets, not measured facts.
7. PDF's 23-district route-pattern assertions and 36 deep links require source-by-source verification before operational use.
8. PDF contains 4 addresses and no phone numbers according to its own summary; contacts remain optional/unverified until first-party evidence is captured.

## 5. Product rules adopted as requirements, subject to existing governance

- Preserve the single Jobs hub with three vertically ordered shelves as the target UX.
- Keep all government/public authority websites distinct from exam routes.
- Preserve direct recruitment/merit hiring separately from examination-led hiring.
- Distinguish authority, employer, examiner, notice publisher, technology vendor and application portal.
- Never invent vacancy counts, dates, fees, age, qualification, syllabus, posts, roles or source health. Missing values render as “Not published” / “Not mapped yet” as appropriate.
- Preserve legacy/dissolved bodies with explicit warnings rather than silently deleting them.
- Show conflicting official values as conflicts, not silently choosing one.
- Retain provenance, capture/check dates and uncertainty internally; user-facing freshness must not imply a fabricated timestamp.
- Keep the owner-locked gold/cream design tokens and accessible, text-legible status shapes.
- Performance and offline requirements must be measured on reproducible devices/environments; targets do not equal acceptance evidence.

## 6. Architecture and safety decisions

- No new schema, migration, database table, Supabase setting, production data write, Edge Function, Worker, cron, GitHub Action or deployment is authorized by B2G-0.
- Existing `app/jobs/_watch/` and M5 persistence work must be mapped before any watchdog changes. Avoid parallel infrastructure.
- User's strict $0 total budget is binding. No paid services, trials requiring billing, resource creation, payment method or billing activation.
- GitHub Actions must not be triggered; existing $0 usage stop remains in force.
- Production Supabase remains untouched. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. B2F and M5 are not sealed/accepted.
- No merge or deployment without separate explicit owner approval.
- The user has ended junior delegation; senior remains sole developer/project controller.

## 7. Provisional B2G execution map

These IDs are additive B2G work packages, not replacements for B0–B11/R0–R11 and not renames of repository M5 gates.

| Proposed package | Blueprint capability | Entry condition / focus |
|---|---|---|
| B2G-0 | Blueprint adoption and repository reconciliation | **SEALED** by this document and linked acceptance record |
| B2G-1 | Data foundation | Reconcile authority/exam/post/vacancy schemas, populations, provenance, generator/validator before data changes |
| B2G-2 | Design system | Audit tokens, components, status/trust badges and accessibility |
| B2G-3 | Jobs hub and search | Audit three shelves, unified search, navigation and performance |
| B2G-4 | Detail routes | Audit vacancy/authority/exam/policy/saved/offline/not-found route coverage |
| B2G-5 | Watchdog Tier 1 | Architecture/security/cost review first; no live resources until separately approved |
| B2G-6 | Watchdog Tier 2 | Walled-host and corroboration strategy; Actions remains prohibited unless owner changes budget stop |
| B2G-7 | Learning/Syllabus handoff | Official syllabus provenance and explicit unmapped states |
| B2G-8 | PWA/offline | Verify saved/offline/service-worker behaviour and failure recovery |
| B2G-9 | Final QA | Accessibility, performance, browser, offline and live checks with owner-approved deployment boundary |

Order may be refined only by a recorded senior decision and must preserve dependency safety. B2G-1 must not start until B2G-0 is sealed.

## 8. B2G-0 acceptance record

All B2G-0 deliverables are documentation/reconciliation only:
- [x] Exact owner instruction and sequencing decision recorded.
- [x] Uploaded 13-page blueprint reopened and reviewed in full.
- [x] Live repository branch and exact starting SHA verified.
- [x] Existing Jobs implementation areas and control workstreams inventoried.
- [x] Blueprint requirements mapped to existing paths/workstreams and dispositions.
- [x] Material denominator, trust-model, architecture, automation, and performance discrepancies explicitly registered.
- [x] Scope exclusions, $0/security boundaries and no-merge/deploy constraints recorded.
- [x] Provisional B2G-1…9 execution map created without overwriting existing work IDs.
- [x] B2G-0 acceptance criteria satisfied; no unresolved B2G-0 documentation task remains.

**Limitations:** this is a repository-level documentation reconciliation, not a full code audit, visual/device test, source-by-source 218-host validation, performance measurement, runtime verification or production acceptance. Those belong to later work packages.

**Final disposition:** **B2G-0 SEALED** (documentation/reconciliation scope only). B2G-1 is now eligible to be scoped. B2F G-11 remains deferred and open; B2F/M5 remain unaccepted.
