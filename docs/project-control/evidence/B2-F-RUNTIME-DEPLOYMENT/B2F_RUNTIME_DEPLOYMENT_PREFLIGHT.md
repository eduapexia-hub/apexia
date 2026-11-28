# B2-F — Runtime and deployment acceptance preflight

**Date:** 2026-11-28 (Asia/Kolkata)  
**Status:** IN_PROGRESS / BLOCKED — static-export preflight PASS; live environment evidence outstanding  
**Active branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**PR:** [#10](https://github.com/eduapexia-hub/apexia/pull/10) — OPEN / DRAFT / UNMERGED  
**Starting HEAD:** `a6289bf97f979c25cf4f7d91d1fa31f4e1eb360e`  
**Scope:** B2-F only. B2-G/H are not started.

## Authority and boundary

The owner directed the senior-only continuation into B2-F after B2-E. This session performs repository-level and non-production preflight only. No production deployment, Supabase write, schema migration, RLS/auth/permission change, secret action, deletion, restore or canonical data change is authorised.

## Verified starting state

- PR #10 head `a6289bf97f979c25cf4f7d91d1fa31f4e1eb360e`, base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`; OPEN / DRAFT / UNMERGED.
- B2-E implementation candidate `9a027855c7c98dc3de0a01ee4f0aef61dbe9e440` passed [run 46157736831](https://github.com/eduapexia-hub/apexia/actions/runs/46157736831).
- Latest B2-E evidence-sync candidate `a6289bf97f979c25cf4f7d91d1fa31f4e1eb360e` passed [run 46158619668](https://github.com/eduapexia-hub/apexia/actions/runs/46158619668).
- Cloudflare bot reports branch-preview deployment success for `3a8f32d6c318fd5f517cf677319bcf779897c894` at [the verified branch preview](https://senior-m5-b2-identity-reconc.apexiawb.pages.dev). This is not production deployment or full runtime acceptance. The current head is `ad7708f255275e096d01ba4a1c891b19e5eaf8f5`; the B2-F workflow run 46160565375 includes a read-only HTTP smoke against the branch preview and is still in progress.

## Repository findings

- `next.config.ts` sets `output: "export"`; `wrangler.toml` sets Cloudflare Pages output to `out`.
- `package.json` build runs repository assertions/generators, Next static export, R18 assertion and preserved-lesson artifact overlay. Existing `check:routes` verifies 13 static paths and bank integrity; `check:bundle` checks bundle budgets.
- `lib/supabase.ts` uses a public publishable-key fallback and `supabaseConfigured()` returns `true` unconditionally. That does not establish endpoint reachability or database health.
- Checked-in Supabase SQL/migrations define legacy application tables and RLS/policy setup, but actual deployed catalog, migration history, grants and RLS remain unqueried.
- `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md` states Stage 1/2 remain in-memory, no `job_notices` DDL was found in inspected repository SQL, and legacy `feed_items` is not an approved Stage 1 persistence substitute.
- `.github/workflows/apexia-probe.yml` remains disabled by `if: false`; it was not re-enabled.

## Non-production validation added

- `.github/workflows/b2f-static-export-validation.yml`: exact-PR-head checkout, locked install, static build, route/bank checks, bundle check, local HTTP smoke, 14-day evidence artifact. Permissions: `contents: read`; no secrets, Supabase calls, writes or deploy step.
- `scripts/b2f-static-export-smoke.py`: loopback-only HTTP server checks 13 required static paths and parses JSON assets. No external requests.

Exact-head validation passed: [Actions run 46159989223](https://github.com/eduapexia-hub/apexia/actions/runs/46159989223) on `7afc79acacf6bba929d3e8854e4cbe630870b3c5`; artifact [15269401773](https://github.com/eduapexia-hub/apexia/actions/runs/46159989223/artifacts/15269401773). Build compiled in 22.2s, generated 1,300/1,300 static pages, exported successfully; route/bank integrity and bundle checks passed; loopback HTTP smoke returned 200 for 13/13 paths. Bank manifest: 31 subjects, 51,027 rows, 51,027 unique IDs, zero duplicates. Practice HTML 22,666 bytes. This local smoke does not test Cloudflare edge/browser behaviour, authentication, Supabase connectivity, persistence or production.

## B2-F acceptance checklist

| Requirement | Status | Evidence still required |
|---|---|---|
| Exact-SHA static build, route/bank checks, bundle budgets and 13-path HTTP smoke | PENDING | New B2-F Actions run |
| Cloudflare branch-preview browser/runtime smoke | BLOCKED | Independently reachable preview and exact deployment SHA |
| Actual deployed Supabase catalog/migration/grants/RLS | BLOCKED | Connected official Supabase integration; read-only inspection |
| M5 Stage 1/2 persistence contract/runtime proof | BLOCKED | Authoritative contract and owner-approved non-production plan; no inferred schema |
| Backup/restore and rollback | BLOCKED | Verified staging procedure and result |
| Production deployment or production data change | NOT AUTHORISED | Separate explicit owner approval and reviewed impact/rollback plan |

## Carry-forward risks and disposition

- `SEC-B2E-001` remains OPEN / HIGH: eight full npm-audit findings (one moderate, seven high) in Wrangler development dependencies; no forced major upgrade.
- B2-F is IN_PROGRESS / BLOCKED / NOT ACCEPTED. Actual Supabase state, browser preview smoke, persistence and backup/rollback evidence remain outstanding.
- B2 overall remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.
- No B2-G or B2-H work was started.

**Next:** connect the Supabase integration for a read-only inventory of the actual project's schema, migration history, grants and RLS policies. Continue only with read-only/non-production tests. No live writes, migrations, auth/RLS changes or production deployment.
