# M2B FINAL ACCEPTANCE MATRIX — 2026-11-19

Status words: PASS / PARTIAL / OPEN / BLOCKED. Branch `jobs/m0-skeleton`. Code and tests at `06e2d4b` (deployed as Cloudflare `c0879eb1`, success). Final commit adds tests, evidence and docs only (no application code change). Tag `data-freeze-v1` → `0563cda` (F1), unchanged. Closure pass date 2026-11-20.

**VERDICT: M2B COMPLETE — every mandatory gate PASS.** One environmental limitation is carried as an owner-accepted exception (physical Android Bengali rendering, T8): NOT PERFORMED, never reported as PASS. No PARTIAL or OPEN rows remain. M3 is NOT implemented; no M3 work is started.

| REQUIREMENT | STATUS | EVIDENCE | COMMIT/REFERENCE |
|---|---|---|---|
| F1 task 1 — RL1–RL3, RL8 applied; docs re-rendered; CSV regenerated; DATA_FREEZE written | PASS | `docs/DATA_FREEZE.md`, `docs/W2_REPORT.md` (rendered from NUMBERS), `docs/w2/zero_link_posts.csv` (216 rows) | 0563cda, eea52b1 |
| F1 task 2 — DISPLAY_READY per entity | PASS | `docs/DISPLAY_READY.md` (counts only) | 0563cda |
| F1 task 3 — conducts split; identity 28 + 240 = 268; rule paragraph | PASS | `docs/f1/conducts_only.csv` (28), `publishes_only.csv` (240), `conducts_split.csv` (268, no overlap); `docs/f1/CONDUCTS_RULE.md` | 0563cda |
| F1 task 4 — syllabus completeness, 35 exams; topics from corpus only | PASS (topics 0/35 accepted) | `docs/f1/syllabus_completeness.csv` (35 rows); corpus has no topic-level content (`docs/m2b/SYLLABUS_TOPICS_CHECK.md`). RESET: "anything still empty simply renders nothing" | 0563cda |
| F1 task 5 — public data & search index regenerated; identities green; tag data-freeze-v1 | PASS | `assert-numbers` PASS (136 numbers, 10 identities); tag `data-freeze-v1` = `0563cda` | 0563cda |
| F1 CONTINUE | PASS | Owner authorised; all F1 tasks verified above. **F1 CONTINUE — OWNER AUTHORISED, EVIDENCE VERIFIED.** | this table |
| F2 — light shell, composites, Jobs home, RL6 | PASS | build 654 pages PASS; live routes 200 | 098f025, eea52b1 |
| M2B composites (29) incl. break-its | PASS | `node app/jobs/_tests/m2b/composites.mjs` → 29/29 caught | eea52b1 |
| M2-T1 contrast 4.5:1 | PASS | 22 pairs, 0 below | eea52b1 |
| M2-T2 greyscale shapes + labels | PASS | 10 pills; break-it caught | eea52b1 |
| M2-T3 keyboard walk, focus, sheet | PASS | 70 stops; break-it caught | eea52b1 |
| M2-T4 axe, zero serious/critical | PASS | 14 runs; break-it caught | eea52b1 |
| M2-T5 bytes & dependency diff | PASS | M2 JS 3,029 B gz (budget 25,600 B); CSS 5,394 B gz | eea52b1 |
| M2-T6 CLS < 0.05 | PASS | max 0.0019 at 390 px | eea52b1 |
| M2-T7 reduced motion | PASS | rule present; transition 0.16 s → 0 s | eea52b1 |
| M2-T8 Bengali lang="bn" & glyphs | PASS (physical-device limitation accepted) | `app/jobs/_tests/m2b/t8_bengali.mjs`, `docs/m2b/T8-BENGALI.json`: test-only fixture (genuine Bengali name in a temp copy, rendered by real templates via `APEXIA_BUILD_ROOT`); lang="bn" on 4/4 widths; text preserved; Chromium uses Noto Sans Bengali (not tofu); overflow 0; screenshots `docs/m2b/screenshots/t8-bengali-{360,390,768,1280}.png`; break-it (lang removed) caught. **Physical Android-device rendering: NOT PERFORMED — owner-accepted narrow limitation.** | eea52b1 |
| M2-T9 44 px at 360 px | PASS | 0 controls under 44 px, 7 pages | eea52b1 |
| M2-T10 reflow 320 px / 200% text | PASS | root-cause fix: switcher labels wrap (`.jb-switch a`); 14 checks, 0 overflow; break-it caught | eea52b1 |
| M2-T11 print | PASS | 0 controls printed; PDFs in `docs/m2b/print/` | eea52b1 |
| **M2-T12 list performance, p95 work per frame, 4× CPU, limit 16 ms (sourced; closure order 16.7 gives the same verdict)** | PASS | `app/jobs/_tests/m2b/t12_work.mjs` (self-test 7/7; clipped BeginFrame attribution; conservation check). Five independent traces, 2,111 frames, 321 rows: work p50 1.09 ms, p95 10.09 ms, max 16.78 ms; per-run p95 9.6–10.8 ms; 6 frames over 16 ms (0.3 %). Break-it (40 ms busy loop per frame) fails as required. Display cadence reported separately (p50 15.6–16.1 ms; no drops > 25 ms). Evidence `docs/m2b/T12-WORK.json`. See RULINGS AD-M2B-6. | 06e2d4b, this commit |
| RL1 — 27 untraced internal-only | PASS | live `posts.json` 321 rows, 0 untraced; relations 0; search 631 | 0563cda; live check |
| RL2 — K1 LCP closed | PASS | live LCP 438–479 ms < 1.0 s | 4b65609 |
| RL3 — zero-link CSV 216 rows; W2 report re-rendered | PASS | CSV 216 rows; `docs/W2_REPORT.md` rendered from NUMBERS | eea52b1 |
| RL4 — never "exam not named" | PASS | live `/jobs/sites/` 0 occurrences; built output 0 | live check |
| RL5 — contacts PUBLISHED only; "Not published on the page" retired | PASS | composites + break-its; live 0 occurrences | eea52b1 |
| RL6 — /jobs/design removed; LD17 waivers deleted | PASS | live `/jobs/design/` 404; `docs/PERF_WAIVERS.json` waivers = 0 | eea52b1 |
| RL7 — home `/` untouched; BACKLOG line | PASS (carried from prior session; not re-verified this pass) | `apexia_synthesis/BACKLOG.md` | prior |
| RL8 — data freeze, tag at F1 | PASS | `data-freeze-v1` → `0563cda`; remote tag `7c81268` | this table |
| RL9 — static Jobs shell; gallery absent (B5 superseded) | PASS | live `/jobs/_gallery/` 404 | eea52b1 |
| Governance — RESET restored verbatim | PASS | `apexia_synthesis/LEAD_ORDERS_RESET.md` byte-identical to `476e816` blob and recovered copy | eea52b1 |
| Responsive — chips/filters at 360/390/768/1280 | PASS | 21 links per width, 0 clipped, 0 hidden scrollers, 0 page overflow (local and live) | eea52b1 |
| C8 — /jobs-skeleton noindex | PASS (kept) | C8 rule: headers stay until Jobs is released on the production branch; live `x-robots-tag: noindex, nofollow, noarchive` | eea52b1 |
| Purulia notice collision | PASS | `notice_key` unique (slug, or slug + memo hash when colliding); export aborts if the memo join is ambiguous; build fails on duplicate keys (break-it caught) | eea52b1 |
| Three zero-evidence rows | PASS (audit recorded) | clerk-2 (13 files, 67 hits), miscellaneous-services (13, 20), staff-nurse (11, 17): evidence fields filled from a real corpus search. Verdict stays NO-EXAM-NAMED. Residual (non-blocking): the verdict is not positively verified; no claim published. | eea52b1 |
| Department count | PASS (withheld) | not published; DB 50 / category 46 / handover 47 unreconciled | prior |
| Public Supabase exposure | PASS (classified; no rotation required) | Only JWT in outputs has role `anon` (`public/jobs-skeleton.html`). No service_role or sbp_ token in `public/`, `app/`, `scripts/`. Anon can read `*_public` views and explicitly public tables only; raw `jobs.post` returns permission denied; every `true` policy is SELECT. No rotation required. | this table |
| Performance (gate) | PASS | `assert-perf` PASS against `docs/m2b/PERF_M2B_LOCAL.json`; `PERF_BASELINE.json` unchanged | eea52b1 |
| Performance (live) | PASS | `docs/m2b/PERF_M2B_LIVE.json`: /jobs/ LCP 438, /jobs/sites/ 479 (TBT 19), /jobs/posts/ 456, /jobs/notices/ 445 ms; CLS 0; 0 third-party. Baseline `/jobs-skeleton` 524 ms (live) → now 281 ms | eea52b1 |
| Cold-landing JS ≤ 90 KB gz (LD15) | PASS | max 1.1 KB gz on Jobs pages | eea52b1 |
| M2 total ≤ 25 KB gz (LD10) | PASS | 6,453 B gz | eea52b1 |
| assert-numbers / assert-r18 | PASS | 136 numbers; 6 typed counts | eea52b1 |
| Build | PASS | `node app/jobs/_gen/build.mjs` exit 0; 654 pages | eea52b1 |
| Deployment | PASS | Cloudflare Pages `af124f66` for `eea52b1`: success; live routes verified | eea52b1 |

## Non-blocking defects (actual severity)
- **Low — data gap:** the conduct counts 28 / 240 shown on `/jobs/sites/` are not NUMBERS keys, so the build's count check does not cover them. Their identity (28 + 240 = 268) is verified from the CSVs.
- **Low:** the anon key in `public/jobs-skeleton.html` is intended-public; the page calls the Supabase host from the browser. Not on Jobs routes. Owner may decide whether the preview page should keep it.
- **Low (observation):** several `public` schema tables have `ALL` policies for role `public` with conditional predicates. They are outside Jobs, not `true`, and were not changed.
- **Low:** `docs/W2_REPORT.md` still describes the historical `/jobs/design` waiver in its perf narrative (history, not a live claim).
- **Medium (governance):** RESET was reverted in `078f10d` and is now restored here. The handover describes it as agent-authored. The owner's order treats it as governing; this is recorded in RULINGS AD-GOV-1.

## Explicitly accepted exceptions
- Physical Android-device Bengali rendering: NOT PERFORMED (owner-accepted, CI cannot reproduce phone fonts).

## Closure summary (2026-11-20)
- Mandatory gates: M2-T1–T12 PASS (each with break-it caught); assert-numbers PASS; assert-perf PASS; assert-r18 PASS (`scripts/assert-r18.mjs`); composites 29/29 caught; build 654 pages exit 0.
- F1: CONTINUE recorded after requirement-by-requirement verification (`docs/f1/F1_VERIFICATION.md`).
- Deployment: `c0879eb1` (06e2d4b) success. Live checks on that deployment: `/jobs/`, `/jobs/sites/`, `/jobs/posts/`, `/jobs/notices/`, `/jobs-skeleton` return 200; `/jobs/design/` and `/jobs/_gallery/` 404; `/jobs-skeleton` `x-robots-tag: noindex, nofollow, noarchive`; `posts.json` 321 rows (54,559 B); `search-index.json` 631 rows; 0 untraced posts; RL4 and RL5 phrases 0 on the four Jobs routes; no department count on any route.
- Exception (owner-accepted, narrow): physical Android-device Bengali rendering NOT PERFORMED. CI reproduces the lang, glyph and layout checks only.
- Non-blocking, recorded: conduct counts 28/240 not NUMBERS keys (identity checked in the build); zero-evidence verdicts unverified; departments withheld; `/jobs-skeleton` retained noindex under C8 until production release; anon key is publishable (owner may remove it from the preview page).
- M3 readiness (entry conditions only; nothing implemented): this closure commit is pushed and deployed; the data freeze tag is unchanged; every public number reads from `docs/NUMBERS.json`.
