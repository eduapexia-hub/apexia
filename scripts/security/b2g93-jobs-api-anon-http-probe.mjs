// Read-only B2G-9.3 anonymous Jobs Data API probe.
// Sends the publishable key only as an API key; no Authorization bearer token.
// Relation checks use HEAD + limit=0: they validate reachability without returning row bodies.
// The search RPC uses a unique no-match value; its response must be an empty array.
// Do not fall back to source-committed credentials: the owner rotated/deleted the previous key.
// The probe must use explicit GitHub repository Variables so a stale key cannot masquerade as configured.
const baseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

let validBaseUrl = false;
try {
  const parsed = new URL(baseUrl);
  validBaseUrl = parsed.protocol === "https:" && parsed.hostname.endsWith(".supabase.co");
} catch {
  validBaseUrl = false;
}

if (!validBaseUrl || !publishableKey.startsWith("sb_publishable_")) {
  console.error("BLOCKED: Configure NEXT_PUBLIC_SUPABASE_URL and a current sb_publishable_ key as GitHub Actions repository Variables; no request sent.");
  process.exit(2);
}

const anonHeaders = {
  apikey: publishableKey,
  "Accept-Profile": "jobs",
  Accept: "application/json",
  "Cache-Control": "no-store",
};

const results = [];
async function probe({ name, path, method = "HEAD", headers = {}, body, expectStatus = [200], requireEmptyArray = false }) {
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
      results.push({ name, status: "UNEXPECTED", http: response.status, detail: "non-JSON or empty RPC response" });
      return;
    }
    if (!Array.isArray(payload) || payload.length !== 0) {
      // Never log returned values. This assertion fails closed if the no-match RPC returns rows.
      results.push({ name, status: "UNEXPECTED", http: response.status, detail: "expected an empty array; response values withheld" });
      return;
    }
  }

  results.push({ name, status: "OBSERVED", http: response.status });
}

await probe({
  name: "jobs.job_sources — anonymous table privilege (HEAD, zero rows)",
  path: "/rest/v1/job_sources?select=host&limit=0",
});
await probe({
  name: "jobs.job_sources — operational-column projection (HEAD, zero rows)",
  path: "/rest/v1/job_sources?select=watch_urls,parser,egress,diag_conclusion,diag_at,diag_detail&limit=0",
});
await probe({
  name: "jobs.job_notices — published-notice table privilege (HEAD, zero rows)",
  path: "/rest/v1/job_notices?select=host&limit=0",
});
await probe({
  name: "jobs.job_notices — payload/signature projection (HEAD, zero rows)",
  path: "/rest/v1/job_notices?select=memo,payload,signature,source_file,stage&limit=0",
});
await probe({
  name: "jobs.jobs_live_version — anonymous table privilege (HEAD, zero rows)",
  path: "/rest/v1/jobs_live_version?select=version&limit=0",
});
await probe({
  name: "jobs.authority_public — contact/notes projection (HEAD, zero rows)",
  path: "/rest/v1/authority_public?select=contact,notes&limit=0",
});
await probe({
  name: "jobs.source_public — watch/parser projection (HEAD, zero rows)",
  path: "/rest/v1/source_public?select=watch_urls,parser&limit=0",
});
await probe({
  name: "jobs.notice_public — memo projection (HEAD, zero rows)",
  path: "/rest/v1/notice_public?select=memo&limit=0",
});
await probe({
  name: "jobs.search — anonymous RPC reachability (unique no-match query)",
  method: "POST",
  path: "/rest/v1/rpc/search",
  headers: { "Content-Profile": "jobs", "Content-Type": "application/json" },
  body: JSON.stringify({ q: "__apexia_b2g93_session471_zero_result_3c82f1a9__" }),
  requireEmptyArray: true,
});
await probe({
  name: "jobs.watch_config — negative control (should deny anon SELECT)",
  path: "/rest/v1/watch_config?select=authority_slug&limit=0",
  expectStatus: [401, 403],
});

for (const item of results) {
  const detail = item.detail ? "; " + item.detail : "";
  console.log(item.status + ": " + item.name + (item.http ? " (HTTP " + item.http + ")" : "") + detail);
}

const blocked = results.filter((x) => x.status === "BLOCKED");
const unexpected = results.filter((x) => x.status === "UNEXPECTED");
if (blocked.length || unexpected.length) {
  console.error("Probe incomplete: " + blocked.length + " network-blocked and " + unexpected.length + " unexpected result(s). No response values were printed.");
  process.exitCode = 1;
} else {
  const observedExposure = results.filter((x) => x.status === "OBSERVED" && x.http === 200).length;
  console.log("Probe completed: " + observedExposure + " anonymous routes/projections returned HTTP 200 without returning relation rows; the negative control was denied. This records reachability, not a security pass.");
}
