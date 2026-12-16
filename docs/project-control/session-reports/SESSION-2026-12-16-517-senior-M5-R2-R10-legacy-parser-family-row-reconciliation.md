# Senior Session 517 — M5 R2 / R10 legacy parser-family row reconciliation

**Date:** 16 December 2026  
**Work ID:** \`M5-R2-R10-FAMILY-DIFF-ROW-RECON-517\`  
**Repository:** \`eduapexia-hub/apexia\`  
**Branch:** \`senior/m5-r10-current-head-reconciliation-2026-12-15\`  
**Starting PR #35 HEAD:** \`b8e4adbedbba5cac3c86cd5795d1eba22476ccfa\`  
**PR #35 base / PR #32 HEAD:** \`0dcd939d3db6d1c286cfcd75b111690963c330db\`  
**PR #35:** OPEN / DRAFT / UNMERGED. PR #32: OPEN / DRAFT / UNMERGED. PR #36 and #37 remain separate and unchanged.

## 1. Purpose and frozen scope

Continue Session516's bounded, offline reconciliation of the 19 rows where the historical recovery snapshot's \`parser\` field differs from the current M5 assignment's implementation \`family\`. Use only Git-tracked repository evidence already present at the starting HEAD: historical/current authority snapshots, the P4 readiness snapshot, M5 assignment rows, existing capture manifests/disposition ledgers, registered WordPress HTML profiles, dispatcher/reader source and the existing offline test source.

This is a **row-level source meta-check**, not a live-source review, reader execution, canonical family/identity adjudication, profile approval, acceptance pass or M5 acceptance. No network request, source recapture, attachment retrieval, production action or canonical source-data edit is in scope.

## 2. Reused baselines and provenance

The Session516 structural baseline is reused; no broad re-audit was opened. Exact existing source/control blobs inspected:

| Evidence | Git blob SHA |
|---|---|
| Historical 214-authority recovery \`authorities.json\` | \`91f5f60ccd178c09152a90f330538e9d2006ce29\` |
| Current 268-authority catalogue \`public/data/jobs/authorities.json\` | \`49b08381ec2af26409c3714860d9a094c4295b2d\` |
| P4 readiness snapshot | \`779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f\` |
| M5 62-row family-assignment register | \`2aaeb9702e14429ed59f6ecdbd9350867e99b9f7\` |
| WordPress source-disposition ledger | \`5e8c39527785f2b15ad83e55f8cff33dd2b3a6fd\` |
| Custom-host source-disposition ledger | \`82f8827a7f0bc165fbc1feb0f3240300df6ea791\` |
| Registered WordPress HTML profiles | \`8989a91c040ad89de092a2421ca54be64da4bf60\` |
| WordPress reader dispatcher | \`33991e5e79f0c8e6cb96d8e784e1952837e581a9\` |
| WordPress HTML fallback reader | \`c4358232853e1234eb1c16d8939df069e710a34c\` |
| WordPress REST reader | \`dee678992fba8ea45d88e26e01f5b68cb8b14119\` |
| Offline WordPress HTML reader tests (source reviewed only) | \`a5efa18e4fa5457b0a2ce309146b2aa1af01d289\` |

The tested application/workflow candidate remains \`ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7\`, with Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS, both attached only to that exact SHA. Compare from that candidate to Session517's starting HEAD: 42 commits ahead / 0 behind / 29 changed paths; all paths are documentation or project-control records. No application, workflow, test, fixture, schema, reader or runtime path changed. No new CI or tests were run.

## 3. Taxonomy finding

The historical recovery field is named \`parser\` and contains legacy values such as \`custom\` and \`nic\`. The current M5 assignment model separately records \`family_p4\` and implementation \`family\` (for example, \`wordpress\` → \`wordpress-rest\`, \`nic-portal\` → \`nic\`). Session516's independent P4-to-implementation taxonomy join remains 62/62.

These fields should not be treated as an established one-to-one semantic identity. In particular, \`wp_dispatch.py\` explicitly implements a REST-first WordPress reader with a per-host verified HTML fallback; an HTML profile does not, by itself, change the underlying WordPress host family. The row evidence explains several apparent differences, but it does not authorize rewriting historical parser metadata or current family assignments.

## 4. Row-level disposition of all 19 differences

| Assignment | Host | Historical parser | P4 → current family | Existing evidence / bounded outcome |
|---|---|---|---|---|
| M5-FA-002 | \`anagrasarkalyan.gov.in\` | \`nic\` | \`wordpress\` → \`wordpress-rest\` | ROBOTS_UNAVAILABLE in two prior capture attempts; route and API were skipped fail-closed; no route body or body hash. No bypass or retry. |
| M5-FA-006 | \`calcuttatramways.com\` | \`custom\` | \`wordpress\` → \`wordpress-rest\` | VERIFIED_HTML_PROFILE \`CTC-CAREER-CONTRACTUAL-BUS-DRIVER-LINK-GROUP-2026-11-25\`. Existing career capture SHA-256 \`2544641440e28cf5b8d001aa7a94758d0b6d8c65fa4b8fb7d97c5421090acec4\`; one descriptive link group and two related PDFs. No publication/closing date; do not infer a current vacancy. Assignment identity remains reconstructed. |
| M5-FA-008 | \`citycivilcourtcalcutta.dcourts.gov.in\` | \`custom\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-011 | \`ddinajpur.nic.in\` | \`nic\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-014 | \`ecourts.gov.in\` | \`custom\` | \`nic-portal\` → \`nic\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-015 | \`hooghly.nic.in\` | \`nic\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-021 | \`kolkatacollectorate.wb.gov.in\` | \`nic\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-022 | \`meels.wb.gov.in\` | \`nic\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-028 | \`purbabardhaman.nic.in\` | \`nic\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-032 | \`scertwb.org\` | \`custom\` | \`wordpress\` → \`wordpress-rest\` | VERIFIED_HTML_PROFILE \`SCERTWB-NOTIFICATIONS-TABLE-2026-11-25\`. Existing capture SHA-256 \`59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8\`; eight-row Subject / Date Published / Link table. Tenders, quotations and memoranda must not be automatically classified as recruitment. Assignment identity remains reconstructed. |
| M5-FA-037 | \`warehousingwb.com\` | \`custom\` | \`wordpress\` → \`wordpress-rest\` | VERIFIED_HTML_PROFILE \`WBSWC-JOB-OPPORTUNITIES-TABLE-2026-11-25\`. Existing capture SHA-256 \`7690097a2e9aaf8755a816841e7123439a9537d937af2289784ccad44434a594\`; 26-row Job Opportunities table. The separate P4 \`/vacancy/\` demo/test route is excluded. The Jobs cell is not an application deadline. Assignment identity remains reconstructed. |
| M5-FA-041 | \`wbgdrb.in\` | \`custom\` | \`wordpress\` → \`wordpress-rest\` | Capture-backed P4_ROUTE_CONTENT_SCOPE_MISMATCH. The P4 route is an unrelated RRB NTPC article; the captured Career category is mixed third-party recruiter content. \`/wp-json/\` was disallowed by the captured robots policy and was not probed. No Board-specific recruitment reader is verified. |
| M5-FA-047 | \`wbjeeb.in\` | \`custom\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-048 | \`wbjeeb.nic.in\` | \`nic\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-049 | \`wbllroa.in\` | \`custom\` | \`wordpress\` → \`wordpress-rest\` | Capture-backed DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED. Existing source pages identify an officers' association and expose government orders, acts, service/land material and publications. Public WP types do not establish a recruitment feed. No reader profile. |
| M5-FA-051 | \`wbmsc.gov.in\` | \`nic\` | \`custom-asp-jsp\` → \`custom\` | Captured public GET route HTTP 200; existing body SHA-256 \`1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449\`. The page labels itself WBMSC Recruitment Notices and exposes 68 table rows, but parser and pagination are NOT_ASSESSED, 68 relative PDF hrefs remain metadata only, and zero Stage 1 cards were emitted. SOURCE_CAPTURED_REVIEW_PENDING; no profile/family adjudication. |
| M5-FA-055 | \`wbsetcl.in\` | \`custom\` | \`nic-portal\` → \`nic\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |
| M5-FA-060 | \`wbtidcl.com\` | \`custom\` | \`wordpress\` → \`wordpress-rest\` | VERIFIED_HTML_PROFILE \`WBTIDCL-CAREERS-TABLE-2026-11-25\`. Existing capture SHA-256 \`7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310\`; four-row careers table. Duplicate titles with different source values remain separate; invalid/reversed dates remain raw with ISO null. Assignment identity remains reconstructed. |
| M5-FA-061 | \`westbengal.nalsa.gov.in\` | \`nic\` | \`s3waas\` → \`s3waas\` | P4 readiness only; source disposition NOT_ASSESSED; no profile/capture or reader conclusion. |

### 4.1 Evidence coverage summary

- **4 VERIFIED_HTML_PROFILE rows:** 006, 032, 037, 060. These are host-specific HTML fallback profiles in the WordPress dispatcher, not proof that the original authority-to-host assignment is correct or that the live route remains current.
- **3 captured but not admitted as verified profiles:** 041, 049, 051. Each has a specific route-scope, archive, or review/pagination limitation; none is a reader pass.
- **1 ROBOTS_UNAVAILABLE row:** 002. No route body exists; policy remains fail-closed.
- **11 P4-only rows:** 008, 011, 014, 015, 021, 022, 028, 047, 048, 055, 061. Remain NOT_ASSESSED.

Thus all 19 disagreements are now individually accounted for by current repository evidence status. This is a **classification completion**, not a semantic family decision. The four profiles' existing test modules and fixtures were inspected as source only; no test was executed in this session.

## 5. Acceptance, safety and non-actions

- The current 62-row P4-to-implementation-family structural map remains 62/62. The historical \`parser\` differences remain visible and formally unadjudicated; no parser/family label is rewritten.
- No authority JSON, M5 assignment CSV, P4 readiness snapshot, profile, reader, source capture, fixture, application code, test, workflow, schema, production record or migration was changed.
- No external source or attachment was fetched. Session506's one-time finite acquisition remains exhausted; no retry is authorized by this report.
- No Actions workflow or test was run. Existing CI is reused only at exact tested SHA \`ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7\`; this Session517 commit is documentation/control-only.
- The seven historical/current public-label differences remain a separate comparison family and are not adjudicated here.
- M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN; Conflict001 / B2 / CF-M5-07 remain OPEN.
- The protected 27-post owner decision is unchanged.
- O1–O7 remain owner-approved exit tests, not passed. R2/B2/CF-M5-07 remain OPEN; R7 and B6 remain partial/open; F9.3-007/011 OPEN; F9.3-010 remains a production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

## 6. Next bounded action

Handle the **seven public-label differences** from Session516 as a separate existing-evidence comparison. Preserve the historical/current values, exact source provenance and unresolved status; do not change canonical public labels or authority identity without a dated, reversible, evidence-backed adjudication. Do not repeat authority/source/host acquisition. Keep the 11 P4-only rows unassessed unless a new exact, policy-compliant finite approval and adequate evidence exist.

**Session closeout:** the 19-row historical-parser/current-family evidence classification is complete. It does not seal R2, B2, R7, B6, O1–O7 or M5. The incoming senior should begin from the Session517 current-state checkpoint and the seven-label comparison only.
