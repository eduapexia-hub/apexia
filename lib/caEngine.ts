/* Current-Affairs Engine (Sprint S4, Steps 522-524) — pattern model v1.
   Built from verified 2026 pattern research (docs/07 §4):
   - WBCS from the 2025 cycle: two prelims papers (UPSC-style), GS-I Environment
     block fixed at 40/200 marks, GS-II aptitude qualifying 33%, Ethics paper in mains.
   - Old-pattern prelims analysis (14 June 2026): CA Moderate-to-Difficult,
     weightage rising; historically 25 dedicated + ~45-60 current-linked questions.
   So CA is scored as a LAYER over every subject, with WB-first quotas. */

export interface CaItem {
  id: string;
  date: string; // ISO
  category: string;
  title: string;
  points: string[];
  why: string;
  sourceName?: string;
  sourceUrl?: string;
}

export const CA_QUOTA = [
  { key: "wb", label: "West Bengal", count: 5, icon: "🟡" },
  { key: "national", label: "National", count: 5, icon: "🇮🇳" },
  { key: "international", label: "International", count: 2, icon: "🌍" },
  { key: "ecosci", label: "Economy · Science · Environment", count: 2, icon: "🌱" },
  { key: "sports", label: "Sports · Culture", count: 1, icon: "🏆" },
] as const;

const WB_WORDS = /west bengal|bengal|kolkata|wbcs|wbpsc|darjeeling|sundarban|howrah|siliguri|durgapur|kharagpur|murshidabad|nadia|medinipur|bankura|purulia|malda|jalpaiguri|cooch behar|hooghly|burdwan|bardhaman/i;
const ENV_WORDS = /environment|climate|forest|wildlife|species|pollution|carbon|wetland|mangrove|tiger|rhino|emission|biodiversity|glacier| cyclone|flood|drought/i;
const ECO_SCI_WORDS = /rbi|budget|gdp|inflation|economy|bank|space|isro|satellite|missile|science|technology|ai\b|health|disease|vaccine|research|energy|solar/i;
const INTL_WORDS = /world|global|un\b|united nations|summit|treaty|foreign|country|international|border|war|peace talks/i;
const SPORTS_WORDS = /olympic|medal|cricket|football|hockey|chess|tournament|champion|sport/i;

export function caBucket(category: string, title: string): string {
  const t = category + " " + title;
  if (WB_WORDS.test(t)) return "wb";
  if (ENV_WORDS.test(t) || ECO_SCI_WORDS.test(t)) return "ecosci";
  if (SPORTS_WORDS.test(t)) return "sports";
  if (INTL_WORDS.test(t)) return "international";
  return "national";
}

/** Exam-probability score 0-100: syllabus weight x recency x source x reach. */
export function caScore(it: CaItem, now = new Date()): number {
  let s = 35;
  const days = Math.max(0, (now.getTime() - new Date(it.date + "T00:00:00").getTime()) / 86400000);
  s += days <= 1 ? 25 : days <= 3 ? 20 : days <= 7 ? 14 : days <= 30 ? 7 : 0; // recency decay
  const b = caBucket(it.category, it.title);
  if (b === "wb") s += 18; // WB-first: every WB paper rewards state news
  if (ENV_WORDS.test(it.title)) s += 14; // 40-mark environment block in new WBCS GS-I
  if (ECO_SCI_WORDS.test(it.title)) s += 8;
  if (/scheme|yojana|report|index|ranking|award|appointed|launched|approved|notification|exam|recruitment/i.test(it.title)) s += 8;
  if (it.sourceUrl) s += 5;
  if (/pib|gov\.in|wb\.gov|official/i.test((it.sourceName ?? "") + (it.sourceUrl ?? ""))) s += 7; // official-source tier
  return Math.max(0, Math.min(100, s));
}

/** The Daily Exam-Probable 15: quota-fill by bucket, then best of the rest. */
export function pickTop15(items: CaItem[], now = new Date()): { top: (CaItem & { score: number; bucket: string })[]; extended: (CaItem & { score: number; bucket: string })[] } {
  const scored = items.map((it) => ({ ...it, score: caScore(it, now), bucket: caBucket(it.category, it.title) }))
    .sort((a, b) => b.score - a.score);
  const top: typeof scored = [];
  for (const q of CA_QUOTA) {
    for (const it of scored) {
      if (top.length >= 15) break;
      if (it.bucket === q.key && !top.includes(it) && top.filter((x) => x.bucket === q.key).length < q.count) top.push(it);
    }
  }
  for (const it of scored) { if (top.length >= 15) break; if (!top.includes(it)) top.push(it); }
  return { top, extended: scored.filter((it) => !top.includes(it)).slice(0, 35) };
}

export const PATTERN_NOTES = [
  "🆕 WBCS 2025 cycle onwards: TWO prelims papers (UPSC-style) — GS-I + GS-II aptitude (qualifying 33%).",
  "🌱 Environment is now a fixed 40/200-mark block in GS-I — daily environment news is pure gold.",
  "📊 June 2026 WBCS analysis: Current Affairs was Moderate-to-Difficult with HIGHER weightage than before.",
  "🎯 Historically ~45–60 questions per paper are current-linked across Polity, Economy, Geography & Science — CA is a layer over every subject.",
];
