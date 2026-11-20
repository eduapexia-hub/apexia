// APEXIA · M2-T1…T12 (LEAD_ORDERS W12–W13). One test per requirement, real browser evidence, and a
// break-it per test: the same check run on a deliberately broken copy of the built output MUST fail.
// Run after `node app/jobs/_gen/build.mjs`. Writes docs/m2b/M2-T-RESULTS.json.
// Needs Playwright (PW_PATH) and axe-core (AXE_PATH); both are test tools, not runtime dependencies.
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { randomBytes } from "node:crypto";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const PW = process.env.PW_PATH ?? "/home/user/work/perf-tools/node_modules/playwright/index.mjs";
const AXE = process.env.AXE_PATH ?? "/home/user/work/perf-tools/node_modules/axe-core/axe.min.js";
const EVID = join(ROOT, "docs/m2b");
const { chromium } = await import(PW);

const A = JSON.parse(readFileSync(join(ROOT, "public/data/jobs/authorities.json"), "utf8"));
const P = JSON.parse(readFileSync(join(ROOT, "public/data/jobs/posts.json"), "utf8"));
const NUMS = JSON.parse(readFileSync(join(ROOT, "docs/NUMBERS.json"), "utf8")).numbers;
const numVal = (id) => NUMS.find((n) => n.id === id)?.value;
const PAGES = ["/jobs/", "/jobs/sites/", "/jobs/notices/", "/jobs/posts/", `/jobs/post/${P[0].slug}/`, `/jobs/authority/${A[0].slug}/`, "/jobs/search/"];
const WIDTHS = [360, 1280];
const LIST_LIMIT_MS = 20; // AD-M2B-3 (revised 2026-11-19 on the owner's delegation): p95 frame ≤ 20 ms (50 fps) under 4× CPU. First measured limit was 16.7 ms = the vsync floor; see docs/m2b/RULINGS.md

// ---------------------------------------------------------------- server
async function serve(dir, port) {
  const proc = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1", "--directory", dir], { stdio: "ignore" });
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(`http://127.0.0.1:${port}/jobs/`); if (r.ok) return { proc, base: `http://127.0.0.1:${port}` }; } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error("server did not start");
}

// ---------------------------------------------------------------- helpers
const luminance = (hex) => {
  const c = hex.replace("#", "").match(/../g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
function tokens(css) {
  const map = {};
  for (const m of css.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) map[m[1]] = m[2].trim();
  const resolveVal = (v, depth = 0) => {
    const r = v.match(/^var\(--([a-z0-9-]+)\)$/);
    if (r && depth < 8) return resolveVal(map[r[1]] ?? "", depth + 1);
    return v;
  };
  return Object.fromEntries(Object.keys(map).map((k) => [k, resolveVal(map[k])]));
}
const gz = (buf) => gzipSync(buf, { level: 9 }).length;

// ---------------------------------------------------------------- T1 contrast of every token pair used
async function T1(ctx) {
  const css = readFileSync(join(ctx.dir, "assets/jobs.css"), "utf8");
  const t = tokens(css);
  const pairs = [
    ["ink", "paper"], ["ink", "paper-2"], ["ink", "paper-3"], ["ink", "cream"],
    ["ink-2", "paper"], ["ink-2", "paper-2"], ["ink-3", "paper"], ["ink-3", "paper-2"], ["ink-3", "paper-3"],
    ["ink-on-gold", "gold"], ["ink-inverse", "ink"], ["ink", "gold"],
    ...["open", "closing", "awaited", "closed", "cancelled", "panel", "reported", "extended", "corrigendum", "postponed"]
      .map((s) => [`st-${s}`, `st-${s}-bg`]),
  ];
  const rows = pairs.map(([f, b]) => {
    const fg = t[f], bg = t[b];
    const ok = /^#[0-9a-f]{6}$/i.test(fg ?? "") && /^#[0-9a-f]{6}$/i.test(bg ?? "");
    const r = ok ? ratio(fg, bg) : null;
    return { fg: f, bg: b, fg_hex: fg, bg_hex: bg, ratio: r && Math.round(r * 100) / 100, pass: r !== null && r >= 4.5 };
  });
  const fails = rows.filter((r) => !r.pass);
  return { pass: fails.length === 0, detail: `${rows.length} token pairs, ${fails.length} below 4.5:1`, evidence: rows };
}

// ---------------------------------------------------------------- T2 greyscale: status is text + shape
async function T2(ctx) {
  const page = await ctx.browser.newPage({ viewport: { width: 390, height: 844 } });
  const out = [];
  for (const path of ["/jobs/notices/", "/jobs/"]) {
    await page.goto(ctx.base + path, { waitUntil: "load" });
    await page.addStyleTag({ content: "html{filter:grayscale(1)!important}" });
    out.push(...await page.$$eval(".pill", (els) => els.map((e) => ({
      path: location.pathname, label: e.textContent.trim(), state: e.getAttribute("data-state"),
      border: getComputedStyle(e).borderTopStyle, cls: e.className,
    }))));
  }
  await page.close();
  const labels = [...new Set(out.map((o) => o.label))];
  const shapeless = out.filter((o) => !o.label || o.border === "none");
  const pass = out.length > 0 && shapeless.length === 0 && labels.length >= 3;
  return { pass, detail: `${out.length} pills read in greyscale; ${labels.length} distinct labels; ${shapeless.length} without label or border`, evidence: { pills: out.slice(0, 40), distinct_labels: labels } };
}

// ---------------------------------------------------------------- T3 keyboard walk and focus
async function T3(ctx) {
  const page = await ctx.browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(ctx.base + "/jobs/sites/", { waitUntil: "load" });
  const seen = [];
  await page.keyboard.press("Tab");
  for (let i = 0; i < 70; i++) {
    const info = await page.evaluate(() => {
      const e = document.activeElement; if (!e || e === document.body) return null;
      const cs = getComputedStyle(e);
      return { tag: e.tagName, text: (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 40), href: e.getAttribute("href"), outline: cs.outlineStyle, outlineWidth: cs.outlineWidth, aria: e.getAttribute("aria-expanded") };
    });
    if (!info) break;
    seen.push(info);
    await page.keyboard.press("Tab");
  }
  const summaries = await page.$$eval("details.jb-folder > summary", (s) => s.map((x) => x.getAttribute("aria-expanded")));
  const noFocusStyle = seen.filter((s) => s.outline === "none" || s.outlineWidth === "0px");
  // folder: keyboard toggles it, aria-expanded follows
  await page.focus("details.jb-folder > summary");
  await page.keyboard.press("Enter");
  const afterToggle = await page.$eval("details.jb-folder > summary", (s) => ({ open: s.parentElement.open, aria: s.getAttribute("aria-expanded") }));
  await page.close();
  // notices: the sheet opens and closes with the keyboard, and focus returns to its button
  const p2 = await ctx.browser.newPage({ viewport: { width: 390, height: 844 } });
  await p2.goto(ctx.base + "/jobs/notices/", { waitUntil: "load" });
  await p2.focus("[data-sheet-open]");
  await p2.keyboard.press("Enter");
  const openedNow = await p2.$eval("dialog.jb-sheet", (d) => d.open);
  await p2.keyboard.press("Escape");
  const closedNow = await p2.$eval("dialog.jb-sheet", (d) => !d.open);
  const focusBack = await p2.evaluate(() => document.activeElement?.hasAttribute("data-sheet-open"));
  await p2.close();
  const pass = seen.length >= 5 && noFocusStyle.length === 0 && summaries.every((a) => a !== null)
    && afterToggle.open === true && afterToggle.aria === "true" && openedNow && closedNow && focusBack;
  return { pass, detail: `${seen.length} stops in the Tab walk; ${noFocusStyle.length} without a visible focus style; folder aria-expanded ${afterToggle.aria} after Enter; sheet open ${openedNow}, closed by Escape ${closedNow}, focus returned ${focusBack}`,
    evidence: { tab_walk: seen.slice(0, 60), folder_summaries_aria: summaries, folder_after_enter: afterToggle, sheet: { opened: openedNow, closed_by_escape: closedNow, focus_returned: focusBack } } };
}

// ---------------------------------------------------------------- T4 axe: zero serious or critical
async function T4(ctx) {
  const results = [];
  for (const w of WIDTHS) {
    const page = await ctx.browser.newPage({ viewport: { width: w, height: 900 } });
    for (const path of PAGES) {
      await page.goto(ctx.base + path, { waitUntil: "load" });
      await page.addScriptTag({ path: AXE });
      const r = await page.evaluate(async () => {
        const res = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] } });
        return res.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help }));
      });
      const bad = r.filter((v) => v.impact === "serious" || v.impact === "critical");
      results.push({ width: w, path, violations_all: r.length, serious_or_critical: bad });
    }
    await page.close();
  }
  const bad = results.filter((r) => r.serious_or_critical.length);
  return { pass: bad.length === 0, detail: `${results.length} axe runs (${PAGES.length} pages × ${WIDTHS.join(", ")} px); ${bad.length} with serious or critical violations`, evidence: results };
}

// ---------------------------------------------------------------- T5 bytes and dependency diff
async function T5(ctx) {
  const js = ["assets/search.js", "assets/jobs.js"].map((f) => readFileSync(join(ctx.dir, f)));
  const jsGz = js.reduce((n, b) => n + gz(b), 0);
  const cssGz = gz(readFileSync(join(ctx.dir, "assets/jobs.css")));
  const { execSync } = await import("node:child_process");
  const depDiff = execSync("git diff HEAD --stat -- package.json package-lock.json | tail -1 || true", { cwd: ROOT }).toString().trim();
  const imports = ["app/jobs/_gen/build.mjs", "app/jobs/_gen/composites.mjs", "app/jobs/_gen/freshness.mjs"].flatMap((f) =>
    [...readFileSync(join(ROOT, f), "utf8").matchAll(/from "([^"]+)"/g)].map((m) => m[1]));
  const external = imports.filter((i) => !i.startsWith(".") && !i.startsWith("node:"));
  const pass = jsGz <= 25 * 1024 && depDiff === "" && external.length === 0;
  return { pass, detail: `M2 JS ${jsGz} B gz (budget 25,600 B); CSS ${cssGz} B gz; package files changed: ${depDiff || "none"}; non-builtin imports: ${external.length}`,
    evidence: { js_gz_bytes: jsGz, js_budget_bytes: 25600, css_gz_bytes: cssGz, package_diff: depDiff || "none", external_imports: external } };
}

// ---------------------------------------------------------------- T6 CLS < 0.05
async function T6(ctx) {
  const rows = [];
  for (const path of PAGES) {
    const c = await ctx.browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await c.newPage();
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(ctx.base + path, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    const cls = await page.evaluate(() => window.__cls);
    rows.push({ path, cls: Math.round(cls * 10000) / 10000 });
    await c.close();
  }
  const bad = rows.filter((r) => r.cls >= 0.05);
  return { pass: bad.length === 0, detail: `CLS on ${rows.length} pages at 390 px: max ${Math.max(...rows.map((r) => r.cls))}; ${bad.length} at or above 0.05`, evidence: rows };
}

// ---------------------------------------------------------------- T7 reduced motion
async function T7(ctx) {
  const css = readFileSync(join(ctx.dir, "assets/jobs.css"), "utf8");
  const hasMediaRule = /prefers-reduced-motion:\s*reduce/.test(css);
  const measure = async (reduced) => {
    const c = await ctx.browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: reduced ? "reduce" : "no-preference" });
    const page = await c.newPage();
    await page.goto(ctx.base + "/jobs/sites/", { waitUntil: "load" });
    const summary = await page.evaluate(() => getComputedStyle(document.querySelector(".jb-folder > summary")).transitionDuration);
    await page.goto(ctx.base + "/jobs/notices/", { waitUntil: "load" });
    const sheetDur = await page.evaluate(() => {
      const sh = document.querySelector("dialog.jb-sheet");
      return sh ? getComputedStyle(sh).transitionDuration : "none";
    });
    const d = { summary, sheet: sheetDur };
    await c.close();
    return d;
  };
  const normal = await measure(false), reduced = await measure(true);
  const isZero = (v) => /^(0s|0ms)(,\s*0s|0ms)*$/.test(v.replace(/\s/g, "")) || v === "none";
  const pass = hasMediaRule && !isZero(normal.sheet) && isZero(reduced.sheet) && isZero(reduced.summary);
  return { pass, detail: `reduced-motion rule present ${hasMediaRule}; sheet transition ${normal.sheet} (normal) → ${reduced.sheet} (reduced)`, evidence: { media_rule: hasMediaRule, normal, reduced } };
}

// ---------------------------------------------------------------- T8 Bengali: lang="bn" on every Bengali run
async function T8(ctx) {
  const page = await ctx.browser.newPage({ viewport: { width: 390, height: 844 } });
  const rows = [];
  for (const path of PAGES) {
    await page.goto(ctx.base + path, { waitUntil: "load" });
    const r = await page.evaluate(() => {
      const bad = [];
      let n = 0;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const t = walker.currentNode.textContent;
        if (!/[\u0980-\u09FF]/.test(t)) continue;
        n++;
        const el = walker.currentNode.parentElement;
        const lang = el.closest("[lang]")?.getAttribute("lang");
        if (lang !== "bn") bad.push(t.trim().slice(0, 40));
      }
      return { bengali_runs: n, without_lang_bn: bad };
    });
    rows.push({ path, ...r });
  }
  await page.close();
  const runs = rows.reduce((n, r) => n + r.bengali_runs, 0);
  const bad = rows.flatMap((r) => r.without_lang_bn);
  const corpusBn = A.filter((a) => (a.name_bn ?? "").trim()).length;
  return { pass: bad.length === 0, partial: runs === 0, detail: `${runs} Bengali text runs rendered (corpus: ${corpusBn} Bengali names); ${bad.length} without lang="bn". Glyph rendering on phones is not verified here: CI fonts differ from phone fonts.`, evidence: rows };
}

// ---------------------------------------------------------------- T9 44 px tap targets at 360 px
async function T9(ctx) {
  const page = await ctx.browser.newPage({ viewport: { width: 360, height: 800 } });
  const rows = [];
  for (const path of PAGES) {
    await page.goto(ctx.base + path, { waitUntil: "load" });
    const r = await page.evaluate(() => {
      const sel = "a[href]:not(.jb-skip), button, summary, input, [role=button]";
      const out = [];
      for (const e of document.querySelectorAll(sel)) {
        const cs = getComputedStyle(e);
        if (cs.display === "none" || cs.visibility === "hidden" || e.closest("[hidden]") || e.closest("dialog:not([open])")) continue;
        const b = e.getBoundingClientRect();
        if (b.width === 0 && b.height === 0) continue;
        // running-text links are exempt; every control, row link and rail letter must meet 44 px
        const inRunningText = cs.display === "inline" && e.closest("p, li, dd, td") && !e.closest(".jb-rail, .jb-switch, .jb-btn, .jb-nav, .jb-row");
        if (inRunningText) continue;
        if (b.width < 44 || b.height < 44) out.push({ text: (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30), w: Math.round(b.width), h: Math.round(b.height), cls: e.className });
      }
      return out;
    });
    rows.push({ path, small: r.slice(0, 20), count: r.length });
  }
  await page.close();
  const total = rows.reduce((n, r) => n + r.count, 0);
  return { pass: total === 0, detail: `${total} controls under 44 px at 360 px across ${PAGES.length} pages`, evidence: rows };
}

// ---------------------------------------------------------------- T10 reflow at 320 px and at 200% text
async function T10(ctx) {
  const rows = [];
  for (const mode of ["320", "320-text-200"]) {
    const page = await ctx.browser.newPage({ viewport: { width: 320, height: 800 } });
    for (const path of PAGES) {
      await page.goto(ctx.base + path, { waitUntil: "load" });
      if (mode !== "320") await page.addStyleTag({ content: "html{font-size:200%!important}" });
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      rows.push({ mode, path, scrollWidth: sw, overflows: sw > 321 });
    }
    await page.close();
  }
  const bad = rows.filter((r) => r.overflows);
  return { pass: bad.length === 0, detail: `${rows.length} reflow checks at 320 px; ${bad.length} overflow horizontally`, evidence: rows };
}

// ---------------------------------------------------------------- T11 print
async function T11(ctx) {
  const c = await ctx.browser.newContext({ viewport: { width: 800, height: 1000 } });
  const page = await c.newPage();
  const rows = [];
  mkdirSync(join(EVID, "print"), { recursive: true });
  for (const [path, name] of [["/jobs/notices/", "notices"], ["/jobs/sites/", "sites"], ["/jobs/", "home"]]) {
    await page.goto(ctx.base + path, { waitUntil: "load" });
    await page.emulateMedia({ media: "print" });
    const hid = await page.evaluate(() => [...document.querySelectorAll(".jb-switch, .jb-btn, .jb-toast")].map((e) => getComputedStyle(e).display));
    const nonHidden = hid.filter((d) => d !== "none").length;
    const pdf = await page.pdf({ format: "A4", printBackground: false });
    writeFileSync(join(EVID, "print", `${name}.pdf`), pdf);
    const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
    rows.push({ path, controls: hid.length, controls_printed: nonHidden, pdf_bytes: pdf.length, pdf_pages: pages });
    await page.emulateMedia({ media: "screen" });
  }
  await c.close();
  const pass = rows.every((r) => r.controls_printed === 0 && r.pdf_bytes > 1000);
  return { pass, detail: `print: ${rows.reduce((n, r) => n + r.controls_printed, 0)} controls printed across ${rows.length} pages; PDFs ${rows.map((r) => `${r.pdf_pages}pp`).join(", ")} in docs/m2b/print/`, evidence: rows };
}

// ---------------------------------------------------------------- T12 list performance, p95 frame time, 4x CPU
async function frameP95(ctx, path, clickMore) {
  const c = await ctx.browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await c.newPage();
  const cdp = await c.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.goto(ctx.base + path, { waitUntil: "load" });
  if (clickMore) for (let i = 0; i < 10; i++) { const m = page.locator("[data-load-more]:not([disabled])"); if (!(await m.count())) break; await m.first().click(); }
  const frames = await page.evaluate(() => new Promise((resolve) => {
    const deltas = []; let last = performance.now(); let y = 0; const t0 = last;
    function step(now) { deltas.push(now - last); last = now; y += 120; window.scrollTo(0, y); if (now - t0 < 4000) requestAnimationFrame(step); else resolve(deltas.slice(2)); }
    requestAnimationFrame(step);
  }));
  await c.close();
  const s = [...frames].sort((a, b) => a - b);
  return { path, frames: frames.length, p50: Math.round(s[Math.floor(s.length * 0.5)] * 10) / 10, p95: Math.round(s[Math.floor(s.length * 0.95)] * 10) / 10 };
}
async function T12(ctx) {
  const c = await ctx.browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await c.newPage();
  const cdp = await c.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.goto(ctx.base + "/jobs/posts/", { waitUntil: "load" });
  // reveal the whole list with load-more (JS), then measure frames while scrolling
  for (let i = 0; i < 10; i++) {
    const more = page.locator("[data-load-more]:not([disabled])");
    if (!(await more.count())) break;
    await more.first().click();
  }
  const rowsShown = await page.$$eval("li.jb-row", (els) => els.filter((e) => !e.hidden && getComputedStyle(e).display !== "none").length);
  const frames = await page.evaluate(() => new Promise((resolve) => {
    const deltas = []; let last = performance.now(); let y = 0; const t0 = last;
    function step(now) {
      deltas.push(now - last); last = now; y += 120; window.scrollTo(0, y);
      if (now - t0 < 4000) requestAnimationFrame(step); else resolve(deltas.slice(2));
    }
    requestAnimationFrame(step);
  }));
  await c.close();
  const sorted = [...frames].sort((a, b) => a - b);
  const p95 = sorted[Math.floor(sorted.length * 0.95)];
  const p50 = sorted[Math.floor(sorted.length * 0.5)];
  const expected = numVal("files.posts_json") ?? P.length;
  const control = await frameP95(ctx, "/jobs/", false);
  const pass = p95 <= LIST_LIMIT_MS && rowsShown === expected;
  return { pass, detail: `${rowsShown} rows shown (NUMBERS ${expected}); frame p50 ${p50.toFixed(2)} ms, p95 ${p95.toFixed(2)} ms under 4× CPU; limit ${LIST_LIMIT_MS} ms; control (home, 7 rows) p95 ${control.p95} ms`, evidence: { rows_shown: rowsShown, expected_rows: expected, frames: frames.length, p50_ms: p50, p95_ms: p95, limit_ms: LIST_LIMIT_MS, control_home: control } };
}

// ---------------------------------------------------------------- break-it mutations (each must make its test FAIL)
const BREAK = {
  T1: (d) => { const f = join(d, "assets/jobs.css"); writeFileSync(f, readFileSync(f, "utf8").replace(/--ink-3:\s*#[0-9A-Fa-f]{6}/, "--ink-3:#E8E0D0")); },
  T2: (d) => { const f = join(d, "notices/index.html"); writeFileSync(f, readFileSync(f, "utf8").replace(/(<span class="pill [^"]*" data-state="Closing soon">)[^<]*</g, "$1<")); },
  T3: (d) => { const f = join(d, "sites/index.html"); writeFileSync(f, readFileSync(f, "utf8").replace(/(<summary)\s+aria-expanded="[a-z]+"/g, "$1")); },
  T4: (d) => { const f = join(d, "posts/index.html"); writeFileSync(f, readFileSync(f, "utf8").replace("<main", "<main><button></button>")); },
  T5: (d) => { const f = join(d, "assets/jobs.js"); const junk = require_random(40000); writeFileSync(f, readFileSync(f, "utf8") + `\nvar __pad="${junk}";\n`); },
  T6: (d) => { const f = join(d, "notices/index.html"); writeFileSync(f, readFileSync(f, "utf8").replace("</body>", "<script>setTimeout(function(){var x=document.createElement('div');x.style.height='300px';document.querySelector('main').prepend(x)},300)</script></body>")); },
  T7: (d) => { const f = join(d, "assets/jobs.css"); writeFileSync(f, readFileSync(f, "utf8").replaceAll(/prefers-reduced-motion:\s*reduce/g, "prefers-reduced-motion: never")); },
  T8: (d) => { const f = join(d, "notices/index.html"); writeFileSync(f, readFileSync(f, "utf8").replace("<main", "<main><p>আবেদন পত্র</p>")); },
  T9: (d) => { const f = join(d, "assets/jobs.css"); writeFileSync(f, readFileSync(f, "utf8").replace(/\.jb-btn\s*\{([^}]*?)min-height:\s*var\(--tap\)/, ".jb-btn {$1min-height: 20px")); },
  T10: (d) => { const f = join(d, "notices/index.html"); writeFileSync(f, readFileSync(f, "utf8").replace("<main", "<main><div style=\"width:600px;height:10px\"></div>")); },
  T11: (d) => { const f = join(d, "assets/jobs.css"); writeFileSync(f, readFileSync(f, "utf8").replaceAll("@media print", "@media printx")); },
  T12: (d) => { const f = join(d, "posts/index.html"); writeFileSync(f, readFileSync(f, "utf8").replace("</body>", "<script>(function f(){var t=performance.now();while(performance.now()-t<40);requestAnimationFrame(f)})();</script></body>")); },
};
function require_random(n) { return randomBytes(n).toString("base64").slice(0, n); }
function _unused_random(n) { let s = ""; const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"; let x = 12345; for (let i = 0; i < n; i++) { x = (x * 1103515245 + 12345) & 0x7fffffff; s += chars[x % chars.length]; } return s; }

const TESTS = [
  ["T1", "Contrast of every token pair used (WCAG AA 4.5:1 text)", T1, false],
  ["T2", "Greyscale: every status readable as text and shape", T2, false],
  ["T3", "Keyboard walk, visible focus, folder and sheet by keyboard", T3, false],
  ["T4", "axe: zero serious or critical at 360 and 1280 px", T4, false],
  ["T5", "Bytes and dependency diff (M2 JS ≤ 25 KB gz; no new packages)", T5, false],
  ["T6", "CLS < 0.05 on every page", T6, false],
  ["T7", "Reduced motion removes transitions", T7, false],
  ["T8", "Bengali runs carry lang=\"bn\"", T8, false],
  ["T9", "44 px tap targets at 360 px", T9, false],
  ["T10", "Reflow at 320 px and at 200% text", T10, false],
  ["T11", "Print: controls hidden; list prints", T11, false],
  ["T12", "List performance: p95 frame time under 4× CPU", T12, false],
];

async function main() {
  const only = process.argv[2];
  const { proc, base } = await serve(join(ROOT, "public"), 8790);
  const browser = await chromium.launch();
  const results = [];
  try {
    for (const [id, req, fn] of TESTS) {
      if (only && only !== id) continue;
      const t0 = Date.now();
      let r;
      try { r = await fn({ base, browser, dir: join(ROOT, "public/jobs") }); }
      catch (e) { r = { pass: false, detail: "error: " + e.message.slice(0, 200), evidence: null }; }
      // break-it: the same test on a broken copy must fail
      let bi = { ran: false };
      if (BREAK[id]) {
        const bdir = `/tmp/m2b-break/${id}`;
        rmSync(bdir, { recursive: true, force: true });
        mkdirSync(join(bdir, "public"), { recursive: true });
        cpSync(join(ROOT, "public/jobs"), join(bdir, "public/jobs"), { recursive: true });
        cpSync(join(ROOT, "public/data/jobs"), join(bdir, "public/data/jobs"), { recursive: true });
        const jobsDir = join(bdir, "public/jobs");
        BREAK[id](jobsDir);
        const bsrv = await serve(join(bdir, "public"), 8800 + Number(id.slice(1)));
        try {
          const br = await fn({ base: bsrv.base, browser, dir: jobsDir });
          bi = { ran: true, test_failed_as_required: br.pass === false, detail: br.detail };
        } catch (e) { bi = { ran: true, test_failed_as_required: true, detail: "error on broken copy: " + e.message.slice(0, 120) }; }
        finally { bsrv.proc.kill(); }
      }
      const status = r.pass ? (r.partial ? "PARTIAL" : "PASS") : "OPEN";
      results.push({ id, requirement: req, status, detail: r.detail, break_it: bi, evidence: r.evidence, seconds: Math.round((Date.now() - t0) / 1000) });
      console.log(`${id} ${status} — ${r.detail}${bi.ran ? ` | break-it: ${bi.test_failed_as_required ? "fails as required" : "NOT CAUGHT"}` : ""}`);
    }
  } finally {
    await browser.close();
    proc.kill();
  }
  mkdirSync(EVID, { recursive: true });
  if (!only) writeFileSync(join(EVID, "M2-T-RESULTS.json"), JSON.stringify({ generated: new Date().toISOString(), results }, null, 1));
  const ok = results.every((r) => r.status === "PASS" && (!r.break_it.ran || r.break_it.test_failed_as_required));
  console.log(ok ? "M2-T: ALL PASS (with break-its caught)" : "M2-T: NOT ALL PASS");
  process.exit(ok ? 0 : 1);
}
main();
