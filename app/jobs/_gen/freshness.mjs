// LD4 · the ONE closed set of freshness and status sentences for Jobs. Each is mapped to its data source.
// Static build data may only say "Watched live" or "Listed". No sentence here contains "today", "moments ago",
// "queued", "next sweep", "will be", "outside the window", "verified", "tier" or "confidence" (banned list).
export const FRESHNESS = {
  // source: the build reads the corpus file and the Jobs database at build time
  listed: "Listed",
  // source: the build reads the corpus file; a watched-status claim needs a runtime check (not available in a static build)
  watched_live: "Watched live",
  // source: build date (Asia/Kolkata) of this static export
  stale: "This list was built on {date}. Later changes appear after the next build.",
  // source: static copy; a scam-shield line is a warning, not a claim about any specific site
  scam_shield: "Check each notice on the official site of the body that issued it before you apply or pay any fee.",
  // source: client state when the search data cannot be fetched
  offline: "You appear to be offline. The list shown is the last one loaded in this tab.",
};
