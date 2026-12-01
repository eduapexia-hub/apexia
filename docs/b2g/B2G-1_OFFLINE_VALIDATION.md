# B2G-1 Offline Data-Foundation Validator

**Status:** IMPLEMENTED / SESSION 79 PREVIOUS-VERSION RUNTIME VERIFIED / SESSION 83 ENHANCED VERSION AWAITING OWNER RERUN / B2G-1 NOT ACCEPTED  
**Scope:** Read-only inspection of the committed Jobs JSON/CSV snapshot. No network, database, credentials, writes, generated output, Actions or paid service.

## Run

From the repository root, with a supported Node.js runtime:

```sh
# Run only the synthetic parser/date regression fixtures:
node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only

# Run the complete read-only snapshot audit:
node app/jobs/_tests/assert-b2g1-data-foundation.mjs
```

The fixtures-only mode exits independently of current source-data blockers. The exact-snapshot projection audit shows zero residual CSV differences after the legacy cell() serializer. Session 79 owner-run Termux execution: fixtures PASS (exit 0); full validator PASS (14 checks, 4 warnings, 0 failures; exit 0) on supplied repository snapshot `2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`. Sessions 80–81 added historical source-lineage, official UDMA WB-DA source, external post-source ledger, exam-authority, exam-content and notice-freshness checks. The latest enhanced version has not yet been run by the owner. Use `B2G-1_SESSION80_TERMUX_HANDOVER.md` for the pinned four-file overlay and copyable read-only commands. See Sessions 79–81 and `B2G-1_SOURCE_LINEAGE_AUDIT_2026-12-01.md`.

The command is standalone and is deliberately not wired into `npm run build` or a GitHub Actions workflow. A non-zero exit means a data-integrity/parity blocker was detected. Warnings describe known unresolved evidence or model gaps and are not silently upgraded to passes.

## Coverage

- Stable identity uniqueness for authorities, exams, posts, registers, vacancies and internal notice keys.
- Duplicate-edge and endpoint checks for authority-post, exam-post, exam-authority, register-member, notice-vacancy and vacancy-post relations.
- Exam authority slug resolution and existence of exam-authority assignments.
- Strict calendar-date validation for populated vacancy and notice dates; null/empty dates remain allowed.
- Notice-to-vacancy matching using the existing exact memo/reference rule, with exact no-memo title fallback only. Display slugs are not join keys.
- Register member-array equality with relation rows; WB-DA `named=8` is checked against the original eight-name historical source subset, with 13 research-added members separately warned when evidence URLs are absent.
- CSV/JSON parity for authorities, exams, posts, notices and registers against explicit ordered projections and legacy cell() serialization; notices are checked positionally because the public projection has no stable ID. Vacancies CSV is checked byte-for-byte against the pure feeds.mjs projection builder. JSON-only fields are allowed outside declared projections.
- Historical source-lineage checks: 35 exam records mapped to 56 internal corpus source-row references; 348 post records reconciled against the provenance ledger (321 internally traced, 27 internally untraced) and explicit untraced list.
- External post-source ledger: 21/27 internal-untraced rows have external source records (12 exact VERIFIED, eight REVIEW_REQUIRED for identity/scope normalization, one CANDIDATE_ONLY); six of 27 have no external source record. All 348 public `posts.json.source_url` fields remain null. See `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` and `B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md`.
- Exam-authority role warning: all 59 current edges use `conducting`; the validator reports this semantic risk. See `B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md` for evidence-backed candidate misassignments.
- Exam-content warning: six PSC-linked rows (`sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`) require cycle/title/stage/subject/post review. See `B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`.
- Notice freshness warning: a stored `public_state` already past its `end_date` at `relations.meta.exported_on` is reported (currently `vac-007`); `vac-006` has since expired after the recorded export date and needs current-state handling.
- Regression fixtures for RFC-4180 quoted/multiline cells, escaped quotes, malformed quotes, optional dates, leap days and invalid calendar dates.

## Expected current disposition

Session 76's initial validator run returned BLOCKED (8 passed, 4 warnings, 16 failures), but Session 77's read-only source audit established that two header failures were false positives: authorities and posts CSVs are declared projections, not full JSON mirrors. It also established that all 41 raw exam differences are exactly the legacy `cell()` newline-to-` | ` serialization, already present in the initial M1b export. At data SHA `d8cad70001b9a48d4de221022497d0d78c292a06`, all five static CSV datasets match their declared projections/legacy serializer with zero residual differences, and vacancies.csv matches the pure feeds.mjs projection byte-for-byte. Session 79 owner-run execution of the corrected six-download validator passed 14 checks with 4 warnings and 0 failures (exit 0) on repository snapshot `2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`.

Sessions 80–81 subsequently added source-lineage, official WB-DA, external post-source, exam-authority, PSC exam-content and notice-freshness checks, plus the guarded static CSV exporter. **This latest enhanced validator/exporter version has not yet been run by the owner.** Its source code and evidence overlay are pinned in `B2G-1_SESSION80_TERMUX_HANDOVER.md` to candidate commit `8dd415c58a41ea694b0d27fd2c2aaf4c874a6b9d`. Do not carry Session 79's PASS forward to the new version. B2G-1 remains IN PROGRESS / NOT ACCEPTED.

The latest enhanced validator reports missing first-party exam/post source URLs, WB-DA row-level evidence-linkage/count qualifications, all-`conducting` exam-authority roles, six PSC exam-content rows, stale notice state at snapshot export date and absent vacancy-post links as warnings. WB-DA `total`/`named` meaning is reconciled with the historical eight-name source list, and all 21 member identities match the official UDMA list capture. The page's narrative count wording is ambiguous, and 13 canonical relation evidence_url fields remain null; these are still qualifications for acceptance.

## Safety / interpretation

- The validator never edits canonical JSON/CSV or generated pages. It also checks the checked-in official UDMA WB-DA source extraction; it does not fetch the live web.
- Do not run `app/jobs/_gen/feeds.mjs` or the full build as a substitute for this read-only check; feed generation writes outputs.
- Do not update exam CSV from JSON, rewrite canonical strings, publish departments, create vacancy-post edges or alter trust labels as part of validator work.
- The validator checks ordered projection headers and legacy cell() output; it does not claim CSV is lossless or a complete mirror of every JSON field. Vacancies CSV is compared with a pure in-memory builder; the file-writing `generate()` entry point is never called.
- A passing validator establishes only the implemented structural checks, historical internal lineage and export parity. It does not prove official-source correctness, complete source coverage, validity of research-added WB-DA members, or department row reconciliation.
- Session 76 recorded the exact commit SHA, Node version, commands and result. The shell exit code for Session 76 was not separately captured. Its initial 16 failures included false-positive projection/header assumptions and raw-vs-cell() comparisons. The corrected interpretation and source evidence are in `docs/project-control/session-reports/SESSION-2026-12-01-77-senior-B2G-1-export-contract-audit-and-validator-correction.md` and `docs/project-control/session-reports/SESSION-2026-12-01-78-senior-B2G-1-six-download-audit-and-validator-expansion.md`; Session 76's raw output remains preserved. B2G-1 remains IN PROGRESS / NOT ACCEPTED; Session 79 runtime evidence is recorded for the prior validator version. Session 81's enhanced version and the static exporter require owner-run checks. First-party provenance, 13 WB-DA additions, department row reconciliation, F15 runtime verification and other acceptance gaps remain open.
