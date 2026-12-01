# Senior Session 84 — legacy register CSV serializer correction

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Starting branch SHA:** `a75cf7db3b59d7198f53c43b7dae5379456aa8b0`  
**Ending code SHA (before this documentation update):** `695eda0cca629964ad060b9a8d5fad247f004c83`

## Recovery
Read the Library operating protocol, Session 83 report and archive index, current project-control records, B2G-1 acceptance plan, validator, exporter, fixtures and Termux handover. Verified PR #15 remains OPEN / DRAFT / UNMERGED on the B2G-1 branch.

Session 83's closing note recorded intermediate documentation SHA `b3b666b...`; the later exporter-fix commit `a75cf7d...` is newer in repository history. This was a chronological snapshot difference, not an unexplained branch divergence.

## Legacy formatting finding
Compared current `registers.csv`, `registers.json`, original M1b commit `dab028c1a04bbfcf51ca3ceec5be45cc7654ebaa`, and `docs/m4/evidence/reconciliation/regen_public_posts.py`.

All four register rows and member values/order match. The committed CSV stores `members` arrays with spaces after JSON commas (e.g. `["body-a", "body-b"]`); the exporter had emitted compact arrays. The M4 reproduction documents legacy `m1c_exports.cell()` using Python `json.dumps(..., ensure_ascii=False)`, whose default separators include spaces after commas and colons. The original `m1c_exports.py` is not present in the current repository tree; the M4 reproduction and committed M1b bytes are the available evidence.

## Changes committed
- `app/jobs/_gen/static-csv.mjs`: added a JSON structural-separator formatter that preserves string contents/escapes and reproduces legacy Python spacing; `legacyCsvCell()` now uses it for arrays/objects.
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs`: imports the shared serializer, compares exact serialized cell text, and adds a spaced-array regression assertion.
- Commits: `3567c4bebc1a241addea35428124b30077f8cc2b`, `8d82c863612feb0ae33222f545c6a6a568920183`, `695eda0cca629964ad060b9a8d5fad247f004c83`.
- Final exporter and validator blobs re-fetched; PR #15 head verified at `695eda0...`.
- No canonical JSON, generated CSV, evidence source data, database, Supabase, production resource or deployment changed.

## Runtime verification
**Full repository checks NOT RUN in this session.** An isolated Node v22 test of the exact serializer helper logic passed for spaced arrays, escaped string contents and nested objects; this is not a substitute for repository syntax, exporter, fixtures or full validator checks. Required owner-run Termux checks on the updated overlay:
1. `node --check app/jobs/_gen/static-csv.mjs`
2. `node --check app/jobs/_tests/assert-b2g1-data-foundation.mjs`
3. `node app/jobs/_gen/static-csv.mjs --check`
4. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only`
5. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs`

Capture each exit code. Do not use exporter write mode. Updated command packet: `docs/b2g/B2G-1_SESSION80_TERMUX_HANDOVER.md`.

## Remaining blockers
B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED:
- F03: six PSC exam content/cycle findings and complete 35-exam semantic/source review.
- F07: cycle-scoped authority-role taxonomy and exact edge disposition.
- Post provenance: 12 VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY, six/27 no external source record; 0/348 public post source_url values.
- F04/F10: department populations and 238 post_department endpoints unreconciled; departments withheld.
- F05: 12 candidate vacancy_post edges/seven candidate new post identities not applied; two attachments unreadable.
- F16: notice public_state semantics/freshness.
- F15: corrected exporter exact-byte runtime check pending.
- Data-contract approval, consumer compatibility, trust/evidence linkage, implementation and rollback review remain open.
- Three owner-review proposals (12-row post source_url, six PSC exam corrections, authority-role corrections) remain NOT APPLIED pending their specific owner decisions.

B2G-2 remains blocked. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; do not reopen it. No junior work.

## Next action
Apply the updated four-file overlay from the pinned source SHA in the Termux handover to the existing extracted snapshot; run the five checks and return full output plus exit codes. Review any failure before further edits. Continue source, semantic, department, vacancy and freshness adjudication while preserving unresolved statuses.

**Disposition:** exporter correction committed; runtime verification pending; B2G-1 NOT ACCEPTED / NOT SEALED.
