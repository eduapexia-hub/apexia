# Senior Session 396 — B2G-9.1 PSC domain alias and Panchayat DLSC framework review (2026-12-09)

## Scope
Continue read-only first-party evidence review of the F07 PSC legacy-domain aliases (12 rows) and Panchayat recruitment edges #13–14. No public relation, canonical identity, cycle ID or database mutation.

## First-party sources reopened
1. Public Service Commission, West Bengal, Important Announcement No. 122/2024, dated 01-02-2024:
   https://psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement
   - The Commission states that its official website migrated to `psc.wb.gov.in` and that `wbpsc.gov.in` no longer exists.
   - This supports `wbpsc.gov.in` as legacy-domain provenance for the same PSC identity, not a separate authority.
   - Web evidence: turn189929view0, lines 0–13.
2. Government of West Bengal, Panchayats & Rural Development Department, Order No. 5198-PN/O/III/2E-12/2012, dated 28-08-2023:
   https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf
   - Lines 7–20 establish the district-level selection committee structure for Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad recruitment, with a distinct composition for the Darjeeling/Kalimpong GTA hill areas at lines 22–35.
   - Web evidence: turn189929view1.

## Findings and limits
- F07 PSC alias edges #2, #4, #8, #10, #12, #26, #29, #31, #33, #39, #49 and #56 now carry Session 396 source-reverified alias provenance. The migration notice does not independently establish any exam-family-specific recruiting/conducting role or exact cycle. Keep these rows as alias/legacy-host observations; do not treat them as separate authorities or delete compatibility edges.
- Panchayat edges #13–14 already carry a contradiction-only cycle/notice disposition. The official 2023 P&RD order independently verifies the legal framework for district-level selection committees and the district-specific/GTA distinction. This is inconsistent with assigning WBSLSA or DLSA as a generic conducting authority for Panchayat recruitment.
- The exact P&RD Notification I/488949/2024 (27-02-2024) for the 6,652-post recruitment was not reopened from an official locator in this session. A search result exposed a non-official mirror, which was not used as first-party proof. Exact district, named committee, employer and 2024 notice-cycle role remain unresolved. Do not create a single statewide DLSC authority.
- No new cycle/event IDs, role replacements or canonical mutations were made.

## Artifact update
Appended four more columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`:
- `session396_source_status`
- `session396_first_party_locators`
- `session396_verified_claim_scope`
- `session396_remaining_gap`

Twelve PSC alias rows and two Panchayat contradiction rows have explicit bounded source claims. Other rows are marked not reverified in Session 396. All Session 394 and Session 395 fields remain intact.

## Non-actions and next step
No tests, Actions, build, browser/HTTP/runtime/device checks, DB operations, schema/ID changes, canonical data changes, deployment, billing, merge or PR closure. B2G-9.1 remains IN PROGRESS; independent review remains outstanding.

Next: continue exact-source triage for the remaining unbound edges. Separate identity/host alias from cycle-specific recruiting authority, exam conductor, employer, issuer and portal roles. If the exact official notice cannot be reopened, retain UNVERIFIED/BLOCKED and record the source-custody limitation.
