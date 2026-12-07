// APEXIA · Jobs · M2b composites (LD16: pure functions of typed props; no state, no hooks, no globals).
// Every composite returns an HTML string. Null props render "Not published", never 0 or blank (M3).
// Status is derived from today's date, never stored (M3). Only application windows show a deadline
// or "Closing soon"; panels and cancellations never do (M3). Freshness text comes only from freshness.mjs (LD4).
import { FRESHNESS } from "./freshness.mjs";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const NOT_PUBLISHED = "Not published";
const orNotPublished = (v) => (v === null || v === undefined || v === "" ? NOT_PUBLISHED : esc(v));

// Closing soon = an application window whose deadline is 0–7 days away (AGENT DECISION AD-M2B-1).
export const CLOSING_DAYS = 7;
const dayNumber = (iso) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86400000);
/** @param {{kind:string, deadline:string|null}} v @param {string} today ISO yyyy-mm-dd (Asia/Kolkata) */
export function windowStatus(v, today) {
  if (v.kind !== "application-window") return { kind: v.kind, label: v.kind === "panel" ? "Panel published" : "Cancelled", deadline: null };
  // A window whose closing date is not stated is "Date awaited" (Blueprint M2a vocabulary), never "Open".
  if (!v.deadline) return { kind: "application-window", label: "Date awaited", deadline: null };
  const left = dayNumber(v.deadline) - dayNumber(today);
  if (left < 0) return { kind: "application-window", label: "Closed", deadline: v.deadline };
  if (left <= CLOSING_DAYS) return { kind: "application-window", label: "Closing soon", deadline: v.deadline };
  return { kind: "application-window", label: "Open", deadline: v.deadline };
}

// The ten status states of the Blueprint (M2a). A state is shown only when the record states it;
// Reported, Extended, Corrigendum and Postponed have no source field in the current data, so no page shows them yet.
export const STATUS_VOCABULARY = ["Open", "Closing soon", "Date awaited", "Closed", "Cancelled", "Panel published", "Reported", "Extended", "Corrigendum", "Postponed"];
const PILL_CLASS = { Open: "pill--open", "Closing soon": "pill--closing", "Date awaited": "pill--awaited", Closed: "pill--closed", Cancelled: "pill--cancelled", "Panel published": "pill--panel", Reported: "pill--reported", Extended: "pill--extended", Corrigendum: "pill--corrigendum", Postponed: "pill--postponed", [NOT_PUBLISHED]: "pill--unknown" };
/** Status pill: text + shape (never colour alone; M2-T2). */
export const statusPill = (label) => `<span class="pill ${PILL_CLASS[label] ?? "pill--unknown"}" data-state="${esc(label)}">${esc(label)}</span>`;
export const tag = (t) => `<span class="tag">${esc(t)}</span>`;

/** Judge strip: counts from NUMBERS. value null → "Not published". */
export function judgeStrip(items) {
  return `<ul class="jb-judge" aria-label="Counts from the Jobs database">${items.map((i) =>
    `<li><b>${orNotPublished(i.value)}</b><span>${esc(i.label)}</span></li>`).join("")}</ul>`;
}
export function shelfCard({ href, title, count, desc }) {
  return `<a class="jb-card" href="${esc(href)}"><strong>${esc(title)}</strong><span class="jb-count">${orNotPublished(count)}</span><span>${esc(desc)}</span></a>`;
}
export function shelfHeader({ id, title, count }) {
  return `<h2 id="${esc(id)}">${esc(title)}${count === null || count === undefined ? "" : ` <span class="jb-sub">(${esc(count)})</span>`}</h2>`;
}
/** Collapsible folder: native <details>; summary carries aria-expanded, synced by the enhancement script. */
export function folder({ id, title, count, body, open = false }) {
  return `<details class="jb-folder" id="${esc(id)}"${open ? " open" : ""}><summary aria-expanded="${open ? "true" : "false"}">${esc(title)} <span class="jb-sub">(${orNotPublished(count)})</span></summary><div class="jb-folder-body">${body}</div></details>`;
}
/** Normal-flow shelf switcher: plain links with aria-current; sticky positioning was superseded by owner ruling AD-M2B-9. */
export function switcher({ items, current }) {
  return `<nav class="jb-switch" aria-label="Shelves"><ul>${items.map((i) =>
    `<li><a href="${esc(i.href)}"${i.href === current ? ' aria-current="true"' : ""}>${esc(i.label)}</a></li>`).join("")}</ul></nav>`;
}
export const scamShieldLine = () => `<p class="jb-shield" role="note">${esc(FRESHNESS.scam_shield)}</p>`;

/** A–Z rail: letters with entries are links; empty letters are muted and not tappable. */
export function azRail(letters, presentSet, prefix) {
  return `<ul class="jb-rail" aria-label="Jump to letter">${letters.map((L) =>
    presentSet.has(L) ? `<li><a href="#${esc(prefix)}${L}" aria-label="Letter ${L}">${L}</a></li>` : `<li><span class="jb-muted" aria-hidden="true">${L}</span></li>`).join("")}</ul>`;
}

export function authorityRow({ slug, name, category, host, roles, sourceUrl, roleLabels, officialLinkHtml }) {
  return `<li class="jb-row"><a class="jb-name" href="/jobs/authority/${esc(slug)}/">${esc(name)}</a>
  <div class="jb-meta"><span>${esc(category)}</span>${host ? `<span>${esc(host)}</span>` : `<span class="jb-sub">no website in the corpus</span>`}${roles.map((r) => tag(roleLabels[r] ?? r)).join("")}${officialLinkHtml(sourceUrl)}</div></li>`;
}
/** Exam row count is verified cycle-scoped conducting bodies only, never legacy associations. */
export function examRow({ slug, name, bodies }) {
  return `<li class="jb-row"><a class="jb-name" href="/jobs/exam/${esc(slug)}/">${esc(name)}</a><div class="jb-meta"><span>Verified conducting bodies: ${orNotPublished(bodies)}</span></div></li>`;
}
/** Post row. group undefined → no group line (the page heading already names the group). */
export function postRow({ slug, name, group }) {
  return `<a class="jb-name" href="/jobs/post/${esc(slug)}/">${esc(name)}</a>${group === undefined ? "" : `<div class="jb-meta"><span>${orNotPublished(group)}</span></div>`}`;
}
/** Vacancy row (window, panel or cancellation). */
export function vacancyRow({ slug, title, state, deadline, kind, authorityName, authorityHref }) {
  return `<li class="jb-row" id="${esc(slug)}"><span class="jb-name">${esc(title)}</span>
  <div class="jb-meta">${statusPill(state.label)}${kind === "application-window" ? `<span>Deadline: ${orNotPublished(deadline)}</span>` : ""}<a href="${esc(authorityHref)}">${esc(authorityName)}</a></div></li>`;
}
/** Notice card. */
export function noticeCard({ slug, title, memo, state, deadline, kind, authorityName, authorityHref }) {
  return `<article class="jb-notice" id="${esc(slug)}"><h3 class="jb-name">${esc(title)}</h3>
  <dl class="jb-facts"><dt>Status</dt><dd>${statusPill(state.label)}</dd>${kind === "application-window" ? `<dt>Deadline</dt><dd>${orNotPublished(deadline)}</dd>` : ""}<dt>Memo</dt><dd>${orNotPublished(memo)}</dd><dt>Body</dt><dd><a href="${esc(authorityHref)}">${esc(authorityName)}</a></dd></dl></article>`;
}
/** Contact block follows the accepted X7 four-state contract; see docs/m4/M4_ACCEPTANCE_REGISTER.md. */
// AGENT DECISION (owner brief, M4 §4C "the four defined states"): the accepted X7 contract is followed.
// It supersedes lead ruling RL5 for these two states, which rendered nothing. Logged in docs/m4/M4_ACCEPTANCE_REGISTER.md.
export function contactBlock({ state, phone, email, address, source, name }) {
  if (state === "NOT-YET-READ") return "";
  if (state === "PAGE-READ-NONE-FOUND") return `<h2>Contact</h2><p>Not published on the page.</p>`;
  if (state === "NAMED-NO-URL") return `<h2>Contact</h2><p>${esc(name || "This body")} is named in the corpus without a web address, so Apexia shows no contact details for it.</p>`;
  if (state === "PUBLISHED") {
    const rows = [["Phone", phone], ["Email", email], ["Address", address]].filter(([, v]) => v);
    return `<h2>Published contact</h2><dl class="jb-facts">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${source ? `<p class="jb-sub">Source: ${esc(source)}</p>` : ""}`;
  }
  throw new Error(`contactBlock: unknown state ${state}`);
}
/** Bottom sheet: native <dialog> (Esc, focus trap and focus return are the browser's). Opened by enhancement only. */
export function bottomSheet({ id, title, body, openerLabel }) {
  return `<button type="button" class="jb-btn" data-sheet-open="${esc(id)}">${esc(openerLabel)}</button>
<dialog class="jb-sheet" id="${esc(id)}" aria-labelledby="${esc(id)}-h"><div class="jb-sheet-body"><h2 id="${esc(id)}-h">${esc(title)}</h2>${body}<form method="dialog"><button class="jb-btn" value="close">Close</button></form></div></dialog>`;
}
export function loadMore({ shown, total, step }) {
  if (total <= shown) return "";
  return `<p class="jb-more"><button type="button" class="jb-btn" data-load-more="${step}" data-shown="${shown}" data-total="${total}">Show more (${shown} of ${total})</button></p>`;
}
export function toast(id) {
  return `<div class="jb-toast" id="${esc(id)}" role="status" aria-live="polite"></div>`;
}
export function emptyState(message) { return `<p class="jb-empty">${esc(message)}</p>`; }
export function skeletonState(label) { return `<div class="jb-skel" aria-busy="true" aria-label="${esc(label)}"><span></span><span></span><span></span></div>`; }
export function errorState(message) { return `<div class="jb-error" role="alert"><p>${esc(message)}</p></div>`; }
export function offlineState() { return `<div class="jb-offline" role="status"><p>${esc(FRESHNESS.offline)}</p></div>`; }
export function snapshotState({ relationsExportedOn, numbersGeneratedAt, buildDate }) {
  const message = FRESHNESS.snapshot
    .replace("{relationsExportedOn}", relationsExportedOn)
    .replace("{numbersGeneratedAt}", numbersGeneratedAt)
    .replace("{buildDate}", buildDate);
  return `<p class="jb-stale">${esc(message)}</p>`;
}
export function countLine({ corpus, added, label }) {
  return `${orNotPublished(corpus)} ${esc(label)} from the corpus + ${orNotPublished(added)} added by Apexia`;
}
