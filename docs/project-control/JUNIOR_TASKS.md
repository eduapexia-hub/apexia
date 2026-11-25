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
