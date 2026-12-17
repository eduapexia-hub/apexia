# Senior Session532 — O2 source URL and verbatim-field assertions

**Date:** 17 December 2026  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35  
**Starting HEAD:** `d660b9058f1ee8aeac7028a167eabeeda2e422de`  
**PR state at start:** OPEN / DRAFT / UNMERGED  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Work ID:** `M5-R7-O2-CUSTOM-READER-SOURCE-URL-ASSERTIONS-532`  
**Disposition:** TARGETED SOURCE-BOUND TEST ASSERTIONS ADDED; O2 REMAINS PARTIAL / OPEN.

## 1. Scope and baseline

Session502's O2 criterion is: every notice retains title, description and dates verbatim, and no item lacks a source URL. The Session487 evidence map recommends extending source-bound assertions only where a real in-scope capture already exists. Session531's fixture-family inventory and the existing pinned WBCSC/WBMSC captures were reused; no new source or host was acquired and no broad O2 denominator audit was repeated.

This session modifies only two existing source-bound test files. Reader implementation, captures, expected-value fixture, canonical family/host data, workflows and production resources are unchanged.

## 2. Test changes

### WBCSC source capture (M5-FA-038)

File: `app/jobs/_tests/m5/test_custom_wbcsc_reader.py`.

The existing 15-item saved ListView-capture test now checks each emitted partial-result item for a nonempty `source_url` equal to the exact `LISTING_URL`, an exact `listing_url`, explicit null description/start/end raw and parsed fields (the source exposes no description or application-window dates), and preservation of a nonempty raw displayed-date field. Existing first/last title/date assertions remain.

The source reader remains unchanged. Its capture still exposes active ASP.NET Next/Last form-postback controls; state remains PARTIAL and Stage 1 cards remain zero.

### WBMSC source capture (M5-FA-051)

File: `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`.

The existing loop over all 68 captured rows already compares each title, serial, recruitment number, displayed date and raw attachment href with the pinned 68-row source fixture. It now additionally asserts that every result has the exact listing/source URL and that description, start/end raw values and parsed dates remain null because those separate fields are not exposed by the captured table.

The source reader remains unchanged. Pagination remains unproven, state remains PARTIAL and Stage 1 cards remain zero. PDF links remain metadata only.

## 3. Acceptance effect

These new assertions strengthen O2 source URL/null-field evidence for the two specific captured custom ASP/JSP candidates. They do not establish that the source population is complete or that all in-scope hosts/readers satisfy O2. WBCSC's full title/value coverage remains limited to the explicitly pinned first/last assertions; WBMSC's 68 title and source-column values are compared with its pre-existing captured-title fixture. Neither test establishes a representative host denominator.

**O2 remains PARTIAL / OPEN.** The unresolved 62-row reconstructed assignment population, the remaining NOT_ASSESSED hosts, unverified family identities, the broader description/date cases and other source-backed reader families remain outside this targeted assertion set. O1/CF-M5-11 remains PARTIAL / OPEN after Session531.

## 4. Validation

The PR-triggered integrated workflow is expected to execute the M5 Python compile and offline test job because the changed paths are under `app/jobs/_tests/**`. No test pass is claimed in this report before the exact candidate run is verified. No manual, browser, device, deployed or production validation occurred.

## 5. Non-actions and continuing gates

No reader/application source, source fixture, capture manifest, workflow, dependency, canonical assignment, authority/family mapping, database/schema/migration/ACL/RLS/Auth, secret, deployment, paid resource, external source or PR lifecycle action changed. No production writes or source acquisition occurred.

- CF-M5-07 / G0 OPEN; formal 13+2 dispute identities remain missing.
- CF-M5-11 / O1 PARTIAL / OPEN.
- CF-M5-12 / O3 PARTIAL / OPEN; the 139-row fixed classifier set is not an independent accuracy holdout.
- CF-M5-15 / O5 PARTIAL / blocked on authoritative read-only production schema/migration provenance and approved Stage 1/2 contract; F9.3-010 remains a production DDL/ACL/RPC/migration HARD BLOCKER.
- O6 / WP-M5.7 OPEN / NOT IMPLEMENTED.
- B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; F9.3-007/011 OPEN.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

**Next:** verify the exact integrated Actions result for the new test commit; tie the result to the precise SHA and update this handoff. Do not promote O2 to PASS.

**Publication:** documentation/control and two-test-only commit from `d660b9058f1ee8aeac7028a167eabeeda2e422de`; record end SHA after fetch-back.


## Session533 post-report verification addendum — exact candidate CI result (17 December 2026)

The pending CI statement above reflects the state when Session532 was written and is superseded by the subsequent exact-SHA check. GitHub Actions run [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048) on exact source/test/workflow SHA `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` completed SUCCESS. The six latest-attempt jobs were individually fetched and all concluded success: web-regression, read-only anonymous Data API, mail-lifecycle, clean PostgreSQL 17 migration contract, M5 Python readers/offline contracts, and B2G-7.3 network-disabled synthetic adapters.

The Session532 assertions therefore have exact-candidate automated CI evidence. **O2 remains PARTIAL / OPEN**, because the assertions cover only two source-captured custom ASP/JSP candidates, both still PARTIAL / zero Stage 1; all-family and 62-host coverage is not established. This verification does not imply production, deployed, manual, device, privacy or M5 acceptance.

See Session533 report for the O4 frozen P4 readiness-state check and refreshed R10 matrix revision 1.3.
