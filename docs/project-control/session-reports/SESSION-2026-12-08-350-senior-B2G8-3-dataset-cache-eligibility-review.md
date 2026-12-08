# Apexia Jobs — Senior Session 350

**Date:** 2026-12-08  
**Task:** B2G-8.3 — dataset-by-dataset cache eligibility and provenance review  
**Role:** Sole Senior — project controller, architect, implementer and reviewer  
**Repository:** eduapexia-hub/apexia

## 1. Continuity and source

Continued Session 349's recommendation to map the 13 public Jobs datasets without enabling cache writes. Retrieved all 13 `public/data/jobs/` files from PR #20 source head `2c7923afc1ab38b908c281ebf262f0b459f76a73`, which is a project-control documentation successor to the prior application-source SHA. Verified exact inventory file entries and inspected JSON structure/field/null counts.

## 2. Work and findings

- Authorities: 268 records; 14 fields; 268 null name_bn, 50 null host, 42 null source_url.
- Exams: 35 records; 7 fields; 35/35 source_url null.
- Notices: 7 records; 8 fields; states include panel/open/cancelled/closed; 2 null memo. Notice/deadline/current status must remain network-only.
- Posts: 348 records; 5 fields; 234 null group_code, 133 null department_slug, 336 null source_url.
- Registers: 4 records; member lists and total/named counts require an explicit stable identity/denominator contract.
- Relations: structured metadata declares withheld departments and post_department, includes database/public count metadata and export date 2026-11-22; must preserve withholding and avoid inferring absent endpoints.
- Search index: 658 entries; mixes authority/exam/post/department/register/notice types and URLs, so cannot be treated as a self-contained independent cache class.
- Vacancies CSV: 7 rows, 14 columns; includes notice/status/date/source/detail links; network-only under 8.1.
- CSV mirrors are separate serialized outputs; no automatic JSON equivalence or provenance proof assumed.

All files received NOT_ADMITTED except notices.json/notices.csv/vacancies.csv, explicitly EXCLUDED FROM OFFLINE CACHE by live/current official content rules. This is a source-policy disposition, not a cache implementation.

## 3. Evidence boundary

No dataset generation, cache writes, manifest, key/secret, app code, worker, UI, database/Supabase, auth/RLS, production, deployment, billing or dependency changed. No test/build/Actions/browser/Android/offline/accessibility/performance test ran. Session 347's 5/5 safety tests and Session 349's inventory QA remain prior evidence.

## 4. Publication and disposition

Published dataset eligibility report `docs/b2g/B2G-8.3_SESSION350_DATASET_CACHE_ELIGIBILITY_REVIEW_2026-12-08.md` and this session report; updated CURRENT_STATE, SESSION_LOG and ACCEPTANCE_GATES.

**B2G-8.3 IN PROGRESS / NOT SEALED.** Dataset source/schema review is complete with qualifications; no candidate data file admitted to Cache Storage. Trust-root authenticity/key custody, deterministic generation/snapshot binding, semantic allowlist, actual transfer/device budgets, validation/commit/rollback/quota recovery, runtime and independent review remain open.

PR #20 remains OPEN/DRAFT/UNMERGED. B2-F G-11 DEFERRED. M5 NOT ACCEPTED. M6 ineligible.

## 5. Next

Continue exact build-asset and generation-manifest mapping (9 static candidates plus the producer chain for 13 data files), then propose a trust/manifest architecture and test plan. No cache writes until all security, budget and runtime gates are satisfied.
