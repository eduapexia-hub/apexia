# Senior session report — J-SOURCE-001 third review, correction, acceptance and merge

**Session ID:** 2026-11-26-06  
**Date/timezone:** 2026-11-26 (Asia/Kolkata)  
**Role:** Senior Project Controller / independent reviewer  
**Task:** J-SOURCE-001 — West Bengal State Departments official website and recruitment-route discovery  
**Repository:** `eduapexia-hub/apexia`  
**Development branch:** `jobs/m5-primary-recovery`  
**Verified starting development SHA:** `7ba45ffb681274c33c03ea5b232cf0dc980c4703`  
**Junior submission head:** `a64cb23860363abd62a551e3d98867dd57876695`  
**Senior evidence correction commit:** `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`  
**PR merge commit / verified ending development HEAD:** `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`  
**PR:** [#3](https://github.com/eduapexia-hub/apexia/pull/3), CLOSED / MERGED  
**Senior PR comment:** [#7172590362](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7172590362)

## 1. User request and decision

The owner directed the senior to stop cycling the junior after multiple rounds of rework: audit the new submission, accept the parts that were fit for the defined task, directly correct remaining defects, update GitHub's project-control centre and archive, and explain the remaining status and owner action.

**Outcome:** J-SOURCE-001 is **ACCEPTED WITH QUALIFICATIONS** as a bounded discovery register covering the 53 IGOD West Bengal department entries. This is not M5 acceptance. M5 remains in progress / not accepted; M6 remains closed.

## 2. Submission and scope verification

Junior branch: `work/junior-m5-J-SOURCE-001`. Junior resubmission head: `a64cb23860363abd62a551e3d98867dd57876695`. Base: `jobs/m5-primary-recovery@7ba45ffb681274c33c03ea5b232cf0dc980c4703`.

The PR comparison independently showed exactly three paths:
1. `docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv`
2. `docs/project-control/evidence/J-SOURCE-001/README.md`
3. `docs/project-control/JUNIOR_TASKS.md`

No canonical authority/exam/syllabus data, application source, parser/reader, architecture, database, migration or deployment configuration file was changed.

## 3. Independent structural and numerical review

Senior fetched the committed CSV and parsed it independently. Results:
- 53 data rows; 18 columns on every row.
- Zero duplicate full rows.
- Match type: EXACT 35, ALIAS 7, AMBIGUOUS 7, NO_MATCH 4.
- Role: NO_EVIDENCE_IN_REVIEWED_PATHS 30, ROLE_UNVERIFIED 15, PUBLISHES_RECRUITMENT_NOTICE 5, DIRECT_RECRUITMENT 3, CONDUCTS_COMPETITIVE_EXAM 0.
- Evidence: PARTIALLY_VERIFIED 37, BLOCKED 10, UNVERIFIED 3, VERIFIED 2, CONTRADICTED 1.
- Eight recruitment route rows; every route is an absolute HTTPS URL.
- No stray whitespace in reviewed fields; no ellipses in evidence excerpts.
- Expected blanks are limited to the two IGOD entries with no hyperlink, four NO_MATCH slug fields, and 45 rows without an observed recruitment route.

Directory denominators:
- IGOD: 53 entries.
- WB Government department index A: 49 entries.
- WB Government department index B: 54 entries.

The README contains four self-contained/reproducible validation sections (§8.1–§8.4). The junior reports all four PASS and the embedded output was reported byte-identical to fresh runs. Senior independently reproduced the CSV structure/counts and inspected the row-level crosswalk logic, but did not run the four Bash blocks in a separate checked-out local repository in this session.

## 4. Material corrections that now pass

### 4.1 Food Processing Industries and Horticulture

Correctly classified as:
- present in WB index A and WB index B;
- absent from IGOD;
- already present in the historical 268-row authority corpus as `wbfpih-gov-in`, name “Department of Food Processing Industries and Horticulture”, host `wbfpih.gov.in`.

It is not a 268-row corpus gap and is not recommended for addition.

### 4.2 Complete A↔B reconciliation

README §4.1 now enumerates all 49 index-A entries and maps the 54 index-B entries:
- 36 exact matches;
- 9 label variants;
- 3 one-to-two portfolio splits;
- 1 label/scope difference;
- 2 B-only entries;
- no A-only entries.

Arithmetic: 49 A rows map to 52 B entries after the three splits; plus two B-only entries yields 54 B entries. The crosswalk validator is embedded in README §8.3.

### 4.3 Corpus matching

Seven ALIAS relations are supplied with first-party evidence pointers. Two no-hyperlink IGOD entries remain AMBIGUOUS, and portal-description-only links are not treated as department hosts. Four NO_MATCH candidates remain:
- Agriculture Department;
- Criminal Investigation Department;
- Micro, Small & Medium Enterprises and Textiles;
- Self Help Group and Self Employment.

These four are research candidates only. No canonical authority was added or approved.

### 4.4 Recruitment routes

Eight route rows distinguish direct recruitment from notices published on behalf of other employers/publishers. The record retains the historical date/deadline, issuing body, employer, and access limitations. No department was classified as conducting a competitive exam in this bounded review.

## 5. Senior corrections applied directly

The handover and README exposed two remaining overstatements. The senior corrected the CSV and README in commit `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`.

**CID:** The junior's handover and CSV correctly used the homepage URL and NOTICE tab, but the PR body and reviewer note still claimed a “live recruitment notice board”. Senior wording now says the archived homepage capture dated 2026-09-11 contains a NOTICE tab and recruitment-related notices dated 2025-09 to 2026-09. The live host was unreachable during review; current live availability is unverified.

**S&T&BT:** The 2026 Project Fellow PDF is image-only and has no text layer. The rendered homepage link supports a PUBLISHES_RECRUITMENT_NOTICE finding. However, a separate readable 2023 JRF/SRF notice cannot establish the issuer of the 2026 Project Fellow notice. The issuer/employer of the 2026 notice is therefore explicitly UNVERIFIED. The 2023 notice is retained as a separate evidence artefact and no longer used to attribute the 2026 PDF.

**Raw capture provenance:** The junior reports 60 local captures and byte-matched 39 quotations. The raw local capture bundle is not included in the PR evidence folder. The durable evidence pointers are the live URLs and Internet Archive replay URLs listed in the CSV/README. Senior has not claimed to independently byte-verify every one of the 39 quotations against the junior's unavailable local files; that limitation is now disclosed.

## 6. Residual limits retained, not hidden

- Four NO_MATCH candidates remain unadjudicated and must not be added to the canonical catalogue without separate evidence review and owner/senior authorisation.
- Two IGOD entries have no hyperlink and remain AMBIGUOUS.
- Ten rows remain BLOCKED; three remain UNVERIFIED.
- Minorities Affairs retains only a time-bounded compromised 2024-06-09 archive observation; current live status/remediation remains unverified.
- Finance has no HTTP 200 capture in the reported CDX query; refresh when CDX service is healthy.
- The SUDA-linked recruitment PDF on `wburbanservices.gov.in` could not be retrieved; no claim based on that PDF.
- The register covers only 53 IGOD department entries. It is not a complete inventory of all boards, commissions, corporations, societies, universities, local bodies, statutory entities or all government recruiting bodies across West Bengal.
- No competitive-exam inventory, exam-route completeness, or official syllabus coverage is established by this task.

## 7. GitHub integration and Cloudflare observation

The senior updated the PR description and posted the acceptance comment. A standard GitHub merge was attempted with the expected head pinned to `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`. GitHub returned success. PR #3 is CLOSED / MERGED.

Merge commit: `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`. The live `jobs/m5-primary-recovery` ref was fetched after merge and independently confirmed at that exact SHA. Commit comparison confirmed only the three task/documentation paths.

Cloudflare Workers and Pages app bot comment [#7168400663](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7168400663) reports **Build failed** for the PR head, including the senior overlay revision. GitHub's check-suite endpoint reported a completed suite with conclusion FAILURE; the commit-status endpoint had zero individual statuses. The repository connector could not read the check-run detail page or the linked Cloudflare dashboard logs. The merge operation succeeded normally; no force merge, check bypass or status suppression was used. The failure cause is unknown and remains a separate open item PC-B-008. The PR changed no application code or build configuration, so do not infer from the preview error alone that this evidence change caused the build failure.

Cloudflare log URL provided by bot:
`https://dash.cloudflare.com/?to=/57b2e9329664cf6704da924f0d6eca8c/pages/view/apexiawb/3bd99592-bf61-4bb3-a0ad-c6238d867ba9`

## 8. GitHub records updated in this session

- PR #3 body updated with the senior decision, corrected CID/S&T interpretation, actual merge commit and outstanding Cloudflare note.
- Senior acceptance comment #7172590362 posted.
- `JUNIOR_TASKS.md` marks J-SOURCE-001 ACCEPTED with qualifications; full third-review finding appended. It expressly says the task acceptance is not M5 acceptance.
- `CURRENT_STATE.md`, `WORK_REGISTER.csv`, `BLOCKERS.md`, `DECISIONS.md`, `SESSION_LOG.md`, and the session-report index are being synchronised in a separate senior documentation commit.
- PC-B-007 (J-SOURCE-001 evidence rework) is closed by acceptance. PC-B-008 tracks the Cloudflare build failure and owner log review.
- B1 (overall independent official source universe) remains OPEN; B0 (historical 214-authority crosswalk recovery) remains OPEN; B2 (268/145/62 reconciliation) remains OPEN; M5 acceptance remains NOT STARTED/NOT ACCEPTED.

## 9. Validation and work not performed

Performed: remote PR metadata/compare/patch review; independent CSV parse and numerical check; field completeness/route/whitespace/ellipsis checks; crosswalk table review; base corpus cross-check as represented in the submitted evidence; senior wording corrections; PR merge; GitHub branch/read-back verification.

Not performed: independent refetch of all 53 department sites; independent byte verification of all 39 quotations against the junior's 60 local capture files; OCR of the image-only S&T&BT PDF; retrieval of the inaccessible SUDA PDF; local execution of all four README validators by senior; application/unit test suite; Cloudflare build-log diagnosis; canonical authority additions; database or deployment changes.

## 10. Next actions and owner involvement

1. **Owner action, one item:** open PR #3 Conversation, tap/click Cloudflare bot comment #7168400663 → **View logs**, and share only the first actual error/failure block. Do not share any token, key, cookie, credential or private environment value. Senior will then determine whether the failure is build configuration, source baseline or provider-side.
2. Senior-led: recover the original historical 214-authority parser/family crosswalk and reconcile it with the separate 268 identity, 145 P4 host and 62 reconstructed assignment populations.
3. Continue official-source discovery beyond the 53 department index entries, keeping boards, commissions, corporations, societies, universities and local bodies as separate denominators; keep central-government employers/portals serving WB as a separate lane pending owner scope decision.
4. Develop the official competitive-exam inventory and syllabus-source crosswalk as separate evidence-backed workstreams.
5. Do not start M6 until M5 has passed all owner-approved acceptance gates.

**Handover:** A new senior agent should verify the live development branch HEAD, read the current project-control files plus this report and the latest 2–3 reports, inspect PR #1 status, and continue from `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae` only if that is still the live branch HEAD.


## Post-commit read-back correction — 2026-11-26

A final read-back of the first senior project-control synchronization found that the control-record commit had been constructed from the pre-overlay tree snapshot. It therefore unintentionally restored the three J-SOURCE-001 paths to the junior's pre-senior-overlay contents, even though the review record described the senior corrections. This was caught before closing the session. A corrective commit restores the exact reviewed senior-overlay versions of the CSV, README and JUNIOR_TASKS, while retaining the project-control/archive updates. This correction is recorded explicitly so no handover treats the temporary intermediate tree as authoritative. Corrective restoration commit: `38a94c3c42389472e7326114a83caf5cae0df329`. A fresh remote read-back confirmed the development branch pointed to that SHA, the three task files had the expected reviewed blobs, and the project-control records, blocker, decision and archive index were still present.
