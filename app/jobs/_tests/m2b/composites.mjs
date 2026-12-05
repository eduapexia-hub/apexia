// APEXIA · M5 — one break-it per composite (M2b). For each composite: the invariant check must PASS on the
// real module and FAIL on a copy where that composite's one key line is mutated. Run: node app/jobs/_tests/m2b/composites.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const GEN = resolve(here, "../../_gen");
const REAL = join(GEN, "composites.mjs");
const src = readFileSync(REAL, "utf8");
const TMP = mkdtempSync(join(tmpdir(), "apexia-m2b-comp-"));

const load = async (file) => import(pathToFileURL(file).href + "?v=" + Math.random());
const TODAY = "2026-11-19";
const plus = (d) => { const t = new Date(Date.parse(TODAY + "T00:00:00Z") + d * 86400000); return t.toISOString().slice(0, 10); };

// [name, check(mod) -> bool, [from, to] mutation on the real source]
const CASES = [
  ["windowStatus: deadline today is Closing soon", (m) => m.windowStatus({ kind: "application-window", deadline: TODAY }, TODAY).label === "Closing soon",
    ["if (left <= CLOSING_DAYS)", "if (left < 0)"]],
  ["windowStatus: past deadline is Closed", (m) => m.windowStatus({ kind: "application-window", deadline: plus(-1) }, TODAY).label === "Closed",
    ["if (left < 0) return { kind: \"application-window\", label: \"Closed\"", "if (false) return { kind: \"application-window\", label: \"Closed\""]],
  ["windowStatus: no deadline is Not published, never a date", (m) => m.windowStatus({ kind: "application-window", deadline: null }, TODAY).label === "Date awaited",
    ["if (!v.deadline) return { kind: \"application-window\", label: \"Date awaited\", deadline: null };", ""]],
  ["windowStatus: panel never has a deadline or Closing soon", (m) => m.windowStatus({ kind: "panel", deadline: TODAY }, TODAY).label === "Panel published",
    ["if (v.kind !== \"application-window\") return", "if (false) return"]],
  ["statusPill: shows the text label", (m) => m.statusPill("Open").includes(">Open</span>"),
    ["${esc(label)}</span>`;", "</span>`;"]],
  ["statusPill: unknown label uses neutral style, not Closed", (m) => { const h = m.statusPill("Unknown"); return h.includes("pill--unknown") && !h.includes("pill--closed"); },
    ['?? "pill--unknown"', '?? "pill--closed"']],
  ["statusPill: Not published is not styled as Closed", (m) => { const h = m.statusPill(m.NOT_PUBLISHED); return h.includes("pill--unknown") && !h.includes("pill--closed"); },
    ['[NOT_PUBLISHED]: "pill--unknown"', '[NOT_PUBLISHED]: "pill--closed"']],
  ["judgeStrip: null count reads Not published", (m) => m.judgeStrip([{ value: null, label: "x" }]).includes("<b>Not published</b>"),
    ["const orNotPublished = (v) => (v === null || v === undefined || v === \"\" ? NOT_PUBLISHED : esc(v));", "const orNotPublished = (v) => esc(v ?? 0);"]],
  ["shelfCard: count null reads Not published", (m) => m.shelfCard({ href: "/x", title: "t", count: null, desc: "d" }).includes("Not published"),
    ["<span class=\"jb-count\">${orNotPublished(count)}</span>", "<span class=\"jb-count\">${count}</span>"]],
  ["folder: aria-expanded follows the open state", (m) => m.folder({ id: "f", title: "t", count: 1, body: "b", open: true }).includes('aria-expanded="true"'),
    ["aria-expanded=\"${open ? \"true\" : \"false\"}\"", "aria-expanded=\"false\""]],
  ["switcher: current item carries aria-current", (m) => m.switcher({ items: [{ href: "/a", label: "A" }], current: "/a" }).includes("aria-current"),
    ["${i.href === current ? ' aria-current=\"true\"' : \"\"}", "${\"\"}"]],
  ["scamShieldLine: is a role=note line", (m) => m.scamShieldLine().includes('role="note"'),
    ["<p class=\"jb-shield\" role=\"note\">", "<p class=\"jb-shield\">"]],
  ["azRail: empty letters are muted and not links", (m) => m.azRail(["A", "B"], new Set(["A"]), "c-").includes('<span class="jb-muted" aria-hidden="true">B</span>') && !m.azRail(["A", "B"], new Set(["A"]), "c-").includes('href="#c-B"'),
    ["<li><span class=\"jb-muted\" aria-hidden=\"true\">${L}</span></li>", "<li><a href=\"#${esc(prefix)}${L}\">${L}</a></li>"]],
  ["authorityRow: no website reads as stated", (m) => m.authorityRow({ slug: "s", name: "n", category: "c", host: null, roles: [], sourceUrl: null, roleLabels: {}, officialLinkHtml: () => "" }).includes("no website in the corpus"),
    ["<span class=\"jb-sub\">no website in the corpus</span>", "<span></span>"]],
  ["examRow: unknown body count reads Not published", (m) => m.examRow({ slug: "s", name: "n", bodies: null }).includes("Not published"),
    ["Verified conducting bodies: ${orNotPublished(bodies)}", "Verified conducting bodies: ${bodies ?? 0}"]],
  ["postRow: no group line when group is not given", (m) => !m.postRow({ slug: "s", name: "n", group: undefined }).includes("jb-meta"),
    ["${group === undefined ? \"\" :", "${false ? \"\" :"]],
  ["vacancyRow: deadline only for application windows", (m) => !m.vacancyRow({ slug: "s", title: "t", state: { label: "Panel" }, deadline: TODAY, kind: "panel", authorityName: "a", authorityHref: "/a" }).includes("Deadline"),
    ["${kind === \"application-window\" ? `<span>Deadline:", "${true ? `<span>Deadline:"]],
  ["noticeCard: panels never show a deadline", (m) => !m.noticeCard({ slug: "s", title: "t", memo: null, state: { label: "Panel" }, deadline: TODAY, kind: "panel", authorityName: "a", authorityHref: "/a" }).includes("Deadline"),
    ["${kind === \"application-window\" ? `<dt>Deadline</dt>", "${true ? `<dt>Deadline</dt>"]],
  ["contactBlock: NOT-YET-READ renders nothing", (m) => m.contactBlock({ state: "NOT-YET-READ", phone: "1" }) === "",
    ["if (state === \"NOT-YET-READ\") return \"\";", "if (state === \"NOT-YET-READ\") return \"x\";"]],
  ["contactBlock (X7 contract): NAMED-NO-URL names the body and claims no address", (m) => { const h = m.contactBlock({ state: "NAMED-NO-URL", name: "Bankura Zilla" }); return h.includes("Bankura Zilla") && !/href|@|\\d{3}/.test(h); },
    ["if (state === \"NAMED-NO-URL\") return `<h2>Contact</h2><p>${esc(name || \"This body\")} is named in the corpus without a web address, so Apexia shows no contact details for it.</p>`;", "if (state === \"NAMED-NO-URL\") return \"\";"]],
  ["contactBlock (X7 contract): PAGE-READ-NONE-FOUND says Not published on the page", (m) => m.contactBlock({ state: "PAGE-READ-NONE-FOUND" }).includes("Not published on the page"),
    ["if (state === \"PAGE-READ-NONE-FOUND\") return `<h2>Contact</h2><p>Not published on the page.</p>`;", "if (state === \"PAGE-READ-NONE-FOUND\") return \"\";"]],
  ["contactBlock: PUBLISHED shows the published fields", (m) => m.contactBlock({ state: "PUBLISHED", phone: "123" }).includes("<dd>123</dd>"),
    ["<dd>${esc(v)}</dd>", "<dd></dd>"]],
  ["bottomSheet: a native dialog", (m) => m.bottomSheet({ id: "h", title: "t", body: "b", openerLabel: "o" }).includes("<dialog"),
    ["<dialog class=\"jb-sheet\"", "<div class=\"jb-sheet\""]],
  ["loadMore: nothing when all rows are shown", (m) => m.loadMore({ shown: 5, total: 5, step: 5 }) === "",
    ["if (total <= shown) return \"\";", "if (false) return \"\";"]],
  ["toast: a polite live region", (m) => m.toast("t").includes('aria-live="polite"'),
    ["aria-live=\"polite\"></div>`;\n}", "></div>`;\n}"]],
  ["errorState: role=alert", (m) => m.errorState("e").includes('role="alert"'),
    ["<div class=\"jb-error\" role=\"alert\">", "<div class=\"jb-error\">"]],
  ["offlineState: text from the closed freshness set", (m) => m.offlineState().includes("You appear to be offline"),
    ["${esc(FRESHNESS.offline)}", "offline"]],
  ["snapshotState: the build date is inserted", (m) => m.snapshotState({ relationsExportedOn: "2026-11-01", numbersGeneratedAt: "2026-11-02", buildDate: "2026-11-19" }).includes("Static site built: 2026-11-19"),
    [".replace(\"{buildDate}\", buildDate)", ""]],
  ["skeletonState: announced as busy", (m) => m.skeletonState("l").includes('aria-busy="true"'),
    ["aria-busy=\"true\" aria-label", "aria-label"]],
  ["emptyState: escapes its message", (m) => m.emptyState("<b>x</b>").includes("&lt;b&gt;"),
    ["${esc(message)}</p>`; }", "${message}</p>`; }"]],
  ["countLine: Not published for a null added count", (m) => m.countLine({ corpus: 1, added: null, label: "bodies" }).includes("Not published"),
    ["${orNotPublished(added)} added by Apexia", "${added ?? 0} added by Apexia"]],
  ["tag: escapes its text", (m) => m.tag("<b>x</b>") === '<span class="tag">&lt;b&gt;x&lt;/b&gt;</span>',
    ["${esc(t)}</span>`;", "${t}</span>`;"]],
  ["shelfHeader: escapes the title and shows the count", (m) => m.shelfHeader({ id: "a", title: "<i>T</i>", count: 3 }).includes("&lt;i&gt;T&lt;/i&gt;") && m.shelfHeader({ id: "a", title: "T", count: 3 }).includes("(3)"),
    ["${esc(title)}${count", "${title}${count"]],
];

async function main() {
  mkdirSync(TMP, { recursive: true });
  copyFileSync(join(GEN, "freshness.mjs"), join(TMP, "freshness.mjs"));
  const real = await load(REAL);
  const rows = [];
  for (const [name, check, [from, to]] of CASES) {
    const realOk = (() => { try { return check(real) === true; } catch (e) { return false; } })();
    if (!src.includes(from)) { rows.push({ name, real_pass: realOk, mutation_applied: false, caught: false }); continue; }
    const mutFile = join(TMP, "composites.mjs");
    writeFileSync(mutFile, src.replace(from, to));
    const mut = await load(mutFile);
    let mutOk;
    try { mutOk = check(mut) === true; } catch (e) { mutOk = false; }
    rows.push({ name, real_pass: realOk, mutation_applied: true, caught: realOk && !mutOk });
  }
  const bad = rows.filter((r) => !r.real_pass || !r.mutation_applied || !r.caught);
  for (const r of rows) console.log(`${r.real_pass && r.caught ? "PASS" : "FAIL"}  ${r.name}${r.caught ? "" : "  (real " + r.real_pass + ", mutation applied " + r.mutation_applied + ")"}`);
  console.log(`M5 composites: ${rows.length - bad.length}/${rows.length} break-its caught`);
  rmSync(TMP, { recursive: true, force: true });
  process.exit(bad.length ? 1 : 0);
}
main();
