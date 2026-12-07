# B2G-1 F16 — Approved Purulia public_state correction (Session 98)

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `53493226680a1e53003615a184dce35f6dd233b0`  
**Owner approval:** Explicit approval received in chat on 2026-12-01 for snapshot-at-export semantics and the exact Memo 990 state correction, matching public projection and regenerated CSV.

## 1. Approved semantics

For ordinary application-window notices, `public_state` records the status as of `relations.meta.exported_on`. This is distinct from the live application-window status derived by the generated UI at build/view time. Explicit terminal classifications such as `cancelled` and `panel` are preserved. A later notice from the same authority does not extend an earlier notice without primary evidence explicitly establishing an extension.

## 2. Exact patch applied

Internal identity: notice key `recruitment-notification-under-department-of-health-family-welfare-office-of-the-98584f30`, slug `recruitment-notification-under-department-of-health-family-welfare-office-of-the`, linked vacancy `vac-007`.

- `public/data/jobs/relations.json`: exactly one matching Memo CMOH/Samiti/990 `public_state` changed `closing-soon` → `closed`.
- `public/data/jobs/notices.json`: exactly one matching public projection `public_state` changed `closing-soon` → `closed`.
- `public/data/jobs/notices.csv`: regenerated deterministically from the full seven-row public notices JSON projection using the committed legacy CSV cell/quoting rules. Only the Memo 990 state cell changed.
- Preserved `exported_on=2026-11-22`, start `2026-11-05`, end/deadline `2026-11-19`, memo, URL, title, notice identity and linkage.
- Memo 1039 remains `open` through `2026-12-03`; Memo 3158/BCW&TDP/2026 remains `open` through `2026-12-07`.

## 3. Static projection verification

Reconstructed the five static CSV projections from their committed JSON inputs using the repository's `STATIC_CSV_PROJECTIONS`, legacy multiline normalization and RFC-4180 quoting rules. Exact byte/string parity passed for all five:
- authorities: 268 records
- exams: 35 records
- posts: 348 records
- notices: 7 records
- registers: 4 records

Memo 990 now has `public_state=closed` in internal relations, public JSON and CSV. The validator's existing stale-snapshot condition accepts `closed` for an ended notice at the 2026-11-22 export date, so the F16 warning condition is resolved by the inspected logic.

## 4. GitHub commits

- `relations.json`: `71ce828d2594ff1e0f197a4433bfa0c27a61027f`
- `notices.json`: `0b63cb53fed734e77222edc24fe5352f5993d430`
- `notices.csv`: `4f3eaa1ef3e75738c4c9409c4e44aa1662707c83`

Further documentation commits are recorded in the session report and repository history.

## 5. Scope and remaining acceptance

No other canonical records or dates were changed. No app code, exporter code, runtime, database, Supabase, production, secrets, GitHub Actions, billing, deployment, merge or base branch was changed. No Node validator or full app build was executed in this session; static CSV parity was independently reconstructed and checked from the committed file contents. The final exact-SHA owner-run Termux validator and build/acceptance gates remain outstanding.

**F16 Purulia public_state subtask: RESOLVED.** Overall B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. PR #15 remains OPEN / UNMERGED. B2G-2 remains blocked. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.
