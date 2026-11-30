# Senior Session 46 — B2F hardened validation handler preparation and deployment readiness

- Date: 2026-11-30 (Asia/Kolkata)
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/m5-b2f-acceptance-2026-11-29`
- Starting SHA: `513682d03cbcd86a3d244c7a83417dcb35a068db`
- Scope: prepare, test and deploy the approved hardened push subscription handler to validation project `pvrkpqtajiitmogvorwz` only.
- Owner approval: explicitly granted in this conversation on 2026-11-30.
- Production project `grpljrehqhauydoxvgwx` is out of scope and must remain untouched.

## Implementation

Replaced the old handler with a validation-only subscription lifeline supporting `subscribe`, `heartbeat`, and `unsubscribe`. Delivery modes `news`, `reengage`, and `test` are hard-disabled and return 503. No VAPID secrets or feed key are required for this non-delivery phase; no notification can be sent.

Controls:
- 8 KiB streaming request-body limit and JSON validation.
- POST-only method handling and strict browser origin allowlist for `https://apexiawb.pages.dev`.
- HTTPS push endpoint allowlist (FCM, Mozilla, Apple, and Windows notification hosts), rejects credentials, non-default ports, fragments and unknown hosts.
- Validates endpoint and cryptographic key shapes; caps and validates target slugs.
- Ownership proof for heartbeat/unsubscribe (endpoint plus matching p256dh/auth keys); subscribe refuses a key mismatch on an existing endpoint.
- Atomic rate limiting through the existing service-role-only `consume_push_rate_limit` RPC; 5 subscribe requests / endpoint / 60s and 30 heartbeat/unsubscribe requests / endpoint / 60s; fail closed if RPC fails.
- Does not read or trust `cf-connecting-ip`, `x-forwarded-for` or other client IP headers; bucket derives from SHA-256(mode + endpoint).
- No outbound notification HTTP requests; no send modes; no changes to database schema.

## Validation and limitations

Added Deno unit tests for allowed/blocked endpoints, URL tricks, cryptographic key validation, subscription shape and target bounds. The current execution environment does not have Deno installed, and the available Supabase connector does not provide an HTTP invoke action. Therefore these unit tests and hosted POST integration cases must not be reported as executed until run in a Deno-capable environment and through the deployed function endpoint.

Deployment is pending at this report checkpoint. Confirm the target project is the validation project and that no function with the same slug exists. Deploy only to `pvrkpqtajiitmogvorwz`, `verify_jwt=false` because browser subscription calls are public and the handler enforces its own strict method/origin/body/mode controls. Production is never targeted.

Hosted test matrix after deployment: OPTIONS from approved origin; reject unapproved Origin; reject GET; reject invalid JSON; reject body >8KiB; reject non-HTTPS/unknown-host endpoints; subscribe valid synthetic endpoint; heartbeat with correct keys; heartbeat with wrong keys returns 404; unsubscribe correct keys removes only that synthetic endpoint; rate-limit threshold and concurrency; send modes return 503; spoofed `cf-connecting-ip` does not alter rate-limit bucket; verify synthetic subscription row removed and no real pushes emitted.

## Gate status

B2F remains NOT SEALED. G-11 actual encrypted backup/isolated PostgreSQL 17 restore/rollback and G-13 authoritative O1–O7 recovery/owner decisions remain open. No changes to production, billing, cron, migration ledger, or R-018 flag.
