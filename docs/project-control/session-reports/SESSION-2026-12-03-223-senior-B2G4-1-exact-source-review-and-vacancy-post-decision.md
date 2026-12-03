# Senior Session 223 — B2G-4.1 Exact Source Review and Vacancy/Post Link Decision

Date: 2026-12-03

## Status
B2G-4.1 route inventory/contract: **source review advanced; implementation decision recorded; not sealed**.
This report is based on the GitHub source branch `senior/b2g-1-data-foundation-2026-12-01` at `0b37e1875dae3db7f472d18a196b7264a9e73fdd`. It does not claim to have inspected or reconciled the user's separate local isolated candidate `beb2ccece9317144f545821bbe1872333f8aabe2`; its dirty/untracked files remain preserved and outside this remote inspection.

## Exact source checks
Read back:
- `app/jobs/_gen/build.mjs`
- `public/data/jobs/relations.json`
- `app/jobs/_tests/m4/vacancy_detail.test.mjs`
- `app/jobs/_tests/m4/db_post_routes.py`
- `app/jobs/_tests/m4/route_reconcile.py`
- `app/jobs/_tests/m4/links_check.py`
- `docs/b2g/B2G-4.1_ROUTE_INVENTORY_AND_COMPATIBILITY_CONTRACT.md`
- `docs/b2g/B2G-3_TO_B2G-4_MULTI_SESSION_DELIVERY_PLAN.md`

Confirmed route contracts:
- Vacancy detail: `/jobs/vacancy/{slug}/`, generated to `public/jobs/vacancy/{slug}/index.html`.
- Authority detail: `/jobs/authority/{slug}/`.
- Exam detail: `/jobs/exam/{slug}/`.
- Post detail: `/jobs/post/{slug}/`.
- Notices index: `/jobs/notices/`; notice search entries continue to use index fragments `/jobs/notices/#<vacancy-slug>` while the vacancy record has its own canonical detail route.

Confirmed relation and guard:
- `relations.json` reports `vacancy_post` database/public counts of 0 and exports an empty `vacancy_post` array.
- Generator has an integrity equality check requiring `REL.vacancy_post.length === 0`; the post page wording also depends on this zero-edge condition.
- Vacancy detail currently reports whether a post relation exists but does not render post names/links.
- Therefore a linked-post display enhancement currently has no supported data to display. Adding synthetic links, editing the frozen relation snapshot, removing/relaxing the zero-edge integrity assertion, or implying a vacancy/post relationship would violate B2G-1 preservation and evidence rules.

## Existing test coverage inspected (not executed)
- `vacancy_detail.test.mjs`: canonical/noindex/no-JS detail-page checks, one page per vacancy, notice-card detail links, home dates, panel/cancellation status and break-it cases.
- `route_reconcile.py`: expected/generated/sitemap route parity, notice fragments, optional live HTTP status and unknown-route 404 checks.
- `links_check.py`: generated internal href targets and same-page fragment validity.
- `db_post_routes.py`: canonical post route/sitemap/export presence.
No tests, generator, browser, live HTTP or Cloudflare preview were run in this source-only session.

## Decision and next action
- Keep all established routes, notice fragments, collision-safe identity, unique memo-based notice join, legacy role qualifications, and post-vs-vacancy semantics.
- Do not implement vacancy-to-post links under current snapshot evidence. Revisit only if a separately authorized, source-supported relation snapshot change or new approved data contract provides real edges.
- B2G-4.1 inventory/contract work can proceed to a bounded final route matrix and handover; B2G-4.2 detail-experience implementation remains a separate sub-milestone and must not be started implicitly.
- No app code/data/tests changed or executed; no database/schema/API/auth/RLS, billing, Cloudflare, Actions, production, merge, or deployment changes.

## Qualifications
- Remote GitHub source branch is not identical by assumption to the separate dirty local candidate.
- No local Termux checkout access in this session; exact candidate status/source must be confirmed there before any local edit or test.
- No browser/device/accessibility/zoom/live deployment validation.
- B2G-4.1 is not sealed; B2G-4.2+ is not authorized by this report.
