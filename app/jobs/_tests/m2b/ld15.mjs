// APEXIA · ld15.mjs — LD15 speed law + M2 JS-off + LD15 "no data fetch on first paint".
// Measures the BUILT site (public/) served locally, and writes docs/m2b/LD15_EVIDENCE.json.
// Conditions (stated, not tuned): Chromium via Playwright, 390x844 mobile emulation, 4x CPU throttle,
// slow-4G network (1.6 Mbps down, 150 ms RTT), fresh context per run, median of 3 runs.
// Usage: node ld15.mjs <baseUrl> <publicDir>
import { readFileSync, writeFileSync, statSync, readdirSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const [, , base, pubArg] = process.argv;
const PUB = pubArg || join(REPO, "public");
const ROUTES = ["/jobs/", "/jobs/sites/", "/jobs/posts/", "/jobs/notices/"];
const gz = (buf) => gzipSync(buf, { level: 9 }).length;
const gzFile = (rel) => gz(readFileSync(join(PUB, rel)));
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };

// ---- 1. byte budgets from the built files (exact, no browser)
const jobsHtml = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f === "index.html" && p.includes(`${join("public", "jobs")}`)) jobsHtml.push(p.slice(PUB.length + 1));
  }
})(join(PUB, "jobs"));
const htmlGz = jobsHtml.map((rel) => ({ rel, gz: gzFile(rel) }));
const maxHtml = htmlGz.reduce((a, b) => (b.gz > a.gz ? b : a));
const azPage = htmlGz.find((h) => h.rel === "jobs/sites/index.html");
check(maxHtml.gz <= 25 * 1024, `LD15 HTML per page: ${maxHtml.rel} ${maxHtml.gz} B gz > 25 KB`);
check(!azPage || azPage.gz <= 40 * 1024, `LD15 A-Z directory: ${azPage?.gz} B gz > 40 KB`);
const cssGz = gzFile("jobs/assets/jobs.css");
check(cssGz <= 8 * 1024, `LD15 shared CSS: ${cssGz} B gz > 8 KB`);
const jsGz = gzFile("jobs/assets/jobs.js");
const searchGz = gzFile("jobs/assets/search.js");
const budgets = { htmlMaxRel: maxHtml.rel, htmlMaxGz: maxHtml.gz, htmlLimitGz: 25 * 1024, azGz: azPage?.gz, azLimitGz: 40 * 1024, cssGz, cssLimitGz: 8 * 1024, jobsJsGz: jsGz, searchJsGz: searchGz, htmlPages: jobsHtml.length };

// ---- 2. browser measurements
const { chromium } = await import("/home/user/work/perf-tools/node_modules/playwright/index.mjs");
const browser = await chromium.launch({ channel: "chromium" });
const per = {};
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

async function openPage(route, { jsEnabled = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, javaScriptEnabled: jsEnabled });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
  const reqs = [];
  page.on("request", (r) => reqs.push({ url: r.url(), type: r.resourceType() }));
  await page.addInitScript(() => {
    window.__cls = 0; window.__lcp = 0;
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
  });
  await page.goto(base + route, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  return { ctx, page, reqs };
}

for (const route of ROUTES) {
  const lcps = [], clss = [];
  let last = null;
  for (let i = 0; i < 3; i++) {
    const { ctx, page, reqs } = await openPage(route);
    const v = await page.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls }));
    lcps.push(Math.round(v.lcp)); clss.push(Number(v.cls.toFixed(4)));
    last = { page, reqs };
    if (i < 2) await ctx.close(); else { last.ctx = ctx; }
  }
  const { page, reqs, ctx } = last;
  const origin = new URL(base).host;
  const thirdParty = reqs.filter((r) => { try { return new URL(r.url).host !== origin; } catch { return false; } });
  const fonts = reqs.filter((r) => r.type === "font");
  const dataFetch = reqs.filter((r) => /\/data\/|search(-index)?\.json/.test(new URL(r.url).pathname));
  const jsFiles = [...new Set(reqs.filter((r) => r.type === "script").map((r) => new URL(r.url).pathname))];
  const jsBytes = jsFiles.reduce((s, f) => s + (existsSync(join(PUB, f)) ? gzFile(f.replace(/^\//, "")) : 0), 0);
  const cv = await page.evaluate(() => [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((r) => /content-visibility/.test(r.cssText)); } catch { return false; } }));
  await ctx.close();

  // JS-off reading: content must still be present and readable
  const off = await openPage(route, { jsEnabled: false });
  const offInfo = await off.page.evaluate(() => ({ text: document.body.innerText.length, rows: document.querySelectorAll("li.jb-row, .jb-row, article.jb-notice").length, h1: (document.querySelector("h1") || {}).textContent || "", details: document.querySelectorAll("details").length, links: document.querySelectorAll("a[href]").length }));
  await off.ctx.close();

  const r = { route, lcp_ms_runs: lcps, lcp_ms_median: med(lcps), cls_runs: clss, cls_max: Math.max(...clss),
    third_party_requests: thirdParty.map((r) => r.url), font_requests: fonts.length,
    data_fetch_on_first_paint: dataFetch.map((r) => r.url), cold_landing_js_files: jsFiles, cold_landing_js_gz: jsBytes,
    content_visibility_rule_present: cv, js_off: offInfo };
  per[route] = r;

  check(r.lcp_ms_median <= 1000, `LD15 LCP ${route}: ${r.lcp_ms_median} ms > 1000 ms`);
  check(r.cls_max < 0.05, `LD15 CLS ${route}: ${r.cls_max} >= 0.05`);
  check(thirdParty.length === 0, `LD15 third-party requests ${route}: ${thirdParty.length}`);
  check(fonts.length === 0, `LD15 web-font requests ${route}: ${fonts.length} (system fonts only)`);
  check(dataFetch.length === 0, `LD15 data fetch on first paint ${route}: ${dataFetch.length}`);
  check(jsBytes <= 15 * 1024, `LD15 cold-landing JS ${route}: ${jsBytes} B gz > 15 KB`);
  check(cv, `LD15 content-visibility:auto rule missing (${route})`);
  check(offInfo.text > 200 && offInfo.h1.length > 0, `M2/LD15 JS-off reading ${route}: body text ${offInfo.text} chars, h1 "${offInfo.h1}"`);
}

// JS-off: list pages must render their rows without script
const listOff = ["/jobs/sites/", "/jobs/posts/", "/jobs/notices/"].map((r) => per[r]?.js_off?.rows ?? 0);
check(listOff.every((n) => n > 0), `LD15 JS-off list rows: ${listOff.join(",")}`);

// search index must not load on first paint; it loads on focus of the search box
{
  const { ctx, page, reqs } = await openPage("/jobs/search/");
  const isIndex = (r) => /search(-index)?\.json/.test(new URL(r.url).pathname);
  const before = reqs.filter(isIndex).length;
  const box = page.locator("#jb-q").first();
  if (await box.count()) { await box.focus(); await page.waitForTimeout(1500); }
  const after = reqs.filter(isIndex).length;
  per.search_index = { page: "/jobs/search/", requests_before_focus: before, requests_after_focus: after, focus_target_found: !!(await box.count()) };
  // the home search box is a plain GET form to /jobs/search/ (works with JavaScript off)
  const home = await openPage("/jobs/", { jsEnabled: false });
  per.home_search_form = await home.page.evaluate(() => { const f = document.querySelector("form.jb-search"); return f ? { action: f.getAttribute("action"), method: f.getAttribute("method") } : null; });
  await home.ctx.close();
  check(per.home_search_form && per.home_search_form.action === "/jobs/search/" && per.home_search_form.method === "get", "LD15 home search form does not submit to /jobs/search/ with GET");
  check(before === 0, `LD15 search index loaded before focus (${before})`);
  check(after >= 1, `LD15 search index not loaded on focus (${after}); the lazy load is unverified`);
  await ctx.close();
}

await browser.close();

const evidence = { meta: { measured_at: new Date().toISOString(), conditions: "Chromium (Playwright), 390x844 mobile emulation, 4x CPU, 1.6 Mbps down / 150 ms RTT, median of 3, local static serve of public/", base, pass: failures.length === 0 },
  budgets, routes: per, failures };
writeFileSync(join(REPO, "docs/m2b/LD15_EVIDENCE.json"), JSON.stringify(evidence, null, 1));
if (failures.length) { console.error("LD15 FAIL\n  " + failures.join("\n  ")); process.exit(1); }
console.log(`LD15 PASS — html max ${maxHtml.gz} B gz (${maxHtml.rel}); css ${cssGz} B gz; cold-landing JS ≤ ${Math.max(...ROUTES.map((r) => per[r].cold_landing_js_gz))} B gz; LCP median ${Math.max(...ROUTES.map((r) => per[r].lcp_ms_median))} ms max; CLS max ${Math.max(...ROUTES.map((r) => per[r].cls_max))}; 0 third-party; 0 font requests; 0 data fetch on first paint; JS-off reading OK; search index loads on focus only`);
