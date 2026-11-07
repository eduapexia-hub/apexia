/* Apexia × Supabase client.
   NEXT_PUBLIC_* values are browser-safe BY DESIGN (Supabase Publishable key);
   all real security is enforced by Postgres Row-Level Security (schema.sql).
   The SECRET key is NEVER present in this file or any browser code. */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL_FALLBACK = "https://grpljrehqhauydoxvgwx.supabase.co";
const KEY_FALLBACK = "sb_publishable_EG0F5204d1wKZrw-hka1DA_u6Qf0p1T"; // publishable (anon) — safe to ship in browser

let client: SupabaseClient | null = null;
export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || URL_FALLBACK;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || KEY_FALLBACK;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key);
  return client;
}
export const supabaseConfigured = () => true;
