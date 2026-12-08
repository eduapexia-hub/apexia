/* Apexia Live Bridge — STEP 14. Admin Studio ⇄ Supabase live data bridge.
   RULES:
   - The browser only ever holds the PUBLISHABLE key (public by design); all real
     security is Postgres RLS. SECRET key is never in this file or any browser code.
   - Reads: public (RLS allows published rows). Writes: attempted with whatever
     session the owner has (magic-link login upgrades anon → owner role).
   - Every function returns an honest typed result — the Admin desk shows exactly
     what the database accepted or rejected. Device seed data is ALWAYS the
     fallback, so the site can never break if the database is unreachable.
   - Lock-down migration: supabase/step14_bridge_policies.sql (owner-only writes). */
import { getSupabase } from "@/lib/supabase";
import { defaultSettings, type SiteSettings } from "@/lib/site";
import { exams } from "@/lib/exams";
import { examFamilies } from "@/lib/data";

export const SETTINGS_KEY = "apex-v1";

export type BridgeResult<T = unknown> = { ok: boolean; data?: T; error?: string };
const errMsg = (e: unknown) => (e instanceof Error ? e.message : typeof e === "object" && e && "message" in e ? String((e as { message: unknown }).message) : String(e));

/* ---------------- Site settings ---------------- */
let liveCache: Promise<SiteSettings | null> | null = null;
export function fetchLiveSettings(force = false): Promise<SiteSettings | null> {
  if (!force && liveCache) return liveCache;
  liveCache = (async () => {
    try {
      const sb = getSupabase(); if (!sb) return null;
      const { data, error } = await sb.from("site_settings").select("value, updated_at").eq("key", SETTINGS_KEY).maybeSingle();
      if (error || !data?.value) return null;
      return { ...defaultSettings, ...(data.value as Partial<SiteSettings>) };
    } catch { return null; }
  })();
  return liveCache;
}
export async function liveSettingsUpdatedAt(): Promise<string | null> {
  try {
    const sb = getSupabase(); if (!sb) return null;
    const { data } = await sb.from("site_settings").select("updated_at").eq("key", SETTINGS_KEY).maybeSingle();
    return (data?.updated_at as string) ?? null;
  } catch { return null; }
}
export async function publishSettings(s: SiteSettings): Promise<BridgeResult> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const { error } = await sb.from("site_settings").upsert({ key: SETTINGS_KEY, value: s, updated_at: new Date().toISOString() }, { onConflict: "key" });
    if (error) return { ok: false, error: errMsg(error) };
    liveCache = null;
    void logAudit("publish_settings", "site_settings", SETTINGS_KEY, { themeId: s.themeId, premiumOn: s.premiumOn });
    return { ok: true };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

/* ---------------- Plans ---------------- */
export type LivePlan = { id: string; name: string; months: number; price: number; enabled: boolean; sort: number };
export async function fetchLivePlans(): Promise<BridgeResult<LivePlan[]>> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const { data, error } = await sb.from("plans").select("*").order("sort");
    if (error) return { ok: false, error: errMsg(error) };
    return { ok: true, data: (data ?? []) as LivePlan[] };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}
export async function publishPlans(s: SiteSettings): Promise<BridgeResult> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const rows: LivePlan[] = s.plans.map((p, i) => ({ id: p.id, name: p.name, months: p.months, price: p.price, enabled: p.on, sort: i + 1 }));
    const { error } = await sb.from("plans").upsert(rows, { onConflict: "id" });
    if (error) return { ok: false, error: errMsg(error) };
    void logAudit("publish_plans", "plans", "all", { count: rows.length });
    return { ok: true, data: rows };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

/* ---------------- Diagnostics ---------------- */
export type TableHealth = { table: string; readable: boolean; rows: number | null; error?: string };
const CONTENT_TABLES = ["exam_families", "exams", "subjects", "chapters", "lessons", "questions", "tests", "notifications_posts", "current_affairs", "plans", "site_settings", "audit_logs"] as const;
export async function probeTables(): Promise<TableHealth[]> {
  const sb = getSupabase(); if (!sb) return CONTENT_TABLES.map((table) => ({ table, readable: false, rows: null, error: "no client" }));
  return Promise.all(CONTENT_TABLES.map(async (table) => {
    try {
      const { count, error } = await sb.from(table).select("*", { count: "exact", head: true });
      return error ? { table, readable: false, rows: null, error: errMsg(error) } : { table, readable: true, rows: count ?? 0 };
    } catch (e) { return { table, readable: false, rows: null, error: errMsg(e) }; }
  }));
}
/** Honest write test: upserts a throwaway probe row, then deletes it. */
export async function probeWrite(): Promise<BridgeResult> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const key = "bridge-probe";
    const up = await sb.from("site_settings").upsert({ key, value: { probe: true, at: new Date().toISOString() } }, { onConflict: "key" });
    if (up.error) return { ok: false, error: errMsg(up.error) };
    const del = await sb.from("site_settings").delete().eq("key", key);
    if (del.error) return { ok: false, error: `write OK but cleanup failed: ${errMsg(del.error)}` };
    return { ok: true };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

/* ---------------- Exam catalogue sync ---------------- */
export async function pushExamCatalogue(): Promise<BridgeResult<{ families: number; exams: number }>> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const famRows = examFamilies.map((f, i) => ({ slug: f.slug, title_en: f.title, title_bn: f.titleBn, icon: f.icon, sort: i + 1 }));
    const fUp = await sb.from("exam_families").upsert(famRows, { onConflict: "slug" });
    if (fUp.error) return { ok: false, error: `families: ${errMsg(fUp.error)}` };
    const { data: fams, error: fErr } = await sb.from("exam_families").select("id, slug");
    if (fErr || !fams) return { ok: false, error: `families read-back: ${errMsg(fErr)}` };
    const famId = new Map(fams.map((f) => [f.slug as string, f.id as string]));
    const examRows = exams.map((e) => ({
      slug: e.slug, family_id: famId.get(e.family) ?? null, name_en: e.name, name_bn: e.nameBn,
      body: e.body, qualification: e.qualification, exam_type: e.type, in_short_en: e.inShort, status: "published",
    }));
    const eUp = await sb.from("exams").upsert(examRows, { onConflict: "slug" });
    if (eUp.error) return { ok: false, error: `exams: ${errMsg(eUp.error)}` };
    void logAudit("push_exam_catalogue", "exams", "catalogue", { families: famRows.length, exams: examRows.length });
    return { ok: true, data: { families: famRows.length, exams: examRows.length } };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

/* ---------------- Owner session & audit ---------------- */
export async function getOwnerSession(): Promise<{ email: string | null; role: string | null }> {
  try {
    const sb = getSupabase(); if (!sb) return { email: null, role: null };
    const { data } = await sb.auth.getSession();
    const user = data.session?.user; if (!user) return { email: null, role: null };
    let role: string | null = null;
    const prof = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle();
    if (!prof.error && prof.data) role = (prof.data.role as string) ?? null;
    return { email: user.email ?? null, role };
  } catch { return { email: null, role: null }; }
}
export async function sendOwnerMagicLink(email: string): Promise<BridgeResult> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/admin` } });
    return error ? { ok: false, error: errMsg(error) } : { ok: true };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}
export async function ownerSignOut(): Promise<void> { try { await getSupabase()?.auth.signOut(); } catch {} }
export async function logAudit(action: string, entity: string, entityId: string, detail?: Record<string, unknown>): Promise<void> {
  try {
    const sb = getSupabase(); if (!sb) return;
    const { data } = await sb.auth.getSession();
    await sb.from("audit_logs").insert({ actor: data.session?.user.id ?? null, action, entity, entity_id: entityId, detail: detail ?? null });
  } catch { /* audit is best-effort; never blocks the owner's work */ }
}

/* ---------------- Content CRUD (STEP 15 — Admin Content Editors) ----------------
   Every write goes through the owner's signed-in session; Postgres RLS
   (owner-write policies, Step 14) is the real gatekeeper. These helpers only
   transport + report honestly. Public site reads published rows only. */
export type DbRow = Record<string, unknown> & { id?: string };

export async function dbList(table: string, opts: { select?: string; eq?: [string, unknown]; order?: string; limit?: number } = {}): Promise<BridgeResult<DbRow[]>> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    let q = sb.from(table).select(opts.select ?? "*");
    if (opts.eq) q = q.eq(opts.eq[0], opts.eq[1] as never);
    if (opts.order) q = q.order(opts.order);
    if (opts.limit) q = q.limit(opts.limit);
    const { data, error } = await q;
    if (error) return { ok: false, error: errMsg(error) };
    return { ok: true, data: (data ?? []) as unknown as DbRow[] };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}
export async function dbInsert(table: string, row: DbRow): Promise<BridgeResult<DbRow>> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const clean = Object.fromEntries(Object.entries(row).filter(([k, v]) => k !== "id" && v !== undefined));
    const { data, error } = await sb.from(table).insert(clean).select().single();
    if (error) return { ok: false, error: errMsg(error) };
    void logAudit("insert", table, String((data as DbRow)?.id ?? ""), {});
    return { ok: true, data: data as DbRow };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}
export async function dbUpdate(table: string, id: string, row: DbRow): Promise<BridgeResult<DbRow>> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const clean = Object.fromEntries(Object.entries(row).filter(([k, v]) => k !== "id" && v !== undefined));
    const { data, error } = await sb.from(table).update(clean).eq("id", id).select().single();
    if (error) return { ok: false, error: errMsg(error) };
    void logAudit("update", table, id, {});
    return { ok: true, data: data as DbRow };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}
export async function dbDelete(table: string, id: string): Promise<BridgeResult> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const { error } = await sb.from(table).delete().eq("id", id);
    if (error) return { ok: false, error: errMsg(error) };
    void logAudit("delete", table, id, {});
    return { ok: true };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}
/* STEP 28 — Secure resource uploads. Files go to Supabase Storage bucket
   'resources' using the OWNER'S signed-in session only (RLS on storage.objects
   rejects everyone else). The browser never sees any secret key — the public
   publishable key + owner session + Postgres/Storage RLS is the whole design. */
export type ResourceRow = { id?: string; title: string; description?: string | null; file_url: string; storage_path?: string | null; file_kind: string; subject?: string | null; exam_slug?: string | null; is_premium: boolean; status: string; created_at?: string };
export async function uploadResourceFile(file: File): Promise<BridgeResult<{ path: string; url: string }>> {
  try {
    const sb = getSupabase(); if (!sb) return { ok: false, error: "Supabase client unavailable." };
    const safe = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(-80);
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safe}`;
    const { error } = await sb.storage.from("resources").upload(path, file, { contentType: file.type, upsert: false });
    if (error) return { ok: false, error: errMsg(error) };
    const { data } = sb.storage.from("resources").getPublicUrl(path);
    return { ok: true, data: { path, url: data.publicUrl } };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}
export async function deleteResourceFile(path: string): Promise<BridgeResult<null>> {
  const sb = getSupabase();
  if (!sb) return { ok: false, error: "Database/storage client unavailable." };
  try {
    const { error } = await sb.storage.from("resources").remove([path]);
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: null };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Unknown storage cleanup failure." };
  }
}
export async function fetchPublishedResources(): Promise<ResourceRow[]> {
  const rows = await dbPublishedStrict("resources", { order: "created_at", limit: 60 });
  return (rows as unknown as ResourceRow[]).slice().reverse();
}

/** Public (signed-out safe) read of published rows — used by the live site strips. */
export async function dbPublished(table: string, opts: { order?: string; limit?: number } = {}): Promise<DbRow[]> {
  const r = await dbList(table, { eq: ["status", "published"], order: opts.order, limit: opts.limit ?? 50 });
  return r.ok ? (r.data ?? []) : [];
}

/** Strict public read for UI surfaces that must distinguish empty from unavailable. */
export async function dbPublishedStrict(table: string, opts: { order?: string; limit?: number } = {}): Promise<DbRow[]> {
  const r = await dbList(table, { eq: ["status", "published"], order: opts.order, limit: opts.limit ?? 50 });
  if (!r.ok) throw new Error(r.error ?? `Published ${table} data is unavailable`);
  return r.data ?? [];
}
