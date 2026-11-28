# Junior Task Register and Operating Protocol

**Authority:** Senior Project Controller only.  
**Single source of truth:** This file.  
**Last updated:** 2026-11-26.

A task in this file is the only authority for junior execution. A chat prompt may point to the task but must not silently expand it.

## Operating rules

1. The junior must read the current master protocol and the complete task packet below.
2. The junior must verify the repository, branch, starting SHA and working tree before editing.
3. The junior works only on the explicit allowlisted paths and bounded records. No self-assigned work.
4. The junior may gather evidence and prepare a proposed register, but must not adjudicate canonical identity, change source-family mapping, alter authority/exam/syllabus canonical data, change architecture, create migrations, deploy or merge.
5. If the task requires a protected path or consequential action, stop and escalate to the senior.
6. A junior submission is not acceptance. Only the senior may mark ACCEPTED, REJECTED or CANCELLED.
7. Use a separate branch for each task. No concurrent overlapping edits.
8. Every factual row must retain its official source and exact supporting evidence. Unknowns stay unknown.
9. The junior updates its status only to SUBMITTED and supplies the required report.
10. The senior independently checks the diff, sources, samples, tests and provenance, then accepts or requires rework.

## Status lifecycle

`PROPOSED → READY → IN_PROGRESS → SUBMITTED → SENIOR_REVIEW → ACCEPTED`

Other statuses: `BLOCKED`, `REWORK_REQUIRED`, `REJECTED`, `CANCELLED`, `DEFERRED`.

Only the senior may set `ACCEPTED`, `REJECTED` or `CANCELLED`.

## Task packet — J-SOURCE-001

### Identity and control

- **Task ID:** J-SOURCE-001
- **Title:** West Bengal State Departments — official website and recruitment-route discovery
- **Assigned junior:** Owner-selected junior agent/session (identity to be recorded when started)
- **Senior owner/reviewer:** Apexia Senior Project Controller
- **Priority:** P0 — removes uncertainty in the official source universe
- **Status:** ACCEPTED WITH QUALIFICATIONS (senior review 2026-11-26; bounded research register only). PR #3 is CLOSED / MERGED at `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`. The Cloudflare Pages build failure is tracked separately under PC-B-008. This acceptance does not approve canonical authority additions, claim source-universe completeness, or accept M5.

**Senior review (second review, 2026-11-25) — recorded verbatim:** REWORK_REQUIRED — second senior independent review of PR #3 on 2026-11-25. Reviewed head `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7` against `jobs/m5-primary-recovery@0239c14c597f840345b99c860277a2b4395ecb97`. First-round corrections substantially pass, but Food Processing corpus claim, incomplete exact-row A↔B crosswalk, insufficient evidence for several ALIAS classifications, and stale PR description require correction. See review comment [#7170111227](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7170111227). NOT ACCEPTED; PR #3 must remain unmerged.
- **Created:** 2026-11-25
- **Background:** Audit finding F-021 and risk R-001; the current 268 authority file is an identity corpus, not an exhaustive source directory. Official directory pages provide discovery leads but not final source completeness or recruitment-role proof.

### Objective

Produce a source-backed reconciliation of the 53 West Bengal department entries currently shown in the Integrated Government Online Directory (IGOD) department index against both West Bengal Government portal department indexes and the current 268-row authority identity corpus. For each directory entry, verify the linked official website and inspect only the visible official recruitment/career/jobs/notice paths needed to establish whether a recruitment route is evident.

This is a bounded research register, not a decision to change the public authority catalogue.

### Starting sources

1. IGOD West Bengal Departments: https://igod.gov.in/sg/WB/E003/organizations (preflight on 2026-11-25 surfaced 53 results; independently reproduce the count from the actual page and record the exact count/date).
2. West Bengal Government department index: https://wb.gov.in/government-departments.aspx
3. West Bengal Government alternate department index: https://wb.gov.in/government-departments-page.aspx
4. Current authority identity data at `public/data/jobs/authorities.json` and `public/data/jobs/authorities.csv`.
5. F1 role registers: `docs/f1/conducts_only.csv`, `docs/f1/publishes_only.csv`, and `docs/f1/F1_VERIFICATION.md`.

The WB portal pages may disagree with IGOD or with each other. Record the difference; do not choose one by majority or silently omit entries.

### Exact starting repository state

- **Repository:** `eduapexia-hub/apexia`
- **Base branch:** `jobs/m5-primary-recovery`
- **Execution starting SHA:** Supplied in the senior-issued J-SOURCE-001 execution prompt after the latest documentation-only control synchronization is committed and the live branch HEAD is reverified.
- **Required working branch:** `work/junior-m5-J-SOURCE-001`
- **Base rule:** Create this branch from the exact SHA in the senior prompt. Before editing, independently confirm that the live development branch still points to that SHA. If it has moved or differs, stop and ask the senior for a refreshed base; do not start from a stale or guessed SHA.
- **Control record access:** Use the merged `docs/project-control/JUNIOR_TASKS.md` from the development branch. If it is not present, the task is not READY.

### Permitted output paths — only

1. `docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv`
2. `docs/project-control/evidence/J-SOURCE-001/README.md`
3. `docs/project-control/JUNIOR_TASKS.md` — only the status/last-updated/submission-reference fields for J-SOURCE-001 may be updated to `IN_PROGRESS` or `SUBMITTED`; do not rewrite other tasks or protocol text.

No other file may be changed.

### Protected / prohibited areas

Do not edit:
- `public/data/jobs/authorities.json`, `authorities.csv`, `exams.json`, `exams.csv`, `relations.json`, generated `public/jobs/**`, or any canonical data.
- `docs/m5/**`, `docs/f1/**`, the independent audit branch/dossier, reader/parser code, shared contracts, build scripts, styles, or database files.
- Any other task's output.
- Secrets, environment files, production data or infrastructure.

Do not assign parser families, certify a reader, create an exam record, alter the 28/240 split or claim source-universe completeness.

### Required research method

1. Record capture/check date and time in Asia/Kolkata.
2. Reproduce the 53-entry count from the IGOD page; if page access fails, record BLOCKED rather than copying an unverified snippet.
3. Extract each department label and the directory-provided official website link. Record the exact page and link destination.
4. Compare the two WB Government portal department indexes. Record entries unique to each, aliases/name variations, combined/split departments and duplicates.
5. Visit each linked organisation's official website, within a reasonable page-depth limit. Inspect only first-party navigation/pages clearly labelled Recruitment, Careers, Jobs, Vacancy, Employment, Notice, Advertisement or equivalent. Record exact route URL and the specific page text supporting the finding.
6. Match the organisation to `authorities.json` by exact name, known alias or official host. Record exact matched slug when clear. Mark possible/ambiguous/no match where not clear; never invent a slug.
7. Distinguish the organisation's role:
   - conducts a competitive examination;
   - directly recruits / issues its own recruitment notice;
   - publishes notices issued by another body;
   - accepts applications only / vendor portal;
   - no recruitment evidence in reviewed pages;
   - role unverified.
   
   Only assign a role when the first-party page explicitly supports it. A general department page or ordinary circulars do not prove it conducts a competitive exam.
8. Do not infer that an organisation has no recruitment just because no recruitment page is found within the bounded review. Use `NO_EVIDENCE_IN_REVIEWED_PATHS` and record which paths were checked.
9. Preserve separate source-directory membership, official website and recruitment route. Do not collapse alternate sites or shared hosts.
10. Record conflicts, inaccessible pages, redirects, stale links, non-government third-party links, robots/access blocks and uncertainty. No aggressive crawling, bypassing access controls, form submissions or use of credentials.

### CSV schema

Use exactly these columns, in this order:

`directory_source,directory_category,directory_entry_name,directory_entry_url,listed_official_site_url,observed_canonical_url,observed_host,authority_slug_match,match_type,official_recruitment_route_url,observed_role,evidence_status,evidence_capture_date,evidence_page_or_section,evidence_excerpt,reviewed_paths,unresolved_issue,reviewer_notes`

Allowed `match_type`: `EXACT`, `ALIAS`, `POSSIBLE`, `NO_MATCH`, `AMBIGUOUS`.

Allowed `observed_role`: `CONDUCTS_COMPETITIVE_EXAM`, `DIRECT_RECRUITMENT`, `PUBLISHES_RECRUITMENT_NOTICE`, `APPLICATION_HOST_ONLY`, `NO_EVIDENCE_IN_REVIEWED_PATHS`, `ROLE_UNVERIFIED`. Do not use more than one role per row; use notes and separate source rows when the roles genuinely differ.

Allowed `evidence_status`: `VERIFIED`, `PARTIALLY_VERIFIED`, `UNVERIFIED`, `CONTRADICTED`, `BLOCKED`, `NOT_APPLICABLE`.

One row per IGOD department directory entry. Preserve separate WB portal-only entries and split/combined aliases as additional rows with their own directory source. Do not silently remove duplicates.

### Validation and deliverables

- CSV must parse as RFC 4180; header exactly matches the schema; no duplicate identical rows.
- Reconcile the recorded directory row counts: IGOD total, WB index A total, WB index B total, common entries, unique entries and ambiguous name matches.
- Include a README describing methods, exact URLs checked, counts, limits, unvisited sites, inaccessible pages and conflicts. Cite page names, dates, URLs, and record paths.
- Provide a concise list of candidate matches to the existing authority rows, but do not edit the authority data.
- Run and report a CSV structural validation command (for example Python's `csv` module). Do not claim official completeness from this limited department-only task.
- Commit on the required task branch and submit the exact commit SHA plus PR link if created.

### Definition of done

- Every IGOD department entry is represented, including duplicate/ambiguous/unlinked entries.
- Both WB Government department indexes are compared row by row.
- Every linked official site has a documented checked/restricted/unvisited state.
- Any observed recruitment path has the exact route URL and supporting page text.
- Every match to the 268-row corpus is explicit or unresolved.
- No protected files or canonical data changed.
- Tests/validation and limitations are reported.
- J-SOURCE-001 status is updated only to SUBMITTED.

### Escalation

Stop and message the senior if:
- the official index cannot be accessed or the 53 count cannot be reproduced;
- the site redirects to a suspicious, vendor or third-party domain;
- different official sources conflict about whether a body exists or owns the recruitment route;
- a new canonical authority or slug needs to be created;
- a schema, parser, route or source-family decision is required;
- a protected path would need editing;
- work would exceed the bounded department set.

### Required submission report

1. Task ID and outcome.
2. Starting branch/SHA and resulting commit SHA.
3. Branch and PR link.
4. Exact changed files.
5. Official source URLs with check/capture dates.
6. Number of directory entries, distinct sites and role dispositions.
7. Tests/validation exact commands and results.
8. Missing/unvisited/inaccessible/ambiguous cases.
9. Confirmation that no protected file or canonical dataset changed.
10. Recommended senior review checklist.

**Senior review:** REWORK_REQUIRED — 2026-11-25. PR #3 remains OPEN / UNMERGED and must not be merged. Required corrections are recorded in the senior PR comment [#7168780934](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7168780934).

The junior must correct the false Chief Electoral Officer NO_MATCH; recruitment issuer/role classifications (MEELS, Transport/WBTIDCL, P&RD/WBSRLM, and exact employer/issuer for Health, I&CA and UDMA); role states where no department page was actually reviewed; canonical-origin vs Internet Archive replay URLs; WB-index row-level arithmetic and Food Processing cross-listing; BLOCKED-row narrative; time-bounded Minorities Affairs archive wording; reproducible CSV validation; and exact first-party recruitment notice route pointers.

Keep the existing three-path allowlist. Do not change canonical authority/exam/syllabus files, application code, parsers/readers, architecture, database, migrations or deployment. Update the task to SUBMITTED only after the corrected deliverables are ready. Resubmission does not imply acceptance.

**Submission reference (second resubmission):** branch `work/junior-m5-J-SOURCE-001`. First submission `d8d81ca330b8fc705f9474f4cbaf44aaf2969b8a`; first resubmission `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7`; this second resubmission's evidence commit is `d16fee5fa4763f8f6d345b4d8bf6bc7df1074602`; the current branch head is whatever PR #3 reports. Evidence folder `docs/project-control/evidence/J-SOURCE-001/` (README revision 3, §0 change log lists the 23 junior corrections and the senior adjudication overlay). The corrections required by PR #3 comments #7168780934 and #7170111227 were applied and independently reviewed; the task is now accepted for bounded research-register purposes only. Resubmission and acceptance do not imply M5 acceptance.


**Senior review (third independent review, 2026-11-26) — ACCEPTED WITH QUALIFICATIONS:** Reviewed submitted head `a64cb23860363abd62a551e3d98867dd57876695` against `jobs/m5-primary-recovery@7ba45ffb681274c33c03ea5b232cf0dc980c4703`. Confirmed exactly three changed paths, 53 CSV rows × 18 columns, no duplicate rows, complete required field population except the two intentionally unlinked department URLs and four intentionally empty NO_MATCH slugs, valid HTTPS routes, no whitespace defects, no ellipses in evidence excerpts, and reproduced match/role/evidence counts. The 49-row WB A↔B table and its 36/9/3/1 arithmetic are present; Food Processing is correctly shown in both WB indexes, absent from IGOD, and already present in the 268-row corpus. The eight route rows are recorded with issuer distinctions and historical limits. Senior-side corrections were applied to CID temporal wording and S&T&BT issuer attribution; see revision-3 README §0 and the CSV notes. Residual limits remain explicit: four NO_MATCH candidates are not approved for canonical addition; two IGOD entries have no hyperlink; ten rows remain BLOCKED, three UNVERIFIED, Minorities Affairs remains time-bounded, Finance CDX evidence needs refresh, and the raw 60-capture local bundle is not included in the PR. This acceptance is for the bounded discovery register only, not the full source universe or M5. GitHub's Cloudflare Workers and Pages app reported a failed build for PR #3 (bot comment #7168400663); the senior did not bypass or suppress the check. PR #3 was merged normally at `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`; the unresolved build failure is tracked separately under PC-B-008.

## Task packet — J-SOURCE-002

### Identity and control
- **Task ID:** J-SOURCE-002
- **Title:** West Bengal IGOD Boards / Undertakings — official identity and recruitment-route discovery
- **Assigned junior:** Owner-selected junior session; identity to be recorded when started
- **Senior owner/reviewer:** Apexia Senior Project Controller
- **Priority:** P0 — continues B1 discovery beyond the accepted 53-department slice
- **Status:** ACCEPTED_WITH_QUALIFICATIONS — 2026-11-26
- **Working branch:** work/junior-m5-J-SOURCE-002
- **Exact starting SHA:** 8943cfb4f375066f7242d681bbcf06dee228958b (branch created from this SHA)
- **Dependencies:** PC-001 complete; independent of B0 recovery. Do not attempt B2 canonical adjudication.
- **Background:** J-SOURCE-001 was accepted only for its bounded 53-department register. IGOD's separate Boards / Undertakings directory surfaced 21 results in the senior's 2026-11-26 preflight. This task is evidence discovery only, not full source-universe acceptance.

### Objective and scope
Reopen the IGOD West Bengal Boards / Undertakings category, reproduce the live entry count and capture every directory entry and its exact linked official-site destination. Compare against the Corporations/Boards section of the WB Government directories page and the 268-row authority identity corpus. For each entry record identity match, route and recruitment role only where first-party evidence supports it. If the live count differs from 21, capture the complete live set and explain the delta. Do not force 21 entries to equal 21 unique authorities.

### Starting sources
1. IGOD — West Bengal Boards / Undertakings: https://igod.gov.in/sg/WB/E011/organizations
2. WB Government — Government Directories (Corporations/Boards section): https://wb.gov.in/government-directories.aspx
3. Existing corpus: public/data/jobs/authorities.json and authorities.csv at the task base SHA.
4. J-SOURCE-001 accepted department register: docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv and README (use for overlap checks only).
5. Current project-control source-of-truth and role definitions.

### Repository / branch rules
- Repository: eduapexia-hub/apexia
- Base branch: jobs/m5-primary-recovery
- Working branch: work/junior-m5-J-SOURCE-002 (already created from exact SHA 8943cfb4f375066f7242d681bbcf06dee228958b)
- Before editing, verify the task branch still points to that SHA. Read the latest task packet from the development branch. If either differs, stop and ask the senior for a refreshed base. Do not merge, force-push, rewrite history or deploy.

### Permitted output paths only
1. docs/project-control/evidence/J-SOURCE-002/BOARD_UNDERTAKING_DISCOVERY.csv
2. docs/project-control/evidence/J-SOURCE-002/README.md
3. docs/project-control/evidence/J-SOURCE-002/captures/** (material public HTML/JSON captures and one manifest containing URLs, status, capture time/method and SHA-256)
4. One dated junior report: docs/project-control/session-reports/SESSION-YYYY-MM-DD-NN-junior-J-SOURCE-002.md

Do not edit JUNIOR_TASKS.md, WORK_REGISTER.csv, session-reports/README.md or other project-control files on the task branch; the senior updates the authoritative queue and archive index during review. The junior must still report SUBMITTED with the required submission details.

### Protected / prohibited areas
Do not edit canonical authority/exam/relations data, generated public pages, docs/m5/**, docs/f1/**, docs/audits/**, reader/parser code, shared contracts, build configuration, styles, database files/migrations, another task's output, or any project-control record outside the allowlist. Do not edit J-SOURCE-001. Do not add/rename/delete canonical authorities, assign source families, certify readers, infer conducting roles, change the 28/240 split, or claim source-universe completeness. No secrets, credentials, login, forms, CAPTCHA bypass, proxies, TLS bypass, aggressive retries, or off-origin redirect bypass.

### Required research method
1. Record check/capture date and time in Asia/Kolkata. Reopen the IGOD page and reproduce the live count; capture all current directory labels and link destinations.
2. Inspect only the Corporations/Boards section of the WB Government directory; list exact overlaps, distinct entries and unresolved matches. Do not expand to unrelated categories.
3. Follow each IGOD-provided official link. Record original URL, redirect chain, final URL and host. Preserve www/non-www and alternate domains.
4. Match against the 268-row corpus only by exact name, explicit alias or evidenced host. Use exact slug only where supported; otherwise POSSIBLE, AMBIGUOUS or NO_MATCH.
5. Inspect a shallow set of first-party Careers/Recruitment/Jobs/Vacancies/Employment/Notice/Advertisement pages. Preserve route URLs and exact page excerpts. Search snippets or secondary sources may discover a route but cannot prove identity or recruitment role.
6. Distinguish CONDUCTS_COMPETITIVE_EXAM, DIRECT_RECRUITMENT, PUBLISHES_RECRUITMENT_NOTICE, APPLICATION_HOST_ONLY, NO_EVIDENCE_IN_REVIEWED_PATHS and ROLE_UNVERIFIED. Do not infer absence from a limited review.
7. Record inaccessible pages, robots blocks, timeouts, stale links, vendor redirects, aliases and uncertainty. Capture raw material pages and SHA-256 where feasible. Do not OCR PDFs or collect unnecessary personal data.

### CSV schema
Use exactly this 18-column J-SOURCE-001 schema in the same order:
directory_source,directory_category,directory_entry_name,directory_entry_url,listed_official_site_url,observed_canonical_url,observed_host,authority_slug_match,match_type,official_recruitment_route_url,observed_role,evidence_status,evidence_capture_date,evidence_page_or_section,evidence_excerpt,reviewed_paths,unresolved_issue,reviewer_notes

Allowed match_type: EXACT, ALIAS, POSSIBLE, NO_MATCH, AMBIGUOUS.
Allowed observed_role: CONDUCTS_COMPETITIVE_EXAM, DIRECT_RECRUITMENT, PUBLISHES_RECRUITMENT_NOTICE, APPLICATION_HOST_ONLY, NO_EVIDENCE_IN_REVIEWED_PATHS, ROLE_UNVERIFIED.
Allowed evidence_status: VERIFIED, PARTIALLY_VERIFIED, UNVERIFIED, CONTRADICTED, BLOCKED, NOT_APPLICABLE.
Use one row per IGOD directory entry. Put WB Government-only entries in a separate README table rather than mixing them into the IGOD denominator.

### Validation / definition of done
- Reproduce the current IGOD count; all listed IGOD entries represented exactly once.
- Directory captures, destination URLs, redirects, date/time and checksums are retained.
- WB Government Corporations/Boards cross-check has exact overlap/difference counts and ambiguity notes.
- CSV parses as RFC 4180, exact header/order, no duplicate identical rows, clear denominator and evidence state per row.
- Every identity match, route and role has first-party evidence or remains explicitly unresolved.
- README records methods, source URLs, counts, matches, roles, evidence status totals, inaccessible/unvisited cases and limitations.
- Run an exact CSV structural validation command and report result; no application tests are required because code changes are prohibited.
- Commit only allowlisted files on the task branch and open a PR to jobs/m5-primary-recovery; do not merge.
- Submit exact start/result SHAs, branch/PR, changed files, source URLs, capture hashes, validation, conflicts and a senior review checklist. Junior status cannot exceed SUBMITTED.

### Escalation
Stop and ask the senior if the directory count cannot be reproduced, a linked destination is vendor/third-party or ambiguous, official sources conflict about ownership, a new canonical slug is required, a source-family/parser decision is needed, or the task would exceed Boards / Undertakings.


### Senior review and acceptance — 2026-11-26
- **Final status:** ACCEPTED_WITH_QUALIFICATIONS for the bounded 21-entry IGOD Boards / Undertakings evidence batch.
- **PR:** [#4](https://github.com/eduapexia-hub/apexia/pull/4), merged at `ddfc33119c7bf4c5dc5d22316a4944a926067172`; junior head `ff782d6e5697e03a50f07d6ae75e19c516b416ee`.
- **Review record:** `docs/project-control/evidence/J-SOURCE-002/SENIOR_REVIEW.md` and the senior review comment on PR #4.
- **Acceptance boundary:** 21 direct IGOD entries, archived 18-link WB Corporations/Boards cross-check, destination attempts, three historical route findings and retained captures only. No source-universe completeness claim; B1 remains OPEN.
- **Qualifications:** WB directory snapshot is stale and its live page was unavailable; 11 direct capture attempts remain recorded as failures, not negative findings; WBKVIB PDF not opened; WBTC portal/corporation distinction retained; nested Sabooj Sathi excluded from direct denominator; capture/session date anchor remains unresolved.
- **Senior adjudication:** WBIDC and WBIIDC are distinct. The submitted WBIIDC AMBIGUOUS-to-corpus label is superseded by the senior NO_MATCH adjudication in SENIOR_REVIEW.md; the archived WB directory row remains internally conflicted (WBIIDC label / WBIDC URL).
- **No junior rework required.** No canonical data, source-family, reader, parser, application, database or deployment change was authorised.


## Task packet — J-SOURCE-003

### Identity and control
- **Task ID:** J-SOURCE-003
- **Title:** West Bengal IGOD Statutory / Autonomous Bodies — official identity and recruitment-route discovery
- **Assigned junior:** Owner-selected junior session; identity to be recorded when started
- **Senior owner/reviewer:** Apexia Senior Project Controller
- **Priority:** P0 — continues B1 official-source discovery into a distinct IGOD category
- **Status:** READY — 2026-11-26
- **Working branch:** `work/junior-m5-J-SOURCE-003`
- **Exact starting SHA:** `6278e65f4ea61181cd89db4b814994b060aa8af4` (branch created directly from this SHA)
- **Base branch:** `jobs/m5-primary-recovery`
- **Dependencies:** PC-001 complete; J-SOURCE-001 accepted with qualifications for 53 department entries; J-SOURCE-002 accepted with qualifications for 21 direct Boards / Undertakings entries. Independent of B0; do not attempt B2 canonical adjudication.

### Objective and scope
Reopen the IGOD West Bengal **Statutory / Autonomous Bodies** category at https://igod.gov.in/sg/WB/E051/organizations. The evidence index recorded 18 results as a discovery lead on 2026-11-26; reproduce the live count and capture every direct directory entry exactly once, including entries without a linked official-site destination. Follow each IGOD-provided link using safe public methods, inspect a shallow first-party recruitment/notice route where accessible, and compare identities against:
1. the 268-row `public/data/jobs/authorities.json` corpus at the exact task base;
2. the accepted J-SOURCE-001 53-row department register;
3. the accepted J-SOURCE-002 21-row Boards / Undertakings register and its senior review addendum.

This task is **only** the IGOD Statutory / Autonomous Bodies category. Do not re-open or re-audit J-SOURCE-001 or J-SOURCE-002. Use them only for overlap comparison and avoid duplicate work. Do not expand into WB Government directory categories, districts, municipalities, universities or other IGOD categories. Those require separate senior task packets.

### Starting sources
1. IGOD — West Bengal Statutory / Autonomous Bodies: https://igod.gov.in/sg/WB/E051/organizations
2. Authority identity corpus: `public/data/jobs/authorities.json` (268 rows at base SHA).
3. Accepted J-SOURCE-001: `docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv` and README.
4. Accepted J-SOURCE-002: `docs/project-control/evidence/J-SOURCE-002/BOARD_UNDERTAKING_DISCOVERY.csv`, README and `SENIOR_REVIEW.md`.
5. Current project-control source-of-truth, decisions and role definitions.

### Repository / branch rules
- Repository: `eduapexia-hub/apexia`
- Base branch: `jobs/m5-primary-recovery`
- Working branch: `work/junior-m5-J-SOURCE-003`
- Exact branch start SHA: `6278e65f4ea61181cd89db4b814994b060aa8af4`
- The branch was created from the exact SHA above. Verify repository, branch, SHA and working tree before editing. If the branch does not point to the exact SHA, stop and ask the senior for a refreshed packet.
- Do not merge, force-push, rewrite history, retarget the PR or deploy.
- Junior must not update the control centre, task register or session archive index; the senior owns those records.

### Permitted output paths only
1. `docs/project-control/evidence/J-SOURCE-003/STATUTORY_AUTONOMOUS_DISCOVERY.csv`
2. `docs/project-control/evidence/J-SOURCE-003/README.md`
3. `docs/project-control/evidence/J-SOURCE-003/captures/**` (material public HTML/JSON captures and one manifest containing URLs, status, capture time/method and SHA-256)
4. One dated junior report: `docs/project-control/session-reports/SESSION-YYYY-MM-DD-NN-junior-J-SOURCE-003.md`

No other paths are permitted.

### Protected / prohibited areas
Do not edit canonical authority/exam/relations data, `public/data/jobs/authorities.json`, `authorities.csv`, J-SOURCE-001, J-SOURCE-002, `docs/m5/**`, `docs/f1/**`, `docs/audits/**`, reader/parser code, shared contracts, build configuration, styles, database files/migrations, Cloudflare settings or other task outputs. Do not add, rename or delete canonical authorities; do not assign source families, reader profiles or parser families; do not change the 28/240 split; do not claim source-universe completeness. No secrets, credentials, login, forms, CAPTCHA bypass, proxies, TLS bypass, aggressive retries or off-origin redirect bypass.

### Required research method
1. Record date/time in Asia/Kolkata. Reopen the IGOD page and reproduce the live result count. Capture all direct card labels and exact linked destinations.
2. Use one row per direct IGOD result. Capture nested child entries separately; do not silently add descendants to the direct-card denominator.
3. Follow each IGOD-provided destination. Record original URL, redirect chain, final URL and host. Preserve www/non-www and alternate domains.
4. Compare against the 268-row corpus and the two accepted bounded registers only by exact name, explicit alias or evidenced host. Use EXACT, ALIAS, POSSIBLE, AMBIGUOUS or NO_MATCH; do not force a match from similar wording alone.
5. Inspect a shallow set of first-party Careers/Recruitment/Jobs/Vacancies/Employment/Notice/Advertisement pages. Preserve exact page URL and excerpt. Search snippets and secondary sources may discover a route but cannot prove identity or role.
6. Distinguish CONDUCTS_COMPETITIVE_EXAM, DIRECT_RECRUITMENT, PUBLISHES_RECRUITMENT_NOTICE, APPLICATION_HOST_ONLY, NO_EVIDENCE_IN_REVIEWED_PATHS and ROLE_UNVERIFIED. Do not infer absence from a limited review.
7. Keep recruitment roles separate from exam-conducting roles where one row can represent only one primary code; record supported secondary roles in README notes.
8. Record inaccessible pages, robots blocks, timeouts, stale links, vendor redirects, aliases and uncertainty. Capture raw material pages and SHA-256 where feasible. If a safe first-party retrieval fails, preserve the exact error; do not treat failure as negative evidence.
9. Do not retry the identical request repeatedly. Use only distinct safe methods that preserve normal TLS verification and access controls.

### CSV schema
Use exactly this 18-column schema, in this order:
`directory_source,directory_category,directory_entry_name,directory_entry_url,listed_official_site_url,observed_canonical_url,observed_host,authority_slug_match,match_type,official_recruitment_route_url,observed_role,evidence_status,evidence_capture_date,evidence_page_or_section,evidence_excerpt,reviewed_paths,unresolved_issue,reviewer_notes`

Allowed `match_type`: EXACT, ALIAS, POSSIBLE, NO_MATCH, AMBIGUOUS.  
Allowed `observed_role`: CONDUCTS_COMPETITIVE_EXAM, DIRECT_RECRUITMENT, PUBLISHES_RECRUITMENT_NOTICE, APPLICATION_HOST_ONLY, NO_EVIDENCE_IN_REVIEWED_PATHS, ROLE_UNVERIFIED.  
Allowed `evidence_status`: VERIFIED, PARTIALLY_VERIFIED, UNVERIFIED, CONTRADICTED, BLOCKED, NOT_APPLICABLE.

### Validation / definition of done
- Reproduce the live IGOD count; every direct result appears exactly once; nested children are separate.
- CSV parses as RFC 4180 with exact 18-column header/order, consistent row widths, no duplicate identical rows and valid enums.
- Every identity match, route and role has first-party evidence or remains explicitly unresolved.
- The three existing accepted source batches are used for overlap comparison only; do not rewrite them or claim they form a complete universe.
- Capture manifest includes source URL, final URL, method, timestamp, HTTP/error status, file path and SHA-256 where available.
- README records method, sources, denominator, comparison counts, role/evidence totals, inaccessible routes, unresolved conflicts and limitations.
- Run an exact offline CSV/manifest validation command and report its full output. No application tests are required because code changes are prohibited.
- Commit only allowlisted paths on the task branch and open a PR to `jobs/m5-primary-recovery`; do not merge.
- Submit exact start/result SHAs, branch/PR, changed files, source URLs, capture hashes, validation results, conflicts and a senior review checklist. Junior status cannot exceed SUBMITTED.

### Escalation
Stop and ask the senior if the live count cannot be reproduced, a destination is vendor/third-party or ambiguous, official sources conflict about ownership, a new canonical slug or family assignment appears necessary, or the task would exceed the Statutory / Autonomous Bodies category. Do not ask the owner to resolve routine technical questions; escalate to the senior.


## Senior review and acceptance — J-SOURCE-003 (2026-11-26)

- **Final status:** ACCEPTED_WITH_QUALIFICATIONS for the bounded 18-entry IGOD E051 Statutory / Autonomous Bodies evidence batch.
- **PR:** [#5](https://github.com/eduapexia-hub/apexia/pull/5), merged at `56d85cd127a41dfea307d94be6c065db01cd7056`; junior head `ce08d9326e0c5654d41ce9b4e6109ac0bec96e70`; assigned start `6278e65f4ea61181cd89db4b814994b060aa8af4`.
- **Senior review:** `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md`; senior disposition comment [#7189554354](https://github.com/eduapexia-hub/apexia/pull/5#issuecomment-7189554354).
- **Independent checks:** 18 rows × 18 columns; all 9 capture SHA-256 references match; 23 manifest records; 18 directory entries; all five referenced corpus slugs exist. No canonical data changes.
- **Qualifications:** 12 original destination fetch-tool errors remain unresolved/non-negative; Veterinary Council has no IGOD destination; exact capture time/date discrepancy remains disclosed; JSON captures are rendered text, not raw HTML. Senior follow-up sources and NKDA identity adjudication are recorded separately in `SENIOR_REVIEW.md`.
- **No junior rework requested.** Under the owner's current direction, the senior will own subsequent B0–B8 execution; no further junior assignment is to be issued unless the owner later changes this instruction.


## Task packet — B2-A

### Identity and control
- **Task ID:** B2-A
- **Title:** Session 49 recovery and complete B2 evidence inventory
- **Assigned junior:** Owner-selected junior agent/session; record the executing session in the submission report.
- **Senior owner/reviewer:** Apexia Senior Project Controller
- **Priority:** P0 — establishes a complete, traceable evidence baseline for the remaining B2 work.
- **Status:** ACCEPTED (with qualifications) — Senior Session 52, 2026-11-28. This accepts the B2-A task deliverable only; it does not accept B2 overall or M5.
- **Working branch:** `work/junior-b2-B2-A-session49-recovery-2026-11-28`
- **Exact starting SHA:** `4082994e6ff74843070c8aaf93f70b88eabf9327`
- **Base branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Integration target:** Existing PR #10 only. Do not open a separate B2 PR unless the senior explicitly directs it.
- **Dependencies:** Must read the complete `ApexJobMasterGPT.md`, the active B2 branch authority, current B2 records and Session 42–50 reports. B2-A is the first bounded junior work package; no prior B2-A acceptance is required.
- **Background:** Session 49 has partial artifacts, including `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.md`, a cumulative 44-row route-adjudication overlay, a five-test integrity suite and updated validation results. These must be recovered and verified before creating duplicate work. B2-A is inventory and recovery only; it does not adjudicate canonical identity or route decisions.

### Objective
Recover and verify the actual Session 49 work and produce a complete B2 requirement-to-evidence inventory and gap/blocker matrix. Establish what exists, where it exists, its provenance, what was actually validated, what remains missing or contradictory, and which later B2 work packages must address it. Do not re-perform already verified work without identifying a concrete gap.

### Required source material
1. The attached and/or Library copy of `ApexJobMasterGPT.md`; read the complete document, not a summary.
2. Current project-control records on this branch, including `BRANCH_AUTHORITY.md`, `JUNIOR_TASKS.md`, work register, current state, blockers, evidence index, session log/archive and roadmap.
3. Session reports 42–50 and their linked artefacts.
4. The Session 49 cumulative route overlay and associated integrity tests/validation outputs.
5. Existing B2 identity, family, route, source-review, technical-validation and runtime/deployment evidence.
6. PR #10 and its existing comments/description for provenance and context.
7. The canonical requirement and risk records relevant to B2, including R-001, R-002, R-003, R-005, R-010, R-011, R-022, G-02 and CF-M5-07.

### Repository and branch rules
- Repository: `eduapexia-hub/apexia`
- Verify the task branch exists and points to the exact starting SHA above before editing.
- Work only on `work/junior-b2-B2-A-session49-recovery-2026-11-28`.
- The senior branch and PR #10 remain the sole B2 integration path.
- Do not work from the old `work/junior-m5-J-SOURCE-003` checkout or any historical B2 predecessor.
- Do not merge, deploy, force-push, rewrite history, delete branches or alter PR #10.
- The junior must not update the task register, work register, current-state record, session index/archive, roadmap or senior-owned acceptance records. The senior will update those during review.

### Permitted output paths — only
1. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SESSION49_RECOVERY_REPORT.md`
2. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_REQUIREMENT_EVIDENCE_INVENTORY.csv`
3. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_GAP_BLOCKER_MATRIX.csv`
4. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/EVIDENCE_INTEGRITY_REPORT.md`
5. One dated junior report: `docs/project-control/session-reports/SESSION-2026-11-28-51-junior-B2-A.md`

No other paths may be changed. If an existing source file needs correction, report the exact issue and proposed correction to the senior; do not edit it in this task.

### Required investigation method
1. Verify the task branch, exact starting SHA, clean working tree and task packet before editing.
2. Read the attached/Library master prompt and all required project-control records. Locate the master file in the available attachment/Library material and read it in full; do not stop after a failed path guess. If the attachment is not visible in the junior workspace, search the supplied Library/attachment index by the exact filename `ApexJobMasterGPT.md`, then record the resolved path and version in the report.
3. Reconstruct Session 49 from actual files, Git history, commit provenance, session reports, PR comments and validation artefacts. Distinguish original Session 49 work from later corrections and later summaries.
4. Inspect the 44-row route overlay and its source population. Confirm exact row count, unique keys, source mapping, denominator, status categories, evidence references and any row-level gaps. Keep the 44 route differences separate from the 19 family differences.
5. Inspect the five-test integrity suite. Record its exact path, test names, commands, code coverage purpose and whether results can be tied to a known commit SHA. Do not report a test as passed unless its result is directly evidenced.
6. Reconcile all B2 requirements and relevant risks to concrete evidence paths and exact record identifiers. At minimum cover identity/family, route/pagination/lifecycle, source review, technical validation, runtime/deployment, G-02 and CF-M5-07.
7. Include the full 268-authority population and its current adjudication status, without implying that structural matching equals legal identity adjudication.
8. Include the 54-row non-corpus source-review population and its status, preserving the difference between completed review and accepted resolution.
9. For each requirement, record evidence path, evidence type, provenance/commit, population and denominator, validation state, limitations, current status and next required action.
10. Use statuses VERIFIED, PARTIALLY VERIFIED, UNVERIFIED, CONTRADICTED, BLOCKED and NOT APPLICABLE, consistent with existing project conventions.
11. Failed fetches or inaccessible sources must be logged precisely. A timeout, 403, 204 or empty response is not proof of absence. Try distinct official evidence routes where relevant and continue with independent work.
12. Do not duplicate existing artefacts simply to create new output. Prefer linking and assessing existing evidence, and create new inventory rows that point to the exact original evidence.
13. Do not make canonical identity, family, route, parser, reader, source-role or architecture decisions. Record candidates and escalate them.
14. Do not claim B2, M5 or any B2 sub-milestone is accepted.

### Required inventory fields
Use the repository's existing CSV conventions where possible. The inventory must provide, at minimum:
`requirement_id,requirement_name,source_population,expected_denominator,identified_denominator,evidence_path,evidence_type,source_commit_or_provenance,validation_reference,validation_status,evidence_status,known_gap,senior_decision_required,next_action,notes`

If an existing schema already provides equivalent fields, preserve it and document the mapping rather than introducing incompatible conventions.

The gap/blocker matrix must identify each gap by stable ID, affected requirement/population, exact missing or contradictory evidence, work already attempted, current blocker, evidence needed, senior decision required and recommended next action.

### Validation and deliverables
- Validate CSV parsing, exact headers, row widths, required fields, unique requirement/record identifiers, duplicate rows and evidence-path existence.
- Verify all referenced artefacts exist on the task branch or clearly label them as historical/external references.
- Check denominator arithmetic and ensure populations are not mixed.
- Reproduce only those historical tests that can be safely run within this bounded documentation/evidence task. Report exact commands and SHA. Do not run application deployment or production operations.
- Produce the four evidence deliverables and the separate dated junior session report.
- Commit all permitted changes to the assigned branch and submit the exact final SHA and PR reference to the senior. Target the existing PR #10 integration path; do not open another B2 PR without senior direction.

### Protected areas and prohibited actions
Do not edit canonical authority, exam, relation, family, route, parser or reader data; application source; shared contracts; architecture; database/schema/migrations; production data; infrastructure; deployment configuration; or any file outside the five permitted output paths. Do not perform canonical adjudication, merge, deployment, branch deletion, history rewrite or milestone acceptance.

### Definition of done
- The complete master prompt and required project-control context were read and the resolved master-file location/version recorded.
- Session 49 artifacts were found and assessed, or each missing artifact has a documented recovery trail.
- The 44-row route overlay and five-test suite were independently inspected, with exact counts and provenance.
- The B2 requirement-to-evidence inventory covers all applicable B2 requirements and populations.
- The gap/blocker matrix identifies all missing, contradictory, incomplete and senior-reserved items.
- The 19 family differences, 44 route differences, 54 non-corpus source-review records and 268-authority population remain distinct and correctly accounted for.
- Evidence and test claims are tied to exact files, sources and SHAs.
- All permitted outputs pass structural validation.
- Only allowlisted files changed.
- A complete session report and separate submission summary are provided.

### Escalation
Escalate to the senior if a source population is missing, denominator arithmetic conflicts, Session 49 provenance cannot be established, an existing artefact contradicts another authoritative record, a protected file requires correction, or a finding requires canonical adjudication. Continue all independent work that remains within scope; do not stop the entire assignment because one item is blocked.

### Required submission report
1. Task ID, status and executing junior session.
2. Task branch, starting SHA and final SHA.
3. Exact files changed.
4. Session 49 artefacts recovered and their provenance.
5. 44-row overlay audit results and five-test suite findings.
6. Requirement inventory totals by evidence status.
7. Gap/blocker totals and senior decisions required.
8. Exact validation commands/results and tested SHA.
9. Confirmation that only allowlisted files changed.
10. Recommended status: SUBMITTED or BLOCKED. Only the senior may accept.

**Senior acceptance:** ACCEPTED WITH QUALIFICATIONS — 2026-11-28, Senior Session 52. Junior submission commit: 2e23d9ee3faec06302bda059e46ecfc0c2c2fc34. Senior selective integration commit: caf07024d00e3f72e10c041dc73a0247090c8d52 on the active branch under PR #10. The junior branch was not merged wholesale and is not PR #10's head. PR #10 remains OPEN / DRAFT / UNMERGED. B2-A is accepted as a task deliverable only; B2 remains IN_PROGRESS / NOT ACCEPTED and M5 remains NOT ACCEPTED. See docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SENIOR_REVIEW_AND_B2A_SEAL.md and Session 52 senior report.


## Task packet — B2-B

### Identity and control
- **Task ID:** B2-B
- **Title:** Source-first identity and family evidence reconciliation
- **Assigned junior:** NONE — owner retired the junior execution structure; senior-only execution.
- **Senior owner/reviewer:** Apexia Senior Project Controller.
- **Priority:** P0 — establishes the evidence needed for senior adjudication of B2 identity and family discrepancies.
- **Status:** ACCEPTED WITH QUALIFICATIONS — senior-led B2-B evidence dossier produced and structurally reviewed on 2026-11-28. This accepts the B2-B evidence package only; it is not B2 acceptance, M5 acceptance, or permission to change canonical data.
- **Repository:** `eduapexia-hub/apexia`
- **Base branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Senior execution starting SHA:** `c21e887cfc31bc76e21f95f0a236a2b4610c255b`
- **Execution branch:** `senior/m5-b2-identity-reconciliation-2026-11-27` (active senior branch; no junior branch used)
- **Execution:** owner-directed senior-only work directly on the active senior branch and existing PR #10. The isolated junior branch was not used.
- **Review path:** Existing PR #10 only. Senior work is already on its head branch. No PR retarget, second B2 PR, merge or deployment.
- **Dependencies:** B2-A ACCEPTED WITH QUALIFICATIONS; B2-A inventory and gap matrix; current B2 identity/family evidence; B0 recovered 214-row historical parser baseline; B1 source evidence; Sessions 24–52 and linked B2 artefacts.
- **B2-A acceptance boundary:** B2-A is accepted as an inventory/recovery deliverable only. B2 remains IN_PROGRESS / NOT ACCEPTED; M5 remains NOT ACCEPTED.

### Objective and authority boundary
Produce a complete, reproducible, source-first evidence dossier that enables the senior to adjudicate authority identity, host/alias relationships and family-taxonomy differences. Cover the 268 canonical authority population, 145 P4 readiness hosts, 62 P4-derived assignments and the 19 literal historical-parser/M5-family differences without conflating their denominators.

**This is evidence collection and analysis, not final adjudication.** Under ApexJobMasterGPT.md §8, source-population reconciliation/adjudication and canonical identity/family decisions remain senior-reserved. The senior may record observed facts, source-backed candidate interpretations, confidence, contradictions and recommended owner decisions. No canonical identity, alias, host promotion, family label, reader dispatch, route role or assignment change is authorised by B2-B.

### Required populations — keep separate
1. **268 canonical authorities:** exactly one register row per current canonical slug. Structural presence or a historic match is not proof of legal identity or current official host.
2. **145 P4 readiness hosts:** exactly one row per P4 host. Preserve the four readiness states and their denominators: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER. Do not describe the 83 non-parseable states as absent websites.
3. **62 P4-derived assignments:** preserve the exact assignment IDs and slug/host/name links. Do not promote the 62-row reconstructed assignment register to an authoritative replacement for the historic crosswalk.
4. **19 family differences:** one row per literal historical-parser/M5-family difference, joined to its 62-row assignment where a verified key exists. Distinguish historical parser family, P4 platform/readiness family and current M5 reader family; these are different dimensions unless evidence proves equivalence.
5. **Original 13 family + 2 listing disputes:** these remain separate historical populations with original IDs/definitions unrecovered. Do not map them onto the 19 or 44 rows, invent identifiers, or claim this task closes their recovery.
6. **54 non-corpus source-review rows:** retain as a distinct existing review population. Reuse and assess the Session31–37 evidence; do not count it as 54 new sites or silently merge it into the 268 denominator.

### Required source hierarchy and evidence method
- Prefer current first-party authority pages, official government directories, official notices/orders/acts, official contact/about pages, and official cross-links. Use secondary sources only to discover leads, never as sole proof of identity.
- Record the exact URL actually inspected, final URL after redirects, capture/check date and time (Asia/Kolkata), HTTP/error result where available, page/PDF title, evidence excerpt and page/section/selector, and whether the source is first-party or secondary.
- Separate legal entity identity, public-facing name, domain ownership/official linkage, host alias/redirect, recruitment role, notice/listing route and reader/platform family. One does not prove another.
- For each claim, record original source wording and any normalized interpretation separately. State what the source proves and what it does not prove.
- Preserve conflicts, dead links, robots outcomes, timeouts, empty responses and inaccessible pages as evidence states. A 204, 403, timeout, robots denial, empty response or search snippet does not prove absence or non-identity. Do not bypass robots, authentication, access controls or rate limits.
- Re-open high-risk and contradictory source evidence; do not copy a prior summary as fresh verification. Record source version/publication/effective date where available.
- Never use a search-result snippet as final evidence. Open the source and inspect the relevant page/PDF content.
- Hash saved evidence files with SHA-256; keep a manifest linking every capture to its source URL, date, method, file path, hash and associated register row IDs. Do not store secrets, session cookies or personal data.

### Required deliverables — exact allowlist
Create only these files under `docs/project-control/evidence/B2-B-IDENTITY-FAMILY/`:
1. `B2B_IDENTITY_EVIDENCE_REGISTER.csv` — exactly 268 unique canonical-slug rows; each row has a clear evidence status, source references, identity/host/alias observations, limitations and next action. Rows may be UNVERIFIED/BLOCKED where evidence is unavailable; do not force a positive disposition.
2. `B2B_P4_HOST_REGISTER.csv` — exactly 145 unique P4-host rows; preserve the four readiness states, host-to-canonical candidate links, observed source/reader evidence and unresolved identity/route distinctions.
3. `B2B_FAMILY_EVIDENCE_REGISTER.csv` — exactly 62 assignment rows, with the 19 literal family-difference rows explicitly flagged and separately countable. Preserve all three family dimensions and cite the evidence for each; no bulk mapping.
4. `B2B_SOURCE_CAPTURE_MANIFEST.csv` — one row per inspected/saved evidence item, with stable capture ID, related canonical/host/assignment/difference IDs, source URL, final URL, source class, capture timestamp, method/tool, HTTP/error status, local evidence path, SHA-256, publication date and notes.
5. `B2B_METHOD_AND_GAPS.md` — methodology, denominators, evidence-state definitions, row-level exceptions, unresolved conflicts, limitations, source coverage and recommended senior adjudication queue.
6. `B2B_SUBMISSION_REPORT.md` — exact task outcome, start/result SHAs, branch, files, validation commands/results, counts by status, unresolved issues and senior-review checklist.
7. One dated junior session report: `docs/project-control/session-reports/SESSION-2026-11-28-53-junior-B2-B-identity-family-evidence.md`. If the actual session number differs, stop and ask the senior before changing the filename.

Saved captures may be placed only below `docs/project-control/evidence/B2-B-IDENTITY-FAMILY/captures/`. No other repository paths may be changed. Do not edit existing B2 registers, project-control records, session index, roadmap, work register or acceptance decisions; the senior owns their reconciliation.

### Minimum register fields
Use UTF-8 CSV with a single documented header row and consistent quoting. Include, as applicable:
- stable row ID; canonical slug; canonical name; category; historic source key; P4 host ID/host; assignment ID; family-difference ID;
- observed official name; authority/issuer evidence URL; official directory evidence; host-link evidence; redirect/alias relationship; recruitment-role evidence; source/reader-route evidence;
- historical parser family; P4 platform/readiness family; current M5 reader family; observed value and source for each;
- source class; capture ID; evidence excerpt/location; publication/effective date; checked-at timestamp; method/tool; HTTP/error state;
- evidence status (VERIFIED, PARTIALLY VERIFIED, UNVERIFIED, CONTRADICTED, BLOCKED, NOT APPLICABLE); confidence and reason; contradictory evidence; limitations; recommended next action; senior decision required.
Do not invent unavailable values. Use explicit empty/unknown/not-applicable conventions and document them.

### Required analysis and quality controls
- Reconcile every row against the current source CSVs and stable IDs; report exact row counts, unique keys, joins, unmatched records and duplicate keys.
- Demonstrate 268/268 canonical rows; 145/145 P4 host rows; 62/62 assignment rows; 19/19 family-difference rows; and preserve 13+2 and 54 as separate populations. Any mismatch is a blocker, not a reason to silently drop rows.
- Reconcile all 62 assignments to the 145-host register and 268 canonical register using explicit join keys; identify one-to-many, many-to-one, hostless and conflicting relationships without auto-merging.
- For the 19 differences, independently verify the exact original values and the source supporting any candidate explanation. Report the count by observed evidence state and family dimension. Do not assume all 19 require the same fix.
- Reuse the 54-row Session31–37 source review as prior evidence with its qualifications and provenance; identify which claims are stale and which require fresh checks. Do not count it as new evidence.
- Create a row-level senior adjudication queue ranked by risk and evidence gap. Include M5-FA-023 / MAKAUT–Murshidabad as a high-priority known conflict; preserve the evidence-level finding and the explicit prohibition on canonical edits.
- Keep the 13 original family disputes distinct from the 19 differences, and the 2 original listing disputes distinct from the 44 route deltas. B2-C and B2-D remain separate packages.
- Validate CSV headers/widths, encoding, row counts, unique keys, required fields, evidence-path existence, SHA-256 integrity, join cardinalities and denominator arithmetic. Provide exact commands, complete outputs or saved receipts, and the tested commit SHA.
- Include negative/edge-case tests for duplicate keys, missing IDs, invalid status values, malformed URLs, unlinked evidence, hash mismatch and cross-population contamination. A validation script may be added only inside the task evidence folder.
- Do not claim legal identity is verified merely because a directory listing, historic crosswalk, slug, domain, redirect or recruitment page matches.

### Local checkout recovery prerequisite
The prior B2-A local working tree is not visible to the senior through GitHub and must not be guessed at or discarded. Before switching branches:
1. Record `git status --short --branch`, `git status --porcelain=v2`, `git diff --stat`, `git diff --cached --stat`, and the complete changed/untracked path list.
2. Save tracked unstaged and staged diffs as separate binary patches outside the repository; separately archive every untracked file (patch files do not include untracked files).
3. Compare every local change with the accepted B2-A five-file allowlist and the selectively integrated senior branch. Identify exact duplicate, divergent and untracked content.
4. Do not run `git reset`, `git clean`, broad `git restore`, force-push or delete the old branch. Do not discard or silently overwrite anything.
5. If any change is unexplained or differs from the accepted integration, stop and submit the status, patches and untracked-file inventory to the senior. Continue only after the senior gives a specific preservation/disposition instruction.
6. Once the local working tree is demonstrably clean (or all residual changes are preserved and dispositioned), check out the newly created B2-B branch and verify its HEAD equals the exact starting SHA above before editing.

### Protected areas and prohibited actions
No edits to canonical authorities, exams, assignments, routes, aliases, family labels, parser/reader code, application source, shared contracts, architecture, database/schema/migrations, production data, secrets, security/auth/RLS, Cloudflare, deployment, or any path outside the allowlist. No live writes, bypassing source restrictions, canonical adjudication, final family mapping, merge, deployment, force-push, history rewrite, branch deletion, PR retargeting or milestone acceptance. Escalate protected-path or owner-approval issues to the senior; continue unrelated safe evidence work.

### Definition of done
- Exact starting SHA and isolated branch verified; prior B2-A local changes safely preserved and dispositioned.
- All 268 canonical identities represented once; all 145 P4 hosts represented once; all 62 assignments represented once; all 19 family differences represented once.
- 13+2 original historical disputes and 54 non-corpus review population remain separately described and are not substituted or merged.
- All evidence claims have source URLs, checked dates, source class, excerpt/location, provenance and capture/hash linkage or an explicit reason why evidence is unavailable.
- No unsupported positive identity/family claims; unknowns, contradictions and inaccessible evidence remain visible.
- Row-level senior adjudication queue and all denominator/quality checks included.
- All seven deliverables exist, validate and are committed on the isolated branch; exact tested SHA reported.
- Only allowlisted paths changed; no PR #10 head/base changes, merge, deployment or protected changes.
- Junior submits status as SUBMITTED or BLOCKED with reproducible evidence. Only the senior may accept.

### Escalation and submission
Escalate source ownership conflicts, missing source populations, denominator mismatches, unsafe or access-controlled routes, family-taxonomy ambiguity, proposed canonical changes, or any protected-file dependency. Do not stop all safe work because one record is blocked. Submit exact starting/result SHAs, branch, file list, PR reference (do not create a new PR), source/capture manifest, row counts/status totals, validation commands/results, limitations, local-change disposition and a senior review checklist. The junior must not mark the task ACCEPTED.

**Senior readiness decision (2026-11-28):** B2-B is READY for bounded evidence collection only. Senior adjudication, canonical changes, B2 acceptance, B2-G independent audit, B2-H seal and M5 acceptance remain unperformed and separately gated.


### Owner directive — senior-only execution (2026-11-28)
The owner retired junior-agent work for this project. This B2-B packet was executed by the senior directly on the active senior branch. All junior-specific branch/check-out/submission instructions above are superseded for B2-B. Historical junior branch records are retained for auditability but are not active work locations. No future junior work is to be assigned unless the owner explicitly reverses this direction.

**B2-B senior disposition:** ACCEPTED WITH QUALIFICATIONS as an evidence dossier only. See `docs/project-control/evidence/B2-B-IDENTITY-FAMILY/B2B_SUBMISSION_REPORT.md` and `SESSION-2026-11-28-54-senior-B2-B-identity-family-evidence.md`. B2, G-02, B2-G, B2-H and M5 remain separately gated.

## Senior-only work package — B2-C

### Identity and authority
- **Task ID:** B2-C
- **Title:** Route, pagination and lifecycle reconciliation
- **Owner/executor:** Apexia Senior Project Controller — sole developer/controller under owner directive D-PC-036.
- **Status:** COMPLETE WITH QUALIFICATIONS — senior Session 56 disposition recorded after Session55 live-capture reconciliation and exact-HEAD validator/test PASS.
- **Repository:** `eduapexia-hub/apexia`
- **Active branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Integration path:** Existing PR #10 only; OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery`.
- **Dependencies:** B2-A and B2-B accepted with qualifications as task/evidence packages only. B2 overall remains NOT ACCEPTED.

### Objective
Reconcile all 44 route-literal discrepancies against first-party evidence, route ownership, recruitment role, pagination/terminal-state evidence and recruitment lifecycle. Keep the immutable Session30 baseline and Session49 overlay intact. Keep the 19 family differences, original 13 family disputes, original 2 listing disputes, 268 identity population and 54 non-corpus source reviews distinct.

### Initial deliverables
1. `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_ROUTE_PAGINATION_LIFECYCLE_REGISTER.csv` — 44 rows × 25 columns.
2. `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_METHOD_AND_GAPS.md`.
3. `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/validate_b2c_route_lifecycle_register.py`.
4. `app/jobs/_tests/m5/test_b2c_route_lifecycle_register.py` — seven focused tests.
5. `.github/workflows/b2c-route-evidence-validation.yml` — read-only exact-register validation.
6. Senior Session 55 report in the dated session-report archive.

### Required method
- Verify all 44 unique IDs against both the immutable Session30 route baseline and Session49 cumulative overlay.
- Preserve the 28-row Session31 subset: nine route bodies fetched and 19 robots-policy skips. Keep Alipurduar and Bankura's later HTTP-204 robots skips distinct. A robots 204/403, timeout, empty body, tool error or skipped request is unknown/not fetched, not proof of absence.
- Use only the repository's robots-first capture runner for future live route checks. Fail closed for unknown/denied robots policy, credentials, cross-origin redirects, TLS errors or ambiguous host ownership. No proxy, authentication, cookies, API probes, CAPTCHA, robots bypass or retry unless separately authorised by the governing protocol.
- Do not reconstruct blank/truncated route URLs, silently normalize HTTP/HTTPS, promote alternate hosts, or follow cross-origin redirects without first-party authority evidence.
- Record request URL, robots response, redirect chain, final URL, HTTP status, body size/hash/path, capture time, notice row count, pagination controls and terminal-state evidence for each permitted capture.
- Classify recruitment relevance separately from authority identity and lifecycle. For each item, record issuer/employer, notice type, publication/effective date, application start/end, corrigenda, result, cancellation, expiry and current/open status only where directly evidenced.
- Distinguish terminal state within a captured listing from full historical archive completeness. A page with no controls, an empty page or a declared page count does not prove completeness without corroborating source evidence.
- M5-FA-023 remains held until identity/host/route attribution is separately resolved; no canonical or assignment correction is authorised by B2-C.
- Do not conflate route adjudication with the 19 family differences or original two listing disputes.

### Known priority cases
- M5-FA-001 Alipurduar: three robots-first runs returned HTTP 204; no route GET; five-item P4 sample remains unresolved.
- M5-FA-003 Bankura: cached page 1 has four items and says page 1 of 42; cached page 2 explicitly empty/no pagination; live robots HTTP 204. Keep pagination OPEN; do not crawl 42 pages.
- M5-FA-055 WBSETCL: 18 rows in initial HTML, client-side DataTables; UI interaction/terminal state untested; no family/reader promotion.
- M5-FA-057 WBSIDCL: 28 items over three pages (10/10/8), page 3 terminal within that listing; mixed notice board and dedicated recruitment route remain distinct; historical archive completeness not proven.
- M5-FA-062 WBSSC: 73 links; no pagination/AJAX control observed in captured HTML; archive completeness not proven; preserve teacher/non-teacher cycles.
- M5-FA-023 MAKAUT/Murshidabad: identity/host mismatch remains high priority; no route recapture or canonical correction pending identity decision.

### Current evidence limitations
- The initial register covers 44/44 rows: 30 have prior evidence overlays and 14 are baseline-only.
- Session55 attempted robots.txt access for 13 baseline-only origins; the web tool returned “URL not accessible” with no HTTP status/body. These are tool-level failures, not origin observations. No route GET followed. M5-FA-023 was not attempted due to the identity conflict.
- Initial B2-C CI run 46148535946 failed on a WBSIDCL terminal-state mapping. The mapping was corrected; run 46148577338 passed on exact SHA `e2d617829dd41500a99427b6c108deb7db742a8a` with seven tests. Preserve both runs.

### Definition of done
- All 44 rows have a source-backed route disposition or explicit unresolved/blocker status.
- Each permitted capture has complete provenance and exact content hashes; blocked attempts are accurately recorded without negative inference.
- Pagination and lifecycle states are evidenced row by row; archive completeness is not inferred from one page or a cached fixture.
- All changes, if any, have explicit senior/owner authority and are reversible; no unapproved canonical/assignment changes.
- Offline validators, source-integrity tests and exact-SHA CI pass; limitations and failed runs remain in the record.
- R-011 route-related evidence is reconciled; R-001/R-002 and CF-M5-07 populations remain distinct and separately controlled.
- Senior session report, evidence index, work register, roadmap, current state and branch authority agree.

### Senior Session 56 disposition — B2-C complete with qualifications

- **Decision:** ACCEPTED WITH QUALIFICATIONS as the B2-C route/pagination/lifecycle evidence-reconciliation deliverable only.
- Exact population: 44/44 unique IDs match both immutable Session30 baseline and Session49 cumulative overlay; 30 prior overlay rows and 14 baseline-only rows remain distinct.
- Session55 capture run 46148935082: 13 eligible baseline-only candidates, 23 HTTP requests, 10 permitted route GETs (all HTTP 200 with complete saved bodies and SHA-256), 3 fail-closed skips (TLS verification, robots HTTP 204, cross-origin robots redirect); M5-FA-023 remains excluded for identity/host conflict.
- Nine of ten successful route bodies were text-reviewed. M5-FA-051's 1,303,524-byte body is saved and hash-verified but not content-reviewed because the GitHub text-fetch interface could not expose the oversized blob.
- All 13 capture outcomes, route roles, provenance, hashes, explicit unknown pagination/lifecycle states and row-specific remaining actions are recorded in the 44-row register. No single-page terminal/archive or current-open-recruitment inference is made.
- Exact-HEAD workflow [46150821694](https://github.com/eduapexia-hub/apexia/actions/runs/46150821694) PASS on `041c5e480d79f8af5bc3a691c9ea4d7f3ecd9d9e`: 44-row validator PASS; 10 focused tests PASS; manifest/register reconciliation confirms 13 candidates, 10 GETs, 3 skips and 23 requests.
- All 44 rows retain canonical/assignment change NONE and authorization NO. No application, family, parser, reader, DB/schema, security, deployment, production or Supabase change.
- Residual row-level actions remain open and qualified: three robots/TLS/redirect blocks; M5-FA-023 identity hold; M5-FA-051 oversized body review; M5-FA-033 exact recruitment destination; mixed-feed item filtering/lifecycle; M5-FA-038 ASP.NET pagination; pagination/lifecycle proof for all single captures.
- **B2-D readiness:** next separate work package is source-review and evidence-integrity closure for the 54 non-corpus source reviews and the original 13 family + 2 listing disputes. Those are separate populations; do not substitute 19 family deltas or 44 route deltas. B2-D is NOT STARTED. No B2-wide acceptance, G-02 pass, CF-M5-07 closure, B2-G independence or B2-H seal is implied.

### Protected boundaries and acceptance
No canonical identity, host, alias, source URL, assignment, family, parser, reader, application, DB/schema, security, deployment, production or Supabase changes without separate authority. No B2-D/E/F/G/H work is folded into B2-C. B2-G must be independent of all B2-A–F authors/material implementers. B2-H requires G PASS and owner authorisation. B2-C task completion is not B2 acceptance; B2 acceptance is not M5 acceptance.
