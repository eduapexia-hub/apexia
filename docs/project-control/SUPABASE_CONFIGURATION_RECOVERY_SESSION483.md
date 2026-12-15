# M5 Supabase configuration recovery — owner action required (Session 483)

**Status:** BLOCKED on secure configuration; no secrets are requested in chat.

The changed PR #32 source no longer contains a committed Supabase URL/key fallback. The application browser client requires:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` with the current modern `sb_publishable_` prefix.

The anonymous Jobs API workflow reads those exact names from GitHub repository Variables and the script exits before making a request when either is missing or invalid. The latest workflow log confirmed the variables were missing and **no HTTP request was sent**.

## Owner configuration steps

1. In Supabase Dashboard → Project Settings → API Keys, create a new modern Publishable key. Do not use a Secret key in browser/client configuration.
2. In GitHub → repository Settings → Secrets and variables → Actions → Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://grpljrehqhauydoxvgwx.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = the newly created `sb_publishable_` value.
3. Add the same URL and modern publishable key to the Cloudflare Pages project's public build/runtime environment variables for the production environment.
4. In Supabase Dashboard → Edge Functions → Secrets, securely configure the required server-only values:
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `APEXIA_FEED_KEY`
   - `BREVO_API_KEY`

Never paste any of these values into ChatGPT, source code, `.env.example`, screenshots, or GitHub public logs. A Supabase service-role/secret key must never be prefixed with `NEXT_PUBLIC_`.

Until the current variables and secrets are installed:
- local study-profile functionality remains local;
- Supabase login, admin/database-backed routes and anonymous API probe cannot be considered operational;
- no Brevo mail or push is sent;
- no production deployment/function change occurs.

After configuration, the next senior can verify only the intended safe public-key/API probe and exact candidate CI. Production schema/ACL/RPC and function deployment remain independently approval-gated.
