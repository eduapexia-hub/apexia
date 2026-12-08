/* Auto-Intelligence shared logic (Sprint S2, Steps 517-519).
   The same classify/score rules run in the Edge fetcher (server) and here
   (Admin preview). Rules from docs/07 §2.2-2.3:
   Tier 1 auto-publish needs: whitelisted official domain + notification no. + a date.
   Tier 2 = ready draft for one-tap approval. Tier 0 = ignore (dup/expired/noise). */
import { getSupabase } from "@/lib/supabase";
import type { DbRow } from "@/lib/bridge";

export const OFFICIAL_DOMAINS = [
  "psc.wb.gov.in", "prb.wb.gov.in", "wbprb.applythrunet.co.in", "kolkatapolice.gov.in",
  "wbbpe.wb.gov.in", "wbssc.gov.in", "wbcsc.org.in", "wbhrb.in", "mscwb.org",
  "wb.gov.in", "finance.wb.gov.in", "banglaruchchashiksha.wb.gov.in", "health.wb.gov.in",
  "pib.gov.in", "wbmc.gov.in", "district.gov.in",
];

export type FeedType = "Notification" | "Admit Card" | "Answer Key" | "Result" | "Rule Change" | "Syllabus" | "Current Affairs";

const TYPE_KEYS: [FeedType, RegExp][] = [
  ["Admit Card", /admit card|hall ticket|call letter/i],
  ["Result", /result|merit list|panel list|selected candidates/i],
  ["Answer Key", /answer key|response sheet/i],
  ["Rule Change", /age[-\s]?limit|raising of age|relaxation|amendment|rules,?\s*\d{4}/i],
  ["Syllabus", /syllabus|scheme of examination|exam pattern/i],
  ["Notification", /advertisement|advt\.?|notification|recruitment|vacancy|vacancies|application/i],
];

export function classifyTitle(title: string): FeedType {
  for (const [t, re] of TYPE_KEYS) if (re.test(title)) return t;
  return "Notification";
}

export function extractDates(text: string): { applyLast?: string; examDate?: string; published?: string } {
  const out: { applyLast?: string; examDate?: string; published?: string } = {};
  const grab = (re: RegExp) => { const m = text.match(re); return m ? m[1] : undefined; };
  const d = (s?: string) => {
    if (!s) return undefined;
    const t = Date.parse(s.replace(/(\d{1,2})[./-](\d{1,2})[./-](\d{4})/, "$3-$2-$1"));
    return isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
  };
  out.applyLast = d(grab(/(?:last date|apply by|closing date)[^0-9]{0,20}(\d{1,2}[./-]\d{1,2}[./-]\d{4}|\d{1,2}\s+\w+\s+\d{4})/i));
  out.examDate = d(grab(/(?:exam(?:ination)? date|written test)[^0-9]{0,20}(\d{1,2}[./-]\d{1,2}[./-]\d{4}|\d{1,2}\s+\w+\s+\d{4})/i));
  return out;
}

export function extractNotifNo(text: string): string | undefined {
  const m = text.match(/(?:Advt\.?|Advertisement|Notification|Memo|No\.?)\s*(?:No\.?)?\s*[:\-]?\s*([0-9]{1,4}\s*\/\s*[A-Za-z0-9./-]{2,30}|[A-Z]{2,}[\/-][0-9][A-Za-z0-9./-]{3,30})/i);
  return m ? m[1].replace(/\s+/g, "") : undefined;
}

export function isOfficialUrl(url: string): boolean {
  try { const h = new URL(url).hostname; return OFFICIAL_DOMAINS.some((d) => h === d || h.endsWith("." + d)); } catch { return false; }
}

/** priority = urgency x reach x certainty, 0-100ish (docs/07 §2.3). */
export function scoreItem(o: { type: FeedType; applyLast?: string; examDate?: string; title: string; official: boolean }): number {
  let s = 30;
  const now = Date.now();
  const days = (iso?: string) => (iso ? Math.ceil((new Date(iso + "T23:59:59").getTime() - now) / 86400000) : null);
  const dl = days(o.applyLast), ex = days(o.examDate);
  if (dl !== null) s += dl < 0 ? -40 : dl <= 2 ? 45 : dl <= 7 ? 35 : dl <= 30 ? 25 : 12;
  if (ex !== null && ex >= 0) s += ex <= 7 ? 30 : ex <= 30 ? 18 : 8;
  if (o.type === "Rule Change") s += 35;
  if (o.type === "Result" || o.type === "Admit Card") s += 25;
  if (/\bwbcs\b|police|constable|primary|tet|slst|ssc|group [abcd]\b/i.test(o.title)) s += 15; // reach
  if (/\b\d{3,}\s*(posts|vacancies|vacancy)/i.test(o.title)) s += 8;
  if (o.official) s += 15;
  const yr = o.title.match(/\bof (20\d{2})\b/);
  if (yr && Number(yr[1]) < new Date().getFullYear() - 1) s -= 15; // stale old-cycle lists sink
  if (o.type === "Result") s += 5; // results matter, but less than open registrations
  return Math.max(0, Math.min(100, s));
}

export function routeTier(o: { official: boolean; notifNo?: string; hasDate: boolean; score: number }): 0 | 1 | 2 {
  // OWNER LAW (Step 530): lightning-first. Score > 40 auto-publishes the moment
  // the engine catches it — official portals as ✅ OFFICIAL, wires/media as
  // 📰 REPORTED (upgraded when the official twin lands). Owner can unpublish
  // anything in one tap (rollback in the Auto Engine tab).
  if (o.score < 15) return 0;
  if (o.score > 40) return 1;
  return 2;
}

/** Strict student-facing read: transport, Supabase and configuration errors must reach the caller. */
export async function feedPublishedStrict(limit = 30): Promise<DbRow[]> {
  const sb = getSupabase();
  if (!sb) throw new Error("Feed service is unavailable");
  const { data, error } = await sb.from("feed_items").select("*").eq("status", "published").order("priority_score", { ascending: false }).limit(limit);
  if (error) throw error;
  return (data ?? []) as DbRow[];
}

export async function feedPublished(limit = 30): Promise<DbRow[]> {
  try {
    const sb = getSupabase(); if (!sb) return [];
    const { data, error } = await sb.from("feed_items").select("*").eq("status", "published").order("priority_score", { ascending: false }).limit(limit);
    return error ? [] : ((data ?? []) as DbRow[]);
  } catch { return []; }
}

export async function feedQueue(limit = 50): Promise<DbRow[]> {
  try {
    const sb = getSupabase(); if (!sb) return [];
    const { data, error } = await sb.from("feed_items").select("*").eq("status", "draft").order("priority_score", { ascending: false }).limit(limit);
    return error ? [] : ((data ?? []) as DbRow[]);
  } catch { return []; }
}

export async function feedAct(id: string, status: "published" | "ignored" | "archived"): Promise<boolean> {
  try {
    const sb = getSupabase(); if (!sb) return false;
    const { error } = await sb.from("feed_items").update({ status }).eq("id", id);
    return !error;
  } catch { return false; }
}

export async function feedSources(): Promise<DbRow[]> {
  try {
    const sb = getSupabase(); if (!sb) return [];
    const { data, error } = await sb.from("sources").select("*").order("name");
    return error ? [] : ((data ?? []) as DbRow[]);
  } catch { return []; }
}
