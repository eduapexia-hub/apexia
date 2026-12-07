# Senior Session 75 — B2G-1 Offline Validator Implementation

**Date:** 2026-12-01  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**PR:** https://github.com/eduapexia-hub/apexia/pull/15  
**Starting SHA:** `56884182fda59daa3eef1ab37826f718226ebb74` (Session 74 report commit)  
**Implementation snapshot SHA:** `e5c8520cb5279ccb2f211541e235592d40c1b86e` (validator, fixtures, runbook, proposed contract and control-record updates present)  
**PR state at final review:** OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`.

## Work performed

- Added `app/jobs/_tests/assert-b2g1-data-foundation.mjs`, a standalone Node.js read-only validator. It checks stable IDs, duplicate relation edges, endpoint integrity, exam authority references, strict populated dates, exact notice-vacancy matching, register-member relation parity, and JSON/CSV parity.
- Added synthetic regression fixtures at `app/jobs/_tests/fixtures/b2g1-data-foundation.json` for RFC-4180 quoted/multiline fields, escaped quotes, malformed quoted input, optional dates, leap dates and invalid calendar dates.
- Added `docs/b2g/B2G-1_OFFLINE_VALIDATION.md` with invocation, scope, safety boundary and interpretation rules.
- Added the design-only `docs/b2g/B2G-1_DATA_CONTRACT_V1.md` proposal covering current entity fields, CSV serialization, compatibility/versioning rules, provenance and explicit approval boundaries. Linked it from the B2G-1 acceptance plan.
- The validator deliberately treats exam CSV differences as failures; it does not repair canonical records or alter the CSV/JSON exports.
- The check is standalone and is not added to `npm run build`, GitHub Actions or any workflow.

## Execution and evidence

**NOT RUN / NOT VERIFIED in this session.** The GitHub repository connector can read and write repository files but does not provide a local Node.js execution environment. No Actions workflow or Codespace was started, in keeping with the existing zero-cost and Android-access constraints. Therefore no passing test result, exact runtime output or runtime version is claimed.

The previously recorded Session 74 audit remains the source for the expected baseline: authorities had five whitespace-only differences; exams had 41 substantive field differences (25 stages, 12 subjects, 4 posts_covered); posts had no differences. These are prior in-memory audit findings, not fresh execution output from the new validator.

## Safety

No canonical JSON/CSV row changed. No generated page/feed was written. No database, production project, validation project, secrets, Actions, billing, paid resource, deployment or merge was touched. No PR was merged. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Disposition / next work

B2G-1 remains **IN PROGRESS / NOT ACCEPTED**. First obtain a genuine local execution of the validator against this exact branch snapshot and preserve the complete output/runtime/exit code. Then execute the validator on the exact snapshot, review any implementation defects, obtain owner/consumer review of the proposed v1 contract, complete source-lineage and register/department reconciliation, and produce the reviewed rollback/implementation proposal. Do not modify canonical data to make the validator pass.
