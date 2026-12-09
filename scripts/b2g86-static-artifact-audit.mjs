#!/usr/bin/env node
// B2G-8.6 deterministic static artifact inventory.
// Measures the exact static export produced by the current build. This is not
// a browser/Lighthouse/Core Web Vitals run and makes no network requests.
import fs from "node:fs";
import path from "node:path";
import { gzipSync, brotliCompressSync } from "node:zlib";
import { createHash } from "node:crypto";

const root = process.cwd();
const out = path.resolve(root, "out");
if (!fs.existsSync(out) || !fs.statSync(out).isDirectory()) {
  throw new Error("B2G-8.6 static audit requires a completed Next.js export at out/.");
}
const walk = (dir) => {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...walk(absolute));
    else if (entry.isFile()) found.push(absolute);
  }
  return found;
};
const files = walk(out);
const measure = (buffer) => ({
  raw: buffer.length,
  gzip: gzipSync(buffer, { level: 9 }).length,
  brotli: brotliCompressSync(buffer).length,
  sha256: createHash("sha256").update(buffer).digest("hex"),
});
const sum = (items, key) => items.reduce((n, item) => n + item[key], 0);
const htmlFiles = files.filter((p) => p.endsWith(".html"));
const jsFiles = files.filter((p) => p.endsWith(".js") && p.includes(path.sep + "_next" + path.sep + "static" + path.sep));
const cssFiles = files.filter((p) => p.endsWith(".css") && p.includes(path.sep + "_next" + path.sep + "static" + path.sep));
if (!htmlFiles.length) throw new Error("No exported HTML routes found under out/.");

const jsMeasurements = jsFiles.map((file) => ({ path: path.relative(out, file).split(path.sep).join("/"), ...measure(fs.readFileSync(file)) }));
const cssMeasurements = cssFiles.map((file) => ({ path: path.relative(out, file).split(path.sep).join("/"), ...measure(fs.readFileSync(file)) }));
const htmlMeasurements = [];
const missingAssets = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const refs = new Set();
  for (const match of html.matchAll(/\b(?:src|href)=["']([^"']+\.(?:js|css))(?:\?[^"']*)?["']/gi)) {
    const rawUrl = match[1];
    if (/^(?:https?:)?\/\//i.test(rawUrl) || rawUrl.startsWith("data:")) continue;
    const pathname = decodeURIComponent(rawUrl.split("?")[0].split("#")[0]);
    const asset = path.resolve(out, pathname.startsWith("/") ? pathname.slice(1) : path.relative(out, path.resolve(path.dirname(file), pathname)));
    if (!asset.startsWith(out + path.sep)) {
      missingAssets.push({ route: path.relative(out, file), asset: rawUrl, reason: "path escapes export root" });
      continue;
    }
    if (!fs.existsSync(asset) || !fs.statSync(asset).isFile()) {
      missingAssets.push({ route: path.relative(out, file), asset: rawUrl, reason: "referenced local asset missing" });
      continue;
    }
    refs.add(asset);
  }
  const js = [...refs].filter((p) => p.endsWith(".js")).map((p) => measure(fs.readFileSync(p)));
  const css = [...refs].filter((p) => p.endsWith(".css")).map((p) => measure(fs.readFileSync(p)));
  const inlineJs = [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => Buffer.from(m[1], "utf8")).filter((b) => b.length);
  const htmlBytes = Buffer.from(html, "utf8");
  const htmlSize = measure(htmlBytes);
  const inlineJsSizes = inlineJs.map(measure);
  const jsRaw = sum(js, "raw") + sum(inlineJsSizes, "raw");
  const jsGzip = sum(js, "gzip") + sum(inlineJsSizes, "gzip");
  const cssRaw = sum(css, "raw");
  const cssGzip = sum(css, "gzip");
  htmlMeasurements.push({
    route: path.relative(out, file).split(path.sep).join("/"),
    html: htmlSize,
    localJsFiles: js.length,
    jsRaw,
    jsGzip,
    localCssFiles: css.length,
    cssRaw,
    cssGzip,
    totalReferencedRaw: htmlSize.raw + jsRaw + cssRaw,
    totalReferencedGzip: htmlSize.gzip + jsGzip + cssGzip,
  });
}
const largest = (items, key) => [...items].sort((a, b) => b[key] - a[key]).slice(0, 15);
const summary = {
  schema: "apexia.b2g86.static-artifact-audit.v1",
  commit: process.env.GITHUB_SHA || null,
  generatedAt: new Date().toISOString(),
  method: "Node.js gzip level 9 and Brotli over exact static-export files; per-resource compression sums; no network/browser measurements",
  counts: { htmlRoutes: htmlFiles.length, jsChunks: jsFiles.length, cssFiles: cssFiles.length, missingLocalAssets: missingAssets.length },
  totals: {
    html: { raw: sum(htmlMeasurements.map((x) => x.html), "raw"), gzip: sum(htmlMeasurements.map((x) => x.html), "gzip"), brotli: sum(htmlMeasurements.map((x) => x.html), "brotli") },
    js: { raw: sum(jsMeasurements, "raw"), gzip: sum(jsMeasurements, "gzip"), brotli: sum(jsMeasurements, "brotli") },
    css: { raw: sum(cssMeasurements, "raw"), gzip: sum(cssMeasurements, "gzip"), brotli: sum(cssMeasurements, "brotli") },
  },
  largestHtmlRoutes: largest(htmlMeasurements, "totalReferencedGzip"),
  largestJsChunks: largest(jsMeasurements, "raw"),
  largestCssFiles: largest(cssMeasurements, "raw"),
  missingAssets,
};
fs.writeFileSync(path.join(out, "b2g86-static-artifact-audit.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify({
  schema: summary.schema,
  commit: summary.commit,
  counts: summary.counts,
  totals: summary.totals,
  largestHtmlRoutes: summary.largestHtmlRoutes.slice(0, 5).map((x) => ({ route: x.route, htmlGzip: x.html.gzip, jsGzip: x.jsGzip, cssGzip: x.cssGzip, totalReferencedGzip: x.totalReferencedGzip })),
  largestJsChunks: summary.largestJsChunks.slice(0, 8).map((x) => ({ path: x.path, raw: x.raw, gzip: x.gzip, brotli: x.brotli })),
}, null, 2));
if (missingAssets.length) {
  console.error("B2G-8.6 static artifact audit FAIL: missing local JS/CSS references.");
  process.exit(1);
}
console.log("B2G-8.6 static artifact audit PASS — all discovered local JS/CSS references resolve.");
