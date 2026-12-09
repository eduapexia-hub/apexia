import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const auditSource = path.join(repoRoot, "scripts/b2g86-static-artifact-audit.mjs");

function fixture({ missing = false } = {}) {
  const root = mkdtempSync(path.join(os.tmpdir(), "apexia-b2g86-audit-"));
  const scripts = path.join(root, "scripts");
  const out = path.join(root, "out");
  const chunks = path.join(out, "_next/static/chunks");
  mkdirSync(scripts, { recursive: true });
  mkdirSync(chunks, { recursive: true });
  writeFileSync(path.join(scripts, "audit.mjs"), readFileSync(auditSource));
  const js = "window.externalBundle = true;";
  const css = "body{margin:0}";
  writeFileSync(path.join(chunks, "app.js"), js);
  writeFileSync(path.join(chunks, "app.css"), css);
  const inline = "window.inlineBundle = true;";
  const html = `<!doctype html><html><head><link rel="stylesheet" href="/_next/static/chunks/app.css"></head><body><script>${inline}</script><script src="/_next/static/chunks/app.js"></script></body></html>`;
  writeFileSync(path.join(out, "index.html"), html);
  if (missing) {
    const broken = html.replace("/_next/static/chunks/app.js", "/_next/static/chunks/missing.js");
    writeFileSync(path.join(out, "index.html"), broken);
  }
  return { root, out, inline, js, css };
}

test("per-route totals include inline script only once through HTML and memoized external assets", () => {
  const f = fixture();
  try {
    const run = spawnSync(process.execPath, [path.join(f.root, "scripts/audit.mjs")], {
      cwd: f.root,
      encoding: "utf8",
      env: { ...process.env, GITHUB_SHA: "fixture-sha" },
    });
    assert.equal(run.status, 0, run.stderr || run.stdout);
    const result = JSON.parse(readFileSync(path.join(f.out, "b2g86-static-artifact-audit.json"), "utf8"));
    const route = result.largestHtmlRoutes[0];
    assert.equal(result.schema, "apexia.b2g86.static-artifact-audit.v2");
    assert.deepEqual(result.generatedHtmlRoutes, ["index.html"]);
    assert.equal(result.counts.htmlRoutes, 1);
    assert.equal(route.jsRaw, Buffer.byteLength(f.js));
    assert.equal(route.cssRaw, Buffer.byteLength(f.css));
    assert.equal(route.inlineJsRaw, Buffer.byteLength(f.inline));
    assert.equal(route.totalReferencedRaw, route.html.raw + Buffer.byteLength(f.js) + Buffer.byteLength(f.css));
    assert.equal(route.totalReferencedRaw, route.html.raw + route.jsRaw + route.cssRaw);
    assert.equal(route.jsRaw, Buffer.byteLength(f.js), "inline JavaScript must not be added to the external JS subtotal");
  } finally {
    rmSync(f.root, { recursive: true, force: true });
  }
});

test("audit fails when a discovered local JS/CSS reference is missing", () => {
  const f = fixture({ missing: true });
  try {
    const run = spawnSync(process.execPath, [path.join(f.root, "scripts/audit.mjs")], {
      cwd: f.root,
      encoding: "utf8",
      env: { ...process.env, GITHUB_SHA: "fixture-sha" },
    });
    assert.equal(run.status, 1);
    const result = JSON.parse(readFileSync(path.join(f.out, "b2g86-static-artifact-audit.json"), "utf8"));
    assert.equal(result.counts.missingLocalAssets, 1);
    assert.equal(result.missingAssets[0].reason, "referenced local asset missing");
  } finally {
    rmSync(f.root, { recursive: true, force: true });
  }
});
