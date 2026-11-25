# W1 — STATUS TRUTH (F1)

**The honest table.** Supersedes "11 of 13 PASS", "M2 CLOSED" and every green heading that had a
PARTIAL line under it. Status words: PASS · PARTIAL · OPEN · BLOCKED · WITHDRAWN.

Evidence for each line is a committed file or a command in `docs/RECONCILIATION.md` §1–§8.
Numbers are keys in `docs/NUMBERS.json`.

## The lead's verdict, item by item

| id | verdict | status now | what made it pass, or what is still owed |
|---|---|---|---|
| F1 | statuses were not honest | **PASS** | this file; every line about a wave carries a task ID |
| F2 | index stale (406), 8.4 ms was Python | **PARTIAL** | index rebuilt: `files.search_index` = 671 = 277+352+35+7; latency withdrawn; browser latency is `W3-SEARCH` |
| F3 | 15 research-added vs 13 | **PASS** | duplicate `WB-ADD-001` deleted; 214+49+14 = 277; §1 |
| F4 | departments 196/47/23/37; 238/237; 379/380 | **PASS** | 196 withdrawn (hand tally); 37 measured (Section B blocks); 23 + 24 + 3 = 50; 237 and 380 read from the DB; §3 |
| F5 | 236 + 129 ≠ 352 | **PASS** | 116 + 236 = 352; 129 is link rows, not posts; the "27" was my heuristic's additions; §3 |
| F6 | 55/38 vs 56/35; 218/214; 45/49; 219; 111/108 | **PASS** | §4, §5: every term defined, every move named, "219" withdrawn |
| F7 | `none-listed` overloaded; sandbox routes; HOT on archive; 404s; one resolver | **PARTIAL** | split done; 13 hostless watch rows deleted; 6 HOT hosts demoted with a reason on the row; 404 conclusion withdrawn; three-run matrix is `W7-ROUTES` |
| F8 | 36 "Not published" with no page on record | **PARTIAL** | `read_url` stored per row; 10 unrecorded rows moved to NOT-YET-READ (36 → 25); reading the pages is `W3-CONTACTS` |
| F9 | secret scan cannot be cleaned by env injection; no RLS audit | **PARTIAL** | claim withdrawn in the handover; allowlist + real INSERT/UPDATE/DELETE audit is `W4-RLS` |
| F10 | static export has no API route | **PASS** (as a concession) | "server fallback in M4" withdrawn; decision D31 records that the fallback is a Supabase RPC or a Pages Function, to be chosen in W14 |
| F11 | stale component path | **PASS** | `app/jobs/design/`; force-checked by the deployment build itself |
| F12 | status colours not derivable from four locked colours | **PARTIAL** | conceded in `docs/COLOUR_PROVENANCE.md`; all ten pairs measured (8.45:1 lowest); greyscale proof is `W4-M2A-PROOF` |

## The X-items, honestly

| id | status | still owed |
|---|---|---|
| X1 discovery | **PARTIAL** | pass B PASS (13 DAs); pass A 3 of 49; pass C not run (`W5-PASSA`, `W6-CRAWL`) |
| X2 posts | **PARTIAL** | extraction PASS; audits are `W2-POSTS` |
| X3 vacancy ≠ notice | **PASS** | — |
| X4 exit tests | **PASS** | 9/9 with break-it |
| X5 corpus ids | **PASS** | — |
| X6 registers | **PARTIAL** | 6 specialised universities, ULBs, Notified Areas (`W5-VOLUMES`) |
| X7 contacts | **PARTIAL** | four states PASS; read audit `W3-CONTACTS` |
| X8 search | **PARTIAL** | 17/17 in Python; browser latency `W3-SEARCH` |
| X9 engine truth | **PARTIAL** | two egresses PASS; three-run matrix `W7-ROUTES` |
| X10 watch config | **PARTIAL** | rebuilt on LD3; production-egress re-derivation `W7-ROUTES` |
| X11 C4 | **PASS** | — |
| X12 secret scan | **PARTIAL** | scan PASS; `W4-RLS` |
| X13 relay | **WITHDRAWN** | LD1 |
| M2a design | **PARTIAL** | live; proof pack `W4-M2A-PROOF` |

## What this wave did not touch

Nothing in `app/learn`, `components/`, `lib/` — the frozen lesson overlay is intact and the build
would have refused the deploy if it were not (R15). No production branch change: the preview is the
`jobs/m0-skeleton` Pages deployment (LD6).
