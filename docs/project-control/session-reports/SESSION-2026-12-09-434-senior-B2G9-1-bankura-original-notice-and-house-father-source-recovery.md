# Senior Session 434 — Bankura original notices and House Father source recovery

Date: 2026-12-09

## Scope and starting point

Continue B2G-9.1 after Session 433. The immediate goals were to verify the remaining Bankura DCPU panel scope, recover the missing House Father evidence, and reconcile the DCPU memo identifiers against the actual official PDFs.

- Active branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting implementation candidate: `7848f824276ec4548c8ef3ae3ead074dbb039588`
- PR #28 remains OPEN / DRAFT / UNMERGED.
- B2G-9.1 remains IN PROGRESS / NOT SEALED.
- B2-F G-11 remains DEFERRED.

## Official source discovery

### Original notice — Memo 1342/DCPS/BNK

Official Bankura page:
- https://bankura.gov.in/notice/district-child-protection-unit-bankura/
- Original four-page PDF: https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2025/12/17654547834851.pdf

The official page identifies Memo 1342/DCPS/BNK dated 11-12-2025, with the application window 12-12-2025 to 01-01-2026. The four-page PDF was visually inspected in the web viewer.

The notice covers two posts:
- Protection Officer (Non-Institutional Care) at DCPU Bankura: one SC vacancy; written 80, computer 10, viva 10; subjects English, GK/current affairs, aptitude and logical reasoning.
- Outreach Worker at DCPU: one EWS (E.C.) vacancy; written 80, computer 0, viva 20; same written subject headings.

The notice gives a tentative examination date of 17-18 January 2026. The panel PDF associated with Memo 1342 is for Protection Officer only; it must not be treated as an Outreach Worker panel.

### Original notice — Memo 1343/DCPS/BNK

Official Bankura listing:
- https://bankura.gov.in/past-notices/recruitment/page/3/
- Original four-page PDF: https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2025/12/17654545567515.pdf

The official listing identifies Memo 1343/DCPS/BNK dated 11-12-2025, with the application window 12-12-2025 to 01-01-2026. Pages 1-3 of the four-page PDF were visually inspected; the web screenshot for page 4 returned an internal error, so no claim is made about page-4 contents.

The notice states that it is a partial cancellation of earlier Memo 165/DCPS/BNK dated 20-02-2025 and invites fresh applications for:
- Counsellor: one SC vacancy; written 80, computer 10, viva 10.
- House Father: two vacancies, ST-1 and UR-1; written 80, computer 0, viva 20.

The written subjects are English, GK/current affairs, aptitude and logical reasoning. The tentative examination date is 17-18 January 2026. This confirms that the Counsellor and House Father posts belong to one recruitment notice but have separate post-specific selection stages.

## House Father panel evidence recovered

Official panel page:
https://bankura.gov.in/notice/pannel-i-c-w-recruitment-for-the-post-of-counsellor-and-house-father-at-sumangalam-home-for-boys-bishnupur-bankura/

The page lists three separate attachments:
1. View (148 KB) — Counsellor panel.
2. House Father (UR) (138 KB).
3. House Father (ST) (142 KB).

Direct attachment URLs:
- Counsellor: https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2026/02/17714090726774.pdf
- House Father UR: https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2026/02/17714090912243.pdf
- House Father ST: https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2026/02/17714091096772.pdf

All three PDFs are one page. The two House Father attachments were visually inspected separately:
- UR panel: four entries; one Selected and three Empanelled.
- ST panel: four entries; one Selected and three Empanelled.
- Both state that the panel remains valid for two years up to 08-02-2028.

The 148 KB attachment is Counsellor-only. The earlier Session 432 conclusion that this particular PDF does not contain a House Father panel remains correct. The broader source-page gap is now resolved because two separate House Father UR/ST PDFs are listed and visually verified.

## Memo-prefix correction

The Session 432/433 text and custody metadata transcribed the two DCPU panel memo numbers as `1342/DPCS/BNK` and `1343/DPCS/BNK`. Direct visual inspection of the official original notice PDFs and the official Bankura page listings confirms the correct prefix is **DCPS**:
- `1342/DCPS/BNK`, dated 11-12-2025.
- `1343/DCPS/BNK`, dated 11-12-2025.

The Session 420 notice-lineage CSV and Session 432 custody manifest were corrected to DCPS. The Session 432/433 reports remain historical records of the earlier transcription; this Session 434 correction supersedes that spelling.

## Source register and binary custody boundary

Created:
`docs/b2g/B2G-9.1_BANKURA_DCPU_NOTICE_AND_PANEL_SOURCE_CAPTURE_SESSION434_2026-12-09.csv`

The register contains six records / 17 columns:
- Two original four-page recruitment notices (1342 and 1343).
- Four one-page panel PDFs (Protection Officer, Counsellor, House Father UR, House Father ST).

Two panel PDFs (Protection Officer 1342 and Counsellor 1343) are present in the owner upload archive and upload branch; their SHA-256 and Git blob hashes are retained. Their uploaded filenames are still recorded as mismatches where applicable.

Four official PDFs were visually reviewed from the official page/PDF viewer but were not retrieved as binary files into the runtime:
- Original notice 1342 (four pages).
- Original notice 1343 (four pages).
- House Father UR panel (one page).
- House Father ST panel (one page).

Attempts to retrieve those four PDFs through the runtime download and curl paths failed because the CDN host could not be resolved from the runtime. No SHA-256 or Git blob hash is claimed for these four files. The official URLs and visual evidence are recorded so a later session can retry byte retrieval without re-identifying the source.

## Validation and repository changes

- Updated `docs/b2g/B2G-9.1_NOTICE_VACANCY_LINEAGE_RECONCILIATION_SESSION420_2026-12-09.csv` to correct 1342/1343 memo prefixes to DCPS.
- Updated `docs/b2g/B2G-9.1_OWNER_REVIEW_PACKET_CUSTODY_SESSION432_2026-12-09.csv` with the memo correction and separate House Father attachment finding.
- Added the six-row / 17-column source-capture register above.
- Updated `scripts/assert-b2g91-reconciliation.mjs` to assert the DCPS memo identities, six-row source register, page counts, two hashed uploaded panels, and four explicitly un-hashed additional source PDFs.
- Updated CURRENT_STATE, ACCEPTANCE_GATES, BLOCKERS, EVIDENCE_INDEX, SESSION_LOG and WORK_REGISTER.
- No canonical authorities, exams, posts, relations, cycle IDs, vacancies or notice data changed.
- No PR merge, deployment, database/schema/auth/RLS/secrets change, billing or paid service.

Exact-head push and PR CI for the validator/source-register changes were still pending at report creation. Do not claim a test pass until both exact-head runs complete.

## Remaining work

1. Retrieve binary bytes and compute SHA-256/Git blob hashes for the two original notices and House Father UR/ST PDFs if a permitted download route becomes available.
2. Keep the House Father source-level status resolved while binary custody remains partial.
3. Preserve the 1342/DCPS/BNK versus 1343/DCPS/BNK distinction and the different post scopes.
4. Continue 12 evidence-open F07 cycle gaps, six source-ready held edges, #41 outside the 37-row denominator, three contradicted/no-positive-role rows, and the remaining semantic/source gaps.
5. Preserve the three filename/body mismatches and Purulia Memo 3158 date/application/publication distinctions.
6. Obtain an external independent senior review; owner second review is not a substitute.

B2G-9.1 remains IN PROGRESS / NOT SEALED. No deployment, merge or milestone seal occurred in Session 434.


## Exact-head CI result after report creation

Implementation candidate `7848f824276ec4548c8ef3ae3ead074dbb039588` completed both exact workflow runs:
- Push [48353732766](https://github.com/eduapexia-hub/apexia/actions/runs/48353732766): SUCCESS.
- PR [48353746532](https://github.com/eduapexia-hub/apexia/actions/runs/48353746532): SUCCESS.

All seven workflow steps passed on both runs: exact revision checkout, Node setup, focused exam cycle-authority contract, full B2G-1 data-foundation validator, B2G-9.1 source/custody validator, and Jobs static build. B2G-1 reported 24 checks passed, six warnings, zero failures. B2G-9.1 integrity returned PASS. Jobs build generated 688 pages and 732 sitemap URLs.

All subsequent commits after the tested candidate are project-control/report-only; branch comparison confirms no code or canonical-data changes after the successful runs.


## Follow-on lineage annotation — current PR recheck

After the source register passed, the `vac-001` lineage row was clarified so the uploaded 148 KB Counsellor PDF remains identified as Counsellor-only while the separate House Father UR/ST attachments are recorded as verified on the same official page. This does not change the original PDF-body observation or any canonical data.

- Audit-only commit: `a5b63c59c57843e506c3d69c883a2f7cf0a28b0a`.
- Push run [48354724231](https://github.com/eduapexia-hub/apexia/actions/runs/48354724231): SUCCESS.
- PR recheck [48354739183](https://github.com/eduapexia-hub/apexia/actions/runs/48354739183): PENDING at the time of this update.
- The previous code/source-register candidate `7848f824276ec4548c8ef3ae3ead074dbb039588` passed both push and PR runs. The latest commit changes only the audit CSV; no code or canonical data changed.
