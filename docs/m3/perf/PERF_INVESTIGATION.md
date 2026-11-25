# M3 Life — investigation of the 96 ms main-thread task

**Adaptation label:** the T12-Life measurement is an M3 adaptation. It is **NOT comparable** to the M2 T12 figure (which used the `/jobs/posts/` scroll workload and a per-frame work definition). Thresholds are unchanged: 16 ms. rAF-interval measurement is not used.

## 1. What happened
- The 96 ms task (96.21 ms) appeared in the accessibility/performance run (`a11y_perf_test.py`). That run first visited all 38 Life pages in one tab, then traced the dashboard.
- The harness recorded only the duration, not the task's children, so the cause could not be read from that run.

## 2. Reproduction
| Scenario | Tasks | p50 | p95 | Max | > 16 ms | > 50 ms | Result |
|---|---|---|---|---|---|---|---|
| Interaction, warm, 5 traces × 40 filter clicks (final build) | 5,922 | 0.10 | 1.17 | 11.78 | 0 | 0 | Clean |
| Same 38-page prelude, then traced dashboard clicks (final build) | 1,392 | 0.10 | 1.64 | 36.32 | 1 | 0 | One MajorGC task |
| Cold loads, 5 fresh contexts (final build) | 147–211 per run | — | — | 34.02 | 9 total | 0 | Page-load work |
| Accessibility/performance run, pooled 5 traces (final build) | 6,941 | 0.09 | 1.01 | 87.90 | ≥1 | ≥1 | Includes a GC pause |

Note on the last row: the pooled 96 ms figure from the earlier run did not recur at 96 ms. A pause of 87.90 ms did occur on the final build, so the earlier outlier is not a one-off.

## 2a. Recurrence (corrects an earlier statement)
Earlier this report said the 96 ms task did not recur. That was too strong. The pooled accessibility/performance run has shown a maximum of 84–100 ms in four separate runs:

| Run (in order) | Pooled max |
|---|---|
| 1 (earlier session) | 96.21 ms |
| 2 (previous run) | 87.90 ms |
| 3 (this run, before the final rebuild) | 100.41 ms |
| 4 (this run, final build 80f72ea0d2b6) | 84.79 ms |

The interaction-only trace (no axe run first) has stayed under 12 ms in every run. The 38-page-prelude reproduction showed a 36 ms major GC.
Working hypothesis, NOT confirmed: the accessibility harness runs axe-core in the same tab before tracing. axe-core allocates heavily, so a major GC can fall inside the traced window. This is untested. The harness does not record per-task children, so it cannot attribute these tasks. Next step: record children per long task in that harness, and run the performance trace in a fresh context. Do not alter the harness to get a lower number.

## 3. Attribution
- The reproduced long task (36.32 ms, prelude scenario) has children `MajorGC`, `V8.GC_MARK_COMPACTOR`, `V8.GC_HEAP_EXTERNAL_SECOND_PASS_CALLBACKS`. **No Apexia script runs inside it.** It is V8 garbage collection on the renderer main thread, triggered by heap growth from many navigations in one tab. That is a test-session condition, not a candidate flow.
- Cold-load long tasks (17–34 ms) contain `EvaluateScript`, `MinorGC`, and `HTMLDocumentParser` preload work. That is page-load cost, not interaction frame work.
- The interaction path (filter clicks) has no task over 12 ms.

## 4. Conclusion and status
- **Origin:** V8 garbage collection during a heavy multi-navigation test session. Not an Apexia interaction. **Not confirmed as the exact 96 ms task**: the reproduced GC pause is 36 ms, and the 87.90 ms pause on the final build came from the pooled run, whose children were not recorded.
- **Application fix:** none made, because no application-attributable cause was found in the interaction path. The harness was not changed and no workload was removed.
- **Open candidate (page load):** script evaluation on cold load (up to 34 ms). Possible fix: defer non-critical script evaluation. Not implemented in this run.
- **Open measurement gap:** the accessibility/performance harness does not record per-task children, so it cannot attribute a long task. It should be extended to do so.

## 5. Files
`app/jobs/life/_tests/perf_investigate.py`, `perf_cold_start.py`, `perf_repro_sequence.py`; outputs in `docs/m3/perf/` (`long_tasks.json`, `cold_start.json`, `repro_sequence.json`, `*_run.txt`).
