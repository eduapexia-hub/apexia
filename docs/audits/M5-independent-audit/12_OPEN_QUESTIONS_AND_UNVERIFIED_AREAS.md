# 12 — Open Questions and Unverified Areas

| ID | Unknown / unresolved question | Why it matters | Missing evidence | Verification method | Blocks M5? | Recommended next action |
|---|---|---|---|---|---|---|
| Q-001 | Where is the original 214-authority data/authorities.json and parser crosswalk? | Determines historical authority/family source of truth | Original file and provenance | Search historical commits, archives and handover artifacts | YES | Recover or formally replace with owner approval |
| Q-002 | What are the 13 family and 2 listing disagreements row by row? | Prevents wrong parser routing | Original crosswalk plus adjudication evidence | Compare original source, P4 and current authority records | YES | Build discrepancy register; no target-count inference |
| Q-003 | How do the 268 authority records map to 145 P4 hosts and 62 M5 assignments? | These populations are different | Canonical identity/alias/host relationship crosswalk | Row-level join plus independent source research | YES | Create separate authority, host and route identities |
| Q-004 | Are all 268 records actually recruitment-relevant? | Product scope and source coverage | Official role evidence per record | Verify official authority mandate and recruitment route | YES for completeness claims | Record recruitment responsibility or explicit exclusion |
| Q-005 | Which official sources are absent from the 268-record corpus? | Source universe may be incomplete | Independent official-source survey | Government department/board/district/PSU/university discovery | YES for comprehensive claim | Run approved grouped discovery batches |
| Q-006 | Is the P4 145-host snapshot current? | Reader status may have changed | Dated recent probes | Robots-first re-probe under approved policy | YES for current-state claim | Revalidate each in-scope route |
| Q-007 | Why does Alipurduar P4 list five sample items while fixture has no table/items? | Reader layout and evidence conflict | Original capture/source timestamp and current page | Compare historical P4 evidence and fresh permitted capture | YES for Alipurduar reader claim | Capture item-bearing page or record EMPTY-only |
| Q-008 | Why does Bankura declare 42 pages while page 2 is empty and has no next link? | Completeness cannot be asserted | Additional source-side pagination evidence | Inspect source links and captured responses; do not guess URLs | YES for Bankura completeness claim | Explain or retain PARTIAL/qualified status |
| Q-009 | Are the four WordPress profiles still current? | Source structures can drift | Fresh captures after 2026-11-25 | Re-capture exact approved routes and compare hashes/layout | YES for current reader claim | Revalidate before publication |
| Q-010 | Can Anagraha robots.txt be retrieved later? | Route remains skipped fail-closed | Successful robots response | Retry only under approved capture policy | No if explicit blocked state accepted; yes for reader | Keep blocked until evidence exists |
| Q-011 | Is there a Board-owned WBGDRB recruitment route separate from unrelated P4 content? | Avoid false recruitment ingestion | Official Board route evidence | Official navigation and route verification | YES for source disposition | Do not ingest unrelated third-party content |
| Q-012 | Does WBLLROA have any recruitment route? | Current captures show document archive | Evidence of recruitment responsibility/feed | Official site and mandate research | No if excluded with reason | Keep archive/non-reader state unless evidence changes |
| Q-013 | Can WBCSC pages 2–4 be traversed safely? | First page is incomplete | ASP.NET postback/ViewState/event-validation flow | Reproduce permitted postback and capture all pages | YES for complete WBCSC reader | Keep PARTIAL until complete |
| Q-014 | Does the separate Bidhannagar Notice index contain recruitment notices? | P4 route is unrelated civic article | Capture of /index.php/important-links/notice | Robots-first capture of exact source-linked route | YES for that route | Verify separately; no parser before evidence |
| Q-015 | What are the remaining 23 custom assignment source states? | Most custom assignments uninspected | Source captures and dispositions | Grouped robots-first capture batches | YES for full assignment disposition | Batch by technical family |
| Q-016 | What are the two NIC endpoints and their actual page structures? | No NIC reader demonstrated | Actual endpoint captures | Inspect both routes and identify API/page family | YES for NIC coverage | Reader or explicit non-reader disposition |
| Q-017 | Is the classifier accurate on representative real notices? | Misclassification can mislead candidates | Independent labelled sample | Multi-family annotation and adjudication | YES for automatic classification acceptance | Build ground-truth sample |
| Q-018 | What is the actual deployed Supabase schema and migration ledger? | Prevent unsafe persistence assumptions | Read-only catalog and migration inventory | Approved read-only Supabase inspection | YES for WP-M5.6 | Keep persistence blocked until obtained |
| Q-019 | What Stage 1/Stage 2 persistence contract does the owner approve? | No safe schema implementation without contract | Owner decision | Review proposed immutable/additive contract | YES | Owner decision before DDL |
| Q-020 | Does any deployed table already store M5 Stage 1 cards? | Repository SQL alone cannot rule out manual objects | Deployed catalog | Read-only schema query | YES for persistence decision | Verify, do not assume |
| Q-021 | What is the canonical notice identity across authorities and republications? | Deduplication and amendments depend on identity | Approved identity model and cross-source examples | Design review with source evidence | YES for durable lifecycle | Keep identity design open |
| Q-022 | How are amendment, extension, cancellation and withdrawal represented in storage/UI? | Avoid stale or contradictory listings | Lifecycle contract and integration tests | Scenario design and non-production tests | YES before operational lifecycle claim | Owner-approved later milestone |
| Q-023 | Is the current 35-row F1 exam list complete? | Exam scope may omit routes | Approved product scope and official source inventory | Independent examination discovery | YES for exam completeness | Reconcile official exam universe |
| Q-024 | Which official syllabus sources and language variants apply to each route/stage? | Learning content may be incomplete or wrong | Official syllabi and notification references | Source-by-source extraction and mapping | YES for syllabus completeness | Preserve exact official wording |
| Q-025 | Why does F1 syllabus_completeness.csv show zero topics in corpus for all 35 rows? | Current topic coverage is recorded missing | Underlying corpus and official syllabus crosswalk | Inspect source data and map topics | YES for learning completeness | Create gap-by-gap mapping |
| Q-026 | Have M5 O1–O7 been approved by the owner? | Engineering proposals are not acceptance criteria | Owner decision | Record explicit approval/amendment | YES | Obtain owner decision |
| Q-027 | Has M5 owner acceptance occurred? | M4 acceptance does not close M5 | M5 acceptance record | Inspect future owner record | YES | Keep M5 open |
| Q-028 | Were final tests run on audited HEAD 362ca593? | Exact commit evidence is required | Workflow run on exact SHA | Query Actions after final commit | YES for final acceptance | Run final suite on final M5 SHA |
| Q-029 | What is local working-tree status? | Remote refs do not show local changes | Local git status | Local operator records status | NO for remote dossier; yes before local operations | Do not claim clean working tree |
| Q-030 | What is the complete current official recruitment-source universe beyond repository records? | Product's core completeness objective | Exhaustive official-source evidence | Approved independent discovery survey | YES for any comprehensive coverage claim | Keep source completeness unclaimed |
| Q-031 | Which official source URL belongs to each of the 35 examination records? | All 35 current exams.json records have source_url=null | Official exam notification/scheme/syllabus URL per record | Verify official authority pages and exact examination documents; retain null if unavailable | YES for official exam provenance | Create a source-linked exam-route register |

## Explicitly uncompleted investigations

- Exhaustive official-source discovery across West Bengal departments, districts, boards, commissions, municipalities, universities, PSUs, statutory bodies and autonomous bodies.
- Owner decision on central-government recruitment scope.
- Full examination conducting-body and recruitment-route inventory.
- Official syllabus extraction/reconciliation across all approved exams and languages.
- Live re-probe of all 145 P4 hosts.
- End-to-end database persistence and publication.
- Full live lifecycle testing.
- Local working-tree inspection.

These are not implied complete by the dossier.
