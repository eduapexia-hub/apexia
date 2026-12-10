// Read-only B2G-9.3 anonymous Jobs Data API probe.
// Sends no Authorization bearer token (anon role only), returns no table rows,
// and never prints response bodies or the public API key.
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
};

const results = [];
async function probe({ name, method = "HEAD", path, headers = {}, body, expectStatus = [200], requireEmptyArray = false, reportCount = false }) {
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
      results.push({ name, status: "UNEXPECTED", http: response.status, detail: "non-JSON response" });
      return;
    }
    if (!Array.isArray(payload) || payload.length !== 0) {
      results.push({ name, status: "UNEXPECTED", http: response.status, detail: "expected an empty result; response values withheld" });
      return;
    }
  }

  let count;
  if (reportCount) {
    const range = response.headers.get("content-range") || "";
    const match = range.match(/\\/(\\d+|\\*)$/);
    if (match && match[1] !== "*") count = Number(match[1]);
  }
  results.push({ name, status: "OBSERVED", http: response.status, ...(count === undefined ? {} : { visibleRowCount: count }) });
}

const countHeaders = { Prefer: "count=exact", Range: "0-0" };
await probe({
  name: "jobs.job_sources — anonymous base-table row reachability",
  path: "/rest/v1/job_sources?select=host",
  headers: countHeaders,
  reportCount: true,
});
await probe({
  name: "jobs.job_sources — operational-column projection (zero rows)",
  path: "/rest/v1/job_sources?select=watch_urls,parser,egress,diag_conclusion,diag_at,diag_detail&limit=0",
});
await probe({
  name: "jobs.job_notices — published-row reachability",
  path: "/rest/v1/job_notices?select=host",
  headers: countHeaders,
  reportCount: true,
});
await probe({
  name: "jobs.job_notices — payload/signature projection (zero rows)",
  path: "/rest/v1/job_notices?select=memo,payload,signature,source_file,stage&limit=0",
});
await probe({
  name: "jobs.jobs_live_version — anonymous base-table reachability",
  path: "/rest/v1/jobs_live_version?select=version",
  headers: countHeaders,
  reportCount: true,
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
  name: "jobs.search — anonymous RPC invocation (unique no-match query)",
  method: "POST",
  path: "/rest/v1/rpc/search",
  headers: { "Content-Profile": "jobs", "Content-Type": "application/json" },
  body: JSON.stringify({ q: "__apexia_b2g93_session470_no_match_7f3e91c4__" }),
  requireEmptyArray: true,
});
await probe({
  name: "jobs.watch_config — negative control (should deny anon SELECT)",
  path: "/rest/v1/watch_config?select=authority_slug&limit=0",
  expectStatus: [401, 403],
});

for (const item of results) {
  const suffix = item.visibleRowCount === undefined ? "" : `; visible rows reported by PostgREST: ${item.visibleRowCount}`;
  const detail = item.detail ? `; ${item.detail}` : "";
  console.log(`${item.status}: ${item.name}${item.http ? ` (HTTP ${item.http})` : ""}${suffix}${detail}`);
}

const blocked = results.filter((x) => x.status === "BLOCKED");
const unexpected = results.filter((x) => x.status === "UNEXPECTED");
if (blocked.length || unexpected.length) {
  console.error(`Probe incomplete: ${blocked.length} network-blocked and ${unexpected.length} unexpected result(s). No response rows were printed.`);
  process.exitCode = 1;
} else {
  const observedExposure = results.filter((x) => x.status === "OBSERVED" && x.http === 200).length;
  console.log(`Probe completed: ${observedExposure} anonymous routes/field projections returned HTTP 200; the negative control was denied. This records exposure; it is not a security pass.`);
}
