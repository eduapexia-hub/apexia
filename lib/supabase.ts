/* Apexia × Supabase — wiring scaffold (Step 6).
   Activates automatically when these env vars exist (owner-held keys, see Vault):
     NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY  (browser-safe)
     SUPABASE_SECRET_KEY (server-only, NEVER in browser code)
   Without env vars the app runs in full "device mode": all progress/history is stored
   in localStorage and merges into the account after first login. Nothing ever breaks. */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;
export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key);
  return client;
}
export const supabaseConfigured = () => getSupabase() !== null;
