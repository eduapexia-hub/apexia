# M2B closure status — 2026-11-19 (F2 committed 098f025, pushed, deployed f1ce91aa)

Verdict: **M2B NOT COMPLETE.** Only open gate: M2-T8 PARTIAL. M3 is NOT authorised.

Done in this session: F2 commit `098f025` on `jobs/m0-skeleton` (fast-forward from `1308b25`), tag `data-freeze-v1` on F1 commit `0563cda` (RL8), push verified on remote, Cloudflare Pages deployment `f1ce91aa` for `098f025` = success.

Live verification (`https://jobs-m0-skeleton.apexiawb.pages.dev`):
- /jobs/, /jobs/sites/, /jobs/posts/, /jobs/notices/, /jobs/search/ → 200; /jobs/design/ → 404 (RL6); /jobs/_gallery/ → 404 (RL9/B5)
- /data/jobs/posts.json 321 rows, 0 untraced; relations 0 untraced; search index 631
- "exam not named" 0; "Not published on the page" 0
- Live LCP (measure.mjs, 3 runs median, docs/m2b/PERF_M2B_LIVE.json): /jobs/ 443 ms, /jobs/sites/ 460 ms, /jobs/posts/ 450 ms, /jobs/notices/ 442 ms; TBT 0–6 ms; CLS 0; 0 third-party. Baseline /jobs-skeleton live 524 ms (bbd1fe94); /jobs-skeleton now 329 ms.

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
| M2-T12 list performance | SUPERSEDED (see addendum): OPEN | Earlier 20 ms limit withdrawn (AD-M2B-3); 16 ms limit; re-runs p95 16.99–17.51 ms |
| Break-its T1–T12 | PASS | all "fails as required" in run 3 |
| RL1 untraced | PASS | 0 untraced in posts.json, relations, search index (631), build pages |
| RL4 / RL5 wording | PASS | 0 files with "exam not named"; 0 with "Not published on the page" |
| RL6 /jobs/design | PASS | absent from build; both waivers deleted |
| Screenshots 360/390/768/1280 | PASS (captured) | docs/m2b/screenshots/ (16 files, 0 page overflow) |
| W2_REPORT re-render | PASS | rendered from NUMBERS (49 placeholders; search index 658→631) |
| fx13 comment 211→216 | PARTIAL | zero-link comment fixed; "137 + 211 = 348" identity deliberately kept |
| F1 CONTINUE | PARTIAL | no CONTINUE message in this session; F1 task 4 topics 0/35 accepted per RESET ("anything still empty renders nothing") |
| data-freeze-v1 tag | PASS | annotated tag on 0563cda; remote ref 7c81268 |
| Commit / push / deploy | PASS | 098f025 pushed; deployment f1ce91aa success; live checks above |

Performance (local static serve of candidate; NOT live). Baseline is live `/jobs-skeleton` LCP 524 ms (docs/PERF_BASELINE.json, unchanged).
- /jobs/ LCP 515 ms, TBT 0, CLS 0, cold-landing JS 0 KB
- /jobs/sites/ LCP 625 ms, TBT 4, cold JS 1.1 KB gz
- /jobs/posts/ LCP 536 ms; /jobs/notices/ LCP 512 ms

Defects found this session
- Low: "Do not conduct (24…" chip clipped at 390 px in the sites filter row (scroll behaviour not verified).
- Low: `/jobs-skeleton` still listed in `public/_headers` (C8).
- Medium (governance): RESET recovered from 476e816, not in HEAD; restoration is an owner decision.

Security note (no value recorded): `public/jobs-skeleton.html` (in HEAD before this session) embeds a Supabase `anon`-role key. It is public by design, but the skeleton page calls the Supabase host from the browser. Not part of the Jobs routes; flagged for owner review.


## Update — final closure pass (eea52b1, deployment af124f66)
See `docs/m2b/FINAL_ACCEPTANCE_MATRIX.md`. Verdict: **M2B NOT COMPLETE — M2-T12 OPEN.** T1–T11 PASS (T8 with test-only fixture; physical device NOT PERFORMED, owner-accepted). M3 NOT authorised.

## Addendum 2026-11-20 (closure pass) — CORRECTED

- The earlier addendum in this file, which said "T12 is PASS" and "M2B COMPLETE", is WITHDRAWN. It was written from a T12 run that does not hold on re-run. The commit `f6844f1` text says the same, and it is also withdrawn.
- Verdict: **M2B NOT COMPLETE — M2-T12 OPEN.** Re-runs on this host gave p95 16.99–17.51 ms against 16 ms (AD-M2B-6; threshold unchanged).
- T1–T11 PASS. T8: automated PASS; physical Android NOT PERFORMED (owner-accepted exception).
- Final matrix: `docs/m2b/FINAL_ACCEPTANCE_MATRIX.md` (corrected).
- M3: preparation only, not implemented.
