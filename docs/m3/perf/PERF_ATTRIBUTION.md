# M3 Performance attribution (Step 6)

Script: `app/jobs/life/_tests/perf_attribution.py` (new; the T12-Life harness `a11y_perf_test.py` was not modified). Protocol: CrRendererMain RunTask durations, first two tasks excluded, 5 traces per mode, same 40-click sequence as T12-Life. Raw output: `docs/m3/perf/attribution.json`.

## Measurements (build apexia-life-5074e870f6e8)

| Mode | Observations | p50 ms | p95 ms | max ms | > 16 ms | > 50 ms |
|---|---|---|---|---|---|---|
| idle | 16 | 0.04 | 0.07 | 0.18 | 0 | 0 |
| interaction | 5892 | 0.11 | 1.35 | 78.18 | 1 | 1 |
| audit | 482 | 0.01 | 0.03 | 50.41 | 5 | 1 |
| combined | 6960 | 0.07 | 1.07 | 54.22 | 9 | 2 |

- **idle**: the page alone produces no long task.
- **interaction** (Apexia application code only): one long task in 5,892 observations, 78.18 ms. Its children are V8 major garbage collection (MajorGC 13.25 ms, mark-compact 13.19 ms, external second-pass callbacks 64.83 ms). The collector ran during an application click. It is not proven that the application's allocations caused it.
- **audit** (axe-core scan, dev tooling only): all 5 long tasks have `TimerFire` as the largest child. This is the axe scan running on the page's main thread. It is tooling cost, not Apexia code.
- **combined**: 9 long tasks, a mix of the two. The two sources add up, as expected.

## Attribution

- Tooling (axe): confirmed, by recorded `TimerFire` children, in audit-only and combined modes.
- Application-side: NOT CONFIRMED. The one interaction-only long task is dominated by GC, which runs when allocation is high. The most plausible application-side allocation is the dashboard re-evaluating all 35 exams and rebuilding the list on each filter click (`renderDashboard` → `resultsFor`). That is a candidate, not a finding.
- Garbage collection: the largest child of the only interaction-only long task. Its trigger is not established.
- Browser tooling beyond the audit: not separately isolated.

## Fix decision

No code change was made. The candidate fix (memoise evaluation results per profile and avoid per-click re-evaluation) cannot be validated at this sample size: one long task in 5,892 interactions. A change without a measured effect would be an unverified change, so it is not made. Next measurable step: count GC events per 40-click run before and after a change, over more traces.

## Relation to the T12-Life pooled maximum

The pooled maximum in the T12-Life harness varied between runs: 96.21, 87.90, 100.41, 84.79, 117.79, 50.60 and 106.44 ms. The attribution run's interaction-only maximum was 78.18 ms, in the same range. The attribution work does not explain the entire recurring pooled tail. The T12 harness is unchanged and the gate (p95 ≤ 16 ms) passes in every run.

