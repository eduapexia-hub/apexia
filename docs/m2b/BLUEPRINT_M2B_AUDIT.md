# Blueprint M2b item audit (2026-11-21, final source)

Source: `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md` M2b, with LEAD_ORDERS M4 batch list. Gallery is superseded
by RL9 / AD-M2B-9 (static shell, no gallery). The sticky shelf-switcher is superseded by the owner decision (normal flow).

| Item | Status | Evidence |
|---|---|---|
| Judge strip (counts; null → "Not published") | PASS | composites `judgeStrip`; break-it (2 cases) |
| Shelf card | PASS | composites `shelfCard`; break-it |
| Shelf header with count | PASS | composites `shelfHeader`; break-it (added 2026-11-21) |
| Collapsible folder (aria-expanded) | PASS | composites `folder`; T3 (aria-expanded true after Enter) |
| Vacancy row (deadline only for application windows) | PASS | composites `vacancyRow`, `windowStatus`; break-its |
| Authority row | PASS | composites `authorityRow`; break-it |
| Exam row | PASS | composites `examRow`; break-it |
| Post row | PASS | composites `postRow`; break-it |
| Notice card (7 cards on `/jobs/notices/`) | PASS | composites `noticeCard`; live check 7 cards; "Not published" present |
| Contact block (four states; RL5) | PASS | composites `contactBlock`; break-it |
| A–Z rail (empty letters muted, non-tappable) | PASS | `/jobs/sites/` `ul.jb-rail`: populated letters are `<a>`; empty letters are `<span class="jb-muted" aria-hidden>` |
| Bottom sheet (native dialog; Esc; focus return) | PASS | composites `bottomSheet`; T3 sheet open, Escape closes, focus returns |
| Sticky shelf-switcher | SUPERSEDED | owner decision: normal flow, no sticky (T10 reflow PASS) |
| Empty / skeleton / error / offline / stale states | PASS | composites `emptyState`, `skeletonState`, `errorState`, `offlineState`, `staleState`; break-its |
| Scam-shield line | PASS | composites `scamShieldLine`; rendered on `/jobs/sites/` (`class="jb-shield"`, the only page that uses it; `build.mjs` line 343) |
| Toast | PASS | composites `toast`; `jobs.js` enhancement (JS-only, by design) |
| Load more | PASS | `/jobs/posts/` `[data-load-more]`; T12 workload reveals all rows |
| Gallery at `/jobs/_gallery` | SUPERSEDED | RL9 / AD-M2B-9; live `/jobs/_gallery/` 404; `__fixture` in public output: 0 |
