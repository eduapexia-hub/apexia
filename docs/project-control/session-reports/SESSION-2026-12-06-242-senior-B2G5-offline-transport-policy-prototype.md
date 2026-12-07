# Senior Session 242 — B2G-5 offline transport policy prototype

**Date:** 2026-12-06  
**Disposition:** OFFLINE POLICY PROTOTYPE COMMITTED; TEST EXECUTION NOT RUN; NO RUNTIME INTEGRATION.

## Continuity and scope
Recovered `ApexjobmasterGPT.md`, Session 241 report and the current B2G-5 architecture. B2G-4 remains owner-accepted / sealed with five qualifications. B2F G-11 remains deferred/open/not sealed. M5 is not accepted; M6 has not started. PR #15 remains draft/unmerged. B2G-0 Worker/Cron vs M5 v2/M6 scope conflict remains unresolved, and free-tier workload/account headroom remains NOT ESTABLISHED.

## Work implemented
- Added `app/jobs/_watch/transport_policy.py` with offline validation primitives:
  - strict HTTPS, exact host and source path scope;
  - rejects URL userinfo, fragments, nonstandard ports and IP-literal hosts;
  - validates each supplied redirect target and redirect count;
  - rejects empty, invalid or non-global resolved address sets (using `ipaddress`);
  - enforces response byte cap and configured MIME allowlist on already-captured bytes.
- Added `app/jobs/_tests/m5/test_transport_policy.py` adversarial fixtures and import path setup.
- Architecture review updated to describe this first offline policy layer and its strict limits.

## Exact commits
- Module: `813ee01ed98222b31a870b27fb55b39abaa74ba7`
- Initial tests: `f7000e16ad0d6f9e640b447a80ad4333da8d958d`
- Test import-path correction: `f7e222d9343ef9610deb6876ba8b4bf7547ffee6`
- Architecture update: `741b1bd646f8c88a09d52966fa7404e5e88c2053`

## Verification / limitations
- Python test execution unavailable through GitHub file-edit connector; tests are **NOT RUN**, not PASS.
- This is not an HTTP transport and does not resolve DNS, pin a validated address to the socket, inspect peer IP, enforce streamed/decompressed byte caps, TLS/proxy behavior, robots, Retry-After or global/per-host concurrency/rate budgets.
- Do not wire into reader/runtime or claim SSRF protection until an actual transport adapter enforces the contract at connection time and adversarial tests cover DNS rebinding/redirect/response behavior.
- No source network requests, production DB/schema/SQL/write, secret, Worker/Cron, deployment, GitHub Actions dispatch, paid resource or billing change occurred. No junior task or independent review.

## Next
1. Run `python -m unittest app.jobs._tests.m5.test_transport_policy -v` from repository root in a verified disposable checkout.
2. Correct any test/runtime issues; fetch-back and exact SHA review the diff.
3. Build a pure deterministic snapshot-diff engine and fixtures, preserving the rule that incomplete polls never imply deletion.
4. Keep scheduling/runtime blocked pending scope reconciliation and measured free-tier/account feasibility.
