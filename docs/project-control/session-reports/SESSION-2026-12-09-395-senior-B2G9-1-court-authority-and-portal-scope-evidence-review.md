# Senior Session 395 — B2G-9.1 court authority and portal scope evidence review (2026-12-09)

## Scope and decision boundary
Continue B2G-9.1 read-only primary-source re-verification for the eight court-family edges #15–22 in the 59-edge F07 ledger. Focus on the distinction between High Court Appellate/Original Side recruitment, district-judiciary recruitment, and application-portal role. No canonical relation, identity, cycle ID, or database mutation is authorized.

## Exact first-party evidence inspected in this session
1. High Court at Calcutta, Appellate Side Notification No. 6785-RG, 01-08-2024, official PDF locator:
   https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994
   - Official PDF opened and inspected. Lines 1–9 identify the High Court Appellate Side and the recruitment for 291 Lower Division Assistant posts on the High Court's Appellate Side and Original Side establishments.
   - Lines 447–452 explicitly direct applicants to https://chc.formflix.org/ and are signed by the Registrar General, High Court at Calcutta.
   - Web evidence: turn243128view0 (scope and issuing body), turn898637view0 (Formflix portal locator).
2. Office of the District Judge, Bankura, Employment Notification No. 01-2024, 22-05-2024, official High Court-hosted PDF:
   https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11482
   - Lines 0–9 identify the Office of the District Judge, Bankura and recruitment for posts in the Bankura Judgeship.
   - Lines 51–90 assign examination/qualifying-mark functions to the District Recruitment Committee; lines 203–207 identify the District Judge-cum-Chairman, District Recruitment Committee, Judgeship of Bankura.
   - Web evidence: turn243128view2 (notice), turn898637view1 (committee powers and signatory).
3. Previously retained first-party source analysis remains available in `docs/b2g/B2G-1_F07_COURT_DISTRICT_JUDICIARY_AUTHORITY_SCOPE_SESSION126_2026-12-01.md`. It records separate City Civil Court Registrar and district DRC notices and a High Court central district-recruitment index. This session did not independently reopen every locator in that prior report; those remain carried evidence, not newly reverified claims.

## Row-level findings (F07 edges #15–22)
- #15, #17, #19, #21 — `calcuttahighcourt-gov-in` against hc-clerical, hc-groupd, hc-ldc and hc-steno: the generic family-level `conducting` role is overbroad. The 2024 High Court notice verifies a bounded Appellate/Original Side LDA recruitment only; Bankura verifies a separate judgeship-level recruitment with a named local DRC. These examples prove that the composite families must be split by establishment/district and exact cycle. They do not justify a single universal High Court conductor or a statewide generic DRC identity.
- #16, #18, #20, #22 — `chc-formflix-org`: the generic `conducting` role is misclassified. The High Court's 2024 Appellate/Original Side LDA notice explicitly uses Formflix for online application. This supports `application_portal` only for that exact notice-confirmed workflow. It does not prove Formflix is used for the other High Court post streams or district judiciary cycles.
- No exact cycle IDs or recruitment-event IDs were created. No public `exam_authority` row was edited.

## Artifact update
Updated `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv` in place (append-only columns; existing values retained) with Session 395:
- `session395_source_status`
- `session395_first_party_locators`
- `session395_verified_claim_scope`
- `session395_remaining_gap`

Rows #15–22 carry the two official locators, the exact limited claims, and the remaining family/cycle gaps. All other rows are explicitly marked not reverified in Session 395. The prior Session 394 disposition and carry-forward state remain intact.

## Verification limits and non-actions
- This session re-opened two official PDFs. The Formflix notice and Bankura DRC evidence are source-reverified only for the scopes stated above.
- The separate High Court notification 8310-R(R&M) and City Civil Court notice locators in Session 126 were not independently re-opened in this session; their prior report remains the evidence pointer.
- No primary-source cycle evidence was found here for the remaining 37 unbound edges.
- No tests, Actions, build, HTTP/browser/runtime/device checks, DB operations, schema/ID changes, canonical JSON/public relation changes, deployment, billing, merge or PR closure.
- No independent reviewer available. B2G-9.1 remains IN PROGRESS; B2G-9.5 independent review remains outstanding.

## Next action
Continue row-level evidence triage for the remaining 37 exact-cycle/notice-unbound edges. Prioritise existing F07 evidence pointers and distinguish issuer, recruiting authority, exam-conducting body, employer, application portal and legacy host. Reverify exact first-party notice scope before any proposed cycle binding. Retain UNVERIFIED/BLOCKED where evidence cannot be reopened or does not establish the exact cycle. Do not infer RecruitmentEvent identity from common portals, family labels, titles or dates.
