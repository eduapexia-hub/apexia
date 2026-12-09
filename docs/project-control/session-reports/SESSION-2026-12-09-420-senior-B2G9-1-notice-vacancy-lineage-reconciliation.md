# Senior Session 420 — B2G-9.1 notice-vacancy lineage reconciliation (2026-12-09)

## Scope and starting state
Continue the B2G-9.1 read-only reconciliation on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28 OPEN / DRAFT / UNMERGED. Starting verified branch HEAD: `a15b78db668ca872b7f3d0ce0f5ad84e85b24e11` (Session 419 control-centre update). Review only the seven existing `notice_vacancy` links. No canonical relation mutation or data correction is authorised by this task.

## Exact source snapshot
- `public/data/jobs/relations.json` blob: `15126f62c5949d16818bf230d8bd8d9212abd0c1`; metadata export date `2026-11-22`.
- `public/data/jobs/notices.json` blob: `406ce92b9b746565e20d445059361c0389318651`.
- Relation arrays contain 7 notice records, 7 vacancy records and 7 notice-vacancy links. There is no separate `vacancies.json`; vacancy objects are embedded in the public relations export.

## Results
- All seven `notice_vacancy` rows resolve to one notice record by `notice_key` and one vacancy record by `vacancy_slug`.
- All seven have exact notice-key/slug association, exact title, exact source URL, exact start-date/posted-on, and exact memo/notice_ref matches.
- Six of seven notice slugs are unique. The Purulia CMOH notice slug is reused for two distinct notices, but the relation `notice_key` values are different and resolve to separate notice records, source URLs, memos and vacancy IDs. This is a necessary disambiguator; do not join by slug alone.
- The public projection's source URL and host match the authority-site evidence for all seven records. Official district listing pages were located for:
  - Bankura Counsellor/House Father panel and Protection Officer panel: https://bankura.gov.in/notice_category/recruitment/ and individual notices https://bankura.gov.in/notice/pannel-i-c-w-recruitment-for-the-post-of-counsellor-and-house-father-at-sumangalam-home-for-boys-bishnupur-bankura/ and https://bankura.gov.in/notice/panel-i-c-w-recruitment-for-the-post-of-protection-officer-non-institutional-care-at-district-child-protection-unit-bankura/
  - Bankura AYUSH cancellation: https://bankura.gov.in/notice/notice-for-cancellation-of-ayush-recruitment-under-national-ayush-mission-memo-no-5863-dated-03-12-2025/
  - Bankura Additional Inspector: https://bankura.gov.in/notice/advertisement-for-recruitment-of-additional-inspectorpurely-on-contractual-basis-bcw-td-bankura-district-2026/
  - Purulia BCW & TD application notice: https://purulia.gov.in/notice/notice-inviting-application-for-various-posts-under-backward-classes-welfare-tribal-development-section-office-of-the-district-magistrate-purulia/
  - Purulia CMOH/Samiti/1039: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia-2/
  - Purulia CMOH/Samiti/990: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/
- The exact PDF URLs could not be opened by the web retrieval layer during this session. The official district listing pages expose the matching titles, memo numbers and date windows; the committed notice/vacancy records carry the matching CDN href. PDF body text and cryptographic content hashes were not independently verified here.
- Four `recruitment` notice records map to `application-window` vacancy records by design. The build contract distinguishes notice-document kind from vacancy listing/detail kind: `KIND_LABEL` and `sectionFor(kind)` operate on `vacancy.kind`, while `notice.kind` remains the source-document category. The other three map one-to-one (`cancellation` and two `panel`). This is an expected taxonomy mapping, not a mismatch or blocker. Contract source: `app/jobs/_gen/build.mjs` blob `f7640db43626c4dceeb2bd8e3501889b3d02832e`; `app/jobs/_gen/feeds.mjs` blob `164fd24d22645c6a3c65b11075786570d59eaa8d`.
- Cancellation record: notice end date exists but vacancy deadline is null; panel notices have 2028 notice end dates while vacancy deadline is null. These are not treated as failed matches because cancellation/panel lifecycle dates are not application deadlines.

## Row-level artifact
Added `docs/b2g/B2G-9.1_NOTICE_VACANCY_LINEAGE_RECONCILIATION_SESSION420_2026-12-09.csv`: 7 data rows, 24 columns. It records notice key, slug, vacancy ID, source URL, host, title/memo/date checks and taxonomy mapping status. The artifact is a read-only lineage review; it does not change canonical relations.

## Integrity and non-actions
- Exact metadata match for all seven notice-vacancy links: key/slug, title, source URL, start date and memo.
- One reused notice slug is safely disambiguated by distinct notice keys.
- All seven taxonomy values map to the build contract: four `recruitment` notices to `application-window` vacancies, one cancellation to cancellation, and two panels to panels. No classification was silently normalised.
- No vacancy-post links were created; the public `vacancy_post` array remains empty.
- No tests, Actions, build/runtime/browser checks, DB queries/writes, schema/auth/RLS/secrets, canonical JSON edits, deployment, billing, merge or PR closure. No junior task assigned.

## Current disposition and next action
B2G-9.1 remains IN PROGRESS / NOT SEALED. PR #28 remains OPEN / DRAFT / UNMERGED. Next: obtain PDF-level inspection or retained hashes for the seven source documents where feasible; then finish semantic review of the 525 authority-post/exam-post edges and remaining F07 exact-cycle gaps. Do not infer vacancy-post joins or seal on structural metadata alone.
