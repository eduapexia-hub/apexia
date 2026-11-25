# Apexia release register (project-level)

Purpose: record what has been built, what is live, and the evidence still missing for any claim of production release. Milestone acceptance (owner decisions in `docs/*/OWNER_ACCEPTANCE.md`) is recorded separately and does not imply a release.

## Release R-001 — Jobs section sitemap (M4 P4), live deployment check

| Field | Value |
|---|---|
| Expected sitemap (source build) | 705 URLs: 661 Jobs pages + 44 app routes (`app/jobs/_gen/app_sitemap_allowlist.json`) |
| Source commit | `708eb49` (M4 final; the sitemap is generated from the route policy added in `69c59b1`) |
| Observed live sitemap | `https://apexiawb.pages.dev/sitemap.xml` returned HTTP 200 with **134 `<loc>` entries** (the pre-M4 root sitemap) |
| Date of the observation | **Not recorded.** The timestamp of the single live request was not saved. The M4 closure record gives no date for it. Do not infer one. |
| Expected production build generated? | **No.** `next build` was not completed in this environment (memory limit). No `.next/BUILD_ID` exists. |
| Deployment build identifiable? | **No.** No deployment ID was retrieved. Cloudflare settings and credentials were not accessed or changed. |
| Status | **MISMATCH** |
| Cause | **Not established.** Build lag, a deployment that did not pick up the branch, and a stale host cache are all unverified. None has been confirmed. |
| Polling | One request only. Not polled. |

### Evidence required to close R-001 (not a development task)
1. A production build of the commit containing the 705-URL sitemap, generated in a build environment with sufficient memory, and its output directory, including `BUILD_ID`.
2. A deployment identifier for that build from the hosting platform, showing it is the deployment serving the site.
3. One live request to `https://apexiawb.pages.dev/sitemap.xml` after the deployment completes, returning 705 `<loc>` entries and matching the build output byte for byte (or with a documented difference).
4. The same check written here with its timestamp and commit.

Until items 1–3 exist, the production release is **NOT VERIFIED**. Nothing in this register claims that the new version is live.

## Release R-002 — Rendered-page verification of included app routes

| Field | Value |
|---|---|
| Scope | 44 app routes in the sitemap INCLUDE set (`docs/m4/sitemap_audit/route_classification.json`) |
| Verified by rendered HTML | `/` only (dev server, HTTP 200, one `<h1>`) |
| Status | **BLOCKED BY ENVIRONMENT / NOT TESTED** for the other 43 routes |
| Evidence required | Rendered-page check of the 43 routes against a production build (`docs/m4/sitemap_audit/render_check.py` with a running server), plus a sitemap-to-rendered-page consistency check |

## Release history

| Release | Milestone | Status |
|---|---|---|
| M4 Jobs section (source) | M4 | Owner-accepted with documented exceptions; production release NOT VERIFIED (R-001, R-002) |
