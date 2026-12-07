// B2G-4.5 — shared, evidence-honest detail states for static Jobs routes.
import { esc } from "./composites.mjs";
import { FRESHNESS } from "./freshness.mjs";

const STATE_COPY = Object.freeze({
  empty: {
    title: "No linked records",
    message: "No related records are present in this data snapshot.",
  },
  missing: {
    title: "Not published",
    message: "This value is not present in the committed public record.",
  },
  unavailable: {
    title: "Unavailable in this snapshot",
    message: "The requested source or detail is not available from the committed public record.",
  },
  retired: {
    title: "Retired record",
    message: "This record is retained for historical reference; no current destination or activity is inferred.",
  },
  conflict: {
    title: "Conflicting evidence",
    message: "The available records conflict. No value is selected as authoritative on this page.",
  },
  "stale-source": {
    title: "Source freshness is not checked live",
    message: null,
  },
  "not-found": {
    title: "Jobs record not found",
    message: "No Jobs record exists at this address. Browse the records or return to Jobs home.",
  },
});

const valueOrNotPublished = (value) =>
  value === null || value === undefined || value === "" ? "Not published" : String(value);

/**
 * Render a semantic state notice. Callers choose a state only when the record supports it;
 * conflict/retired are never inferred from missing data, and stale-source is not a claim
 * that a source is actually stale.
 */
export function renderDetailState(state, metadata = {}) {
  const copy = STATE_COPY[state];
  if (!copy) throw new Error("renderDetailState: unsupported state " + String(state));

  let message = metadata.message === undefined ? copy.message : String(metadata.message);
  if (state === "stale-source") {
    message = FRESHNESS.snapshot
      .replace("{relationsExportedOn}", valueOrNotPublished(metadata.relationsExportedOn))
      .replace("{numbersGeneratedAt}", valueOrNotPublished(metadata.numbersGeneratedAt))
      .replace("{buildDate}", valueOrNotPublished(metadata.buildDate));
  }

  const extra = metadata.detail ? " " + esc(metadata.detail) : "";
  const body = message ? esc(message) : "";
  const links = state === "not-found"
    ? '<p><a href="/jobs/">Jobs home</a> · <a href="/jobs/sites/">Job websites</a> · <a href="/jobs/exams/">Examinations</a> · <a href="/jobs/posts/">Posts</a></p>'
    : "";

  return '<section class="jb-note jb-detail-state" data-detail-state="' + esc(state)
    + '" role="note" aria-label="' + esc(copy.title) + '"><p><strong>' + esc(copy.title)
    + '</strong></p><p>' + body + extra + '</p>' + links + '</section>';
}

export const DETAIL_STATE_NAMES = Object.freeze(Object.keys(STATE_COPY));
