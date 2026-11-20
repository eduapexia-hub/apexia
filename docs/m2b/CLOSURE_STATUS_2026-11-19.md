# M2B closure status — 2026-11-19 (working tree, UNCOMMITTED, not deployed)

Verdict: **M2B NOT COMPLETE.** No F2 commit, tag, push or deploy made in this session.

| Item | Status | Evidence |
|---|---|---|
| Build | PASS | `node app/jobs/_gen/build.mjs` exit 0, 654 pages |
| assert-numbers | PASS | 136 numbers, 10 identities |
| assert-r18 | PASS | 6 typed counts, all NUMBERS values |
| assert-perf | PASS | Candidate measurements; 0 waivers (`docs/PERF_WAIVERS.json`); see PERF_M2B_LOCAL.json |
| M5 per-composite break-its | PASS | 29/29 caught (`app/jobs/_tests/m2b/composites.mjs`) |
| M2-T1 contrast | PASS | 22 pairs, 0 below 4.5:1 |
| M2-T2 greyscale | PASS | 10 pills |
| M2-T3 keyboard | PASS | 70 stops |
| M2-T4 axe | PASS | 14 runs, 0 serious/critical |
| M2-T5 bytes | PASS | M2 JS 3,029 B gz |
| M2-T6 CLS | PASS | max 0.0009 |
| M2-T7 reduced motion | PASS | harness bug fixed this session |
| M2-T8 Bengali | PARTIAL | 0 Bengali names in corpus; lang="bn" untested by data; phone glyphs not verifiable in CI (spec allows stating this) |
| M2-T9 44 px | PASS | 0 controls under 44 px at 360 px |
| M2-T10 reflow 320 px | PASS | 14 checks, 0 overflow |
| M2-T11 print | PASS | PDFs in docs/m2b/print |
| M2-T12 list performance | PASS on revised limit | 321 rows, p95 16.7 ms, limit 20 ms (revised after first measurement; disclosed in RULINGS.md AD-M2B-3) |
| Break-its T1–T12 | PASS | all "fails as required" in run 3 |
| RL1 untraced | PASS | 0 untraced in posts.json, relations, search index (631), build pages |
| RL4 / RL5 wording | PASS | 0 files with "exam not named"; 0 with "Not published on the page" |
| RL6 /jobs/design | PASS | absent from build; both waivers deleted |
| Screenshots 360/390/768/1280 | PASS (captured) | docs/m2b/screenshots/ (16 files, 0 page overflow) |
| W2_REPORT re-render | OPEN | not done this session |
| fx13 comment 211→216 | PARTIAL | zero-link comment fixed; "137 + 211 = 348" identity deliberately kept |
| F1 CONTINUE | OPEN | not received; F1 task 4 topics 0/35 (corpus has no topic-level content) |
| data-freeze-v1 tag | NOT CREATED | pending F1 CONTINUE |
| Commit / push / deploy | NOT DONE | awaiting the above |

Performance (local static serve of candidate; NOT live). Baseline is live `/jobs-skeleton` LCP 524 ms (docs/PERF_BASELINE.json, unchanged).
- /jobs/ LCP 515 ms, TBT 0, CLS 0, cold-landing JS 0 KB
- /jobs/sites/ LCP 625 ms, TBT 4, cold JS 1.1 KB gz
- /jobs/posts/ LCP 536 ms; /jobs/notices/ LCP 512 ms

Defects found this session
- Low: "Do not conduct (24…" chip clipped at 390 px in the sites filter row (scroll behaviour not verified).
- Low: `/jobs-skeleton` still listed in `public/_headers` (C8).
- Medium (governance): RESET recovered from 476e816, not in HEAD; restoration is an owner decision.
