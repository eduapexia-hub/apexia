// Apexia Auto-Intelligence fetcher (Sprint S2) — Supabase Edge Function (Deno).
// Schedule: every 30 min (Supabase Cron / pg_cron -> net.http_post, see step517 doc).
// It watches whitelisted official portals, detects changes by content hash,
// classifies + scores each new notice, and routes it:
//   Tier 1 (official domain + notification no. + date + score>=55) -> auto-publish
//   Tier 2 -> draft in Admin approval queue    Tier 0 -> ignored (archived reason)
// Secrets used (Supabase function secrets, never in repo):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (auto-injected), APEXIA_FEED_KEY (cron auth header)
// deno-lint-ignore-file no-explicit-any
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const OFFICIAL = ["psc.wb.gov.in","prb.wb.gov.in","kolkatapolice.gov.in","wbbpe.wb.gov.in","wbssc.gov.in","wbcsc.org.in","wbhrb.in","mscwb.org","wb.gov.in","finance.wb.gov.in","health.wb.gov.in","pib.gov.in"];
const isOfficial = (u: string) => { try { const h = new URL(u).hostname; return OFFICIAL.some((d) => h === d || h.endsWith("." + d)); } catch { return false; } };
const sha = async (s: string) => { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); };

function classify(t: string): string {
  if (/admit card|hall ticket/i.test(t)) return "Admit Card";
  if (/result|merit list|panel/i.test(t)) return "Result";
  if (/answer key/i.test(t)) return "Answer Key";
  if (/age[-\s]?limit|relaxation|amendment|rules/i.test(t)) return "Rule Change";
  if (/syllabus|scheme of examination/i.test(t)) return "Syllabus";
  return "Notification";
}
function dates(text: string) {
  const grab = (re: RegExp) => { const m = text.match(re); return m ? m[1] : undefined; };
  const norm = (s?: string) => { if (!s) return undefined; const t = Date.parse(s.replace(/(\d{1,2})[./-](\d{1,2})[./-](\d{4})/, "$3-$2-$1")); return isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10); };
  return {
    apply_last: norm(grab(/(?:last date|apply by|closing)[^0-9]{0,20}(\d{1,2}[./-]\d{1,2}[./-]\d{4}|\d{1,2}\s+\w+\s+\d{4})/i)),
    exam_date: norm(grab(/(?:exam(?:ination)? date)[^0-9]{0,20}(\d{1,2}[./-]\d{1,2}[./-]\d{4}|\d{1,2}\s+\w+\s+\d{4})/i)),
  };
}
function notifNo(text: string) { const m = text.match(/(?:Advt\.?|Advertisement|Notification|Memo|No\.?)\s*(?:No\.?)?\s*[:\-]?\s*([0-9]{1,4}\s*\/\s*[A-Za-z0-9./-]{2,30})/i); return m ? m[1].replace(/\s+/g, "") : undefined; }
function score(o: any): number {
  let s = 30; const now = Date.now();
  const days = (iso?: string) => (iso ? Math.ceil((new Date(iso + "T23:59:59").getTime() - now) / 86400000) : null);
  const dl = days(o.apply_last), ex = days(o.exam_date);
  if (dl !== null) s += dl < 0 ? -40 : dl <= 2 ? 45 : dl <= 7 ? 35 : dl <= 30 ? 25 : 12;
  if (ex !== null && ex >= 0) s += ex <= 7 ? 30 : ex <= 30 ? 18 : 8;
  if (o.item_type === "Rule Change") s += 35;
  if (o.item_type === "Result" || o.item_type === "Admit Card") s += 25;
  if (/\bwbcs\b|police|constable|primary|tet|slst|ssc|group [abcd]\b/i.test(o.title)) s += 15;
  if (o.official) s += 15;
  return Math.max(0, Math.min(100, s));
}

Deno.serve(async (req) => {
  const feedKey = Deno.env.get("APEXIA_FEED_KEY") ?? "";
  if (!feedKey || req.headers.get("x-apexia-key") !== feedKey) return new Response("forbidden", { status: 403 });
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  // Free-tier compute guard: rotate at most 4 portals per run (30-min cron covers all).
  const { data: sources } = await sb.from("sources").select("*").eq("enabled", true).order("last_checked_at", { ascending: true, nullsFirst: true }).limit(4);
  let created = 0, auto = 0, ignored = 0;
  for (const src of sources ?? []) {
    try {
      const res = await fetch(src.url, { headers: { "User-Agent": "ApexiaFeed/1.0 (+https://apexiawb.pages.dev)" }, signal: AbortSignal.timeout(9000) });
      const html = (await res.text()).slice(0, 350000);
      const hash = await sha(html);
      if (hash === src.last_hash) { await sb.from("sources").update({ last_checked_at: new Date().toISOString(), last_status: "ok-unchanged" }).eq("id", src.id); continue; }
      // Extract candidate links (notices usually live in <a> tags with pdf/notice text).
      // RSS/Atom feeds (news wires) are parsed from <item> blocks instead.
      let links: { href: string; text: string }[] = [];
      if (html.includes("<item>") || html.includes("<entry>")) {
        links = [...html.matchAll(/<item>[\s\S]{0,1500}?<\/item>/gi)].map((m) => {
          const t = (m[0].match(/<title>(?:<!\[CDATA\[)?([\s\S]{0,240}?)(?:\]\]>)?<\/title>/i)?.[1] ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
          const h = m[0].match(/<link>(?:<!\[CDATA\[)?(https?:[^\]<"]+)/i)?.[1] ?? m[0].match(/<link[^>]+href=["']([^"']+)/i)?.[1] ?? src.url;
          return { href: h, text: t };
        }).filter((l) => l.text.length > 18).slice(0, 10);
      } else {
        links = [...html.matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi)]
          .map((m) => ({ href: new URL(m[1], src.url).toString(), text: m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() }))
          .filter((l) => l.text.length > 18 && /notif|advt|advert|recruit|vacan|result|admit|answer|exam|syllabus|age|tender of appointment/i.test(l.text + l.href))
          .slice(0, 12);
      }
      for (const l of links) {
        const dedup = await sha(src.id + "|" + l.href + "|" + l.text.slice(0, 120));
        const { data: exists } = await sb.from("feed_items").select("id").eq("dedup_key", dedup).maybeSingle();
        if (exists) continue;
        const d = dates(l.text), nn = notifNo(l.text), official = isOfficial(l.href);
        const base: any = { source_id: src.id, source_url: l.href, title: l.text.slice(0, 240), item_type: classify(l.text), notification_no: nn, ...d, official };
        base.priority_score = score(base);
        // OWNER LAW (Step 530): score > 40 auto-publishes instantly. Official
        // portals publish as OFFICIAL; wires/media publish as REPORTED until an
        // official twin confirms them. <15 ignored, 15-40 = owner draft queue.
        const tier = base.priority_score < 15 ? 0 : base.priority_score > 40 ? 1 : 2;
        const status = tier === 1 ? "published" : tier === 0 ? "ignored" : "draft";
        const { error } = await sb.from("feed_items").insert({ source_id: src.id, source_url: l.href, title: base.title, item_type: base.item_type, notification_no: nn, apply_last: d.apply_last, exam_date: d.exam_date, priority_score: base.priority_score, tier, status, is_reported: !official, dedup_key: dedup, last_verified_at: new Date().toISOString().slice(0, 10) });
        if (!error) { created++; if (tier === 1) auto++; if (tier === 0) ignored++; }
      }
      await sb.from("sources").update({ last_checked_at: new Date().toISOString(), last_hash: hash, last_status: `ok-${links.length} candidates` }).eq("id", src.id);
    } catch (e) {
      await sb.from("sources").update({ last_checked_at: new Date().toISOString(), last_status: "error: " + String(e).slice(0, 120) }).eq("id", src.id);
    }
  }
  await sb.from("audit_logs").insert({ action: "feed_fetcher_run", entity: "feed_items", detail: { created, auto, ignored } });
  return Response.json({ ok: true, created, auto, ignored });
});
