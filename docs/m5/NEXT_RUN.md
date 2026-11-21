# M5 checkpoint (canonical)

**Status: IN PROGRESS.** Authorised by owner (M4 closed as owner-accepted with documented exceptions). Baseline: `docs/m5/M5_BASELINE.md`. Carry-forward: `docs/m5/M5_CARRY_FORWARD.md`.

## Current work package
**WP-M5.1 — DONE** (listing reader, table layout; rule-based kind classifier). Tests: `python3 -m unittest app/jobs/_tests/m5/test_reader_table.py` → 17 tests, OK, run at sandbox clock 2026-11-21 18:15 UTC. **Date conflict:** the session's stated date is 2026-11-19 (Asia/Calcutta); the sandbox clock disagrees. Recorded as the sandbox time, not reconciled.

What it does:
- `app/jobs/_watch/reader_table.py` reads a listing page and returns one of three states: ITEMS, EMPTY, UNRECOGNISED. Row errors are reported, never dropped.
- Titles, descriptions and dates are kept verbatim. Dates parse strictly as dd/mm/yyyy; unparseable dates keep raw text.
- `classify_kind` returns one of application, cancellation, panel, result, admit_card, corrigendum, or unclassified, with the matched rule.
- A misspelt "Pannel" was found in real data and handled, with a test.

Evidence: two recorded listings in `app/jobs/_tests/m5/fixtures/` (checksums in its README):
- Bankura (`bankura.gov.in`): ITEMS, 4 notices, all with dates and attachments. Kinds: cancellation, application, panel, panel.
- Alipurduar (`alipurduar.gov.in`): EMPTY ("no notice matched this category"). It has no table at the time of capture.

## Next unfinished work package
**WP-M5.2 — Listing discovery and pagination for the table layout.**
- Bankura's listing has a `page/2/` link and a feed link. Discovery must follow pages, de-duplicate items, and stop at a defined bound.
- Input: a recorded listing page and its next-page link. Tests must use recorded page 2 for Bankura. Capture it first (`curl`, one request, recorded with checksum). Do not guess the page URL structure beyond what the page links to.
- Done when: discovery returns the ordered list of listing URLs for a host from recorded pages, de-duplicated, with an explicit stop reason.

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
