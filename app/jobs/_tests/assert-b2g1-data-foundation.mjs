// APEXIA B2G-1 — deterministic, offline data-foundation validator.
// Run from any directory: node app/jobs/_tests/assert-b2g1-data-foundation.mjs
// Read-only: reads committed JSON/CSV snapshots; never writes, fetches network data, or accesses a database.
// Known source defects are reported as blockers; this script does not repair or suppress them.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { csvParse, noticeFor, vacancyRows, buildVacanciesCsv } from "../_gen/feeds.mjs";
import { legacyCsvCell } from "../_gen/static-csv.mjs";
import {
  EXAM_AUTHORITY_ROLES,
  EXAM_EVIDENCE_GRADES,
  EXAM_VERIFICATION_STATUSES,
  isHttpsSource,
  isVerifiedExamCycle,
  isVerifiedCycleAuthority,
} from "../_gen/exam-contract.mjs";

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
  return legacyCsvCell(value);
}

function csvValueMatches(value, actual) {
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

function postDepartmentPolicyErrors(postRows, relationData) {
  const errors = [];
  for (const [i, post] of postRows.entries()) {
    if (!Object.hasOwn(post ?? {}, "department_slug")) {
      errors.push(`posts: department_slug field is missing on row ${i + 1}`);
      continue;
    }
    const value = post.department_slug;
    if (value !== null && (typeof value !== "string" || !value.trim())) {
      errors.push(`posts: department_slug must be a non-empty string or null on row ${i + 1}`);
    }
  }
  for (const name of ["departments", "post_department"]) {
    if (!Array.isArray(relationData?.[name])) errors.push(`departments: withheld ${name} collection must remain an explicit array`);
    else if (relationData[name].length !== 0) errors.push(`departments: withheld ${name} collection must remain empty`);
    if (!relationData?.meta?.withheld_from_public?.includes(name)) {
      errors.push(`departments: ${name} withholding flag is missing`);
    }
    if (relationData?.meta?.public_counts?.[name] !== 0) {
      errors.push(`departments: public count for withheld ${name} must remain zero`);
    }
  }
  return errors;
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
  assert.equal(legacyCsvCell(projection.json[0].members), '["body-a", "body-b"]', "legacy Python JSON array spacing");
  assert.equal(compareParityForFixture(projection.json, projection.csv, projection.headers), true,
    "a declared CSV projection may omit JSON-only fields and uses legacy cell() serialization");
  assert.equal(compareParityForFixture(projection.json, projection.csv, Object.keys(projection.json[0])), false,
    "the complete JSON shape is not the declared CSV projection");
  const wrongFlattening = projection.csv.replace(projection.multilineCsv, projection.flattenedCsv);
  assert.equal(compareParityForFixture(projection.json, wrongFlattening, projection.headers), false,
    "uncontracted newline flattening is rejected");
  const departmentPolicyFixture = {
    departments: [],
    post_department: [],
    meta: { withheld_from_public: ["departments", "post_department"], public_counts: { departments: 0, post_department: 0 } },
  };
  assert.deepEqual(postDepartmentPolicyErrors([
    { slug: "post-a", department_slug: "department-a" },
    { slug: "post-b", department_slug: null },
  ], departmentPolicyFixture), [], "direct nullable post department metadata is preserved while department datasets remain withheld");
  assert.ok(postDepartmentPolicyErrors([{ slug: "post-a" }], departmentPolicyFixture).some((e) => e.includes("department_slug field is missing")),
    "missing direct post department metadata is rejected");
  assert.ok(postDepartmentPolicyErrors([{ slug: "post-a", department_slug: "department-a" }], {
    ...departmentPolicyFixture, post_department: [{ post_slug: "post-a", department_slug: "department-a" }],
  }).some((e) => e.includes("post_department collection must remain empty")),
    "publishing a withheld department edge is rejected");
  ok("department policy fixtures: direct nullable post metadata retained; department entities/edges remain withheld");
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
const departmentPolicyErrors = postDepartmentPolicyErrors(posts, relations);
for (const error of departmentPolicyErrors) fail(error);
if (!departmentPolicyErrors.length) {
  ok(`department policy: ${posts.length} post rows retain nullable department_slug metadata; departments and post_department remain withheld and empty`);
}
const historicalExamSource = readJson("docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/exams.json");
const historicalRegisterSource = readJson("docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/registers_m1.json");
const wbdaOfficialSource = readJson("docs/b2g/evidence/wbda-udma-source-2026-12-01.json");
const postProvenanceCsv = csvParse(readText("docs/w2/post_provenance.csv"));
const untracedPostsCsv = csvParse(readText("docs/w2/untraced_posts.csv"));
const externalPostSourceCsv = csvParse(readText("docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv"));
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

const examCycles = relations.exam_cycles;
const examCycleAuthority = relations.exam_cycle_authority;
if (!Array.isArray(examCycles)) fail("exam_cycles: collection is missing or not an array");
if (!Array.isArray(examCycleAuthority)) fail("exam_cycle_authority: collection is missing or not an array");
const cycleRows = Array.isArray(examCycles) ? examCycles : [];
const cycleAuthorityRows = Array.isArray(examCycleAuthority) ? examCycleAuthority : [];
const cycleIds = uniqueIndex(cycleRows, "cycle_id", "exam_cycles");
const cycleById = new Map(cycleRows.map((cycle) => [cycle.cycle_id, cycle]));
endpoint(cycleRows, "exam_slug", examIds, "exam_cycles");
for (const [i, cycle] of cycleRows.entries()) {
  if (typeof cycle.cycle_label !== "string" || !cycle.cycle_label.trim()) fail(`exam_cycles: missing cycle_label at row ${i + 1}`);
  if (typeof cycle.cycle_type !== "string" || !cycle.cycle_type.trim()) fail(`exam_cycles: missing cycle_type at row ${i + 1}`);
  if (typeof cycle.scope_note !== "string" || !cycle.scope_note.trim()) fail(`exam_cycles: missing scope_note at row ${i + 1}`);
  if (!Object.hasOwn(cycle, "source_url")) fail(`exam_cycles: source_url must be explicit (HTTPS or null) at row ${i + 1}`);
  if (!EXAM_EVIDENCE_GRADES.includes(cycle.evidence_grade)) fail(`exam_cycles: invalid evidence_grade at row ${i + 1}`);
  if (!EXAM_VERIFICATION_STATUSES.includes(cycle.verification_status)) fail(`exam_cycles: invalid verification_status at row ${i + 1}`);
  if (cycle.source_url !== null && cycle.source_url !== undefined && !isHttpsSource(cycle.source_url)) fail(`exam_cycles: source_url must be HTTPS or null at row ${i + 1}`);
  if (cycle.notice_key && !noticeIds.has(cycle.notice_key)) fail(`exam_cycles: unresolved notice_key ${cycle.notice_key} at row ${i + 1}`);
  if (cycle.verification_status === "verified" && !isVerifiedExamCycle(cycle)) fail(`exam_cycles: verified cycle lacks exact primary source/scope at row ${i + 1}`);
  for (const field of ["published_on", "valid_from", "valid_to"]) if (!validDate(cycle[field])) fail(`exam_cycles: invalid ${field} at row ${i + 1}`);
}
edgeUniqueness(cycleAuthorityRows, ["cycle_id", "authority_slug", "role"], "exam_cycle_authority");
endpoint(cycleAuthorityRows, "cycle_id", cycleIds, "exam_cycle_authority");
endpoint(cycleAuthorityRows, "authority_slug", authorityIds, "exam_cycle_authority");
for (const [i, edge] of cycleAuthorityRows.entries()) {
  const cycle = cycleById.get(edge.cycle_id);
  if (!EXAM_AUTHORITY_ROLES.includes(edge.role)) fail(`exam_cycle_authority: unsupported role "${edge.role}" at row ${i + 1}`);
  if (!EXAM_EVIDENCE_GRADES.includes(edge.evidence_grade)) fail(`exam_cycle_authority: invalid evidence_grade at row ${i + 1}`);
  if (!EXAM_VERIFICATION_STATUSES.includes(edge.verification_status)) fail(`exam_cycle_authority: invalid verification_status at row ${i + 1}`);
  if (typeof edge.scope_note !== "string" || !edge.scope_note.trim()) fail(`exam_cycle_authority: missing scope_note at row ${i + 1}`);
  if (!Object.hasOwn(edge, "source_url")) fail(`exam_cycle_authority: source_url must be explicit (HTTPS or null) at row ${i + 1}`);
  if (edge.source_url !== null && edge.source_url !== undefined && !isHttpsSource(edge.source_url)) fail(`exam_cycle_authority: source_url must be HTTPS or null at row ${i + 1}`);
  if (edge.verification_status === "verified" && !isVerifiedCycleAuthority(edge, cycle)) fail(`exam_cycle_authority: verified edge lacks exact primary cycle/role evidence at row ${i + 1}`);
  for (const field of ["valid_from", "valid_to"]) if (!validDate(edge[field])) fail(`exam_cycle_authority: invalid ${field} at row ${i + 1}`);
}
ok(`exam_cycles: ${cycleRows.length} cycle(s) schema-checked`);
ok(`exam_cycle_authority: ${cycleAuthorityRows.length} cycle-scoped role edge(s) schema-checked`);

const authorityAliases = relations.authority_aliases;
if (!Array.isArray(authorityAliases)) fail("authority_aliases: collection is missing or not an array");
const aliasRows = Array.isArray(authorityAliases) ? authorityAliases : [];
const aliasIds = uniqueIndex(aliasRows, "alias_slug", "authority_aliases");
endpoint(aliasRows, "alias_slug", authorityIds, "authority_aliases");
endpoint(aliasRows, "canonical_authority_slug", authorityIds, "authority_aliases");
for (const [i, alias] of aliasRows.entries()) {
  if (alias.alias_slug === alias.canonical_authority_slug) fail(`authority_aliases: alias and canonical authority are identical at row ${i + 1}`);
  if (typeof alias.alias_host !== "string" || !alias.alias_host.trim()) fail(`authority_aliases: missing alias_host at row ${i + 1}`);
  if (!Object.hasOwn(alias, "source_url")) fail(`authority_aliases: source_url must be explicit (HTTPS or null) at row ${i + 1}`);
  if (alias.source_url !== null && alias.source_url !== undefined && !isHttpsSource(alias.source_url)) fail(`authority_aliases: source_url must be HTTPS or null at row ${i + 1}`);
  if (!EXAM_EVIDENCE_GRADES.includes(alias.evidence_grade)) fail(`authority_aliases: invalid evidence_grade at row ${i + 1}`);
  if (!EXAM_VERIFICATION_STATUSES.includes(alias.verification_status)) fail(`authority_aliases: invalid verification_status at row ${i + 1}`);
  if (typeof alias.scope_note !== "string" || !alias.scope_note.trim()) fail(`authority_aliases: missing scope_note at row ${i + 1}`);
  if (alias.verification_status === "verified" && (alias.evidence_grade !== "primary_exact" || !isHttpsSource(alias.source_url))) fail(`authority_aliases: verified alias lacks exact primary HTTPS evidence at row ${i + 1}`);
  if (cycleAuthorityRows.some((edge) => edge.authority_slug === alias.alias_slug)) fail(`authority_aliases: alias ${alias.alias_slug} must not be used as an active cycle-role endpoint`);
}
ok(`authority_aliases: ${aliasRows.length} alias crosswalk row(s) schema-checked`);
for (const [name, count] of [["exam_cycles", cycleRows.length], ["exam_cycle_authority", cycleAuthorityRows.length], ["authority_aliases", aliasRows.length]]) {
  if (relations.meta?.public_counts?.[name] !== count) fail(`relations.meta.public_counts.${name} must equal ${count}`);
}
ok("additive cycle/alias public count metadata matches canonical arrays");

for (const [i, exam] of exams.entries()) {
  if (!Object.hasOwn(exam, "source_url")) fail(`exams: source_url field is missing on ${exam.slug}`);
  if (exam.source_url !== null && exam.source_url !== undefined && !isHttpsSource(exam.source_url)) fail(`exams: source_url must be HTTPS or null on ${exam.slug}`);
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

// Historical corpus lineage is checked separately from first-party source verification.
const normalizeName = (value) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const historicalExams = historicalExamSource.exams ?? [];
const historicalExamByName = new Map(historicalExams.map((row) => [normalizeName(row.name), row]));
const examLineageRows = exams.map((row) => historicalExamByName.get(normalizeName(row.name)));
const examSourceRefs = examLineageRows.reduce((n, row) => n + (row?.sourceRows?.length ?? 0), 0);
const examLineageComplete = exams.length === historicalExams.length &&
  examLineageRows.every((row) => row && Array.isArray(row.sourceRows) && row.sourceRows.length > 0) &&
  (historicalExamSource.unmappedRows ?? []).length === 0;
if (examLineageComplete) {
  ok(`exam corpus lineage: ${exams.length}/${exams.length} names map to ${examSourceRefs} historical source-row references; internal discovery evidence only`);
} else {
  fail(`exam corpus lineage: incomplete historical source-row mapping (${examLineageRows.filter(Boolean).length}/${exams.length} names matched)`);
}

const provenanceHeader = postProvenanceCsv[0] ?? [];
const provenanceRows = postProvenanceCsv.slice(1).filter((row) => row.length && row.some((value) => value !== ""));
const untracedHeader = untracedPostsCsv[0] ?? [];
const untracedRows = untracedPostsCsv.slice(1).filter((row) => row.length && row.some((value) => value !== ""));
const provenanceIndex = Object.fromEntries(provenanceHeader.map((field, i) => [field, i]));
const untracedIndex = Object.fromEntries(untracedHeader.map((field, i) => [field, i]));
const provenanceBySlug = new Map(provenanceRows.map((row) => [row[provenanceIndex.post_slug], row]));
const provenanceStates = provenanceRows.reduce((counts, row) => {
  const state = row[provenanceIndex.provenance_state] || "UNTRACED";
  counts[state] = (counts[state] ?? 0) + 1;
  return counts;
}, {});
const ledgerUntraced = new Set(untracedRows.map((row) => row[untracedIndex.post_slug]));
const externalPostSourceHeader = externalPostSourceCsv[0] ?? [];
const externalPostSourceIndex = Object.fromEntries(externalPostSourceHeader.map((field, i) => [field, i]));
const externalPostSourceRows = externalPostSourceCsv.slice(1).filter((row) => row.length && row.some((value) => value !== ""));
const externalPostSourceSlugs = externalPostSourceRows.map((row) => row[externalPostSourceIndex.post_slug]);
const externalPostSourceVerifiedCount = externalPostSourceRows.filter((row) => row[externalPostSourceIndex.verification_status] === "VERIFIED").length;
const externalPostSourceReviewCount = externalPostSourceRows.filter((row) => row[externalPostSourceIndex.verification_status] === "REVIEW_REQUIRED").length;
const externalPostSourceCandidateCount = externalPostSourceRows.filter((row) => row[externalPostSourceIndex.verification_status] === "CANDIDATE_ONLY").length;
const externalPostSourceValid =
  ["post_slug", "source_url", "verification_status", "source_type"].every((field) => externalPostSourceIndex[field] !== undefined) &&
  externalPostSourceRows.length > 0 &&
  new Set(externalPostSourceSlugs).size === externalPostSourceSlugs.length &&
  externalPostSourceRows.every((row) =>
    ledgerUntraced.has(row[externalPostSourceIndex.post_slug]) &&
    String(row[externalPostSourceIndex.source_url] ?? "").startsWith("https://") &&
    ["VERIFIED", "REVIEW_REQUIRED", "CANDIDATE_ONLY"].includes(row[externalPostSourceIndex.verification_status]) &&
    ["official-government-pdf", "official-government-webpage"].includes(row[externalPostSourceIndex.source_type])
  );
if (externalPostSourceValid) {
  ok(`post external-source ledger: ${externalPostSourceVerifiedCount} exact verified, ${externalPostSourceReviewCount} identity/scope review, ${externalPostSourceCandidateCount} candidate-only, ${ledgerUntraced.size - externalPostSourceRows.length}/${ledgerUntraced.size} internal-untraced posts have no external source record`);
} else {
  fail("post external-source ledger: malformed rows, duplicate post slugs, non-HTTPS URLs or entries not present in the untraced set");
}
const provenanceSetMatches = provenanceRows.length === posts.length &&
  provenanceBySlug.size === posts.length &&
  posts.every((row) => provenanceBySlug.has(row.slug)) &&
  provenanceRows.every((row) => postIds.has(row[provenanceIndex.post_slug])) &&
  provenanceStates.TRACED === 321 && provenanceStates.UNTRACED === 27 &&
  ledgerUntraced.size === 27 &&
  [...ledgerUntraced].every((slug) => provenanceBySlug.get(slug)?.[provenanceIndex.provenance_state] === "UNTRACED");
if (provenanceSetMatches) {
  ok(`post corpus lineage: ${provenanceStates.TRACED}/${posts.length} internally traced; ${provenanceStates.UNTRACED} remain explicitly untraced`);
} else {
  fail(`post corpus lineage: provenance ledger does not reconcile to the ${posts.length}-row public post population`);
}

// WB-DA's "named" is the original eight-name source subset, not the full member count.
// The current 21-member list contains 13 research-added identities; missing pointers and source-scope qualifications remain distinct warnings.
const wbda = registers.find((row) => row.key === "WB-DA");
const originalWbdaNames = historicalRegisterSource.registers?.["WB-DA"]?.members ?? [];
const authorityBySlug = new Map(authorities.map((row) => [row.slug, row]));
const currentWbdaNames = (wbda?.members ?? []).map((slug) => authorityBySlug.get(slug)?.name).filter(Boolean);
const originalWbdaNamesMatch = originalWbdaNames.length === (wbda?.named ?? -1) &&
  originalWbdaNames.every((name) => currentWbdaNames.includes(name));
const wbdaAdded = (relations.research_added_evidence ?? []).filter((row) => (wbda?.members ?? []).includes(row.slug));
const wbdaAddedMissingEvidence = wbdaAdded.filter((row) => !row.evidence_url).length;
const officialWbdaNames = (wbdaOfficialSource.entries ?? []).map((row) => row.source_name);
const officialWbdaNamesMatch = officialWbdaNames.length === 21 &&
  currentWbdaNames.length === officialWbdaNames.length &&
  currentWbdaNames.every((name) => officialWbdaNames.some((sourceName) => normalizeName(sourceName) === normalizeName(name)));
const wbdaSemanticsReconciled = Boolean(wbda) && wbda.total === 21 && wbda.named === 8 &&
  (wbda.members ?? []).length === 21 && originalWbdaNamesMatch && wbdaAdded.length === 13 && officialWbdaNamesMatch;
if (wbdaSemanticsReconciled) {
  ok("WB-DA register: 21/21 member names match the official UDMA enumerated list; named=8 matches the original source subset");
  const wbdaEvidenceWarnings = [];
  if (wbdaAddedMissingEvidence) {
    wbdaEvidenceWarnings.push(`${wbdaAddedMissingEvidence}/${wbdaAdded.length} research-added rows still have null canonical evidence_url`);
  }
  if (wbdaOfficialSource.qualification) {
    wbdaEvidenceWarnings.push("UDMA source qualification limits statewide denominator and currentness claims; enumerated-name matches support identity/listing only");
  }
  if (wbdaEvidenceWarnings.length) warn(`register evidence: ${wbdaEvidenceWarnings.join("; ")}`);
} else {
  warn(`register denominator: WB-DA total=${wbda?.total}, named=${wbda?.named}, members=${(wbda?.members ?? []).length}; source/list reconciliation incomplete`);
}

// Known PSC exam rows with cycle/content scope findings remain explicit warnings.
const examContentReviewSlugs = ["sae-psc", "mvi", "icds-supervisor", "kps", "misc-services", "forest-service"];
const examContentReviewPresent = examContentReviewSlugs.filter((slug) => exams.some((row) => row.slug === slug));
if (examContentReviewPresent.length) {
  warn(`exam content semantics: ${examContentReviewPresent.length} PSC-linked records require cycle/title/stage/subject/post review (${examContentReviewPresent.join(", ")}); see B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`);
}

// Stored notice state must not already be stale at the dataset's own export date.
const noticeSnapshotDate = relations.meta?.exported_on;
const staleAtSnapshot = noticeSnapshotDate
  ? notices.filter((row) => row.end_date && row.end_date < noticeSnapshotDate &&
      !["closed", "cancelled", "panel"].includes(String(row.public_state ?? "").toLowerCase()))
  : [];
if (staleAtSnapshot.length) {
  warn(`notice public_state: ${staleAtSnapshot.map((row) => `${row.key ?? row.slug ?? row.title} end=${row.end_date} state=${row.public_state}`).join("; ")} was already past end_date at export date ${noticeSnapshotDate}`);
}

// All-conducting role assignment is a semantic warning, not a structural pass.
const examAuthorityEdges = relations.exam_authority ?? [];
const conductingOnly = examAuthorityEdges.length > 0 && examAuthorityEdges.every((edge) => edge.role === "conducting");
const verifiedCycleAuthorityCount = cycleAuthorityRows.filter((edge) =>
  isVerifiedCycleAuthority(edge, cycleById.get(edge.cycle_id))
).length;
if (conductingOnly || verifiedCycleAuthorityCount === 0) {
  warn(`authority semantics: ${examAuthorityEdges.length} legacy exam_authority edge(s) remain compatibility-only; ${verifiedCycleAuthorityCount} exact verified cycle-scoped role edge(s) are available for public role claims`);
}

// Missing primary-source URLs remain explicit warnings even where historical internal corpus traces exist.
const missingExamSources = exams.filter((r) => !r.source_url).length;
const missingPostSources = posts.filter((r) => !r.source_url).length;
if (missingExamSources) warn(`provenance: ${missingExamSources}/${exams.length} exams have no first-party source_url; historical corpus mapping is not official verification`);
if (missingPostSources) warn(`provenance: ${missingPostSources}/${posts.length} posts have no public first-party source_url; 321 have internal corpus traces, ${externalPostSourceVerifiedCount} external sources are exact-verified, ${externalPostSourceReviewCount} require identity/scope review, ${externalPostSourceCandidateCount} are candidate-only, and ${ledgerUntraced.size - externalPostSourceRows.length}/${ledgerUntraced.size} internal-untraced have no external source record`);
for (const r of registers) if (r.key !== "WB-DA" && typeof r.total === "number" && typeof r.named === "number" && r.total !== r.named) {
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
