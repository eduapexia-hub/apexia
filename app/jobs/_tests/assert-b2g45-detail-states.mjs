// B2G-4.5 — shared detail-state and generated-route contract.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { renderDetailState, DETAIL_STATE_NAMES } from "../_gen/detail-state.mjs";

const ROOT = process.env.APEXIA_BUILD_ROOT ? resolve(process.env.APEXIA_BUILD_ROOT) : process.cwd();
const read = (path) => readFileSync(join(ROOT, path), "utf8");
let checks = 0;
function ok(value, label) { assert.ok(value, label); checks++; }

const expected = ["empty", "missing", "unavailable", "retired", "conflict", "stale-source", "not-found"];
assert.deepEqual(DETAIL_STATE_NAMES, expected);
checks++;
for (const state of expected) {
  const html = renderDetailState(state, {
    relationsExportedOn: "2026-12-05",
    numbersGeneratedAt: "2026-12-05T00:00:00Z",
    buildDate: "2026-12-06",
  });
  ok(html.includes('data-detail-state="' + state + '"'), state + " state is explicit");
  ok(html.includes('role="note"'), state + " state has a semantic announcement");
  ok(html.includes("<strong>"), state + " state has a readable title");
}
const escaped = renderDetailState("empty", { detail: '<script>alert("x")</script>' });
ok(!escaped.includes("<script>"), "caller detail is HTML escaped");
ok(escaped.includes("&lt;script&gt;"), "escaped detail remains visible as text");
assert.throws(() => renderDetailState("invented-state"), /unsupported state/);
checks++;
const stale = renderDetailState("stale-source", {
  relationsExportedOn: "2026-12-05",
  numbersGeneratedAt: "2026-12-05T00:00:00Z",
  buildDate: "2026-12-06",
});
ok(stale.includes("does not monitor source sites live"), "freshness disclosure does not claim live monitoring");
ok(stale.includes("relations exported: 2026-12-05"), "snapshot export date is shown separately");
ok(stale.includes("counts generated: 2026-12-05T00:00:00Z"), "count generation date is shown separately");
ok(stale.includes("Static site built: 2026-12-06"), "site build date is shown separately");

const authorities = JSON.parse(read("public/data/jobs/authorities.json"));
const exams = JSON.parse(read("public/data/jobs/exams.json"));
const posts = JSON.parse(read("public/data/jobs/posts.json"));
const relations = JSON.parse(read("public/data/jobs/relations.json"));
const routeGroups = [
  { type: "authority", rows: authorities, returnPath: "/jobs/sites/" },
  { type: "exam", rows: exams, returnPath: "/jobs/exams/" },
  { type: "post", rows: posts, returnPath: "/jobs/posts/" },
  { type: "vacancy", rows: relations.vacancy, returnPath: "/jobs/notices/" },
];
let routes = 0;
for (const group of routeGroups) {
  for (const row of group.rows) {
    const slug = group.type === "vacancy" ? row.slug : row.slug;
    const path = "public/jobs/" + group.type + "/" + slug + "/index.html";
    ok(existsSync(join(ROOT, path)), group.type + " detail route exists: " + slug);
    const html = read(path);
    ok(html.includes('data-detail-state="stale-source"'), group.type + " route has shared freshness state: " + slug);
    ok(html.includes("does not monitor source sites live"), group.type + " route avoids live-monitoring claim: " + slug);
    ok(html.includes('aria-label="Breadcrumb"'), group.type + " route has labelled breadcrumbs: " + slug);
    ok(html.includes('href="' + group.returnPath + '"'), group.type + " route has a return path: " + slug);
    ok(!/data-(save|saved)|\bSave (this|item|for later)\b|saved items/i.test(html), group.type + " route exposes no unsupported saved-item control: " + slug);
    ok(!/available offline|works offline|offline access/i.test(html), group.type + " route makes no offline claim: " + slug);
    routes++;
  }
}
ok(routes === authorities.length + exams.length + posts.length + relations.vacancy.length, "all canonical detail routes are covered");

const css = read("app/jobs/pages/jobs.css");
ok(/\.jb-crumbs a\s*\{[^}]*min-height:\s*var\(--tap\)/s.test(css), "breadcrumb links retain the design-system touch target");
ok(/:focus-visible/.test(css), "shared page styles retain visible keyboard focus");
const notFound = read("app/not-found.tsx");
ok(notFound.includes('href="/jobs/"'), "site not-found page provides a Jobs return path");
const jobsJs = read("app/jobs/pages/jobs.js");
ok(!/localStorage|sessionStorage|data-save|data-saved/i.test(jobsJs), "Jobs enhancement does not simulate saved-item persistence");

console.log("B2G-4.5 shared detail states: " + checks + " assertions PASS across " + routes + " detail routes.");
