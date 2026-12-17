# Senior Session546 — WP-M5.7 P4-to-catalogue metadata crosswalk

**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-WP-M5-7-CATALOGUE-CROSSWALK-546`  
**PR:** #35 — `senior/m5-r10-current-head-reconciliation-2026-12-15`  
**Starting HEAD:** `4033468450d023772fba00e5cbba3cbbe2c25b87`  
**Scope:** offline exact-host join between the 16 P4 NEEDS-BROWSER rows and the current 268-authority catalogue. No network request, source capture, code/test/fixture/workflow, canonical change or production action.

## Evidence sources

- P4 readiness source `docs/m5/evidence/register_source/P4_PARSE_READINESS.md`, blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`.
- Current catalogue `public/data/jobs/authorities.json`, blob `49b08381ec2af26409c3714860d9a094c4295b2d`.
- Session545 proposal: `docs/m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md`.

## Result

All 16/16 P4 NEEDS-BROWSER hosts join to current authority catalogue rows by exact host string. Every row has P4 sample_items = 0. The addendum `docs/m5/WP_M5_7_SCOPE_CATALOGUE_CROSSWALK_SESSION546.md` records the 16 current slugs, names, roles, lifecycle statuses, P4 family labels and exact P4 listing URLs.

This is a structural host-key join only. It does not prove a legal identity relationship, active recruitment feed, route availability, browser-only condition, archive-reader suitability or operational reader family. Catalogue source_url and P4 listing_url remain distinct.

Important review flags: IGOD is role=master; WBBME is conducts with an examination-results P4 path; WBBPE online is apply-only; WBMSC.com is merger-pending; WBBE Primary is legacy; and North 24 Parganas Health / WBBPE online are declared. These are review hints, not adjudications.

## Acceptance truth

O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED. The 16 hosts remain review candidates only. The other 67 P4 non-parseable hosts remain separate; 62 LIST-PARSEABLE hosts remain in the server-side reader stream. No external capture or implementation is authorised by this session.

CF-M5-07 G0 remains OPEN, with no inferred 13+2 IDs. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Non-actions

No network/source acquisition, browser automation, application code, test, fixture, workflow, family assignment, canonical data, DB/schema/migration/production change, secret, deployment, billing or PR lifecycle change. No CI dispatched.
