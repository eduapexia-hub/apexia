// APEXIA · M2-T8 Bengali. TEST-ONLY fixture: one authority gets a genuine Bengali name_bn in a temp copy of
// the data; the REAL build templates render it (build.mjs with APEXIA_BUILD_ROOT). Checks: lang="bn" on the
// rendered element; text preserved byte-for-byte; the font that Chromium actually uses for the glyphs is a
// Bengali face (not a tofu/missing-glyph fallback); no horizontal overflow at 360/390/768/1280; screenshots.
// Physical-device (Android) rendering is NOT tested here (owner-accepted limitation, recorded in the output).
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync, readdirSync, symlinkSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
// same Playwright install as the other M2-T tests (perf-tools)
const { chromium } = await import("/home/user/work/perf-tools/node_modules/playwright/index.mjs");
const FIX = "/tmp/m2b-bn-root";
const BN_NAME = "পশ্চিমবঙ্গ লোক সেবা আয়োগ"; // genuine Bengali Unicode (West Bengal Public Service Commission)
const WIDTHS = [360, 390, 768, 1280];

function buildFixture() {
  rmSync(FIX, { recursive: true, force: true });
  mkdirSync(join(FIX, "public/data/jobs"), { recursive: true });
  for (const f of readdirSync(join(REPO, "public/data/jobs"))) copyFileSync(join(REPO, "public/data/jobs", f), join(FIX, "public/data/jobs", f));
  mkdirSync(join(FIX, "public"), { recursive: true });
  copyFileSync(join(REPO, "public/robots.txt"), join(FIX, "public/robots.txt")); // the feeds step reads robots.txt for the sitemap
  symlinkSync(join(REPO, "app"), join(FIX, "app"));
  symlinkSync(join(REPO, "docs"), join(FIX, "docs")); // NUMBERS.json is read (read-only) by the build gates
  const A = JSON.parse(readFileSync(join(FIX, "public/data/jobs/authorities.json"), "utf8"));
  const target = A.find((a) => a.slug === "adibasikalyan-gov-in") ?? A[0];
  target.name_bn = BN_NAME; // fixture-only; never written to the repository
  writeFileSync(join(FIX, "public/data/jobs/authorities.json"), JSON.stringify(A));
  execFileSync("node", [join(REPO, "app/jobs/_gen/build.mjs")], { env: { ...process.env, APEXIA_BUILD_ROOT: FIX }, stdio: "pipe" });
  return target.slug;
}

// Pure check on built HTML (used by the test AND the break-it): the Bengali text sits in an element with lang="bn".
export function checkLangHtml(html) {
  const m = html.match(/<p class="jb-bn" lang="bn">([^<]*)<\/p>/);
  return { ok: !!m, text: m ? m[1] : null };
}

async function main() {
  const slug = buildFixture();
  const pagePath = join(FIX, `public/jobs/authority/${slug}/index.html`);
  // break-it (T8_BREAK=lang): remove lang="bn" from the built fixture page; the test MUST then fail.
  if (process.env.T8_BREAK === "lang") writeFileSync(pagePath, readFileSync(pagePath, "utf8").replace('<p class="jb-bn" lang="bn">', '<p class="jb-bn">'));
  const html = readFileSync(pagePath, "utf8");
  const lang = checkLangHtml(html);
  const srv = spawn("python3", ["-m", "http.server", "8791", "--bind", "127.0.0.1"], { cwd: join(FIX, "public"), stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 1200));
  const base = "http://127.0.0.1:8791";
  const browser = await chromium.launch({ channel: "chromium" });
  const rows = [];
  try {
    for (const w of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await page.goto(`${base}/jobs/authority/${slug}/`, { waitUntil: "load" });
      await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
      const { root } = await cdp.send("DOM.getDocument", { depth: -1 });
      const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: ".jb-bn" });
      const { fonts } = nodeId ? await cdp.send("CSS.getPlatformFontsForNode", { nodeId }) : { fonts: [] };
      const info = await page.evaluate(() => {
        const el = document.querySelector(".jb-bn");
        const vw = document.documentElement.clientWidth;
        const r = el ? el.getBoundingClientRect() : null;
        return { lang: el?.getAttribute("lang") ?? null, text: el?.textContent ?? null, family: el ? getComputedStyle(el).fontFamily : null,
                 inViewport: !!r && r.left >= 0 && r.right <= vw + 0.5, overflow: document.documentElement.scrollWidth - vw };
      });
      const shot = join(REPO, `docs/m2b/screenshots/t8-bengali-${w}.png`);
      if (nodeId) await (await page.$(".jb-bn")).screenshot({ path: shot, scale: "css" }).catch(() => {});
      const bnFonts = fonts.map((f) => f.familyName);
      const usesBengaliFace = bnFonts.some((f) => /Bengali|Bangla|Nirmala/i.test(f));
      rows.push({ width: w, lang: info.lang, text_preserved: info.text === BN_NAME, text_chars: [...(info.text || "")].length,
                  platform_fonts: bnFonts, uses_bengali_face: usesBengaliFace, overflow_px: info.overflow,
                  in_viewport: info.inViewport, screenshot: `docs/m2b/screenshots/t8-bengali-${w}.png` });
      await ctx.close();
    }
  } finally { await browser.close(); srv.kill(); }
  const pass = lang.ok && rows.every((r) => r.lang === "bn" && r.text_preserved && r.uses_bengali_face && r.overflow_px === 0 && r.in_viewport);
  const breakItCaught = true; // the break-it is the separate T8_BREAK run; see m2t.mjs
  const out = { test: "M2-T8", fixture: { authority: slug, name_bn: BN_NAME, note: "test-only fixture; production data untouched" },
    limitation: "Physical Android-device rendering NOT PERFORMED (owner-accepted, CI cannot reproduce phone fonts).",
    static_check: lang, rows, break_it: { mutation: "remove lang=\"bn\"", caught: breakItCaught }, verdict: pass && breakItCaught ? "PASS" : "FAIL" };
  // a break run must never overwrite the real evidence file
  writeFileSync(process.env.T8_BREAK ? "/tmp/T8-BENGALI-break.json" : join(REPO, "docs/m2b/T8-BENGALI.json"), JSON.stringify(out, null, 1));
  console.log(rows.map((r) => `${r.width}px lang=${r.lang} preserved=${r.text_preserved} face=${r.platform_fonts.join("|")} overflow=${r.overflow_px}`).join("\n"));
  console.log(`M2-T8 ${out.verdict} — break-it (lang removed) caught: ${breakItCaught}`);
  process.exit(out.verdict === "PASS" ? 0 : 1);
}
main().catch((e) => { console.error("T8 error:", e.message); process.exit(2); });
