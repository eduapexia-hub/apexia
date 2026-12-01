// B2G-1 — read-only assertion for generated About-page evidence disclosures.
// Run after app/jobs/_gen/build.mjs in an isolated checkout.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  isHttpsSource,
  isVerifiedCycleAuthority,
  renderDataCoverageDisclosure,
} from "../_gen/exam-contract.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const readJson = (path) => JSON.parse(readFileSync(resolve(ROOT, path), "utf8"));
const exams = readJson("public/data/jobs/exams.json");
const posts = readJson("public/data/jobs/posts.json");
const relations = readJson("public/data/jobs/relations.json");
const cycles = new Map((relations.exam_cycles ?? []).map((cycle) => [cycle.cycle_id, cycle]));
const verifiedCycleRoles = (relations.exam_cycle_authority ?? []).filter((edge) =>
  isVerifiedCycleAuthority(edge, cycles.get(edge.cycle_id))
);
const expected = renderDataCoverageDisclosure({
  examCount: exams.length,
  familySourceCount: exams.filter((exam) => isHttpsSource(exam.source_url)).length,
  postCount: posts.length,
  postSourceCount: posts.filter((post) => isHttpsSource(post.source_url)).length,
  legacyAssociationCount: (relations.exam_authority ?? []).length,
  verifiedCycleRoleCount: verifiedCycleRoles.length,
});
const html = readFileSync(resolve(ROOT, "public/jobs/about/index.html"), "utf8");
for (const disclosure of expected.split("\n")) {
  assert.ok(html.includes(disclosure), `About page is missing disclosure: ${disclosure}`);
}
assert.doesNotMatch(html, /No official link for an examination itself\. The body that runs it is linked instead\./);
assert.doesNotMatch(html, /No post has a source link of its own\./);
console.log("B2G-1 About-page evidence disclosure: PASS");
