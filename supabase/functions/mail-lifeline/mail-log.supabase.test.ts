import { createClient } from "npm:@supabase/supabase-js@2.109.0";
import { claimMailLog, countReservedMailSlots, finishMailLog, reserveMailDailySlot, type MailCountClient, type MailLogClient, type MailReservationClient } from "./mail-log.ts";

interface RequestRecord { url: URL; method: string; body: unknown }
type Scenario = "insert" | "retry" | "finish" | "count" | "count-invalid" | "reserve" | "reserve-capped" | "reserve-invalid";

function jsonResponse(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json", "Content-Range": "0-0/1" },
  });
}

function clientFor(scenario: Scenario, requests: RequestRecord[]): MailLogClient & MailCountClient & MailReservationClient {
  const fetcher: typeof fetch = async (input, init) => {
    const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url);
    const method = init?.method ?? "GET";
    let body: unknown = null;
    if (typeof init?.body === "string") {
      try { body = JSON.parse(init.body); } catch { body = init.body; }
    }
    requests.push({ url, method, body });

    if (scenario === "insert" && method === "POST") return jsonResponse({ id: "created-1" }, 201);
    if (scenario === "retry" && method === "POST") {
      return jsonResponse({ code: "23505", message: "duplicate key value violates unique constraint", details: "", hint: "" }, 409);
    }
    if (scenario === "retry" && method === "GET") return jsonResponse({ status: "failed" });
    if (scenario === "retry" && method === "PATCH") return jsonResponse({ id: "existing-1" });
    if (scenario === "finish" && method === "PATCH") return jsonResponse({ id: "existing-1" });
    if (scenario === "count" && method === "HEAD") {
      return new Response(null, { status: 200, headers: { "Content-Range": "0-274/275" } });
    }
    if (scenario === "count-invalid" && method === "HEAD") {
      return new Response(null, { status: 200, headers: { "Content-Range": "0-0/*" } });
    }
    if (url.pathname === "/rest/v1/rpc/reserve_mail_daily_slot" && method === "POST") {
      if (scenario === "reserve") return jsonResponse("reserved");
      if (scenario === "reserve-capped") return jsonResponse("capped");
      if (scenario === "reserve-invalid") return jsonResponse("unexpected");
    }
    return jsonResponse({ message: "unexpected mock request", method, path: url.pathname }, 500);
  };

  const supabase = createClient("http://127.0.0.1:54321", "test-publishable-key", {
    global: { fetch: fetcher },
  });
  return supabase as unknown as MailLogClient & MailCountClient & MailReservationClient;
}

function equal(actual: unknown, expected: unknown, message: string): void {
  if (actual !== expected) throw new Error(message + ": expected " + expected + ", received " + actual);
}

Deno.test("Supabase JS insert builder sends pending state and requests the inserted id", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("insert", requests);
  const id = await claimMailLog(db, "instant", "student@example.test", "Alert", "instant:item:user");

  equal(id, "created-1", "inserted row id");
  equal(requests.length, 1, "request count");
  equal(requests[0].method, "POST", "insert method");
  equal(requests[0].url.pathname, "/rest/v1/mail_log", "insert endpoint");
  equal(requests[0].url.searchParams.get("select"), "id", "insert projection");
  equal((requests[0].body as Record<string, unknown>).status, "pending", "insert status");
  equal((requests[0].body as Record<string, unknown>).ref_key, "instant:item:user", "dedupe key");
});

Deno.test("Supabase JS duplicate retry uses exact ref and failed-state predicates", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("retry", requests);
  const id = await claimMailLog(db, "instant", "student@example.test", "Alert", "instant:item:user");

  equal(id, "existing-1", "retried row id");
  equal(requests.length, 3, "insert, lookup and conditional update count");
  equal(requests[0].method, "POST", "initial insert method");
  equal(requests[1].method, "GET", "existing state lookup method");
  equal(requests[1].url.searchParams.get("ref_key"), "eq.instant:item:user", "lookup ref filter");
  equal(requests[2].method, "PATCH", "retry claim method");
  equal(requests[2].url.searchParams.get("ref_key"), "eq.instant:item:user", "retry ref filter");
  equal(requests[2].url.searchParams.get("status"), "eq.failed", "retry state filter");
  equal((requests[2].body as Record<string, unknown>).status, "pending", "retry claim state");
});

Deno.test("Supabase JS can persist unknown outcome without making it retryable", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("finish", requests);
  equal(await finishMailLog(db, "existing-1", "unknown"), true, "unknown finalization result");
  equal((requests[0].body as Record<string, unknown>).status, "unknown", "unknown state persisted");
  equal(requests[0].url.searchParams.get("status"), "eq.pending", "unknown finalization still requires pending row");
});

Deno.test("Supabase JS finalization updates only a pending row by id", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("finish", requests);
  equal(await finishMailLog(db, "existing-1", "sent"), true, "finalization result");
  equal(requests.length, 1, "request count");
  equal(requests[0].method, "PATCH", "finalization method");
  equal(requests[0].url.searchParams.get("id"), "eq.existing-1", "row id filter");
  equal(requests[0].url.searchParams.get("status"), "eq.pending", "pending state filter");
  equal((requests[0].body as Record<string, unknown>).status, "sent", "final state");
});

Deno.test("atomic slot RPC reserves one UTC-day mail slot through the database function", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("reserve", requests);
  const state = await reserveMailDailySlot(db, "mail-log-row-1", 275);

  equal(state, "reserved", "reservation result");
  equal(requests.length, 1, "RPC request count");
  equal(requests[0].method, "POST", "RPC method");
  equal(requests[0].url.pathname, "/rest/v1/rpc/reserve_mail_daily_slot", "RPC endpoint");
  equal((requests[0].body as Record<string, unknown>).p_mail_log_id, "mail-log-row-1", "mail log row id");
  equal((requests[0].body as Record<string, unknown>).p_daily_cap, 275, "owner daily cap");
});

Deno.test("atomic slot RPC reports a full daily cap without sending", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("reserve-capped", requests);
  equal(await reserveMailDailySlot(db, "mail-log-row-1", 275), "capped", "cap state");
});

Deno.test("atomic slot RPC rejects unexpected response data", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("reserve-invalid", requests);
  let didThrow = false;
  try { await reserveMailDailySlot(db, "mail-log-row-1", 275); } catch { didThrow = true; }
  equal(didThrow, true, "invalid RPC result must fail closed");
});

Deno.test("daily count uses exact HEAD query over sent, pending and unknown UTC reservations", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("count", requests);
  const count = await countReservedMailSlots(
    db,
    "2026-12-10T00:00:00.000Z",
    "2026-12-11T00:00:00.000Z",
  );

  equal(count, 275, "reserved count");
  equal(requests.length, 1, "count request count");
  equal(requests[0].method, "HEAD", "count uses HEAD");
  equal(requests[0].url.pathname, "/rest/v1/mail_log", "count endpoint");
  equal(requests[0].url.searchParams.get("status"), "in.(sent,pending,unknown)", "count includes possibly accepted states");
  const bounds = requests[0].url.searchParams.getAll("last_attempt_at");
  equal(bounds[0], "gte.2026-12-10T00:00:00.000Z", "UTC day lower bound");
  equal(bounds[1], "lt.2026-12-11T00:00:00.000Z", "UTC day upper bound");
});

Deno.test("missing exact count fails closed", async () => {
  const requests: RequestRecord[] = [];
  const db = clientFor("count-invalid", requests);
  let didThrow = false;
  try {
    await countReservedMailSlots(db, "2026-12-10T00:00:00.000Z", "2026-12-11T00:00:00.000Z");
  } catch {
    didThrow = true;
  }
  equal(didThrow, true, "invalid count must throw");
});
