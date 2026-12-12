/* Apexia × Supabase browser client.
   The only browser credential accepted here is the modern Supabase Publishable key.
   Never put a Supabase Secret key or service_role key in this file or any NEXT_PUBLIC_* variable.
   When configuration is absent, database-backed features fail closed while local study tools remain available. */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
const SUPABASE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

function hasValidBrowserConfig(): boolean {
  if (!SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_")) return false;
  try {
    const parsed = new URL(SUPABASE_URL);
    return parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".supabase.co") &&
      parsed.username === "" &&
      parsed.password === "";
  } catch {
    return false;
  }
}

const configured = hasValidBrowserConfig();
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!configured) return null;
  if (!client) client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  return client;
}

export const supabaseConfigured = (): boolean => configured;
