# B2G-1 F16 — Purulia listing screenshots and public_state semantics (Session 97)

**Review date:** 2026-12-01  
**Branch at review:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `eb557094ffc37119b09c56d0b75d383c4cc60a68`  
**Scope:** Read-only screenshot/source reconciliation, consumer and validator inspection, documentation disposition. No canonical data or code changes.

## 1. Owner-supplied official listing screenshots

The owner supplied two screenshots from the official Purulia recruitment category page, `https://purulia.gov.in/notice_category/recruitment/`.

- `Screenshot_20261201-131707.webp` — SHA-256 `213d00b63cd7fc2d482e34648a029faf5df3caa0d960d659b3bfe730cc89198c`.
- `Screenshot_20261201-131657.webp` — SHA-256 `d672072c3900b7207c129d2185b5dae1af82506cd559e585cd7d05422728430e`.

Visible listing facts:

1. Memo CMOH/Samiti/990, dated 02.11.2026: start 05/11/2026, end 19/11/2026; separate “CORRIGENDUM ORDER” attachment shown.
2. Memo CMOH/Samiti/1039, dated 17.11.2026: start 19/11/2026, end 03/12/2026.
3. Memo 3158/BCW&TDP/2026, dated 26.11.2026: start 19/11/2026, end 07/12/2026.

These are three distinct listing records / recruitment notices. Memo 1039 is not an extension or replacement of Memo 990; Memo 3158 is also a separate notice. The screenshots show the listing metadata and attachment links, not the complete contents of the Memo 1039 or Memo 3158 PDFs. No unshown eligibility, selection, or post facts are inferred.

## 2. Reconciliation with the exact B2G-1 branch snapshot

Read from `public/data/jobs/relations.json` and `public/data/jobs/notices.json` at starting HEAD:

| Memo / record | Stored start | Stored end | Stored public_state | Snapshot assessment at exported_on 2026-11-22 |
|---|---:|---:|---|---|
| CMOH/Samiti/990 (vac-007) | 2026-11-05 | 2026-11-19 | closing-soon | **Stale; should be closed** |
| CMOH/Samiti/1039 (vac-004) | 2026-11-19 | 2026-12-03 | open | **Open; consistent** |
| 3158/BCW&TDP/2026 (vac-003) | 2026-11-19 | 2026-12-07 | open | **Open; consistent** |

The export date is 2026-11-22. Memo 990's end date was three calendar days before the snapshot date. Its original notice and Memo 1018 corrigendum have already been inspected in Session 96; the corrigendum states all other terms remain unchanged and does not extend the application or registration dates. Therefore no date-based reason remains to retain `closing-soon` for Memo 990 at the 2026-11-22 snapshot.

Memo 1039 and Memo 3158 have end dates after 2026-11-22 and must remain separate open records. Their later deadlines do not alter Memo 990.

## 3. What public_state means in this repository

The source inspection resolves the prior ambiguity sufficiently for a senior recommendation:

- `relations.meta.exported_on` is the date of the static dataset snapshot.
- `public_state` is persisted in the internal notice record, copied into the public `notices.json` projection and exposed in `notices.csv`.
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs` explicitly compares notice `end_date` with `relations.meta.exported_on` and warns if an already-ended notice is not `closed`, `cancelled` or `panel`.
- `app/jobs/_gen/build.mjs` explicitly derives the user-facing application-window status from the current build date using `C.windowStatus(v, TODAY)`; its comment says it never reads stored `public_state`. Thus the UI's current live status and the static CSV's snapshot state are separate mechanisms.

**Recommended contract meaning:** `public_state` is the notice's editorial/snapshot classification as of `relations.meta.exported_on`, not a live status that updates itself after export. For ordinary application-window notices, derive the state at export time from the recorded dates using the existing approved window-status rules; preserve explicit terminal types such as cancellation and panel. Do not treat later notices from the same authority as extending an earlier notice unless a primary source explicitly says so. This is a recommendation for owner approval, not an already-approved contract change.

## 4. Narrow proposed canonical correction — NOT APPLIED

Subject to explicit owner approval:

- Change only the Memo 990 `relations.notices[]` row's `public_state` from `closing-soon` to `closed`.
- Make the matching positional row in `public/data/jobs/notices.json` `public_state` equal `closed`.
- Regenerate/verify `public/data/jobs/notices.csv` using the reviewed exporter; do not hand-edit generated output.
- Leave Memo 990's start/end/deadline unchanged.
- Leave Memo 1039 and Memo 3158 unchanged (`open` at the 2026-11-22 snapshot).
- Preserve the Session 96/97 evidence and original finding history.

No code or canonical file was modified in this session. The proposed correction is reversible by restoring the original two JSON values and regenerating the CSV, but it still requires a pinned diff, parity check and validator run before acceptance.

## 5. Status

- **Resolved:** separate notice identities and three date windows; Memo 990 was closed by the dataset export date; later notices are distinct.
- **Senior recommendation:** define `public_state` as snapshot-at-export, while generated UI status remains live/build-date-derived.
- **Still requires owner approval:** the shared contract interpretation and exact two-JSON-field correction plus exporter-generated CSV update.
- **Still required after approval:** exact diff review, six-download parity, validator, and final candidate-SHA checks.
- **F16:** PARTIALLY RESOLVED / OPEN pending owner decision and canonical correction.
- **B2G-1:** IN PROGRESS / NOT ACCEPTED. PR #15 remains OPEN / UNMERGED.
