/* Live Board model (Sprint S1, Steps 515-516).
   One item shape powers: homepage LIVE NOW board, /daily, notifications, calendar.
   Items come from Supabase notifications_posts (Admin/engine published) merged with
   SYSTEM_ITEMS below — verified facts that must show even before the DB catches up.
   Priority = urgency x reach x certainty (docs/07 §2.3). Nothing here fabricates a
   date: reported items are labelled REPORTED with their verification status. */

export type LiveKind = "Registration" | "Exam Date" | "Admit Card" | "Result" | "Rule Change" | "Announced";

export interface LiveItem {
  id: string;
  kind: LiveKind;
  title: string;
  detail: string;
  applyStart?: string; // ISO date
  applyLast?: string;
  examDate?: string;
  resultDate?: string;
  vacancy?: number;
  highlight: "normal" | "big" | "mega";
  feedStatus: "official" | "reported";
  sourceLabel: string;
  sourceUrl?: string;
  published?: string;
  ctaHref: string;
  ctaLabel: string;
}

export const SYSTEM_ITEMS: LiveItem[] = [
  {
    id: "age-relax-2026",
    kind: "Rule Change",
    title: "🎂 WB Age Limit +5 Years — Group A 41 · B 44 · C & D 45",
    detail: "Finance Dept Notification 1707-F(P2), effective 11 May 2026. SC/ST +5 & OBC +3 relaxations continue on top. Lakhs of students are eligible again.",
    highlight: "mega",
    feedStatus: "official",
    sourceLabel: "WB Finance Dept · 1707-F(P2)",
    sourceUrl: "https://www.aninews.in/news/national/general-news/west-bengal-govt-raises-upper-age-limit-for-government-jobs20260518070142/",
    published: "2026-05-16",
    ctaHref: "/eligibility",
    ctaLabel: "Check My Eligibility ✅",
  },
  {
    id: "wbpsc-ido-2026",
    kind: "Registration",
    title: "WBPSC Industrial Development Officer — 247 Posts, Apply Now",
    detail: "WBPSC Advt. No. 15/2024 (MSME & Textiles Dept). Degree or Engineering/Technology diploma holders can apply online at psc.wb.gov.in.",
    applyStart: "2026-11-06",
    applyLast: "2026-11-26",
    vacancy: 247,
    highlight: "big",
    feedStatus: "official",
    sourceLabel: "WBPSC · Advt. 15/2024",
    sourceUrl: "https://psc.wb.gov.in",
    published: "2026-11-06",
    ctaHref: "/exams",
    ctaLabel: "Prepare for WBPSC ▶",
  },
  {
    id: "police-fire-2026",
    kind: "Announced",
    title: "🚨 10,544+ Police & Fire Posts Announced (7 Nov 2026)",
    detail: "West Bengal Police, Kolkata Police & WB Fire Services — Constable, SI, Sergeant, Fire Operator. Kolkata Police 5,893 posts approved 27 Oct 2026. Official WBPRB notification awaited — start preparing today.",
    highlight: "big",
    feedStatus: "reported",
    sourceLabel: "News reports 7–9 Nov 2026 · verify at prb.wb.gov.in",
    sourceUrl: "https://prb.wb.gov.in",
    published: "2026-11-07",
    ctaHref: "/exams",
    ctaLabel: "Start Police Prep ▶",
  },
];

export function daysUntil(iso?: string, now = new Date()): number | null {
  if (!iso) return null;
  const d = new Date(iso + "T23:59:59");
  if (isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - now.getTime()) / 86400000);
}

/** urgency x reach x certainty — higher shows first (docs/07 §2.3). */
export function priorityScore(it: LiveItem, now = new Date()): number {
  let s = 0;
  const dl = daysUntil(it.applyLast, now);
  if (it.kind === "Registration") {
    if (dl !== null && dl >= 0 && dl <= 2) s += 100;
    else if (dl !== null && dl >= 0 && dl <= 7) s += 80;
    else if (dl !== null && dl >= 0 && dl <= 30) s += 60;
    else if (dl !== null && dl < 0) s -= 50;
    else s += 40;
  }
  const ex = daysUntil(it.examDate, now);
  if (it.kind === "Exam Date" && ex !== null && ex >= 0) s += ex <= 7 ? 85 : ex <= 30 ? 55 : 30;
  if (it.kind === "Rule Change") s += 70;
  if (it.kind === "Result" || it.kind === "Admit Card") s += 65;
  if (it.kind === "Announced") s += 45;
  if (it.highlight === "mega") s += 25;
  if (it.highlight === "big") s += 12;
  if (it.feedStatus === "official") s += 10;
  if (it.vacancy && it.vacancy >= 1000) s += 10;
  return s;
}

export function sortLive(items: LiveItem[], now = new Date()): LiveItem[] {
  return [...items].sort((a, b) => priorityScore(b, now) - priorityScore(a, now));
}

export function fmtDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
