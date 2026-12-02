// B2G-2.6 — source-level accessibility and responsive contracts for static Jobs.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../../..");
const read = (p) => readFileSync(resolve(root, p), "utf8");
const jobsCss = read("app/jobs/pages/jobs.css");
const primitiveCss = read("app/jobs/_shared/primitives.css");
const tokensCss = read("app/jobs/_shared/tokens.css");
const build = read("app/jobs/_gen/build.mjs");
const searchHtml = read("public/jobs/search/index.html");

function rule(source, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`, "s"));
  return match?.[1] ?? "";
}

test("standalone interactive Jobs controls meet the shared 44px target", () => {
  assert.match(tokensCss, /--tap:\\s*44px/);
  const selectors = [
    [jobsCss, ".jb-brand"],
    [jobsCss, ".jb-nav a"],
    [jobsCss, ".jb-crumbs a"],
    [jobsCss, ".jb-links a"],
    [jobsCss, ".jb-name"],
    [jobsCss, ".jb-meta a"],
    [jobsCss, ".jb-rail a, .jb-rail span"],
    [jobsCss, ".jb-switch a"],
    [jobsCss, "details.jb-fold > summary"],
    [jobsCss, ".jb-foot a"],
    [jobsCss, ".jb-btn"],
    [jobsCss, ".jb-chips a.chip"],
    [jobsCss, ".jb-card"],
    [jobsCss, ".jb-search input[type=\"search\"]"],
    [jobsCss, ".jb-search button"],
    [primitiveCss, ".btn"],
    [primitiveCss, ".input, input[type=\"search\"], input[type=\"text\"], select, textarea"]
  ];
  for (const [source, selector] of selectors) {
    assert.match(rule(source, selector), /min-height:\s*var\(--tap\)/, `${selector} must use the 44px tap token`);
  }
});

test("inline fact links retain their documented 24px WCAG exception", () => {
  assert.match(jobsCss, /M4 a11y: a link inside a fact value[\s\S]*?min-height:\s*24px/);
  assert.match(rule(jobsCss, "dl.jb-facts dd a"), /min-height:\s*24px/);
});

test("keyboard focus and skip navigation remain visible", () => {
  assert.match(primitiveCss, /:focus-visible\s*\{[^}]*outline:\s*var\(--focus-style\)/s);
  assert.match(tokensCss, /--focus-style:\s*3px solid var\(--amber800\)/);
  assert.match(build, /<a class="jb-skip" href="#main">Skip to content<\/a>/);
  assert.match(jobsCss, /\.jb-skip:focus\s*\{[^}]*left:\s*var\(--s-2\)/s);
});

test("reduced-motion users receive no transitions or animations", () => {
  assert.match(jobsCss, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[^}]*transition:\s*none\s*!important;[^}]*animation:\s*none\s*!important;/s);
});

test("Bengali and long metadata can wrap without forced word breaks", () => {
  assert.match(tokensCss, /:lang\(bn\),\s*\.bn\s*\{[^}]*word-break:\s*normal;[^}]*overflow-wrap:\s*anywhere;/s);
  assert.match(jobsCss, /\.jb-meta span\s*\{[^}]*overflow-wrap:\s*anywhere;/s);
});

test("responsive navigation, facts and page containers retain narrow-screen reflow", () => {
  assert.match(jobsCss, /@media\s*\(max-width:\s*559px\)[\s\S]*?\.jb-nav\s*\{\s*flex:\s*1 1 100%;\s*margin-left:\s*0;/);
  assert.match(jobsCss, /@media\s*\(min-width:\s*560px\)[\s\S]*?dl\.jb-facts\s*\{\s*grid-template-columns:\s*max-content minmax\(0, 1fr\)/);
  assert.match(jobsCss, /\.jb-wrap\s*\{[^}]*max-width:\s*var\(--maxw\)[^}]*padding:\s*0 var\(--gutter\)/s);
  assert.match(jobsCss, /\.jb-rail\s*\{[^}]*flex-wrap:\s*wrap/s);
});

test("shared layout retains landmarks and labelled navigation", () => {
  const skip = build.indexOf('<a class="jb-skip" href="#main">');
  const header = build.indexOf('<header class="jb-top">', skip);
  const main = build.indexOf('<main id="main" class="jb-wrap">', header);
  const mainEnd = build.indexOf("</main>", main);
  const footer = build.indexOf('<footer class="jb-foot"><div class="jb-wrap">', mainEnd);
  const footerEnd = build.indexOf("</footer>", footer);
  assert.ok(skip >= 0 && header > skip && main > header && mainEnd > main && footer > mainEnd && footerEnd > footer);
  assert.match(build, /<nav class="jb-nav" aria-label="Jobs sections">/);
  assert.match(build, /<nav aria-label="Footer">/);
});

test("search has an accessible name, live status, busy/error/offline states and no-JS guidance", () => {
  assert.match(searchHtml, /<form[^>]*role="search"/);
  assert.match(searchHtml, /<label[^>]*for="jb-q">Search Jobs<\/label>/);
  assert.match(searchHtml, /aria-live="polite"/);
  assert.match(searchHtml, /aria-busy="true"/);
  assert.match(searchHtml, /role="alert"/);
  assert.match(searchHtml, /role="status"/);
  assert.match(searchHtml, /<noscript>[\s\S]*?You can still browse/);
});

test("viewport configuration permits user zoom and responsive reflow", () => {
  assert.match(build, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.doesNotMatch(build, /maximum-scale\s*=\s*1|user-scalable\s*=\s*no/i);
});
