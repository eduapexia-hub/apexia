# M4 batch record (LEAD_ORDERS M4) — status OPEN

M4 requires three batches (W8, W9, W10), each committing screenshots at 360/390/768/1280, deploying to preview,
passing R13, and ending with a wave report.

What exists:
- All composites in the W8–W10 lists are implemented and break-it tested (25 composite functions, 31 break-it cases; `composites.mjs`).
- Screenshots at 360/390/768/1280 exist for home, notices, posts, sites and T8 Bengali: 20 files in `docs/m2b/screenshots/`.
- R13 (deployment truth) is recorded per deployment in the final evidence record (see `docs/m2b/DEPLOY_EVIDENCE.json` once written).

What does not exist:
- Separate W8, W9 and W10 batch commits. The work was delivered in the M2B closure commits (`eea52b1`, `06e2d4b`, `aa05213`, final).
- Per-batch wave reports for W8, W9, W10. `apexia_synthesis/` contains only `M2_WAVE_X1_X13.md` and `WAVE_STATE.md`.

Status: OPEN. History cannot be rewritten to add batch commits. Closing M4 needs an owner decision: accept the
consolidated delivery as an owner-accepted process limitation, or require a retrospective wave report.
