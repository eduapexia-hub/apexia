# Apexia Jobs — Senior Session 351

**Date:** 2026-12-08  
**Task:** B2G-8.3 — static asset, generated payload and producer-chain mapping  
**Role:** Sole Senior — project controller, architect, implementer and reviewer  
**Repository:** eduapexia-hub/apexia

## 1. Scope and exact source

Continued Session 350's next action. Fetched all nine static asset candidates, search.js, life.js, life-engine.mjs, Jobs search payloads, Life catalogue and exact Jobs generator source from PR #20 source tree SHA `2c7923afc1ab38b908c281ebf262f0b459f76a73`. No code changed.

## 2. Findings

- Nine static candidates total 640,803 Git bytes; all URLs are unversioned and exact release manifest/transfer/device evidence remains absent.
- Search UI fetches `/jobs/search.json` and `/jobs/search-terms.json` on first input; both are generated payloads requiring separate identity/freshness/budget gates.
- Life Engine browser UI fetches `/jobs/life/data/catalogue.json` and imports the pure engine module. Catalogue schema `apexia.life.catalogue/1`, built_for 2026-12-06, built_at 2026-12-06T09:30:48.554Z. Build-to-rules/corpus provenance and freshness class not independently established.
- Life Engine stores candidate profile, attempts and milestones in localStorage under `apexia.life.profile.v1`. These personal/local records must never be copied into Cache Storage, cache manifest, worker snapshot or telemetry.
- Generator `app/jobs/_gen/build.mjs` blob SHA `f7640db43626c4dceeb2bd8e3501889b3d02832e` consumes committed data/relations/NUMBERS/feed inputs and generates Jobs HTML, search index/terms, CSS and build report. It reports raw/gzip build sizes, but not live HTTP transfer/device budgets. Cross-artifact deterministic release manifest/snapshot binding is not proven.

## 3. Publication and status

Published `docs/b2g/B2G-8.3_SESSION351_ASSET_AND_PRODUCER_CHAIN_MAPPING_2026-12-08.md` and this session report; updated CURRENT_STATE, SESSION_LOG and ACCEPTANCE_GATES.

**B2G-8.3 IN PROGRESS / NOT SEALED.** Nine static candidates and additional generated payloads remain NOT_ADMITTED. Personal Life Engine state is explicitly NEVER CACHE. Trust, release manifest, measured budgets, validators, staged commit/rollback/quota recovery and runtime gates remain open.

No application/worker/manifest/data/cache write/key/secret/DB/auth/production/deployment/billing change; no tests/build/Actions/browser/Android/accessibility/performance run. PR #20 OPEN/DRAFT/UNMERGED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## 4. Next

Define deterministic release-wide manifest inputs/generation identity and exact validators, then measured budgets and test/rollback plan. Keep worker network-only and all candidate resources NOT_ADMITTED until trust and runtime acceptance close.
