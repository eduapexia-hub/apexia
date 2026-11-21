# M5 checkpoint (canonical)

**Status: IN PROGRESS.** Authorised by owner (M4 closed as owner-accepted with documented exceptions). Baseline: `docs/m5/M5_BASELINE.md`. Carry-forward: `docs/m5/M5_CARRY_FORWARD.md`.

## Current work package
**WP-M5.2 — DONE** (listing discovery and pagination, table layout). `app/jobs/_watch/discovery.py`; tests `app/jobs/_tests/m5/test_discovery.py`: 15 tests, OK. The WP-M5.1 suite still passes (17 OK).

What it does:
- Follows only the next link inside the site's own pagination block (aria-label "Pagination", or a class containing pagination/pegination; the live site misspells the class). Accepts » › next or rel="next". URLs are never constructed by guessing.
- Stop reasons, always reported: NO_NEXT_LINK, LOOP, BOUND (max 200), CROSS_HOST, FETCH_ERROR (one attempt; no retry).
- De-duplicates items across pages (attachment URL, else title+description+dates) and counts duplicates.
- Records the site's declared total ("Page - N of M") and reports a discrepancy when the site's own pagination ends before the declared count. The declared count never sets the bound.

Evidence (recorded, checksummed in the fixtures README):
- Bankura page 1 (ITEMS, 4 notices) → page 2 (`page/2/`, HTTP 200, EMPTY, no next link). Discovery stops at NO_NEXT_LINK after 2 pages with 4 items.
- **Finding (not resolved):** Bankura page 1 declares "Page - 1 of 42", but page 2 is empty. The site's declared count does not match its pages. Recorded as a discrepancy. Cause not established. Do not assume the 42 pages exist.
- Alipurduar: one page, EMPTY, no next link.
- Mutation check: breaking loop detection fails the loop test; widening the nav scope fails the nav and chain tests. The tests can fail.

## Next unfinished work package
**WP-M5.3 — WordPress reader via `wp-json` (7 hosts).** Not started. Dependencies: CF-M5-07 (host→family reconciliation) must be resolved first; CF-M5-11 fixtures per family are required.

## Blockers and decisions
- No blocker for WP-M5.2.
- **CF-M5-07 (family-count reconciliation) must be resolved before WP-M5.3.** Sources disagree (blueprint/P4 vs `data/authorities.json`). Engineering resolves it with per-host evidence. No owner decision is needed unless the sources conflict with owner-verified data.
- **CF-M5-08:** Alipurduar's item-bearing layout is unverified. Do not claim it parses.
- Blocked hosts: do not retry any host that has been recorded as inaccessible (for example, `wbhrb.in`).

## Rules for every M5 run
1. Inspect the repository (`git status`, HEAD). Do not copy the old directory `/home/user/work/apexia`.
2. Read this file. Select the next work package. Implement it. Test it. Update the checkpoint.
3. Do not restart M4. Do not repeat the M4 rendered check or the production build with the same resources.
4. Do not poll the live deployment. Release items are in `docs/RELEASE_REGISTER.md`; they do not block M5 development.
5. Do not invent a family, a date or a title. Record unknowns as states.

## Repository state for this checkpoint
- Canonical clone restored from `origin/jobs/m0-skeleton` (`708eb49`); the earlier partial working tree (576 files missing) was preserved at `/home/user/work/apexia_repo_degraded_snapshot_preserved` and is not used.
- `bank-integrity.generated.json`: absent. Never create or stage it.
