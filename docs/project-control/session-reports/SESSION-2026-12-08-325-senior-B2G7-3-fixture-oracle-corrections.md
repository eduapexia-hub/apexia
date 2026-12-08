# Senior Session 325 — B2G-7.3 fixture and expected-oracle correction

**Date:** 2026-12-08
**Milestone:** M5 → B2 → B2G-7.3
**Repository:** `eduapexia-hub/apexia`
**Branch:** `senior/b2g73-integrated-design-2026-12-07`
**Starting checkpoint:** Session 324 reviewed HEAD `5842202d57d9000f45b38e67974b90548d4a4c69`
**Ending documentation HEAD at report preparation:** `3e83a6f65028244f2ee70228805419a46dc64570` (verify branch after report/control updates)
**Status:** CORRECTIVE FIXTURE/ORACLE DOCUMENTATION PUBLISHED; STRUCTURAL QA PASS; SEMANTIC EXECUTION NOT RUN; B2G-7.3 NOT SEALED

## 1. Governing instructions and recovered continuity

Read Library `ApexjobmasterGPT.md` v2.0, including senior bootstrap, evidence-first, permanent GitHub control centre, per-session archive, owner approval and end-of-session requirements. Recovered current `CURRENT_STATE.md` and full Session 324 report from live GitHub branch.

Session 324 verdict remains CONDITIONAL. It was a separately conducted GPT-6 adversarial review, not a human independent-person sign-off. Formal human review and separate owner implementation decision remain gates. B2G-7.1 and 7.2 remain closed as owner-qualified; B2-F G-11 remains DEFERRED; B2G-8 gated; M5 NOT ACCEPTED.

## 2. Corrective work completed

Updated the existing structured synthetic fixture draft (preserving original A01–A30 source fixture reference and SHA):
- **A18:** two independent retained source versions now carry equal synthetic SHA-256 values; two distinct locator observations point to their respective versions. A separate NOT_PROVEN negative pair remains. Expected disposition explicitly requires artifact-identity reconciliation only, preserving both source versions and locators.
- **A27:** custody-only retained version A is explicitly unlocated and has no EvidenceSpan. Separate non-retained version B retains its own locator/span. Description and disposition prohibit cross-version locator/evidence transfer.
- **A29:** removed parallel duplicate SourceVersion records. Three unique intended versions remain; lineage, locator and EvidenceSpan references now use the same IDs.

Fixture file:
`docs/b2g/B2G-7.3_STRUCTURED_SYNTHETIC_FIXTURES_DRAFT_SESSION319_2026-12-07.json`
Blob SHA: `d5afecb383b074b66f786a30dc05a1618e3f7a28`
Schema version updated to 2; status remains draft/not executed.

Added machine-readable expected-output oracle:
`docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json`
Blob SHA: `658dd418d389bb756880798c5347b2c790382b7a`
Contains one expected disposition and invariant-ID set for every A01–A30, global synthetic/fail-closed requirements, and explicit A18/A27/A29 structural assertion IDs. It is a specification oracle—not a semantic evaluator, adapter, production schema or test result.

## 3. Structural QA — exact results

Read both committed files back from GitHub and parsed JSON. All 10 checks PASS:
1. Exactly 30 unique sequential fixture IDs A01–A30.
2. Oracle contains 30 matching cases in fixture order.
3. A18 has two retained versions with equal synthetic hashes.
4. A18 positive locators are distinct and point to the two separate versions.
5. A27 retained custody version has no locator or span.
6. A29 has one SourceVersion per intended artifact (3 total).
7. Every A29 locator reference resolves to a SourceVersion.
8. Every A29 EvidenceSpan reference resolves to a SourceVersion.
9. Oracle has explicit special assertions for A18, A27 and A29.
10. Oracle preserves the original source fixture blob SHA.

**Result: 10/10 structural checks PASS.** This does not establish adapter semantics, completeness of expected object/count/relationship assertions, or implementation behavior. No semantic fixture execution occurred.

## 4. Not performed / constraints preserved

No adapter, harness, H0–H6 execution, generator, build, browser test, legacy parity, failure injection, rollback, Phase 1.5 validator, canonical data/schema, SQL, Supabase, DB, production runtime, generated output, Actions, secret, deployment, billing, paid service, merge, PR lifecycle or human-review action. No network-isolation claim is made. No independent human reviewer was engaged.

## 5. Remaining gates and next action

1. Expand oracle assertions as needed to encode the complete reviewed A01–A30 object/count/relationship/diagnostic/prohibited-inference/legacy-projection expectations; this first oracle maps dispositions and invariants plus targeted corrective assertions.
2. Finish CA-05 pinned compatibility baseline (paths/blob hashes/counts and search exclusions) and CA-06 exact network isolation qualification/design. Do not run production generators.
3. Obtain human independent-person review of corrected exact HEAD, including recheck of CA-01–CA-06.
4. Only after that review, obtain separate explicit owner implementation decision naming adapter/harness scope, isolated output boundary, tests, rollback, cost and prohibited actions.
5. Keep B2G-7.3 IN PROGRESS / NOT SEALED; B2G-8 gated; B2-F G-11 DEFERRED; M5 NOT ACCEPTED.

## 6. Next-session handover

Start by verifying branch/HEAD and PR #18 live status; fetch back this report, fixture and oracle; rerun the same structural checks or add a reproducible validator; continue oracle completion and pinned compatibility baseline. Do not start adapter or semantic execution until human review and separate owner implementation approval are recorded.
