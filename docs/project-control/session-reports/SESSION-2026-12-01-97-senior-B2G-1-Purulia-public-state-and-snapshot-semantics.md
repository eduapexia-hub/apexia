# Session 97 — Purulia public_state screenshot reconciliation and snapshot semantics

**Date:** 2026-12-01  
**Role:** Senior Project Controller / sole developer  
**Task:** Continue B2G-1 F16 from owner-supplied official Purulia listing screenshots; resolve the `public_state` ambiguity and preserve evidence.

## Starting context and repository state

- Read the Library master operating prompt `ApexJobMasterGPT.md` and the current B2G-1 records.
- Repository: `eduapexia-hub/apexia`.
- Branch: `senior/b2g-1-data-foundation-2026-12-01`.
- Starting HEAD: `eb557094ffc37119b09c56d0b75d383c4cc60a68`.
- PR #15 independently rechecked OPEN / UNMERGED, based on `senior/b2g-0-blueprint-reconciliation-2026-12-01`.
- Previous Session 96 primary corrigendum inspection remains valid: Memo 1018 changes BAMS→BHMS for Ayush Doctor Sl. Nos. 2 and 5; original dates unchanged.

## Owner-supplied evidence inspected

Two screenshots from `https://purulia.gov.in/notice_category/recruitment/` were opened and visually inspected. Exact files and SHA-256 values are recorded in `docs/b2g/B2G-1_F16_PURULIA_PUBLIC_STATE_SCREENSHOT_REVIEW_SESSION97_2026-12-01.md`.

The screenshots show three separate listings:
- CMOH/Samiti/990: 05–19 November 2026, with a separate corrigendum attachment.
- CMOH/Samiti/1039: 19 November–03 December 2026.
- Memo 3158/BCW&TDP/2026: 19 November–07 December 2026.

No PDF contents for Memo 1039 or Memo 3158 were inferred from the screenshots.

## Repository and consumer inspection

At the starting HEAD, inspected:
- `public/data/jobs/relations.json`
- `public/data/jobs/notices.json`
- `app/jobs/_gen/build.mjs`
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs`
- `docs/b2g/B2G-1_DATA_CONTRACT_V1.md`
- `docs/b2g/B2G-1_F16_NOTICE_STATE_DISPOSITION_2026-12-01.md`

The snapshot date is `relations.meta.exported_on=2026-11-22`. Memo 990 ended 2026-11-19 but remains `public_state=closing-soon`; Memo 1039 ends 2026-12-03 and is `open`; Memo 3158 ends 2026-12-07 and is `open`.

The offline validator explicitly treats `public_state` as a snapshot field by comparing `end_date` to `exported_on`. The generated UI separately derives current display status from the build date using `C.windowStatus(v, TODAY)` and does not read stored `public_state`. The static notices CSV does expose the stored field.

## Finding and senior recommendation

The screenshots confirm that Memo 1039 and Memo 3158 are separate later recruitment notices; neither extends or reopens Memo 990. Memo 990 was already closed on the 2026-11-22 export date, and Session 96's inspected corrigendum says all other terms remain unchanged and contains no date extension.

Therefore the narrow correction is Memo 990 `public_state: closing-soon → closed`, with matching value in the public JSON projection and regenerated CSV. Keep dates and the two later notice records unchanged.

Recommend formalising `public_state` as snapshot-at-export (`relations.meta.exported_on`), while generated application UI remains build-date/live-derived. This is a senior recommendation supported by existing validator behaviour and consumers; the proposal contract remains unapproved until the owner decides.

## Changes made

Documentation/evidence only:
- Added `docs/b2g/B2G-1_F16_PURULIA_PUBLIC_STATE_SCREENSHOT_REVIEW_SESSION97_2026-12-01.md`.
- Updated the F16 disposition, proposed data-contract note, project-control state/blocker/decision/work register/session log and archive index.

No canonical JSON/CSV, application code, exporter, generated output, DB, Supabase, production, secrets, Actions, billing, deployment, merge or base branch was changed. No runtime tests were run.

## Acceptance and next action

- F16 remains PARTIALLY RESOLVED / OPEN pending explicit owner approval.
- B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED.
- PR #15 remains OPEN / UNMERGED.
- Next: obtain owner approval for the exact two-JSON-field correction and regenerated notices CSV, then implement on this branch, inspect full diff, run exporter check, six-download parity and validator on the exact final SHA. Do not merge PR #15 or alter the base branch without separate approval.
