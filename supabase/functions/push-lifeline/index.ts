// Apexia Lightning Push (Step 531) — free, unlimited Web Push via VAPID.
// Modes: subscribe (public, stores a browser subscription) | news | reengage | test.
// Send modes are guarded by x-apexia-key (= APEXIA_FEED_KEY). Gone endpoints
// (404/410) are deleted so the list stays clean. Every news item is pushed at
// most once (push_log.ref_key dedup). Deep links land on the exact screen.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
// @ts-ignore npm specifier (Supabase Edge runtime)
import webpush from "npm:web-push@3.6.7";

const KEY = Deno.env.get("APEXIA_FEED_KEY") ?? "";
const sb = createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "");
const SITE = "https://apexiawb.pages.dev";
webpush.setVapidDetails("mailto:edu.apexia@gmail.com", Deno.env.get("VAPID_PUBLIC_KEY") ?? "", Deno.env.get("VAPID_PRIVATE_KEY") ?? "");

interface Sub { endpoint: string; subscription: Record<string, unknown>; targets: string[] | null; last_notified_at: string | null }

function slugWords(slug: string): string[] {
  const extra: Record<string, string[]> = {
    wbcs: ["wbcs", "civil service"], psc: ["psc", "wbcs", "clerkship", "miscellaneous"],
    police: ["police", "constable", "sub-inspector"], kp: ["kolkata police"],
    primary: ["primary", "tet", "d.el.ed"], slst: ["slst", "school service", "ssc"],
    ssc: ["school service", "slst"], health: ["health", "nurse", "medical", "wbhrb"],
    panchayat: ["panchayat"], court: ["court", "judiciary"],
    municipal: ["municipal", "kmc", "municipality"], fire: ["fire"],
  };
  const words = slug.replace(/-/g, " ").toLowerCase().split(/[^a-z.]+/).filter((w) => w.length > 3);
  for (const [k, v] of Object.entries(extra)) if (slug.includes(k)) words.push(...v);
  return [...new Set(words)];
}

async function sendTo(subs: Sub[], payload: object): Promise<number> {
  let sent = 0;
  const body = JSON.stringify(payload);
  for (const s of subs.slice(0, 3000)) {
    try {
      await webpush.sendNotification(s.subscription, body, { TTL: 86400 });
      sent++;
      await sb.from("push_subscriptions").update({ last_notified_at: new Date().toISOString() }).eq("endpoint", s.endpoint);
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
    }
  }
  return sent;
}

Deno.serve(async (req) => {
  const body = await req.json().catch(() => ({}));
  const mode = String(body.mode ?? "");

  // Public subscribe: a browser handing us its push address (+ its targets).
  if (mode === "subscribe") {
    const sub = body.subscription;
    if (!sub?.endpoint) return new Response("bad subscription", { status: 400 });
    const { error } = await sb.from("push_subscriptions").upsert({
      endpoint: String(sub.endpoint), subscription: sub,
      targets: Array.isArray(body.targets) ? body.targets.slice(0, 12).map(String) : [],
      alerts: true, last_seen_at: new Date().toISOString(),
    }, { onConflict: "endpoint" });
    return Response.json({ ok: !error });
  }
  if (mode === "heartbeat") { // returning visitor: refresh last_seen (keeps the 5-day rule honest)
    if (body.endpoint) await sb.from("push_subscriptions").update({ last_seen_at: new Date().toISOString() }).eq("endpoint", String(body.endpoint));
    return Response.json({ ok: true });
  }

  if (req.headers.get("x-apexia-key") !== KEY || !KEY) return new Response("forbidden", { status: 403 });

  if (mode === "test") {
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,subscription,targets,last_notified_at").eq("alerts", true).limit(5);
    const sent = await sendTo((subs ?? []) as Sub[], {
      title: "🔔 Apexia Lightning Push is LIVE", body: "Exam alerts will now arrive on your phone — tap to open the Live Board.", url: SITE + "/daily", tag: "apexia-test",
    });
    return Response.json({ ok: true, sent });
  }

  if (mode === "news") {
    // Items auto-published in the last 40 min (cron runs 5 min after the fetcher).
    const { data: items } = await sb.from("feed_items").select("id,title,item_type,created_at")
      .eq("status", "published").gte("created_at", new Date(Date.now() - 40 * 6e4).toISOString())
      .order("created_at", { ascending: false }).limit(10);
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,subscription,targets,last_notified_at").eq("alerts", true).limit(3000);
    let total = 0;
    for (const it of items ?? []) {
      const ref = `news:${it.id}`;
      const { error } = await sb.from("push_log").insert({ kind: "news", ref_key: ref });
      if (error) continue; // already pushed (dedup wall)
      const title = String(it.title ?? "");
      const audience = ((subs ?? []) as Sub[]).filter((s) =>
        !s.targets?.length || s.targets.some((slug) => slugWords(slug).some((w) => title.toLowerCase().includes(w))));
      const n = await sendTo(audience, {
        title: `⚡ ${String(it.item_type ?? "Update")} — Apexia first`,
        body: title.slice(0, 140), url: SITE + "/daily", tag: ref,
      });
      await sb.from("push_log").update({ sent: n }).eq("ref_key", ref);
      total += n;
    }
    return Response.json({ ok: true, mode, sent: total, items: items?.length ?? 0 });
  }

  if (mode === "reengage") {
    // Owner's win-back ladder: ENGAGED subscribers (chose target exams) are
    // touched every 5 days; CASUAL subscribers (visited once, no targets yet)
    // every 10 days — present, never irritating. The message is built from the
    // single most valuable live fact right now (real deadline > fresh news >
    // exam-probable CA > free-bank hook), so it always earns its buzz.
    const now = Date.now();
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,subscription,targets,last_notified_at")
      .eq("alerts", true).limit(3000);
    const dueSubs = ((subs ?? []) as Sub[]).filter((s) => {
      if (!s.last_notified_at) return true;
      const silentDays = (now - new Date(s.last_notified_at).getTime()) / 864e5;
      return s.targets?.length ? silentDays >= 5 : silentDays >= 10;
    });
    const today = new Date().toISOString().slice(0, 10);
    const soon = new Date(now + 14 * 864e5).toISOString().slice(0, 10);
    const { data: deadline } = await sb.from("feed_items").select("title,apply_last")
      .eq("status", "published").not("apply_last", "is", null)
      .gte("apply_last", today).lte("apply_last", soon).order("apply_last").limit(1);
    const { data: fresh } = await sb.from("feed_items").select("title")
      .eq("status", "published").order("created_at", { ascending: false }).limit(1);
    let title = "🟡 Apexia — WB exam news in 2 minutes";
    let body = "Today's Exam-Probable current affairs + every open deadline, in one golden board. One tap catches you up.";
    let url = SITE + "/daily";
    if (deadline?.length) {
      title = "🚨 A deadline is closing — don't be the one who missed it";
      body = `${String(deadline[0].title).slice(0, 90)} — last date ${String(deadline[0].apply_last).slice(0, 10)}. Apexia spotted it first.`;
    } else if (fresh?.length) {
      title = "⚡ Just published for WB aspirants";
      body = `${String(fresh[0].title).slice(0, 110)} — see it before the coaching crowds do.`;
    }
    const sent = await sendTo(dueSubs, { title, body, url, tag: "apexia-reengage" });
    return Response.json({ ok: true, mode, sent, due: dueSubs.length });
  }

  return new Response("unknown mode", { status: 400 });
});
