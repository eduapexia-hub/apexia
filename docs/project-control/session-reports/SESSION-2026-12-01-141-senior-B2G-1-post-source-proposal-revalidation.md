# Senior Session 141 — B2G-1 post source proposal revalidation (2026-12-01)

## Task and verified repository state
Continued B2G-1 from Session 140. Repository: eduapexia-hub/apexia; branch: senior/b2g-1-data-foundation-2026-12-01; PR #15 OPEN / DRAFT / UNMERGED. Session 140 starting branch head was 9eb93338ae696e8fb6e8c35abe6c107bb8b75548. No canonical data, database, production, deployment, Actions, billing, secrets, merge or PR-state changes were made.

Read the master operating prompt, session archive index, current project controls, B2G-1 acceptance plan, source URL proposal, external-source ledger and canonical post/exam/relationship snapshots. No junior work was assigned; owner direction remains sole-senior execution.

## Bounded work completed — revalidate the exact 12-row post source proposal
Reviewed docs/b2g/B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.csv against the current first-party source endpoints. The proposed patch remains exactly 12 post slugs and 12 URL values; no canonical row was changed.

### Source-by-source disposition
1. **Three Child Helpline posts** — Child Helpline Administrator, Project Coordinator and Counselor point to Government of West Bengal DCRT/State Child Protection Society Memo 1273/CRT dated 04-08-2023. The four-page notice was directly opened. It identifies the Administrator and selection stages on page 1; Project Coordinator on page 2; Counselor on page 2. Exact source: https://dcrtrecruitment.in/public/notices/1273_CRT_04_08_2023.pdf. The PDF is issued by the Government of West Bengal Directorate of Child Rights & Trafficking / State Child Protection Society.
2. **Primary Assistant Teacher** — WBBPE Memo 2141/WBBPE/2025/59R-09/2024 dated 25-09-2025; official indexed PDF text identifies Assistant Teachers in Government Aided/Government Sponsored Primary/Junior Basic Schools and 13,421 sanctioned posts. Exact source: https://wbbpe.wb.gov.in/file/d5d7c9af-8475-4ec2-9448-1ca3b99dace6.pdf. Direct PDF retrieval timed out during this recheck; indexed official text is available. Keep this retrieval limitation explicit.
3. **Secondary Assistant Teacher (IX-X)** and **Higher Secondary Assistant Teacher (XI-XII)** — WBSSC official recruitment page directly opened. FAQ and portal identify the 2nd SLST (AT) 2025, both class levels, application scope and selection stages. Exact source: https://www.westbengalssc.com/otr/recruitment/. The page explicitly says detailed subject syllabus/equivalence will be published separately; this URL is post/cycle evidence, not a substitute for a subject syllabus.
4. **Upper Primary Assistant Teacher** — the exact proposal source is the official WBSSC Rules 2025 PDF linked from the official recruitment page: https://www.westbengalssc.com/otr/downloads/notice/RULES_2025_FOR_APPOINTMENT_29_May_2025.pdf. This is a statutory selection-rules source establishing the Upper Primary level, not proof of a current 2025 Upper Primary recruitment advertisement or window. Retain that scope qualification in the proposal.
5. **Assistant Professor** — WBCSC Advertisement 1/2026 PDF directly opened; it identifies Assistant Professor posts in Government-aided General Degree Colleges. Exact source: https://www.wbcsconline.in/UploadDocument/Notice/745/Advertisement.pdf.
6. **Principal** — WBCSC Advertisement 2/2024 PDF directly opened; it identifies Principal in State-aided General Degree Colleges and states direct recruitment by WBCSC. Exact source: https://www.wbcsconline.in/UploadDocument/Notice/688/1.pdf.
7. **Librarian** — WBCSC Advertisement 1/2024 PDF directly opened; it identifies Librarian in State-aided General Degree Colleges. Exact source: https://www.wbcsconline.in/UploadDocument/Notice/678/LIBRARIAN%20ADVT%20FINAL%206-3-2024%20PART%20I.pdf.
8. **Junior Engineer (Electrical) Grade-II** — WBSETCL Employment Notification REC/2026/04 directly opened. It identifies the JE (Electrical) Grade-II role, 100 vacancies, required electrical diploma and direct recruitment. Exact source: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf.
9. **Senior Accountant WBHIDCO** — official WBHIDCO announcements page lists “Recruitment of Senior Accountant under WBHIDCO” dated 04-09-2025, and the linked one-page PDF was visually inspected. It is Notice No. 2396/HIDCO/Admn-4185/2023 dated 04-09-2025, identifies Senior Accountant, four posts, and application deadline 22-09-2025. Exact PDF: https://www.wbhidcoltd.com/upload_file/b7863174468948a5fccdf19410504328.pdf. Official announcements index: https://www.wbhidcoltd.com/announcements.

### Revalidation outcome
- 12 proposed post rows retained; no new candidate rows added.
- DCRT, WBSSC, WBCSC and WBSETCL source content directly inspected; WBHIDCO PDF visually inspected and announcement listing confirmed.
- WBBPE official indexed PDF text confirms the source/post but direct PDF bytes could not be retrieved in this recheck. This does not upgrade the retrieval status.
- Upper Primary uses a statutory Rules source and must not be described as a live recruitment notice.
- No source is promoted to a current vacancy or exam-cycle claim beyond the exact scope documented above.
- The source proposal CSV remains unchanged; all rows remain AWAITING_OWNER_APPROVAL.

## Approval boundary — not inferred
The existing proposal still requires two explicit owner decisions before canonical mutation:
1. Approve the exact 12-row posts.json source_url values in the proposal CSV.
2. Approve the proposed v1 meaning of this field: one first-party source URL supporting the identity/scope of the post record, which may be a recruitment notice or a governing official rule where clearly labelled; it does not mean that the post is currently open, that the source is continuously monitored, or that every recruitment cycle for that occupation is covered.

If the owner does not approve this field meaning, retain all canonical values as null. If approved, implementation must be a minimal 12-field-only diff on the existing draft PR, preserve every other post field, regenerate only the declared public CSV projection through the guarded exporter, verify exact blob diff and all six public downloads/consumer compatibility, then rerun the enhanced offline validator on the exact candidate SHA. No merge/deployment is implied.

## Other B2G-1 blockers unchanged
- F03 remains HIGH / OPEN: full 35-exam cycle/source coverage and cycle-aware canonical modelling remain incomplete; MVI Technical 18/2024 remains separate and null-preserving.
- F07 remains HIGH / OPEN: 59/59 authority edges still carry legacy conducting; no blanket role conversion.
- Vacancy/post: zero applied vacancy_post edges; Purulia Memo 3158 and Bankura AYUSH Memo 5863 original attachments remain unreadable from the official CDN in this session; no post mapping inferred from secondary mirrors.
- 13 WB-DA canonical evidence_url values remain null; 238 post_department rows remain unreconciled and withheld.
- Snapshot pairing, external consumers, trust boundary, rollback/recovery, Cloudflare preview and independent acceptance remain open.
- Session 135 validator evidence (18 checks PASS, six warnings, zero failures; five CSV projection parity checks) remains applicable only to its previously verified unchanged nine-file scope. Session 140 freshness syntax/regression gate remains PASS for exact tested code SHA f4d16562055e4e34af0650a0fe85818d1fb4a2de.

## Safety and next action
No canonical JSON/CSV, application code, generated outputs, database/Supabase, production, secrets, Actions, deployment, billing or PR state was changed. Zero-cost boundary preserved.

**Next action:** present the exact 12-row patch and source-field meaning for explicit owner approval. In parallel, continue only safe evidence-only F03/F07 and consumer/rollback work; do not apply canonical changes without the required approval.

B2G-1 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-2 remains **BLOCKED**. B2F G-11 remains **DEFERRED / OPEN / NOT SEALED**. M5 remains **NOT ACCEPTED**.

## Project-control integrity check
During final control-record verification, the existing WORK_REGISTER.csv was found to contain four malformed rows with unquoted commas / whitespace before quoted fields (including earlier Session 140 and pre-existing B2F/F07/Session 135/136 rows). Corrected only CSV field quoting for those four rows; no field values or statuses were changed. Parsed the resulting register with an RFC 4180-aware parser: **28 data rows, 11 fields per row, zero malformed rows**. Session 141 row remains present after the header. This is a control-register formatting repair, not canonical Jobs data mutation.

