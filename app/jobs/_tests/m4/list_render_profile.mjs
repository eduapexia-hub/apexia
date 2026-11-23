// APEXIA · M4 list-render PROFILE (not a T12 campaign; no pass/fail threshold).
// Separates, for /jobs/posts/ on a built site:
//   A. network + navigation + startup  (Navigation Timing, resource sizes, main-thread metrics at load)
//   B. list render                     (main-thread script/style/layout time and click-to-DOM time per load-more step)
// and records a CPU profile of the load-more sequence to find the hot functions.
// Same device settings as T12 (390x844, 4x CPU throttle), same fixture (N from docs/NUMBERS.json).
// Usage: node list_render_profile.mjs <baseUrl> <outJson> [runs]
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const [base, outPath, runsArg] = process.argv.slice(2);
const runs = parseInt(runsArg || "3", 10);
const N = JSON.parse(readFileSync(join(REPO, "docs/NUMBERS.json"), "utf8")).numbers.find((n) => n.id === "files.posts_json").value;
const { chromium } = await import("/home/user/work/perf-tools-149/node_modules/playwright/index.mjs");

const metric = async (cdp, names) => {
  const { metrics } = await cdp.send("Performance.getMetrics");
  const m = Object.fromEntries(metrics.map((x) => [x.name, x.value]));
  return Object.fromEntries(names.map((n) => [n, +(m[n] || 0).toFixed(4)]));
};
const NAMES = ["ScriptDuration", "LayoutDuration", "RecalcStyleDuration", "TaskDuration"];
const sub = (a, b) => Object.fromEntries(NAMES.map((n) => [n, +((b[n] - a[n]) * 1000).toFixed(2)])); // seconds -> ms

const results = [];
const browser = await chromium.launch({ channel: "chromium" });
try {
  for (let i = 0; i < runs; i++) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Performance.enable");
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

    // A. network + startup: navigation timing and resources, main-thread metrics at load
    const m0 = await metric(cdp, NAMES);
    await page.goto(base + "/jobs/posts/", { waitUntil: "load" });
    const nav = await page.evaluate(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const res = performance.getEntriesByType("resource").filter((r) => /jobs\.(js|css)/.test(r.name))
        .map((r) => ({ file: r.name.split("/").pop(), transferBytes: r.transferSize, durationMs: +r.duration.toFixed(2) }));
      const paint = Object.fromEntries(performance.getEntriesByType("paint").map((p) => [p.name, +p.startTime.toFixed(2)]));
      return { ttfbMs: +(n.responseStart - n.requestStart).toFixed(2), responseEndMs: +n.responseEnd.toFixed(2),
               domInteractiveMs: +n.domInteractive.toFixed(2), domContentLoadedMs: +n.domContentLoadedEventEnd.toFixed(2),
               loadEventMs: +n.loadEventEnd.toFixed(2), fcpMs: paint["first-contentful-paint"] ?? null, resources: res,
               rowsInHtml: document.querySelectorAll("li.jb-row").length, rowsVisibleAtLoad: [...document.querySelectorAll("li.jb-row")].filter((e) => !e.hidden && getComputedStyle(e).display !== "none").length };
    });
    const m1 = await metric(cdp, NAMES);
    const startupMainThread = sub(m0, m1);

    // B. list render: load-more steps, measured per click, plus a CPU profile across the sequence
    await cdp.send("Profiler.enable");
    await cdp.send("Profiler.setSamplingInterval", { interval: 100 });
    await cdp.send("Profiler.start");
    const steps = [];
    let mPrev = await metric(cdp, NAMES);
    for (let k = 0; k < 12; k++) {
      const btn = page.locator("[data-load-more]:not([disabled])");
      if (!(await btn.count())) break;
      const before = await page.evaluate(() => [...document.querySelectorAll("li.jb-row")].filter((e) => !e.hidden).length);
      const t = await page.evaluate(() => new Promise((res) => {
        const btn = document.querySelector("[data-load-more]");
        const t0 = performance.now();
        const obs = new MutationObserver(() => { if (true) { requestAnimationFrame(() => requestAnimationFrame(() => { obs.disconnect(); res(performance.now() - t0); })); } });
        obs.observe(document.body, { subtree: true, attributes: true, childList: true, attributeFilter: ["hidden"] });
        btn.click();
      }));
      const after = await page.evaluate(() => [...document.querySelectorAll("li.jb-row")].filter((e) => !e.hidden).length);
      const mNow = await metric(cdp, NAMES);
      steps.push({ step: k + 1, rowsRevealed: after - before, rowsVisibleAfter: after, clickToDomAndTwoFramesMs: +t.toFixed(2), mainThreadMs: sub(mPrev, mNow) });
      mPrev = mNow;
    }
    const { profile } = await cdp.send("Profiler.stop");
    // self time by function over the profile
    const byId = new Map(profile.nodes.map((n) => [n.id, n]));
    const self = new Map();
    const dts = profile.timeDeltas; profile.samples.forEach((id, idx) => { const n = byId.get(id); const cf = n.callFrame; const key = `${cf.functionName || "(anon)"} ${cf.url.split("/").pop()}:${cf.lineNumber + 1}`; self.set(key, (self.get(key) || 0) + (dts[idx] || 0)); });
    const top = [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, us]) => ({ fn: k, selfMs: +(us / 1000).toFixed(2) }));
    const rowsAfterAll = await page.evaluate(() => [...document.querySelectorAll("li.jb-row")].filter((e) => !e.hidden && getComputedStyle(e).display !== "none").length);
    if (rowsAfterAll !== N) throw new Error(`profile: rendered ${rowsAfterAll} rows, NUMBERS = ${N}`);
    results.push({ run: i + 1, navigation: nav, startupMainThreadMs: startupMainThread, loadMoreSteps: steps,
      totalListRenderMs: +steps.reduce((x, s) => x + s.clickToDomAndTwoFramesMs, 0).toFixed(2),
      totalListMainThreadMs: sub(m0, mPrev), rowsFinal: rowsAfterAll, cpuProfileTopSelf: top });
    await ctx.close();
  }
} finally { await browser.close(); }

const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const summary = {
  N, runs, device: "390x844, CPU throttle 4x, Playwright 1.49.1 chromium", kind: "PROFILE (no T12 threshold applied; not a campaign)",
  medianDomContentLoadedMs: med(results.map((r) => r.navigation.domContentLoadedMs)),
  medianLoadEventMs: med(results.map((r) => r.navigation.loadEventMs)),
  medianStartupMainThreadTaskMs: med(results.map((r) => r.startupMainThreadMs.TaskDuration)),
  medianListRenderMs: med(results.map((r) => r.totalListRenderMs)),
  medianListMainThreadTaskMs: med(results.map((r) => r.totalListMainThreadMs.TaskDuration)),
  medianListMainThreadLayoutMs: med(results.map((r) => r.totalListMainThreadMs.LayoutDuration)),
  medianListMainThreadScriptMs: med(results.map((r) => r.totalListMainThreadMs.ScriptDuration)),
  medianListMainThreadStyleMs: med(results.map((r) => r.totalListMainThreadMs.RecalcStyleDuration)),
};
writeFileSync(outPath, JSON.stringify({ summary, results }, null, 2));
console.log(JSON.stringify(summary, null, 2));
