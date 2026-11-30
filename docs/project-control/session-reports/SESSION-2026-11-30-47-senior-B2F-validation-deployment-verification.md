# Senior Session 47 — B2F validation deployment and verification

- Date/timezone: 2026-11-30, Asia/Kolkata
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/m5-b2f-acceptance-2026-11-29`
- Starting branch SHA: `ba10f153b5644d24ba76db10c61a9cd3265c57ea`
- Deployed source SHA: `7c9356a2b7883170375dbe1ee2947d72ddda5bba`
- Current branch SHA after frontend contract adjustment: `ba10f153b5644d24ba76db10c61a9cd3265c57ea`
- PR #12 remains OPEN / DRAFT / UNMERGED.
- Owner approval: user explicitly approved preparing, testing and deploying the hardened B2F push-lifeline to validation only.
- Target: `apexia-b2f-validation`, project ref `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY, PostgreSQL 17.12.
- Production project `grpljrehqhauydoxvgwx` was not targeted or modified.

## 1. Deployment

Successfully deployed Edge Function `push-lifeline` to the validation project only:
- Function ID: `82591af3-3a6b-4ce0-a767-0e76d17c4c69`
- Version: 1
- Status: ACTIVE
- `verify_jwt=false` (intentional public browser lifecycle endpoint; handler enforces method/origin/body/mode validation).
- Bundle SHA-256: `24cbdcf0d5b505a82117cfd8953e97b4388738c0bd958280c844f6df9825ff1c`
- URL: `https://pvrkpqtajiitmogvorwz.supabase.co/functions/v1/push-lifeline`

Deployment bundling succeeded after correcting the helper module path. Supabase function listing and get-function retrieval independently confirmed ACTIVE version 1 and the expected deployed source. No pre-existing function was overwritten; validation had zero functions before deployment.

## 2. Implementation scope

The deployed source supports only `subscribe`, `heartbeat`, and `unsubscribe`. Delivery modes `news`, `reengage`, and `test` return 503. No outbound Web Push request or VAPID operation exists in this build. It does not use `APEXIA_FEED_KEY`, VAPID secrets or client-supplied IP headers.

Controls include 8 KiB bounded body parsing, POST-only handling, exact site-origin allowlist, approved HTTPS push-provider hostname validation, cryptographic key shape checks, target bounds, endpoint+key ownership proof for heartbeat/unsubscribe, endpoint-derived SHA-256 rate-limit keys using the existing `consume_push_rate_limit` RPC, fail-closed RPC behavior, and idempotent unsubscribe. The handler does not inspect `cf-connecting-ip` or `x-forwarded-for`.

Updated `components/PushSetup.tsx` on the candidate branch so heartbeat requests obtain the active browser PushSubscription and include its endpoint and public key material. This matches the hardened validation handler's proof contract. The client `PUSH_FN` constant remains the production URL; it was deliberately not redirected to validation. No app traffic was sent to the validation function and no production function was updated.

## 3. Test evidence

- Node 22.16.0 smoke-tested the helper validation logic using Node's experimental TypeScript type stripping: **16 assertions passed** covering approved endpoints, non-HTTPS and unapproved hosts, URL credentials/ports/fragments, key shape, subscription shape, target caps/format/deduplication and ownership-key comparison.
- Supabase deployment bundling succeeded; function status ACTIVE; source retrieval confirmed expected deployed entrypoint/helper.
- Post-deployment database read-only counts: `push_subscriptions=0`, `push_rate_limits=0`, `push_log=0`. No synthetic rows were inserted and no notification was sent.
- Deno's own test file was added to the repository but the Deno test runner was not available, so the Deno suite is NOT RUN.
- Hosted HTTP integration tests (OPTIONS/CORS, invalid origin, GET, malformed JSON, >8 KiB, subscribe/heartbeat/unsubscribe, concurrent rate limiting, spoofed IP header, send-mode 503) were NOT RUN because the connected Supabase tools do not provide an HTTP invocation action. The attempted generic web open cannot access the function host. Do not mark hosted tests PASS.
- Supabase unified logs show no post-deployment function request logs; the function has not yet been invoked.

## 4. Safety and remaining integration

No production project operation, migration, database write, secret change, cron change, billing action or PR merge occurred. Validation data remains at baseline (zero push rows). No real push notifications can be sent by this deployed version.

Before the client uses this contract against the hardened function in a future candidate deployment, verify that browser subscription lifecycle requests include `subscription.toJSON()`. The current branch does so for heartbeat; subscribe already sends the complete subscription. Unsubscribe UI/client call has not yet been implemented/verified.

## 5. B2F gate disposition

This deployment is a technical milestone, not a B2F seal:
- G-09 PASS for previously verified validation persistence/JWT/PostgREST/fixture-cleanup scope.
- G-10 PASS remains scoped to the exact tested implementation/test SHA `7829316...`; no claim that Session 47 itself passed the previous CI matrix.
- G-11 PARTIAL / OPEN: actual encrypted backup, isolated PostgreSQL 17 restore and rollback still NOT EXECUTED.
- G-12 complete only for the independent risk-review report deliverable.
- G-13 NOT ACCEPTED: original O1–O7 wording and owner decisions still not recovered.
- Hosted push-lifeline tests remain OPEN / NOT RUN.
- B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## 6. Next steps

1. Run the hosted POST matrix against the validation URL using a Deno-capable/HTTP-capable test route, using only synthetic endpoint strings and fake key material. Confirm no real push delivery.
2. Clean up only exact synthetic subscription and corresponding rate-limit rows if any are created; verify all three push tables return to baseline.
3. Reconcile the R-018 SQL migration source into GitHub provenance without reapplying the already-recorded migration.
4. Complete G-11 encrypted backup/isolated restore/rollback and G-13 original O1–O7 recovery.
5. Re-run applicable CI against the final implementation candidate and perform owner acceptance only after all required gates pass.

