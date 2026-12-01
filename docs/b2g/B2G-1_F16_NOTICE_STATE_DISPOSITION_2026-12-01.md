# B2G-1 F16 — Purulia CMOH/Samiti/990 notice-state disposition

**Review date:** 2026-12-01  
**Scope:** Read-only primary-source and consumer-path review. No canonical data, generated CSV, database or deployment changes.

## 1. Exact record and date facts

Internal identity is vacancy vac-007 and the matching relations.notices[] record keyed by:

recruitment-notification-under-department-of-health-family-welfare-office-of-the-98584f30

- Memo: CMOH/Samiti/990, dated 02-11-2026.
- Application window: 05-11-2026 through 19-11-2026.
- Stored end_date and deadline: 2026-11-19.
- relations.meta.exported_on: 2026-11-22.
- Stored public_state: closing-soon.
- Public notices.json projection repeats public_state=closing-soon.

The official Purulia recruitment category currently indexes the Memo 990 notice with the same 05/11/2026 start and 19/11/2026 end dates, and displays a separate “CORRIGENDUM ORDER” attachment. The official listing also indexes Memo CMOH/Samiti/1039 separately, with 19/11/2026–03/12/2026 dates. Memo 1039 is a separate recruitment notice and does not extend Memo 990.

Official source page:
- https://purulia.gov.in/notice_category/recruitment/
- Notice page: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/

The repository's stored original notice attachment URL is:
- https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17938871798545.pdf

The official district page search index confirms the dates and presence of the corrigendum link. The browser retrieval path could not fetch the page/PDF bytes during this review. The corrigendum's actual PDF was not independently inspected; therefore its full contents and any possible deadline effect are not certified here. Secondary reports say the corrigendum corrects BAMS to BHMS in the AYUSH Doctor selection wording, but this is retained as a discovery lead only, not primary evidence.

## 2. Snapshot-state inconsistency

At the dataset's own export date (2026-11-22), the recorded end date (2026-11-19) was already in the past by three calendar days. The stored closing-soon label therefore cannot accurately represent a live application window at export time.

The later Memo 1039 does not cure this inconsistency: it has its own memo number, separate official PDF, and separate 19-11-2026 to 03-12-2026 window.

## 3. Consumer impact and current safeguards

The application currently has two distinct status paths:

1. app/jobs/_gen/build.mjs defines windowState(v) using C.windowStatus(v, TODAY); comments explicitly state the display state is derived from the build date and never read from stored public_state. The homepage open-window list and vacancy detail cards use this derived state.
2. The static notices.csv projection includes the stored public_state field. The offline B2G-1 validator compares end_date to relations.meta.exported_on and warns when a past-ended notice is not closed, cancelled or panel.

Thus the stale field is not currently used to render the main application-window status in generated pages, but it remains exposed in the downloadable notices CSV and causes the F16 validator warning.

Related implementation:
- app/jobs/_gen/build.mjs — windowState / vacancy display status derived from build date.
- app/jobs/_tests/assert-b2g1-data-foundation.mjs — snapshot stale-state warning.
- public/data/jobs/notices.json — public eight-field projection.
- public/data/jobs/relations.json — internal notice row and exported_on metadata.

## 4. Proposed narrow correction — NOT APPLIED

Subject to owner approval and verification of the original corrigendum attachment:

- Keep start_date=2026-11-05, end_date=2026-11-19, and deadline=2026-11-19 unchanged unless primary corrigendum evidence proves otherwise.
- Change only the matching Memo 990 public_state from closing-soon to closed in the canonical internal notice record and its public notice projection, maintaining parity.
- Do not alter the separate Memo 1039 record.
- Regenerate/verify only the declared static CSV projection through the reviewed exporter after the canonical correction is approved; do not hand-edit generated CSV.
- Preserve the original state and correction rationale in the evidence/session history.

This is the minimum patch consistent with the known date snapshot. It is not applied because the primary corrigendum bytes have not yet been inspected and canonical data mutation requires a specific approved patch.

## 5. Acceptance disposition

**F16: PARTIALLY RESOLVED / OPEN.**

Resolved:
- Exact notice identity and memo association.
- Original notice dates confirmed on the official district recruitment listing.
- Memo 1039 distinguished as a separate recruitment cycle.
- Consumer impact traced: generated UI derives state from dates; CSV exposes stored state.
- Narrow correction proposal prepared.

Still open:
- Inspect the official corrigendum PDF and confirm it does not amend the closing date.
- Confirm whether the public CSV's public_state is intended as snapshot-at-export or a different editorial label.
- Obtain explicit approval for the exact two-file canonical field correction (and resulting CSV regeneration).
- Rerun static CSV parity and full validator on the final exact SHA.

No canonical JSON/CSV, DB, Supabase, production, build output, deployment, billing or PR merge was changed in this review.

## Session 89 — official original notice recovered; corrigendum still outstanding

The original Memo 990 notice is now available in the official West Bengal Health & Family Welfare Department file host:
https://hr.wbhealth.gov.in/Files/Recruitment%20Notice%20AYUSH%201%202026.pdf

It confirms Memo CMOH/Samiti/990 dated 02-11-2026, application dates 05-11-2026 through 19-11-2026, and registration deadline 18-11-2026. The notice itself has a wording inconsistency: the Ayush Doctor qualification states BHMS, while one selection-score line refers to BAMS.

The official Purulia district index still lists 05-11-2026–19-11-2026 and shows a separate CORRIGENDUM ORDER attachment:
https://purulia.gov.in/notice_category/recruitment/

The linked corrigendum PDF itself has not been retrieved or inspected. Secondary reports identify Memo CMOH/Samiti/1018 dated 06-11-2026 and describe a BAMS-to-BHMS wording correction, but this is not accepted as primary evidence. No primary evidence yet certifies that the corrigendum leaves the deadline unchanged.

**Updated disposition:** F16 remains PARTIALLY RESOLVED / OPEN. Original notice dates now have official Health Department PDF support. Do not apply the proposed public_state correction until the actual corrigendum is inspected, the field contract is confirmed and the owner approves the exact canonical patch.

## Session 94 — exact official corrigendum URL recovered, bytes still unavailable

The official Purulia notice page was opened and its “CORRIGENDUM ORDER” link followed. It resolves to:

`https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf`

The official attachment timed out on two fetch attempts. Its contents, memo identity and any effect on eligibility, selection wording or dates remain uninspected. The secondary claim that Memo CMOH/Samiti/1018 changes BAMS to BHMS is not accepted as primary evidence. No canonical `public_state`, date or eligibility changes are applied. F16 remains PARTIALLY RESOLVED / OPEN. Full Session 94 note: `docs/b2g/B2G-1_F16_AND_MISC_SERVICES_SOURCE_RECOVERY_SESSION94_2026-12-01.md`.


## Session 96 — official Memo 1018 corrigendum inspected

Owner supplied the five-page combined PDF (SHA-256 `d5f877d3a3a7854b475c3e2cfad883cff76e6c2ef32fd87ef1a4c0229dc9c3b4`). Page 1 is Corrigendum Memo CMOH/Samiti/1018 dated 06.11.2026; pages 2–5 are original Memo CMOH/Samiti/990 dated 02.11.2026. The corrigendum explicitly changes “BAMS” to “BHMS” under Mode of Selection for Sl. No. 2 (Ayush Doctor, Mobile Medical Unit — Tribal Dominated Population) and Sl. No. 5 (Ayush Doctor — Lymphatic Filariasis). Original eligibility for both already specifies BHMS. It says all other terms/conditions remain unchanged and is integral to the original notice.

The original application window 05.11.2026–19.11.2026 and registration deadline 18.11.2026 therefore remain unchanged; no extension is stated. Memo 1039 remains a separate notice. The exact corrigendum retrieval/interpretation subtask is RESOLVED. Detailed note: `docs/b2g/B2G-1_F16_PURULIA_CORRIGENDUM_INSPECTION_SESSION96_2026-12-01.md`.

**F16 overall remains PARTIALLY RESOLVED / OPEN:** the stale stored `public_state=closing-soon` at `exported_on=2026-11-22` is a separate contract/approval issue. Proposed narrow correction remains closing-soon→closed on the Memo 990 internal notice and public projection only, preserving dates and Memo 1039. Do not apply without explicit owner approval and confirmation of `public_state` semantics. No canonical changes or runtime tests in Session 96.


## Session 97 — owner screenshots resolve notice separation and snapshot semantics

The owner supplied two screenshots from the official Purulia recruitment category page. They show three distinct notices: CMOH/Samiti/990 (05.11.2026–19.11.2026), CMOH/Samiti/1039 (19.11.2026–03.12.2026), and Memo 3158/BCW&TDP/2026 (19.11.2026–07.12.2026). The latter two are separate notices and do not extend or reopen Memo 990. Full screenshot hashes and observed fields are recorded in `docs/b2g/B2G-1_F16_PURULIA_PUBLIC_STATE_SCREENSHOT_REVIEW_SESSION97_2026-12-01.md`.

At `exported_on=2026-11-22`, Memo 990's end date (2026-11-19) was past, so `closing-soon` is stale and the snapshot value should be `closed`. Memo 1039 and Memo 3158 remain `open` for that snapshot. The validator explicitly checks end dates against `exported_on`; `build.mjs` separately derives live UI state from build date and ignores stored `public_state`. Senior recommendation: `public_state` means snapshot classification as of `exported_on`; generated UI status remains build-date-derived. This is not yet an owner-approved contract change.

**Proposed patch remains NOT APPLIED:** change only Memo 990 `public_state` in the internal relations record and matching public notice projection to `closed`; regenerate notices.csv through the reviewed exporter. Keep all dates and the Memo 1039 / Memo 3158 records unchanged. Explicit owner approval is required. F16 remains PARTIALLY RESOLVED / OPEN.


## Session 98 — owner-approved snapshot semantics and correction APPLIED

On 2026-12-01 the owner explicitly approved the snapshot-at-export interpretation and exact narrow correction. For ordinary application-window notices, `public_state` is the classification as of `relations.meta.exported_on`; generated UI status remains independently derived from the build/view date. Explicit terminal classifications (including cancellation and panel) remain preserved; later notices do not extend earlier notices absent primary evidence.

**Applied:** Memo CMOH/Samiti/990 internal notice row and matching public JSON projection changed `closing-soon` → `closed`; `notices.csv` regenerated from the seven-row public projection. Dates, deadline, notice identity and linkage unchanged. Memo 1039 remains `open` through 2026-12-03; Memo 3158/BCW&TDP/2026 remains `open` through 2026-12-07. Exact five-CSV projection parity passed (268 authorities, 35 exams, 348 posts, 7 notices, 4 registers). See `docs/b2g/B2G-1_F16_PURULIA_PUBLIC_STATE_CORRECTION_SESSION98_2026-12-01.md`.

**F16 Purulia public_state subtask: RESOLVED.** This does not close all of F16 or B2G-1. Exact-SHA Node validator/build and remaining acceptance gates are outstanding. No production, database, Supabase, deployment, merge or base-branch changes.
