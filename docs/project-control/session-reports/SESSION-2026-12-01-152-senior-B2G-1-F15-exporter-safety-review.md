# Senior Session 152 — F15 static CSV exporter safety review

**Date:** 2026-12-01  
**Reviewed code SHA:** `1ce43c36d8c7b52f312878b82c28c1714cb535ab`  
**PR #15:** OPEN / DRAFT / UNMERGED

## 1. Exact-candidate runtime evidence

The owner-run Session 150 Termux validation executed `node app/jobs/_gen/static-csv.mjs --check` at the exact reviewed code candidate. All five projections were byte-identical:
- authorities.csv — 44,915 bytes
- exams.csv — 13,298 bytes
- posts.csv — 19,938 bytes
- notices.csv — 2,614 bytes
- registers.csv — 2,469 bytes

No `--write` or overwrite-confirmation flag was supplied. No exporter write was performed.

## 2. Source-level safety review

Reviewed `app/jobs/_gen/static-csv.mjs` and its `csvText` import from `feeds.mjs`:
- Default/documented mode is read-only `--check`; it reads the committed JSON source snapshots and existing CSVs.
- The only write call is inside `checkStaticCsvs(..., { write: true })`.
- `--check` and `--write` cannot be combined.
- `--write` is rejected unless `--confirm-static-csv-overwrite` is also present.
- The confirmation flag without `--write` is rejected; unknown arguments are rejected.
- The script's imported `feeds.mjs` module does not invoke its generator on import; feed writes and retired-sitemap removal are behind that module's direct-execution guard. The static CSV exporter imports only the pure `csvText` helper.
- In write mode, the exporter is limited to the five named static CSV files. This review did not execute write mode or test a write/rollback cycle.

## 3. Gate disposition

**F15 read-only static CSV parity and source-level write guard: PASS for the reviewed candidate.** This is not permission to regenerate files. Any future write-mode export still requires a separate explicit owner decision and the two required flags. The ordinary site build is distinct and is not read-only: it generates HTML/feed/sitemap outputs.

**Rollback/recovery remains OPEN.** PR #15 is still unmerged, so the immediate safety control is to keep it unmerged until acceptance. A branch-only revert plan can be prepared against the exact implementation commit range, but it has not been rehearsed in a scratch branch and must not be called tested. No production rollback or recovery has been performed.

Snapshot atomicity, external/third-party consumer inventory, trust/evidence projection, Cloudflare current-head preview, independent review and owner acceptance remain open.

## 4. Safety

No write-mode exporter invocation, tracked CSV mutation, production/database/Supabase action, GitHub Actions run, Cloudflare configuration change, deployment, merge or PR closure was performed.

**F15 read-only check: PASS. F15 write-guard source review: PASS. Rollback/recovery: OPEN / NOT TESTED. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
