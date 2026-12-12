// Read-only B2G-9.3 anonymous Jobs Data API probe.
// Sends the publishable key only as an API key; no Authorization bearer token.
// Every successful GET is constrained to limit=0 and must return an empty array.
// No table row bodies or response values are requested, printed, or retained.
import { readFileSync } from "node:fs";

const supabaseSource = readFileSync(new URL("../../lib/supabase.ts", import.meta.url), "utf8");
const readStringConstant = (name) => {
  const match = supabaseSource.match(new RegExp(`const ${name} = "([^"]+)";`));
  return match?.[1] ?? "";
};
const baseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || readStringConstant("URL_FALLBACK")).replace(/\\/+$/, "");
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || readStringConstant("KEY_FALLBACK");

if (!baseUrl || !publishableKey) {
  console.error("BLOCKED: Supabase URL/publishable key configuration was not found; no request sent.");
  process.exit(2);
}

const anonHeaders = {
  apikey: publishableKey,
  "Accept-Profile": "jobs",
  Accept: "application/json",
  "Cache-Control": "no-store",
};

const results = [];
async function probe({ name, path, method = "GET", headers = {}, body, expectStatus = [200], requireEmptyArray = true }) {
  let response;
  try {
    response = await fetch(new URL(path, baseUrl), {
      method,
      headers: { ...anonHeaders, ...headers },
      body,
      signal: AbortSignal.timeout(12000),
    });
  } catch (error) {
    const code = error?.cause?.code || error?.name || "network-error";
    results.push({ name, status: "BLOCKED", detail: String(code) });
    return;
  }

  if (!expectStatus.includes(response.status)) {
    results.push({ name, status: "UNEXPECTED", http: response.status });
    return;
  }

  if (requireEmptyArray) {
    let payload;
    try { payload = await response.json(); } catch {
      results.push({ name, status: "UNEXPECTED", http: response.status, detail: "non-JSON or empty response" });
      return;
    }
    if (!Array.isArray(payload) || payload.length !== 0) {
      // Never log returned values. This assertion fails closed if a route returns rows.
      results.push({ name, status: "UNEXPECTED", http: response.status, detail: "expected an empty array; response values withheld" });
      return;
    }
  }

  results.push({ name, status: "OBSERVED", http: response.status });
}

await probe({
  name: "jobs.job_sources — anonymous table privilege (zero rows)",
  path: "/rest/v1/job_sources?select=host&limit=0",
});
await probe({
  name: "jobs.job_sources — operational-column projection (zero rows)",
  path: "/rest/v1/job_sources?select=watch_urls,parser,egress,diag_conclusion,diag_at,diag_detail&limit=0",
});
await probe({
  name: "jobs.job_notices — published-notice table privilege (zero rows)",
  path: "/rest/v1/job_notices?select=host&limit=0",
});
await probe({
  name: "jobs.job_notices — payload/signature projection (zero rows)",
  path: "/rest/v1/job_notices?select=memo,payload,signature,source_file,stage&limit=0",
});
await probe({
  name: "jobs.jobs_live_version — anonymous table privilege (zero rows)",
  path: "/rest/v1/jobs_live_version?select=version&limit=0",
});
await probe({
  name: "jobs.authority_public — contact/notes projection (zero rows)",
  path: "/rest/v1/authority_public?select=contact,notes&limit=0",
});
await probe({
  name: "jobs.source_public — watch/parser projection (zero rows)",
  path: "/rest/v1/source_public?select=watch_urls,parser&limit=0",
});
await probe({
  name: "jobs.notice_public — memo projection (zero rows)",
  path: "/rest/v1/notice_public?select=memo&limit=0",
});
await probe({
  name: "jobs.search — anonymous RPC reachability (unique no-match query)",
  method: "POST",
  path: "/rest/v1/rpc/search",
  headers: { "Content-Profile": "jobs", "Content-Type": "application/json" },
  body: JSON.stringify({ q: "__apexia_b2g93_session471_zero_result_3c82f1a9__" }),
});
await probe({
  name: "jobs.watch_config — negative control (should deny anon SELECT)",
  path: "/rest/v1/watch_config?select=authority_slug&limit=0",
  expectStatus: [401, 403],
  requireEmptyArray: false,
});

for (const item of results) {
  const detail = item.detail ? `; ${item.detail}` : "";
  console.log(`${item.status}: ${item.name}${item.http ? ` (HTTP ${item.http})` : ""}${detail}`);
}

const blocked = results.filter((x) => x.status === "BLOCKED");
const unexpected = results.filter((x) => x.status === "UNEXPECTED");
if (blocked.length || unexpected.length) {
  console.error(`Probe incomplete: ${blocked.length} network-blocked and ${unexpected.length} unexpected result(s). No response values were printed.`);
  process.exitCode = 1;
} else {
  const observedExposure = results.filter((x) => x.status === "OBSERVED" && x.http === 200).length;
  console.log(`Probe completed: ${observedExposure} anonymous routes/projections returned HTTP 200 with zero rows; the negative control was denied. This records reachability, not a security pass.`);
}
