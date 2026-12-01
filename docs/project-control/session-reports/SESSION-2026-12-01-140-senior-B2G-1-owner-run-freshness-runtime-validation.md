# Senior Session 140 — B2G-1 owner-run freshness runtime validation (2026-12-01)

## Verified target and environment
Repository: `eduapexia-hub/apexia`
Branch: `senior/b2g-1-data-foundation-2026-12-01`
Exact tested commit: `f4d16562055e4e34af0650a0fe85818d1fb4a2de`
PR #15: OPEN / DRAFT / UNMERGED at the start of this session; no merge or deployment.
Owner-run environment: Android Termux, Node.js `v24.22.3`.

The owner's original local checkout at `~/apexia-b2g1-work` was clean but remained at `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`. It did not contain the new freshness test and its three freshness implementation files had different blob hashes. No reset, branch switch, pull, overwrite or destructive action was performed on that checkout.

The exact target commit was fetched by SHA from `origin`; Git confirmed the test file exists in that commit. To avoid modifying the stale original checkout, the owner created an isolated archive extraction at `~/apexia-b2g1-verify-f4d1656` using `git archive <SHA>`.

## Exact blob verification
All four extracted files matched the independently verified GitHub blob SHAs:
- `app/jobs/_gen/build.mjs`: `d302eca586d3046525ccf601c8bf87ea0f47729f`
- `app/jobs/_gen/composites.mjs`: `00b762e531c92c011e52c42245b46d7018e05850`
- `app/jobs/_gen/freshness.mjs`: `62ed144fe11710c880f1ea69a4d9797941f689da`
- `app/jobs/_tests/assert-b2g1-freshness.mjs`: `a5ef62bc9a80af86c699c2584736e175f7104147`

## Owner-run runtime result
Complete owner-provided Termux output confirms:
- Node version: `v24.22.3`.
- `node --check` passed for all four files; no syntax errors were emitted.
- Focused regression command `node app/jobs/_tests/assert-b2g1-freshness.mjs` returned:
  `B2G-1 freshness semantics: PASS`.
- Script reached `=== VALIDATION COMPLETE ===`.

**Result: PASS** for the freshness implementation's exact-SHA syntax and focused regression gate.

This is owner-run runtime evidence, not a GitHub Actions/CI result. No Actions run was initiated. The isolated archive extraction is not a Git working tree and did not alter the original checkout.

## Prior validation applicability
Session 135's separate owner-run 18-check data-foundation validator (six warnings, zero failures) and five static CSV projection parity checks remain applicable to their previously tested unchanged nine-file scope as established in Session 139. Session 140 does not rerun or supersede that suite. No new warning is waived.

## Remaining B2G-1 acceptance gaps
This focused PASS closes only the freshness code's Node syntax/regression execution gap. It does not close:
- Snapshot atomicity/pairing: relations export date and NUMBERS generation timestamp still lack a shared snapshot manifest.
- F03 full 35-exam cycle/source review and outstanding first-party source evidence; retain MVI Technical 18/2024 unknown fields as null.
- F07: 59/59 `exam_authority` edges remain `role=conducting`; no blanket conversion.
- Post provenance: 35 exams and 348 posts still lack public first-party `source_url`; 13 register evidence URLs remain null; post-source ledger dispositions remain open.
- Vacancy/post: zero applied `vacancy_post` relationships; candidate edges/new post identities remain proposals; unreadable attachments and department conflicts remain unresolved.
- External consumer inventory, data-contract approval, trust/accuracy limitations, rollback/recovery, and independent acceptance.
- Cloudflare preview URL/build evidence remains unverified; production remains untouched.

## Safety and disposition
No canonical JSON/CSV mutation, database/Supabase action, production change, deployment, Actions run, billing action, secret handling, PR merge or PR closure occurred. Zero-cost constraint preserved.

B2G-1 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-2 remains **BLOCKED**. B2F G-11 remains **DEFERRED / OPEN / NOT SEALED**. M5 remains **NOT ACCEPTED**.

## Next actions
1. Continue remaining evidence-backed B2G-1 gates; do not repeat the freshness test unless one of its four pinned blobs changes.
2. Preserve Session 135's validator/parity evidence while its nine-file applicability scope remains unchanged.
3. Obtain exact owner approval before any canonical-data or authority-edge mutation.
4. Verify actual Cloudflare preview build/URL without touching production.
5. Complete independent acceptance review and seek explicit owner acceptance only after all mandatory gates have evidence.
