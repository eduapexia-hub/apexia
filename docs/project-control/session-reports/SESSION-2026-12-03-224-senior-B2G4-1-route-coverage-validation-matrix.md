# Senior Session 224 — B2G-4.1 Route Coverage and Validation Matrix

Date: 2026-12-03

## Status
B2G-4.1 source contract review: route/test matrix documented; implementation remains pending candidate reconciliation; not sealed.

## Work performed
Inspected source on GitHub branch `senior/b2g-1-data-foundation-2026-12-01` at `0b37e1875dae3db7f472d18a196b7264a9e73fdd`, specifically:
- `app/jobs/_gen/build.mjs`
- `public/data/jobs/relations.json`
- `app/jobs/_tests/m4/vacancy_detail.test.mjs`
- `app/jobs/_tests/m4/db_post_routes.py`
- `app/jobs/_tests/m4/route_reconcile.py`
- `app/jobs/_tests/m4/links_check.py`
- `app/jobs/_tests/m4/app_route_inventory.py`
- `app/jobs/_tests/m4/vacancy_review.py`
- `app/jobs/_tests/m4/nojs_content.py`
- `app/jobs/_tests/m4/nojs_all.py`
- existing route inventory/compatibility contract and B2G delivery plan.

Created `docs/b2g/B2G-4.1_ROUTE_COVERAGE_AND_VALIDATION_MATRIX.md` to consolidate canonical route families, generator outputs, identity and relation guardrails, existing test coverage/limitations, B2G-4.1 closure checks and deferred scope.

## Findings
- Canonical detail route families are vacancy, authority, exam and post. Notice index cards point to canonical vacancy detail; search notice fragments remain anchors on the notices index and are not separate routes.
- Existing route-reconcile, post-route, vacancy-detail, link, no-JS and browser-review assets cover many compatibility contracts; each has explicit runtime/dependency limitations.
- Existing source contracts support reuse and focused reconciliation, not a wholesale route migration or redesign.
- Vacancy-to-post UI remains deferred because the pinned relation snapshot has zero edges and generator asserts zero.
- No local isolated candidate was read or changed in this session; it remains separate and dirty/untracked artifacts must be preserved.

## Actions / evidence
- Docs-only GitHub publication.
- No tests/generator/build/browser/live HTTP/Cloudflare/Termux command executed.
- No app code/data/generated output/DB/schema/API/auth/RLS/secrets/Actions/production/billing/merge/PR #15 change.

## Next action
Before any code/test edit, reconcile the exact local isolated candidate and current branch/worktree state with the published GitHub source while preserving all dirty/untracked artifacts. Then, if the authorized B2G-4.1 plan and candidate evidence support it, run a bounded route inventory/reconciliation and existing static checks in an isolated sandbox, recording exact SHA, commands, exit codes and outputs. Do not begin B2G-4.2 or deploy/merge/publish application changes without separate authorization.

## Qualifications
- Source review is GitHub-only; no equivalence claim for the distinct local candidate.
- No runtime test claims; existing test files were inspected only.
- No browser, accessibility, device, zoom or live HTTP validation.
- B2G-4.1 remains open/not sealed; B2G-4.2+ not started.
