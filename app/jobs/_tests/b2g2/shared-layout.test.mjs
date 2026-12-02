// B2G-2.4 — dependency-free shared Jobs layout/navigation contract tests.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../../..");
const read = (p) => readFileSync(resolve(root, p), "utf8");
const build = read("app/jobs/_gen/build.mjs");
const css = read("app/jobs/pages/jobs.css");
const shellStart = build.indexOf('<a class="jb-skip" href="#main">');
const shellEnd = build.indexOf("${js ?", shellStart);
assert.ok(shellStart >= 0 && shellEnd > shellStart, "shared layout template exists");
const shell = build.slice(shellStart, shellEnd);

const navHrefs = [
  "/jobs/sites/","/jobs/exams/","/jobs/posts/","/jobs/notices/","/jobs/registers/","/jobs/search/"
];
const samples = [
  ["public/jobs/index.html", null],
  ["public/jobs/sites/index.html", "/jobs/sites/"],
  ["public/jobs/exams/index.html", "/jobs/exams/"],
  ["public/jobs/posts/index.html", "/jobs/posts/"],
  ["public/jobs/notices/index.html", "/jobs/notices/"],
  ["public/jobs/registers/index.html", "/jobs/registers/"],
  ["public/jobs/search/index.html", "/jobs/search/"],
  ["public/jobs/authority/adibasikalyan-gov-in/index.html", "/jobs/sites/"]
];

test("shared shell keeps skip link, header/nav, main and site footer as sibling landmarks", () => {
  const main = shell.indexOf('<main id="main" class="jb-wrap">');
  const mainEnd = shell.indexOf("</main>", main);
  const footer = shell.indexOf('<footer class="jb-foot"><div class="jb-wrap">');
  const footerEnd = shell.indexOf("</footer>", footer);
  assert.ok(main > shell.indexOf("<header class=\"jb-top\""));
  assert.ok(mainEnd > main && footer > mainEnd && footerEnd > footer);
  assert.ok(shell.indexOf("</body>") > footerEnd);
  assert.match(shell, /<a class="jb-skip" href="#main">Skip to content<\/a>/);
  assert.match(shell, /<nav class="jb-nav" aria-label="Jobs sections">/);
  assert.match(shell, /<nav aria-label="Footer">/);
});

test("home brand and footer destinations expose current-page semantics", () => {
  assert.ok(build.includes('current === "/jobs/" ? \' aria-current="page"\''));
  for (const route of ["/jobs/departments/","/jobs/registers/","/jobs/downloads/","/jobs/about/"]) {
    assert.ok(build.includes(`current === "${route}" ? ' aria-current="page"'`), `missing active footer state for ${route}`);
  }
  assert.match(build, /current: "\/jobs\/downloads\/",/);
  assert.match(build, /current: "\/jobs\/about\/",/);
});

test("breadcrumbs retain labelled navigation and current-page list item", () => {
  assert.match(build, /<nav class="jb-crumbs" aria-label="Breadcrumb"><ol>/);
  assert.match(build, /i === arr\.length - 1 \? `<li aria-current="page">/);
});

test("mobile navigation and footer wrap with 44px touch targets", () => {
  assert.match(css, /\.jb-top \.jb-wrap\s*\{[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /\.jb-nav\s*\{[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /@media \(max-width: 559px\)[\s\S]*?\.jb-nav \{ flex: 1 1 100%; margin-left: 0; \}/);
  assert.match(css, /\.jb-nav a\s*\{[^}]*min-height:\s*var\(--tap\)/);
  assert.match(css, /\.jb-crumbs ol\s*\{[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /\.jb-foot nav\s*\{[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /\.jb-foot a\s*\{[^}]*min-height:\s*var\(--tap\)/);
  assert.match(css, /\.jb-wrap\s*\{[^}]*max-width:\s*var\(--maxw\)/);
});

test("header and shelf switcher are not fixed or sticky", () => {
  assert.doesNotMatch(css, /\.jb-top[^{}]*\{[^}]*position:\s*(?:fixed|sticky)/);
  assert.doesNotMatch(css, /\.jb-switch[^{}]*\{[^}]*position:\s*(?:fixed|sticky)/);
  assert.match(css, /\.jb-brand\[aria-current="page"\]/);
  assert.match(css, /\.jb-foot a\[aria-current="page"\]/);
});

test("generated route samples share the six destinations and accessible shell", () => {
  for (const [path,current] of samples) {
    const html = read(path);
    assert.match(html, /<a class="jb-skip" href="#main">Skip to content<\/a>/, path);
    assert.match(html, /<header class="jb-top">/, path);
    assert.match(html, /<nav class="jb-nav" aria-label="Jobs sections">/, path);
    assert.match(html, /<main id="main" class="jb-wrap">/, path);
    assert.match(html, /<footer class="jb-foot">/, path);
    assert.match(html, /<nav aria-label="Footer">/, path);
    for (const href of navHrefs) assert.ok(html.includes(`href="${href}"`), `${path} missing ${href}`);
    if (current) {
      const nav = html.match(/<nav class="jb-nav" aria-label="Jobs sections">([\s\S]*?)<\/nav>/)?.[1] || "";
      assert.match(nav, new RegExp(`href="${current.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}" aria-current="page"`), path);
    }
  }
});
