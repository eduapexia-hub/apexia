# Senior Session 78 — B2G-1 six-download audit and validator expansion

**Date:** 2026-12-01  
**Role:** Senior / sole developer  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**PR:** https://github.com/eduapexia-hub/apexia/pull/15 (OPEN / DRAFT / UNMERGED)  
**Audited data snapshot:** `d8cad70001b9a48d4de221022497d0d78c292a06`  
**Scope:** Read-only inspection of the remaining public CSV downloads; extend the standalone validator and synthetic fixtures. No canonical data or generated output changes.

## 1. Full public download inventory

The Jobs downloads section in `app/jobs/_gen/build.mjs` lists six CSV downloads. All six were independently checked at the audited snapshot:

| Download | JSON / source rows | CSV rows | Header / projection | Result |
|---|---:|---:|---|---|
| authorities.csv | 268 | 268 | 12-column declared projection | 0 residual differences after legacy `cell()` |
| exams.csv | 35 | 35 | Seven-field projection | 0 residual differences after legacy `cell()` |
| posts.csv | 348 | 348 | Four-column declared projection | 0 residual differences after legacy `cell()` |
| notices.csv | 7 | 7 | Eight fields; public stable ID absent | 0 differences in source row order |
| registers.csv | 4 | 4 | Five fields; `members` is JSON text in a cell | 0 differences after parsing member arrays |
| vacancies.csv | 7 | 7 | Fourteen-field generated projection | Exact byte-for-byte match to pure feeds builder |

The notices public projection has no stable ID; its internal `notice_key` remains in `relations.json`. The validator therefore checks notices CSV against JSON by declared row order and reports that limitation in the PASS line. Registers use their stable `key`; the members cell is parsed as JSON and compared as an array.

## 2. Vacancy generator and safety

`app/jobs/_gen/feeds.mjs` exports pure `vacancyRows()` and `buildVacanciesCsv()` functions. Reconstructing the expected CSV from `relations.json` plus `authorities.json` produced an exact 3,973-character match to committed `vacancies.csv`.

The same module's `generate()` entry point writes `vacancies.csv`, RSS and sitemap files and deletes the retired Jobs sitemap. **It was not called.** The validator imports only the pure row/CSV builders and compares the in-memory result to the committed file. No file-writing or deletion path is invoked.

The build's page-generation source remains JSON and relations; CSVs are downloads with row-count checks, not page-generation inputs.

## 3. Validator and fixture expansion

The offline validator now covers all six downloads:
- explicit ordered projections for authorities, exams, posts, notices and registers;
- legacy `cell()` serialization for static CSV cells;
- positional notice comparison because the public notice export has no stable ID;
- semantic JSON-array comparison for register members;
- exact byte comparison of vacancies.csv against the pure feeds builder.

Synthetic fixtures now include JSON-only fields omitted from a projection, multiline cell normalization, JSON-array cells and positional notice rows.

**Corrected six-download validator has not yet been executed in Termux.** Session 76's runtime result applies to the earlier validator version. Owner must run the updated fixture-only and full commands and capture complete output plus shell exit code.

## 4. Exporter maintainability finding

The original `apexia_kit/tools/m1c_exports.py` is referenced by the M4 post-regeneration script but is absent from the current repository tree. Five static CSVs (authorities, exams, posts, notices and registers) therefore lack a maintained in-repository regeneration entry point. The M4 script preserves the posts projection and legacy `cell()` behavior; `feeds.mjs` is the maintained generator for vacancies.csv only.

Do not create or run a replacement exporter, regenerate CSVs, or rewrite canonical data as part of this audit. Track this as F15 for a separate reviewed implementation decision.

## 5. Safety and disposition

- No canonical JSON/CSV, relations, generated HTML, RSS, sitemap or public output was changed.
- No build, npm script, Actions run, Codespace, database/Supabase/production access, SQL, migration, deployment, merge, secret or billing action occurred.
- Strict $0 budget and production safeguards remain binding.
- Departments remain withheld; vacancy_post remains empty; all 35 exams and 348 posts still lack source_url; WB-DA denominator and department counts remain unresolved.
- B2G-1 remains IN PROGRESS / NOT ACCEPTED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain NOT ACCEPTED.

## 6. Next action

Download the latest branch snapshot pinned to the final commit after this report is committed, then run:
1. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only`
2. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs`

Capture the complete output and shell exit code. No further data change is authorized or required to perform that validation.
