# Apexia Jobs — Senior Session 512

Date: 16 December 2026
Task: B2G-8.3 source producer, CSV projection and generation-lineage matrix
Role: Sole Senior — project controller, architect, implementer and reviewer
Repository: eduapexia-hub/apexia
Work ID: B2G83-PRODUCER-LINEAGE-512

## 1. Continuity and branch safety

Continued PR #37 from Session511. CI-tested head 11c97abd7abaeb383e575fbcc74f1a39e7f819fb; branch senior/m5-b2g83-release-inventory-2026-12-16; base PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db. PR #37 remains OPEN / DRAFT / UNMERGED. PRs #32/#35/#36 and stack relationships were not changed. No merge, retarget, ready-for-review transition or deployment occurred.

## 2. Source-lineage findings

Mapped committed JSON source blob SHAs, row shapes, generator code and file history for authorities, exams, posts, registers, notices, relations and search outputs. Producer relationships and Life catalogue inputs are recorded in docs/b2g/B2G-8.3_RESOURCE_PRODUCER_LINEAGE_SESSION512_2026-12-16.md.

Five static CSV projections are generated from matching JSON by static-csv.mjs. Vacancies CSV/RSS are produced from relations.json and authorities.json. Active search output is generated from authorities/exams/posts/registers/relations plus the M2 alias table. The Life catalogue uses Jobs exams/authorities, M3 rule and coverage files, and F1 syllabus completeness.

The active search client uses /jobs/search.json and /jobs/search-terms.json. A separate 658-entry public/data/jobs/search-index.json has no active consumer found in the inspected client. It remains review-required, not deleted.

No shared immutable generation ID binds source and derived files.

## 3. Read-only CSV projection CI guard

Added package command check:jobs-static-csv and a workflow step calling static-csv.mjs --check. No write flag or data regeneration was used. Run #377 verified five exact byte comparisons: authorities 44,915; exams 13,298; posts 19,938; notices 2,614; registers 2,469. All five passed.

## 4. Owner decision blocker

Historical F1/RL1 DATA_FREEZE and W2_REPORT classify 27 UNTRACED posts as internal-only (321 public posts, index 631). Later commit 66fe80a restored all 348 under an AGENT DECISION. M4_EXIT_REPORT R9 says the cited AD-FX17-2 record is absent from repo/history and conflicts with RL1. Current relations.json confirms all 348 public and no internal-only posts excluded.

No public data changed. Explicit owner disposition is needed before these 27 records or composite datasets containing them can be considered for offline review.

## 5. Integrated validation

Run #377: https://github.com/eduapexia-hub/apexia/actions/runs/49768098124, PR head 11c97abd7abaeb383e575fbcc74f1a39e7f819fb, SUCCESS 6/6.
- M5 Python readers/offline contracts: 294/294.
- B2G-8.3 worker + policy suite: 27/27.
- Static CSV projection check: 5/5 byte-identical.
- B2G-1 snapshot: 10 exact Git blob hashes; not atomic-generation proof.
- Inventory and policy: 795 entries; zero admitted.
- HTTP transfer, device storage and deployed browser/Android lifecycle were not measured.

## 6. Non-actions and status

No database/schema/Auth/RLS/public-data mutation, signing key or secret, trust exception, service-worker cache activation, production deployment or paid infrastructure. Policy remains unconsumed by the worker.

B2G-8.3 IN PROGRESS / NOT SEALED. M5 NOT ACCEPTED. B2-F G-11 DEFERRED / OPEN / NOT SEALED. M6 CLOSED / NOT ELIGIBLE.

## 7. Next action

Build a deterministic read-only lineage manifest with exact source/output blob SHAs and generator revisions, unsigned, not a trust root and unconsumed by the service worker. Keep cache admission zero. Obtain explicit owner disposition for the 27 UNTRACED public posts before offline review of these records or their derived composites.


---

## Session 513 continuation — unsigned lineage manifest completed

Session513 added a deterministic read-only lineage manifest and integrated CI step. [Run #381](https://github.com/eduapexia-hub/apexia/actions/runs/49769810787) passed 6/6 at exact head 0b494c0dd2d1d344a3425456d86a2528a1aa8bdf; B2G-8.3 31/31; M5 Python 294/294; CSV parity 5/5. Manifest covers 30 artifacts, six source snapshots and four workstreams; records one legacy unmapped search-index artifact and one owner-disposition issue. Digest abd7be3f98455510bc8019c9622093cbe37277a1f8bffecc32714469af2ffe10. It is unsigned, not a trust root and cannot authorize cache admission. The 27-post RL1/R9 issue and independent trust/runtime gates remain open.
