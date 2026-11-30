# B2G-1 Offline Data-Foundation Validator

**Status:** IMPLEMENTED IN REPOSITORY / EXECUTED ON PINNED SNAPSHOT / BLOCKED  
**Scope:** Read-only inspection of the committed Jobs JSON/CSV snapshot. No network, database, credentials, writes, generated output, Actions or paid service.

## Run

From the repository root, with a supported Node.js runtime:

```sh
# Run only the synthetic parser/date regression fixtures:
node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only

# Run the complete read-only snapshot audit:
node app/jobs/_tests/assert-b2g1-data-foundation.mjs
```

The fixtures-only mode exits independently of current source-data blockers. The full audit is expected to exit non-zero while the known exam CSV divergence remains.

The command is standalone and is deliberately not wired into `npm run build` or a GitHub Actions workflow. A non-zero exit means a data-integrity/parity blocker was detected. Warnings describe known unresolved evidence or model gaps and are not silently upgraded to passes.

## Coverage

- Stable identity uniqueness for authorities, exams, posts, registers, vacancies and internal notice keys.
- Duplicate-edge and endpoint checks for authority-post, exam-post, exam-authority, register-member, notice-vacancy and vacancy-post relations.
- Exam authority slug resolution and existence of exam-authority assignments.
- Strict calendar-date validation for populated vacancy and notice dates; null/empty dates remain allowed.
- Notice-to-vacancy matching using the existing exact memo/reference rule, with exact no-memo title fallback only. Display slugs are not join keys.
- Register member-array equality with relation rows, without inventing the meaning of `total` or `named`.
- CSV/JSON identity and field parity. Authorities allow whitespace-equivalent values only; exams and posts require strict field equality.
- Regression fixtures for RFC-4180 quoted/multiline cells, escaped quotes, malformed quotes, optional dates, leap days and invalid calendar dates.

## Expected current disposition

The Session 76 owner-run execution on Node.js v24.22.3 at SHA `d8cad70001b9a48d4de221022497d0d78c292a06` returned BLOCKED (8 checks passed, 4 warnings, 16 failures). In addition to 41 substantive exam JSON/CSV differences (25 `stages`, 12 `subjects`, 4 `posts_covered`), the validator found header mismatches: authorities JSON includes `name_bn` and `contact_source` absent from CSV; posts JSON includes `department_slug` absent from CSV. Session 74 previously reported authority whitespace-only differences and posts parity PASS; reconcile that historical result against the exact snapshot history rather than silently replacing it. The validator is intentionally fail-closed and does not rewrite either source.

The validator also reports missing exam/post source URLs, unresolved WB-DA denominator semantics and absent vacancy-post links as warnings. Those warnings remain B2G-1 acceptance issues; they are not evidence that the underlying facts are verified.

## Safety / interpretation

- The validator never edits canonical JSON/CSV or generated pages.
- Do not run `app/jobs/_gen/feeds.mjs` or the full build as a substitute for this read-only check; feed generation writes outputs.
- Do not update exam CSV from JSON, normalise source text, publish departments, create vacancy-post edges or alter trust labels as part of validator work.
- A passing validator would establish only the implemented structural checks and parity. It would not prove official-source correctness, completeness, source provenance, register denominator meaning or department reconciliation.
- Session 76 recorded the exact commit SHA, Node version, commands and result. The shell exit code was not separately captured; the validator source sets exitCode=1 on failures, so 1 is expected but not independently confirmed. Full output and details are in `docs/project-control/session-reports/SESSION-2026-12-01-76-senior-B2G-1-exact-snapshot-validation.md`. B2G-1 remains BLOCKED / NOT ACCEPTED.
