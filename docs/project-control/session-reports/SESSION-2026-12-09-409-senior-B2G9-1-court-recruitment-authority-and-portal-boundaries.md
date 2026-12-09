# Senior Session 409 — B2G-9.1 court recruitment authority and portal boundaries (2026-12-09)

## Scope and checkpoint
Continued the owner's approved B2G-9.1 work on the isolated branch `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`. Starting PR #28 head: `535834adb5d5ec82c0b03d746cf1a499f4842a40`. Bounded task: re-open official Calcutta High Court notices and distinguish High Court establishment recruitment from City Civil Court Judgeship recruitment and the respective application portals. No canonical identity/cycle/relation mutation.

## First-party sources re-opened
1. High Court at Calcutta, Appellate Side Notification 6785-RG, 01-08-2024:
   https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994
   - Reconfirms recruitment for 291 Lower Division Assistant posts on Appellate and Original Side establishments.
   - Notice explicitly directs applicants to https://chc.formflix.org/ and is signed by Registrar General.
2. High Court at Calcutta, Appellate Side Employment Notice 2026-RG, 22-02-2024:
   https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/10771
   - Reconfirms 25 P.A./Stenographer Grade-C vacancies on the High Court Appellate Side and directs applications to Registrar General.
3. Office of City Civil Court at Calcutta, Employment Notification 01-2024, 18-06-2024:
   https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11587
   - Reconfirms a distinct City Civil Court Judgeship recruitment for English Stenographer and Group-D.
   - The notice directs online applications to https://mvapplonline.in.net/ccc/ and describes District Recruitment Committee examination/selection functions.
4. City Civil Court follow-up notice dated 13-09-2024:
   https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12343
   - Confirms Employment Notification 01-2024 and is signed by Registrar, City Civil Court, Calcutta.

## Row-level F07 dispositions
Appended four Session 409 columns to the 59-row crosswalk. Annotated only rows #15–22; other 51 rows are explicitly marked not reverified for this session. Existing cycle-binding values and prior dispositions were preserved.

- #15 / #19 — High Court authority against clerical/LDC families: exact 2024 LDA notice confirms High Court Appellate/Original Side scope only. The evidence does not justify a universal family-level conducting role or canonical cycle ID.
- #16 / #20 — Formflix: portal role is supported only for the exact 2024 LDA notice. It is not the recruiting authority and is not established as a general portal for other clerical streams.
- #17 — City Civil Court Group-D: the 2024 notice is issued for the City Civil Court Judgeship and assigns functions to its District Recruitment Committee. The High Court website is the host/index, not evidence that the High Court itself conducted this Judgeship recruitment.
- #18 / #22 — City Civil Court portal: the notice names mvapplonline.in.net/ccc/, not Formflix. Formflix use for these City Civil Court posts is unsupported.
- #21 — Stenographer: High Court's own 2024 PA/Stenographer Grade-C recruitment is distinct from City Civil Court's 2024 English Stenographer recruitment. Similar post labels do not collapse employer, establishment or cycle identity.

No canonical RecruitmentEvent IDs, authority merges, public relation edits, vacancy-post joins or employer links were created. All cycle_binding_status and cycle_id values remain as before.

## Integrity and verification
- F07 ledger: 59 data rows, 76 columns (four Session 409 columns appended).
- Session 409 annotations: 8 rows (#15–22); 51 rows not reverified in this session.
- Existing exact-cycle/notice-unbound count is not changed by this evidence pass; do not treat source locators as canonical cycle bindings.
- The ledger update commit is recorded in Git history; latest CSV blob SHA: `25655bbe6b3f352f3321bbc3e9d4e323b22176bf`.

## Non-actions and limitations
No app/source code, canonical JSON, DB/schema, migrations, tests, GitHub Actions, builds, runtime/browser/device checks, deployment, billing, merge or PR closure. No independent review. PR #28 remains draft and unmerged. This pass does not complete the 59-edge review or the 380 authority-post / 145 exam-post relation inventories.

## Next work
1. Continue F07 row-by-row re-verification for the remaining unresolved edges, retaining explicit negative/unknown findings.
2. Reconcile exact issuer/recruiting authority/conducting body/employer/portal/legacy-host roles separately.
3. Once the 59-edge ledger is complete, reconcile all 380 authority-post and 145 exam-post legacy relations with denominators, evidence and exclusions.
4. Inspect notice-vacancy lineage without inferring vacancy-post links.
5. Produce deterministic integrity assertions and consolidated B2G-9.1 exit report; keep B2G-9.1 IN PROGRESS until exit gates are met.
