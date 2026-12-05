# Senior Session 251 — multiply encoded path traversal hardening (2026-12-06)

**Scope:** Independent review of the offline transport policy found a multi-decoding path traversal gap. Implemented a bounded defensive correction and adversarial regression coverage; ran exact-SHA acceptance.

## Verified repository state

- PR #15: **OPEN / DRAFT / UNMERGED**.
- Source implementation commit: `03f4a0219029385f1e115c749cca2d913b107889`.
- Test commit / exact tested candidate: `f585de57d72af9937770db1b1d6f71b1685db77c`.
- Actions run **47577027460** / run 95: **COMPLETED / SUCCESS** on exact candidate `f585de57...`.
- Python offline suite: **75/75 PASS** (existing test count retained; new adversarial cases are subtests).
- Full B2G-4.6 acceptance workflow: all steps **SUCCESS**.
- Generated-output fast-forward commit: `582e1981b127cf71e030394914a12ae8e0c25366`.
- Artifact: `b2g46-cross-route-integration-acceptance`, ID `15956651171` (1,489,756 bytes).
- An intermediate workflow run **47577015414** on implementation-only commit `03f4a021...` was cancelled after the test commit arrived. Do not count it as a failure or acceptance.

## Defect and correction

The offline `transport_policy.py` previously decoded URL paths only once. A path such as `/career/%252e%252e/admin` becomes `/career/%2e%2e/admin` after one decode and can become a dot-segment after a second decode by a downstream proxy/framework. The old validator therefore did not reject all multiply encoded traversal/separator forms.

The correction:
- Decodes source path prefixes and requested paths repeatedly (bounded to five rounds).
- Rejects decoded backslashes and dot segments.
- Rejects residual encoded slash/backslash markers after decoding.
- Adds adversarial tests for double-encoded dot segments, separators and backslashes in requested URLs and configured path prefixes.

This is a policy-helper hardening only. It does **not** prove production security: no actual DNS resolution, socket, peer pinning, redirect-following client, streaming/decompression limit or live source request was introduced.

## Acceptance workflow details

Run 47577027460 confirms:
- B2G-5 transport/snapshot-diff Python test step **SUCCESS**.
- Python suite log: **Ran 75 tests — OK**.
- Existing B2G-4.2–4.6 regression contracts all PASS.
- Jobs→Life generation, domain/accessibility, vacancy/feed, internal links, route/sitemap reconciliation and frozen canonical input checks PASS.
- Generated Jobs/Life output commit/push PASS.
- Acceptance artifact upload PASS.

## B2G-5 disposition

- 5.3 remains **OFFLINE POLICY HARDENED / NOT PRODUCTION SAFE**.
- 5.1 scope decision remains open (B2G-0 Worker/Cron proposal vs M5 v2 M6/M7 scheduling boundary).
- 5.5 remains offline model/test pass; existing M5 persister partial-write behavior means live whole-batch atomicity is unproven.
- 5.6 remains offline/in-memory only, with exact revision-bound audit assertions; no auth/durable evidence/publishing API.
- 5.7 published quota matrix exists; owner account/workload headroom remains not established.
- 5.8 remains offline vertical slice; broader integration and owner seal remain open.

No live network, DNS/socket/HTTP, Worker/Cron, DB/schema/SQL/migration/write, secrets, deployment, billing, paid service, provisioning, force-push, PR merge or production change. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 not accepted; G6/M6 not started.

## Next action

Continue exact-source review for transport edge cases, batch-manifest invariants and vertical-slice integration; add only offline tests. Reconcile the B2G-5 plan/control-centre handover. Do not infer a 5.1 scope amendment or 5.7 account headroom from general engineering approval; obtain the required owner decision/evidence before a B2G-5 seal proposal.


## Follow-up — deeper nested encoding boundary

The five-round decoder was further hardened to reject **any residual percent-encoded octet** after the bounded decode loop, closing a deeper nested encoding case beyond the original double-encoded examples. Added a six-layer nested dot-segment regression for both destination URLs and configured path prefixes.

- Follow-up implementation commit: `5d96454b06c3842412fb3fbcbd7510efe1fb7c49`.
- Follow-up test candidate: `4461fa0609b91992b60b987a867d46db3a01f851`.
- Actions run `47577387231` / run 97: **75/75 Python tests PASS**; every validation step passed, including route/sitemap and frozen-input checks. Overall workflow **FAILED only at the generated-output push** because the PR branch advanced concurrently during the run. Artifact `15957475265`. No force-push.
- Therefore run 97 is **not** a full workflow acceptance. Run 95 on `f585de5...` remains the latest complete workflow SUCCESS and generated-output commit `582e198...` remains the latest successful output publication.

The repository/control-centre records now preserve this distinction. A later exact-head acceptance rerun is required after the branch stabilizes; do not claim the failed push was successful.


## Final stabilized exact-head acceptance — run 98

After the control-record updates stopped racing with generated-output publication, the same code/test state was validated on the latest source/test commit `92b051bbbcbf2899dad7fd1a9c46be78b06568a5` (a test-comment clarification on the six-layer regression).

- Actions run **47577660903** / run 98: **COMPLETED / SUCCESS**.
- Python offline suite: **75/75 PASS**.
- Full B2G-4.6 acceptance workflow: all steps **SUCCESS**, including route/sitemap, frozen inputs, Jobs→Life generation and generated-output push.
- Generated-output commit: `dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f`.
- Artifact: `15956966989` (1,489,753 bytes).
- PR #15 rechecked: **OPEN / DRAFT / UNMERGED**; live head after generated-output push: `dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f`.

Run 97 remains accurately recorded as Python 75/75 plus all validation steps passing but its generated-output push failing non-fast-forward. Run 98 supersedes that operational result with a complete successful run; no force-push was used. B2G-5 is still not sealed and no runtime/DB/transport/owner-scope/account-headroom blockers are waived.
