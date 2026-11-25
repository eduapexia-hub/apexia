# Evidence Index

This index links key repository evidence and explains which findings it supports. Links target the audited branch jobs/m5-primary-recovery at the recorded snapshot. Workflow links are GitHub Actions records. The repository is private; access requires repository permission.

## 1. Repository and commit evidence

| Evidence | Reference | Supports |
|---|---|---|
| Repository metadata | https://github.com/eduapexia-hub/apexia | Repository identity/default branch |
| M5 branch | https://github.com/eduapexia-hub/apexia/tree/jobs/m5-primary-recovery | Audited branch |
| Audited commit | https://github.com/eduapexia-hub/apexia/commit/362ca5939d7d1e3e086837abc5cf0c3972450c0c | Exact audit snapshot |
| Default branch latest commit | https://github.com/eduapexia-hub/apexia/commit/39f0929b5b389dfee6036e9c20e69b67d5449327 | Main HEAD and merge base |
| Latest tested commit | https://github.com/eduapexia-hub/apexia/commit/5a63b1ec60efd0ba5731af57358a314fe0cf5a8 | SHA tested by run 45579528522 |
| Commit comparison | https://github.com/eduapexia-hub/apexia/compare/5a63b1ec60efd0ba5731af57358a314fe0cf5a8...362ca5939d7d1e3e086837abc5cf0c3972450c0c | One docs-only commit after tested SHA |

## 2. M5 governance and work records

| Path | Link | Supports |
|---|---|---|
| M5 baseline | docs/m5/M5_BASELINE.md | M5 scope, six-kind taxonomy, in-memory architecture, proposed O1–O7 |
| M5 carry-forward | docs/m5/M5_CARRY_FORWARD.md | CF-M5-07, CF-M5-08, CF-M5-09, CF-M5-10, CF-M5-11, CF-M5-12, CF-M5-15, CF-M5-19 |
| M5 decisions | docs/m5/M5_DECISIONS.md | Reconstruction and explicit agent decisions |
| M5 family assignments | docs/m5/M5_FAMILY_ASSIGNMENTS.csv | 62-row reconstructed assignment register |
| M5 progress | docs/m5/M5_PROGRESS.md | Work package history and latest test evidence |
| M5 next run | docs/m5/NEXT_RUN.md | Continuation state and unresolved work |
| Stage 2 schema reconciliation | docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md | Repository SQL inventory and deployed-schema unknown |
| M4 owner acceptance | docs/m4/OWNER_ACCEPTANCE.md | M4 accepted with exceptions and M5 authorization; not M5 acceptance |

## 3. Source population evidence

| Path | Link | Supports |
|---|---|---|
| Current authority corpus | public/data/jobs/authorities.json | 268 identity records; no parser field |
| P4 parse readiness | docs/m5/evidence/register_source/P4_PARSE_READINESS.md | 145 hosts and historical readiness counts |
| Assignment generator | docs/m5/evidence/register_source/build_register.py | Reconstructed register generation |
| Assignment overlays | docs/m5/evidence/register_source/M5_ASSIGNMENT_OVERLAYS.json | Source-specific dispositions and evidence overlays |

## 4. Reader implementation

| Path | Link | Supports |
|---|---|---|
| Stage 1/2 contract | app/jobs/_watch/contract.py | In-memory cards, checksum verification and enrichment |
| Table reader | app/jobs/_watch/reader_table.py | HTML table parsing, strict dates and classifier |
| Discovery | app/jobs/_watch/discovery.py | Next-link traversal, page limits, loops, duplicate handling and declared-total discrepancy |
| Common family gate | app/jobs/_watch/family_reader.py | Stage 1/2 gating; no persistence |
| Source capture | app/jobs/_watch/source_capture.py | Capture provenance |
| WordPress REST | app/jobs/_watch/wp_rest.py | REST API discovery, collection pagination and attachment handling |
| WordPress HTML | app/jobs/_watch/wp_html.py | HTML profile/table/link-group parsing and pagination |
| WordPress dispatch | app/jobs/_watch/wp_dispatch.py | Reader selection and exact profile binding |
| WordPress profiles | app/jobs/_watch/wp_profiles.py | Evidence-bound host profiles |
| WBCSC reader | app/jobs/_watch/custom_wbcsc_reader.py | ASP.NET ListView first-page parser and partial pagination |

## 5. Captured source evidence

| Evidence | Path / URL | Supports |
|---|---|---|
| WordPress dispositions | docs/m5/evidence/wordpress_host_captures/M5_WORDPRESS_DISPOSITIONS.json | Four verified profiles and three non-reader/open states |
| WordPress capture run | docs/m5/evidence/wordpress_host_captures/run-45478050982/ | Captured host pages and robots/API evidence |
| WordPress follow-up capture | docs/m5/evidence/wordpress_host_captures/run-45480588442/ | Follow-up captures, including Anagraha retry |
| Custom dispositions | docs/m5/evidence/custom_host_captures/M5_CUSTOM_HOST_DISPOSITIONS.json | Five custom assignment outcomes |
| WBCSC capture | docs/m5/evidence/custom_host_captures/run-45569485098/wbcsc-org-in/route-01.html | Page-one ListView and DataPager controls |
| Custom batch audit | docs/m5/evidence/custom_host_captures/run-45570508473/CAPTURE_AUDIT.md | SHG historical, Siliguri redirect, WBMSC timeout |
| Bidhannagar audit | docs/m5/evidence/custom_host_captures/run-45579037204-fa005/CAPTURE_AUDIT.md | P4 route is civic/property-tax content, not recruitment |
| S3WaaS fixtures | app/jobs/_tests/m5/fixtures/s3waas_alipurduar_recruitment.html; app/jobs/_tests/m5/fixtures/s3waas_bankura_recruitment.html; app/jobs/_tests/m5/fixtures/s3waas_bankura_recruitment_page2.html | Alipurduar and Bankura evidence |

### Key captured hashes

- WBCSC page 1: 8d2b0d9de0d6a0f24cc40b294053157e0386568b1febfc096d7d5121f7e36f26.
- SHG/WBSCL page: fdea8e6c0b387f9052227fa1695ce40552d9223297b4b0364109c938eac3e1f5.
- Siliguri robots capture: e0d27dde5436acd154ebc968e73ae3cf2231a8e68219b58200295577e3d1336e.
- Bidhannagar P4 route: d22e7efaf961ecc91a53057ebfbfd1cd5d1d27e1388bd8ac331b7adf6a6351a7.
- SCERTWB notifications page: 59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8.
- WBSWC Job Opportunities page: 7690097a2e9aaf8755a816841e7123439a9537d937af2289784ccad44434a594.
- WBTIDCL careers page: 7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310.

## 6. Test and workflow evidence

| Run | Link | Exact commit | Evidence |
|---|---|---|---|
| 45579528522 | https://github.com/eduapexia-hub/apexia/actions/runs/45579528522 | 5a63b1ec60efd0ba5731af57358a314fe0cf5a8 | 211 tests, 0 failures/errors/skips; Python 3.13.18 |
| 45578045492 | https://github.com/eduapexia-hub/apexia/actions/runs/45578045492 | 673f027410942be94996a18b49dbc1f313d69a83 | 208 tests, success |
| 45568302334 | https://github.com/eduapexia-hub/apexia/actions/runs/45568302334 | cdd4ce33c49a68d9914a83274bb7ee020b5a9206 | 191 tests, success |
| 45579037204 | https://github.com/eduapexia-hub/apexia/actions/runs/45579037204 | 769a51197ebf56fd1353500705aaa06acbb359d5 | FA-005 capture workflow success; source route rejected as non-recruitment |
| 45570508473 | https://github.com/eduapexia-hub/apexia/actions/runs/45570508473 | Manifest records 01cd17cf4a91f04ead6ce0c446655b152eacf0b3 | Three custom-host outcomes reviewed |

The 45579528522 raw job log was fetched. Job ID 139085759349. Test output: 211 tests in 0.478s; OK. Artifact ID 15005642450; artifact digest sha256:11abaf4a461b80c98639cc0245f82f0bb449d0b61ee1e7fc4c54ec0931f65d61. Artifact retention is 14 days and expires 2026-12-09.

## 7. Database and integration evidence

| Path | Link | Supports |
|---|---|---|
| Supabase schema | supabase/schema.sql | notifications_posts published-card model |
| Liveboard SQL | supabase/step515_liveboard.sql | sources and feed_items legacy tables |
| Feed fetcher | supabase/functions/feed-fetcher/index.ts | Separate Deno legacy intake |
| M5 schema reconciliation | docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md | No job_notices DDL found in inspected SQL; deployed schema not queried |

## 8. Syllabus evidence

| Path | Link | Supports |
|---|---|---|
| F1 verification | docs/f1/F1_VERIFICATION.md | F1 recorded 17 PASS / 18 PARTIAL stage-subject checks and topics missing for 35/35 |
| F1 conducts split | docs/f1/conducts_only.csv; docs/f1/conducts_split.csv; docs/f1/publishes_only.csv | 28 CONDUCTS + 240 PUBLISHES_ONLY = 268; 37 named-no-URL flags |
| Examination records | public/data/jobs/exams.json | 35 records; all 35 source_url fields are null |
| F1 syllabus completeness | docs/f1/syllabus_completeness.csv | 35 examination rows; topics_in_corpus_field zero and topics_status MISSING for every row |

This is repository evidence of an existing gap register, not an independently verified official syllabus crosswalk.

## 9. Evidence retention notes

The capture HTML/JSON/manifests and fixtures committed under docs/m5/evidence/ are the primary durable evidence reviewed. Workflow artifacts are supplemental and may expire. Any future evidence capture should preserve raw bytes, capture time, response status, source URL and SHA-256 in the repository under an approved evidence directory.
