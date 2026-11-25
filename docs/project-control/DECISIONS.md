# Decisions and Adjudications

This file records project-control decisions. Owner approval is distinguished from senior working decisions and recommendations.

## D-PC-001 — Development branch is the active project base

- **Date:** 2026-11-25
- **Authority:** Verified live repository state; consistent with the master protocol.
- **Decision:** Use `jobs/m5-primary-recovery` at `362ca5939d7d1e3e086837abc5cf0c3972450c0c` as the development base for this bootstrap. Do not use default `main` merely because it is the repository default.
- **Reason:** M5 work and the audit PR are based on this branch.
- **Status:** VERIFIED.

## D-PC-002 — Keep the three historical source populations distinct

- **Date:** 2026-11-25
- **Authority:** Independent audit and repository evidence.
- **Decision:** Do not equate the 268 identity rows, 145 P4 host-readiness rows and 62 reconstructed M5 assignments. Retain their own identifiers, counts, provenance and relationship records.
- **Reason:** They represent unlike populations and the historical crosswalk is missing.
- **Status:** ACTIVE.

## D-PC-003 — No source-family assignment from target counts

- **Date:** 2026-11-25
- **Authority:** Existing M5 decisions and audit.
- **Decision:** A family is assigned only from host-specific route evidence or recovered approved provenance. Do not force rows into S3WaaS/WordPress/custom/NIC totals to make the totals balance.
- **Reason:** The old 214-row parser mapping and P4-derived M5 assignment data disagree.
- **Status:** ACTIVE.

## D-PC-004 — Existing examination subjects and stages are unverified research leads

- **Date:** 2026-11-25
- **Authority:** Current 35-row `exams.json` audit and F1 register.
- **Decision:** Preserve the existing stage/subject strings for investigation, but do not label them official syllabus or promote them into the syllabus engine without the exact official source and section evidence.
- **Reason:** All 35 records have `source_url: null`; recorded topic coverage is missing for 35/35.
- **Status:** ACTIVE.

## D-PC-005 — Job-portal and exam-route catalogues remain separate

- **Date:** 2026-11-25
- **Authority:** Senior architecture recommendation; owner confirmation not yet requested.
- **Decision:** Model all in-scope government/public-body websites separately from examination routes. Each exam route links to its conducting authority, recruiting employer, application portal and relevant posts where evidence exists.
- **Reason:** A publisher, employer, exam-conducting body and application portal are not always the same organisation.
- **Status:** PROPOSED — no canonical schema changed.

## D-PC-006 — Preserve owner-locked gold/yellow UI system

- **Date:** 2026-11-25
- **Authority:** Existing design tokens and prior owner-approved product direction.
- **Decision:** Keep the existing gold `#FFC400`, cream `#FFFDF5`, ink `#451A03` and derived warm surfaces. Prioritise usability and clear labels over cosmetic redesign.
- **Reason:** The design-token file explicitly marks the palette as owner-locked.
- **Status:** ACTIVE.

## D-PC-007 — Do not promote counts, search results or HTTP responses as completeness proof

- **Date:** 2026-11-25
- **Authority:** Master protocol and audit.
- **Decision:** Counts are discovery denominators only. Each website/route must be source verified, its role evidenced, and exclusions/missing/inaccessible states recorded.
- **Status:** ACTIVE.

## D-PC-008 — No speculative persistence changes

- **Date:** 2026-11-25
- **Authority:** Master protocol, existing M5 decision AD-M5-14 and audit.
- **Decision:** Do not create `job_notices` DDL, repurpose `feed_items.raw`, perform migrations or write to Supabase until deployed schema is inspected read-only and the owner approves a persistence contract.
- **Status:** ACTIVE.

## D-PC-009 — Project-control bootstrap stays on an isolated branch pending review

- **Date:** 2026-11-25
- **Authority:** Master protocol §18.
- **Decision:** Create project-control documents on `work/senior-project-control-bootstrap` and open a PR into `jobs/m5-primary-recovery`. Do not bypass owner review or merge this branch from this session.
- **Status:** ACTIVE.
