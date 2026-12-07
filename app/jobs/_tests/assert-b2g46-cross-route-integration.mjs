// B2G-4.6 — cross-route integration and exact generated-navigation contract.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = process.env.APEXIA_BUILD_ROOT ? resolve(process.env.APEXIA_BUILD_ROOT) : process.cwd();
const read = (path) => readFileSync(join(ROOT, path), "utf8");
const readJson = (path) => JSON.parse(read(path));
let checks = 0;
function ok(value, label) { assert.ok(value, label); checks++; }
function equal(actual, expected, label) { assert.equal(actual, expected, label); checks++; }
function unique(values, label) {
  equal(new Set(values).size, values.length, label + " are unique");
  return new Set(values);
}
function routeFile(href) {
  const path = href.split("#")[0].split("?")[0];
  if (!path.startsWith("/jobs/")) return null;
  return "public" + path + (path.endsWith("/") ? "index.html" : "/index.html");
}
function hasHref(html, href) { return html.includes('href="' + href + '"'); }
function checkDetail({ type, row, shelf, shelfFile, returnPath, sitemapPaths }) {
  const href = "/jobs/" + type + "/" + row.slug + "/";
  const file = "public/jobs/" + type + "/" + row.slug + "/index.html";
  ok(existsSync(join(ROOT, file)), type + " detail route exists: " + row.slug);
  const html = read(file);
  ok(html.includes('<link rel="canonical" href="' + href + '">'), type + " canonical href matches route: " + row.slug);
  ok(html.includes('<main id="main"'), type + " has a main landmark: " + row.slug);
  ok(html.includes('aria-label="Breadcrumb"'), type + " has labelled breadcrumbs: " + row.slug);
  ok(hasHref(html, returnPath), type + " detail returns to " + shelf + ": " + row.slug);
  ok(hasHref(read(shelfFile), href), type + " shelf links to detail: " + row.slug);
  ok(sitemapPaths.has(href), type + " detail is included in sitemap: " + row.slug);
  return href;
}

const authorities = readJson("public/data/jobs/authorities.json");
const exams = readJson("public/data/jobs/exams.json");
const posts = readJson("public/data/jobs/posts.json");
const registers = readJson("public/data/jobs/registers.json");
const relations = readJson("public/data/jobs/relations.json");
const search = readJson("public/jobs/search.json");
const sitemap = read("public/sitemap.xml");
const home = read("public/jobs/index.html");
const sites = read("public/jobs/sites/index.html");
const examShelf = read("public/jobs/exams/index.html");
const postShelf = read("public/jobs/posts/index.html");
const notices = read("public/jobs/notices/index.html");
const registersShelf = read("public/jobs/registers/index.html");
const searchPage = read("public/jobs/search/index.html");
const searchJs = read("public/jobs/assets/search.js");
const css = read("app/jobs/pages/jobs.css");

const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1], "https://apexiawb.pages.dev").pathname);
const sitemapSet = unique(sitemapPaths, "sitemap paths");

const expected = [
  { type: "authority", rows: authorities, shelf: "Job websites", shelfFile: "public/jobs/sites/index.html", returnPath: "/jobs/sites/" },
  { type: "exam", rows: exams, shelf: "Examinations", shelfFile: "public/jobs/exams/index.html", returnPath: "/jobs/exams/" },
  { type: "post", rows: posts, shelf: "Posts", shelfFile: "public/jobs/posts/index.html", returnPath: "/jobs/posts/" },
  { type: "vacancy", rows: relations.vacancy, shelf: "Notices", shelfFile: "public/jobs/notices/index.html", returnPath: "/jobs/notices/" },
];

const expectedSearch = { authority: authorities.length, exam: exams.length, post: posts.length, register: registers.length, notice: relations.vacancy.length };
const searchCounts = Object.fromEntries(Object.keys(expectedSearch).map((kind) => [kind, search.filter((item) => item.k === kind).length]));
for (const [kind, count] of Object.entries(expectedSearch)) equal(searchCounts[kind], count, "search " + kind + " population matches canonical source");
equal(search.length, Object.values(expectedSearch).reduce((sum, count) => sum + count, 0), "search result population has no unclassified extras");
ok(searchPage.includes("/jobs/assets/search.js"), "search page loads its progressive-enhancement script");
ok(searchJs.includes('fetch("/jobs/search.json"'), "search script loads the committed search result feed");

const detailHrefs = [];
for (const group of expected) {
  unique(group.rows.map((row) => row.slug), group.type + " source slugs");
  for (const row of group.rows) {
    detailHrefs.push(checkDetail({ ...group, row, sitemapPaths: sitemapSet }));
  }
}
equal(detailHrefs.length, authorities.length + exams.length + posts.length + relations.vacancy.length, "all canonical detail routes are traversed");

const homeShelfTargets = ["/jobs/sites/", "/jobs/exams/", "/jobs/posts/", "/jobs/notices/", "/jobs/registers/", "/jobs/search/"];
for (const href of homeShelfTargets) {
  ok(hasHref(home, href), "Jobs home exposes shelf/navigation target " + href);
  ok(existsSync(join(ROOT, routeFile(href))), "Jobs home target exists " + href);
}
ok(hasHref(home, "/jobs/sites/#conducts"), "Jobs home retains the verified-conducting-body shelf anchor");
ok(hasHref(sites, "/jobs/"), "authority shelf returns to Jobs home");
ok(hasHref(examShelf, "/jobs/"), "exam shelf returns to Jobs home");
ok(hasHref(postShelf, "/jobs/"), "post shelf returns to Jobs home");
ok(hasHref(notices, "/jobs/"), "notices shelf returns to Jobs home");
ok(hasHref(registersShelf, "/jobs/"), "register shelf returns to Jobs home");
ok(hasHref(searchPage, "/jobs/"), "search page returns to Jobs home");

// The search feed is the common discovery surface. Every result must resolve to
// its canonical detail route, register shelf, or a real notice fragment.
const searchRouteSets = {
  authority: new Set(authorities.map((row) => "/jobs/authority/" + row.slug + "/")),
  exam: new Set(exams.map((row) => "/jobs/exam/" + row.slug + "/")),
  post: new Set(posts.map((row) => "/jobs/post/" + row.slug + "/")),
  register: new Set(["/jobs/registers/"]),
  notice: new Set(relations.vacancy.map((row) => "/jobs/notices/#" + row.slug)),
};
for (const item of search) {
  const targets = searchRouteSets[item.k];
  ok(targets?.has(item.u), "search result has a supported canonical target: " + item.k + " / " + item.t);
  if (item.k === "notice") {
    const fragment = item.u.split("#")[1];
    ok(Boolean(fragment) && notices.includes('id="' + fragment + '"'), "notice search fragment exists: " + fragment);
    ok(hasHref(notices, "/jobs/vacancy/" + fragment + "/"), "notice fragment links to its detail record: " + fragment);
  } else {
    const targetFile = routeFile(item.u);
    ok(Boolean(targetFile) && existsSync(join(ROOT, targetFile)), "search target page exists: " + item.u);
  }
}
for (const [kind, rows, prefix] of [
  ["authority", authorities, "/jobs/authority/"],
  ["exam", exams, "/jobs/exam/"],
  ["post", posts, "/jobs/post/"],
]) {
  const found = search.filter((item) => item.k === kind).map((item) => item.u);
  const expectedSet = new Set(rows.map((row) => prefix + row.slug + "/"));
  equal(new Set(found).size, rows.length, "search " + kind + " results are unique");
  for (const href of expectedSet) ok(found.includes(href), "search includes canonical " + kind + " route " + href);
}
const noticeSearchSlugs = search.filter((item) => item.k === "notice").map((item) => item.u.split("#")[1]);
equal(new Set(noticeSearchSlugs).size, relations.vacancy.length, "notice search fragments are unique");
for (const row of relations.vacancy) ok(noticeSearchSlugs.includes(row.slug), "notice search includes vacancy identity " + row.slug);
for (const row of registers) {
  ok(search.some((item) => item.k === "register" && item.t), "register search result is present: " + row.key);
}

// Validate every explicit relation endpoint without upgrading its meaning.
const authoritySlugs = new Set(authorities.map((row) => row.slug));
const examSlugs = new Set(exams.map((row) => row.slug));
const postSlugs = new Set(posts.map((row) => row.slug));
const vacancySlugs = new Set(relations.vacancy.map((row) => row.slug));
const noticeKeys = new Set(relations.notices.map((row) => row.notice_key));
for (const edge of relations.authority_post) {
  ok(authoritySlugs.has(edge.authority_slug), "authority_post authority endpoint exists");
  ok(postSlugs.has(edge.post_slug), "authority_post post endpoint exists");
}
for (const edge of relations.exam_post) {
  ok(examSlugs.has(edge.exam_slug), "exam_post exam endpoint exists");
  ok(postSlugs.has(edge.post_slug), "exam_post post endpoint exists");
}
for (const edge of relations.notice_vacancy) {
  ok(noticeKeys.has(edge.notice_key), "notice_vacancy notice_key endpoint exists");
  ok(vacancySlugs.has(edge.vacancy_slug), "notice_vacancy vacancy endpoint exists");
}
for (const vacancy of relations.vacancy) {
  if (vacancy.authority_slug) ok(authoritySlugs.has(vacancy.authority_slug), "vacancy authority endpoint exists: " + vacancy.slug);
  for (const slug of vacancy.posts ?? []) ok(postSlugs.has(slug), "vacancy post endpoint exists: " + vacancy.slug + " -> " + slug);
}
// Family-level authority_slugs is a legacy corpus string, not a verified cycle edge.
equal(relations.exam_cycles.length, 0, "no recruitment-cycle records are inferred from family-level authority strings");
equal(relations.exam_cycle_authority.length, 0, "no cycle-scoped authority edges are inferred");
equal(relations.exam_authority.length, 59, "legacy exam-authority associations remain compatibility-only");

ok(/:focus-visible/.test(css), "shared route styles retain visible keyboard focus");
ok(/min-height:\s*var\(--tap\)/.test(css), "shared route links retain the design-system tap target");
ok(/@media[^{}]*(?:560|768|48rem|35rem)/.test(css), "shared route styles retain responsive breakpoints");
for (const html of [home, sites, examShelf, postShelf, notices, registersShelf, searchPage]) {
  ok(html.includes("<main id=\"main\""), "shelf is statically navigable without JavaScript");
  ok(html.includes('aria-label="Jobs sections"'), "shelf has a labelled section navigation");
}

console.log("B2G-4.6 cross-route integration: " + checks + " assertions PASS; " + detailHrefs.length + " detail routes; " + search.length + " search results; " + sitemapPaths.length + " sitemap paths.");
