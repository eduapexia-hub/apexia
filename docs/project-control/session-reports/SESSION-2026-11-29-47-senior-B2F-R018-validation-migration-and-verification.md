# Senior Session 47 — R-018 validation migration applied and verified

**Date:** 2026-11-29 (Asia/Kolkata)  
**Role:** Senior Project Controller / Developer  
**Owner approval:** Explicit approval received in-chat for the exact proposed `push_rate_limits` table and `consume_push_rate_limit` RPC migration in `apexia-b2f-validation` only. Production must remain untouched.  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/b2f-r018-hardening-2026-11-29`  
**Pre-finalization branch checkpoint (verified from PR #13):** `f82da406031811e302722d470bdc9467713bb7e7` (subsequent archive/control updates are documented commits).  
**PR #13:** OPEN / DRAFT / UNMERGED; PR description reconciled to actual migration and CI evidence.  
**Migration version:** `20261129161814`  
**Migration name:** `r018_push_rate_limits_validation_20261129`  
**Validation project:** `pvrkpqtajiitmogvorwz` (`apexia-b2f-validation`)  
**Production project:** `grpljrehqhauydoxvgwx` — NOT ACCESSED / NOT MODIFIED.

## 1. Approval and preflight

- Read the exact R-018 SQL proposal at GitHub blob `6169f215d6c33476f4be7910b9e7a4b8d3c422e7`.
- Reconfirmed validation project is ACTIVE_HEALTHY, PostgreSQL 17.12.
- Preflight confirmed neither `public.push_rate_limits` nor `public.consume_push_rate_limit(text,integer,integer)` existed.
- Existing migration ledger had ten migrations before this action.
- Migration connection role was `postgres`. `anon` and `authenticated` have no CREATE privilege on public schema.
- No production project lookup, SQL, deployment or configuration action was performed.

## 2. Migration applied

Applied the exact SQL from the owner-approved proposal through Supabase's `apply_migration` operation to project `pvrkpqtajiitmogvorwz` only. Supabase reported `success: true`.

The migration is recorded in the validation database ledger as:

- Version: `20261129161814`
- Name: `r018_push_rate_limits_validation_20261129`

A matching repository migration artifact was committed on the isolated R-018 branch:

`supabase/migrations/20261129161814_r018_push_rate_limits_validation.sql`

This file was created through the GitHub repository API with the exact approved SQL. The connected environment did not provide a Supabase CLI workspace, so this was **not** represented as a locally CLI-generated file. The database migration was applied and the matching SQL artifact was added to the repository.

Migration-file commit: `6d6249105872fba11d16fce368469d52ae64a914`.

## 3. Independent post-migration verification

Read-only catalog and ACL inspection confirmed:

- Table exists and is owned by `postgres`.
- RLS is enabled.
- Zero policies exist on the table (intentional deny-by-default design).
- No direct SELECT/INSERT/UPDATE/DELETE table privileges for `anon`, `authenticated` or `service_role`.
- RPC exists, is owned by `postgres`, and is SECURITY DEFINER.
- RPC has configured search_path `public, pg_temp`.
- Exact ACL expansion confirmed the table ACL contains only postgres owner privileges (no PUBLIC grant), and the RPC ACL contains postgres + service_role EXECUTE only (no PUBLIC EXECUTE).
- EXECUTE is false for `anon` and `authenticated`; true for `service_role`.
- Migration is present in the migration ledger; total migrations are now eleven.

The migration SQL revokes PUBLIC/anon/authenticated/service_role table privileges and grants only service_role EXECUTE on the function. The SECURITY DEFINER owner is the migration role (`postgres`), allowing the RPC to write while service_role has no direct table rights.

## 4. Behavioural tests

### Concurrent atomic bucket test

Eight independent concurrent SQL calls were issued as `service_role` against a fresh test bucket with limit 3 in a 600-second window.

- 3 calls returned `allowed = true`.
- 5 calls returned `allowed = false`.
- Final bucket request_count was 8.

This is direct validation of atomic upsert behaviour under concurrent callers.

### Window reset

A separate disposable bucket was seeded, its window timestamp was moved beyond the configured 600-second window, and the RPC was called again. The resulting request_count was 1, confirming reset behaviour.

### Input validation

A database DO-block verified rejection of:
- malformed/non-hex SHA-256 bucket key;
- max_requests below the permitted minimum;
- window_seconds below the permitted minimum.

All expected rejection assertions passed.

### Cleanup

Exactly four synthetic test bucket keys created by this session were deleted. Post-cleanup query returned `test_rows_remaining = 0`. No application/user subscription data was inserted or modified.

## 5. Advisor results

Fresh validation security advisor now reports 16 RLS-enabled/no-policy INFO findings, including the new `public.push_rate_limits` table. This is intentional deny-by-default behaviour and matches the proposal. The existing authenticated SECURITY DEFINER warning for `public.is_owner_admin()` remains.

Performance advisor reports the new `push_rate_limits_window_idx` as unused because no aged-window cleanup workload has run yet; other pre-existing findings remain. No unrelated advisor findings were changed.

## 6. Rollback safeguards

No rollback was executed. The approved migration adds only one new table, one index and one new RPC; it does not alter existing tables, policies, functions, triggers or user data.

If rollback is later required in the validation project, the reverse DDL is:

```sql
drop function if exists public.consume_push_rate_limit(text, integer, integer);
drop table if exists public.push_rate_limits;
```

This removes the new rate-limit state and its index with the table. The Supabase migration-history record is not automatically erased by this reverse DDL; any ledger reconciliation must be performed deliberately and separately. Do not run rollback against production. No rollback was necessary because verification passed.

## 7. Remaining R-018 / B2F blockers

- R46-01 RESOLVED in the isolated candidate: bounded streaming reader replaces full-body buffering; chunked/no-Content-Length cancellation test passes in run #46.
- Trusted Cloudflare client-IP header provenance at the actual Supabase Edge Function ingress remains unverified.
- Edge Function integration/deployment has not been performed; validation project currently has no Edge Functions deployed.
- Need hosted/mocked integration coverage for RPC failure, missing trusted IP, endpoint validation, heartbeat ownership, unsubscribe ownership, outbound endpoint revalidation and CORS.
- User-facing unsubscribe settings control is still missing.
- Full M5/M4 regression/build must run on the final candidate SHA.
- G-11 backup/restore, external consumer inventory, monitoring/lifecycle and real student delivery evidence remain open.
- G-13 owner O1–O7 decisions and explicit M5 acceptance remain pending.

## 8. Gate disposition

- G-09 PASS for its previously accepted validation/JWT/PostgREST/fixture-cleanup scope.
- G-10 PASS only on previously accepted exact SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` / run #65. The new migration and R-018 branch have not yet passed the full M5/M4 regression.
- G-11 PARTIAL / OPEN. The rate-limit database dependency is now applied and verified, but R-018 source rework/integration, unsubscribe UI, backup/restore, external consumers and student delivery remain unresolved.
- G-12 COMPLETE for the independent risk-review report deliverable only.
- G-13 NOT ACCEPTED; O1–O7 and explicit M5 acceptance remain pending.

**B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.**


## 10. Follow-on R-018 source correction and CI (same session)

After the database migration passed, the independent review finding R46-01 was corrected on the same isolated branch:

- Replaced full `req.arrayBuffer()` buffering with a bounded streaming reader.
- The parser retains at most 8 KiB, rejects as soon as a chunk would exceed the remaining budget, cancels the request stream and releases the reader lock.
- Added a regression test using a chunked ReadableStream with no Content-Length; it verifies HTTP 413 and that the source stream is cancelled.
- GitHub Actions run #46 (`46283687202`) completed SUCCESS on PR #13 merge commit `9e5744d90cd52989d105c8d8fef89b80c8c0fb7b`, containing test commit `247739de9fe6f05e06302922584a1763617d4397`.
- Exact log evidence: 9/9 Deno tests passed; `deno check --node-modules-dir=auto supabase/functions/push-lifeline/index.ts` passed.
- This resolves R46-01 for the tested code path. It does not establish a hosted function deployment or full M5/M4 regression.

## 11. Trusted client-IP boundary research

Reviewed Cloudflare's current HTTP header documentation and Supabase's current Edge Function logging/header references.

- Cloudflare states `CF-Connecting-IP` is sent from Cloudflare edge to the origin and reflects the client connected to Cloudflare under the documented non-Worker path: https://developers.cloudflare.com/fundamentals/reference/http-headers/
- Supabase's log-field reference confirms the API gateway captures `cf-connecting-ip` among request headers: https://supabase.com/docs/guides/observability/log-field-reference
- These documents do not by themselves explicitly guarantee that Supabase's managed ingress always strips/overwrites a caller-supplied `cf-connecting-ip` header before the hosted Edge Function receives it. Community discussion is not sufficient proof of a security boundary.
- Therefore R-018 continues to fail closed if the header is absent, and the ingress anti-spoofing guarantee remains OPEN pending official Supabase confirmation or an owner-approved disposable validation ingress probe. No Edge Function was deployed or probed in this session.

## 9. Handover / exact next actions

1. Verify the trusted-IP header guarantee for this exact Supabase function ingress; official docs reviewed do not conclusively establish caller-supplied header overwrite.
2. Add validation integration harness using the new RPC; exercise rate-limit failure and missing-IP fail-closed behaviour.
3. Add and test a user-facing unsubscribe settings control.
4. Do not deploy any Edge Function or change production without separate explicit owner approval.
5. Run full M5/M4/build regression on the exact final candidate SHA.
6. Continue G-11 backup/restore, external consumer inventory, monitoring and real delivery evidence; recover O1–O7 for G-13.

**No production project was queried or changed. No Edge Function was deployed.**
