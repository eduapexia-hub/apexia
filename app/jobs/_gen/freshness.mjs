// LD4 · the ONE closed set of freshness and status sentences for Jobs. Each is mapped to its data source.
// Static pages consume committed snapshots only. They do not query the live Jobs database or monitor source sites.
export const FRESHNESS = {
  // source: committed authority/exam/post/register JSON snapshots; no live database read
  listed: "Listed",
  // reserved vocabulary only; no live watch check is performed by this static build
  watched_live: "Watched live",
  // Source and build timestamps are independent; neither proves a live source check.
  snapshot: "Snapshot metadata — relations exported: {relationsExportedOn}; counts generated: {numbersGeneratedAt}. Static site built: {buildDate}. A new build does not refresh these snapshots, and this page does not monitor source sites live.",
  // source: static copy; a scam-shield line is a warning, not a claim about any specific site
  scam_shield: "Check each notice on the official site of the body that issued it before you apply or pay any fee.",
  // source: client state when the search data cannot be fetched
  offline: "You appear to be offline. The list shown is the last one loaded in this tab.",
};
