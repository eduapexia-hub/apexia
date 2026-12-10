// Apexia Email Lifeline (Sprint S6) — Brevo-powered alerts.
// Modes (POST JSON): {"mode":"test","to":"..."} | {"mode":"instant"} | {"mode":"digest"}
// Guard: header x-apexia-key must equal secret APEXIA_FEED_KEY.
// Free-tier law: Brevo cap 300/day — we self-cap at 250 sends/day, deadline
// (instant) mail always ahead of digest mail. Dedup via mail_log.ref_key.
// Recipients: profiles rows with alert_email + consent toggles from onboarding.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { deliveryStatus, finalDeliveryStatus, type ProviderOutcome } from "./lifecycle.ts";
import { claimMailLog, finishMailLog, reserveMailDailySlot, type MailLogClient, type MailReservationClient } from "./mail-log.ts";
import { escapeHtml, safeHttpsUrl, safeMailSubject } from "./mail-content.ts";

const KEY = Deno.env.get("APEXIA_FEED_KEY") ?? "";
const BREVO = Deno.env.get("BREVO_API_KEY") ?? "";
const sb = createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "");
const DAILY_CAP = 275; // OWNER LAW (Step 530): Brevo free = 300/day; Apexia never sends more than 275.
const SITE = "https://apexiawb.pages.dev";

function slugWords(slug: string): string[] {
  const extra: Record<string, string[]> = {
    wbcs: ["wbcs", "civil service"], psc: ["psc", "wbcs", "clerkship", "miscellaneous"],
    police: ["police", "constable", "sub-inspector"], kp: ["kolkata police"],
    primary: ["primary", "tet", "d.el.ed"], slst: ["slst", "school service", "ssc"],
    ssc: ["school service", "slst"], health: ["health", "nurse", "medical", "wbhrb"],
    panchayat: ["panchayat", "gram panchayat"], court: ["court", "judiciary"],
    municipal: ["municipal", "kmc", "municipality"], fire: ["fire"],
  };
  const words = slug.replace(/-/g, " ").toLowerCase().split(/[^a-z.]+/).filter((w) => w.length > 3);
  for (const [k, v] of Object.entries(extra)) if (slug.includes(k)) words.push(...v);
  return [...new Set(words)];
}

function gold(subject: string, inner: string): { subject: string; htmlContent: string } {
  return {
    subject: safeMailSubject(subject),
    htmlContent: `<div style="margin:0;padding:24px;background:#FFF7D6;font-family:Arial,Helvetica,sans-serif;color:#4A2C14">
  <div style="max-width:560px;margin:0 auto;background:#FFFDF5;border:2px solid #FFC400;border-radius:18px;padding:26px">
    <p style="margin:0;font-size:22px;font-weight:900;color:#92400E">Apexia <span style="color:#B45309">· Our efforts, your achievements</span></p>
    ${inner}
    <hr style="border:none;border-top:1px solid #FDE68A;margin:20px 0">
    <p style="font-size:12px;color:#92600F;margin:0">You get this because you asked Apexia to watch your target exams. Manage or stop alerts anytime: <a href="${SITE}/onboarding" style="color:#92400E;font-weight:bold">update my preferences</a>. We never spam.</p>
  </div></div>`,
  };
}

async function send(to: string, subject: string, htmlContent: string): Promise<ProviderOutcome> {
  try {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": BREVO, "Content-Type": "application/json", accept: "application/json" },
      body: JSON.stringify({ sender: { name: "Apexia", email: "edu.apexia@gmail.com" }, to: [{ email: to }], subject, htmlContent }),
    });
    if (!r.ok) console.error("brevo", r.status, (await r.text()).slice(0, 200));
    return { kind: "response", ok: r.ok, status: r.status };
  } catch (error) {
    // The provider may have accepted the request before the connection failed.
    // Quarantine the outcome instead of marking it retryable.
    console.error("brevo transport outcome unknown", error instanceof Error ? error.message : "unknown error");
    return { kind: "transport_error" };
  }
}

type MailKind = "instant" | "digest" | "test";
type MailResult = "sent" | "failed" | "unknown" | "skipped" | "capped" | "blocked";
const mailLogLogger = (message: string, detail: string) => console.error(message, detail);

async function deliverWithLog(
  kind: MailKind,
  to: string,
  subject: string,
  html: string,
  ref: string,
): Promise<MailResult> {
  const db = sb as unknown as MailLogClient;
  const id = await claimMailLog(db, kind, to, subject, ref, mailLogLogger);
  if (!id) return "skipped";

  let reservation: "reserved" | "capped" | "not_pending";
  try {
    reservation = await reserveMailDailySlot(
      sb as unknown as MailReservationClient,
      id,
      DAILY_CAP,
      mailLogLogger,
    );
  } catch (error) {
    // No provider request is made if the atomic database reservation is unavailable.
    await finishMailLog(db, id, "failed", mailLogLogger);
    console.error("mail delivery blocked before provider call", error instanceof Error ? error.message : "unknown error");
    return "blocked";
  }

  if (reservation === "capped") return "capped";
  if (reservation !== "reserved") return "blocked";

  const outcome = await send(to, subject, html);
  const status = deliveryStatus(outcome);
  const finalized = await finishMailLog(db, id, status, mailLogLogger);
  // A failed finalization leaves the row pending; it remains a reserved slot.
  return finalDeliveryStatus(status, finalized);
}

interface Prof { id: string; name: string | null; alert_email: string; target_exams: string[] | null; email_alerts: boolean; email_digest: boolean }

async function recipients(): Promise<Prof[]> {
  const { data } = await sb.from("profiles").select("id,name,alert_email,target_exams,email_alerts,email_digest")
    .not("alert_email", "is", null).limit(2000);
  return (data ?? []) as Prof[];
}

Deno.serve(async (req) => {
  if (req.headers.get("x-apexia-key") !== KEY || !KEY) return new Response("forbidden", { status: 403 });
  const body = await req.json().catch(() => ({}));
  const mode = String(body.mode ?? "instant");
  let sent = 0, skipped = 0;

  if (mode === "test") {
    const to = String(body.to ?? "");
    if (!to.includes("@")) return new Response("bad to", { status: 400 });
    const m = gold("✅ Apexia Email Lifeline is LIVE", `<h1 style="font-size:19px;color:#4A2C14">Your exam-alert lifeline is switched on 🎉</h1><p style="font-size:15px;line-height:1.55">This test email proves Apexia can now reach students the moment a notification, admit card, result or deadline drops for their target exams — plus one calm morning digest. Built for West Bengal aspirants, free.</p><p><a href="${SITE}/daily" style="background:#FFC400;color:#4A2C14;font-weight:900;padding:12px 20px;border-radius:12px;text-decoration:none">See today's Live Board →</a></p>`);
    const result = await deliverWithLog("test", to, m.subject, m.htmlContent, "test:" + crypto.randomUUID());
    if (result === "capped") return Response.json({ ok: false, sent: 0, status: result, note: "daily cap reached" });
    if (result === "blocked") return Response.json({ ok: false, sent: 0, status: result, note: "mail reservation unavailable" }, { status: 503 });
    const ok = result === "sent";
    return Response.json({ ok, sent: ok ? 1 : 0, status: result });
  }

  const profs = await recipients();

  if (mode === "instant") {
    // Items published in the last 2 days on the official Live layer.
    const { data: items } = await sb.from("feed_items")
      .select("id,title,item_type,apply_last,exam_date,source_url,created_at")
      .eq("status", "published").gte("created_at", new Date(Date.now() - 2 * 864e5).toISOString())
      .order("created_at", { ascending: false }).limit(40);
    for (const it of items ?? []) {
      const title = String(it.title ?? "");
      for (const p of profs) {
        if (!p.email_alerts || !p.alert_email) { skipped++; continue; }
        const match = (p.target_exams ?? []).some((slug) => slugWords(slug).some((w) => title.toLowerCase().includes(w)));
        if (!match) { skipped++; continue; }
        const ref = `instant:${it.id}:${p.id}`;
        const safeTitle = escapeHtml(title);
        const safeItemType = escapeHtml(it.item_type ?? "Notification");
        const safeSourceHref = escapeHtml(safeHttpsUrl(it.source_url, SITE + "/daily"));
        const dl = it.apply_last ? `<p style="font-size:15px"><strong>⏰ Last date to apply: ${escapeHtml(String(it.apply_last).slice(0, 10))}</strong></p>` : "";
        const m = gold(`🚨 ${safeMailSubject(title)}`, `<h1 style="font-size:18px;color:#4A2C14">${safeTitle}</h1><p style="font-size:15px;line-height:1.55">Apexia’s official-source engine just published this for one of YOUR target exams (${safeItemType}).${dl}</p><p><a href="${safeSourceHref}" style="background:#FFC400;color:#4A2C14;font-weight:900;padding:12px 20px;border-radius:12px;text-decoration:none">Open source notice →</a> &nbsp;<a href="${SITE}/daily" style="color:#92400E;font-weight:bold">Live Board</a></p>`);
        const result = await deliverWithLog("instant", p.alert_email, m.subject, m.htmlContent, ref);
        if (result === "capped") return Response.json({ ok: true, mode, sent, skipped, note: "daily cap reached" });
        if (result === "blocked") return Response.json({ ok: false, mode, sent, skipped, note: "mail reservation unavailable" }, { status: 503 });
        if (result === "sent") sent++;
        else skipped++;
      }
    }
    return Response.json({ ok: true, mode, sent, skipped });
  }

  if (mode === "digest") {
    const today = new Date().toISOString().slice(0, 10);
    const { data: fresh } = await sb.from("feed_items").select("title,item_type,apply_last")
      .eq("status", "published").gte("created_at", new Date(Date.now() - 864e5).toISOString()).limit(15);
    const { data: closing } = await sb.from("feed_items").select("title,apply_last")
      .eq("status", "published").not("apply_last", "is", null)
      .gte("apply_last", today).lte("apply_last", new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10)).limit(10);
    const li = (arr: { title: string; apply_last?: string }[] | null, empty: string) =>
      arr?.length ? `<ul style="font-size:14px;line-height:1.6;padding-left:18px">${arr.map((x) => `<li>${escapeHtml(x.title)}${x.apply_last ? ` — <strong>last date ${escapeHtml(String(x.apply_last).slice(0, 10))}</strong>` : ""}</li>`).join("")}</ul>` : `<p style="font-size:14px">${escapeHtml(empty)}</p>`;
      arr?.length ? `<ul style="font-size:14px;line-height:1.6;padding-left:18px">${arr.map((x) => `<li>${x.title}${x.apply_last ? ` — <strong>last date ${String(x.apply_last).slice(0, 10)}</strong>` : ""}</li>`).join("")}</ul>` : `<p style="font-size:14px">${empty}</p>`;
    for (const p of profs) {
      if (!p.email_digest || !p.alert_email) { skipped++; continue; }
      const ref = `digest:${today}:${p.id}`;
      const greetingName = escapeHtml(p.name?.split(" ")[0] ?? "Aspirant");
      const m = gold(`📰 Your Apexia morning — ${today}`,
        `<h1 style="font-size:18px;color:#4A2C14">Namaskar ${greetingName}! Your 2-minute morning brief ☀️</h1>
         <h3 style="color:#92400E;margin-bottom:4px">🚨 Closing within 7 days</h3>${li(closing, "Nothing closing this week for published items — breathe easy.")}
         <h3 style="color:#92400E;margin-bottom:4px">✨ New in the last 24 hours</h3>${li(fresh, "No new official items since yesterday — your streak day! Use it for revision.")}
         <p><a href="${SITE}/daily" style="background:#FFC400;color:#4A2C14;font-weight:900;padding:12px 20px;border-radius:12px;text-decoration:none">Open today's Live Board →</a></p>`);
      const result = await deliverWithLog("digest", p.alert_email, m.subject, m.htmlContent, ref);
      if (result === "capped") return Response.json({ ok: true, mode, sent, skipped, note: "daily cap reached" });
      if (result === "blocked") return Response.json({ ok: false, mode, sent, skipped, note: "mail reservation unavailable" }, { status: 503 });
      if (result === "sent") sent++;
      else skipped++;
    }
    return Response.json({ ok: true, mode, sent, skipped });
  }

  return new Response("unknown mode", { status: 400 });
});
