# Senior Session 277 — approved B2G-7.0 primary-source acquisition

**Date:** 2026-12-06  
**Disposition:** PARTIAL PRIMARY-SOURCE INSPECTION — B2G-7.0 ENTRY GATE NOT MET  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Prior checkpoint:** Session 276 final head 625aa6e45dab4acd2cc1e67d032b7d1ab5d23913  
**PR:** #15 OPEN / DRAFT / UNMERGED

## 1. Owner authorization

The owner explicitly approved the exact one-time, manual, read-only source-acquisition scope documented in Session 276. The approval record is stored at `docs/b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_2026-12-06.md`. No scope expansion was made.

## 2. Repository source of truth recovered

Fetched the exact 69-row B4C candidate inventory, 35-family crosswalk and nine-row append-only source adjudication overlay. Candidate-specific scope was checked against the actual row descriptions before inspection. The 29 IDs remain a source-resolution queue, not a count of accepted cycles.

## 3. Official sources inspected and findings

### WBPSC — B4C-008, 011, 012

Inspected the exact official indicative advertisements:
- B4C-008: Audit & Accounts Service Recruitment Examination 2024, Indicative Advt 10/2024, dated 07-12-2024.
- B4C-011: MVI Technical, Indicative Advt 18/2024, dated 31-12-2024.
- B4C-012: MVI Non-Technical, Indicative Advt 17/2024, dated 27-12-2024.

The three notices establish separate route/cycle identities, but they are explicitly indicative. B4C-008 says detailed age/qualification, scheme and syllabus will be made available later. No detailed 2024 scheme or post-specific final advertisement was located in this pass. Do not import MVI 32/2019 scheme into the two 2024 MVI routes. All three remain review-required for scheme/stage/subject coverage.

### WBSSC — B4C-028, 029, 057

The official current WBSSC portal explicitly lists separate 1st SLST(SPL EDU) 2025 (Special Educator) and 1st SLST(NTS) 2025 (Non-Teaching Staff) tracks. The NTS official how-to-apply brochure is available, and official 05-11-2026 issuer notices confirm distinct Clerk and Group-D streams under 1st SLST(NTS) 2025, referencing Notification 1803/7014/CSSC/ESTT/2025 dated 09-10-2025 and the 2025 Non-Teaching Staff selection rules.

The Special Educator portal login endpoint was inaccessible to the reader; exact notification/scheme was not established. The old 3rd RLST Non-Teaching 2016 exact advertisement/scheme was not recovered from an official issuer host; only secondary-host discovery leads surfaced. B4C-028 and B4C-029 remain review-required; B4C-057 remains review-required.

### Panchayat — B4C-033, 069

Inspected official P&RD Gazette rules 3865/PN/O/I/3R-5/2003 dated 23-11-2004. Rules 46–49 describe Gram Panchayat employee categories, appointing authority and recruitment committee procedure. This is a statutory framework, not a cycle.

The specific Secretary GP bulletin is referenced in the repository at an Azure Blob host (`pnrdblob.blob.core.windows.net`). The host's issuer control could not be established from an official issuer page in this pass. Per the approved stop rule, no download or primary-source upgrade was attempted. No additional district/post-specific recruitment notice was established. B4C-033 and B4C-069 remain review-required/unverified respectively.

### City Civil Court — B4C-056

Inspected the official City Civil Court Employment Notification 01-2024 hosted in the Calcutta High Court notice repository, dated 18-06-2024. It explicitly recruits English Stenographer (Group-B) and Group-D (Peon), with separate examination schemes:
- Stenographer: Paper-I General English (100 MCQ, 1.5 hours); Paper-II dictation/transcription (400); Paper-III typing (100); subsequent personality test and computer operation.
- Group-D: written examination 100 marks (50 MCQs across Simple Arithmetic, English, Bengali and General Knowledge), one mark deducted per wrong answer, 60 minutes; successful candidates called for personality test at 1:5 ratio.

The official 21-09-2024 notice confirms separate written examination events for Stenographer and Group-D. This is sufficient documentary evidence to adjudicate B4C-056 as a bounded verified recruitment claim, while keeping the two post-specific schemes distinct. This does not establish a universal court-family denominator.

### WBMSC — B4C-036–048

The bounded official-portal search did not surface candidate-specific first-party notice/PDFs for the listed KMC, NKDA or Changrabandha routes. The exact B4C-040 official download URL was inaccessible to the web reader. No third-party copies were treated as primary evidence. Preserve all 13 candidate records and branch/post distinctions; no source-quality upgrade is made.

### WBHRB — B4C-062–064

The official HRB archive search did not surface the exact GNM 7/2025 or Pharmacist Grade III 10/2023 documents in this pass. Search results did expose third-party copies, but these were not opened or promoted as primary evidence. B4C-064 remains unresolved. No source-quality upgrade is made.

### Remaining leads — B4C-065–069

No exact official WBPSC Krishi Prayukti Sahayak cycle was established; no exact co-operative employer/post/notice was identified; no exact court/employer/post was established for B4C-066/067; no additional district/post-specific Panchayat cycle was established for B4C-069. Preserve UNVERIFIED/review-required classifications.

## 4. Source custody and technical limitation

The detailed ledger is `docs/b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv`.

**Important limitation:** Web-rendered/indexed official document text and source URLs were inspected, but original PDF/HTML bytes could not be retained in the working environment in this session. Direct binary download attempts for the WBPSC PDFs failed. Accordingly:
- every ledger row correctly states `raw_bytes_retained=false`;
- SHA-256, byte size, MIME and page count are blank/not computed;
- no source is represented as byte-hash verified;
- official document text is recorded as inspected, not as a locally retained immutable artifact;
- Azure Blob issuer ownership remains unproven and that source was not downloaded.

This is a documentary acquisition pass with source-level limits, not complete evidence custody. A follow-up should use an approved accessible retrieval path or owner-provided original files, still within the same manual/read-only boundary. Do not substitute secondary copies.

## 5. Append-only adjudication

Added an append-only overlay entry:
- B4C-056: exact official notification and official examination notice establish a bounded recruitment claim with two separate post-specific schemes. Recommended status: VERIFIED_BOUNDED_RECRUITMENT_CLAIM, subject to independent reviewer confirmation.

Other reviewed candidates retain their previous review-required/unverified states. The 69-row base inventory was not rewritten. No canonical application data or DB was changed.

## 6. Gate status

B2G-7.0 remains **IN PROGRESS / ENTRY GATE NOT MET**. A source-backed individual candidate claim is not a complete 35-family index review, a frozen cycle denominator, or syllabus/topic coverage. B4/R4 remains PARTIAL; B5/R5 remains OPEN. B2G-7.1–7.7 remain dependent. B2G-8/9 planned/not started. M5 NOT ACCEPTED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M6 CLOSED / NOT ELIGIBLE.

## 7. Non-actions and exact next action

No third-party copy was treated as primary; no login, CAPTCHA bypass, paid resource, automated crawling, Actions, runtime, DB/schema/canonical write, secret/account access, deployment, merge, PR closure or billing action occurred. No application build or tests were run.

Next:
1. Continue the exact remaining official-source batches within the approved 29-ID scope.
2. Resolve byte custody for the already inspected official PDFs through an accessible manual route; no hash can be claimed until bytes are retained.
3. Append source-specific adjudications only when exact first-party evidence supports them.
4. Complete the bounded 35-family official-index completeness review.
5. Recompute route/cycle and stage/paper/subject/topic denominators only after the above evidence and independent review.


## 8. Publication and fetch-back verification

Session 277 publication commits:
- Owner approval record: `7b8013576e68b651bb79ef913e2dcfaf51a0213a`.
- Primary-source evidence ledger: `81093bdf0a69f9cae852b8ee37ddcb0c89e61140`.
- Append-only candidate adjudication overlay: `8b0fc283a47c2996da2f9b4e81bda069d31c75b8`.
- Session 277 report initial publication: `6c3b884b2c39064e7ffc633b700ddd6d76e5250d`.

Project-control synchronization commits:
- README: `d6fbc2e1b2dd109ac0c579c796b32893cbfa2922`.
- CURRENT_STATE: `dc2259f8284cd0ddadb0c82d5d9469ce50e3d4ed`.
- MASTER_ROADMAP: `997320d492b353fbcdfa9d119080df4f99515bcf`.
- WORK_REGISTER: `a6ed3c1073ccb053c23afa05c10f7589566be993`.
- ACCEPTANCE_GATES: `bb3ba5e947e7c4bcf0458a5291f18e440807df58`.
- BLOCKERS: `0ed8321b70d2852bfae3fa6ade686bc83fda8231`.
- EVIDENCE_INDEX: `d1af448934690a86a1b511a9f4987ee87218c137`.
- SESSION_LOG: `04da89829327b98851157b2531863116a9751650`.
- Session archive README: `43e023f189a78ee61940ac71a14e928e1be94b40`.

All 13 target files (approval, evidence ledger, overlay, report and nine control/archive files) were fetched back from the development branch. PR #15 was re-queried and remained OPEN / DRAFT / UNMERGED, based on `senior/b2g-0-blueprint-reconciliation-2026-12-01`. The PR head at this verification checkpoint was `43e023f189a78ee61940ac71a14e928e1be94b40`; the final report addendum itself is the final archival write and is re-verified after commit.

No merge, deployment, external binary retention, source hash, Actions dispatch or production action occurred.
