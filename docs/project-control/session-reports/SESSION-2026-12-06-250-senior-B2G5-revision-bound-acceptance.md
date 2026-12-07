# Senior Session 250 — B2G-5 review-revision binding and exact acceptance (2026-12-06)

**Scope:** Continue Session 249's bounded review, verify concurrent review-lifecycle hardening, validate exact-candidate acceptance, and repair relay documentation gaps.

## Repository and PR verification

- Repository: `eduapexia-hub/apexia`.
- PR #15: **OPEN / DRAFT / UNMERGED**.
- Exact source/test candidate reviewed and tested: `71990f4227372f33162af0111cc81643931798d8`.
- Workflow run **47576704621** (run 93): **COMPLETED / SUCCESS**.
- Generated-output fast-forward commit after validation: `02bba010d17fa3087e9bf9f7e3925e8a67db76e1`.
- Artifact: `15956239275`, `b2g46-cross-route-integration-acceptance` (1,489,756 bytes).
- The PR head was observed at `02bba010...` after the workflow-generated output commit. This is later than the tested source candidate; do not describe generated-output commit as the exact test candidate.

## Exact acceptance evidence

The successful run executed the full B2G-4.6 acceptance workflow. The B2G-5 Python unittest step reports **75 tests / OK**. Added revision-binding coverage verifies:
- Approval events carry the approved revision hash.
- Publication events carry that same revision hash.
- Correction review/approval/publication bind to the proposed corrected revision.
- Rejected correction does not replace the currently published revision.
- A complete-empty poll is explicitly represented as an empty batch.
- Incomplete polls do not create events or batches.
- Missing-from-complete remains a candidate, never an automatic withdrawal.

Full workflow steps all completed SUCCESS: frozen snapshot verification, Jobs→Life generation, B2G-4.2–4.6 contracts, domain/accessibility regressions, vacancy/feed tests, internal-link and route/sitemap reconciliation, protected-input diff, generated-output commit/push, and evidence artifact upload.

## Independent review observations

- The exact source candidate's review lifecycle records `revision_hash` on approval, correction approval, and publication events, and enforces that publication's approval hash matches the current/or pending revision.
- The integration test asserts the exact revision binding for initial publication and correction republication.
- Existing state-machine remains explicitly in-memory/offline; this does not add reviewer authentication, durable audit/evidence storage, a public publishing API or runtime integration.
- The workflow run is a push-triggered run on the exact candidate SHA. The later generated-output commit is recorded separately.

## Remaining gates — not silently waived

- **5.1:** M5 v2 places scheduling/Worker/Cron in M6/M7 while B2G-0 proposes Tier 1 Worker/Cron. Existing reconciliation memo says owner decision remains required. General approval to continue engineering is not treated as an explicit scope hierarchy amendment.
- **5.3:** policy-only; no actual DNS resolution, peer pinning, socket/HTTP client, streaming/decompression cap or production SSRF defense. NOT PRODUCTION SAFE.
- **5.5:** in-memory batch/recovery tests pass, but fake-REST failure injection proves the existing sequential persister can leave partial Stage 1/Stage 2 rows. No whole-batch atomicity, durable empty-poll marker or DB transaction proof.
- **5.6:** offline review state machine only; no authentication, durable audit/evidence or publication integration.
- **5.7:** published quota ceilings documented in `docs/b2g/B2G-5.7_ZERO_COST_CAPACITY_AND_WORKLOAD_MATRIX_2026-12-06.md`; account usage/headroom, source workload, retry/retention and applicable shared quotas remain NOT ESTABLISHED.
- **5.8:** offline vertical slice has strengthened exact-revision review/publication assertions; broader integration and milestone closure remain open.

## Safety and non-actions

No real source network polling, DNS/socket/HTTP, Worker/Cron activation, live DB/schema/SQL/migration/write, secret access, deployment, billing, payment method, paid service, provisioning, force-push, PR merge or production change was performed. PR remains draft/unmerged. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; G6/M6 not started.

## Next senior action

Recheck live PR #15 head and current control-centre records. Independently inspect remaining transport and batch/recovery contracts against their threat model, then close only defects that can be tested offline. Resolve the 5.1 scope hierarchy and obtain actual owner-authorized account/headroom evidence for 5.7 before proposing a B2G-5 seal. Do not start G6/M6 or infer owner acceptance from technical test results.
