// Profiles the exact T12 workload (same viewport, throttle, load-more, scroll) and tallies trace durations by event name.
const { chromium } = await import("/home/user/work/perf-tools/node_modules/playwright/index.mjs");
const base = process.argv[2], path = process.argv[3] || "/jobs/posts/";
const browser = await chromium.launch({ channel: "chromium" });
const agg = {};
for (let run = 0; run < 2; run++) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await page.goto(base + path, { waitUntil: "load" });
  for (let k = 0; k < 10; k++) { const m = page.locator("[data-load-more]:not([disabled])"); if (!(await m.count())) break; await m.first().click(); }
  await page.mouse.move(200, 300); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const events = [];
  cdp.on("Tracing.dataCollected", (d) => events.push(...d.value));
  const done = new Promise((res) => cdp.once("Tracing.tracingComplete", res));
  await cdp.send("Tracing.start", { categories: "-*,devtools.timeline,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.frame,blink,cc,toplevel,viz", transferMode: "ReportEvents" });
  await page.evaluate(() => new Promise((res) => { let y = 0; const t0 = performance.now(); (function s() { window.scrollTo(0, (y += 120)); if (performance.now() - t0 < 4000) requestAnimationFrame(s); else res(); })(); }));
  await cdp.send("Tracing.end"); await done;
  const tn = {}; for (const e of events) if (e.ph === "M" && e.name === "thread_name") tn[`${e.pid}/${e.tid}`] = e.args.name;
  const rmain = Object.entries(tn).find(([, v]) => v === "CrRendererMain");
  const [rpid, rtid] = rmain[0].split("/").map(Number);
  for (const e of events) if (e.ph === "X" && e.pid === rpid && e.tid === rtid) { agg[e.name] ??= { n: 0, ms: 0 }; agg[e.name].n++; agg[e.name].ms += (e.dur || 0) / 1000; }
  await ctx.close();
}
const top = Object.entries(agg).sort((a, b) => b[1].ms - a[1].ms).slice(0, 25);
console.log(`target ${base}${path}  (2 runs, renderer main thread, total ms over runs)`);
for (const [k, v] of top) console.log(`${v.ms.toFixed(1).padStart(10)} ms  ${String(v.n).padStart(7)}x  ${k}`);
await browser.close();
