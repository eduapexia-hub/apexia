# M2-T12 list performance: BLOCKED record (M4 completion pass)

Status: **BLOCKED.** Not PASS. The threshold (16 ms p95), the method, the instrument and the acceptance record are unchanged. M4 remains open while this gate is blocked.

## Exact benchmark
- Instrument: `app/jobs/_tests/m2b/t12_work.mjs` (unchanged). Copies differ only in the Playwright module path (`docs/m4/evidence/t12/tools/t12_work_pw149.mjs`) and the repo root constant; the control copy also reads `T12_PATH`.
- Command (candidate): `T12_OUT=<file> node docs/m4/evidence/t12/tools/t12_work_pw149.mjs http://localhost:8790`
- Workload: `/jobs/posts/`, viewport 390×844, 4× CPU throttle, 5 traces, 2 warm-up frames per trace, all rows revealed by load-more, then 4 s scroll in 120 px steps.
- Threshold: p95 main-thread work per frame ≤ 16 ms.

## Host and environment
- Sandbox Linux (kernel 6.1), 2 vCPU, Node v20.20.2, Chromium 131 via Playwright 1.49.1 (accepted record version).
- The repo lock file pins Playwright 1.65.1 (`/home/user/work/perf-tools`). The same control result was obtained under both versions (16.52 ms and 16.47 ms), so the version is not the cause.

## Accepted baseline (historical, not reproduced on this host)
- `docs/m2b/FINAL_ACCEPTANCE_MATRIX.md`: a5fae76 local p95 7.19 ms; live alias p95 7.05 ms (`docs/m2b/T12-LIVE-a5fae76.json`).
- Re-run of a5fae76 on this host in the previous session: p95 18.5 ms.

## Controlled runs on this host (max three, as bounded)
| Run | Target | Playwright | p50 ms | p95 ms | Raw file |
|---|---|---|---|---|---|
| 1 | Live preview `https://1aba7e89.apexiawb.pages.dev` (e653fb1, accepted live method) | 1.65.1 | 15.92 | 18.31 | `docs/m4/evidence/t12/raw/T12-live-preview-e653fb1-run1.json` |
| 2 | Plain 321-row control page (no CSS, no JS, 321 `li.jb-row`) | 1.49.1 | 4.91 | 16.47 | `docs/m4/evidence/t12/raw/RUN2-control-pw1.49.1.json` |
| 3 | Current candidate, local build on port 8790 | 1.49.1 | 14.55 | 18.84 | `docs/m4/evidence/t12/raw/RUN3-candidate-pw1.49.1-local8790.json` |

Earlier control (same host, Playwright 1.65.1): p95 16.52 ms (`docs/m4/evidence/t12/raw/ctrl.json`).

## Interpretation
- A page with no CSS and no JavaScript, of the same row count, already exceeds 16 ms p95 under the accepted instrument on this host. The page's own design cannot pass here.
- The candidate is within about 0.3 ms of the control floor in the earlier variant sweep, which is evidence that the excess is host-bound. This is an interpretation from measurements, not a proven cause.
- Disclosure: the previous session ran additional local CSS variants (hover rules, `content-visibility`, row containment) beyond the three-run bound. Their raw summaries are in `docs/m4/evidence/t12/raw/` (`vB.json`, `v8814.json`, `v8815.json`). Those variants were not adopted; the page design is unchanged.

## Hover profile (for the record)
Profiling with the same workload (`docs/m4/evidence/t12/tools/prof.mjs`) attributes renderer time to paint, synthetic mouse-move hit testing after each scroll, and the driver's animation-frame scroll loop. The link hover rules in `app/jobs/_shared/primitives.css` contributed measurable paint. Removing them was not adopted because it changes the link affordance of the accepted design, and it did not pass the gate.

## Exact requirement for a valid measurement
A host with the accepted capacity (the environment used for `a5fae76` in `docs/m2b/FINAL_ACCEPTANCE_MATRIX.md`), or the same instrument run against a host whose plain 321-row control is at or below 16 ms p95 with the candidate under the same conditions. Under the accepted instrument, the candidate must then meet p95 ≤ 16 ms over the five traces, with raw trace output saved.

## Not done
- No threshold change, no methodology change, no fixture reduction, no waiver.
- The instrument does not write raw trace files; the JSON outputs above are its per-run summaries.
