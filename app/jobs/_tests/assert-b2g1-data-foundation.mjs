// APEXIA B2G-1 — deterministic, offline data-foundation validator.
// Run from any directory: node app/jobs/_tests/assert-b2g1-data-foundation.mjs
// Read-only: reads committed JSON/CSV snapshots; never writes, fetches network data, or accesses a database.
// Known source defects are reported as blockers; this script does not repair or suppress them.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { csvParse, noticeFor, vacancyRows, buildVacanciesCsv } from "../_gen/feeds.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const readText = (p) => readFileSync(resolve(ROOT, p), "utf8");
const readJson = (p) => JSON.parse(readText(p));
const failures = [];
const warnings = [];
const pass = [];
const fail = (s) => failures.push(s);
const warn = (s) => warnings.push(s);
const ok = (s) => pass.push(s);

// Ordered public CSV download projections. These are deliberately narrower than the JSON records.
const CSV_PROJECTIONS = Object.freeze({
  authorities: ["slug", "name", "host", "category", "roles", "public_label", "status", "origin", "phone", "email", "address", "source_url"],
  exams: ["slug", "name", "authority_slugs", "stages", "subjects", "posts_covered", "source_url"],
  posts: ["slug", "name", "group_code", "source_url"],
  notices: ["host", "kind", "title", "memo", "href", "start_date", "end_date", "public_state"],
  registers: ["key", "title", "total", "named", "members"],
});

// Match the legacy m1c_exports.cell() serializer documented and reproduced by
// docs/m4/evidence/reconciliation/regen_public_posts.py. JSON remains the exact
// structured source; CSV is a one-line-per-cell projection.
function csvCell(value) {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value) || typeof value === "object") value = JSON.stringify(value);
  return String(value)
    .split(/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" | ");
}

function csvValueMatches(value, actual) {
  if (value !== null && typeof value === "object") {
    try { return JSON.stringify(JSON.parse(String(actual))) === JSON.stringify(value); }
    catch { return false; }
  }
  return csvCell(value) === String(actual ?? "");
}

function uniqueIndex(rows, key, label) {
  const map = new Map();
  for (const [i, row] of rows.entries()) {
    const id = row?.[key];
    if (typeof id !== "string" || !id.trim()) {
      fail(`${label}: row ${i + 1} has no populated ${key}`);
      continue;
    }
    if (map.has(id)) fail(`${label}: duplicate ${key} "${id}" at rows ${map.get(id) + 1} and ${i + 1}`);
    else map.set(id, i);
  }
  return new Set(map.keys());
}

function edgeUniqueness(rows, keys, label) {
  const seen = new Set();
  for (const [i, row] of rows.entries()) {
    const tuple = keys.map((k) => String(row?.[k] ?? "")).join("\u0000");
    if (seen.has(tuple)) fail(`${label}: duplicate edge ${keys.map((k) => `${k}=${row?.[k]}`).join(", ")} (row ${i + 1})`);
    seen.add(tuple);
  }
}

function endpoint(rows, field, valid, label) {
  for (const [i, row] of rows.entries()) {
    const value = row?.[field];
    if (!valid.has(value)) fail(`${label}: unresolved ${field} "${value}" at row ${i + 1}`);
  }
}

function validDate(value) {
  if (value === null || value === undefined || value === "") return true;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function compareCsvJson(jsonRows, csvText, idKey, label, expectedHeaders) {
  const parsed = csvParse(csvText);
  if (!parsed.length) { fail(`${label}: CSV is empty`); return; }
  const header = parsed[0];
  if (new Set(header).size !== header.length) {
    fail(`${label}: CSV has duplicate header columns`);
    return;
  }
  if (JSON.stringify(header) !== JSON.stringify(expectedHeaders)) {
    fail(`${label}: CSV header does not match the declared ordered projection`);
    return;
  }
  if (!expectedHeaders.includes(idKey)) {
    fail(`${label}: declared projection omits identity field ${idKey}`);
    return;
  }
  const jsonFields = new Set(Object.keys(jsonRows[0] ?? {}));
  const missingFields = expectedHeaders.filter((field) => !jsonFields.has(field));
  if (missingFields.length) {
    fail(`${label}: declared projection fields missing from JSON: ${missingFields.join(", ")}`);
    return;
  }

  const csvRows = parsed.slice(1).filter((r) => !(r.length === 1 && r[0] === ""));
  const csvById = new Map();
  for (const [i, row] of csvRows.entries()) {
    if (row.length !== header.length) {
      fail(`${label}: CSV row ${i + 2} has ${row.length} fields; expected ${header.length}`);
      continue;
    }
    const record = Object.fromEntries(header.map((h, j) => [h, row[j]]));
    const id = record[idKey];
    if (!id) fail(`${label}: CSV row ${i + 2} has no ${idKey}`);
    else if (csvById.has(id)) fail(`${label}: duplicate CSV ${idKey} "${id}"`);
    else csvById.set(id, record);
  }
  const jsonById = new Map(jsonRows.map((r) => [r[idKey], r]));
  for (const id of jsonById.keys()) if (!csvById.has(id)) fail(`${label}: JSON row "${id}" missing from CSV`);
  for (const id of csvById.keys()) if (!jsonById.has(id)) fail(`${label}: CSV row "${id}" missing from JSON`);

  let differences = 0;
  for (const [id, json] of jsonById) {
    const csv = csvById.get(id);
    if (!csv) continue;
    for (const field of expectedHeaders) {
      const expected = csvCell(json[field]);
      const actual = String(csv[field] ?? "");
      if (csvValueMatches(json[field], actual)) continue;
      differences++;
      if (differences <= 12) {
        fail(`${label}: ${id}.${field} differs after legacy cell() serialization (expected ${JSON.stringify(expected.slice(0, 100))}; CSV ${JSON.stringify(actual.slice(0, 100))})`);
      }
    }
  }
  if (differences > 12) fail(`${label}: ${differences - 12} additional field difference(s) omitted`);
  if (!differences) ok(`${label}: ${jsonRows.length} rows; declared projection and legacy cell() parity PASS`);
  else fail(`${label}: parity FAIL — ${differences} field difference(s) after legacy cell() serialization`);
}

function compareCsvJsonInOrder(jsonRows, csvText, label, expectedHeaders) {
  const parsed = csvParse(csvText);
  if (!parsed.length) { fail(`${label}: CSV is empty`); return; }
  const header = parsed[0];
  if (new Set(header).size !== header.length) { fail(`${label}: CSV has duplicate header columns`); return; }
  if (JSON.stringify(header) !== JSON.stringify(expectedHeaders)) {
    fail(`${label}: CSV header does not match the declared ordered projection`);
    return;
  }
  const jsonFields = new Set(Object.keys(jsonRows[0] ?? {}));
  const missingFields = expectedHeaders.filter((field) => !jsonFields.has(field));
  if (missingFields.length) {
    fail(`${label}: declared projection fields missing from JSON: ${missingFields.join(", ")}`);
    return;
  }
  const rows = parsed.slice(1).filter((r) => !(r.length === 1 && r[0] === ""));
  if (rows.length !== jsonRows.length) {
    fail(`${label}: CSV has ${rows.length} rows; JSON has ${jsonRows.length}`);
    return;
  }
  let differences = 0;
  for (let i = 0; i < jsonRows.length; i++) {
    const row = rows[i];
    if (row.length !== header.length) {
      fail(`${label}: CSV row ${i + 2} has ${row.length} fields; expected ${header.length}`);
      continue;
    }
    for (let j = 0; j < expectedHeaders.length; j++) {
      const field = expectedHeaders[j];
      if (!csvValueMatches(jsonRows[i][field], row[j])) {
        differences++;
        if (differences <= 12) fail(`${label}: row ${i + 1} field ${field} differs from legacy projection`);
      }
    }
  }
  if (differences > 12) fail(`${label}: ${differences - 12} additional field difference(s) omitted`);
  if (!differences) ok(`${label}: ${jsonRows.length} rows; ordered projection and legacy cell() parity PASS (public stable ID absent)`);
  else fail(`${label}: parity FAIL — ${differences} field difference(s)`);
}

function compareParityInOrderForFixture(jsonRows, csv, expectedHeaders) {
  const rows = csvParse(csv);
  if (!rows.length || JSON.stringify(rows[0]) !== JSON.stringify(expectedHeaders)) return false;
  const records = rows.slice(1).filter((r) => !(r.length === 1 && r[0] === ""));
  if (records.length !== jsonRows.length) return false;
  for (let i = 0; i < jsonRows.length; i++) {
    if (records[i].length !== expectedHeaders.length) return false;
    for (let j = 0; j < expectedHeaders.length; j++) {
      if (!csvValueMatches(jsonRows[i][expectedHeaders[j]], records[i][j])) return false;
    }
  }
  return true;
}

function runRegressionFixtures() {
  const fixture = readJson("app/jobs/_tests/fixtures/b2g1-data-foundation.json");
  const parsed = csvParse(fixture.csvParser.valid);
  assert.deepEqual(parsed, fixture.csvParser.expected, "RFC-4180 multiline/escaped-quote fixture");
  assert.throws(() => csvParse(fixture.csvParser.invalid), /unterminated quoted field/, "unterminated CSV quote is rejected");
  for (const value of fixture.dates.valid) assert.equal(validDate(value), true, `valid date fixture ${value}`);
  for (const value of fixture.dates.invalid) assert.equal(validDate(value), false, `invalid date fixture ${value}`);

  const projection = fixture.csvProjection;
  assert.equal(csvCell(projection.multilineJson), projection.multilineCsv, "legacy cell() multiline serialization");
  assert.equal(compareParityForFixture(projection.json, projection.csv, projection.headers), true,
    "a declared CSV projection may omit JSON-only fields and uses legacy cell() serialization");
  assert.equal(compareParityForFixture(projection.json, projection.csv, Object.keys(projection.json[0])), false,
    "the complete JSON shape is not the declared CSV projection");
  const wrongFlattening = projection.csv.replace(projection.multilineCsv, projection.flattenedCsv);
  assert.equal(compareParityForFixture(projection.json, wrongFlattening, projection.headers), false,
    "uncontracted newline flattening is rejected");
  ok("regression fixtures: RFC-4180 quoting, multiline parsing, projection headers, legacy cell() encoding and strict calendar dates PASS");
}

function compareParityForFixture(jsonRows, csv, expectedHeaders) {
  const rows = csvParse(csv);
  if (!rows.length || JSON.stringify(rows[0]) !== JSON.stringify(expectedHeaders)) return false;
  const records = rows.slice(1).filter((r) => !(r.length === 1 && r[0] === ""));
  if (records.length !== jsonRows.length) return false;
  const byId = new Map();
  for (const row of records) {
    if (row.length !== expectedHeaders.length) return false;
    const record = Object.fromEntries(expectedHeaders.map((h, i) => [h, row[i]]));
    if (!record[expectedHeaders[0]] || byId.has(record[expectedHeaders[0]])) return false;
    byId.set(record[expectedHeaders[0]], record);
  }
  for (const json of jsonRows) {
    const csvRecord = byId.get(json[expectedHeaders[0]]);
    if (!csvRecord) return false;
    for (const field of expectedHeaders) {
      if (!csvValueMatches(json[field], csvRecord[field])) return false;
    }
  }
  return true;
}

runRegressionFixtures();
if (process.argv.includes("--fixtures-only")) {
  console.log("B2G-1 regression fixtures: PASS");
  process.exit(0);
}

const authorities = readJson("public/data/jobs/authorities.json");
const exams = readJson("public/data/jobs/exams.json");
const posts = readJson("public/data/jobs/posts.json");
const registers = readJson("public/data/jobs/registers.json");
const relations = readJson("public/data/jobs/relations.json");
const notices = readJson("public/data/jobs/notices.json");
if (notices.length !== relations.notices.length) fail(`notices: public projection has ${notices.length} rows; internal source has ${relations.notices.length}`);
for (const [i, notice] of notices.entries()) {
  for (const field of ["start_date", "end_date"]) if (!validDate(notice[field])) fail(`notices: public row ${i + 1} has invalid ${field}: ${notice[field]}`);
}

const authorityIds = uniqueIndex(authorities, "slug", "authorities");
const examIds = uniqueIndex(exams, "slug", "exams");
const postIds = uniqueIndex(posts, "slug", "posts");
const registerIds = uniqueIndex(registers, "key", "registers");
const vacancyIds = uniqueIndex(relations.vacancy, "slug", "vacancies");
const noticeIds = uniqueIndex(relations.notices, "notice_key", "internal notices");

const relationSpecs = [
  ["authority_post", relations.authority_post, ["authority_slug", "post_slug"], [["authority_slug", authorityIds], ["post_slug", postIds]]],
  ["exam_post", relations.exam_post, ["exam_slug", "post_slug"], [["exam_slug", examIds], ["post_slug", postIds]]],
  ["exam_authority", relations.exam_authority, ["exam_slug", "authority_slug", "role"], [["exam_slug", examIds], ["authority_slug", authorityIds]]],
  ["register_member", relations.register_member, ["register_key", "authority_slug"], [["register_key", registerIds], ["authority_slug", authorityIds]]],
  ["notice_vacancy", relations.notice_vacancy, ["notice_key", "vacancy_slug"], [["notice_key", noticeIds], ["vacancy_slug", vacancyIds]]],
  ["vacancy_post", relations.vacancy_post, ["vacancy_slug", "post_slug"], [["vacancy_slug", vacancyIds], ["post_slug", postIds]]],
];
for (const [name, rows, keys, endpoints] of relationSpecs) {
  edgeUniqueness(rows, keys, name);
  for (const [field, valid] of endpoints) endpoint(rows, field, valid, name);
  ok(`${name}: ${rows.length} edge(s) scanned`);
}

for (const [i, exam] of exams.entries()) {
  const linked = String(exam.authority_slugs ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  for (const id of linked) if (!authorityIds.has(id)) fail(`exams: unresolved authority_slugs "${id}" on ${exam.slug}`);
  const relationAuthorities = relations.exam_authority.filter((r) => r.exam_slug === exam.slug).map((r) => r.authority_slug);
  if (!relationAuthorities.length) fail(`exams: no exam_authority edge for ${exam.slug} (row ${i + 1})`);
  if (new Set(linked).size !== linked.length || linked.length !== relationAuthorities.length ||
      linked.some((id) => !relationAuthorities.includes(id)) || relationAuthorities.some((id) => !linked.includes(id))) {
    fail(`exams: authority_slugs does not exactly match exam_authority edges for ${exam.slug}`);
  }
}
for (const vacancy of relations.vacancy) {
  if (vacancy.authority_slug && !authorityIds.has(vacancy.authority_slug)) fail(`vacancies: unresolved authority_slug "${vacancy.authority_slug}" on ${vacancy.slug}`);
  for (const field of ["posted_on", "deadline"]) if (!validDate(vacancy[field])) fail(`vacancies: invalid ${field} on ${vacancy.slug}: ${vacancy[field]}`);
}
for (const notice of relations.notices) {
  for (const field of ["start_date", "end_date", "deadline"]) if (!validDate(notice[field])) fail(`notices: invalid ${field} on ${notice.notice_key}: ${notice[field]}`);
}
for (const vacancy of relations.vacancy) {
  const match = noticeFor(vacancy, relations.notices);
  if (!match) {
    fail(`notice-vacancy: no unique memo/reference or no-memo title match for ${vacancy.slug}`);
    continue;
  }
  const edges = relations.notice_vacancy.filter((r) => r.vacancy_slug === vacancy.slug);
  if (edges.length !== 1 || edges[0].notice_key !== match.notice_key) {
    fail(`notice-vacancy: explicit edge for ${vacancy.slug} does not uniquely match notice_key ${match.notice_key}`);
  }
  const linkedPosts = relations.vacancy_post.filter((r) => r.vacancy_slug === vacancy.slug).map((r) => r.post_slug);
  const declaredPosts = vacancy.posts ?? [];
  if (new Set(declaredPosts).size !== declaredPosts.length || declaredPosts.length !== linkedPosts.length ||
      declaredPosts.some((id) => !linkedPosts.includes(id)) || linkedPosts.some((id) => !declaredPosts.includes(id))) {
    fail(`vacancies: posts[] does not match vacancy_post edges for ${vacancy.slug}`);
  }
}
for (const register of registers) {
  const memberRows = relations.register_member.filter((r) => r.register_key === register.key).map((r) => r.authority_slug);
  const members = register.members ?? [];
  if (new Set(members).size !== members.length) fail(`registers: duplicate member in ${register.key}`);
  if (members.length !== memberRows.length || members.some((m) => !memberRows.includes(m)) || memberRows.some((m) => !members.includes(m))) {
    fail(`registers: members[] does not match register_member relation for ${register.key}`);
  }
}

compareCsvJson(authorities, readText("public/data/jobs/authorities.csv"), "slug", "authorities JSON/CSV", CSV_PROJECTIONS.authorities);
compareCsvJson(exams, readText("public/data/jobs/exams.csv"), "slug", "exams JSON/CSV", CSV_PROJECTIONS.exams);
compareCsvJson(posts, readText("public/data/jobs/posts.csv"), "slug", "posts JSON/CSV", CSV_PROJECTIONS.posts);
compareCsvJsonInOrder(notices, readText("public/data/jobs/notices.csv"), "notices JSON/CSV", CSV_PROJECTIONS.notices);
compareCsvJson(registers, readText("public/data/jobs/registers.csv"), "key", "registers JSON/CSV", CSV_PROJECTIONS.registers);
const expectedVacanciesCsv = buildVacanciesCsv(vacancyRows({ ...relations, authorities }));
const committedVacanciesCsv = readText("public/data/jobs/vacancies.csv");
if (expectedVacanciesCsv === committedVacanciesCsv) {
  ok(`vacancies.csv: ${relations.vacancy.length} rows; pure feeds projection byte parity PASS`);
} else {
  fail("vacancies.csv: committed file differs from pure feeds projection of relations.json and authorities.json");
}

// Missing provenance and unresolved denominators are explicit warnings, never silently promoted to PASS.
const missingExamSources = exams.filter((r) => !r.source_url).length;
const missingPostSources = posts.filter((r) => !r.source_url).length;
if (missingExamSources) warn(`provenance: ${missingExamSources}/${exams.length} exams have no source_url; remain unverified`);
if (missingPostSources) warn(`provenance: ${missingPostSources}/${posts.length} posts have no source_url; remain unverified`);
for (const r of registers) if (typeof r.total === "number" && typeof r.named === "number" && r.total !== r.named) {
  warn(`register denominator: ${r.key} total=${r.total}, named=${r.named}, members=${(r.members ?? []).length}; semantics unresolved`);
}
if (relations.vacancy.every((v) => !(v.posts ?? []).length) && relations.vacancy_post.length === 0) {
  warn("vacancy-post: no vacancy has a linked post; this is an absent relationship population, not a resolved mapping");
}
if (relations.meta?.withheld_from_public?.includes("departments")) {
  ok("departments: remain withheld from public export");
} else {
  fail("departments: expected public withholding flag is missing");
}

console.log("B2G-1 offline data-foundation validation");
console.log(`Snapshot counts: authorities=${authorities.length}, exams=${exams.length}, posts=${posts.length}, registers=${registers.length}, notices=${relations.notices.length}, vacancies=${relations.vacancy.length}`);
for (const line of pass) console.log(`PASS  ${line}`);
for (const line of warnings) console.warn(`WARN  ${line}`);
for (const line of failures) console.error(`FAIL  ${line}`);
console.log(`Result: ${failures.length ? "BLOCKED" : "PASS"} — ${pass.length} checks passed, ${warnings.length} warnings, ${failures.length} failure(s)`);
if (failures.length) process.exitCode = 1;
