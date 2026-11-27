# 04 — Architecture and System Completeness

## 1. Architecture verdict

The audited branch contains a real modular reader foundation, but not a complete operational watch engine. Its most defensible current boundary is: offline-testable parsers and discovery adapters produce source-bound, checksum-protected Stage 1 and Stage 2 objects in memory. Persistence, scheduling and lifecycle are not implemented by these modules.

## 2. Implemented architecture

~~~mermaid
flowchart TD
  A[Source-specific captured page or injected fetch response] --> B[Family adapter]
  B --> C[Listing parser and discovery]
  C --> D[Reader result with state and pagination evidence]
  D --> E[Common family publication gate]
  E --> F[Stage 1 verbatim card]
  F --> G[Stage 1 checksum verification]
  G --> H[Stage 2 additive enrichment]
  H --> I[In-memory JSON output]
  I -. not implemented in M5 reader modules .-> J[Durable persistence]
~~~

The diagram deliberately shows persistence as a gap, not as an implemented step.

## 3. Component assessment

| Component | Actual location | What exists | Demonstrated behaviour | Remaining gap |
|---|---|---|---|---|
| Authority identity data | public/data/jobs/authorities.json | 268 authority identity records | JSON file and structure inspected | No parser field; not a complete recruitment source register |
| P4 readiness | docs/m5/evidence/register_source/P4_PARSE_READINESS.md | 145-host snapshot | Counts and host rows inspected | Historical snapshot; not current health |
| M5 assignment registry | docs/m5/M5_FAMILY_ASSIGNMENTS.csv | 62 reconstructed rows | Row count, family distribution and dispositions inspected | Original crosswalk missing; 13 family + 2 listing decisions open |
| Stage 1/Stage 2 contract | app/jobs/_watch/contract.py | In-memory builders, checksum, validation | Contract tests in M5 suite | No persistence |
| Table reader | app/jobs/_watch/reader_table.py | Standard-library HTML table parser, strict date parsing, kind classifier | Fixture tests | Only proven layouts are covered; Alipurduar sample conflict |
| Discovery/pagination | app/jobs/_watch/discovery.py | Same-host next-link traversal, declared count comparison, loop/bound/error stops | S3WaaS fixture tests | No generic support for arbitrary pagination patterns; Bankura discrepancy |
| Common family adapter | app/jobs/_watch/family_reader.py | Publication gate and Stage 1/2 construction | Family-reader tests | No database write, schedule or lifecycle |
| WordPress REST | app/jobs/_watch/wp_rest.py | API root discovery, collections, pagination, attachment/media resolution | Offline REST tests | Source-specific real-host profile/route coverage remains partial |
| WordPress HTML | app/jobs/_watch/wp_html.py | HTML tree parser, item profiles, table profiles, link groups, next-page handling | Four captured HTML profiles and fixtures | Three of seven assignments remain non-reader/open; source freshness |
| WordPress dispatch | app/jobs/_watch/wp_dispatch.py | REST-first/HTML fallback and exact profile binding | Dispatch tests | Does not create an exhaustive source registry |
| WordPress profiles | app/jobs/_watch/wp_profiles.py | Four evidence-bound host profiles | Captured-source fixtures and tests | Profile verification is not authority crosswalk verification |
| WBCSC custom reader | app/jobs/_watch/custom_wbcsc_reader.py | Source-specific ASP.NET ListView first-page parser | One captured page, 15 records | ASP.NET DataPager pages 2–4 require postback; PARTIAL |
| Source capture | app/jobs/_watch/source_capture.py and capture probes | Capture metadata/provenance helpers and host probes | Capture workflows and manifests | Captures are route-specific historical snapshots |
| NIC | No NIC-specific reader module found under app/jobs/_watch/ | Two assignments in register | No demonstrated reader | Both assignments require source-specific inspection |
| Legacy feed intake | supabase/functions/feed-fetcher/index.ts | Deno Edge Function with source whitelist, extraction/classification/scoring, feed_items writes | Repository code and schema docs | Separate legacy data path; not M5 contract integration |
| Database | supabase/schema.sql, supabase/step515_liveboard.sql and migrations | notifications_posts, sources, feed_items and other application tables | Repository SQL inventory | No job_notices DDL found; deployed schema unknown |
| Tests/CI | app/jobs/_tests/m5 and .github/workflows | 211-test offline suite and capture workflows | Run 45579528522 and earlier runs | No exhaustive live end-to-end publication test |

## 4. Source discovery and registry

The current authority JSON is an identity/content dataset, not a technical reader registry. It has no parser/family mapping field. The P4 readiness snapshot provides an older 145-host assessment. The M5 assignment CSV provides a 62-row reconstructed subset. These should remain separate until a source-backed reconciliation exists.

A robust future registry should distinguish:
- Authority identity.
- Legal/institutional relationship.
- Official domain and aliases.
- Recruitment responsibility.
- Individual recruitment listing route.
- Route type and technical family.
- Robots/access disposition.
- Reader profile.
- Capture evidence and freshness.
- Pagination state.
- Notice extraction status.
- Whether the source is current, archive-only, non-recruitment or excluded.

This is a recommendation, not an existing schema.

## 5. Reader family assessment

### 5.1 S3WaaS

The shared table reader is standard-library and offline-testable. The discovery module follows the listing's own same-host next link, stops on loops, fetch errors, cross-host links or a configured bound, and records the site's declared page count as a claim rather than using it to invent pages.

Two fixtures exist: Alipurduar and Bankura. Alipurduar's fixture does not reproduce the five P4 sample items. Bankura's first page declares 42 pages; its page-two fixture is empty and has no next link. Neither discrepancy supports a claim of comprehensive S3WaaS coverage.

### 5.2 WordPress

The REST reader handles API discovery, pagination metadata, relation links, attachment/media resolution and failure states. The HTML reader handles captured page structures and host-specific profiles. The dispatch layer requires exact evidence-bound profiles.

Four profiles have captured source evidence:
- Calcutta Tramways career link group.
- SCERTWB notifications table.
- WBSWC Job Opportunities table (not the P4 vacancy page).
- WBTIDCL careers table.

Three WordPress assignments remain non-reader/open: Anagraha robots timeout, WBGDRB content mismatch and WBLLROA document archive.

### 5.3 Custom HTML / ASP / JSP

The WBCSC parser is source-specific and reads only one captured page. It detects enabled DataPager Next/Last controls and refuses Stage 1 publication while pagination is incomplete. Other recorded outcomes are historical archive, blocked robots redirect, robots timeout and P4 route mismatch. No custom reader is verified end-to-end.

### 5.4 NIC

Two NIC-labelled assignments are present in the register. No NIC-specific reader module was found in the audited M5 reader tree. The source-family label alone is not evidence that a NIC API or reader exists.

### 5.5 Unsupported and browser-dependent sources

The P4 snapshot records 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND. These are historical states, not evidence that the source has no recruitment content. Browser-assisted capture is a scope decision; it must not be silently replaced with a guessed endpoint or a robots bypass.

## 6. Pagination and completeness

Pagination must be evaluated separately from parsing. A parser may successfully extract one page while the listing remains incomplete. The current code has meaningful safeguards, but its generic support is limited to mechanisms it recognises.

- S3WaaS: same-host next-link traversal and declared page-count discrepancy reporting.
- WordPress REST: Link/total-page metadata and collection traversal; missing pagination metadata is treated as partial where completeness cannot be proved.
- WordPress HTML: source-provided next-page links; pages with an advertised next page remain partial until traversal is complete.
- WBCSC: ASP.NET DataPager form postback required; no ViewState/event-validation submission implemented.

See 06_PAGINATION_AND_DISCOVERY_AUDIT.md.

## 7. Classification and normalisation

The six kinds in the baseline are application, cancellation, panel, result, admit card and corrigendum. The classifier is rule-based and returns the matched rule; unmatched titles remain unclassified. The M5 decisions explicitly block tender-like titles from being treated as recruitment applications/results/panels unless a cancellation/corrigendum rule applies. Known ambiguity remains for generic amendment wording.

No adequate independent labelled sample has been established. See 07_CLASSIFICATION_AND_DATA_QUALITY_AUDIT.md.

## 8. Persistence and integration

The Python contract creates a checksum-protected Stage 1 card and additive Stage 2 enrichment in memory. The common family reader emits arrays of those objects. The code does not write to Supabase.

The repository schema reconciliation identifies:
- notifications_posts as the published notice-card model.
- sources as a legacy feed source registry.
- feed_items as a legacy classified/scored intake inbox.

No job_notices DDL was found in the inspected SQL. The deployed catalog was not queried. The legacy Deno feed-fetcher is a separate path and cannot be used as evidence of M5 persistence.

See 08_PERSISTENCE_AND_INTEGRATION_AUDIT.md.

## 9. Error handling, retry, observability and recovery

Reader modules return explicit states and reasons. The discovery module records FETCH_ERROR and does not retry. The source capture and WordPress modules preserve capture metadata and reject cross-origin links where configured. The M5 reader framework does not establish a full operational retry schedule, incident system, freshness monitor, recovery queue or unattended scheduler. These are not shown as completed in M5.

## 10. Testing and regression protection

The M5 suite is offline and deterministic. The latest run passed 211 tests on commit 5a63b1ec60efd0ba5731af57358a314fe0cf5a8. The exact audited HEAD is one docs-only commit later. Tests prove the implemented code's behaviour against the test inputs; they do not prove source universe completeness, deployed persistence or production ingestion.

## 11. M4 integration and production isolation

The M5 branch is based on the M4 main baseline and is 87 commits ahead of it. M5 baseline says no new screen is added in M5; notice data is intended to flow into the existing M2/M4 notice-card interface. No end-to-end evidence was found proving that the new Python M5 Stage 1/Stage 2 objects are persisted and consumed by the existing UI.

The M4 owner acceptance record explicitly records exceptions and unverified production deployment. Those M4 exceptions are not M5 implementation failures, but remain relevant to any later release decision.

## 12. Proposed logical target architecture — not implemented

~~~mermaid
flowchart TD
  A[Canonical authority/source registry] --> B[Evidence-bound source route]
  B --> C[Source-family adapter]
  C --> D[Listing traversal and completeness proof]
  D --> E[Immutable Stage 1 capture]
  E --> F[Additive Stage 2 enrichment]
  F --> G[Approved persistence contract]
  G --> H[Deduplication and lifecycle service]
  H --> I[Search and central Jobs presentation]
  I --> J[Original official notice link and provenance]
~~~

This diagram is a recommended target shape. It must not be read as an implementation claim. M5 currently demonstrates selected portions through F in memory, not the complete flow to persistent lifecycle and UI publication.

## 13. Architecture conclusion

Preserve the modular readers, fail-closed states, provenance and checksum patterns. Do not expand source counts or persistence until the source registry, crosswalk, pagination proof and database contract are reconciled. The architecture is a useful foundation, but the full product system is not yet demonstrated.
