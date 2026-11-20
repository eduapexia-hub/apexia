// APEXIA · assert-numbers.mjs — R2 enforced at build time.
//
// docs/NUMBERS.json is the only place a published number may come from. This test
// re-derives everything it can from the built files, checks every identity the
// document declares, and fails the build on any mismatch.
//
// It runs before `next build` because a stale number must never reach a deploy.
// It cannot query the database (the build has no credentials), so it checks the
// identities instead: each identity binds a database figure to another figure, and
// together they make a hand-edited number almost impossible to hide.

import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../..");
const read = (p) => JSON.parse(readFileSync(resolve(root, p), "utf8"));

const doc = read("docs/NUMBERS.json");
const byId = new Map(doc.numbers.map((n) => [n.id, n]));
const failures = [];

const fileRows = (p) => (Array.isArray(read(p)) ? read(p).length : Object.keys(read(p)).length);

// 1. every number is traceable
for (const n of doc.numbers) {
  if (!n.query) failures.push(`${n.id}: no query recorded`);
  if (!n.source) failures.push(`${n.id}: no source recorded`);
  if (typeof n.value !== "number") failures.push(`${n.id}: value is not a number`);
}

// 2. every identity holds
for (const id of doc.identities) {
  const lhs = byId.get(id.lhs);
  if (!lhs) {
    failures.push(`${id.id}: unknown lhs ${id.lhs}`);
    continue;
  }
  const sum = id.rhs.reduce((a, k) => a + (byId.get(k)?.value ?? NaN), 0);
  if (lhs.value !== sum) failures.push(`${id.id}: ${lhs.value} ≠ ${sum} (${id.rhs.join(" + ")})`);
}

// 3. the built files match the numbers claimed about them
const files = {
  "files.authorities_json": "public/data/jobs/authorities.json",
  "files.posts_json": "public/data/jobs/posts.json",
  "files.exams_json": "public/data/jobs/exams.json",
  "files.notices_json": "public/data/jobs/notices.json",
  "files.registers_json": "public/data/jobs/registers.json",
  "files.search_index": "public/data/jobs/search-index.json",
};
for (const [id, path] of Object.entries(files)) {
  const n = byId.get(id);
  if (!n) {
    failures.push(`${id}: missing from NUMBERS.json`);
    continue;
  }
  const actual = fileRows(path);
  if (actual !== n.value) failures.push(`${id}: file has ${actual}, NUMBERS.json says ${n.value}`);
}

// 4. cross-file arithmetic the page relies on
const idx = fileRows("public/data/jobs/search-index.json");
const expected = byId.get("files.search_index_expected");
if (expected && idx !== expected.value) {
  failures.push(`search index has ${idx} entries, data implies ${expected.value}`);
}

// 5. LD12 — docs are rendered from a template, never typed
const tmpl = "docs/RECONCILIATION.tmpl.md";
const rendered = readFileSync(resolve(root, "docs/RECONCILIATION.md"), "utf8");
if (/\{\{[a-zA-Z0-9_.]+\}\}/.test(rendered)) failures.push("RECONCILIATION.md has an unfilled placeholder");
for (const m of readFileSync(resolve(root, tmpl), "utf8").matchAll(/\{\{([a-zA-Z0-9_.]+)\}\}/g)) {
  if (!byId.has(m[1]) && !(doc.tables || {})[m[1]]) failures.push(`${tmpl}: placeholder ${m[1]} has no number in NUMBERS.json`);
}
// a doc may name a key and a number; the number must be the data's
for (const f of readdirSync(resolve(root, "docs")).filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(resolve(root, "docs", f), "utf8");
  for (const m of text.matchAll(/`([a-z][a-zA-Z0-9_]*\.[a-zA-Z0-9_.]+)`[^\n]{0,40}?=\s*(\d+)/g)) {
    const n = byId.get(m[1]);
    if (n && Number(m[2]) !== n.value) failures.push(`${f}: says \`${m[1]}\` = ${m[2]}, data says ${n.value}`);
  }
}

// 6. no public file may carry more authorities than the database has
const auth = byId.get("authorities.total")?.value ?? 0;
const pubAuth = fileRows("public/data/jobs/authorities.json");
if (pubAuth > auth) failures.push(`authorities.json has ${pubAuth} rows but the database has ${auth}`);

if (failures.length) {
  console.error(`assert-numbers: ${failures.length} mismatch(es)`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`assert-numbers: PASS — ${doc.numbers.length} numbers, ${doc.identities.length} identities, ` +
  `${Object.keys(files).length} files agree (commit ${doc.meta.repo_commit})`);
