# SESSION-2026-11-25-04 — Senior independent review of J-SOURCE-001

- **Date:** 2026-11-25
- **Role:** Senior Project Controller / architect / independent reviewer
- **Milestone:** M5 recovery — official source discovery
- **Repository:** `eduapexia-hub/apexia`
- **Development branch:** `jobs/m5-primary-recovery`
- **Verified review starting SHA:** `ca71f78c3b49da2f2d092758afaf9aa3812ad66b`
- **Junior PR:** [#3 — J-SOURCE-001](https://github.com/eduapexia-hub/apexia/pull/3)
- **Junior branch/head:** `work/junior-m5-J-SOURCE-001@d8d81ca330b8fc705f9474f4cbaf44aaf2969b8a`
- **PR base:** `jobs/m5-primary-recovery@ca71f78c3b49da2f2d092758afaf9aa3812ad66b`
- **PR state at review:** OPEN / UNMERGED
- **Senior outcome:** **REWORK_REQUIRED — NOT ACCEPTED**

## 1. Scope and materials reviewed

The owner requested independent senior review of J-SOURCE-001 and a recorded ACCEPTED or REWORK_REQUIRED decision.

Reviewed PR #3 metadata, exact base/head SHA and changed-file patches; the full CSV and README; the task packet; the 268-row authority corpus at the assigned base SHA; project-control gates; and targeted official source routes for high-impact identity/recruitment claims.

## 2. Repository, scope and structural validation

PR #3 is based on `jobs/m5-primary-recovery@ca71f78c3b49da2f2d092758afaf9aa3812ad66b`. It changes exactly the three allowed files:
1. `docs/project-control/JUNIOR_TASKS.md`
2. `docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv`
3. `docs/project-control/evidence/J-SOURCE-001/README.md`

No canonical data, application code, parser/reader, architecture, database, migration or deployment file appears in the PR.

Independent CSV parsing confirmed 53 data rows, exact 18-column header, every row 18 fields, zero duplicate identical rows, allowed enum values, and a capture date on all 53 rows (`2026-11-25`). **Structural CSV validation: PASS.** This does not establish factual correctness, source completeness or acceptance.

The junior reports `python3 validate_csv.py`; that validator was not among the PR's three changed files and its repository path was not identified. The corrected submission must provide an independently reproducible validation command/output within the allowed README/CSV scope.

## 3. Material findings requiring correction

### 3.1 Chief Electoral Officer is a false NO_MATCH

The base `public/data/jobs/authorities.json` (268 rows) at `ca71f78c3b49da2f2d092758afaf9aa3812ad66b` includes:
- `wbceo-in` — exact name **Chief Electoral Officer, West Bengal**, host `wbceo.in`;
- `ceowestbengal-wb-gov-in` — distinct application-portal record, host `ceowestbengal.wb.gov.in`.

Current office destinations are also surfaced at https://ceowestbengal.wb.gov.in/ and https://wbceo.in/WB-CEO/. The older IGOD `ceowestbengal.nic.in` host having a “Site Moved” archive capture does not make the office absent from the corpus. Reclassify it as a name/identity match and preserve the stale directory host issue separately. Recompute `NO_MATCH` and “six genuine gaps”.

### 3.2 Recruitment roles and issuing-body ownership are not consistently adjudicated

- **MEELS:** `PUBLISHES_RECRUITMENT_NOTICE` is inferred only from an “Advertisements” section. Reviewed content includes literacy programmes, essay competitions, scholarships and education applications, not staff recruitment. Unless a staff recruitment notice is evidenced, use `NO_EVIDENCE_IN_REVIEWED_PATHS`. Route: https://meels.wb.gov.in/advertisements/.
- **Transport:** The cited contractual-engagement notice is for posts under **WBTIDCL**, a separate corporation under the Transport Department, and the deadline was 30 July 2021. This is not proof of direct Transport Department recruitment. If retained, identify WBTIDCL as issuer/employer, classify the department's relationship as publication rather than direct recruitment, mark it historical/closed and link the exact notice: https://transport.wb.gov.in/notice-inviting-applications-for-contractual-engagement-in-different-posts-positions-under-wbtidc/.
- **Panchayat and Rural Development:** examples refer to WBSRLM, a separate society under the department. Distinguish the Department and society and identify issuer/employer. Do not call it direct Department recruitment without evidence that the Department itself is the recruiting employer.
- **Health and Family Welfare:** preserve the exact HR route and identify the issuer/employer for each example: https://hr.wbhealth.gov.in/.
- **Information and Cultural Affairs:** the cited examples appear on the specific Department notice route, not only the homepage: https://icad.wb.gov.in/notice.php.
- **Urban Development and Municipal Affairs:** identify the issuing/employing body for the Namaste Manager notice before calling it direct Department recruitment: https://www.wburbanservices.gov.in/upload_file/recruitment/.

Where issuer/employer cannot be established, use `ROLE_UNVERIFIED`. A link to an external society/corporation does not make the parent department the employer.

### 3.3 Unreviewed/blocked rows have incorrect role semantics

Rows use `NO_EVIDENCE_IN_REVIEWED_PATHS` despite no department page having been reviewed: no-hyperlink entries; generic WB portal-description pages; unavailable pages with no usable live/archive content; archive wrapper stubs; and the CEO “Site Moved” page. Use `ROLE_UNVERIFIED` where no department recruitment surface was reviewed, and keep `BLOCKED`/`UNVERIFIED` evidence status separate from the role.

### 3.4 Archive replay URL is not the department's canonical URL

Many rows put a Wayback replay URL under `web.archive.org` in `observed_canonical_url`, while `observed_host` records the original host. Put the observed official department origin/canonical URL in `observed_canonical_url`; preserve the exact archive replay URL and timestamp in `reviewed_paths` or another existing evidence field.

### 3.5 WB department-index arithmetic and crosswalk do not reconcile

The README reports index A=49 and B=54. Its five IGOD rows with no counterpart in A and one with no counterpart in B do not by themselves reconcile the five-row difference once one-to-many splits/merges and aliases are considered. Food Processing Industries and Horticulture is called “A only” and “B only” while elsewhere stated to occur in both indexes but not IGOD/corpus.

Provide a non-duplicating row-level crosswalk counting exact common entries, aliases, genuine merged/split relationships, A-only, B-only, IGOD entries with no counterpart, and one-to-many relationships without double-counting. Distinguish three genuine splits/merges (higher education/science; planning/programme monitoring; power/non-conventional energy) from the P&AR/e-Governance label/scope difference. Place Food Processing Industries and Horticulture in the correct bucket(s) for both WB lists.

### 3.6 BLOCKED narrative contradicts the CSV

The README's “17 unreachable and unarchived” list includes Agriculture despite its dated archive capture and `PARTIALLY_VERIFIED`; it includes CEO despite an archived “Site Moved” page and `PARTIALLY_VERIFIED`; it omits the two no-hyperlink entries that occur in the 17 CSV BLOCKED rows.

Reconcile the narrative to the 17 BLOCKED CSV rows:
- 9 entries with no usable live/archive department content;
- 1 HTTP 403 (Animal Resources Development);
- 5 links to WB portal-description pages, not a department website;
- 2 entries with no directory hyperlink.

Keep the two archive wrapper stubs `UNVERIFIED`, the CEO “Site Moved” capture separate, and Agriculture's archive capture separate. Do not state that all 17 are TLS failures.

### 3.7 Minorities Affairs archived injection is historical, not verified live

The evidence is an Internet Archive capture dated **2024-06-09** of `wbminorityaffairs.gov.in` containing injected gambling text. The live host was not reached, so current live status/remediation is unknown. State that the 2024 archive capture contains injected text and current live status is unverified. Do not say the live official site is currently serving spam or that current defacement is proven. Preserve the archive URL/date and do not use that capture as recruitment evidence.

## 4. Official source spot-checks

Targeted official routes reviewed:
- CID notice board: https://cid.wb.gov.in/notice
- MEELS advertisements: https://meels.wb.gov.in/advertisements/
- Transport Department notice for WBTIDCL: https://transport.wb.gov.in/notice-inviting-applications-for-contractual-engagement-in-different-posts-positions-under-wbtidc/
- WBTIDCL: https://www.wbtidcl.com/
- Health HR portal: https://hr.wbhealth.gov.in/
- I&CA notice page: https://icad.wb.gov.in/notice.php
- Urban Services recruitment route: https://www.wburbanservices.gov.in/upload_file/recruitment/
- CEO office: https://ceowestbengal.wb.gov.in/ and https://wbceo.in/WB-CEO/

These spot-checks do not amount to a full 53-site refresh or exhaustive recruitment-route survey.

## 5. Decisions and communication

Senior decision: **REWORK_REQUIRED — NOT ACCEPTED**. PR #3 remains OPEN / UNMERGED. Detailed corrections were posted as PR comment https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7168780934.

The GitHub formal `REQUEST_CHANGES` review submission was rejected by the API because the connected repository author cannot request changes on its own PR. The decision is preserved in the PR conversation and project-control records. No merge action was taken.

Rework remains within the same three paths. No canonical authority/exam/syllabus, app, architecture, parser/reader, DB, migration, security or deployment change is authorised.

## 6. Tests and limitations

- Independent CSV structural parser: PASS.
- No application tests run; no application code changed.
- No complete live row-by-row audit of all 53 sites performed by the senior.
- No current live remediation check for the archived Minorities Affairs snapshot.
- No canonical authority/role adjudication or data mutation made.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.

## 7. Next actions

1. Junior corrects the CSV and README within the three allowed paths.
2. Junior supplies reproducible CSV validation command/output and updates task status only to `SUBMITTED`.
3. Senior re-fetches PR metadata/diff and exact base/head; repeats structural validation; checks corrected index crosswalk counts and samples recruitment roles, aliases and disputed identities.
4. Only the senior may set ACCEPTED after the evidence and definition-of-done pass. Corrected submission is not acceptance.

## 8. Fresh-agent handover

Read the project-control README, current-state, roadmap, work register, blockers, decisions, junior task packet, acceptance gates, evidence index, session log and latest reports. PR #3 is OPEN / UNMERGED and marked REWORK_REQUIRED; do not merge it. Keep the original three-file allowlist and do not change canonical authority/exam/syllabus data. Repeat independent review after correction. M5 is not accepted; M6 remains closed.
