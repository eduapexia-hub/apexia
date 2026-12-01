// APEXIA B2G-1 — reproducible legacy static CSV exporter.
// Default mode is read-only --check. It reads only committed JSON source snapshots.
// It never accesses a network/database or generates HTML, RSS, sitemap or other files.
// Regeneration is deliberately gated by BOTH --write and --confirm-static-csv-overwrite.
// Only the five static CSV download files listed below can be written.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { csvText } from "./feeds.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const DATA = resolve(ROOT, "public/data/jobs");

export const STATIC_CSV_PROJECTIONS = Object.freeze({
  authorities: ["slug", "name", "host", "category", "roles", "public_label", "status", "origin", "phone", "email", "address", "source_url"],
  exams: ["slug", "name", "authority_slugs", "stages", "subjects", "posts_covered", "source_url"],
  posts: ["slug", "name", "group_code", "source_url"],
  notices: ["host", "kind", "title", "memo", "href", "start_date", "end_date", "public_state"],
  registers: ["key", "title", "total", "named", "members"],
});

export const STATIC_CSV_FILES = Object.freeze({
  authorities: "authorities.csv",
  exams: "exams.csv",
  posts: "posts.csv",
  notices: "notices.csv",
  registers: "registers.csv",
});

// Exact legacy m1c_exports.cell() behaviour: JSON-encode arrays/objects,
// split multiline values, trim each line, drop blank lines, join with " | ".
function jsonStringifyWithPythonSeparators(value) {
  const compact = JSON.stringify(value);
  let output = "";
  let inString = false;
  let escaped = false;
  for (const character of compact) {
    if (inString) {
      output += character;
      if (escaped) escaped = false;
      else if (character === "\\\\") escaped = true;
      else if (character === '"' ) inString = false;
      continue;
    }
    if (character === '"' ) inString = true;
    output += character;
    if (character === "," || character === ":") output += " ";
  }
  return output;
}

export function legacyCsvCell(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") value = jsonStringifyWithPythonSeparators(value);
  return String(value)
    .split(/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" | ");
}

function readJson(name) {
  return JSON.parse(readFileSync(resolve(DATA, name), "utf8"));
}

export function buildStaticCsvs({ authorities, exams, posts, notices, registers }) {
  const datasets = { authorities, exams, posts, notices, registers };
  const outputs = {};
  for (const [name, headers] of Object.entries(STATIC_CSV_PROJECTIONS)) {
    const rows = datasets[name].map((record) => headers.map((field) => legacyCsvCell(record[field])));
    outputs[name] = csvText(headers, rows);
  }
  return outputs;
}

export function buildStaticCsvsFromRepository() {
  return buildStaticCsvs({
    authorities: readJson("authorities.json"),
    exams: readJson("exams.json"),
    posts: readJson("posts.json"),
    notices: readJson("notices.json"),
    registers: readJson("registers.json"),
  });
}

export function checkStaticCsvs(outputs, { write = false } = {}) {
  const results = [];
  for (const [name, filename] of Object.entries(STATIC_CSV_FILES)) {
    const path = resolve(DATA, filename);
    const expected = outputs[name];
    if (write) {
      writeFileSync(path, expected, "utf8");
      results.push({ name, filename, status: "WRITTEN", bytes: Buffer.byteLength(expected, "utf8") });
      continue;
    }
    const actual = readFileSync(path, "utf8");
    results.push({
      name,
      filename,
      status: actual === expected ? "PASS" : "DIFF",
      expectedBytes: Buffer.byteLength(expected, "utf8"),
      actualBytes: Buffer.byteLength(actual, "utf8"),
    });
  }
  return results;
}

function main(argv) {
  const args = new Set(argv);
  const allowed = new Set(["--check", "--write", "--confirm-static-csv-overwrite"]);
  for (const arg of args) {
    if (!allowed.has(arg)) throw new Error(`Unknown argument: ${arg}`);
  }
  if (args.has("--check") && args.has("--write")) throw new Error("Choose --check or --write, not both");
  const write = args.has("--write");
  if (write && !args.has("--confirm-static-csv-overwrite")) {
    throw new Error("Write blocked: pass BOTH --write and --confirm-static-csv-overwrite after a separately approved regeneration decision");
  }
  if (!write && args.has("--confirm-static-csv-overwrite")) {
    throw new Error("--confirm-static-csv-overwrite is valid only together with --write");
  }

  const outputs = buildStaticCsvsFromRepository();
  const results = checkStaticCsvs(outputs, { write });
  console.log("APEXIA static CSV export " + (write ? "write" : "read-only check"));
  for (const r of results) {
    if (write) console.log(`WRITTEN ${r.filename}: ${r.bytes} bytes`);
    else console.log(`${r.status} ${r.filename}: expected=${r.expectedBytes} actual=${r.actualBytes} bytes`);
  }
  const failed = results.filter((r) => r.status === "DIFF");
  if (failed.length) {
    console.error(`FAIL: ${failed.length} static CSV file(s) differ; no files were written in --check mode`);
    process.exitCode = 1;
  } else {
    console.log(write ? "PASS: all five static CSV projections regenerated" : "PASS: all five static CSV projections are byte-identical");
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`ERROR: ${error.message}`);
    process.exitCode = 1;
  }
}
