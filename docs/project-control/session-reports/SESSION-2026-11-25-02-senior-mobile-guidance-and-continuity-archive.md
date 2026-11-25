# SESSION-2026-11-25-02 — Senior mobile owner guidance and continuity archive

- **Date:** 2026-11-25
- **Role:** Senior Project Controller / architect / integrator
- **Milestone:** M5 recovery and Jobs Engine foundation
- **Repository:** `eduapexia-hub/apexia`
- **Development branch:** `jobs/m5-primary-recovery`
- **Project-control branch:** `work/senior-project-control-bootstrap`
- **Verified project-control branch HEAD at session start:** `694718744b6705a5cf2f53d2c7f183d758c7fcb5`
- **Verified PR:** [#2](https://github.com/eduapexia-hub/apexia/pull/2), open/unmerged at the time of verification
- **PR base:** `jobs/m5-primary-recovery` at `362ca5939d7d1e3e086837abc5cf0c3972450c0c`
- **Report status:** This session report is being added to PR #2; it is not yet on the development branch until owner merges.

## 1. Owner request and scope

Owner asked the senior agent to begin auditing and rectifying Apexia Jobs from the foundation: check official government website coverage, identify government websites separately from competitive-exam recruitment sources, discover examinations and their official subjects/syllabus sources, preserve useful findings for the separate syllabus engine, improve organisation and simplicity of the Jobs UI without breaking the existing yellow/gold visual system, work continuously, update GitHub, delegate bounded research to a junior, independently review junior output, and maintain continuity so new sessions/agents can recover from GitHub.

The owner is working from a mobile phone and is unfamiliar with GitHub pull-request merging. They requested simple mobile steps and a durable archive of findings from each agent's chat/session.

## 2. Project state recovered

The senior verified repository access and the control-centre bootstrap branch/PR metadata.

- Development branch was verified at `362ca5939d7d1e3e086837abc5cf0c3972450c0c`.
- Bootstrap PR #2 was open, unmerged and mergeable at last verification.
- PR #2 base is `jobs/m5-primary-recovery`; its head branch is `work/senior-project-control-bootstrap`, latest verified head `694718744b6705a5cf2f53d2c7f183d758c7fcb5`.
- PR #2 is documentation-only: 12 files, 822 additions, zero deletions. It introduces the project-control centre, foundation audit and initial source-discovery evidence.
- No app code, canonical data, audit dossier, database, secrets or deployment configuration was changed.
- The independent audit PR #1 and branch were left untouched.
- M5 is not accepted; M6 remains deferred pending owner acceptance.

## 3. Foundation findings recorded

Current observations from the verified repository/audit baseline, documented in the project-control files:

- 268 authority identity rows.
- 50 null hosts and 42 null source URLs (as recorded in the audited data).
- 218 distinct non-null hosts calculated from the authority catalogue.
- 35 examination rows; all 35 lack official source URLs at the audited checkpoint.
- All 35 syllabus-completeness records had missing topic coverage at that checkpoint.
- Existing 28/240 conducts/publishes split needs evidence-led reconciliation.
- Historical source populations 268 authorities, 145 P4 hosts and 62 reconstructed M5 assignments are distinct and must not be conflated.
- Existing generated Jobs pages already distinguish all-job-websites and competitive-examination index areas; the current conduct/publish grouping is derived from prior records and is not yet a verified complete role catalogue.
- Four WordPress profiles have evidence; three WP cases remain non-reader/open. Five of 28 custom assignments have dispositions but no end-to-end custom reader is verified. Two NIC assignments have not demonstrated reader coverage.
- S3WaaS/Bankura evidence/pagination discrepancy and WBCSC ASP.NET postback pagination remain unresolved.
- Classifier ground-truth evaluation is absent.
- Persistence is in-memory; actual deployed Supabase schema was not established.
- The historical 211-test run is on an earlier SHA `5a63b1ec60efd0ba5731af57358a314fe0cf5a8`, not the current development SHA.

These are audit checkpoints, not claims of current live completeness; reverify before implementation.

## 4. Official directory discovery leads

Official directory discovery sources recorded in `docs/project-control/EVIDENCE_INDEX.md` include:

- IGOD West Bengal departments (53 reported entries)
- IGOD West Bengal districts (23)
- IGOD boards/undertakings (21)
- IGOD statutory/autonomous bodies (18)
- Two West Bengal Government department indexes (different structures and labels)
- WB Government district/local-government directory
- WBSCHE university lists
- Banglar Uchchashiksha statistics reporting 57 universities across its categories

Counts are discovery leads and may overlap. Individual pages, destinations, official identities, recruitment routes and scope must be verified; some direct directory opens timed out and were not treated as captured evidence.

## 5. Proposed public Jobs organisation

The owner confirms a simple two-entry navigation:
1. **All Government Job Websites** — departments, districts, boards, universities and other public bodies, with simple discovery/search.
2. **Competitive Exam Jobs** — examinations, conducting authority, related posts and official notices.

Direct recruitment without a competitive exam must remain discoverable but not be counted as a competitive exam. Application vendors/hosts are not government authorities. The syllabus engine is a separate workstream; examination stage/paper/subject/topic relationships should be retained with official evidence to support its later work.

Maintain mobile-first usability, plain-language labels suitable for users with limited English, accessible tap targets and readable contrast. Preserve the owner's existing warm yellow/gold/cream design system; redesign decisions should follow verified data, not mask gaps.

## 6. Junior task identified

J-SOURCE-001 is the first bounded junior assignment: reconcile 53 IGOD department directory entries with both WB department indexes and the 268-row authority corpus; verify official websites and bounded first-party recruitment/career/notice routes; produce evidence CSV and README only.

It is **PROPOSED**, not READY, because the owner must merge PR #2 and the senior must refresh the exact base SHA. Junior may not modify canonical data, exam/syllabus records, parser/readers, architecture or protected paths. The assignment packet is in `docs/project-control/JUNIOR_TASKS.md`.

## 7. Mobile instructions given to owner

Owner was advised that PR #2 is the only owner action needed for the project-control bootstrap:

1. Open the direct PR link: https://github.com/eduapexia-hub/apexia/pull/2
2. Ensure the PR title/number is #2, titled around project-control bootstrap.
3. Scroll to the bottom of the PR page; tap the green **Merge pull request** button.
4. Tap **Confirm merge** on the confirmation panel.
5. If buttons are not visible, owner may need to sign in or have appropriate permission; report the displayed message rather than trying technical alternatives.

After merging, the senior must verify the actual merge commit and updated development HEAD before continuing or activating the junior task. The owner should not merge PR #1 (audit dossier) or any other PR.

## 8. Session archive system requested and designed

Owner wants each agent/session to contribute an accumulating, navigable record of discoveries and decisions so a new agent can understand the whole project's storyline without depending on pasted chats.

The new archive location proposed:

`docs/project-control/session-reports/`

Rules:
- One new dated Markdown report per meaningful session; no overwriting prior session files.
- Include senior and junior sessions; junior reports capture bounded work/evidence and senior reports capture audits/reviews/decisions/integration.
- Structured, faithful reports should preserve meaningful findings, reasoning, sources, statuses, actions, commits/PRs, tests, limitations, decisions and next steps. It is **not required to be a verbatim raw chat dump**.
- Do not paste secrets, token values, sensitive personal data or unnecessary sensitive information; sanitize if transcript-level content is ever specifically requested.
- Keep each report reasonably sized; split into separate files for large/independent workstreams.
- Update the index each session; newest reports first.
- Before work, each agent reads the archive README, latest 2–3 reports, relevant older reports, plus project-control records. Canonical status remains the current-state/work/task/decision/gate files—not historical session narratives.
- Recommended filename convention: `SESSION-YYYY-MM-DD-NN-<role-or-topic>.md`.
- Required report fields are specified in the archive README.

This archive design and this session's proposed report are being added to the project-control PR branch so it can be reviewed/merged as part of the bootstrap.

## 9. Decisions / recommendations / approval status

**Owner-confirmed direction:** The owner is mobile-only and needs a low-complexity merge workflow; durable session-by-session archive; all agent roles contribute structured reports; archive should be separate from junior task work and the canonical control register; continuity should be easy for new sessions.

**Senior recommendations (not yet owner-approved implementation):**
- Keep the session archive append-only and indexed.
- Structured sanitized session reports are preferable to literal full chat dumps, because full transcripts can be huge, repetitive and may contain secrets; preserve every material finding, conclusion, decision, evidence pointer and unresolved question.
- Use a two-entry Jobs navigation with a separate direct-recruitment category.
- Begin official directory discovery in bounded batches before editing canonical catalogue.

**Approval pending:** PR #2 merge. No consequential code, data, DB, deployment or branch actions.

## 10. Actual work performed in this session

- Explained mobile-only merge steps and provided direct PR #2 URL.
- Verified PR #2 state and exact branch/head/base information at the last API check.
- Read the project-control README, JUNIOR_TASKS, SESSION_LOG and EVIDENCE_INDEX from the bootstrap branch.
- Designed the session archive structure and report schema.
- Preparing a README, index and this report for `docs/project-control/session-reports/`, plus updates to README and JUNIOR_TASKS describing the archive obligation. These changes will be committed to PR #2; this report must not be described as merged until owner action.

## 11. Tests and limitations

- No application tests run; no application code changed.
- No direct local working tree was available for inspecting the PR patch; changes were made through GitHub repository APIs.
- Archive documentation will be validated by reading back the committed files and checking the branch/PR state.
- Government directory counts/links are not freshly re-captured row by row in this session. They remain discovery leads until J-SOURCE-001 is completed.

## 12. Next actions

1. Owner opens PR #2 on mobile and merges it.
2. Senior verifies the merge, development branch SHA, PR #1 status and the merged project-control records.
3. Senior updates session archive index with the bootstrap session report (and creates a report for the earlier session if enough record is available; do not fabricate a transcript).
4. Senior refreshes J-SOURCE-001's base SHA and changes status to READY only after scope/paths remain valid.
5. Senior sends the junior task packet and monitors submission.
6. Junior submits; senior independently reviews sources, CSV integrity, scope, matches and discrepancies; accepts or requires rework.
7. Senior continues parallel senior-owned recovery work (214 crosswalk, source population reconciliation, examination provenance, reader pagination/classifier/persistence).
8. Owner receives a concise progress report and any genuinely required approval request.

## 13. Fresh-agent handover

Start by reading the project-control README and CURRENT_STATE, roadmap, work register, blockers, decisions, junior tasks and acceptance gates. Then read this report and the archive README/index. Check actual GitHub branch/PR state before trusting this report. Owner's immediate pending action is merging PR #2 from mobile. Do not assume the PR is merged, do not start J-SOURCE-001 while it remains PROPOSED, do not merge PR #1, and do not claim M5 acceptance.
