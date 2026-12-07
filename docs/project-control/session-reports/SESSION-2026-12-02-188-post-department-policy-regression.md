# Senior Session 188 — approved post department metadata regression

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Role:** Sole Senior Developer

## Change

Implemented a focused policy assertion in `app/jobs/_tests/assert-b2g1-data-foundation.mjs`.

- Every public post must own a `department_slug` property.
- Its value must be null or a non-empty string; preserve existing source values without joining or enriching.
- `relations.departments` and `relations.post_department` must both remain explicit empty arrays.
- Both names must remain in `meta.withheld_from_public` and both `meta.public_counts` must remain zero.
- Synthetic fixtures test a populated scalar, a null scalar, missing-field rejection and withheld-edge leakage rejection.
- The full validator applies the policy helper to the committed public posts and relations snapshots.

**Code commit:** `e31a10bf320da8f86e99db8246c729ee00d6cce9`  
**Validator blob:** `a324dd1acdf79f9d6518941b55b4fefb39fa251b`

## Projection distinction

This owner ruling applies to the structured `posts.json` record contract. The existing public `posts.csv` remains the narrower declared download projection (`slug,name,group_code,source_url`) and does not gain `department_slug`. No CSV header expansion or canonical JSON/CSV mutation was approved or made.

## Review and validation

Fetched the committed modified validator and reviewed the helper, fixture calls and live snapshot assertion. The source is structurally balanced. However, **Node syntax checks, `--fixtures-only`, and the full validator have NOT RUN on this exact code head**. Do not report PASS until exact-head Termux validation is completed. The validator remains read-only and fixture-only tests are designed to be offline.

## Safety

No production database, credentials, SQL, capture, canonical public data, generated pages, Cloudflare, GitHub Actions, deployment, billing, merge or PR closure was touched. The only application-code change is the offline validator test gate; other changes are project-control documentation.

## Status

- Owner policy decision: **RESOLVED / APPROVED**.
- Regression implementation: **COMMITTED / RUNTIME NOT RUN**.
- Departments and post_department withholding: **REMAINS IN FORCE**.
- B2G-1: **IN PROGRESS / NOT ACCEPTED / NOT SEALED**.
