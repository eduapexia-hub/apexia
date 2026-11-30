# B2G-1 Offline Data-Foundation Validator

**Status:** IMPLEMENTED / SESSION 76 EXECUTED WITH INITIAL CONTRACT DEFECT / SESSION 77 CORRECTED / RERUN PENDING  
**Scope:** Read-only inspection of the committed Jobs JSON/CSV snapshot. No network, database, credentials, writes, generated output, Actions or paid service.

## Run

From the repository root, with a supported Node.js runtime:

```sh
# Run only the synthetic parser/date regression fixtures:
node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only

# Run the complete read-only snapshot audit:
node app/jobs/_tests/assert-b2g1-data-foundation.mjs
```

The fixtures-only mode exits independently of current source-data blockers. The exact-snapshot projection audit shows zero residual CSV differences after the legacy cell() serializer. The corrected validator must still be executed locally; its full output and shell exit code are not yet recorded.

The command is standalone and is deliberately not wired into `npm run build` or a GitHub Actions workflow. A non-zero exit means a data-integrity/parity blocker was detected. Warnings describe known unresolved evidence or model gaps and are not silently upgraded to passes.

## Coverage

- Stable identity uniqueness for authorities, exams, posts, registers, vacancies and internal notice keys.
- Duplicate-edge and endpoint checks for authority-post, exam-post, exam-authority, register-member, notice-vacancy and vacancy-post relations.
- Exam authority slug resolution and existence of exam-authority assignments.
- Strict calendar-date validation for populated vacancy and notice dates; null/empty dates remain allowed.
- Notice-to-vacancy matching using the existing exact memo/reference rule, with exact no-memo title fallback only. Display slugs are not join keys.
- Register member-array equality with relation rows, without inventing the meaning of `total` or `named`.
- CSV/JSON identity and field parity against explicit ordered public CSV projections, using the documented legacy `cell()` serializer. JSON-only fields are allowed outside each declared projection.
- Regression fixtures for RFC-4180 quoted/multiline cells, escaped quotes, malformed quotes, optional dates, leap days and invalid calendar dates.

## Expected current disposition

Session 76's initial validator run returned BLOCKED (8 passed, 4 warnings, 16 failures), but Session 77's read-only source audit established that two header failures were false positives: authorities and posts CSVs are declared projections, not full JSON mirrors. It also established that all 41 raw exam differences are exactly the legacy `cell()` newline-to-` | ` serialization, already present in the initial M1b export. At SHA `d8cad70001b9a48d4de221022497d0d78c292a06`, all three datasets have exact declared projection headers and zero residual value differences after the legacy serializer. The validator has been corrected to encode those contracts; its corrected runtime execution is pending and must be captured before acceptance.

The validator also reports missing exam/post source URLs, unresolved WB-DA denominator semantics and absent vacancy-post links as warnings. Those warnings remain B2G-1 acceptance issues; they are not evidence that the underlying facts are verified.

## Safety / interpretation

- The validator never edits canonical JSON/CSV or generated pages.
- Do not run `app/jobs/_gen/feeds.mjs` or the full build as a substitute for this read-only check; feed generation writes outputs.
- Do not update exam CSV from JSON, rewrite canonical strings, publish departments, create vacancy-post edges or alter trust labels as part of validator work.
- The validator checks the ordered projection headers and the legacy `cell()` output; it does not claim CSV is lossless or a complete mirror of every JSON field.
- A passing validator would establish only the implemented structural checks and parity. It would not prove official-source correctness, completeness, source provenance, register denominator meaning or department reconciliation.
- Session 76 recorded the exact commit SHA, Node version, commands and result. The shell exit code for Session 76 was not separately captured. Its initial 16 failures included false-positive projection/header assumptions and raw-vs-cell() comparisons. The corrected interpretation and source evidence are in `docs/project-control/session-reports/SESSION-2026-12-01-77-senior-B2G-1-export-contract-audit-and-validator-correction.md`; Session 76's raw output remains preserved. B2G-1 remains IN PROGRESS / NOT ACCEPTED; corrected validator runtime evidence is pending.
