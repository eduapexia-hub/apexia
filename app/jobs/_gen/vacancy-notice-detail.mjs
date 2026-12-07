// B2G-4.2: conservative source-link and recorded-state projection for vacancy detail pages.
// This helper never promotes source state into a live/open/closed assertion.
export function vacancyNoticeSourceLinks(vacancy, notice) {
  const links = [];
  const add = (value, label) => {
    const raw = typeof value === "string" ? value.trim() : "";
    if (!raw) return;
    let parsed;
    try { parsed = new URL(raw); } catch { return; }
    if (parsed.protocol !== "https:" || !parsed.hostname || parsed.username || parsed.password) return;
    if (links.some((link) => link.href === parsed.href)) return;
    links.push({ href: parsed.href, label });
  };
  add(vacancy?.source_url, "Source document recorded on the vacancy");
  add(notice?.href, "Linked notice document");
  return links;
}

export function recordedNoticeState(notice) {
  const state = notice?.public_state;
  return typeof state === "string" && state.trim() ? state.trim() : null;
}
