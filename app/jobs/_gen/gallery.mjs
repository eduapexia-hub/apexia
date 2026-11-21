// APEXIA · Jobs · M2b development gallery (Blueprint v2 M2b; LEAD_ORDERS LD5, LD6).
// Renders every M2b composite with REAL M1 data (public/data/jobs/*.json, docs/NUMBERS.json).
// A state with no real example in the data is rendered inside a labelled `__fixture` wrapper.
// The gallery is noindex (meta + X-Robots-Tag in public/_headers), absent from sitemap and robots,
// and kept out of production by app/jobs/_tests/m2b/gallery-gate.mjs (fails the build on a leak).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import * as C from "./composites.mjs";

const SHELL_CSS = "/jobs/assets/jobs.css";

export function renderGallery(root) {
  const rd = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
  const auth = rd("public/data/jobs/authorities.json");
  const exams = rd("public/data/jobs/exams.json");
  const posts = rd("public/data/jobs/posts.json");
  const rel = rd("public/data/jobs/relations.json");
  const numbers = rd("docs/NUMBERS.json").numbers;
  const num = (id) => {
    const n = numbers.find((x) => x.id === id);
    if (!n) throw new Error(`gallery: NUMBERS key missing: ${id}`);
    return n.value;
  };
  // Today in Asia/Kolkata (ISO), for window status (M3: status is derived, never stored).
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const byAuth = new Map(auth.map((a) => [a.slug, a]));
  const officialLinkHtml = (u) => (u ? `<a href="${C.esc(u)}" rel="noopener noreferrer" target="_blank">Official site <span aria-hidden="true">↗</span><span class="vh"> (opens in a new tab)</span></a>` : "");
  const rolesOf = (a) => String(a.roles || "").split(",").map((s) => s.trim()).filter(Boolean);
  const fixture = (name, html, why) =>
    `<div class="__fixture" data-fixture="${C.esc(name)}"><p class="jb-fixture-label">Fixture: ${C.esc(why)}</p>${html}</div>`;

  // ---- real rows
  const someAuth = auth.filter((a) => a.name && a.category).slice(0, 3);
  const authorityRows = someAuth.map((a) => C.authorityRow({ slug: a.slug, name: a.name, category: a.category, host: a.host || null, roles: rolesOf(a), sourceUrl: a.source_url || null, roleLabels: {}, officialLinkHtml })).join("");
  const examRows = exams.slice(0, 3).map((e) => C.examRow({ slug: e.slug, name: e.name, bodies: String(e.authority_slugs || "").split(",").map((s) => s.trim()).filter(Boolean).length })).join("");
  const postRows = posts.slice(0, 3).map((p) => `<li class="jb-row">${C.postRow({ slug: p.slug, name: p.name, group: p.group_code ?? null })}</li>`).join("");
  const vac = rel.vacancy.map((v) => {
    const a = byAuth.get(v.authority_slug);
    return { ...v, state: C.windowStatus({ kind: v.kind, deadline: v.deadline }, today), authorityName: a ? a.name : v.authority_slug, authorityHref: `/jobs/authority/${v.authority_slug}/` };
  });
  const vacancyRows = vac.map((v) => C.vacancyRow({ slug: v.slug, title: v.title, state: v.state, deadline: v.deadline, kind: v.kind, authorityName: v.authorityName, authorityHref: v.authorityHref })).join("");
  const noticeCards = vac.slice(0, 2).map((v) => C.noticeCard({ slug: v.slug, title: v.title, memo: v.notice_ref ?? null, state: v.state, deadline: v.deadline, kind: v.kind, authorityName: v.authorityName, authorityHref: v.authorityHref })).join("");
  const published = auth.find((a) => a.address && a.phone && a.email) || auth.find((a) => a.address);
  const contactPublished = C.contactBlock({ state: "PUBLISHED", phone: published?.phone || null, email: published?.email || null, address: published?.address || null, source: published?.contact_source || null });
  const contactStates = ["NOT-YET-READ", "NAMED-NO-URL", "PAGE-READ-NONE-FOUND"].map((s) => `<div class="jb-gal-state"><p class="jb-sub">contact state <code>${s}</code>: the block renders nothing (RL5)</p>${C.contactBlock({ state: s })}</div>`).join("");
  const presentLetters = new Set(auth.map((a) => (a.name || "").charAt(0).toUpperCase()).filter((c) => /[A-Z]/.test(c)));
  const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

  const section = (id, title, html) => `<section class="jb-gal-section" aria-labelledby="${id}-h"><h2 id="${id}-h">${C.esc(title)}</h2>${html}</section>`;
  const body = [
    section("judge", "Judge strip (real counts from NUMBERS.json)", C.judgeStrip([
      { value: num("authorities.total"), label: "bodies" },
      { value: num("exams.total"), label: "examinations" },
      { value: num("posts.total"), label: "posts stored" },
      { value: null, label: "no value (renders Not published)" },
    ])),
    section("shelf", "Shelf header with count and shelf cards", `${C.shelfHeader({ id: "gal-shelf", title: "Start here", count: 3 })}<div class="jb-shelves">${C.shelfCard({ href: "/jobs/sites/#conducts", title: "Bodies that conduct exams", count: num("authorities.conducts"), desc: "Websites that run examinations, listed first." })}${C.shelfCard({ href: "/jobs/sites/", title: "Every job website, A–Z", count: num("authorities.total"), desc: "All bodies, with category filters and a letter index." })}${C.shelfCard({ href: "/jobs/exams/", title: "Examinations and their subjects", count: num("exams.total"), desc: "Stages and subjects as stated in the corpus." })}</div>${C.shelfHeader({ id: "gal-null", title: "Shelf header without count", count: null })}`),
    section("count", "Count line (N from the corpus + M added by Apexia)", `<p>${C.countLine({ corpus: num("authorities.corpus"), added: num("authorities.research_added"), label: "bodies" })}</p><p>${C.countLine({ corpus: null, added: null, label: "bodies" })}</p>`),
    section("folder", "Collapsible folder (native details; aria-expanded)", C.folder({ id: "gal-folder", title: "Bodies with a named website", count: someAuth.length, body: `<ul class="jb-list">${authorityRows}</ul>`, open: false })),
    section("auth", "Authority rows", `<ul class="jb-list">${authorityRows}</ul>`),
    section("exam", "Examination rows", `<ul class="jb-list">${examRows}</ul>`),
    section("post", "Post rows", `<ul class="jb-list">${postRows}</ul>`),
    section("vac", "Vacancy rows (windows, panels, cancellations)", `<ul class="jb-list">${vacancyRows}</ul>`),
    section("notice", "Notice cards", noticeCards),
    section("contact", "Contact block (four states)", `${contactPublished}${contactStates}`),
    section("az", "A–Z rail (empty letters muted, not tappable)", C.azRail(letters, presentLetters, "gal-")),
    section("sheet", "Bottom sheet (native dialog; Esc; focus return)", C.bottomSheet({ id: "gal-sheet", title: "About this body", body: `<p>${C.countLine({ corpus: num("authorities.corpus"), added: num("authorities.research_added"), label: "bodies" })}</p>`, openerLabel: "Open the sheet" })),
    section("switch", "Shelf switcher (normal flow; not sticky, owner decision)", C.switcher({ items: [{ href: "/jobs/sites/#conducts", label: "Conduct exams" }, { href: "/jobs/sites/#publish", label: "Publish only" }], current: "/jobs/sites/#conducts" })),
    section("pills", "Status pills (text and shape; never colour alone)", ["Open", "Closing soon", "Closed", "Cancelled", "Panel", C.NOT_PUBLISHED].map((l) => C.statusPill(l)).join(" ")),
    section("states", "Empty, skeleton, error, offline and stale states", [
      C.emptyState("No post in the database is linked to this examination."),
      fixture("skeleton", C.skeletonState("Loading the list"), "no real loading event in static data"),
      fixture("error", C.errorState("We could not load this list. Try again."), "no real error in static data"),
      fixture("offline", C.offlineState(), "no real offline event in static data"),
      fixture("stale", C.staleState(today), "no real stale data at build time"),
    ].join("")),
    section("shield", "Scam-shield line", C.scamShieldLine()),
    section("toast", "Toast", fixture("toast", C.toast("gal-toast"), "transient message, no real example at rest")),
    section("more", "Load more (321 posts; first page of 60)", C.loadMore({ shown: 60, total: posts.length, step: 60 })),
    section("tag", "Tags", C.tag("Panel") + " " + C.tag("Retired domain")),
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Jobs component gallery (development only)</title>
<link rel="stylesheet" href="${SHELL_CSS}">
</head>
<body>
<main class="jb-main">
<h1>Jobs component gallery</h1>
<p class="jb-sub">Development only. Real M1 data. Labelled fixtures mark states with no real example. Noindex; excluded from the production build.</p>
${body}
</main>
<script src="/jobs/assets/jobs.js" defer></script>
</body>
</html>
`;
  const dir = join(root, "public", "jobs", "_gallery");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  return { file: "jobs/_gallery/index.html", fixtures: (html.match(/class="__fixture"/g) || []).length, bytes: html.length };
}
