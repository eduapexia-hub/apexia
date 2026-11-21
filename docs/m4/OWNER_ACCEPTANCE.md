# M4 (The Jobs section, built) — Owner acceptance record

**Final milestone status: OWNER-ACCEPTED WITH DOCUMENTED EXCEPTIONS.**

This status is not "all criteria passed". The 28 acceptance rows keep their own statuses in `M4_EXIT_REPORT.md` §15. Owner acceptance is a separate decision and changes no row status.

Decision basis: owner directive "M4 — formal owner acceptance and M5 authorisation" (session of 2026-11-19, Asia/Kolkata, as recorded by the session date). Decision by: the project owner.

## 1. What this record is, and is not

- **It is** an owner decision to close the M4 implementation milestone with the exceptions in section 4, and the authorisation to begin M5.
- **It is not** a claim that all 28 rows pass. It is not a claim that the 44 included app routes were rendered and verified. It is not a claim that the final production build succeeded. It is not a claim that the live sitemap is updated. It is not a claim that the production deployment is successful. It is not a claim of screen-reader or physical-Android testing.

## 2. Three distinct states (kept separate)

| Category | Status |
|---|---|
| **A. M4 implementation acceptance** | OWNER-ACCEPTED WITH DOCUMENTED EXCEPTIONS |
| **B. Technical verification still outstanding** | Rendered check of 43 app routes: BLOCKED BY ENVIRONMENT / NOT TESTED. Production build: BLOCKED BY ENVIRONMENT. Screen reader: NOT TESTED. Physical Android: NOT TESTED. Five M2B scripts: NOT RUN. |
| **C. Production release and deployment verification** | **NOT VERIFIED.** Live sitemap returned 134 entries; expected 705. Status MISMATCH. Tracked in `docs/RELEASE_REGISTER.md`. |

## 3. Final accepted version

| Item | Value |
|---|---|
| Branch | `jobs/m0-skeleton` |
| Final M4 commit at acceptance | `708eb49` (exit report, acceptance matrix, sitemap integrity) |
| Route-policy commit | `69c59b1` (705 URLs; classification; allowlist) |
| Final acceptance matrix | `docs/m4/M4_EXIT_REPORT.md` §15 (28 rows) |
| Sitemap classification | `docs/m4/sitemap_audit/route_classification.json` (133 routes: 44 INCLUDE, 89 EXCLUDE) |
| Reported sitemap | 705 URLs in the source build (661 Jobs + 44 app) |

The previous 794-URL sitemap is superseded. The pre-acceptance exit report is preserved in `docs/m4/history/`.

## 4. Owner-accepted exceptions

1. Rendered-page verification of 43 of the 44 included app routes: BLOCKED BY ENVIRONMENT. Only `/` was rendered. Inclusion rests on source review.
2. Production build: BLOCKED BY ENVIRONMENT (sandbox memory limit). No production output exists.
3. Live deployment: MISMATCH. Production release NOT VERIFIED.
4. Screen-reader testing: NOT TESTED.
5. Physical Android testing: NOT TESTED (no device available).
6. Five M2B scripts: NOT RUN (gallery-gate, ld15, m2t, t8_bengali, t12_work).
7. P5 A–Z index for posts: DEFERRED BY OWNER (CF-12).
8. CF-11 offline Jobs: DEFERRED BY OWNER. CF-13 Pillars 2 and 3: separate future workstreams.
9. LEAD_ORDERS W8–W10: CLOSED AS A HISTORICAL M2B DOCUMENTATION GAP. No retrospective commits or reports are created.
10. Two content candidates (not blockers): the homepage "Coming Soon" membership chip; the thin child-development lesson and its vague RTE sentence.

## 5. Scope boundaries

- The M4 Blueprint definition ("The Jobs section, built", master blueprint v2 line 140) governs. The historical LEAD_ORDERS process does not add M4 scope.
- Sitemap route policy is owner-binding. It is not to be revisited without new evidence of a defect.
- No further M4 features. The M4 execution queue is closed.
