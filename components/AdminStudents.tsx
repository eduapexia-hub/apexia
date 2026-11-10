"use client";
/* 👥 Students register (Step 532) — the owner's full member list.
   Reads public.profiles (owner-read policy: is_owner_admin). Shows who
   registered, their target exams, category, qualification, alert email,
   district (self-chosen, optional) + approximate signup city/region from IP
   (coarse only — no GPS, no device fingerprinting). CSV export for analysis. */
import { useEffect, useMemo, useState } from "react";
import { getSupabase } from "@/lib/supabase";

interface Row {
  id: string; name: string | null; alert_email: string | null; target_exams: string[] | null;
  target_exam: string | null; applicant_category: string | null; qualification: string | null;
  lang: string | null; district: string | null; signup_city: string | null; signup_region: string | null;
  email_alerts: boolean | null; email_digest: boolean | null; created_at: string; last_seen_at: string | null; role: string | null;
}

const fmtD = (s?: string | null) => (s ? new Date(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—");

export default function AdminStudents() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [pushN, setPushN] = useState<number | null>(null);

  useEffect(() => {
    let on = true;
    (async () => {
      const sb = getSupabase();
      if (!sb) { setErr("Supabase unavailable."); return; }
      const { data, error } = await sb.from("profiles")
        .select("id,name,alert_email,target_exams,target_exam,applicant_category,qualification,lang,district,signup_city,signup_region,email_alerts,email_digest,created_at,last_seen_at,role")
        .order("created_at", { ascending: false }).limit(1000);
      if (!on) return;
      if (error) setErr(error.message + " — (sign in as owner to view the register)");
      else setRows((data ?? []) as Row[]);
      try {
        const { data: c } = await (sb as unknown as { rpc: (f: string) => Promise<{ data: unknown }> }).rpc("push_sub_count");
        if (on && typeof c === "number") setPushN(c);
      } catch { /* counter optional */ }
    })();
    return () => { on = false; };
  }, []);

  const shown = useMemo(() => (rows ?? []).filter((r) =>
    !q || `${r.name ?? ""} ${r.alert_email ?? ""} ${r.district ?? ""} ${r.signup_city ?? ""} ${(r.target_exams ?? []).join(" ")}`.toLowerCase().includes(q.toLowerCase())), [rows, q]);
  const withEmail = (rows ?? []).filter((r) => r.alert_email).length;
  const districts = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of rows ?? []) { const d = r.district || r.signup_city; if (d) m.set(d, (m.get(d) ?? 0) + 1); }
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [rows]);

  const csv = () => {
    const head = "name,email,targets,category,qualification,district,city,region,joined,last_seen\n";
    const body = shown.map((r) => [r.name ?? "", r.alert_email ?? "", (r.target_exams ?? [r.target_exam]).filter(Boolean).join("|"), r.applicant_category ?? "", r.qualification ?? "", r.district ?? "", r.signup_city ?? "", r.signup_region ?? "", fmtD(r.created_at), fmtD(r.last_seen_at)].map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([head + body], { type: "text/csv" }));
    a.download = "apexia-students.csv"; a.click(); URL.revokeObjectURL(a.href);
  };

  if (err) return <p className="card-gold mt-6 p-5 font-bold text-[#9A3412]">👥 {err}</p>;
  if (rows === null) return <p className="mt-6 font-black text-[var(--color-cocoa)]">Opening the Students register…</p>;

  return (
    <section className="mt-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[["👥 Registered Students", rows.length], ["📬 With Email Alerts", withEmail], ["🔔 Push Subscribers", pushN ?? "—"], ["🗺️ Districts Covered", new Set(rows.map((r) => r.district || r.signup_city).filter(Boolean)).size]].map(([t, v]) => (
          <div key={t as string} className="card-gold p-4 text-center"><p className="text-[.72rem] font-black tracking-wide text-[var(--color-toffee)]">{t}</p><p className="mt-1 text-3xl font-black text-[var(--color-cocoa)]">{v}</p></div>
        ))}
      </div>
      {districts.length > 0 && <p className="mt-3 font-bold text-[var(--color-copper)]">📍 Top areas: {districts.map(([d, n]) => `${d} (${n})`).join(" · ")}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔍 Search name, email, district, exam…" className="min-w-[220px] flex-1 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)] focus:border-[var(--color-gold)]" />
        <button onClick={csv} className="btn-gold !min-h-[48px] !px-4 !text-[.88rem]">⬇ Export CSV ({shown.length})</button>
      </div>
      <p className="mt-2 text-[.8rem] font-semibold text-[var(--color-toffee)]">Location = district the student picked (optional) + approximate city from signup IP. Coarse only — we never use GPS or track anyone. Use it to decide where district-level coverage matters most.</p>
      <div className="mt-3 space-y-2">
        {shown.map((r) => (
          <article key={r.id} className="card-gold flex flex-wrap items-center gap-3 p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] font-black text-[var(--color-cocoa)]">{(r.name ?? "?").charAt(0).toUpperCase()}</span>
            <span className="min-w-[180px] flex-1">
              <span className="block font-black text-[var(--color-cocoa)]">{r.name ?? "Unnamed"} {r.role && r.role !== "student" && <span className="chip !text-[.62rem]">{r.role.toUpperCase()}</span>}</span>
              <span className="text-[.78rem] font-bold text-[var(--color-toffee)]">{r.alert_email ?? "no alert email"} · joined {fmtD(r.created_at)} · last seen {fmtD(r.last_seen_at)}</span>
            </span>
            <span className="chip !text-[.68rem]">🎯 {(r.target_exams?.length ? r.target_exams : [r.target_exam]).filter(Boolean).slice(0, 3).join(", ") || "—"}</span>
            <span className="chip !text-[.68rem]">{r.applicant_category ?? "General"} · {r.qualification ?? "—"}</span>
            <span className="chip !text-[.68rem]">📍 {r.district || r.signup_city || "—"}{r.signup_region ? `, ${r.signup_region}` : ""}</span>
            <span className={`rounded-full px-2.5 py-1 text-[.66rem] font-black text-white ${r.email_alerts ? "bg-[#65A30D]" : "bg-[#A16207]"}`}>{r.email_alerts ? "📬 alerts on" : "alerts off"}</span>
          </article>
        ))}
        {!shown.length && <p className="card-gold p-5 font-bold">No students match. New registrations appear here the moment a student completes onboarding while signed in.</p>}
      </div>
    </section>
  );
}
