# Senior Session 137 — B2G-1 bounded cross-gate review (2026-12-01)

## Task and recovery
Continue B2G-1 without repeating completed research or weakening acceptance. Read the 136-line ApexJobMasterGPT v2.0 master prompt and live branch controls. Repository: `eduapexia-hub/apexia`; branch: `senior/b2g-1-data-foundation-2026-12-01`; verified starting HEAD: `2020ffe7d5af0d3c2cc77056191cf21f4a575448`. PR #15 was returned by the open-PR search; its last recorded state is DRAFT / UNMERGED. No PR state change was made.

## Key progress: exact validation scope reconciled
Compared current branch HEAD with the owner-run validation commit `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`. GitHub compare reports 321 commits ahead / 0 behind, but the complete returned file-change list contains **55 documentation-only paths and zero non-documentation paths**. Therefore application code, canonical JSON/CSV data, exporter, validator and fixtures are unchanged from the exact SHA the owner tested in Session 135. The Session 135 evidence (3 syntax checks, regression fixtures PASS, 18 validator checks PASS / 6 warnings / 0 failures, five static CSV projections byte-identical) remains applicable to the unchanged code/data tree. Do not ask the owner to repeat the same Termux run unless a code/data file changes.

## Bounded gate dispositions

### F03 — exam content / source coverage
- Re-read the six-record Session 136 matrix. Five records have defensible identity/cycle dispositions; MVI Technical 18/2024 remains separate with unsupported scheme/occurrence fields null. The four official PSC indexes were not confirmed by the owner; this remains an optional narrow check, not a reason to stall.
- Fresh indexed official PSC results again surface the MVI Technical 18/2024 **indicative** advertisement only; the official 2025 calendar entry is explicitly tentative. The official syllabus index result lists other current schemes, including Miscellaneous 13/2024, but does not establish a Technical 18/2024 scheme. Absence from search/index output is not proof of non-existence. Preserve nulls; do not borrow the Non-Technical scheme.
- Do not repeat broad research on the six Session 136 records. Canonical exam corrections remain proposal-only pending exact diffs and owner approval.

### Post provenance / source_url
- The external ledger denominator remains 27 internally untraced posts: 12 exact VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY, and 6 with no external source record. All 348 canonical post `source_url` values remain null.
- The exact 12-row proposal exists in `B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.md/.csv`. It is not approved or applied. Preconditions remain: owner approval of the exact 12 fields and v1 `source_url` semantics, URL revalidation, minimal diff, exact-SHA checks and consumer review.
- Do not promote the 8 identity/scope rows, 1 candidate-only WBPDCL lead or 6 co-operative rows without first-party field-level evidence. Co-operative statutory routes are heterogeneous; do not blanket-assign WEBCSC or a common scheme.

### F07 — 59 exam-authority edges
- Current population remains 59 edges across 35 exams; 59/59 still use `conducting`.
- The role vocabulary and edge-by-edge disposition are documented, but the current relation lacks cycle/notice keys required by the proposed model. A broad role conversion would erase scope distinctions. No canonical edge or authority mutation is safe before a backwards-compatible contract, consumer inventory, exact cycle evidence and owner-approved before/after diff.

### Vacancy/post, departments and notice state
- Seven notice/vacancy records; zero `vacancy_post` edges. The existing proposal contains 12 candidate edges across five vacancies and seven candidate new post identities; it is not a canonical patch.
- Purulia Memo 3158 and Bankura original AYUSH Memo 5863 attachments remain unreadable; no title-based link is allowed. Existing Staff Nurse / Additional Inspector department-context conflicts also remain unresolved.
- Keep the 238 `post_department` relation population withheld pending reconciliation. Preserve the already owner-approved Memo 990 snapshot-at-export correction; no further notice-state mutation.

### Exporter / validator code review
- Read `app/jobs/_gen/static-csv.mjs`: default/check path is read-only; it reads committed JSON snapshots, writes only the five named static CSVs, and requires both `--write` and `--confirm-static-csv-overwrite` for regeneration. No network/database path is present.
- Read the validator entry and its read-only contract: it loads committed JSON/CSV/evidence, checks endpoint/edge uniqueness, projection parity, date validity and lineage; it does not repair/suppress known defects.
- This is source inspection, not a substitute for runtime execution. Session 135 owner-run results remain applicable because compare found no code/data changes since `24f15e7...`.

## Decisions / non-actions
No canonical JSON/CSV, generated output, application code, database/Supabase, production, secrets, billing, Actions, deployment, merge or PR-close action was performed. No unsupported field was filled. No owner approval was inferred from the general instruction to continue.

## Remaining bounded path
1. Continue only with evidence-backed, independent F03/F07 and data-integrity subgaps; record unknowns as null / REVIEW_REQUIRED / BLOCKED rather than repeatedly searching.
2. Prepare exact owner-review diffs only where the schema and consumer consequences are understood. The 12-row source_url proposal and F07 role model are still separate owner decisions.
3. Resolve vacancy/post identities and department context only from readable primary sources; keep the two unreadable-attachment cases unlinked.
4. Complete trust/provenance projection, consumer compatibility and rollback evidence. G-11 backup/restore remains separately deferred and is not waived.
5. Re-run owner Termux checks only after any code/data change; otherwise the Session 135 test evidence is unchanged.
6. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains BLOCKED; B2F G-11 remains DEFERRED / OPEN / NOT SEALED; M5 remains NOT ACCEPTED.

## Sources / repository evidence
- Official PSC indicative MVI Technical 18/2024: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
- Official PSC 2025 annual calendar (tentative entry): https://psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement
- Official PSC notification index: https://psc.wb.gov.in/notification_announcement.jsp
- Official PSC syllabus index: https://psc.wb.gov.in/syllabus.jsp
- Post source proposal: `docs/b2g/B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.md/.csv`
- Vacancy/post reconciliation: `docs/b2g/B2G-1_VACANCY_POST_RECONCILIATION_2026-12-01.md`
- Authority role proposal: `docs/b2g/B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md`
- Session 135 owner-run exact-head report: `docs/project-control/session-reports/SESSION-2026-12-01-135-senior-B2G-1-owner-run-final-head-validation.md`
- Session 136 bounded exam disposition: `docs/b2g/B2G-1_F03_SIX_PSC_EXAM_RECORDS_BOUNDED_DISPOSITION_SESSION136_2026-12-01.md`
