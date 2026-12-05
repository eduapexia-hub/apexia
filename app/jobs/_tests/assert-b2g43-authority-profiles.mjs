// B2G-4.3 — authority profile contract and generated-route assertions.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  renderAuthorityIdentity,
  renderAuthorityContacts,
  AUTHORITY_PROFILE_ROLE_LABELS,
  renderAuthorityRecordStatus,
} from "../_gen/authority-profile.mjs";

const root = resolve(import.meta.dirname ?? new URL(".", import.meta.url).pathname, "../../..");
const read = (path) => readFileSync(resolve(root, path), "utf8");
const authorities = JSON.parse(read("public/data/jobs/authorities.json"));
const relations = JSON.parse(read("public/data/jobs/relations.json"));
const registers = JSON.parse(read("public/data/jobs/registers.json"));
const build = read("app/jobs/_gen/build.mjs");
const sitesPage = read("public/jobs/sites/index.html");
let checks = 0;
const ok = (condition, message) => { assert.ok(condition, message); checks += 1; };
const has = (value, pattern, message) => { assert.match(value, pattern, message); checks += 1; };
const lacks = (value, pattern, message) => { assert.doesNotMatch(value, pattern, message); checks += 1; };

const corpus = renderAuthorityIdentity({
  authority: {
    origin: "corpus", public_label: "Official", host: "example.gov.in",
    source_url: "https://example.gov.in/", name: "Example Body",
  },
});
has(corpus, /Present in the source corpus/, "corpus origin is explicit");
has(corpus, /Official \(as recorded in the source data\)/, "corpus designation is qualified");
has(corpus, /Recorded website\/source URL/, "direct URL is a recorded reference");
lacks(corpus, /Open the official site/, "a URL is not promoted to independently verified official site");
has(corpus, /does not confirm current domain ownership/, "current-domain qualification is visible");

const archive = renderAuthorityIdentity({
  authority: {
    origin: "research-added", public_label: "Official", host: null,
    source_url: "http://web.archive.org/web/20260613001929/https://udma.wb.gov.in/",
  },
  evidenceUrl: "https://udma.wb.gov.in/bengali/history",
});
has(archive, /Research-added identity \(Apexia\)/, "research-added origin is explicit");
has(archive, /Historical archive snapshot/, "Wayback URL is labelled historical");
has(archive, /Supporting identity evidence/, "supporting evidence is separate from archived URL");
lacks(archive, /Open the official site/, "archive URL is never called the official site");

const namedWithUrl = renderAuthorityIdentity({
  authority: {
    origin: "named-no-URL", public_label: "Official",
    source_url: "https://alipurduaruniversity.ac.in/", host: "alipurduaruniversity.ac.in",
  },
});
has(namedWithUrl, /Named identity in the source corpus/, "named-no-URL describes origin, not URL presence");
has(namedWithUrl, /Recorded website\/source URL/, "separately recorded URL remains visible");

const unsafe = renderAuthorityIdentity({
  authority: { origin: "corpus", source_url: "javascript:alert(1)", host: "<script>bad</script>" },
  evidenceUrl: "data:text/html,unsafe",
});
lacks(unsafe, /href="javascript:/, "unsafe source URL is not linked");
lacks(unsafe, /href="data:/, "unsafe evidence URL is not linked");
has(unsafe, /&lt;script&gt;bad&lt;\/script&gt;/, "host text is escaped");
has(renderAuthorityIdentity({ authority: { origin: "unknown" } }), /Origin not classified/, "unknown origin fails safely");

const notRead = renderAuthorityContacts({ state: "NOT-YET-READ" });
has(notRead, /has not yet been reviewed/, "unreviewed contact state is not hidden");
has(renderAuthorityContacts({ state: "PAGE-READ-NONE-FOUND" }), /No contact details were found on the reviewed page/, "reviewed-empty state is explicit");
has(renderAuthorityContacts({ state: "NAMED-NO-URL", name: "Sample Body" }), /The contact review record has no authority web address recorded/, "named-no-URL contact state is explicit");
const published = renderAuthorityContacts({
  state: "PUBLISHED", phone: "12345", email: "jobs@example.gov.in",
  address: "Office address", source: "https://example.gov.in/contact",
});
has(published, /12345/, "published phone is rendered");
has(published, /jobs@example\.gov\.in/, "published email is rendered");
has(published, /Office address/, "published address is rendered");
has(published, /Contact source page/, "published contact source is linked");
lacks(renderAuthorityContacts({ state: "PUBLISHED", phone: "<script>" }), /<script>/, "contact values are escaped");
lacks(renderAuthorityContacts({ state: "PUBLISHED", phone: "123", source: "javascript:alert(1)" }), /href="javascript:/, "unsafe contact source is not linked");
has(renderAuthorityContacts({ state: "PUBLISHED", phone: "123", source: "javascript:alert(1)" }), /Contact source not recorded/, "unsafe contact source is disclosed as unavailable");
has(AUTHORITY_PROFILE_ROLE_LABELS.employer, /corpus role/, "corpus role labels remain qualified");
has(AUTHORITY_PROFILE_ROLE_LABELS.conducts, /not cycle-verified/, "corpus conducts label is not cycle proof");
has(renderAuthorityRecordStatus({ status: "legacy", label: "Retired domain" }), /marked as a legacy domain/, "legacy domains receive a clear warning");
has(renderAuthorityRecordStatus({ status: "merger-pending", label: "Merger pending" }), /merger as pending/, "pending mergers are not presented as completed");
lacks(renderAuthorityRecordStatus({ status: "active", label: "Active" }), /legacy domain|merger as pending/, "ordinary active status has no false legacy warning");

ok(authorities.length === 268, "the committed authority population remains 268");
ok(relations.authority_contact.length === authorities.length, "each authority has one contact-review row");
ok(new Set(relations.authority_contact.map((x) => x.slug)).size === authorities.length, "contact-review slugs are unique");
ok(relations.exam_cycles.length === 0 && relations.exam_cycle_authority.length === 0, "no cycle-scoped authority role is currently verified");
ok(relations.exam_authority.length === 59, "59 legacy exam associations remain compatibility-only");
ok(relations.authority_post.length === 380, "explicit authority-post relation population is preserved");
ok(relations.register_member.length === 70, "explicit register relation population is preserved");
has(build, /renderAuthorityIdentity/, "generator uses identity renderer");
has(build, /renderAuthorityContacts/, "generator uses explicit contact-state renderer");
has(build, /Roles in the source record/, "profile roles are identified as corpus/source-record roles");
has(build, /Legacy exam associations — role not verified/, "legacy exam associations remain qualified");
has(build, /Historical source snapshot/, "authority directory source labels distinguish archive URLs");
has(sitesPage, /Historical source snapshot/, "generated authority directory labels archive links as historical snapshots");

const pages = authorities.map((authority) => {
  const path = `public/jobs/authority/${authority.slug}/index.html`;
  ok(existsSync(resolve(root, path)), `generated profile exists: ${authority.slug}`);
  const html = read(path);
  has(html, /Identity and website record/, `identity section exists: ${authority.slug}`);
  has(html, /Record origin/, `origin field exists: ${authority.slug}`);
  has(html, /Website\/source URL/, `source field exists: ${authority.slug}`);
  has(html, new RegExp(`href="/jobs/authority/${authority.slug}/"`), `canonical route preserved: ${authority.slug}`);
  return { authority, html };
});
ok(pages.length === 268, "all 268 authority profiles are represented");
const pageBySlug = new Map(pages.map(({ authority, html }) => [authority.slug, html]));
const authorityBySlug = new Map(authorities.map((authority) => [authority.slug, authority]));
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);

const publishedRows = relations.authority_contact.filter((row) => row.contact_state === "PUBLISHED");
ok(publishedRows.length === 72, "all 72 published contact rows are accounted for");
for (const row of publishedRows) {
  const authority = authorityBySlug.get(row.slug);
  const html = pageBySlug.get(row.slug);
  ok(Boolean(authority?.contact_source), `published contact has a recorded source: ${row.slug}`);
  has(html, /Contact source page/, `published contact source is rendered: ${row.slug}`);
}

const researchRows = authorities.filter((authority) => authority.origin === "research-added");
ok(researchRows.length === 14, "all 14 research-added identities are accounted for");
for (const authority of researchRows) {
  const html = pageBySlug.get(authority.slug);
  has(html, /Research-added identity \(Apexia\)/, `research-added identity origin is visible: ${authority.slug}`);
  if (authority.source_url?.includes("web.archive.org/web/")) {
    has(html, /Historical archive snapshot/, `archive URL is qualified: ${authority.slug}`);
    lacks(html, /Open the official site/, `archive URL is not described as official: ${authority.slug}`);
  } else if (authority.source_url) {
    has(html, /Recorded website\/source URL/, `non-archive URL remains a recorded reference: ${authority.slug}`);
  }
  const evidence = relations.research_added_evidence.find((row) => row.slug === authority.slug)?.evidence_url;
  if (evidence) has(html, /Supporting identity evidence/, `supporting identity evidence is separate: ${authority.slug}`);
}

const legacyAuthoritySlugs = new Set(relations.exam_authority.map((row) => row.authority_slug));
for (const slug of legacyAuthoritySlugs) {
  has(pageBySlug.get(slug), /Legacy exam associations — role not verified/, `legacy association remains qualified: ${slug}`);
}
for (const edge of relations.authority_post) {
  has(pageBySlug.get(edge.authority_slug), new RegExp(`href="/jobs/post/${edge.post_slug}/"`), `authority-post link is relation-derived: ${edge.authority_slug} -> ${edge.post_slug}`);
}
const registerByKey = new Map(registers.map((register) => [register.key, register.title]));
for (const edge of relations.register_member) {
  const title = registerByKey.get(edge.register_key);
  ok(Boolean(title), `register relation resolves to a register title: ${edge.register_key}`);
  ok(pageBySlug.get(edge.authority_slug).includes(escapeHtml(title)), `register membership is rendered from its explicit edge: ${edge.authority_slug} -> ${edge.register_key}`);
}
for (const vacancy of relations.vacancy) {
  const html = pageBySlug.get(vacancy.authority_slug);
  has(html, /Notices and windows/, `authority vacancy section is relation-derived: ${vacancy.slug}`);
  ok(html.includes(escapeHtml(vacancy.title)), `authority vacancy title is rendered: ${vacancy.slug}`);
}


const researchArchive = pages.find(({ authority }) => authority.origin === "research-added" && /web\.archive\.org\/web\//.test(authority.source_url ?? ""));
ok(Boolean(researchArchive), "research-added archive fixture exists");
has(researchArchive.html, /Historical archive snapshot/, "generated research-added profile labels archive URL");
lacks(researchArchive.html, /Open the official site/, "generated archive profile does not claim official site");
has(researchArchive.html, /Supporting identity evidence/, "generated archive profile separates identity evidence");

const legacyRecord = pages.find(({ authority }) => authority.status === "legacy");
ok(Boolean(legacyRecord), "legacy authority fixture exists");
has(legacyRecord.html, /marked as a legacy domain/, "generated legacy profile includes a historical-reference warning");
const mergerRecord = pages.find(({ authority }) => authority.status === "merger-pending");
ok(Boolean(mergerRecord), "merger-pending authority fixture exists");
has(mergerRecord.html, /merger as pending/, "generated merger-pending profile does not imply completion");

const namedWithUrlRecord = pages.find(({ authority }) => authority.origin === "named-no-URL" && authority.source_url);
ok(Boolean(namedWithUrlRecord), "named-no-URL record with a separate URL exists");
has(namedWithUrlRecord.html, /Recorded website\/source URL/, "generated named-no-URL profile shows its separately recorded URL");
lacks(namedWithUrlRecord.html, /official site not provided/i, "generated named-no-URL profile avoids contradictory no-site wording");

const byContactState = (state) => {
  const row = relations.authority_contact.find((x) => x.contact_state === state);
  return pages.find(({ authority }) => authority.slug === row?.slug);
};
has(byContactState("NOT-YET-READ").html, /has not yet been reviewed/, "generated unreviewed contact state is visible");
has(byContactState("PAGE-READ-NONE-FOUND").html, /No contact details were found on the reviewed page/, "generated reviewed-empty contact state is visible");
has(byContactState("NAMED-NO-URL").html, /The contact review record has no authority web address recorded/, "generated named-no-URL contact state is visible");
has(byContactState("PUBLISHED").html, /Contact source page/, "generated published contact source is visible");

if (relations.exam_cycle_authority.length === 0) {
  for (const { html, authority } of pages) {
    lacks(html, /<dt>Conducts exams<\/dt>/, `no unverified cycle-conductor claim: ${authority.slug}`);
  }
}
const legacyAuthority = relations.exam_authority[0]?.authority_slug;
if (legacyAuthority) {
  const legacyPage = pages.find(({ authority }) => authority.slug === legacyAuthority);
  has(legacyPage.html, /Legacy exam associations — role not verified/, "legacy associations appear only with explicit qualification");
}

console.log(`B2G-4.3 authority profiles: ${checks} assertions PASS across ${authorities.length} generated routes.`);
