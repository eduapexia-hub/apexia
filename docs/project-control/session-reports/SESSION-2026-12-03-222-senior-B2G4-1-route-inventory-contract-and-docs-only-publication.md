# SESSION-2026-12-03-222 — B2G-4.1 Route Inventory, Compatibility Contract and Docs-Only Publication

## Session status
- B2G-4.1 authorization inherited from owner-sealed Session 220.
- Route inventory and compatibility contract documented from GitHub source.
- **Audit deliverables published to a dedicated docs-only branch.**
- No app implementation, test execution, merge, production deployment or B2G-4.2 work performed.

## Owner authorization
Owner explicitly approved creation/publication of a docs-only audit branch after being informed that a non-main branch could trigger a Cloudflare preview build. This approval does not authorize Cloudflare setting changes, production deployment, merge, paid services, billing, DB/schema/API/auth/RLS, Actions changes, or B2G-4.2+.

## GitHub publication
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g4-1-route-contract-audit-2026-12-03`
- Branch base: `senior/b2g-1-data-foundation-2026-12-01` at `0b37e1875dae3db7f472d18a196b7264a9e73fdd`
- Route contract commit: `0368e57c1f04233c88b3f2dde80f6f726d201cfb`
- Published file: `docs/b2g/B2G-4.1_ROUTE_INVENTORY_AND_COMPATIBILITY_CONTRACT.md`
- Scope: one new B2G route-contract document only; no source code or project data modified.
- Branch creation and file commit were reported successful by GitHub tools. Final branch-head/file read-back and Cloudflare preview behavior remain unverified.

## Source basis and candidate separation
The source audit inspected generator/templates, route and search producers, shared notice-card component, M4 route/detail test sources, and the delivery plan on GitHub branch head `0b37e1875dae3db7f472d18a196b7264a9e73fdd`.

The user's isolated candidate is `beb2ccece9317144f545821bbe1872333f8aabe2`, which has a distinct local history and dirty/untracked work. The published audit does not claim those local changes were uploaded, reconciled, or tested. Exact candidate review remains a required next gate.

## Findings
- Static detail pages are generated under `public/jobs/{vacancy|authority|exam|post}/{slug}/index.html`.
- Source counts: vacancy 7, authority 268, exam 35, post 348; 658 entity-detail records.
- Vacancy/notice records use collision-safe identity and a guarded memo/reference join; only unique matches are accepted.
- Notice index fragments and vacancy detail routes coexist; preserve both unless compatibility evidence supports a migration.
- Authority pages separate verified cycle-scoped roles from legacy unverified associations.
- Exam pages retain corpus semantics and explicit relation-only linking.
- Post pages explicitly state a post listing is not an open vacancy.
- Vacancy detail's linked-post section reports presence/count but does not render individual post links; this is a candidate bounded enhancement, not yet implemented.
- Unknown-route 404, generated-vs-sitemap reconciliation, internal link/fragment integrity and responsive/browser checks exist as M4 test assets.

## Verification honesty
Read source files through GitHub. No tests, generator, build, browser/Playwright, live HTTP, Cloudflare preview, Android/device or accessibility checks were executed. Do not claim runtime validation or acceptance. Source-level audit only.

## Qualifications and safeguards
- B2G-3 remains owner-sealed with qualifications; B2G-4.1 is authorized; B2G-4.2+ is not authorized.
- B2G-1 and B2G-2 seal decisions remain qualified.
- B2F G-11 remains deferred/open/not sealed; M5 not accepted.
- PR #15 remains open/draft/unmerged; this new branch is not integrated into it or main.
- Local candidate dirty/untracked files and backups must be preserved; no reset/clean/overwrite/blind sync.
- No paid services, billing, production mutation, DB/schema/API/auth/RLS, GitHub Actions, merge or deployment.

## Next session
1. Bootstrap by reading `ApexjobmasterGPT.md`, GitHub-first workflow, session archive README, Sessions 221/220/222, B2G-3→B2G-4 delivery plan, and current project-control records.
2. Read back the published branch/file and reconcile GitHub vs isolated candidate carefully; do not blindly sync.
3. Inspect exact local candidate `beb2...` source and relation data before any edit.
4. Decide whether the vacancy linked-post enhancement fits B2G-4.1 allowlist; if so, implement narrowly with explicit relation-driven links and focused tests.
5. Run relevant static tests/build in isolated candidate; record exact results and any failures.
6. Update docs/session report after evidence. No merge/deploy or B2G-4.2+ absent new explicit approval.
