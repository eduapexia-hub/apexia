# Senior Review — J-SOURCE-003: IGOD Statutory / Autonomous Bodies

**Disposition:** ACCEPTED WITH QUALIFICATIONS  
**Review date:** 2026-11-26 (Asia/Kolkata)  
**PR:** [#5](https://github.com/eduapexia-hub/apexia/pull/5)  
**Junior branch/head:** `work/junior-m5-J-SOURCE-003` @ `ce08d9326e0c5654d41ce9b4e6109ac0bec96e70`  
**Assigned start SHA:** `6278e65f4ea61181cd89db4b814994b060aa8af4`  
**PR base SHA:** `758463b532968362398e862b6e4d6033641a2dd2`  
**Merge commit:** `56d85cd127a41dfea307d94be6c065db01cd7056`

## 1. Acceptance boundary

The senior accepts the bounded 18-entry IGOD West Bengal Statutory / Autonomous Bodies category (E051) submission. PR #5 was merged using the standard GitHub merge operation. The original junior CSV, captures, manifest and report remain the immutable submission snapshot.

This acceptance does **not** establish source-universe completeness, canonical host/family assignments, complete recruitment roles, competitive-exam conducting responsibility, reader coverage, pagination completeness, classifier accuracy, persistence or M5 acceptance.

## 2. Scope and repository integrity

PR #5 changed 12 paths, all under `docs/project-control/evidence/J-SOURCE-003/` and `docs/project-control/session-reports/`. No canonical authority/exam data, application code, reader/parser, shared contract, database, migration, secret or production configuration changed.

The development branch was verified at `758463b532968362398e862b6e4d6033641a2dd2` before merge. PR #5 was OPEN, unmerged and mergeable. Senior review comment: [#7189554354](https://github.com/eduapexia-hub/apexia/pull/5#issuecomment-7189554354). Merge succeeded at `56d85cd127a41dfea307d94be6c065db01cd7056`; the live development ref was read back at that SHA. PR #1 remains OPEN / UNMERGED; audit branch head remains `55924701ece555411c59841dba9770cd59bc0558`.

Cloudflare reported a successful branch preview for junior head `ce08d932...`. No status checks were returned for merge commit `56d85cd...`; no post-merge build or production deployment is claimed.

## 3. Independent structural and integrity validation

| Check | Result |
|---|---|
| IGOD direct-result denominator | 18 |
| CSV schema | Exact expected 18-column header/order |
| CSV records / row widths | 18 rows; every row has 18 fields |
| Unique directory names | 18 |
| Identity matches | 4 EXACT, 1 POSSIBLE, 13 NO_MATCH |
| Recruitment roles | 1 DIRECT_RECRUITMENT, 3 PUBLISHES_RECRUITMENT_NOTICE, 1 NO_EVIDENCE_IN_REVIEWED_PATHS, 13 ROLE_UNVERIFIED |
| Evidence states | 3 VERIFIED, 2 PARTIALLY_VERIFIED, 13 UNVERIFIED |
| Manifest | 23 records; 18 directory entries |
| Capture hashes | All 9 SHA-256 references match committed file contents |

One capture path is referenced twice in the manifest and resolves to the same committed bytes/hash. Original outcome counts reconcile to 5 successful fetches, 12 fetch-tool errors and 1 no-link. The 268-row `public/data/jobs/authorities.json` snapshot was independently fetched; all five referenced corpus slugs exist. No canonical row was added or changed. No application tests were run because the PR changed no application code.

## 4. Senior identity adjudications

### NKDA

The first-party site reached from the directory redirect, `https://nkdamar.org/`, explicitly identifies itself as “NEW TOWN KOLKATA DEVELOPMENT AUTHORITY WEST BENGAL”. The IGOD label and corpus candidate `newtown-kolkata-development-authority` therefore refer to the same named authority; the difference is spacing, not evidence of a different entity.

**Senior adjudication:** treat the existing corpus candidate as the same identity for future B2 reconciliation. This does not assign a canonical host, source family or authorize a canonical edit. The junior CSV remains unchanged.

### Four exact matches

The four junior EXACT matches were checked against the 268-row corpus:
- Asansol Durgapur Development Authority — `asansol-durgapur-development-authority`;
- Kolkata Metropolitan Development Authority — `kmda-wb-gov-in`;
- Kolkata Police — `kolkatapolice-gov-in`;
- West Bengal Police — `wbpolice-gov-in`.

NO_MATCH means only that no exact name/host/explicit alias match was established against the assigned corpus snapshot. It is not a non-existence or no-recruitment claim.

## 5. Senior follow-up on the 12 fetch-tool errors

The original 12 destination failures remain unchanged in the junior manifest. A failed tool request is not proof of an origin HTTP 500, absent page or absent recruitment activity. Separate senior browser/search checks on 2026-11-26 recovered the following first-party route evidence:

| Entry | Official source and observation | Qualification |
|---|---|---|
| Jalpaiguri Police | https://jalpaiguripolice.wb.gov.in/ lists “Employment (Contractual Basis) Notice No. 02/2026” dated 19.11.2026 | Linked PDF returned 403; publisher evidence only, no PDF-content claim |
| Barasat Police District | https://barasatpolice.wb.gov.in/Notices lists “Publication of Recruitment Notice” dated 07-01-2026 | Linked PDF timed out; post/employer details unverified |
| Bidhannagar City Police | https://bidhannagarcitypolice.gov.in/orders.php indexed page lists employment/publication of five Senior Legal Consultants | Direct page open returned 502; partial route lead |
| Murshidabad Police | https://murshidabadpolice.wb.gov.in/ indexed page lists engagement of three Senior Legal Consultants and a selection order | Direct page open timed out; partial route lead |
| KMDA | https://kmda.wb.gov.in/ indexed homepage lists recruitment notices for SMCG WB and WBSPMG | KMDA is a publisher in the inspected surface; named employers are SMCG/WBSPMG, not proof of direct KMDA hiring |
| West Bengal Police | https://wbpolice.gov.in/wbp/common/WBP_RecruitmentNew.aspx shows WBP and Kolkata Police recruitment notices | Some processes are issued/managed by WBPRB; publisher and examining authority must remain distinct; direct open timed out |
| Kolkata Police | https://kolkatapolice.gov.in/wp-content/uploads/2024/04/RTI_22042024.pdf states recruitment information is available on the site; https://kolkatapolice.gov.in/wp-content/uploads/2024/09/Employment_Notice_02092024.pdf is a 2024 Group-C employment notice | Historical evidence; direct homepage open timed out; not a current vacancy |
| Purba Medinipur Police | https://www.purbamedinipurpolice.gov.in/ lists recruitment notices; senior opened https://purbamedinipurpolice.ams3.digitaloceanspaces.com/2026/06/Memo-No.-3348-2.pdf | PDF identifies the SP Office/District Police selection committee and contractual Karmabandhu engagement; file is hosted off-origin on DigitalOcean |
| ADDA | https://addaonline.in/ and https://addaonline.in/memo-no-addadgpestt1102199302025495-dated-13-04-2025/ | First-party 13.04.2025 notice for two Junior Assistant Planners, interview scheduled 30.04.2025; historical direct recruitment. Fresh senior view did not reproduce the junior's spam-like material; preserve earlier concern as time-bounded |
| IPGME&R | https://ipgmer.gov.in/notice_tender | First-party notice route contains advertisements, applications and interview results |
| M. R. Bangur Hospital | https://mrbangurhospital.org/notice.php | First-party notice register contains Recruitment category and an August 2026 Senior Resident advertisement |
| NKDA | https://nkdamar.org/ | First-party identity is explicit; inspected homepage did not establish a recruitment role |

Additional boundaries:
- Bankura-hosted PDF surfaced in search is issued by the District Recruitment Committee & District Judge, Bankura; it is not evidence of recruitment by Bankura District Police.
- Kolkata Traffic Police homepage https://kolkatatrafficpolice.gov.in/ was opened; reviewed content showed traffic information/orders/tenders, not a verified recruitment route. This limited review is not an absence claim.
- Purulia District Police and Service Record Monitoring System remain unresolved.
- Veterinary Council is an unlinked IGOD card. No guessed URL or similarly named veterinary association/federation is substituted.
- WBSCHE notification page https://wbsche.wb.gov.in/notification was opened; two general notification entries were visible, not a recruitment route. No absence claim is made.

These senior checks are browser/search observations, not byte-for-byte raw captures and were not retroactively added to the junior manifest. Original fetch errors remain preserved.

## 6. Capture chronology and provenance

The junior report/manifest use 2026-11-24 while disclosing that the sandbox clock returned 2026-11-26 and exact fetch times were unavailable. Senior cannot reconstruct the precise capture time from Git commit timestamps. The discrepancy remains unresolved; no timestamp is invented.

The junior retained rendered page text in JSON, not byte-for-byte raw HTML. Local TLS-verified retrieval failed with a certificate-chain error; no TLS bypass, proxy or aggressive retry was used. Senior follow-up observations are separately dated 2026-11-26 and their browser/search method is disclosed.

## 7. Final qualifications and next actions

1. Preserve the junior CSV, captures, manifest and report as the original submission snapshot.
2. Use this file as the controlling senior supplement for NKDA identity and additional route observations.
3. Do not convert remaining tool errors into negative findings.
4. Do not change canonical authority data, source-family assignments, exam-conducting roles or reader profiles from this batch.
5. Continue B1 discovery; this 18-entry category is only one source population.
6. B0 remains BLOCKED: recover the original 214-authority crosswalk/sanitized Git bundle or obtain explicit owner approval for a replacement method. Keep 268, 145 and 62 distinct.
7. B2–B8 retain their previously recorded statuses. This acceptance does not imply M5 acceptance or M6 authorisation.

**Senior conclusion:** ACCEPTED_WITH_QUALIFICATIONS for the bounded 18-entry E051 submission. No junior rework is requested. No further junior assignment is issued under the owner's current direction.
