# Senior Session 399 — B2G-9.1 WBBPE and WBHRB domain and cycle recheck (2026-12-09)

## Scope
Read-only first-party evidence review for F07 edges #23–24 (WBHRB alternate domains) and #46–47 (WBBPE alternate domain / Primary TET authority). No canonical identity or relation changes.

## WBBPE — Primary TET and official-domain status

### First-party sources
1. WBBPE Notice No. 1082/WBBPE/2025, 23-05-2025:
   https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf
   - The Board says its existing websites `wbbpe.org` and `wbbprimaryeducation.org` would be discontinued from 26-05-2025 and replaced by `wbbpe.wb.gov.in`.
   - It does not name `wbbeprimary.org` (different spelling) as a predecessor or successor.
   - Web evidence: turn448949view0, lines 0–16.
2. Current official WBBPE notice index:
   https://wbbpe.wb.gov.in/pages/notice.html
   - The notice index identifies WBBPE and lists Notification 1572/WBBPE/2022 dated 29-09-2022 for conduction of TET-2022 (Classes I–V) by WBBPE; it also lists online-application, conduct-related and ancillary-services notices.
   - It separately lists TET-2023 Primary notices from 13-09-2023 onward.
   - Web evidence: turn971526view2, lines 140–168; turn793672view0, lines 284–299.
3. TET-2022 original notification locator:
   https://wbbpe.wb.gov.in/file/notification_for_conducting_TET_2022-REVISED_0001_29092022.pdf
   - Official notice index and PDF locator were reopened; the PDF did not expose machine-readable text in the browser extraction. Do not claim that its complete contents were parsed.
   - Web evidence: turn448949view1; index evidence above.

### Findings
- #47 `primary-tet` → `wbbpe-wb-gov-in`: Board identity and exam-conducting role are supported for distinct Primary TET-2022 and TET-2023 cycles. Primary TET is an eligibility test, not teacher appointment recruitment. Keep cycles separate; do not infer that the Board is the appointment employer for subsequent teacher recruitment.
- #46 `primary-tet` → `wbbeprimary-org`: the official migration notice names `wbbpe.org` and `wbbprimaryeducation.org`, not `wbbeprimary.org`. No first-party link/redirect/ownership proof for the differently spelled host was recovered. Retain it as an unverified domain observation; do not call it fraudulent or merge/delete it.

## WBHRB — current official host, mandate and legacy-domain candidates

### First-party source locators
1. Current WBHRB homepage and About page:
   https://www.wbhealthprotal.org/
   https://www.wbhealthprotal.org/about-us
   - The current website self-labels as the Board's “Only Official Website”.
   - About page says the Department of Health & Family Welfare constituted WBHRB and that WBHRB selects/recommends candidates for direct recruitment to posts where appointing authority is Government in H&FW or a subordinate authority.
   - Web evidence: turn992703search0, turn992703search1.
2. WBHRB official archive:
   https://www.wbhealthprotal.org/archive
   - The archive lists distinct advertisements including HMO R/Homoeopathic Medical Officer/5/2024 (29-02-2024), FSO R/FSO/48/2022 (12-12-2022), and Physiotherapist Grade III R/Physio/03/2021, alongside separate Staff Nurse, Pharmacist, GDMO and other post cycles.
   - Web evidence: turn992703search7, turn231623search2.
3. Current Board notice hub:
   https://www.wbhealthprotal.org/
   - The current site publishes post/advertisement-specific follow-up notices for HMO, Food Safety Officer, GDMO, Pharmacist, Medical Technologist, Nursing posts and other streams.
   - Web evidence: turn992703search1, turn231623search4.

### Retrieval caveat
The web search index returned first-party WBHRB About/archive text and official-host locators, but direct page-open attempts returned internal errors. The content is recorded as search-index evidence, not as a byte-level downloaded/inspected archive. No first-party redirect or migration proof linking `hrb.wb.gov.in` or `wbhrb.in` to `wbhealthprotal.org` was recovered.

### Findings
- #23 `hrb-services` → `hrb-wb-gov-in`: current WBHRB identity and its selection/recommendation mandate are supported at `wbhealthprotal.org`, but `hrb.wb.gov.in` is not verified as the current official host or as a second authority. Keep the alternate-domain history unresolved. Do not treat WBHRB as the appointing employer for all posts; its own mandate says appointing authority is Government H&FW or subordinate authority.
- #24 `hrb-services` → `wbhrb-in`: same unresolved alternate-host disposition. The current Board says `wbhealthprotal.org` is its only official website; this does not prove `wbhrb.in` was never historically authorised. Do not assert fraud or merge/delete.
- `hrb-services` remains an invalid composite exam family unless split by exact advertisement, post, year and selection method. The Board's archive supports multiple distinct advertisement cycles, not a universal common exam scheme.

## CSV update
Appended four Session 399 columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`:
- `session399_source_status`
- `session399_first_party_locators`
- `session399_verified_claim_scope`
- `session399_remaining_gap`

Edges #23, #24, #46 and #47 have bounded source claims. The other 55 rows are explicitly marked not reverified in Session 399. All prior Session 394–398 values remain intact.

## Non-actions and next steps
No cycle/event IDs, authority identities, public relation rows, canonical JSON, DB/schema, application code, production, secrets, Actions, deployment or billing changed. No tests or runtime validation.

Next: triage WBP/KP recruitment cycle split, WBMSC municipal post/cycle scopes, SET and SLST/upper-primary eligibility-vs-recruitment boundaries. Preserve unresolved sources as UNVERIFIED. B2G-9.1 remains IN PROGRESS.
