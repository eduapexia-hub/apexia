# Session 223 — Senior B2G-4.2 live-data and implementation review

**Date:** 2026-12-04  
**Workstream:** B2G-4.2 — vacancy/notice detail-route content and source transparency  
**Status:** IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Latest branch HEAD at this report:** `1531b064494dbcdb32dc818f1e1c3118ca61549f`

## 1. Session objective
Continue the already-authorized B2G-4.2 work after B2G-4.1's qualified closure; verify the live canonical vacancy↔notice relationship/source-link coverage; inspect the committed helper, tests and generator integration; keep all project status/evidence synchronized without falsely marking technical acceptance.

## 2. Live canonical data inspection
Fetched `public/data/jobs/relations.json` from the exact development branch (Git blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`) and inspected its JSON in-memory, without changing the data file.

- 7 vacancy records and 7 notice records.
- Existing build rule uses normalized exact vacancy `notice_ref` ↔ notice `memo`; title fallback is only used for notices with no memo. This resolves all 7 current vacancy rows to exactly one notice.
- Each vacancy has a recorded HTTPS `source_url`; each paired notice has an HTTPS `href`.
- For all seven current pairs, vacancy `source_url` and notice `href` identify the same PDF. The new helper deduplicates them into one source link per page on this current dataset. The two-link behavior remains covered by synthetic fixture when records legitimately point to separate documents.
- Paired notice source-record `public_state` values are `panel`, `panel`, `open`, `open`, `cancelled`, `open`, `closed` for the current seven vacancy records. These are source-record labels only, not a live recruitment status.
- Two different notice records share the same truncated 80-character slug `recruitment-notification-under-department-of-health-family-welfare-office-of-the`. They remain distinct by their memo/reference and distinct PDF URL. Do not make a new route, merge records, or silently change a slug in 4.2.
- The source PDFs themselves were not opened in this session; no claim of PDF-content verification is made.

## 3. Implementation inspected
Live branch contains:

- `app/jobs/_gen/vacancy-notice-detail.mjs` — HTTPS-only URL projection, rejects malformed/HTTP/non-HTTPS and credentials-in-URL, normalized URL deduplication, raw non-empty notice-state projection.
- `app/jobs/_gen/build.mjs` — imports helper; existing memo join remains the pairing source; detail page adds vacancy and notice source links, separate recorded state, and snapshot-not-live disclosure. Copy describes a recorded source document rather than overclaiming official/live status.
- `app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs` — focused synthetic tests for distinct and duplicate links, notice-only fallback, unsafe URLs, raw/unrecognized/null states and non-inference.

The focused helper/test validation recorded in Session 222 is **PASS (10 assertions)**, and both files passed Node syntax checks in that earlier isolated local check. This is not a full repository checkout or generator integration run.

## 4. Validation status

| Gate | Status | Evidence / limitation |
|---|---|---|
| Focused helper syntax + 10 fixtures | PASS (bounded) | Session 222 isolated file validation; no full checkout |
| Current canonical pair uniqueness | PASS 7/7 | Read-only live `relations.json` in-memory check |
| Current paired HTTPS source link coverage | PASS 7/7 | Data presence and URL equality only; PDFs not opened |
| Full repository exact-HEAD Node syntax | NOT RUN | Runtime checkout unavailable in this session |
| Existing Jobs regression suites | NOT RUN | No exact full repo runtime |
| Jobs generator | NOT RUN | Must be run in safe clean exact checkout |
| Life Engine generator immediately after Jobs generator | NOT RUN | Required due Jobs generator clearing/rebuilding `public/jobs` |
| Generated routes, sitemap, internal/external links, page output | NOT RUN | Data inspection does not prove rendered HTML |
| Frozen canonical data and NUMBERS unchanged | NOT RUN | Requires full generator diff/hash checks |
| Browser, Playwright, Android, keyboard/screen-reader, zoom/reflow | NOT RUN | Remains explicit qualification |
| Cloudflare preview / real HTTP / unknown routes | NOT VERIFIED | No deployment claim |
| GitHub Actions run / combined status | NONE FOUND | Queries for recorded candidate SHAs returned empty runs/statuses; no workflow was dispatched |

## 5. GitHub/branch state and safety

- PR #15 metadata rechecked: OPEN / DRAFT / UNMERGED, base `senior/b2g-0-blueprint-reconciliation-2026-12-01`, head `senior/b2g-1-data-foundation-2026-12-01`.
- Latest HEAD during this report: `1531b064494dbcdb32dc818f1e1c3118ca61549f`.
- No main change, PR merge/closure, Actions dispatch, deployment, DB/schema/auth/secrets/billing setting, or canonical data mutation.
- Recovery archive remains preserved and was not integrated or overwritten.
- GitHub diff and changed-file listing were inspected; PR contains a long accumulated work history and broad file change set. Do not mistake PR aggregate metadata for this session's 4.2-only diff.
- Local `git ls-remote` could not resolve github.com in the runtime; GitHub connector read/write was used for branch files and documentation only. Full Node runtime verification cannot be represented as performed here.

## 6. Documentation updates

Added this Session 223 report and appended the data-check scope/status to:

- `docs/project-control/CURRENT_STATE.md`
- `docs/project-control/SESSION_LOG.md`
- `docs/project-control/EVIDENCE_INDEX.md`
- `docs/project-control/BLOCKERS.md`
- Session 222 report addendum

Session 223 report and index were subsequently committed at `3daeec6f605932f7644fc612b8f9de6349f67619` and `f53867199c8faeeb6d34a6e52fb0f09a84eda7d9`. The report's latest recorded branch head is `f53867199c8faeeb6d34a6e52fb0f09a84eda7d9`.

## 7. Next exact work

1. Obtain a safe exact-head checkout/owner runtime environment without disturbing the recovery archive or stale working tree.
2. Verify clean status and exact HEAD, then run Node syntax on the helper, test and generator.
3. Run the 10 focused fixtures plus existing Jobs tests, including B2G-1, B2G-2.2–2.6, M2B composites and any current Jobs build/route assertions.
4. Run Jobs generator in disposable clean checkout; immediately run Life Engine generator afterward; preserve both generated trees and inspect output diff.
5. Verify 658 detail routes, seven notice fragment aliases, expected route metadata, canonical/sitemap/link integrity and no unsupported vacancy_post/exam-authority assumptions.
6. Hash/compare frozen authorities/exams/posts/registers/relations/NUMBERS and check no canonical mutation.
7. Inspect all seven generated vacancy pages and relevant notice fragments for escaped content, source-link labels/dedupe, raw state display, date-derived application-window status and snapshot disclosure.
8. Record exact test commands, outputs, candidate SHA and limitations. Then assess acceptance gates; do not seal until the required runtime and route/output evidence exists.
9. Browser/device/accessibility/preview checks remain open unless run and recorded. No paid services or production/main/merge actions.

## 8. Final verdict
B2G-4.2 implementation is committed and its current data pairing/source coverage is independently confirmed. The work is **NOT TECHNICALLY ACCEPTED / NOT SEALED** because full exact-candidate runtime, generator sequence, generated output integrity, frozen-data parity and user-facing/device checks remain outstanding. Continue forward without reopening B2G-4.1's qualified closure or changing canonical identities/data.
