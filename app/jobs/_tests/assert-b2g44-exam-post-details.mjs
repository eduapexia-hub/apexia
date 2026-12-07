// B2G-4.4 — exam-family / cycle and post-detail contract assertions.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname ?? new URL(".", import.meta.url).pathname, "../../..");
const read = (path) => readFileSync(resolve(root, path), "utf8");
const exams = JSON.parse(read("public/data/jobs/exams.json"));
const posts = JSON.parse(read("public/data/jobs/posts.json"));
const relations = JSON.parse(read("public/data/jobs/relations.json"));
const coverageDoc = JSON.parse(read("docs/m3/rules/coverage.json"));
const rulesDoc = JSON.parse(read("docs/m3/rules/rules.json"));
const windowsDoc = JSON.parse(read("docs/m3/rules/windows.json"));
const syllabusCsv = read("docs/f1/syllabus_completeness.csv");
const build = read("app/jobs/_gen/build.mjs");
// coverage.rule_ids is only a subset of coverage states; empty IDs do not erase directory/source coverage.
const coverage = coverageDoc.exams;
const rules = rulesDoc.rules;
const windows = windowsDoc.windows;
let checks = 0;
const ok = (condition, message) => { assert.ok(condition, message); checks += 1; };
const has = (value, pattern, message) => { assert.match(value, pattern, message); checks += 1; };
const lacks = (value, pattern, message) => { assert.doesNotMatch(value, pattern, message); checks += 1; };
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);

ok(exams.length === 35, "35 canonical exam families remain");
ok(posts.length === 348, "348 canonical posts remain");
ok(coverage.length === 35, "Life Engine coverage exists for all 35 exams");
ok(rules.length === 30, "30 separate Life Engine rules remain");
ok(windows.length === 8, "eight separate Life Engine windows remain");
const syllabusRows = syllabusCsv.trim().split("\n").slice(1).map((line) => line.split(","));
ok(syllabusRows.length === 35, "syllabus completeness register covers all 35 exams");
ok(syllabusRows.every((row) => row[6] === "0" && row[7] === "MISSING"), "no topic-level syllabus topics are currently mapped");
ok(relations.exam_post.length === 145, "145 explicit exam-post relations remain");
ok(relations.authority_post.length === 380, "380 explicit authority-post relations remain");
ok(relations.exam_authority.length === 59, "59 legacy exam-authority associations remain");
ok(relations.exam_cycles.length === 0 && relations.exam_cycle_authority.length === 0, "no Jobs cycle or cycle-authority relations are fabricated");
ok(relations.vacancy_post.length === 0, "no vacancy-post relation exists");
ok(relations.post_department.length === 0 && relations.meta.db_counts.post_department === 238, "department/post relation remains withheld for reconciliation");
ok(relations.meta.withheld_from_public.includes("departments") && relations.meta.withheld_from_public.includes("post_department"), "department data remains explicitly withheld");
ok(posts.filter((post) => post.group_code === "D").length === 1, "one Group D post exists in the source data");
ok(posts.filter((post) => post.source_url).length === 12, "12 post source references exist");
ok(posts.filter((post) => !post.source_url).length === 336, "336 posts have no source URL");
ok(exams.every((exam) => !exam.source_url), "no exam-family source URL is invented");
ok(relations.vacancy.every((vacancy) => Array.isArray(vacancy.posts) && vacancy.posts.length === 0), "vacancy records have no linked post list");
ok(coverage.filter((row) => row.rule_ids.length === 0).length === 27, "27 coverage records have no linked rule IDs");
ok(rules.filter((rule) => rule.scope === "examination").length === 25, "only 25 rule records have examination scope");
ok(rules.filter((rule) => rule.scope === "post").length === 4 && rules.filter((rule) => rule.scope === "recruitment").length === 1, "post/recruitment rules remain distinct from exam rules");
ok(rules.filter((rule) => rule.verification === "VERIFIED").length === 3, "three rules remain fully verified; no wider claim is inferred");
has(build, /DEPTS_PUBLISHED = false/, "department publication gate remains closed");
has(build, /GROUP_LABEL = \{ A: "Group A", B: "Group B", C: "Group C", D: "Group D" \}/, "Group D is explicitly mapped");
has(build, /View recorded cycle-specific coverage and source status/, "Life Engine links are descriptive, not eligibility promises");
lacks(build, /Check your eligibility for/, "blanket eligibility promise is removed");

const examPages = new Map();
for (const exam of exams) {
  const path = `public/jobs/exam/${exam.slug}/index.html`;
  ok(existsSync(resolve(root, path)), `exam route exists: ${exam.slug}`);
  const html = read(path);
  examPages.set(exam.slug, html);
  has(html, /Exam-family information/, `family-level disclosure exists: ${exam.slug}`);
  has(html, /not the dates, eligibility, scheme, result, vacancies or conducting authority for a particular recruitment cycle/, `family/cycle distinction is explicit: ${exam.slug}`);
  has(html, /Stages, subjects and posts \(exam-family record\)/, `family facts are labelled: ${exam.slug}`);
  has(html, /No family-level official examination source is recorded/, `missing family source is explicit: ${exam.slug}`);
  has(html, /Topic-level syllabus mapping/, `syllabus mapping state exists: ${exam.slug}`);
  has(html, /Not published in this Jobs exam-family record/, `missing topic syllabus is not fabricated: ${exam.slug}`);
  has(html, /View recorded cycle-specific coverage and source status/, `Life Engine link describes its scope: ${exam.slug}`);
  has(html, new RegExp(`href="/jobs/life/exam/${exam.slug}/"`), `Life Engine route is linked: ${exam.slug}`);
  has(html, /No recruitment notice is linked to this examination in the database/, `no unsupported notice is attached: ${exam.slug}`);
  lacks(html, /Check your eligibility for/, `no blanket eligibility promise: ${exam.slug}`);
  lacks(html, /works out eligibility from the official rules recorded for the current recruitment cycle/, `no unsupported blanket current-cycle eligibility claim: ${exam.slug}`);
  has(html, /Posts linked in the database/, `family post associations are labelled: ${exam.slug}`);
  lacks(html, /<dt>Conducts exams<\/dt>/, `no unverified conductor claim: ${exam.slug}`);
  const lifePath = `public/jobs/life/exam/${exam.slug}/index.html`;
  ok(existsSync(resolve(root, lifePath)), `Life Engine detail route exists: ${exam.slug}`);
}
ok(examPages.size === 35, "all 35 exam detail routes are checked");

const lifeWithoutRules = coverage.filter((row) => row.rule_ids.length === 0);
for (const row of lifeWithoutRules) {
  const html = read(`public/jobs/life/exam/${row.exam_slug}/index.html`);
  has(html, /No official eligibility rule is recorded for this examination/, `Life Engine states no rule for ${row.exam_slug}`);
}
const lifeWithRules = coverage.filter((row) => row.rule_ids.length > 0);
for (const row of lifeWithRules) {
  const html = read(`public/jobs/life/exam/${row.exam_slug}/index.html`);
  has(html, /<table class="life-table">/, `Life Engine exposes recorded rule/source detail for ${row.exam_slug}`);
}

const wbcs = examPages.get("wbcs");
has(wbcs, /different row counts in the corpus, so they are shown exactly as stated/, "WBCS mismatched source rows use the safe raw-data fallback");
lacks(wbcs, /Source row 1 of 2/, "WBCS mismatched rows are not zipped into false pairs");

const postPages = new Map();
for (const post of posts) {
  const path = `public/jobs/post/${post.slug}/index.html`;
  ok(existsSync(resolve(root, path)), `post route exists: ${post.slug}`);
  const html = read(path);
  postPages.set(post.slug, html);
  has(html, /Listing, not a vacancy/, `post identity is not represented as a vacancy: ${post.slug}`);
  has(html, /No recruitment window is linked to this post in the database/, `no unsupported recruitment window: ${post.slug}`);
  has(html, /Department mapping/, `department publication state is explicit: ${post.slug}`);
  has(html, /Not published — department\/post relationships remain withheld pending reconciliation/, `withheld department relation is not inferred: ${post.slug}`);
  has(html, /Source reference/, `source state is explicit: ${post.slug}`);
  has(html, /Authorities linked in the database/, `authority relation is qualified: ${post.slug}`);
  has(html, /do not establish current recruiting or appointing responsibility/, `authority link does not claim an employer role: ${post.slug}`);
  has(html, /Examinations linked in the database/, `exam relation is qualified: ${post.slug}`);
  has(html, /exam-family associations/, `post-exam association is not treated as a cycle: ${post.slug}`);
  lacks(html, /href="\/jobs\/department\//, `withheld department route is not linked: ${post.slug}`);
  if (post.group_code === "D") {
    has(html, /Group D \(as stated in the corpus\)/, `Group D detail is correct: ${post.slug}`);
    lacks(html, /Group not stated in the corpus/, `Group D is not misclassified as missing: ${post.slug}`);
  } else if (!post.group_code) {
    has(html, /Not stated in the corpus/, `missing group remains explicitly missing: ${post.slug}`);
  } else {
    has(html, new RegExp(`Group ${post.group_code} \\(as stated in the corpus\\)`), `stated group is retained: ${post.slug}`);
  }
  if (post.source_url) {
    ok(post.source_url.startsWith("https://"), `post source is HTTPS: ${post.slug}`);
    has(html, /Recorded source reference/, `recorded post source link is neutral: ${post.slug}`);
    ok(html.includes(escapeHtml(post.source_url)), `recorded source URL is present: ${post.slug}`);
  } else {
    has(html, /No source URL recorded in this data snapshot/, `missing post source is explicit: ${post.slug}`);
  }
  lacks(html, /Check your eligibility for/, `post detail does not promise eligibility: ${post.slug}`);
}
ok(postPages.size === 348, "all 348 post detail routes are checked");

const postsIndex = read("public/jobs/posts/index.html");
has(postsIndex, /Group D \(1\)/, "post index includes the Group D shelf");
has(postsIndex, /Matrons \(Group D\) in State-aided schools/, "the sole Group D post appears in its correct shelf");
lacks(postsIndex, /grouped by group and department/, "post index no longer claims department grouping");

for (const edge of relations.exam_post) {
  has(examPages.get(edge.exam_slug), new RegExp(`href="/jobs/post/${edge.post_slug}/"`), `exam-post relation appears on exam page: ${edge.exam_slug} -> ${edge.post_slug}`);
  has(postPages.get(edge.post_slug), new RegExp(`href="/jobs/exam/${edge.exam_slug}/"`), `exam-post relation appears on post page: ${edge.post_slug} -> ${edge.exam_slug}`);
}
for (const edge of relations.authority_post) {
  has(postPages.get(edge.post_slug), new RegExp(`href="/jobs/authority/${edge.authority_slug}/"`), `authority-post relation appears on post page: ${edge.authority_slug} -> ${edge.post_slug}`);
}
const legacyExamSlugs = new Set(relations.exam_authority.map((edge) => edge.exam_slug));
for (const slug of legacyExamSlugs) {
  has(examPages.get(slug), /Legacy authority associations — role not verified/, `legacy authority relation stays qualified: ${slug}`);
}
for (const exam of exams) {
  if (!legacyExamSlugs.has(exam.slug)) lacks(examPages.get(exam.slug), /Legacy authority associations — role not verified/, `no fabricated legacy authority association: ${exam.slug}`);
}
for (const post of posts) {
  const hasAuthorityEdge = relations.authority_post.some((edge) => edge.post_slug === post.slug);
  if (!hasAuthorityEdge) has(postPages.get(post.slug), /No authority is linked to this post in the database/, `empty authority relation is explicit: ${post.slug}`);
  const hasExamEdge = relations.exam_post.some((edge) => edge.post_slug === post.slug);
  if (!hasExamEdge) has(postPages.get(post.slug), /No examination is linked to this post in the database/, `empty exam relation is explicit: ${post.slug}`);
}

console.log(`B2G-4.4 exam/post details: ${checks} assertions PASS across ${exams.length} exams and ${posts.length} posts.`);
