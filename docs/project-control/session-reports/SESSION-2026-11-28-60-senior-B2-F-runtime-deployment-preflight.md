# Senior Session 60 — B2-F runtime and deployment preflight

- **Date/timezone:** 2026-11-28, Asia/Kolkata
- **Role:** Senior Project Controller / sole developer
- **Task:** Start M5/B2-F only; do not proceed to B2-G.
- **Repository/branch:** `eduapexia-hub/apexia`, `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting HEAD:** `a6289bf97f979c25cf4f7d91d1fa31f4e1eb360e`
- **PR #10:** OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`

## Recovery and B2-E handover

Read the Library master protocol, project-control README, archive index, current state, roadmap, work register, blocker/gate records, B2-A–H inventory/matrix and latest B2-D/B2-E evidence. No junior task or branch was used. PR #10 was re-fetched immediately before work; it remains the sole B2 integration path.

B2-E is COMPLETE_WITH_QUALIFICATIONS as bounded offline reader security/technical validation. Exact implementation run [46157736831](https://github.com/eduapexia-hub/apexia/actions/runs/46157736831) and latest evidence-sync run [46158619668](https://github.com/eduapexia-hub/apexia/actions/runs/46158619668) passed. 291 M5 tests and focused B2-C/D validations passed. Full dependency audit still has eight Wrangler development-tool findings (one moderate, seven high); `SEC-B2E-001` remains OPEN / HIGH.

## Investigation and findings

- Static export: `next.config.ts` sets `output: "export"`; `wrangler.toml` points Cloudflare Pages to `out`.
- Existing route/bundle gates: `scripts/check-routes.mjs` checks 13 static paths and bank integrity; `scripts/check-bundle.mjs` checks bundle size.
- Supabase: inspected client, example environment file, schema, Step SQL/migrations and M5 Stage2 reconciliation. Repository SQL is not deployed catalog evidence. Actual migration history/grants/RLS remain unqueried.
- M5 Stage1/2 remain in-memory; `job_notices` was not found in inspected SQL; `feed_items` is a legacy inbox and not an approved substitute.
- `supabaseConfigured()` currently returns true unconditionally; this is not a live health check.
- Cloudflare bot reported the starting SHA's branch preview successful; no independent browser smoke is claimed. The current runtime could not resolve the preview host.
- The existing egress probe remains disabled; it was not re-enabled.

## Work created

- Added read-only exact-PR-head workflow `.github/workflows/b2f-static-export-validation.yml`.
- Added loopback-only 13-path HTTP smoke script `scripts/b2f-static-export-smoke.py`.
- Added B2-F preflight evidence dossier.
- Updated B2-F state, work register, requirement inventory, R-022 matrix, blockers and session archive index.

No app runtime, reader, canonical data, Supabase SQL/migration/RLS/auth, secret, Cloudflare config or production code was changed.

## Tests and disposition

B2-F exact-head static validation passed in [run 46159989223](https://github.com/eduapexia-hub/apexia/actions/runs/46159989223) on `7afc79acacf6bba929d3e8854e4cbe630870b3c5`; artifact [15269401773](https://github.com/eduapexia-hub/apexia/actions/runs/46159989223/artifacts/15269401773). Build compiled in 22.2s, generated 1,300/1,300 static pages, route/bank integrity and bundle checks passed, and loopback HTTP smoke returned 200 for 13/13 required paths. Bank manifest: 31 subjects, 51,027 rows, 51,027 unique IDs, zero duplicates. No local execution was available outside GitHub Actions.

**B2-F: IN_PROGRESS / BLOCKED / NOT ACCEPTED.** Outstanding: exact-head workflow result; browser preview smoke; read-only deployed Supabase catalog/migration/grants/RLS inventory; approved persistence contract and non-production proof; backup/restore/rollback evidence. No live writes/migrations or production deployment.

B2 remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED. B2-G/H untouched.

## Next action

Connect the Supabase integration so the senior can run read-only catalog/RLS inspection. Verify the exact-head B2-F Actions run, then complete non-production preview smoke. Do not create tables, repurpose `feed_items.raw`, migrate, write live data, change auth/RLS or deploy production.


## Exact session closeout — Senior Session 60

- **Starting branch HEAD:** `a6289bf97f979c25cf4f7d91d1fa31f4e1eb360e`.
- **Exact B2-F validation candidate:** `7afc79acacf6bba929d3e8854e4cbe630870b3c5`; [Actions run 46159989223](https://github.com/eduapexia-hub/apexia/actions/runs/46159989223) PASS; artifact 15269401773.
- **Pre-report control HEAD:** `876265050d3769ceb089c765ecd5d48705ed7aba`.
- **First report/evidence sync commit:** `1d9835d2d84fa9ef881f5c5ab71e57038ad57389`.
- Final continuity sync commit before this roadmap/authority update: `2f8adfb0ee2e8642c4f14d75c3ec15858dfef19e`. This closeout update advances the branch again; next senior must re-fetch live PR #10 head/base/state before work.
- **B2-F disposition:** IN_PROGRESS / BLOCKED / NOT ACCEPTED. B2-G/H untouched.


## B2-F deployment follow-up — 2026-11-28

- Current active branch head before this follow-up record: `ad7708f255275e096d01ba4a1c891b19e5eaf8f5`; PR #10 remains OPEN / DRAFT / UNMERGED against `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- Latest completed B2-F static validation: [run 46160151310](https://github.com/eduapexia-hub/apexia/actions/runs/46160151310) PASS on `a479a21b3554761ac40673607cb992de94542e89`; artifact 15268949533.
- Cloudflare bot reports successful branch-preview deployment for `3a8f32d6c318fd5f517cf677319bcf779897c894`; verified branch URL: [https://senior-m5-b2-identity-reconc.apexiawb.pages.dev](https://senior-m5-b2-identity-reconc.apexiawb.pages.dev).
- Added a read-only HTTP smoke step against that branch preview (root, 12 additional routes/assets, Cloudflare response header, JSON validity). Exact-head run 46160565375 on `ad7708f255275e096d01ba4a1c891b19e5eaf8f5` is still in progress at static build; preview step not yet executed.
- The web/container execution environment cannot resolve the preview host directly. Do not claim preview HTTP or browser success until Actions confirms it.
- Supabase deployed catalog/RLS and M5 persistence/backup/rollback evidence remain blocked. B2-G/H untouched.
