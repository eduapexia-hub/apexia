# APEXIA · JOBS — WAVE STATE
**Read at the start of every session and every wave, with `LEAD_ORDERS.md`.**
Status words only: **PASS · PARTIAL · OPEN · BLOCKED · WITHDRAWN**. A heading may say CLOSED
only if every line under it is PASS.

Updated: 2026-11-20 (W2 — fixes done, posts audited) · NUMBERS.json: 80 numbers, 5 identities, all PASS

## A. Items named in the lead's verdict (F1–F12)

| ID | item | status | artefact | commit |
|---|---|---|---|---|
| F1 | honest X-status table | **PASS** | `apexia_synthesis/W1_STATUS_TRUTH.md` | 62bdb4a |
| F2 | search index stale (406 vs expected ~672); latency measured in Python, not a browser | **PARTIAL** — index rebuilt to current data in W1 item 6; browser latency goes to **W3-SEARCH-LATENCY** | `docs/RECONCILIATION.md` §6 | 62bdb4a |
| F3 | research-added = 15 vs 13 added; webel removal never executed | **PASS** — row deleted, ledger re-derived, working shown | `docs/RECONCILIATION.md` §1 | 62bdb4a |
| F4 | departments 196/47/23/37; post_department 238/237; authority_post 379/380 | **PASS** — every figure defined and recomputed | `docs/RECONCILIATION.md` §3 | 62bdb4a |
| F5 | "236 posts have no exam link" vs 129 exam_post rows | **PASS** — the two numbers count different things; arithmetic shown | `docs/RECONCILIATION.md` §3b | 62bdb4a |
| F6 | exams 55/56 rows, 38/35 distinct; hosts 218/214; no-URL 45/49; 111/108 | **PASS** — each term defined, each move named | `docs/RECONCILIATION.md` §4, §5, §2 | 62bdb4a |
| F7 | `none-listed` means two things; routes moved from sandbox reads; HOT hosts on archive; 404-based conclusions; no alternate resolver | **PARTIAL** — split executed (LD3), sandbox removed as a route input, HOT reclassification deliverable in **W7-ROUTES** | `docs/RECONCILIATION.md` §2 | 62bdb4a |
| F8 | 36 "Not published" rows without a recorded read URL | **PARTIAL** — column added and populated as far as the record supports; the reads themselves are **W3-CONTACTS** | `docs/RECONCILIATION.md` §7 | 62bdb4a |
| F9 | secret scan cannot be "fixed" by env injection; no RLS audit | **PARTIAL** — claim withdrawn in the handover; allowlist + RLS audit is **W4-RLS** | `HANDOVER PART J2` | 62bdb4a |
| F10 | static export has no API route; "server fallback in M4" has no home | **PARTIAL** — claim withdrawn; decision recorded as **D31**, the fallback becomes a Supabase RPC or Pages Function, decided in **W14** | `HANDOVER PART J2` | 62bdb4a |
| F11 | stale component path in the report | **PASS** — corrected to `app/jobs/design/` everywhere | this file + handover | 62bdb4a |
| F12 | status colours are not derivable from the four locked colours | **PARTIAL** — every derived colour now carries its formula; the honest statement is that they are **chosen and logged**, not derived, and the proof pack lands in **W4-M2A-PROOF** | `docs/COLOUR_PROVENANCE.md` | 62bdb4a |

## B. X-items, honest status (supersedes "11 of 13")

| ID | item | status | artefact | commit |
|---|---|---|---|---|
| X1 | discovery sweep | **PARTIAL** — pass B PASS (13 added, WB-DA 21/21); pass A 3 of 49 resolved; pass C OPEN (**W5**, **W6**) | `ADDITIONS.md` | earlier |
| X2 | posts from real tables | **PARTIAL** — extraction PASS; exam-link and post-junk audits are **W2** | `M2_WAVE_X1_X13.md` | earlier |
| X3 | vacancy ≠ notice | **PASS** | `M2_WAVE_X1_X13.md` §X3 | earlier |
| X4 | exit tests | **PASS** — 9/9 with break-it | `X4_EXIT_TESTS.md` | earlier |
| X5 | corpus ids | **PASS** | `X5_CORPUS_IDS.csv` | earlier |
| X6 | registers | **PARTIAL** — coverage PASS; specialised universities, ULBs and Notified Areas are **W5-VOLUMES** | `M2_WAVE_X1_X13.md` §X6 | earlier |
| X7 | contacts | **PARTIAL** — four states PASS; read-URL audit is **W3-CONTACTS** | `docs/RECONCILIATION.md` §7 | 62bdb4a |
| X8 | search | **PARTIAL** — golden set PASS in Python; browser latency and rebuilt index are **W3-SEARCH** | `X8_SEARCH.md` | earlier |
| X9 | engine truth | **PARTIAL** — two-egress map PASS; repeat runs, DoH re-resolution, listing-page hashes, Save Page Now are **W7-ROUTES** | `M2_WAVE_X1_X13.md` §X9 | earlier |
| X10 | watch config before/after | **PARTIAL** — method sets rebuilt on LD3; production-egress re-derivation is **W7-ROUTES** | `docs/RECONCILIATION.md` §2 | 62bdb4a |
| X11 | C4 closed | **PASS** | `PROBE_WORKER_LOG.md` | earlier |
| X12 | secret scan | **PARTIAL** — scan PASS; allowlist + RLS audit are **W4-RLS** | this file | 62bdb4a |
| X13 | optional relay | **WITHDRAWN** (LD8/LD1) | this file | 62bdb4a |
| M2a | design system | **PARTIAL** — tokens/primitives built and live; proof pack is **W4-M2A-PROOF** | `M2A_CHECKS.md` | earlier |


## D. W2 — ADDENDUM 1 fixes (FX) and posts (W2-A…D)

| ID | item | status | artefact | commit |
|---|---|---|---|---|
| FX1 | W1 evidence re-sent (table, break-its, R13) | **PASS** | report §2–§3 | this wave |
| FX2 | the link T9 lost + LD11 harness | **PASS** | `apexia_kit/tools/db_checksum.py`, `t9_restore.py` | this wave |
| FX3 | full route table + 2 identities | **PASS** | `docs/RECONCILIATION.md` §7 | this wave |
| FX4 | document rendered from a template | **PASS** | `docs/RECONCILIATION.tmpl.md` | this wave |
| FX5 | live-claim audit and suppression | **PASS** | `docs/LIVE_CLAIM_AUDIT.md` | this wave |
| FX6 | performance baseline + gate | **PASS** | `docs/PERF_BASELINE.json`, `docs/BUDGETS.md`, `app/jobs/_tests/assert-perf.mjs` | this wave |
| W2-A | exam-link audit | **PARTIAL** — all 236 scanned, 9 links fixed, 6 rejected; per-post hand check is `W2-A2` | `apexia_synthesis/w2/W2A_EXAM_LINKS.json` | this wave |
| W2-B | post junk | **PASS** — 4 artefacts deleted, 3 short names kept with reasons | `apexia_synthesis/w2/W2B_JUNK.md` | this wave |
| W2-B2 | per-post `source_line` provenance | **OPEN** | — | — |
| W2-C | merged exams | **PASS** — `jobs.exam.variants`, 35 exams, 16 multi-row | `apexia_synthesis/w2/W2_REPORT.md` | this wave |
| W2-D | categories | **PARTIAL** — 19 categories sum to 277; 18 register-member rows need a remap | `apexia_synthesis/w2/W2D_CATEGORIES.md` | this wave |
| W2-D2 | remap the 18 register members, then delete | **OPEN** | — | — |
| W2-A2 | hand-check every remaining zero-link post | **OPEN** | — | — |
| W2-PERF-LCP | LCP for a client-rendered route in headless Chromium | **OPEN** | `docs/BUDGETS.md` §4 | — |

## C. Task IDs opened by the W1 wave

| ID | task | status | wave |
|---|---|---|---|
| W1-A | bootstrap: LEAD_ORDERS, WAVE_STATE, handover corrections | **PASS** | W1 |
| W1-B1 | research-added ledger and the webel duplicate | **PASS** | W1 |
| W1-B2 | hosts, watch rows, route-state split (LD2, LD3) | **PASS** | W1 |
| W1-B3 | departments, post_department, authority_post, exam links | **PASS** | W1 |
| W1-B4 | exams 55/56 and 38/35 with the merge list | **PASS** | W1 |
| W1-B5 | hosts 218→214 and no-URL 45→49, bodies named | **PASS** | W1 |
| W1-B6 | public files vs database, search index rebuilt | **PASS** | W1 |
| W1-C | NUMBERS.json + reconcile build test + break-it | **PASS** | W1 |
| W2-POSTS | exam-link audit and post-junk audit | **OPEN** | W2 |
| W3-SEARCH | index rebuilt in the generator, browser latency | **OPEN** | W3 |
| W3-CONTACTS | read_url audit, 25 re-reads, phone-number proof | **OPEN** | W3 |
| W4-LEAK | leak test, live URLs, freshness wording (LD4) | **OPEN** | W4 |
| W4-RLS | anon-write audit, allowlist (LD9), gitleaks re-run | **OPEN** | W4 |
| W4-M2A-PROOF | M2a proof pack, colour provenance, break-it ×4 (LD6) | **OPEN** | W4 |
| W5-PASSA | X1 pass A by corpus grep, igod, Wikidata lead, archive | **OPEN** | W5 |
| W5-VOLUMES | 6 specialised universities, ULBs, Notified Areas (R14 quotes) | **OPEN** | W5 |
| W6-CRAWL | X1 pass C crawl, batches of 25, robots, resumable | **OPEN** | W6 |
| W7-ROUTES | production-egress matrix, repeats, DoH, listing pages, SPN | **OPEN** | W7 |
