// B2G-4.3 — authority identity, source and contact presentation.
// Pure rendering helpers for the existing static authority-profile routes.
// Origin, URL presence and evidence provenance are intentionally separate dimensions.
import { esc, tag } from "./composites.mjs";

const ORIGIN_LABEL = {
  corpus: "Present in the source corpus",
  "named-no-URL": "Named identity in the source corpus",
  "research-added": "Research-added identity (Apexia)",
};

export const AUTHORITY_PROFILE_ROLE_LABELS = Object.freeze({
  notices: "Publishes notices (corpus role)",
  employer: "Employer (corpus role)",
  conducts: "Conducts (corpus role; not cycle-verified)",
  apply: "Application portal (corpus role)",
  master: "Master (corpus role)",
});

function safeHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const parsed = new URL(value.trim());
    if (!["https:", "http:"].includes(parsed.protocol) || !parsed.hostname || parsed.username || parsed.password) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

function externalLink(value, label) {
  const href = safeHttpUrl(value);
  return href
    ? `<a href="${esc(href)}" rel="noopener noreferrer" target="_blank">${esc(label)}<span class="vh"> (opens in a new tab)</span></a>`
    : null;
}

function isHistoricalArchive(value) {
  const href = safeHttpUrl(value);
  if (!href) return false;
  const parsed = new URL(href);
  return (parsed.hostname === "web.archive.org" || parsed.hostname.endsWith(".archive.org"))
    && parsed.pathname.startsWith("/web/");
}

/** Render identity provenance separately from website/source URL presence. */
export function renderAuthorityIdentity({ authority = {}, evidenceUrl = null } = {}) {
  const origin = ORIGIN_LABEL[authority.origin] ?? "Origin not classified";
  const sourceLink = externalLink(
    authority.source_url,
    isHistoricalArchive(authority.source_url) ? "Historical archive snapshot" : "Recorded website/source URL"
  );
  const sourceValue = sourceLink
    ?? (authority.source_url ? "A URL is recorded but was not displayed because it is not a safe HTTP(S) link." : "No website/source URL recorded.");
  const evidenceLink = externalLink(evidenceUrl, "Supporting identity evidence");
  const hostValue = authority.host ? esc(authority.host) : "Not recorded";
  const designation = authority.public_label
    ? `${esc(authority.public_label)} (as recorded in the source data)`
    : "Not stated in the source data";

  return `<section class="jb-note" aria-labelledby="authority-record-heading">
  <h2 id="authority-record-heading">Identity and website record</h2>
  <dl class="jb-facts">
    <dt>Record origin</dt><dd>${esc(origin)}</dd>
    <dt>Corpus designation</dt><dd>${designation}</dd>
    <dt>Website host in record</dt><dd>${hostValue}</dd>
    <dt>Website/source URL</dt><dd>${sourceValue}</dd>
    <dt>Supporting evidence</dt><dd>${evidenceLink ?? "Not separately recorded"}</dd>
  </dl>
  <p class="jb-sub">These are recorded references. A website or archive link alone does not confirm current domain ownership, availability or recruitment activity.</p>
</section>`;
}

/** Record status is descriptive metadata; legacy and pending states must not imply current operation or a completed successor. */
export function renderAuthorityRecordStatus({ status, label } = {}) {
  const display = tag(label ?? status ?? "Not stated");
  if (status === "legacy") {
    return `${display}<p class="jb-sub" role="note">This record is marked as a legacy domain in the source data. It is retained for historical reference and is not a current recruitment destination claim.</p>`;
  }
  if (status === "merger-pending") {
    return `${display}<p class="jb-sub" role="note">The source data marks this authority's merger as pending. No successor identity or completed merger is inferred here.</p>`;
  }
  return display;
}

/** Render every contact-review state without implying that an unreviewed page had no details. */
export function renderAuthorityContacts({ state, phone, email, address, source, name } = {}) {
  if (state === "NOT-YET-READ") {
    return `<section aria-labelledby="authority-contact-heading"><h2 id="authority-contact-heading">Contact information</h2><p>Contact information has not yet been reviewed.</p></section>`;
  }
  if (state === "PAGE-READ-NONE-FOUND") {
    return `<section aria-labelledby="authority-contact-heading"><h2 id="authority-contact-heading">Contact information</h2><p>No contact details were found on the reviewed page.</p></section>`;
  }
  if (state === "NAMED-NO-URL") {
    return `<section aria-labelledby="authority-contact-heading"><h2 id="authority-contact-heading">Contact information</h2><p>The contact review record has no authority web address recorded for ${esc(name || "this identity")}; no contact details are published here.</p></section>`;
  }
  if (state === "PUBLISHED") {
    const rows = [["Phone", phone], ["Email", email], ["Address", address]].filter(([, value]) => value);
    const sourceLink = externalLink(source, "Contact source page");
    return `<section aria-labelledby="authority-contact-heading"><h2 id="authority-contact-heading">Published contact</h2>
      ${rows.length
        ? `<dl class="jb-facts">${rows.map(([label, value]) => `<dt>${label}</dt><dd>${esc(value)}</dd>`).join("")}</dl>`
        : "<p>Contact details are marked as published, but no values are present in this public record.</p>"}
      <p class="jb-sub">${sourceLink ?? "Contact source not recorded."}</p>
    </section>`;
  }
  return `<section aria-labelledby="authority-contact-heading"><h2 id="authority-contact-heading">Contact information</h2><p>Contact review state is not available.</p></section>`;
}
