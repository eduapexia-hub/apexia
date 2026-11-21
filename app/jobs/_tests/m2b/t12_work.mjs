// APEXIA · M2-T12 — list performance, main-thread frame-production WORK (owner ruling, final closure).
// Threshold: p95 main-thread work per frame <= 16 ms (no relaxation). NOT the rAF interval (display cadence,
// reported separately). Work = union of renderer-main-thread RunTask busy intervals (JS, event handling,
// style, layout, paint, other main-thread tasks) clipped to the frame window [BeginFrame_k, BeginFrame_k+1).
// Idle time and waiting for the next refresh are excluded by construction (only busy intervals are summed).
// Protocol: 5 independent traces; first 2 frames of each trace excluded (warm-up).
import { spawnSync } from "node:child_process";
import { writeFileSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
export const THRESHOLD_MS = 16;
const pct = (a, f) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * f))] : NaN; };
const r2 = (x) => Math.round(x * 100) / 100;

// Pure instrument. events: Chrome trace events (ts/dur in microseconds).
// rendererPid/tid: CrRendererMain. Returns per-frame busy work (ms) and display cadence (ms).
// ROOT CAUSE FIXED (2026-11-20): BeginFrame events were pooled across ALL processes. A Chrome trace also
// contains Scheduler::BeginFrame on the browser process (CrBrowserMain), which split the timeline into ~2x
// windows (display cadence p50 8–15 ms instead of 16.67). Only the renderer's own compositor-thread
// BeginFrame defines a display frame. compositorTid is required for the live measurement.
export function computeFrames(events, rendererPid, rendererTid, { warmup = 2, compositorTid = null } = {}) {
  const busy = events
    .filter((e) => e.ph === "X" && e.name === "RunTask" && e.pid === rendererPid && e.tid === rendererTid)
    .map((e) => [e.ts, e.ts + e.dur])
    .sort((a, b) => a[0] - b[0]);
  const beginFrames = events
    .filter((e) => e.ph === "X" && e.name === "Scheduler::BeginFrame" && e.pid === rendererPid &&
      (compositorTid === null || e.tid === compositorTid))
    .map((e) => e.ts).sort((a, b) => a - b);
  // union of busy intervals (merges nested / overlapping RunTask so nothing is double-counted)
  const merged = [];
  for (const [s, e] of busy) {
    if (merged.length && s <= merged[merged.length - 1][1]) merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], e);
    else merged.push([s, e]);
  }
  // Attribution: busy time is CLIPPED to each frame window [BeginFrame_k, BeginFrame_k+1). Nothing is
  // dropped: a window that is fully busy reads its full length (16.67 ms, over the 16 ms threshold), so an
  // overrun cannot hide. Summed over all windows, the work equals the total busy time (conservation test).
  const frames = [];
  for (let k = 0; k + 1 < beginFrames.length; k++) {
    const a = beginFrames[k], b = beginFrames[k + 1];
    let w = 0;
    for (const [s, e] of merged) { if (e <= a) continue; if (s >= b) break; w += Math.min(e, b) - Math.max(s, a); }
    frames.push({ start_us: a, interval_ms: (b - a) / 1000, work_ms: w / 1000 });
  }
  const f = frames.slice(warmup);
  return { frames: f, cadence_ms: f.map((x) => x.interval_ms), work_ms: f.map((x) => x.work_ms) };
}

// Validator: rejects a measurement whose p95 frame work exceeds the threshold. Also reports frames over it.
export function validateT12(work_ms) {
  const p95 = pct(work_ms, 0.95);
  return { pass: work_ms.length > 0 && p95 <= THRESHOLD_MS, p50: r2(pct(work_ms, 0.5)), p95: r2(p95), max: r2(Math.max(...work_ms)),
           frames: work_ms.length, frames_over_threshold: work_ms.filter((x) => x > THRESHOLD_MS).length, threshold_ms: THRESHOLD_MS };
}

// ---- synthetic self-test: the validator and instrument must REJECT a trace that has a frame over 16 ms ----
export function selfTest() {
  // Sequential, non-overlapping tasks (a single thread runs one task at a time): a task starts at the later of
  // its frame start + 100 us and the end of the previous task, so an overrun delays the next task.
  const mk = (workList) => {
    const ev = []; let cursor = 0;
    workList.forEach((w, k) => {
      const frameStart = k * 16667;
      ev.push({ ph: "X", name: "Scheduler::BeginFrame", pid: 1, tid: 1, ts: frameStart, dur: 1 }); // renderer frame clock
      const start = Math.max(frameStart + 100, cursor);
      ev.push({ ph: "X", name: "RunTask", pid: 1, tid: 1, ts: start, dur: w * 1000 });
      cursor = start + w * 1000;
    });
    return ev;
  };
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const good = computeFrames(mk(Array(200).fill(4)), 1, 1, { warmup: 0 });
  const bad = computeFrames(mk([...Array(180).fill(4), ...Array(20).fill(30), 4]), 1, 1, { warmup: 0 }); // 10% of frames carry a 30 ms task
  const spike = computeFrames(mk([4, 4, 25, 4, 4, 4]), 1, 1, { warmup: 0 }); // one 25 ms task
  const vGood = validateT12(good.work_ms), vBad = validateT12(bad.work_ms), vSpike = validateT12(spike.work_ms.concat(Array(40).fill(4)));
  const cons = mk([4, 30, 4, 4, 20, 4, 4]); const consF = computeFrames(cons, 1, 1, { warmup: 0 });
  const totalBusy = cons.filter((e) => e.name === "RunTask").reduce((x, e) => x + e.dur, 0) / 1000;
  const checks = {
    work_measured_exactly: Math.abs(good.work_ms[0] - 4) < 0.01,
    good_trace_accepted: vGood.pass === true,
    bad_trace_rejected: vBad.pass === false && vBad.p95 > THRESHOLD_MS,
    spike_detected: spike.work_ms.some((x) => x > THRESHOLD_MS),
    work_conserved_across_windows: (() => {
      const ev = mk([4, 30, 4, 4, 20, 4, 4, 4]);
      const lastBegin = Math.max(...ev.filter((e) => e.name === "Scheduler::BeginFrame").map((e) => e.ts));
      const firstBegin = Math.min(...ev.filter((e) => e.name === "Scheduler::BeginFrame").map((e) => e.ts));
      // independent: busy time inside [firstBegin, lastBegin), from the raw tasks (no merging needed: tasks don't overlap)
      let independent = 0;
      for (const e of ev) if (e.name === "RunTask") independent += Math.max(0, Math.min(e.ts + e.dur, lastBegin) - Math.max(e.ts, firstBegin));
      const windowed = sum(computeFrames(ev, 1, 1, { warmup: 0 }).work_ms) * 1000;
      return Math.abs(windowed - independent) < 1;
    })(),
    nested_tasks_not_double_counted: (() => { const ev = mk([4, 4]); ev.push({ ph: "X", name: "RunTask", pid: 1, tid: 1, ts: 150, dur: 2000 }); return Math.abs(computeFrames(ev, 1, 1, { warmup: 0 }).work_ms[0] - 4) < 0.01; })(),
    idle_excluded: (() => { const ev = mk([4, 4, 4]); const f = computeFrames(ev, 1, 1, { warmup: 0 }).work_ms; return f.length === 2 && f.every((x) => Math.abs(x - 4) < 0.01); })(),
    // regression for the root cause: a BeginFrame from another process (browser) must not create frame windows
    other_process_beginframe_ignored: (() => {
      const ev = mk([4, 4, 4, 4]);
      const base = computeFrames(ev, 1, 1, { warmup: 0 });
      const extra = ev.concat([{ ph: "X", name: "Scheduler::BeginFrame", pid: 2, tid: 2, ts: 8000, dur: 1 },
                               { ph: "X", name: "Scheduler::BeginFrame", pid: 2, tid: 2, ts: 25000, dur: 1 }]);
      const withExtra = computeFrames(extra, 1, 1, { warmup: 0 });
      return withExtra.work_ms.length === base.work_ms.length && withExtra.cadence_ms.every((x, i) => Math.abs(x - base.cadence_ms[i]) < 0.01);
    })(),
  };
  return { checks, pass: Object.values(checks).every(Boolean), vBad, vSpike };
}

// ---- live measurement on the built site ----
async function live(base, runs) {
  // N comes from NUMBERS.json (LEAD_ORDERS M2-T12: "for N rows read from NUMBERS.json"); the page must render exactly N.
  const N = JSON.parse(readFileSync(join(REPO, "docs/NUMBERS.json"), "utf8")).numbers.find((n) => n.id === "files.posts_json").value;
  const { chromium } = await import("/home/user/work/perf-tools/node_modules/playwright/index.mjs");
  const browser = await chromium.launch({ channel: "chromium" });
  const out = [];
  try {
    for (let i = 0; i < runs; i++) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.goto(base + "/jobs/posts/", { waitUntil: "load" });
      for (let k = 0; k < 10; k++) { const m = page.locator("[data-load-more]:not([disabled])"); if (!(await m.count())) break; await m.first().click(); }
      const rows = await page.$$eval("li.jb-row", (els) => els.filter((e) => !e.hidden && getComputedStyle(e).display !== "none").length);
      if (rows !== N) throw new Error(`T12: /jobs/posts/ rendered ${rows} rows, NUMBERS files.posts_json = ${N}`);
      const events = [];
      cdp.on("Tracing.dataCollected", (d) => events.push(...d.value));
      const done = new Promise((res) => cdp.once("Tracing.tracingComplete", res));
      await cdp.send("Tracing.start", { categories: "-*,devtools.timeline,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.frame,blink,cc,toplevel,viz", transferMode: "ReportEvents" });
      await page.evaluate(() => new Promise((res) => { let y = 0; const t0 = performance.now(); (function s() { window.scrollTo(0, (y += 120)); if (performance.now() - t0 < 4000) requestAnimationFrame(s); else res(); })(); }));
      await cdp.send("Tracing.end"); await done;
      // the tab's renderer main thread = CrRendererMain with the most RunTask events
      const counts = {};
      for (const e of events) if (e.name === "RunTask" && e.ph === "X") { const k = `${e.pid}/${e.tid}`; counts[k] = (counts[k] || 0) + 1; }
      const names = {}; for (const e of events) if (e.ph === "M" && e.name === "thread_name") names[`${e.pid}/${e.tid}`] = e.args.name;
      const main = Object.entries(counts).filter(([k]) => names[k] === "CrRendererMain").sort((a, b) => b[1] - a[1])[0][0];
      const [pid, tid] = main.split("/").map(Number);
      const compTid = Object.keys(names).filter((k) => k.startsWith(pid + "/") && names[k] === "Compositor").map((k) => +k.split("/")[1])[0];
      if (compTid === undefined) throw new Error("T12: renderer Compositor thread not found in trace");
      const c = computeFrames(events, pid, tid, { warmup: 2, compositorTid: compTid });
      out.push({ run: i + 1, rows_shown: rows, renderer: main, frames: c.work_ms.length, work: validateT12(c.work_ms), cadence: { p50: r2(pct(c.cadence_ms, 0.5)), p95: r2(pct(c.cadence_ms, 0.95)), max: r2(Math.max(...c.cadence_ms)), dropped_frames_over_25ms: c.cadence_ms.filter((x) => x > 25).length }, work_ms_all: c.work_ms.map(r2) });
      await ctx.close();
    }
  } finally { await browser.close(); }
  return out;
}

async function main() {
  const st = selfTest();
  console.log(`selftest: ${st.pass ? "PASS" : "FAIL"} ${JSON.stringify(st.checks)}`);
  if (!st.pass) { writeFileSync(join(REPO, "docs/m2b/T12-WORK.json"), JSON.stringify({ selftest: st }, null, 1)); process.exit(1); }
  const base = process.argv[2] || "http://127.0.0.1:8123";
  const runs = await live(base, 5);
  const allWork = runs.flatMap((r) => r.work_ms_all);
  const pooled = validateT12(allWork);
  const perRunP95 = runs.map((r) => r.work.p95);
  const pass = pooled.pass && st.pass;
  const out = { test: "M2-T12", threshold_ms: THRESHOLD_MS, definition: "p95 main-thread frame-production work per frame (RunTask busy union, clipped to BeginFrame windows, idle excluded) <= 16 ms; display cadence reported separately",
    environment: { browser: "Chromium (Playwright 1.49.1)", device: "390x844, 4x CPU throttle", workload: "/jobs/posts/ with all rows revealed by load-more, then 4 s scroll in 120 px steps (unchanged T12 workload)", base, runs: 5, warmup_frames_excluded: 2 },
    selftest: st, runs, pooled: { frames: allWork.length, p50: pooled.p50, p95: pooled.p95, max: pooled.max, frames_over_threshold: pooled.frames_over_threshold, per_run_p95: perRunP95 },
    verdict: pass ? "PASS" : "FAIL" };
  writeFileSync(process.env.T12_OUT || join(REPO, "docs/m2b/T12-WORK.json"), JSON.stringify(out, null, 1));
  console.log(`T12 ${out.verdict}: pooled frames=${pooled.frames} p50=${pooled.p50} ms p95=${pooled.p95} ms max=${pooled.max} ms over16=${pooled.frames_over_threshold}; per-run p95=${perRunP95.join(",")}`);
  process.exit(pass ? 0 : 1);
}
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) main();
