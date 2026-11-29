## Latest verified update — 2026-11-29 (Senior Session 52: R-018 endpoint isolation and exact-SHA regression)

- Removed the hardcoded production function URL from `app/push/client.ts`. New `app/push/endpoint.ts` requires explicit `NEXT_PUBLIC_APEXIA_ENV` + `NEXT_PUBLIC_PUSH_FUNCTION_URL` and permits only the exact matching production or validation project. Missing/malformed/cross-project configuration fails closed; push UI/helper makes no request when unresolved.
- Exact candidate SHA `5f97146164e83d65f48739f618c4305a6236cab4`: push-security run #82 PASS (14/14 Deno tests and Edge Function type-check); M5 run #89 PASS (227/227 M5, M4 30/30, M3 189/189, M2B 31/31 break-its, roles 6/6, anonymous PostgREST, 1,300-page Next build, 595-file source lock, bundle/routes/question-bank checks).
- Candidate build used validation Supabase URL and validation push endpoint. Authenticated JWT/Stage1/Stage2 job was intentionally skipped on this R-018 branch to avoid accumulating immutable fixtures; prior run #65 remains the authenticated integration evidence.
- Read-only validation recheck: 11 migrations including R-018; rate-limit table/RPC exists with RLS, service-role-only RPC EXECUTE and zero rate-limit rows; exact Stage1/Stage2 fixture counts 0/0; both immutability triggers enabled; no validation Edge Functions deployed.
- Cloudflare Pages check `141425112367` completed **SUCCESS** on exact SHA `5f97146164e83d65f48739f618c4305a6236cab4`: [commit preview](https://4678c81b.apexiawb.pages.dev) and [branch preview](https://senior-b2f-r018-hardening-20.apexiawb.pages.dev). This is preview only, not production. A separate manual browser-interaction smoke test was not completed because the preview could not be opened through the available read-only fetch.
- `R018_PUSH_ENABLED=false`; no function deployed/invoked, no database writes/migrations, no secrets changed, no PR merge, and production was not queried or modified.
- G-09 PASS for its defined validation/JWT/PostgREST/cleanup scope; G-10 PASS for exact candidate run #89 + push-security #82; G-11 PARTIAL/OPEN; G-12 complete for risk-report deliverable only; G-13 NOT ACCEPTED because authoritative O1–O7 wording/decisions are absent from accessible records.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** See [Session 52 report](session-reports/SESSION-2026-11-29-52-senior-B2F-R018-endpoint-isolation-and-CI.md).

## Latest verified update — 2026-11-29 (Senior Session 51: approved validation fixture cleanup)

- Owner explicitly approved the exact cleanup limited to validation project `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`). A guarded transaction deleted only the three approved Stage 1 fixture rows and their three matching Stage 2 rows, after checking exact pre-counts and temporarily disabling only `m5_stage1_immutable` and `m5_stage2_append_only`; both were re-enabled before completion.
- Independent post-cleanup read-only verification: matching Stage 1 rows **0**, matching Stage 2 rows **0**; both named triggers state `O` (enabled).
- Production project `grpljrehqhauydoxvgwx` was not queried or modified. No migration, function deployment/invocation, secret/config change, feature-flag enablement, PR merge or production deployment.
- The exact fixture-cleanup prerequisite is resolved; this alone does not constitute full G-09 acceptance. R-018 remains hard-off. The hardcoded production function URL in `app/push/client.ts` remains a release blocker; trusted-IP ingress proof/hostile-header validation also remains open and requires separate approval for hosted probing.
- G-11 remains PARTIAL / OPEN; G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and owner decisions. **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** See [Session 51 report](session-reports/SESSION-2026-11-29-51-senior-B2F-approved-fixture-cleanup.md).

## Latest verified update — 2026-11-29 (Senior Session 50: live branch, CI and validation recheck)

- Verified PR #13 branch HEAD `55d869e2a9186b2cd04783421c39bc5fa543d21d`, PR #13 OPEN / DRAFT / UNMERGED, stacked on PR #12; PR #12 remains OPEN / DRAFT / UNMERGED.
- Exact branch-head run #77 (`46285534736`) PASS: M5 227/227, anonymous PostgREST, candidate build, M4/M3/M2B regressions. The authenticated Stage 1/Stage 2 job is intentionally skipped on the R-018 branch to avoid creating more immutable fixtures.
- Exact branch-head push-security run #68 (`46285534751`) PASS; prior code-bearing run #67 records 13/13 Deno tests and Edge Function type-check PASS.
- Cloudflare check `141418748344` PASS on exact branch HEAD; branch preview only. No production deployment.
- Validation project `pvrkpqtajiitmogvorwz` rechecked read-only: 11 migrations including R-018 rate-limit migration; push_rate_limits table exists; no Edge Functions deployed. The three exact pending fixture hashes still match 3 Stage 1 and 3 Stage 2 rows; both immutability triggers remain enabled.
- No fixture cleanup, function deployment/invocation, database write, production query/change, PR merge or feature-flag enablement occurred. R-018 remains hard-off.
- Trusted-IP provenance remains unproven by official Supabase docs; a validation-only spoofed-header probe requires separate approval. G-11 remains PARTIAL / OPEN; G-13 NOT ACCEPTED because authoritative O1–O7 wording/decisions remain unavailable.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** See [Session 50 report](session-reports/SESSION-2026-11-29-50-senior-B2F-live-recovery-and-validation-recheck.md).

## Latest verified update — 2026-11-29 (Senior Session 49: frozen-source-safe R-018 integration and full candidate regression)

- Diagnosed the failed candidate build: `scripts/assert-preserved-lesson-source.mjs` correctly rejected R-018 modifications to frozen `components/PushSetup.tsx` and `lib/push.ts`. Did not weaken or update the 595-file source lock.
- Migrated R-018 browser code into `app/push/PushSetup.tsx`, `app/push/client.ts` and `app/push/config.ts`; restored the two protected files byte-for-byte to the parent B2F baseline. `app/layout.tsx` selects legacy push while `R018_PUSH_ENABLED=false`; the new opt-out UI on `/notifications` is hidden until the flag is deliberately enabled after validation deployment and integration.
- Current PR #13 head: `aed99ef541e6124f6757bd72138ec47f011a890c`; app source candidate commit: `37efdee2183d6b81c1791d57314b57bbb80d8953`. Latest head change after app source was workflow path-filter coverage only. PR #13 OPEN / DRAFT / UNMERGED; PR #12 remains parent OPEN / DRAFT / UNMERGED.
- Full M5/M4 candidate run #70 / `46284724965` passed on source-identical application SHA `37efdee...`: 227/227 offline M5 tests; M4/M3/M2B regression; anonymous PostgREST checks; Next.js build; frozen-source lock (595 files); R-018 count assertions; gallery gate; bundle budgets; static routes; bank integrity (31 subjects, 51,027 entries, 51,027 unique IDs, zero duplicates). Admin bundle warnings remain (about 1.86 MB), but the configured budget script passed.
- Push security run #61 / `46284876219` passed on current head `aed99ef...`: 9/9 Deno tests and Edge Function type-check. Run #71 / `46284876274` completed PASS on `aed99ef...`: M5 227/227, M4 regressions, anonymous PostgREST and full candidate build all passed. Documentation-only commits brought the branch to `f3a2f8c...`; runs #72/#73 recheck those records (in progress at this addendum). Cloudflare Pages branch preview succeeded on `aed99ef...`: https://senior-b2f-r018-hardening-20.apexiawb.pages.dev (preview only; no production deployment).
- Full validation JWT/Stage 1/Stage 2 PostgREST integration passed on run #69 / `46284410643`, but it generated three exact synthetic fixture pairs in `apexia-b2f-validation`. Read-only verification found exactly one Stage 1 and one Stage 2 row for each key; both immutability triggers are enabled. Cleanup has NOT been executed; explicit owner approval is requested for these exact keys: `72118987ac2a605e39bac7309310076c310f81db17aa0f0ab1cd34089d0c54e5`, `d264ad9b21ba91579f93b6a28ef60a5bf5d6f83eb04602a9ea15cd23f052d5e5`, `b2a09253204b93eb6de89f6cb30bbc3198dc77644e470cf8dbb2e4f5fe339816`. Resource/Auth fixture cleanup was verified by CI. No other validation DB changes in this session.
- R-018 validation rate-limit migration remains PASS only in `apexia-b2f-validation`; no Edge Function deployed or invoked. Trusted `cf-connecting-ip` ingress provenance remains OPEN.
- G-10 full M5/M4 candidate regression/build now PASS for source-identical candidate `37efdee...` / run #70. G-09 prior JWT/PostgREST behavior passed, but this rerun's Stage 1/2 fixture cleanup remains pending, so do not claim the current rerun is fully clean. G-11 PARTIAL / OPEN; G-12 complete for risk-report deliverable only; G-13 NOT ACCEPTED (O1–O7 owner decisions pending).
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** Production project `grpljrehqhauydoxvgwx` remains untouched. See [Session 49 report](session-reports/SESSION-2026-11-29-49-senior-B2F-R018-frozen-source-safe-regression.md).

## Latest verified update — 2026-11-29 (Senior Session 48: R-018 unsubscribe UI and candidate verification)

- Added a student-facing “Turn Off Phone Alerts” control to `app/notifications/page.tsx`, wired to the existing server-first `disablePushNotifications()` helper in `lib/push.ts`. The UI reports success/failure and scopes the message to the current browser/device. This is candidate code only; it must not be released until the matching Edge Function version is deployed and integration-verified.
- PR #13 head is `dbf72908ccd99499e913bcd9ef2f0018d39ab7b2`; PR #13 remains OPEN / DRAFT / UNMERGED and stacked on PR #12 at `e5214702397edeb8da295342fd034efb7231cd7d`.
- GitHub Actions run #53 / `46284190712` on the exact PR merge candidate passed: 9/9 Deno security tests and `deno check --node-modules-dir=auto supabase/functions/push-lifeline/index.ts`. The full Cloudflare Pages branch-preview build for this SHA was still IN_PROGRESS at the time of this update; it is not production.
- R-018 database migration remains applied and verified only in `apexia-b2f-validation` (migration `20261129161814`); no Edge Function was deployed or invoked. The trusted `cf-connecting-ip` anti-spoofing guarantee at Supabase hosted ingress remains unverified.
- Full M5/M4 regression on this final R-018 candidate is still not established. G-11 backup/restore, external consumer inventory, monitoring/lifecycle and real student delivery remain open. G-13 O1–O7 owner decisions and explicit M5 acceptance remain pending.
- G-09 PASS only for the defined validation/JWT/PostgREST/fixture-cleanup scope; G-10 PASS only on the earlier exact SHA `7829316...` / run #65. G-11 PARTIAL / OPEN; G-12 complete for risk-report deliverable only; G-13 NOT ACCEPTED.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** Production project `grpljrehqhauydoxvgwx` remains untouched. See [Session 48 report](session-reports/SESSION-2026-11-29-48-senior-B2F-R018-unsubscribe-ui-and-candidate-verification.md).

## Latest verified update — 2026-11-29 (Senior Session 47: R-018 validation migration applied)

- Owner explicitly approved the exact R-018 `push_rate_limits` / `consume_push_rate_limit` migration for `apexia-b2f-validation` only. Applied via Supabase migration operation to project `pvrkpqtajiitmogvorwz`; migration version `20261129161814`, name `r018_push_rate_limits_validation_20261129`; validation ledger now has 11 migrations.
- Independently verified table/RPC existence and postgres ownership, RLS enabled with zero policies, no direct anon/authenticated/service_role table privileges, RPC SECURITY DEFINER, EXECUTE denied to anon/authenticated and granted to service_role.
- Eight concurrent service_role calls against limit 3 yielded exactly 3 allowed / 5 denied. Window-reset and invalid-input rejection checks passed. Four exact synthetic bucket keys created by tests were deleted; post-cleanup count 0.
- Added matching SQL artifact `supabase/migrations/20261129161814_r018_push_rate_limits_validation.sql` to isolated R-018 branch. Applied through Supabase migration API; no local Supabase CLI workspace was available, so do not describe artifact as locally CLI-generated.
- Validation security advisor now includes the expected RLS-enabled/no-policy INFO for this deny-by-default table; existing `is_owner_admin()` authenticated SECURITY DEFINER warning remains. No unrelated advisor changes.
- No Edge Function deployed. R46-01 was resolved in the isolated source candidate: request bodies are read incrementally with an 8 KiB cap and stream cancellation; GitHub Actions run #46 passed 9/9 Deno tests and Edge Function type-check on PR #13. Trusted-IP header provenance, hosted RPC/function integration, unsubscribe UI, full M5/M4 regression, backup/restore, external consumer inventory, real student delivery and G-13 O1–O7 remain open.
- G-09 PASS for prior accepted validation/JWT/PostgREST/fixture-cleanup scope. G-10 PASS only on exact prior SHA `7829316...` / run #65. G-11 PARTIAL / OPEN; G-12 complete for risk-report deliverable only; G-13 NOT ACCEPTED.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** Production project `grpljrehqhauydoxvgwx` was not queried or modified. See [Session 47 report](session-reports/SESSION-2026-11-29-47-senior-B2F-R018-validation-migration-and-verification.md).

## Latest verified update — 2026-11-29 (Senior Session 45: B2F R-018 source hardening and gate recheck)

- Recovered the complete Version 2.0 master protocol, Session 44 and relevant earlier reports. PR #12 remains OPEN / DRAFT / UNMERGED at candidate base `e5214702397edeb8da295342fd034efb7231cd7d`.
- Prepared source-only R-018 hardening on isolated branch `senior/b2f-r018-hardening-2026-11-29`; PR #13 OPEN / DRAFT / UNMERGED, final control head `b357798ff5423ca8063b1feaa39226bb837f1366`, stacked on PR #12; Deno-tested implementation SHA `abe9966884db139464b44a6650631492380d5df8` is followed by 22 control-record-only commits. Added bounded JSON/body parsing, push-provider endpoint/key/target validation, atomic rate-limit RPC integration, ownership-bound heartbeat/unsubscribe, explicit unsubscribe helper, endpoint collision protection and canonical-origin CORS handling.
- Deno workflow on PR #13 head: 8 tests passed; Edge Function type-check passed (runs #20 and #21). Cloudflare Pages PR preview check run `141406606724` was IN_PROGRESS at Session 45 report time; it is not production.
- Validation project `pvrkpqtajiitmogvorwz`: ten migrations, PostgreSQL 17.12, two push operational tables; no `push_rate_limits` table or `consume_push_rate_limit` RPC; no deployed Edge Functions. No validation SQL writes/migrations or function deployments in this session.
- The SQL dependency is a proposal only in `B2F_R018_VALIDATION_HARDENING_PROPOSAL.md`; explicit owner approval is required before a validation-only migration. The unsubscribe helper has no user-facing settings control yet. Full M5/M4 regression has not run on the new R-018 source SHA.
- G-09 PASS for its validation/JWT/PostgREST/fixture-cleanup scope; G-10 PASS only on prior exact SHA `7829316...` / run #65; G-11 PARTIAL / OPEN; G-12 complete for risk-report deliverable only; G-13 NOT ACCEPTED pending authoritative O1–O7 and owner decisions.
- Backup/restore, external/legacy consumer inventory, end-user delivery proof and production security compatibility remain open. R-019 validation CI secret blocker is CLOSED after owner setup and run #65 authenticated integration success.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** Production untouched. See [Session 45 report](session-reports/SESSION-2026-11-29-45-senior-B2F-R018-push-hardening-and-gate-recheck.md).

## Latest verified update — 2026-11-29 (Senior Session 44: G-11 operations and continuity recheck)

- Production read-only recheck: project `grpljrehqhauydoxvgwx` ACTIVE_HEALTHY PostgreSQL 17.11; three Edge Functions ACTIVE (feed-fetcher v8, mail-lifeline v4, push-lifeline v3), all `verify_jwt=false`; five cron schedules active. Seven-day cron run history: 1,022 scheduled executions, 0 failed. Last 24h function-edge logs: 48 feed-fetcher, 49 mail-lifeline, 49 push-lifeline invocations; feed fetcher avg 16.3s/p95 ~30.0s/max 30.9s.
- Feed freshness: 24 enabled sources; all 24 checked in last 24h; none stale >48h; 82 feed items created in last 24h (1,567 published; 164 draft).
- End-user delivery NOT VERIFIED: `push_subscriptions` 0 rows; `push_log` 1,555 news rows, aggregate reported sends 0. One production profile, no opted-in email addresses; `mail_log` contains one historical test sent (2026-11-10), no student delivery evidence.
- R-018 source review: public push subscribe/heartbeat routes use service_role and have no evident body-size cap, endpoint validation/allowlist, rate limiter, or ownership-bound heartbeat; no explicit unsubscribe mode found. Push operational tables have RLS enabled/no policies but still broad anon/authenticated table grants. A shared invocation credential is embedded in cron command text; value intentionally not recorded. No production action taken.
- Fresh security advisor remains: 8 SECURITY DEFINER views, 7 SECURITY DEFINER functions callable by anon and 7 by authenticated, 2 mutable search paths, pg_net in public, leaked-password protection disabled, 20 RLS-enabled/no-policy INFO findings. Production legacy API exposure remains unremediated.
- Repository-local review: Jobs catalogue/search are static build-time from committed JSON; inspected app paths use public-schema tables, with no direct caller found for legacy Jobs views/RPC. External/legacy clients remain unenumerated.
- Backup/restore still NOT EXECUTED: no encrypted dump/off-site archive/checksum/decryption/isolated PostgreSQL 17 restore. Connected tools cannot provide trusted CLI/Docker archive workflow. No production or validation writes/deployments/secrets/cron changes.
- Session 44 report: `session-reports/SESSION-2026-11-29-44-senior-G11-operations-continuity-recheck.md`. G-11 PARTIAL / OPEN. G-09 PASS for validation scope; G-10 PASS on `7829316...`; G-12 complete for report deliverable only; G-13 NOT ACCEPTED pending O1–O7 owner decisions. **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.**

## Latest verified update — 2026-11-29 (Senior Session 43: owner-approved B2F validation fixture cleanup)

- Owner explicitly approved the exact validation-only cleanup. In Supabase validation project `pvrkpqtajiitmogvorwz`, one exact synthetic Stage 1 fixture (card SHA `88294075361165a3dc92ae1236d75d258d6cdd5417e6f9dbe9a15e5f6f9f6172`) and its one Stage 2 enrichment (`b2f-http-integration-1`) were deleted in one guarded transaction. Only `m5_stage1_immutable` and `m5_stage2_append_only` were temporarily disabled and then re-enabled.
- Independent post-transaction read-only verification: Stage 1 exact-key count 0; Stage 2 exact-key/version count 0; both specified triggers enabled. No SQL was issued to production project `grpljrehqhauydoxvgwx`; production remains untouched.
- G-09 PASS for the B2F validation/JWT/PostgREST/fixture-cleanup scope. G-10 PASS on exact implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` (run #65, all five jobs passed). G-11 PARTIAL / OPEN; G-12 complete for independent risk-review report deliverable only; G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and owner decisions.
- Session 43 report: `session-reports/SESSION-2026-11-29-43-senior-B2F-approved-fixture-cleanup.md`. Starting PR #12 branch HEAD: `bde16e54d490735d4a0cd3bfba5772a83977cd2d`; report commit: `864aabb68ea458ace7002df6b51e64f07a54e094`. PR #12 remains OPEN / DRAFT / UNMERGED; no merge or implementation changes made in this session.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** G-11 and G-13 remain hard blockers. Production untouched.

## Latest verified update — 2026-11-29 (Senior Session 42: B2F relay recovery and post-integration recheck)

- Session 42 started with PR #12 head `63aed434cb68cd6721e36ddecc432b1a86eb4738`; after the Session 42 report/control-record commits, the final verified checkpoint head was `6515998a823e54fd3f10289e77c2f78420cb7dd7`. PR #12 remained OPEN / DRAFT / UNMERGED, stacked on PR #11 branch `senior/m5-b2f-supabase-audit-2026-11-29` at `c7931fd5e334353daaa5e7bb02611507c4ad1b69`.
- Compared exact implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` to current PR head: 22 commits ahead; changes limited to project-control/session-report paths. No application, migration, integration-harness or test source changed after the tested SHA.
- GitHub Actions run #65 / `46272954725`, attempt 2: all five jobs SUCCESS. Auth-issued anon/student/owner JWT matrix, student denial, owner write, Stage1/Stage2 service-role REST write/read-back/idempotency and immutability checks passed on exact SHA `7829316...`. G-10 PASS on that SHA.
- Validation project `pvrkpqtajiitmogvorwz` is ACTIVE_HEALTHY with ten migrations. Read-only counts: resources 0; exact synthetic Stage1 card 1; exact Stage2 enrichment 1; both immutability triggers enabled. Cleanup SQL was NOT run and requires explicit owner approval.
- Fresh production security advisor still flags eight SECURITY DEFINER Jobs views, seven anon/auth callable SECURITY DEFINER functions, two mutable search_path warnings, pg_net in public, leaked-password protection disabled and 20 RLS-no-policy INFO findings. Validation advisor: 15 no-policy INFO and one authenticated `is_owner_admin()` warning. Production unchanged; no validation writes this session.
- G-09 PARTIAL / OPEN pending approved validation-only cleanup and zero-row/trigger verification; G-10 PASS on `7829316...`; G-11 PARTIAL / OPEN (backup/restore/rollback, lifecycle/monitoring, external consumers, end-user delivery and R-018 remain); G-12 complete for report artifact only; G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and owner decisions.
- Session 42 report: `session-reports/SESSION-2026-11-29-42-senior-B2F-recovery-recheck.md`. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.

## Latest verified update — 2026-11-29 (Senior Session 41: authenticated B2F integration)

- Live PR #12 at Session 41 start: candidate branch `senior/m5-b2f-acceptance-2026-11-29`, HEAD `63a867994148abd77989fe53e731a091e46121d4`; OPEN / DRAFT / UNMERGED, stacked on PR #11.
- GitHub Actions run #65, attempt 2, reran the previously skipped authenticated integration job on exact implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`. GitHub confirmed the validation-only repository secret is configured without exposing its value.
- All five workflow jobs passed: authenticated JWT/PostgREST, anonymous PostgREST, Python M5 readers, M4 regression, and candidate build.
- Authenticated HTTP evidence: anon/student see published only; owner sees published+draft; student INSERT denied and UPDATE blocked; owner INSERT/UPDATE succeeds; Stage 1/2 service-role write/read-back/idempotent retry passes; immutable Stage 1/2 UPDATE/DELETE denied.
- Post-run validation counts: resources 0; profiles 0; Stage 1 cards 1; Stage 2 enrichments 1. The single pair is the exact synthetic immutable integration fixture; resource/Auth/profile cleanup verified. Narrow validation-only trigger-toggle cleanup SQL was emitted but NOT executed pending explicit owner approval. Exact key: `88294075361165a3dc92ae1236d75d258d6cdd5417e6f9dbe9a15e5f6f9f6172`, enrichment version `b2f-http-integration-1`.
- G-09 PARTIAL / OPEN pending approved cleanup and zero-row verification; G-10 PASS on exact SHA `7829316...`; G-11 PARTIAL; G-12 complete for independent report artifact only; G-13 NOT ACCEPTED pending authoritative O1–O7 and owner decisions.
- Session 41 report: `session-reports/SESSION-2026-11-29-41-senior-B2F-authenticated-validation.md`. Production untouched. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.

## Latest verified update — 2026-11-29 (Senior Session 40: live B2F state reconciliation)

- Live PR #12 metadata confirms candidate branch `senior/m5-b2f-acceptance-2026-11-29` HEAD `401a9a8d7b4c0b0977a33acf9b0a23c94bea1cf7`; PR OPEN / DRAFT / UNMERGED, 182 commits / 42 changed files at check. It remains stacked on PR #11 and is not integrated into the canonical development branch.
- Compare `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` → `401a9a8d7b4c0b0977a33acf9b0a23c94bea1cf7`: ten commits ahead; exactly seven changed paths, all project-control/report files. No application, migration, harness or test source changed. `7829316...` remains the latest reported implementation/test SHA; `401a9a8...` is documentation-only.
- Validation project `pvrkpqtajiitmogvorwz` is ACTIVE_HEALTHY, PostgreSQL 17.12; ten migrations are recorded. Fresh read-only policy inspection confirms anon published-only, authenticated published-or-owner, and preserved authenticated owner-write policy. Fresh counts: resources 0; Stage 1 0; Stage 2 0.
- No exact-SHA CI pass for `7829316...` was established in this session. Connector workflow-run lookup returned no PR-triggered run entries for the checked SHAs; its scope is limited to PR-triggered runs, so this is not proof no push run exists. Do not claim guard tests passed.
- G-09 PARTIAL / OPEN; G-10 PASS only on previously recorded SHA `28ad177...`; G-11 PARTIAL / OPEN; G-12 complete for report artifact only; G-13 NOT ACCEPTED pending authoritative O1–O7 and owner decisions.
- Session 40 report: `session-reports/SESSION-2026-11-29-40-senior-B2F-live-state-reconciliation.md`. Production untouched. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.
## Latest verified update — 2026-11-29 (Senior Session 39: G-09/G-11/G-12/G-13 review)

- Candidate branch `senior/m5-b2f-acceptance-2026-11-29` current HEAD: `3a4a244ee46ae1e3c7db9c4af7c315620e22cc05`; latest implementation/test SHA: `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` (seven subsequent commits are documentation/control-record-only); PR #12 remains OPEN / DRAFT / UNMERGED, stacked on PR #11 (also OPEN / DRAFT / UNMERGED).
- G-09 remains PARTIAL: validation policy split and anon PostgREST checks remain verified; validation `resources`, `m5_stage1_cards`, `m5_stage2_enrichments` each contain zero rows. Auth-issued JWT and Stage1/Stage2 service-role REST integration was skipped in run #63 because protected secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` is absent.
- Hardened `scripts/b2f_postgrest_integration.py` in commit `a37ab7cc15752f2949fd88f36b197b8fa407a87d`: exact validation-project URL allowlist, no production-target fallback, verified resource/Auth/profile cleanup, and narrow owner-only SQL cleanup instructions for immutable persistence fixtures. Added seven offline target-guard tests in `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`. Current candidate CI status is not yet reported; do not claim these tests passed.
- G-11 remains PARTIAL: five production cron jobs active; feed-fetcher v8, mail-lifeline v4 and push-lifeline v3 ACTIVE; recent 24h function-edge request counts 48/49/49 and latency rechecked. Backup/restore/rollback, full lifecycle, external consumer inventory, R-018 abuse controls and end-user delivery remain open.
- G-12 COMPLETE for the independent risk-disclosure report deliverable: `docs/project-control/session-reports/SESSION-2026-11-29-39-senior-B2F-G09-G11-G12-G13-independent-review.md` records G-01–G-13, evidence, risks and deferred work. This is not M5 acceptance.
- G-13 NOT ACCEPTED: O1–O7 owner checklist/decisions remain pending; exact checklist wording was not located in accessible repository/library records.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. Production untouched.**

## Latest verified update — 2026-11-29 (Senior Session 37 authenticated integration harness ready)

- Added `scripts/b2f_postgrest_integration.py` and optional CI job for actual Auth-issued student/owner JWT checks plus Stage 1/Stage 2 service-role PostgREST write/read-back and immutability. Exact tested SHA: `28ad177ee3085c2582ff835c5f01a9e92e6dec6e`.
- GitHub Actions run #63 (`46272313786`) SUCCESS: M5 220/220; M4 feeds/vacancy 30/30; Life Engine 189/189; M2B composites 31/31; roles 6/6; anon PostgREST smoke; full static build and bundle/route checks. The integration harness compiled successfully.
- The authenticated integration step was SKIPPED because GitHub repository secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` is not configured. The workflow reports this without exposing a credential.
- One owner action: add that secret using the service-role key from `apexia-b2f-validation` only; never use production key and never paste the key into chat. After saving, tell the senior so the real JWT/REST job can run.
- No Auth users/resources/persistence rows created by run #63; production untouched.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Latest verified update — 2026-11-29 (Senior Session 37 validation advisor disposition)

- Validation security advisor: 15 INFO RLS-enabled/no-policy findings are intentional deny-by-default internal/service-only tables; one WARN remains for authenticated SECURITY DEFINER `is_owner_admin()`, the intentional owner-policy helper. No anon SECURITY DEFINER warning.
- Validation performance advisor: 24 unindexed foreign keys; 11 unused indexes; 16 multiple-permissive-policy findings. The resources overlap is expected from preserving owner FOR ALL plus authenticated public-read policy; no change made.
- These advisor findings are recorded for disposition; no validation or production schema/index/policy change was made.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Latest verified update — 2026-11-29 (Senior Session 37 production runtime log review)

- Recent 24-hour production function-edge logs: feed-fetcher v8 48/48 HTTP 200 (avg 16.2s; max 30.9s); mail-lifeline v4 49/49 HTTP 200 (avg 2.2s; max 4.1s); push-lifeline v3 49/49 HTTP 200 (avg 2.7s; max 5.6s).
- Function runtime logs for these function IDs showed only level=log events; no warning/error-level events were returned in the queried window.
- This verifies successful HTTP responses and scheduled runtime execution, not successful end-user mail/push delivery. Feed-fetcher latency is retained as a monitoring baseline.
- No production function was invoked or modified by this session; log inspection was read-only. Public push subscribe/heartbeat abuse controls remain unverified (R-018).
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Latest verified update — 2026-11-29 (Senior Session 37 production runtime inventory)

- Read-only production inspection found three ACTIVE Edge Functions: feed-fetcher v8; mail-lifeline v4; push-lifeline v3. Deployed source matches the repository byte-for-byte for all three.
- All three have `verify_jwt=false`; feed-fetcher/mail-lifeline enforce `x-apexia-key`; push-lifeline exposes public subscribe/heartbeat and protects privileged modes with the custom key.
- Five active cron schedules found: feed every 30 minutes; mail digest daily 02:30 UTC; mail instant at minutes 15/45; push news at minutes 5/35; push reengage daily 03:30 UTC.
- Production trigger catalog confirms profile role-escalation, syllabus-map touch and Jobs notice live-version triggers.
- These are catalog/source checks only; successful recent invocations and external consumers remain unverified. Public push subscribe/heartbeat abuse controls require review. No production changes.
- B2F remains NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Latest verified update — 2026-11-29 (Senior Session 37: real PostgREST published/draft proof)

- Exact candidate SHA `76269553c85809ac5b1516eb34ca711c1ff5cc45`; GitHub Actions run #62 (`46270655637`) SUCCESS, all four jobs.
- M5 Python: 220/220 (persistence 9/9); M4 feeds/vacancy 30/30; Life Engine 189/189; M2B composites 31/31; roles 6/6.
- Full static build and bundle/route checks PASS: 1,300 pages; R18 58/728; 31 subject shards; 51,027 questions; zero duplicate IDs. Admin-only chunk warnings (1,865/1,864 KB) remain non-blocking.
- Real anon PostgREST row filtering: published resource fixture visible; draft fixture hidden (HTTP 200). Anonymous SELECT on Stage 1 and Stage 2 persistence tables denied (HTTP 401 each).
- Both synthetic resource fixtures were deleted after testing; validation resources count returned to zero. No Auth users or persistence rows created.
- G-09 PARTIAL / OPEN; G-10 PASS on exact SHA; G-11 PARTIAL; G-12 NOT COMPLETE; G-13 NOT ACCEPTED.
- Repository-local consumer scan: static Jobs search uses generated JSON, no local legacy Jobs view/RPC consumer found in inspected paths; Edge Functions use server-side service_role and must retain it. External consumers remain unenumerated.
- No production modifications. Validation-only DML was limited to two synthetic resource fixtures and their cleanup; no schema/migration/auth/storage/settings changes. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.

## Latest verified update — 2026-11-29 (Senior Session 37 repository consumer inventory)

- Read-only repository inventory found the Jobs browser search uses static `/jobs/search.json` and `/jobs/search-terms.json`; no caller of `jobs.search(text)` or legacy Jobs public views was found in the inspected app paths.
- `lib/bridge.ts` and `lib/feed.ts` use public-schema tables with browser publishable key / signed-in owner session and RLS. `mail-lifeline`, `push-lifeline`, `feed-fetcher` use server-side service_role for their public operational tables; preserve these service_role paths.
- This is repository-local evidence only; external/legacy consumers remain unenumerated and block production rollout.
- Latest exact candidate implementation/test SHA: `a154d8ce5fe5ca32748c835652a88c97cc4e81b1` (GitHub Actions run #61 PASS). Subsequent PR #12 commits are project-control/reporting-only; read the live PR head for the current documentation sync SHA. No application or migration code changed after the tested SHA.
- Run #61 on exact candidate SHA passed all four CI jobs; G-10 PASS. G-09 PARTIAL, G-11 PARTIAL, G-12 NOT COMPLETE, G-13 NOT ACCEPTED.
- Production untouched. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.

## Latest verified update — 2026-11-29 (Senior Session 37 final expanded candidate verification)

- PR #12 latest branch HEAD: `28b63d6c7ef50698e163eff20f22708ecaf15454` (documentation/control-record sync only); exact candidate implementation/test SHA: `a154d8ce5fe5ca32748c835652a88c97cc4e81b1`. PR remains OPEN / DRAFT / UNMERGED.
- GitHub Actions run #61 (`46269981463`) SUCCESS, all four jobs: Python M5 **220/220**, M4 feeds/vacancy **30/30**, Life Engine **189/189**, M2B composites **31/31**, roles regression **6/6**, full `npm run build`, bundle and route integrity.
- Static build: 1,300 pages exported; assert-numbers 138 values/11 identities/six files PASS; assert-perf PASS; R18 58 typed counts/728 Jobs pages PASS; gallery and preserved-source gates PASS; 595 source files checked; 88 lesson HTML / 243 preserved artifacts verified. Bundle check passes with non-blocking owner/admin chunk warnings (1,865 KB / 1,864 KB); practice HTML 22,666 B. Route check PASS: 31 shards, 51,027 questions, zero duplicate IDs.
- Real anonymous PostgREST probes: resources GET HTTP 200; Stage 1 and Stage 2 persistence SELECT HTTP 401 each. This is real HTTP evidence, but no student/owner JWT was used and no REST write/read-back was performed.
- G-10 PASS for the B2F candidate regression/build scope on exact SHA `a154d8c`. G-09 PARTIAL / OPEN; G-11 PARTIAL; G-12 NOT COMPLETE; G-13 NOT ACCEPTED.
- No database SQL writes or migrations in Session 37; validation HTTP reads only. Production remains untouched.
- Outstanding: real student/owner JWT and persistence REST integration, production compatibility/external consumer inventory, trusted encrypted backup/restore/rollback, independent acceptance review. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.

## Latest verified update — 2026-11-29 (Senior Session 37 final candidate-head CI confirmation)

- GitHub Actions run #48 (`46268947176`) completed SUCCESS on candidate branch HEAD `e8b6cfcce3aa0907f79597f4883eaccfb32befc0`: compileall PASS; full offline M5 suite **220/220 PASS**, including 9/9 persistence adapter tests. Artifact ID `15313780241`, SHA-256 `d4ccc6d3e63deaff2afd0b5b47acc309ad0accc6cddad16ea045ddeb05da3d09`.
- Run #47 on `9b923df` also passed 220/220. The #48 run confirms the full suite on the then-current candidate HEAD after the CI/control-record updates.
- G-10 remains IN PROGRESS: relevant M4 regression/build checks and full gate reconciliation remain open. Offline M5 suite success is not complete M5 acceptance.
- PR #12 remains OPEN / DRAFT / UNMERGED. Production untouched; no Supabase SQL/DDL/DML in Session 37.
- Real Auth-issued JWT/PostgREST, REST persistence/runtime wiring, backup/restore/rollback, external consumer inventory, production compatibility and independent review remain open. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.

## Latest verified update — 2026-11-29 (Senior Session 37 follow-up: exact candidate regression)

- GitHub Actions run #47 (`46268752787`) completed SUCCESS on candidate application/test SHA `9b923df127406cd7ddc31a7ef08c36164301354a`: compileall PASS; full offline M5 suite **220/220 PASS**, including 9/9 persistence adapter tests. Raw artifact ID `15313162137`, SHA-256 `fa4333709375d134f5daf67eb653c6e7c78bde2b4008ca2b09a559e8a76b6e68`.
- The subsequent `17606f05efe4d1a447f55f2de4322dace0155a24` changes workflow path filters only; no application/test code changed after the tested SHA.
- This satisfies the exact candidate offline-suite portion of regression evidence, but not all of G-10: M4 checks/build and broader integration/operations requirements remain to be reconciled.
- PR #12 remains OPEN / DRAFT / UNMERGED. Production untouched. Validation DB unchanged in Session 37.
- Real Auth-issued JWT/PostgREST, REST persistence/runtime wiring, backup/restore/rollback, external consumer inventory, production compatibility and independent acceptance remain open. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.

## Latest verified update — 2026-11-29 (Senior Session 37: candidate CI and regression verification)

- Verified PR #12 OPEN / DRAFT / UNMERGED; candidate branch `senior/m5-b2f-acceptance-2026-11-29`. Session start HEAD `46bbaf84084e87089b1efc86a88921f2c86a82c6`.
- Added candidate branch push trigger to `.github/workflows/m5-reader-tests.yml`. GitHub Actions run #46 (`46268700643`) compiled all M5 reader/test modules and passed the full offline suite: **220 tests, 0 failures, 0 errors**, including nine persistence adapter tests. Tested SHA: `86a387a0a4159d9f78b510200e022f1da847b269`. Raw artifact SHA-256: `9aad4d7eac53e219122a5e298173d45534076cc70dac90d14c99a93787ee1b37`.
- Repaired one literal escaped newline in `supabase/migrations/README-B2F-RECOVERY.md`. Refined workflow path filters to include `supabase/migrations/**`.
- The later commits `db9bee764b55ac04a83906ac9b8cf2606b29356f` and `9b923df127406cd7ddc31a7ef08c36164301354a` are documentation/workflow-only. A successful run on the latest branch SHA has not yet been observed; do not call G-10 passed.
- No Supabase SQL, Auth, Storage, settings, production, deployment or billing changes in this session. No junior assignment.
- Real Auth-issued JWT/PostgREST, REST persistence/runtime wiring, verified backup/restore/rollback, external consumer inventory, production-specific compatibility and independent acceptance remain open.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. Production untouched.

## Latest verified update — 2026-11-29 (Senior Session 34: independent validation security-remediation review)

- GitHub PR #12 remains OPEN / DRAFT / UNMERGED; Session 34 report-creation checkpoint head was `3140e8d2e914b2a4ab59ba1a8977b3f6f8d666bc`, base `senior/m5-b2f-supabase-audit-2026-11-29@c7931fd5e334353daaa5e7bb02611507c4ad1b69`; stacked on PR #11. Canonical development branch remains `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`. No merge.
- Reviewed the five existing B2F security migrations applied to validation. Fresh validation snapshot confirms eight legacy Jobs views are security_invoker and inaccessible to anon/auth; seven curated v2 views are security_invoker and client-readable; base-table column grants exclude authority contact/notes, notice payload/signature and source watch/parser/egress/diagnostic fields.
- Validation `jobs.search(text)` is SECURITY INVOKER and remains anon/auth callable. `mail_sent_today()` and `push_sub_count()` are guarded invoker functions for authenticated owner/service_role. `is_owner_admin()` remains SECURITY DEFINER for authenticated owner policies; trigger functions have no direct client/service_role EXECUTE and remain attached.
- Validation service-only `mail_log`, `push_log`, `push_subscriptions` deny anon/auth table SELECT and retain service_role. Validation advisor now reports 15 deny-by-default no-policy INFO findings and one intentional authenticated `is_owner_admin()` warning; no SECURITY DEFINER view errors or anon SECURITY DEFINER function warnings.
- Identified an untested candidate defect: `resources_public_read` still includes `is_owner_admin()` in an anon policy even though anon EXECUTE is revoked. Validation resources table has zero rows; split into anon published-only and authenticated published-or-owner policies before production port.
- Revised `B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md`; Session 33 broad-revocation proposal is superseded by the validation migration pattern. No production or validation changes in Sessions 33–34.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. Real REST/JWT tests, resources policy correction, external consumer inventory, backup/restore, exact-SHA regression and independent review remain open.

## Latest verified update — 2026-11-29 (Senior Session 33: B2F production compatibility investigation)

- GitHub: PR #12 is OPEN / DRAFT / UNMERGED, last verified pre-archive-index-sync head `707e20525422adc0b75df7b55d0f0b462693b017`, base `senior/m5-b2f-supabase-audit-2026-11-29@c7931fd5e334353daaa5e7bb02611507c4ad1b69`; stacked on PR #11. Canonical development branch remains `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`. PR #12 is not integrated.
- Production and validation Supabase were inspected read-only. No database, ACL, RLS, Auth, extension, settings or deployment changes occurred.
- Fresh production catalog review confirms eight SECURITY DEFINER Jobs views are client-readable; three Jobs base tables (`job_notices`, `job_sources`, `jobs_live_version`) also grant anon/authenticated SELECT. The base-table grants expose additional full-row operational fields, including job-notice payload/signature/source-file metadata and source watch/parser/egress/diagnostic/provenance fields.
- `jobs.search(text)` is a client-executable SECURITY DEFINER RPC. The reviewed Jobs browser search uses generated `/jobs/search.json`, not this RPC. Static Jobs HTML/JSON and reviewed app Supabase call sites show no dependency on the legacy Jobs views/RPC; external/old client inventory remains required before rollout.
- Seven SECURITY DEFINER function advisor findings were triaged: `mail_sent_today()` is used by mail-lifeline with service_role; `apexia_current_profile_role()` is an authenticated RLS helper; `is_owner_admin()` is used by 21 policies and must not be blanket-revoked; two functions are live triggers; `push_sub_count()` has no reference in reviewed repo source.
- Three no-policy public tables (`mail_log`, `push_log`, `push_subscriptions`) grant anon/authenticated SELECT/INSERT/UPDATE despite RLS deny-by-default; Edge Functions use service_role. Revoke candidates documented.
- Two mutable search_path warnings are trigger functions. pg_net is in public with 28 dependent objects; do not move without dependency review. Auth leaked-password protection is disabled and remains a separate configuration gate.
- Added `docs/project-control/B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md` and Session 33 report. Proposed SQL is design-only, not a migration or production authorisation.
- Production and validation unchanged. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. Production backup/restore, exact-SHA regression, REST/JWT, external consumer inventory and independent review remain open.

## Latest verified update — 2026-11-29 (Senior Session 32: B2F independent persistence/runtime review)

- Recovered PR stack: PR #12 remains open/draft; the latest verified session-32 archive head before this status-record update is `3e8d1eda8df027a0cc05b547a531cd205226084c`, stacked on PR #11; canonical development branch `jobs/m5-primary-recovery` remains at `271595d05963fc1414fd3edf3afd3d057475b30e`. PR #12 is not integrated into the canonical branch.
- Validation project `pvrkpqtajiitmogvorwz` has nine migration entries including the Stage 1/Stage 2 migration; both persistence tables exist, RLS enabled, no anon/authenticated privileges, service_role SELECT/INSERT only, no UPDATE/DELETE, and both tables are empty.
- Validation advisor: 15 intentional RLS/no-policy INFO findings and one reviewed authenticated `public.is_owner_admin()` SECURITY DEFINER warning.
- Fresh production catalog check reconfirmed all eight `jobs.*_public` views grant SELECT to anon/authenticated and are not security-invoker. `authority_public` includes contact and notes columns; prior anon test exposed 268 rows with non-null values in those fields. No values retrieved in this session; production unchanged.
- Local source-reproduction run of the nine persistence unit cases: 9/9 passed. This was not a repository checkout, exact-SHA test, full M5 suite, or REST/JWT test. No workflow run was returned for the candidate.
- B8/R8 persistence advanced to IN_PROGRESS/PARTIAL following owner approval and validation implementation. G-09 is PARTIAL; G-10 remains NOT RUN ON FINAL CANDIDATE. REST integration, real owner/student JWT, backup/restore/rollback, production compatibility/remediation and independent review remain open.
- B2F remains NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. No production or validation database changes occurred in this session.

## Latest verified update — 2026-11-29 (Senior Session 31: approved M5 persistence validation)

- Owner approved Option A for dedicated M5 Stage 1 / Stage 2 persistence. Scope implemented in validation project `pvrkpqtajiitmogvorwz` only.
- Applied migration `20261129125309_m5_stage1_stage2_persistence`, matching repository file `supabase/migrations/20261129125309_m5_stage1_stage2_persistence.sql`. Creates immutable `m5_stage1_cards`, append-only versioned `m5_stage2_enrichments`, restrictive FK, checksum/JSON consistency checks, RLS and service_role SELECT/INSERT only.
- SQL acceptance checks passed: exact Stage 1 read-back, idempotent replay, two Stage 2 versions, anon/authenticated SELECT/INSERT denied, service_role read/write works, update/delete denied, invalid checksum/reference and missing FK rejected. Temporary synthetic rows cleaned; both tables empty.
- Added server-only adapter `app/jobs/_watch/persistence.py` and offline tests `app/jobs/_tests/m5/test_persistence.py`. These tests are authored but not yet executed; REST integration and runtime wiring remain open.
- No production changes, Auth users, secrets, Storage changes, deployment, scheduling, billing changes or Codespaces. Production remains separate.
- B2F remains NOT SEALED; B2G blocked. End-to-end persistence, owner/student JWT, backup/restore/rollback and independent review remain open. See Session 31 report and approved persistence proposal.

## Latest verified update — 2026-11-29 (Senior Session 30: B2F production security exposure recheck)

- Fresh production security advisor: 20 RLS-enabled/no-policy INFO findings; eight SECURITY DEFINER views flagged ERROR; two mutable search_path warnings; pg_net in public; seven anon and seven authenticated SECURITY DEFINER RPC warnings; leaked-password protection disabled.
- Catalog review confirmed all eight jobs public views are owned by postgres, grant SELECT to anon/authenticated, and are not security_invoker. The `jobs.authority_public` view includes `contact` and `notes`; a read-only transaction as role anon returned 268 rows, with non-null contact and notes on all 268. No field values were retrieved or recorded.
- All seven flagged SECURITY DEFINER functions have anon and authenticated EXECUTE. Trigger-only functions are exposed as RPC; `is_owner_admin()` must retain authenticated policy-helper access if required, but does not need anon execution. Public search needs compatibility review before ACL changes.
- Of the 20 no-policy tables, 17 had no direct anon/authenticated SELECT/INSERT; three operational public tables (`mail_log`, `push_log`, `push_subscriptions`) have direct grants but RLS has no policies, so row access defaults to deny. Review and remove unnecessary grants.
- No production or validation database changes, Auth/Storage/settings/billing changes or deployments. Backup/restore/rollback is still not verified; no production remediation applied.
- Production security remediation is HIGH PRIORITY / OPEN. B2F remains NOT SEALED; B2G remains blocked. See Session 30 report. Persistence remains blocked pending owner decision; see Session 29 proposal.

## Latest verified update — 2026-11-29 (Senior Session 29: B2F persistence design review)\n\n- Re-read the M5 Stage 1/Stage 2 contract, family reader, legacy feed-fetcher and prior B2F evidence. Confirmed the M5 reader is in-memory only; the legacy feed-fetcher writes normalized `feed_items` and does not persist Stage 1/Stage 2. Existing `notifications_posts` and `feed_items.raw` are not approved substitutes.\n- Added a design-only proposal for dedicated immutable Stage 1 and append-only versioned Stage 2 tables, service-role-only writes, checksum integrity, idempotency and validation acceptance tests. No migration or database write is authorised by the proposal.\n- No Supabase SQL/DDL/DML, Auth, Storage, settings, billing, production changes or deployment occurred. No Codespace or paid service used.\n- Persistence remains BLOCKED pending owner decision. B2F remains NOT SEALED; B2G remains blocked. See Session 29 report and `docs/m5/M5_STAGE1_STAGE2_PERSISTENCE_PROPOSAL.md`.\n\n## Latest verified update — 2026-11-29 (Senior Session 28: B2F validation authorization audit)

- Continued read-only SQL/catalog/security-advisor inspection in isolated validation project `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`). Production `grpljrehqhauydoxvgwx` was not modified.
- Confirmed `public.is_owner_admin()` is SECURITY DEFINER with fixed `search_path = public, pg_temp`, has no anon EXECUTE grant, and is referenced by owner-only RLS policies. Authenticated execution is required; helper returned false for missing JWT subject and synthetic non-existent UUID. Retain it; do not remove authenticated EXECUTE merely to silence the advisor.
- Confirmed profile role helper is SECURITY INVOKER with fixed search_path; enabled profile trigger rejects untrusted privileged role assignment/change.
- Thirteen validation RLS-without-policy INFO findings correspond to tables with no direct anon/authenticated table privileges. Public content and student-owned policies were inspected. Anon read smoke test on lessons/exams/tests returned zero rows.
- Validation has zero profiles, lessons, exams, tests, attempts, test_questions and questions. Thus real owner/student JWT, row-filter-with-real-data and persistence tests cannot yet pass; synthetic validation accounts/fixtures and actual API tests are still required.
- No validation or production DDL/DML, migrations, Auth users, fixtures, settings, billing changes or merges were made.
- Session 28 report records evidence and next actions. B2F remains NOT SEALED; B2G remains blocked.

## Latest verified update — 2026-11-29 (Senior Session 27: B2F no-cost backup and restore procedure)

- Verified Supabase organisation `apexia` is on the Free plan; production project `grpljrehqhauydoxvgwx` is ACTIVE_HEALTHY on PostgreSQL 17.11.
- Added `docs/project-control/B2F_NO_COST_BACKUP_RESTORE_RUNBOOK.md` on the B2F acceptance branch. It documents Supabase CLI role/schema/data logical export, encryption and SHA-256 integrity, off-site retention, isolated local Postgres 17 restore, verification and rollback safety.
- Official Supabase Free-plan FAQ confirms no automatic backups on Free and recommends manual CLI backups. The CLI dump excludes managed Auth/Storage schemas and extension-managed schemas; Storage object bytes, Edge Functions, keys and provider settings require separate recovery procedures.
- **No backup generated, no restore drill run, and no database/project changes made in this session.** The backup/restore gate remains OPEN / NOT VERIFIED until an authorised operator runs the procedure and records a successful isolated restore.
- B2F remains NOT SEALED; B2G remains blocked. See Session 27 report and runbook for exact scope, commands, limitations and next actions.

## Latest verified update — 2026-11-27 (Senior Session 23: formal B1 phase closeout)

- **B1 phase:** B1.1–B1.6 formally SEALED as COMPLETE WITH QUALIFICATIONS under the owner's explicit instruction in this session. This is a bounded evidence-phase closeout, not a claim that the entire R1 source universe is exhaustive.
- **B1 evidence:** 154 prior accepted observations +232 primary candidates +105 secondary IGOD observations +4 minority-share JVs =495 source observations. B1.1 source normalization, B1.2 denominator reconciliation, B1.3 candidate/IGOD review, B1.4 route verification, B1.5 first-pass crosswalk and B1.6 master ledger/gap register were independently checked.
- **Integrity fixes:** created a corrected 53-row ×18-column J-SOURCE-001 working copy while preserving the raw CSV; repaired the affected B1.1 and B1.6 row fields; corrected all 495 master-ledger source-evidence pointers to their specific batch files; fixed Old Malda/Tamralipta source URLs; added the UDMA roster-version gap; corrected the work-register B1 and PC-001 CSV row shapes.
- **Population qualifications:** UDMA's 121 municipality/NAA observations are a cross-index union (119 current English page, 120 legacy English route incl. Tamralipta, plus Old Malda on UDMA Bengali directory), not a single current denominator. P&RD exposes 20 static names while PIB/eGramSwaraj reports 23 Zila Panchayat equivalents, 345 Block Panchayat equivalents and 3,339 Gram Panchayat equivalents. Three district-level equivalents and all lower tiers remain unreconciled.
- **B1.3/B1.5 residuals:** 26 IGOD results remain unexposed in static category pages; 186 primary and 44 secondary observations remain unmatched after the first-pass crosswalk. Finance's 29 important SPUs are not an exhaustive PSU census.
- **B1.4:** 15 shared-route observations and 40 PSU/SPSE route observations remain documented. WBMSC root and stale notice PDF links were replaced with the observed login landing page and readable historical advertisement. P&RD/WBPRMS and several other host retrieval limitations remain qualified.
- **Open controls:** PC-B-001 remains OPEN for residual source coverage/identity gaps; PC-B-005 remains OPEN for central-government scope. These are not waived by B1 phase closure. G-01 remains NOT PASSED for global source-universe completeness.
- **GitHub integration:** PR #9 was merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07 (reviewed PR head 874c0e6d0d4d897c3da769c9d2e791cc2dfa858b). The merged diff contains documentation/evidence and project-control files only; no application or canonical data files were changed.
- **Next workstream:** B2 is next but remains OPEN / NOT STARTED. No B2 task or identity adjudication was started in Session 23, per owner instruction.
- **Non-changes:** no canonical authority data, application code, parser/reader, database/schema/migration, Cloudflare configuration, build or deployment changes. No application tests or production actions are claimed. M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.

## Latest verified update — 2026-11-27 (Senior Session 22: B1.3/B1.4 independent recheck)

- **B1 evidence branch:** `senior/m5-b1-source-universe` was fast-forwarded to the Session 22 evidence/control updates through the follow-up route/control corrections at `b73cab37850f35ccb92c7d14a4c330ce0e06553f`, updating PR #9. The branch remains unmerged to `jobs/m5-primary-recovery`; no production action is claimed.
- **B1.3:** independently checked the 232-row primary candidate CSV and 105-row secondary IGOD triage CSV for RFC4180 shape, stable IDs, duplicate IDs and consistent column counts. All rows have consistent widths; no duplicate row IDs were found. The 26 static IGOD index-visibility gaps and dynamic P&RD lower tiers remain explicit.
- **B1.4:** independently checked the 15-row shared recruitment-route map and 40-row PSU/SPSE route matrix. Fixed the WBMSC application route from the root URL (direct 404) to the observed Webel-hosted `/login.aspx` landing page, and replaced the dead `ApplicationDoc/02of2026.pdf` reference with the readable historical `09of2025.pdf` advertisement. Reconfirmed P&RD homepage link to WBPRMS; retained PARTIALLY_VERIFIED due limited direct portal readability and incomplete lower-tier coverage.
- **Control-record quality:** the B1 row in `WORK_REGISTER.csv` now matches the 11-column header. A pre-existing `PC-001` row still has 12 values against the 11-column header; it was left untouched as out of B1 scope.
- **Other route checks:** WBPSC notifications, WBPHIDCL recruitments, WBSIDCL recruitment, WBSEDCL careers, WBSETCL careers, Saraswaty Press appointments and the WBAIC historical recruitment PDF were readable. UDMA recruitment content is search-indexed but direct fetch is inconsistent; this is not asserted to be a dead URL. Access errors/timeouts on other hosts remain non-negative unresolved retrieval outcomes.
- **B1.1–B1.6 evidence-stage statuses remain as recorded in Session 21:** B1.3 COMPLETE WITH INDEX-VISIBILITY QUALIFICATIONS; B1.4 COMPLETE WITH ROUTE QUALIFICATIONS. B1/R1 remains PARTIAL / OPEN under PC-B-001 and PC-B-005.
- **Non-changes:** no canonical authority data, application code, parser/reader, database, schema, migration, Cloudflare configuration, build or deployment changed. No application tests or deployment are claimed. No junior involvement.
- **M5/M6:** M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.

## Latest verified update — 2026-11-27 (Senior Session 19)

- **Verified starting development HEAD:** `jobs/m5-primary-recovery@e57f0e9febc27aba69b74f7e1823795984926ec0`. This is the live branch ref read before this documentation-only continuity update.
- **PR #6:** CLOSED / MERGED at `d566cc0e131516f15b9daa64260b0355e2167b5a`; senior review and historical B0/B1/B5 evidence were integrated.
- **PR #7:** CLOSED / MERGED at `e353c70107c4ac6c09a49a9698e434b992dad515`; the exact outer handoff ZIP is preserved as Git blob `ece4e3319d260a6042824e47d23b0df22887d893`.
- **Post-merge continuity:** four later commits up to the verified starting HEAD are documentation/control updates. The complete development tree contains the 120-file recovered evidence folder (9,684,508 bytes) and the 5,585,596-byte outer ZIP; recursive tree not truncated.
- **B0 status:** HISTORICAL SOURCE-RECOVERY **COMPLETED WITH QUALIFICATIONS**. This status is confirmed by merged PR #6/#7, the senior review, current work register and D-PC-024.
- **Independent B0 verification in Session 19:** recovered JSON 214/214 unique hosts and slugs; 214/214 current `origin=corpus` row matches on host, slug, name, historical entry vs current source_url, and lifecycle status; zero mismatches over those five comparisons. All 214 parser fields populated (custom 101 / NIC 91 / S3WaaS 22). CSV has 214 data rows × 28 fields. Fourteen core extracted-file SHA-256 values independently recomputed and all matched the recovery manifest.
- **Integrity qualification:** original 443,860,271-byte source workspace ZIP is not included; its whole-archive checksum/CRC remains manifest-reported, not independently re-run. Senior did not rerun the historical generator.
- **B0 boundary:** the historical source-artifact recovery blocker is closed. CF-M5-07 remains OPEN for 13 family + 2 listing adjudications, 19 separate literal historical-parser/M5-family differences, seven public-label differences and M5-FA-023. B2 remains OPEN, B6 PARTIAL and G-02 FAIL.
- **Catalogue counts:** 268 current authority records = 214 corpus + 40 named-no-URL + 14 research-added. The separate 54-row audit is not 54 verified websites. The 25 additional B1 candidates are evidence-only; no 293 verified-website claim is supported.
- **B1:** IN_PROGRESS and senior-owned. Accepted discovery slices remain bounded; consolidate/deduplicate by evidence-backed identity and host before reporting aggregate counts. No new junior assignments or rework.
- **M5 package:** B0 COMPLETED WITH QUALIFICATIONS; B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN / gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. M5 remains NOT ACCEPTED; M6 remains CLOSED.
- **Non-changes:** no canonical data, source URLs, aliases, roles, parser/family labels, exam/syllabus content, reader/app code, database, migration, Cloudflare configuration or production data changed in Session 19. No application tests or deployment are claimed.

## Post-merge verification — 2026-11-27 (Senior Session 18)

- **Development HEAD:** `jobs/m5-primary-recovery@e353c70107c4ac6c09a49a9698e434b992dad515`.
- **PR #6:** merged into `jobs/m5-primary-recovery` at `d566cc0e131516f15b9daa64260b0355e2167b5a`; senior B0/B1/B5 reviews and control updates are now on the active development branch.
- **PR #7:** merged into `jobs/m5-primary-recovery` at `e353c70107c4ac6c09a49a9698e434b992dad515`; preserves the exact outer 5,585,596-byte upload ZIP at `docs/project-control/evidence/research-recovery-20261124.zip`, blob SHA `ece4e3319d260a6042824e47d23b0df22887d893`.
- **Recovered folder verification:** all 120 files under `docs/project-control/evidence/research-recovery-20261124/` are present in the merged development tree (9,684,508 bytes); the senior review overlay and B1/B5 evidence reports are present. Recursive tree was not truncated.
- **CI / deployment:** the merged commit has no combined status entries and zero PR-triggered workflow runs returned. No Cloudflare preview, production deployment or application test pass is claimed.
- **Milestone status:** B0 historical-source-recovery COMPLETED WITH QUALIFICATIONS; B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated; B10 NOT_STARTED; B11 DEFERRED. G-02 remains FAIL; M5 NOT ACCEPTED; M6 CLOSED.
- **Non-changes:** no canonical data, app, reader/parser, database, migration or runtime deployment modified.

## Latest verified update — 2026-11-27 (Senior Session 18)

- **Development baseline re-read before review branch creation:** `jobs/m5-primary-recovery@dc34a04ebebd4bb651974a77edcc022ad2509623`.
- **Senior review branch:** `senior/m5-b0-recovered-baseline-review`, created from that exact SHA. Session 18 updates are evidence/control documentation only; no application or canonical data changes.
- **Junior B0 recovery submission:** `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`. Complete commit tree inspected; recovered 214-row parser source, source generator/seeds, manifests, separate 54 audit, AB0/BB0 review, 25 addition CSV and 21 syllabus-source rows reviewed.
- **B0 decision:** HISTORICAL SOURCE-RECOVERY DELIVERABLE **COMPLETED WITH QUALIFICATIONS**. Recovered historical 214-row parser register exactly reconciles to all 214 current `origin=corpus` records by host, slug, name, entry/source_url and lifecycle status. Fourteen core extracted files independently matched SHA-256 in the recovery source manifest. The original 443 MB workspace archive is not in the handoff, so its whole-archive checksum/CRC remains manifest-reported, not independently rechecked.
- **B0 boundary:** this closes the missing historical source-artifact recovery task only. It does not close global G-02 or CF-M5-07. Outstanding: 13 family + 2 listing adjudications; 19 literal old-parser/M5-family label differences (separate denominator); seven historical/current public-label differences; M5-FA-023 MAKAUT/Murshidabad identity conflict; 214-host current reader-family/route mapping. No canonical parser/family/host/source_url edits were made.
- **54-row audit:** exact 54/54 slug match to current non-corpus records. It is not 54 verified sites: 31 named-no-URL rows have name evidence only and 19 development-authority rows have UDMA membership evidence only; the remaining four have individual partial evidence. Do not describe the 40 named-no-URL count as validated sites.
- **B1 additions:** 25 exact-host additions to the evidence inventory (22 district judiciary, two special courts, one WBKVIB). eCourts directory lists 25 courts including City Civil Court already in current corpus, leaving 24 new court hosts. Accepted for B1 discovery only; no canonical additions or current-vacancy claims.
- **B5 starter:** 21 public syllabus-source rows accepted as research leads only; they do not form a comprehensive syllabus corpus, and document session/version extraction is still required.
- **AB0/BB0:** retained as design/research only, not integrated or deployed. AB0 conflicts with the existing static export and B8 security/persistence boundaries; BB0 requires HTML/URL security hardening, complete integrity checks and view-consistency review before any public use.
- **CAG:** three previously referenced files remain missing; exact names were not provided. No substitutions created.
- **Current M5 package status:** B0 COMPLETED WITH QUALIFICATIONS; B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. M5 remains NOT ACCEPTED; M6 remains CLOSED.
- **Next:** continue B1 senior-only, adding the 25 judiciary/Board sites to the discovery ledger and continuing only non-duplicative official populations. B2/B6 separately adjudicate the detailed identity/family/route crosswalk. No junior tasks.

## Latest verified update — 2026-11-26 (Senior Session 17)

- **Development branch HEAD at session start:** `6ee557a563fa951298172a3382d9b7dfa025c724`, read from the live Git ref.
- **New owner-supplied recovery URL:** https://8766-ibperpyuasgd8ztf6t0g6.e2b.app/research-recovery-20261124.zip. Owner supplied expected SHA-256 `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7` and described the archive as containing the 214-row historical corpus, separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research.
- **Retrieval outcome:** shell curl failed with DNS resolution error (curl exit 6: could not resolve host); direct container download failed; direct web fetch returned cache miss; exact-host search returned no results. No archive bytes or `SENIOR_REVIEW_PROMPT.md` were received. The expected SHA-256 is **not verified**; no unzip or content review occurred.
- **B0 decision:** remains **BLOCKED — owner-reported package inaccessible / not yet reviewed**. This is an access limitation, not a negative finding about the junior's work. Do not infer the 54-row audit's validated numerator from the owner's estimate, or promote the 214 corpus, 25 additions, AB0/BB0 or syllabus material before inspection. Three previously reported missing CAG files remain unresolved unless present in the actual archive.
- **Population boundaries:** retain 268 current authority identities, 145 historical P4 hosts and 62 reconstructed P4-derived assignments as distinct. The claimed 214, 54 and 25 package populations remain unverified and distinct.
- **No canonical changes:** no authority/host/source_url/identity/family/role/alias, exam/syllabus, reader/parser, application, database, migration or deployment changes. No tests were run; no junior task/rework was issued.
- **M5 status unchanged:** B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next owner action:** attach the exact `research-recovery-20261124.zip` directly in chat (plus `SENIOR_REVIEW_PROMPT.md` only if separate). Senior will verify the provided checksum and archive integrity before reviewing contents.

## Latest verified update — 2026-11-26 (Senior Session 16)

- **Development HEAD at Session 16 start:** `ebd789039da8d156bdf23fa5004d9aef6dc35b05` on `jobs/m5-primary-recovery`.
- **Owner-reported B0 package:** `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/project-control/evidence/research-recovery-20261124.zip`; reportedly contains 214-row historical recovery, a separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research. The exact path and archive are not mounted or available through this session's conversation Files or Library. `SENIOR_REVIEW_PROMPT.md` is also unavailable.
- **Older Library package checked:** `APEXIA_M5_RECONCILIATION_PACKAGE.zip` is a distinct 40,883-byte archive containing a 37 KB five-commit `jobs/m5-readers` documentation delta bundle. Its head commit `1c7276b...` changes only three `docs/m5` documentation files; the original 214-row file and crosswalk artifacts are absent at that ref. It is not the newly reported research-recovery package and is not a B0 substitute.
- **B0 decision:** BLOCKED pending delivery and provenance review of the actual new package. This is an access limitation, not a negative finding about the junior's work. Keep 214 recovery, 54 audit, AB0/BB0, 25 additions and syllabus research as distinct populations. Three missing CAG files remain missing and must not be fabricated.
- **No B0 promotion:** no artifact was copied, merged, uploaded or accepted; no canonical authority, P4 assignment, family, source_url, alias, role, exam or syllabus record changed.
- **Other M5 state unchanged:** B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next owner action:** attach the exact `research-recovery-20261124.zip` in the chat (and `SENIOR_REVIEW_PROMPT.md` separately if it is not inside the ZIP). Senior review then begins with archive hash and full inventory before row-level adjudication.

## Latest verified update — 2026-11-26 (Senior Session 15)

- **Starting verified development HEAD:** `jobs/m5-primary-recovery` at `80f72b1696f0e15dc5be214ce3255e75bb8814e5`.
- **B1 Batch 02:** WBSCHE's six universities under departmental purview (BCKV, WBUAFS, WBNUJS, UBKV, WBUHS, Aliah) are all absent from the current 268-row authority corpus. First-party recruitment/employment routes are verified or partially verified for all six; source and domain limitations are documented in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`.
- **High-priority B2 conflict:** `M5-FA-023` maps `msduniv.ac.in` to MAKAUT, but an official Murshidabad University PDF on that domain identifies Murshidabad University. Current corpus separately has `makaut` and `murshidabad-university` rows without host/source URL, plus a MAKAUT-labelled `msduniv-ac-in` row. MAKAUT's first-party site is `makautwb.ac.in`. Conflict record: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.
- **B0 audit correction:** the 62/268 slug matches previously reported are syntactic only, not validated real-world identity; M5-FA-023 is a known mismatch. The B0 recovery audit now has an addendum.
- **No canonical changes:** no authority JSON, P4 assignment, host, family, source_url, alias or role changed. No app/reader/parser/DB/migration change.
- **M5 status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN with high-priority identity conflict; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** continue B1 source-universe discovery in further statutory/departmental populations and keep B2 conflicts in the evidence register; do not force reconciliation until B0 is resolved.

## Latest verified update — 2026-11-26 (Senior Session 14)

- **Starting verified development HEAD:** `jobs/m5-primary-recovery` at `7fdcb7c9b130ac23b3b74ed4c1308f1f9f3b9a1e`. B1 evidence/control-record commits after this SHA are documentation-only; next session must read the live ref.
- **B1 Batch 01:** WBSCHE's official directory lists 31 State Universities, matching the 31 current Apexia `state university` records. Twenty-eight have `source_url = null`; three already have source URLs. All 31 directory-linked candidates are documented in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md`.
- **Recruitment-route findings:** CBPBU and Hindi University first-party recruitment pages verified; current RRGU site has Career/employment notices; Bankura, Jadavpur and Darjeeling Hills have partial recruitment evidence. Alipurduar and DDU expose recruitment navigation but detailed routes remain unverified.
- **Source-integrity warnings:** WBSCHE's RRGU link `rrgu.org` currently serves unrelated spam-like content; do not use. The existing `ranirashmonigreenuniversity.ac.in` is the current first-party candidate. Jadavpur (`jaduniv.ac.in` vs `jadavpuruniversity.in`) and Darjeeling Hills (`dhuniv.in` vs `dhu.edu.in`) domain relationships remain unresolved. Hindi University's legacy `.org.in` site cross-links to current `.ac.in` recruitment content.
- **Population boundaries:** WBSCHE separately lists 11 private universities, one deemed university and six under departmental purview. These are not part of the 31-state-university denominator; six departmental universities are the next B1 batch.
- **No canonical edits:** no source_url, host, alias, role, family or exam-conducting field changed. Directory links are candidates/evidence, not automatic canonical updates.
- **M5 status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** B1 Batch 02 — six universities under departmental purview; reconcile against the 268-row corpus and keep this population separate from the 31 state universities. Continue senior-only; no junior tasks.

## Latest verified update — 2026-11-26 (Senior Session 13)

- **Starting verified development HEAD:** `jobs/m5-primary-recovery` at `65e85f341ff9f808dc6dc26e37f4f76798256495`. B0 recovery audit and control-record commits after that SHA are documentation/evidence-only; each new session must read the live branch ref before work.
- **B0 result:** BLOCKED. Senior scanned all 19 reachable GitHub branch trees (all untruncated); the original `data/authorities.json` (214 parser records), `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `db_watch_config`, `host_profiles`, and Git bundle/pack artifacts were not found. The reported `jobs/m5-readers` branch is absent; the M5 progress report describes its local recovery chain as unpushed.
- **Surviving populations:** current `public/data/jobs/authorities.json` has 268 records and no parser field; P4 has 145 historical hosts; `M5_FAMILY_ASSIGNMENTS.csv` has 62 P4-derived assignments, 62 unique authority slugs that match the 268 corpus, and no authority_id/corpus_id. The 62-row register is not a substitute for the 214 crosswalk.
- **B0 decision:** no replacement was created. B0 remains blocked pending original provenance or explicit owner approval for a separately labelled 214-row replacement with every conflict visible. The M5 progress report's Option B is a 62-assignment reconstruction, not replacement of the 214 source.
- **B1:** continue senior-only official-source discovery independently; J-SOURCE-003 is one accepted E051 directory slice, not source-universe closure.
- **B2:** remains OPEN; global 268/145/62 reconciliation cannot close while B0 is unresolved.
- **M5 status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Evidence:** `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`. No canonical data, family assignment, application, reader/parser, database or migration changes in this sprint.
- **Next:** begin the next B1 source-universe discovery batch using official directories and direct authority sources; keep the candidate inventory separate from canonical data.

## Latest verified update — 2026-11-26 (Senior Session 12)

- **Verified development branch / HEAD:** `jobs/m5-primary-recovery` at `56d85cd127a41dfea307d94be6c065db01cd7056`, verified after PR #5 merge and before this control-record synchronization.
- **J-SOURCE-003:** PR #5 merged at `56d85cd127a41dfea307d94be6c065db01cd7056`; accepted with qualifications for the 18 direct IGOD E051 Statutory / Autonomous Bodies entries only. Senior review: `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md`.
- **Independent checks:** exact 18-column CSV, 18 rows, 18 unique names; all nine capture SHA-256 references match; manifest denominator/outcomes reconcile; all five referenced corpus slugs exist. No canonical data changed.
- **Senior source follow-up:** separate browser/search checks recovered route evidence for Jalpaiguri, Barasat, Bidhannagar, Murshidabad, KMDA, West Bengal Police, Kolkata Police, Purba Medinipur Police, ADDA, IPGME&R, M. R. Bangur Hospital and NKDA. These are supplemental observations, not raw capture files. The original 12 tool errors remain recorded as unresolved; the unlinked Veterinary Council entry remains unlinked.
- **NKDA adjudication:** the first-party NKDA site explicitly identifies New Town Kolkata Development Authority; the existing corpus candidate is treated as the same identity for future B2 reconciliation. No canonical host or family assignment was made.
- **Owner direction:** senior-only execution for B0–B8. No further junior assignments or rework tasks are to be issued. Existing junior submissions remain historical evidence and are accepted only after senior review.
- **M5 package status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- **B0 constraint:** original 214-authority parser/family crosswalk or sanitized Git bundle remains unrecovered. No owner-approved replacement method is recorded. Keep 268 authority identities, 145 P4 hosts and 62 reconstructed assignments distinct.
- **Cloudflare:** PR bot reported a successful preview for junior head `ce08d932...`; no status checks were returned for merge SHA `56d85cd...`. Post-merge build and production deployment are not verified or claimed.
- **Next senior sprint:** independently continue B0 original-artifact recovery and reconcile the historical references; if still unavailable, retain BLOCKED and proceed with B1/safe independent work without inventing a replacement.
- **Changes this sprint:** evidence PR merge and documentation/evidence continuity updates only; no app, reader/parser, database, migration or production changes; no application test suite run.


## Latest verified update — 2026-11-26 (Senior Session 10)

- **Verified development merge checkpoint:** `jobs/m5-primary-recovery` received J-SOURCE-002 PR #4 at merge commit `ddfc33119c7bf4c5dc5d22316a4944a926067172`; PR head was `ff782d6e5697e03a50f07d6ae75e19c516b416ee`, based on `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`.
- **J-SOURCE-002:** ACCEPTED_WITH_QUALIFICATIONS for 21 direct IGOD Boards / Undertakings entries and the bounded archived WB Corporations/Boards cross-check only. The 21-row CSV and extracted JSON labels align 21/21. See `docs/project-control/evidence/J-SOURCE-002/SENIOR_REVIEW.md`. B1 remains OPEN; source-universe completeness is not established.
- **Senior identity finding:** WBIDC and WBIIDC are distinct. The archived WB directory row labelled WBIIDC but linked to `www.wbidc.com` remains conflicted. Do not merge identities or assign that link as a canonical host. The junior CSV remains an immutable submission snapshot; the senior addendum controls future reconciliation.
- **Other evidence boundaries:** WBTC portal and corporation host remain distinct pending B2; Sabooj Sathi remains a nested scheme child outside the 21 direct cards; three recruitment/notice findings are historical; 11 original destination failures are not negative findings. WBIIDC identity has separate senior browser evidence, but its recruitment role remains unreviewed.
- **Cloudflare:** PR branch preview for exact junior head `ff782d6...` reported SUCCESS at https://work-junior-m5-j-source-002.apexiawb.pages.dev. No status/workflow result was returned for merge commit `ddfc331...`; production is not verified or claimed.
- **B-package status remains:** B0 BLOCKED; B1 OPEN; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN but gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED.
- **B0 owner action:** no owner-approved replacement method is recorded. Recover the original 214-authority crosswalk/sanitized Git bundle or obtain explicit owner approval for a separately documented replacement plan. The 268, 145 and 62 populations remain distinct.
- **Legacy M5 A–P directive:** remains a carry-forward obligation; no unilateral scope reduction. M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- **No implementation or production changes:** this session integrated evidence and updated documentation only. No canonical data, parser/reader code, app code, database, migration or production deployment changed.

## Latest verified update — 2026-11-26 (Senior Session 09)

- Verified live development branch `jobs/m5-primary-recovery` at HEAD `9aadc4be55508d1cceb81b0e65bf730b6f68601d`.
- Cloudflare Pages check on this exact HEAD is COMPLETED / SUCCESS (check run `139765201979`, completed `2026-11-26T07:45:20Z`): “Deployed successfully”. Commit preview: https://6cfc81fa.apexiawb.pages.dev ; branch preview: https://jobs-m5-primary-recovery.apexiawb.pages.dev . This is preview/build evidence only; production deployment and route-level smoke tests are not established.
- PR #1 remains OPEN / UNMERGED at audit head `55924701ece555411c59841dba9770cd59bc0558`; the audit branch remains untouched.
- J-SOURCE-001 remains accepted with qualifications for its bounded 53-department register only. J-SOURCE-002 remains READY on its existing branch at exact start SHA `8943cfb4f375066f7242d681bbcf06dee228958b`.
- B0 remains BLOCKED after fresh five-tree and Library/mounted-runtime searches. The original 214-authority crosswalk and cited preserved archive/Git bundle were not available. The 62-row P4 reconstruction is not a substitute.
- B1 continues; J-SOURCE-002 is independent of B0 and can proceed within its allowlist. B2 canonical adjudication remains gated by B0/B1 evidence.
- M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED. Supabase is not needed before B8; no database access or writes occurred.

# Apexia Jobs — Current State

## Latest verified update — 2026-11-26 (Senior Session 08)

- Verified development HEAD at session start: 8943cfb4f375066f7242d681bbcf06dee228958b on jobs/m5-primary-recovery. Re-read the live branch ref after this documentation commit and before any new task.
- Cloudflare Pages latest-head check on 8943cfb4 completed successfully (“Deployed successfully”). Commit preview: https://513bfe61.apexiawb.pages.dev; branch preview: https://jobs-m5-primary-recovery.apexiawb.pages.dev. Branch preview only; production not established.
- PR #1 remains OPEN / UNMERGED at audit head 55924701ece555411c59841dba9770cd59bc0558, based on 362ca5939d7d1e3e086837abc5cf0c3972450c0c; audit branch untouched.
- J-SOURCE-001 is ACCEPTED WITH QUALIFICATIONS for its 53-department register only, not the full source universe.
- B0 is BLOCKED: original 214-authority parser/family crosswalk was not recovered from inspected repository trees or accessible Library sources; referenced old workspace archive is unavailable in this runtime.
- B1 continues in bounded directory batches; J-SOURCE-002 is READY for IGOD Boards / Undertakings (21 results surfaced; junior must reproduce live count).
- B6: newer capture commits add evidence only; no new custom reader or end-to-end publication is certified.
- M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- No M5 regression suite was run on 8943cfb4 in this session. Historical 211-test result remains tied to 5a63b1ec.
- Supabase is not needed yet; read-only deployed-schema inspection is required before B8. No database change is authorised.


**As of:** 2026-11-26  
**State:** M5 IN PROGRESS — NOT ACCEPTED  
**Control-centre bootstrap:** PR #2 MERGED; project-control centre is live on the development branch.

## Repository truth verified in this session

| Item | Verified state |
|---|---|
| Repository | `eduapexia-hub/apexia` (private) |
| Connected GitHub permission | Admin / maintain / push / pull confirmed |
| Default branch | `main` |
| Current development branch | `jobs/m5-primary-recovery` |
| Last automated M5 evidence-capture HEAD | `c9ae801533360a35e7af7c514c67ab5137b71501` |
| Last verified development HEAD before final bookkeeping sync | `557b8d70c61d059d982088e760301522544a7309` |
| Development HEAD at post-merge verification (before this documentation sync) | `a783d659443953086eeda0f5bfd82b35f5542788` |
| Development HEAD at J-SOURCE-001 review start | `ca71f78c3b49da2f2d092758afaf9aa3812ad66b` |
| PR #2 merge commit | `a783d659443953086eeda0f5bfd82b35f5542788` |
| Accepted M4 baseline / current main reference | `39f0929b5b389dfee6036e9c20e69b67d5449327` |
| Audit branch | `audit/m5-independent-dossier` |
| Audit PR | [PR #1](https://github.com/eduapexia-hub/apexia/pull/1), OPEN, UNMERGED |
| Audit PR head SHA | `55924701ece555411c59841dba9770cd59bc0558` |
| Audit PR base SHA | `362ca5939d7d1e3e086837abc5cf0c3972450c0c` |
| Audit dossier | `docs/audits/M5-independent-audit/` (17 files; documentation-only) |
| Project-control directory before bootstrap | `docs/project-control/` absent on development branch |
| Local working tree | NOT OBSERVABLE through remote GitHub inspection |

PR #1 remains OPEN and UNMERGED on `audit/m5-independent-dossier`; its historical base is `362ca5939d7d1e3e086837abc5cf0c3972450c0c`. PR #2 was merged documentation-only into the development branch. The audit branch and PR #1 were not changed or rebased. Use the actual PR #1 head SHA above when referring to the dossier.

## Current catalogue snapshot

| Dataset | Current verified shape | What it does not prove |
|---|---:|---|
| `public/data/jobs/authorities.json` | 268 authority identity rows; 268 unique slugs; 218 unique non-null hosts; 50 null hosts; 42 null `source_url` values | Exhaustive official recruitment source universe, current recruitment route or reader family |
| Historical P4 readiness | 145 host rows: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER | Current site health or full authority universe |
| `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` | 62 reconstructed P4-derived assignment rows | Authoritative crosswalk or 62 complete readers |
| `docs/f1/conducts_only.csv` / `publishes_only.csv` | 28 / 240 = 268 authority-role split | Complete exam inventory or proof that all publishes-only bodies publish recruitment notices |
| `public/data/jobs/exams.json` | 35 unique examination records; all 35 have `source_url: null` | Official exam provenance, exhaustive route list or verified syllabus |
| `docs/f1/syllabus_completeness.csv` | 35 exam rows; topics missing in the recorded corpus for 35/35; 17 PASS and 18 PARTIAL stage/subject checks | Official syllabus completeness |

Counts above were recomputed from the committed files at the verified HEAD or preserved from the audited P4 source record. Do not add unlike populations together.

## Engineering baseline

- Reader modules exist under `app/jobs/_watch/` and have deterministic offline tests under `app/jobs/_tests/m5/`.
- Four WordPress HTML profiles have evidence; three WordPress assignments remain non-reader/open dispositions.
- Five of 28 reconstructed custom assignments have source dispositions; no custom reader is verified end-to-end.
- WBCSC has a 15-item first-page parser but incomplete ASP.NET DataPager traversal; it remains PARTIAL and must not publish Stage 1 cards.
- Two NIC assignments have no demonstrated NIC-specific reader.
- Alipurduar sample count and Bankura declared-page-count evidence remain unresolved.
- The classifier is fail-safe but lacks an independently labelled representative real-notice sample and measured false-positive/false-negative performance.
- Stage 1/Stage 2 contracts are in memory. Deployed Supabase schema and migration state were not inspected. No approved M5 persistence contract is established.
- The latest recorded full offline test run is 211 tests on `5a63b1ec60efd0ba5731af57358a314fe0cf5a8`. The later development commits `362ca593...` and PR #2 merge `a783d659...` are documented as documentation-only; this does not replace the required full acceptance run on the final candidate SHA.
- Do not start M6.

## Work underway

1. Project-control centre established by merged PR #2; maintain its records and append-only archive.
2. Start independent official-source discovery and reconcile it with, not overwrite, the current 268 identity rows.
3. Recover or formally adjudicate the missing historical 214-authority parser/family crosswalk.
4. Build a separate source-linked competitive-examination inventory; preserve existing subject/stage strings as unverified research leads for the syllabus engine.
5. Continue reader-family, pagination, classifier and persistence blockers in dependency order.

## Immediate stop conditions

No canonical authority/exam data changes, public UI count changes, reader-family reassignment, DB schema changes, live writes, deployment or production merge from this bootstrap. The owner must review and merge the project-control PR for these records to become the authoritative development-branch control centre.


## Post-merge verification checkpoint — 2026-11-25

- PR #2: CLOSED / MERGED at 2026-11-25 14:06:36 UTC; merge commit `a783d659443953086eeda0f5bfd82b35f5542788`.
- The live `jobs/m5-primary-recovery` branch was independently listed at that exact SHA after merge.
- PR #2 changed 14 files (+1,028 / 0); its recorded scope is documentation-only.
- PR #1 remains OPEN / UNMERGED; its audit branch and content were not modified.
- This session's control-record synchronization is a further documentation-only commit. Always resolve the actual branch HEAD from GitHub before creating a task branch; the SHA above is the verified post-merge starting checkpoint, not a promise that later documentation commits do not exist.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.



## J-SOURCE-001 review checkpoint — 2026-11-25

- Junior PR #3: https://github.com/eduapexia-hub/apexia/pull/3 — OPEN / UNMERGED at review.
- Submitted head: `d8d81ca330b8fc705f9474f4cbaf44aaf2969b8a`; base: `jobs/m5-primary-recovery@ca71f78c3b49da2f2d092758afaf9aa3812ad66b`.
- Senior outcome: **REWORK_REQUIRED — NOT ACCEPTED**. Detailed findings are recorded in PR #3 conversation comment 7168780934. Do not merge PR #3.
- The CSV's basic structure passed independent parsing (53 data rows, 18 columns, zero exact duplicate rows and valid enumerations). Evidence and interpretation did not pass.
- Material issues: false Chief Electoral Officer NO_MATCH against the base authority corpus; recruitment-role/issuer errors; blocked/no-page cases marked as NO_EVIDENCE; Wayback replay URLs placed in the canonical URL field; inconsistent WB-index reconciliation; inconsistent blocked-site breakdown; and current-tense language for a historical 2024 archive defacement capture.
- Rework is limited to the original three task paths. No canonical data, application, database, deployment or architecture change is authorised.
- PR #3 did not change the development branch. This session's project-control review record is committed separately with expected-HEAD protection.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.



## J-SOURCE-001 corrected resubmission review — 2026-11-25

- PR #3 remains OPEN / UNMERGED; exact reviewed head `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7`; base `jobs/m5-primary-recovery@0239c14c597f840345b99c860277a2b4395ecb97`; GitHub reports mergeable and exactly 3 changed files.
- Independent structural checks: 53 CSV data rows; 18 columns in every row; zero duplicate rows. Counts independently reproduced: match EXACT 34 / ALIAS 9 / AMBIGUOUS 5 / NO_MATCH 5; role NO_EVIDENCE 26 / ROLE_UNVERIFIED 22 / PUBLISHES 3 / DIRECT 2; evidence PARTIALLY_VERIFIED 30 / BLOCKED 17 / UNVERIFIED 3 / VERIFIED 2 / CONTRADICTED 1.
- Scope and first-round corrections substantially pass. All EXACT/ALIAS slugs exist in the base 268-row corpus.
- Senior outcome: **REWORK_REQUIRED — NOT ACCEPTED**. New material defects: Food Processing Industries and Horticulture is incorrectly described as absent from the 268-row corpus (base contains `wbfpih-gov-in`); A↔B crosswalk does not enumerate all 36 exact row correspondences despite claiming row-level completeness; nine ALIAS classifications lack sufficient first-party identity evidence for several blocked, unlinked, service-portal or archive-stub cases; PR description still contains first-submission SHA/counts/claims and outdated security wording.
- Detailed review posted to PR #3 comment [#7170111227](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7170111227). Do not merge PR #3.
- Rework remains confined to the original three task paths. PR body update is a PR metadata correction, not a fourth repository file. No canonical data/app/architecture/database/deployment changes authorised.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.


## J-SOURCE-001 — accepted and merged checkpoint (2026-11-26)

- PR #3: [CLOSED / MERGED](https://github.com/eduapexia-hub/apexia/pull/3).
- Reviewed junior resubmission: `a64cb23860363abd62a551e3d98867dd57876695`; senior evidence-wording overlay: `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`.
- PR merge commit: `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`. Senior project-control synchronization was committed at `6a3ca1b589dd75eb9657d96634bc0bb390bcec1c`; a final read-back found that this first sync had used an earlier tree snapshot, so corrective commit `38a94c3c42389472e7326114a83caf5cae0df329` restored the reviewed CSV/README/JUNIOR_TASKS versions while retaining the control-centre updates. Verify the live branch HEAD before further work.
- PR #3 changed exactly three paths: the J-SOURCE-001 CSV, its evidence README and the J-SOURCE-001 task record in `JUNIOR_TASKS.md`. No application, canonical authority/exam/syllabus data, parser/reader, architecture, database, migration or deployment-configuration path changed.
- Senior decision: **J-SOURCE-001 ACCEPTED WITH QUALIFICATIONS** as a bounded 53-IGOD-department discovery register. The task's match totals are EXACT 35 / ALIAS 7 / AMBIGUOUS 7 / NO_MATCH 4; role totals are NO_EVIDENCE 30 / ROLE_UNVERIFIED 15 / PUBLISHES 5 / DIRECT 3 / CONDUCTS 0; evidence totals are PARTIALLY_VERIFIED 37 / BLOCKED 10 / UNVERIFIED 3 / VERIFIED 2 / CONTRADICTED 1. Eight recruitment routes are recorded.
- The 49-entry WB index A to 54-entry WB index B crosswalk is row-level (36 exact, 9 label variants, 3 splits, 1 label/scope difference; two B-only entries). Food Processing Industries and Horticulture is present in the 268-row corpus as `wbfpih-gov-in`, appears in both WB indexes and is absent from IGOD; it is not a corpus gap.
- Senior overlay bounds CID to the 2026-09-11 archived notice evidence (current live availability unverified) and marks the issuer/employer of the 2026 image-only S&T&BT Project Fellow PDF UNVERIFIED. The separate 2023 JRF/SRF notice is not used to attribute the 2026 PDF.
- Four NO_MATCH candidates are research findings only and are not approved for canonical additions. Two IGOD entries remain unlinked/AMBIGUOUS. Ten rows remain BLOCKED, three UNVERIFIED; Minorities Affairs' compromised 2024 archive observation remains time-bounded; Finance CDX evidence and the SUDA-linked PDF remain follow-ups. This task does not prove the full West Bengal source universe or adjudicate competitive examinations.
- The junior reports all four README validator suites passing. The senior independently fetched and parsed the CSV: 53 rows, 18 columns per row, no duplicate rows, expected partition totals reproduced, no stray whitespace, no excerpt ellipses and only absolute HTTPS route URLs. The senior inspected the crosswalk and corpus comparison. The raw 60-file capture bundle was not included in GitHub, so the senior did not independently byte-verify all 39 quotations against that local bundle.
- Owner-provided Cloudflare log for commit `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0` showed `npm run build` failed before compilation because `/opt/buildhome/repo/package.json` was absent. Git history traced this to project-control commit `7ba45ffb`, which truncated the development tree from 3,703 entries at parent `0239c14c` to 11 documentation entries and removed the whole application/build tree. Senior restored the full intact project tree and current project-control files in `858688166dc12d9c9418cc809422f5a920951f14`. Cloudflare Pages then **PASSED** on that recovery commit. Three automated M5 capture commits followed (`31b756d`, `2f77228`, `c9ae801`), adding BMC, custom-host and WordPress captures. Latest branch head `c9ae801` has a new Cloudflare Pages check IN_PROGRESS; PC-B-008 remains open only for that latest-head confirmation.
- **M5 remains IN PROGRESS — NOT ACCEPTED. M6 remains CLOSED.** J-SOURCE-001 acceptance is not milestone acceptance.

## Next project-control priorities after J-SOURCE-001

1. Continue the broader state-source universe beyond the 53 IGOD department entries: boards, commissions, corporations, societies, universities, local bodies and other statutory/public bodies must remain separate categories with explicit denominators. Keep the central-government-in-West-Bengal scope as a separate lane until the owner sets the boundary.
2. Senior-led recovery of the original 214-authority parser/family crosswalk, then reconcile that evidence against the distinct 268 authority identities, 145 historical P4 hosts and 62 reconstructed M5 assignments. No forced arithmetic or parser-family decisions from target counts.
3. Keep the official competitive-exam inventory and official syllabus extraction as separate evidence workstreams; the 53-department register does not establish either one.
4. Confirm the latest-head Cloudflare Pages check for `c9ae801533360a35e7af7c514c67ab5137b71501` completes successfully after the automated M5 capture commits. The original missing-package cause is resolved and the recovery commit passed.


## Cloudflare root-cause, recovery and post-recovery automation — 2026-11-26

- **Owner-uploaded log:** `apexiawb.3bd99592-bf61-4bb3-a0ad-c6238d867ba9.log.txt`. Cloudflare successfully cloned commit `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`, ran `npm run build` at repository root and failed with npm ENOENT for `/opt/buildhome/repo/package.json`; no Next.js compile began.
- **Root cause:** senior project-control commit `7ba45ffb681274c33c03ea5b232cf0dc980c4703`, parent `0239c14c597f840345b99c860277a2b4395ecb97`, removed the application/build tree. Parent had 3,703 entries; child had 11 entries under `docs/project-control`. This predates PR #3; PR #3 itself changed only three documentation/evidence paths. The Cloudflare root/build setting was not the root cause.
- **Recovery:** commit `858688166dc12d9c9418cc809422f5a920951f14` restored the complete 3,703-entry tree from `0239c14c` and overlaid the latest project-control/evidence files; tree had 3,708 entries, 209 app files and 40 component files. Root `package.json`, lockfile, Next config and Wrangler config were present. Comparison to `0239c14c` showed only project-control/evidence paths changed.
- **Cloudflare verification:** Cloudflare Pages check on recovery commit `858688166dc12d9c9418cc809422f5a920951f14` completed **SUCCESS** at 2026-11-25 20:05:57Z. Python-reader check and three capture checks also completed SUCCESS.
- **Automated M5 evidence commits after recovery:** `31b756d697f177649cda2f92e04b21a0a748569d` captured Bidhannagar Municipal Corporation (run 45691273613); `2f77228c4f647cf16b56bfe9b9afc61a2b02763c` captured four custom-host listing sources (run 45691273691); `c9ae801533360a35e7af7c514c67ab5137b71501` added WordPress host source captures (run 45691273663). These are evidence-capture commits, not application-code edits.
- **Current head:** `c9ae801533360a35e7af7c514c67ab5137b71501`; latest Cloudflare Pages check is IN_PROGRESS. Verify the latest head before calling PC-B-008 closed.
- **Supabase:** not needed for this Cloudflare repair. It is required before WP-M5.6 persistence, which remains blocked pending read-only deployed schema/migration inventory plus owner-approved Stage 1/Stage 2 contract. Supabase OAuth integration is available but was not connected in this session. Connect it before WP-M5.6, preferably read-only/least privilege; connection alone never authorises writes.


## Senior Session 09 verification — 2026-11-26

- Exact development HEAD: `9aadc4be55508d1cceb81b0e65bf730b6f68601d`; Cloudflare Pages check run `139765201979` SUCCESS with commit and branch preview URLs recorded above.
- B0 search results: no original crosswalk found in five recursively inspected Git trees; related in-tree materials are the 268-row current catalogue and explicitly reconstructed 62-row M5/P4 files. The referenced local workspace archive and original Git bundle were unavailable in this runtime and were not found in the connected Library search.
- Owner input needed for B0: original `data/authorities.json` / sanitised object archive, or explicit approval to prepare a replacement-crosswalk plan.
- J-SOURCE-002 remains READY; its branch is unchanged at `8943cfb4f375066f7242d681bbcf06dee228958b` and it is independent of B0. Await owner-issued junior prompt and then senior review of its submission.


## B1 / R1 — Senior Session 21 update (2026-11-27)

- B1.1–B1.6 evidence stages completed; consolidated 495 source observations (154 prior accepted, 232 new candidates, 105 secondary IGOD observations, four PEIR minority-share JVs).
- B1/R1 remains PARTIAL / OPEN. PC-B-001 remains OPEN due 26 IGOD results not individually enumerated, dynamic Panchayat Samiti/Gram Panchayat selectors, non-exhaustive PSU index and 186 primary +44 secondary unresolved identity crosswalks.
- PC-B-005 remains an owner decision: whether to include central-government employers/institutions located in or recruiting for West Bengal.
- No canonical authority JSON or application code changes. B2/CF-M5-07 remains OPEN; M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.


## Latest verified update — 2026-11-29 (Senior Session 36: approved validation resources RLS split)

- Owner explicitly approved the validation-only `public.resources` policy correction. Applied migration `20261129132705_b2f_validation_resources_public_read_role_split_20261129` to `apexia-b2f-validation` only; exact SQL is archived at `supabase/migrations/20261129132705_b2f_validation_resources_public_read_role_split_20261129.sql`.
- Replaced the mixed anon/authenticated policy with anon published-only SELECT and authenticated published-or-owner SELECT. `resources_owner_write` remains authenticated-only and unchanged.
- Synthetic SQL RLS role/JWT-claim-context tests passed: anon sees 1 published / 0 draft; authenticated student sees 1 / 0; authenticated owner sees 1 / 1. Anon EXECUTE on `is_owner_admin()` remains false. This is database-level role impersonation, not yet an actual PostgREST HTTP request with Auth-issued JWTs.
- All synthetic Auth users, profiles and resource rows were deleted; final cleanup counts were zero. Validation migration ledger now has ten entries. Security advisor remains at 15 deny-by-default INFO findings and one authenticated owner-helper WARN.
- Read-only production catalog comparison confirms its original mixed `resources_public_read` and `resources_owner_write` policies remain unchanged. No production database operation was performed.
- PR #12 remains OPEN / DRAFT / UNMERGED, stacked on PR #11. Candidate branch before this control-record update: `senior/m5-b2f-acceptance-2026-11-29@b8e07fefd46f7f6b72905f01692bd51e9c92f6ec`; canonical development branch remains `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. Real Auth-issued JWT/PostgREST tests, full persistence REST read-back/runtime proof, exact-SHA regression, production compatibility/backup/restore/rollback, and independent review remain open.


## Session 49 R-018 fail-closed unit-test addendum — 2026-11-29

- Extracted the public push rate-limit gate into `enforcePublicRateLimit()` with an injected RPC callback. Runtime behavior remains the same; the helper now has direct unit coverage for missing trusted IP (no RPC call, 503), returned/thrown RPC errors (503), denied bucket (429, stops), and shared/operation-specific caps/window.
- Current push-security runs #66/#67 (`46285352245` / `46285357421`) on `c7d2691...` passed **13/13 Deno tests** and Edge Function type-check.
- Latest full M5/M4 run #76 (`46285357428`) on `c7d2691...`: 227 M5 tests, M4 regressions and anonymous PostgREST passed; candidate build still IN_PROGRESS at this addendum. Cloudflare Pages preview on this SHA also IN_PROGRESS. Previous candidate build and preview passed on earlier source-equivalent heads; no production deployment.
- No DB changes or Edge Function deployment/invocation. Three validation Stage 1/2 fixture pairs remain pending explicit owner cleanup approval. B2F NOT SEALED; B2G BLOCKED; production untouched.


## Session 50 source-review addendum — 2026-11-29

- Additional review of `app/push/client.ts` found `PUSH_FN` hardcoded to production Supabase ref `grpljrehqhauydoxvgwx`. If R-018 is enabled in a validation preview, subscribe/heartbeat/unsubscribe would target production. Feature flag remains false; no request was sent. Before any validation integration, route the endpoint through an explicit environment-specific setting and assert preview cannot target production. No code changed.
