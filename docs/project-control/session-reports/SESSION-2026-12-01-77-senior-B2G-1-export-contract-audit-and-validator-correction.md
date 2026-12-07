# Senior Session 77 — B2G-1 export-contract audit and validator correction

**Date:** 2026-12-01  
**Role:** Senior / sole developer  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**PR:** https://github.com/eduapexia-hub/apexia/pull/15 (kept OPEN / DRAFT / UNMERGED)  
**Audited data snapshot:** `d8cad70001b9a48d4de221022497d0d78c292a06`  
**Scope:** Read-only export/consumer lineage audit; validator and synthetic fixture correction only.

## 1. Findings from exact source and history

### JSON is the page-generation source; CSV is a public download projection

At the audited SHA, `app/jobs/_gen/build.mjs` reads `authorities.json`, `exams.json`, `posts.json` and `relations.json` to build Jobs pages. It derives `search.json` from the JSON arrays. Its downloads section reads CSVs only to validate RFC-4180 row counts and emits download links. `app/jobs/pages/search.js` fetches generated `/jobs/search.json`, not CSV. `app/jobs/_gen/feeds.mjs` reads relations and authorities JSON and generates `vacancies.csv`, RSS and sitemap; it does not generate authorities/exams/posts CSVs.

The ordered legacy CSV projections are:
- Authorities: `slug,name,host,category,roles,public_label,status,origin,phone,email,address,source_url`; JSON-only fields `name_bn` and `contact_source` are omitted.
- Exams: `slug,name,authority_slugs,stages,subjects,posts_covered,source_url`.
- Posts: `slug,name,group_code,source_url`; JSON-only `department_slug` is omitted.

The posts projection is explicit in `docs/m4/evidence/reconciliation/regen_public_posts.py`, which writes exactly those four columns. The authority header is stable from the original M1b export through the current snapshot. These are projections, not failed full-JSON mirrors.

### Legacy cell serialization explains all 41 raw exam differences

The M4 post-regeneration script reproduces `apexia_kit/tools/m1c_exports.py`'s `cell()` rule: null becomes empty; lists/dicts are JSON encoded; text is split into lines, each line trimmed, empty lines dropped, and remaining lines joined with ` | `. The original `m1c_exports.py` file itself is referenced but is not present in the current repository tree.

The 41 raw exam differences (25 `stages`, 12 `subjects`, 4 `posts_covered`) all match this exact newline-to-` | ` serialization. They were already present when JSON and CSV files were first added together in M1b commit `dab028c1a04bbfcf51ca3ceec5be45cc7654ebaa`; they were not introduced by B2G-1. JSON retains exact multiline text; CSV is a one-line-cell representation.

### Independent projection/serializer comparison at the pinned SHA

| Dataset | JSON rows | CSV rows | Header matches projection | Residual differences after `cell()` |
|---|---:|---:|---|---:|
| Authorities | 268 | 268 | Yes | 0 |
| Exams | 35 | 35 | Yes | 0 |
| Posts | 348 | 348 | Yes | 0 |

Session 74's five authority whitespace-only differences and zero post differences are consistent with comparing the common projection fields. Session 76's header failures were false positives caused by requiring the CSV header to equal every JSON key; its 41 raw exam differences were reported before applying the legacy serializer. Session 76's observed command output remains preserved as historical runtime evidence; this report corrects its interpretation.

## 2. Validator correction

Updated `app/jobs/_tests/assert-b2g1-data-foundation.mjs` to:
- declare and enforce exact ordered projection headers for authorities, exams and posts;
- compare CSV values to the legacy `cell()` serializer rather than raw JSON strings;
- retain identity-population, duplicate-row, row-width and value checks;
- keep the original JSON as the exact structured source.

Expanded synthetic fixtures to test JSON-only fields omitted from a projection, multiline-to-` | ` serialization, and rejection of an uncontracted flattening. No canonical data or CSV was rewritten.

**Corrected validator runtime has not yet been executed.** Session 76's fixture PASS applies to the previous fixture version only. Owner must run the updated fixture-only and full commands on the updated branch snapshot and provide complete output plus captured shell exit code.

## 3. New / revised findings

- F11 reclassified from a substantive exam-data defect to a resolved legacy serialization-contract finding.
- F13 and F14 closed as expected authority/post CSV projections, not schema defects.
- F09 remains awaiting corrected runtime execution.
- F15 added: the original `m1c_exports.py` implementation is absent from the current tree; although its cell behavior and posts projection are reproduced in the M4 script, a maintained in-repository generator for all three CSVs is not available. Do not regenerate exports as part of this audit.

## 4. Safety and non-actions

- No canonical JSON/CSV, relations, generated pages or public files changed.
- No CSV regeneration, build, npm script, Actions run or Codespace used.
- No database/Supabase/production access, SQL, migration, deployment, merge, secrets or billing changes.
- $0 budget and all production safeguards remain in force.
- Departments remain withheld. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain NOT ACCEPTED.

## 5. Next step

Owner-run updated Termux execution:
1. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only`
2. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs`
3. Capture the full output and shell exit code.

Even if corrected structural/parity checks pass, B2G-1 remains IN PROGRESS / NOT ACCEPTED while provenance, WB-DA denominator, department reconciliation, vacancy-post linkage, source evidence and the export-generator reproducibility finding remain open.


## Additional Session 78 follow-on — remaining public CSV downloads

A further read-only inventory found six CSV downloads in `app/jobs/_gen/build.mjs`, not only the three core entity exports. At SHA `d8cad70001b9a48d4de221022497d0d78c292a06`:
- `notices.csv` matches all 7 public notice JSON rows and the eight-field header in row order; the public projection has no stable ID, while internal `notice_key` is retained in relations.
- `registers.csv` matches all 4 JSON rows and the five-field header; `members` is JSON-encoded in one cell and parses to the exact same array.
- `vacancies.csv` has 7 rows and matches byte-for-byte the output reconstructed from the pure `vacancyRows()` + `buildVacanciesCsv()` functions in `feeds.mjs`. The validator imports only these pure functions; it does not call the write/delete `generate()` entry point.
- Combined with the earlier Session 77 checks, all six downloads match their observed projection/serialization contracts with zero residual differences at the audited SHA.

The validator now checks all six public downloads. Corrected Termux runtime execution remains pending. This follow-on is read-only; no CSV, JSON, generated page, RSS, sitemap or other canonical artifact was written.
