# Senior Session 45 — B2F R-018 source hardening and gate recheck

**Date:** 2026-11-29 (Asia/Kolkata)  
**Role:** Senior Project Controller / Developer  
**Owner instruction:** Continue B2F on `apexia-b2f-validation`, preserve relay continuity, finish B2F before B2G.  
**Starting candidate:** PR #12, branch `senior/m5-b2f-acceptance-2026-11-29`, HEAD `e5214702397edeb8da295342fd034efb7231cd7d`.  
**Deno-tested implementation checkpoint:** `abe9966884db139464b44a6650631492380d5df8`. **Final work-branch/control-record HEAD:** `senior/b2f-r018-hardening-2026-11-29` at `b357798ff5423ca8063b1feaa39226bb837f1366` (22 commits after the implementation checkpoint; compare confirms the comparison shows only 10 project-control/session-report files changed across those 22 commits).  
**PR:** [#13 — B2F R-018 validation-first public push hardening](https://github.com/eduapexia-hub/apexia/pull/13), OPEN / DRAFT / UNMERGED, stacked on PR #12's candidate branch.  
**Parent candidate PR:** [#12](https://github.com/eduapexia-hub/apexia/pull/12), OPEN / DRAFT / UNMERGED, unchanged at the verified base SHA above.

## 1. Recovery and governance

- Read the complete Library `ApexJobMasterGPT.md`, Version 2.0, including the senior bootstrap, project-control source-of-truth hierarchy, append-only session archive, junior boundaries, production/security approval gates and end-of-session procedure.
- Read Session 44 and the relevant Session 42/43 reports; rechecked the live PR #12 candidate and current project-control records.
- Confirmed the senior owns B0–B8; no junior task was assigned or started. `JUNIOR_TASKS.md` was not changed.
- Preserved the canonical development branch, immutable audit dossier and PR #12. Work was isolated on a new branch based on PR #12's exact current head. No merge, force-push or deployment was performed.

## 2. Validation and production boundary

Read-only checks against validation project `pvrkpqtajiitmogvorwz`:
- PostgreSQL 17.12; ten migration records remain present.
- Two push operational tables are present.
- `push_rate_limits` does not exist.
- `public.consume_push_rate_limit(text, integer, integer)` does not exist.
- Supabase Edge Function inventory is empty; no hosted validation function is deployed.
- Existing RLS/policy/function catalog checks were read-only. No SQL write, migration, fixture write or configuration change was performed.

Production project `grpljrehqhauydoxvgwx` was not queried for writes, altered, deployed to, or otherwise changed. Session 44's production findings remain the latest evidence: active cron/functions and feed ingestion do not prove student delivery; push subscriptions and reported sends were zero; production security findings, literal cron credential hygiene and compatibility work remain open.

## 3. R-018 implementation prepared on isolated branch

Source-only candidate changes:
1. Added an 8 KiB request-body ceiling, POST/JSON requirement, actual-byte check, malformed JSON and non-object rejection.
2. Added HTTPS provider-host allowlisting, credential/port/fragment/length checks and bounded Web Push key validation.
3. Added bounded target validation (maximum 12), control-character rejection and case-insensitive deduplication while preserving normal exam labels.
4. Added a fail-closed rate-limit integration. It requires a trusted `cf-connecting-ip` header and two atomic server-side RPC buckets (global + operation). Raw IP is SHA-256 hashed and not stored. Proposed ceilings are 120 total/10 minutes, subscribe 5/10 minutes, heartbeat 60/10 minutes, unsubscribe 5/10 minutes.
5. Heartbeat and unsubscribe require the full browser subscription and match endpoint + p256dh + auth against the stored row before update/delete.
6. Added an explicit server unsubscribe mode and exported client helper. **No settings UI control is wired yet.**
7. Prevented an existing endpoint's stored browser keys from being overwritten by a caller who only knows the endpoint.
8. Added CORS preflight/response headers restricted to the canonical app origin `https://apexiawb.pages.dev`; foreign origins are rejected before request handling.
9. Revalidates stored endpoints before outbound push delivery.

The official Supabase CORS guidance confirms browser-invoked Edge Functions must handle OPTIONS preflight and response CORS headers when not using the `withSupabase` wrapper: https://supabase.com/docs/guides/functions/cors (checked 2026-11-29).

The companion SQL is documented only in `docs/project-control/B2F_R018_VALIDATION_HARDENING_PROPOSAL.md`. It is **not** a migration file and was not applied. The proposed function/table and rate thresholds require review and explicit approval before any validation schema change. Do not deploy the Edge Function until the RPC exists and the full validation test suite passes.

## 4. Automated evidence

- New Deno workflow: `.github/workflows/push-security-tests.yml`.
- Deno security tests: **8 passed, 0 failed**.
- Deno type-check of `supabase/functions/push-lifeline/index.ts`: **PASS**.
- GitHub Actions run #20 `46282177029` and PR run #21 `46282185115`: both SUCCESS on Deno-tested implementation SHA `abe9966884db139464b44a6650631492380d5df8`.
- The workflow uses `deno check --node-modules-dir=auto` so Deno v2 resolves the existing `npm:web-push@3.6.7` dependency.
- Cloudflare Pages preview on implementation SHA `abe996...` was **IN_PROGRESS** at the first report checkpoint (check run `141406606724`); the final control head `1d82145...` triggered a fresh preview check (`df82c7ae-1adb-42c3-944e-bdcbd50547e4`), which was also IN_PROGRESS at the final report update. This is a PR preview check, not a production deployment.
- The full M5/M4 candidate regression workflow was not run on PR #13's source changes. The previously recorded G-10 PASS remains limited to implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` / run #65; it is not inherited by the new R-018 code.

An initial Deno run exposed a target-label control-character validation defect; it was corrected before the passing 8/8 run. An initial type-check also exposed Deno v2 npm auto-install configuration; the isolated workflow was corrected to use `--node-modules-dir=auto`. These failures and corrections are retained in GitHub history.

## 5. Gate reconciliation

| Gate / work item | Session 45 disposition |
|---|---|
| G-09 / B8 persistence | PASS for the defined validation/JWT/PostgREST/fixture-cleanup scope, based on Sessions 41–43 and run #65. Does not prove production compatibility. |
| G-10 / B9 regression | PASS only on exact prior SHA `7829316...` / run #65. New PR #13 Deno tests/type-check pass; full candidate regression/build remains to be run on the R-018 candidate. |
| G-11 / R-018 operations | PARTIAL / OPEN. Source patch is prepared and Deno-verified; SQL dependency, validation integration, hosted function, end-user delivery, backup/restore, lifecycle/monitoring and external consumers remain unresolved. |
| G-12 risk disclosure | COMPLETE for the independent risk-report deliverable only; not a gate waiver. |
| G-13 owner acceptance | NOT ACCEPTED. Authoritative O1–O7 checklist/decisions remain unavailable in the accessible repo and Library; no criteria invented or waived. |

**B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.**

## 6. Work not performed

- No production or validation SQL writes/migrations.
- No Edge Function deployment or invocation.
- No cron edits, credential rotation, ACL/RLS/security changes or live push/email test.
- No production backup export or restore; no trusted PostgreSQL 17 restore environment was available in this session.
- No production consumer inventory beyond Session 44's repository-local review.
- No user-facing unsubscribe settings UI.
- No PR merge or production deployment.

## 7. Remaining blockers and next action

1. **Owner approval required:** approve the exact validation-only `push_rate_limits` table + `consume_push_rate_limit` RPC migration in the R-018 proposal. Production must remain untouched. After approval, create the migration with Supabase CLI in a supported environment, review it, apply to validation only, and verify RLS, grants, SECURITY DEFINER search path and atomic concurrent rate-limit behaviour.
2. Run the function against a disposable/mock push harness; verify all public modes, ownership mismatch, unsubscribe, CORS, RPC failure and rate-limit exhaustion. Wire a real settings control before marking unsubscribe end-user complete.
3. Wait for Cloudflare Pages PR preview result; run the full M5/M4/build regression on the exact resulting R-018 candidate SHA. Do not treat the Deno-only workflow as full G-10.
4. Complete trusted encrypted production application-schema backup plus isolated PostgreSQL 17 restore/rollback; Auth/Storage/platform configuration recovery must be documented separately.
5. Complete external/legacy consumer inventory, end-user delivery evidence and production security compatibility review before any production rollout.
6. Locate the authoritative O1–O7 owner checklist or obtain it from the owner; then obtain explicit G-13/M5 acceptance. B2G cannot begin before B2F is sealed.

**No junior work in this session.** All conclusions above distinguish source implementation, tests, database state and owner acceptance; none are interchangeable.

---
