import { claimMailLog, finishMailLog, type MailLogClient } from "./mail-log.ts";

interface Row { id: string; kind: string; to_email: string; subject: string; ref_key: string; status: string }
interface Query {
  insert(values: Record<string, unknown>): Query;
  update(values: Record<string, unknown>): Query;
  select(columns: string): Query;
  eq(column: string, value: string): Query;
  maybeSingle(): Promise<{ data: { id?: string; status?: unknown } | null; error: { code?: string; message?: string } | null }>;
}

class FakeMailLogClient implements MailLogClient {
  row: Row | null = null;
  nextId = 1;
  failInsert: { code: string; message: string } | null = null;
  failUpdate: { code: string; message: string } | null = null;
  failSelect: { code: string; message: string } | null = null;

  from(_table: string): Query {
    let operation: "insert" | "update" | "select" = "select";
    let values: Record<string, unknown> = {};
    let columns = "";
    const filters: Record<string, string> = {};
    const query: Query = {
      insert: (next) => { operation = "insert"; values = next; return query; },
      update: (next) => { operation = "update"; values = next; return query; },
      select: (next) => { columns = next; return query; },
      eq: (key, value) => { filters[key] = value; return query; },
      maybeSingle: async () => {
        if (operation === "insert") {
          if (this.failInsert) return { data: null, error: this.failInsert };
          if (this.row) return { data: null, error: { code: "23505", message: "duplicate ref_key" } };
          this.row = {
            id: String(this.nextId++),
            kind: String(values.kind),
            to_email: String(values.to_email),
            subject: String(values.subject),
            ref_key: String(values.ref_key),
            status: String(values.status),
          };
          return { data: { id: this.row.id }, error: null };
        }
        if (operation === "update" && this.failUpdate) return { data: null, error: this.failUpdate };
        if (operation === "select" && this.failSelect) return { data: null, error: this.failSelect };
        if (!this.row || Object.entries(filters).some(([key, value]) => String(this.row?.[key as keyof Row]) !== value)) {
          return { data: null, error: null };
        }
        if (operation === "update") Object.assign(this.row, values);
        return { data: columns === "status" ? { status: this.row.status } : { id: this.row.id }, error: null };
      },
    };
    return query;
  }
}

function equal(actual: unknown, expected: unknown, message: string): void {
  if (actual !== expected) throw new Error(message + ": expected " + expected + ", received " + actual);
}

function fixture(status?: string): FakeMailLogClient {
  const db = new FakeMailLogClient();
  if (status) db.row = { id: "existing-1", kind: "instant", to_email: "student@example.test", subject: "Alert", ref_key: "instant:item:user", status };
  return db;
}

const args = ["instant", "student@example.test", "Alert", "instant:item:user"] as const;

Deno.test("new mail log is inserted as pending and returns its id", async () => {
  const db = fixture();
  const id = await claimMailLog(db, ...args);
  equal(id, "1", "new claim id");
  equal(db.row?.status, "pending", "new claim state");
});

Deno.test("unique collision does not retry an already sent row", async () => {
  const db = fixture("sent");
  const id = await claimMailLog(db, ...args);
  equal(id, null, "sent row must not be claimed");
  equal(db.row?.status, "sent", "sent state remains unchanged");
});

Deno.test("unique collision does not retry a pending row", async () => {
  const db = fixture("pending");
  const id = await claimMailLog(db, ...args);
  equal(id, null, "pending row must not be claimed");
  equal(db.row?.status, "pending", "pending state remains unchanged");
});

Deno.test("duplicate-state lookup errors fail closed and are logged", async () => {
  const db = fixture("failed");
  db.failSelect = { code: "08006", message: "connection lost" };
  const messages: string[] = [];
  const id = await claimMailLog(db, ...args, (_message, detail) => messages.push(detail));
  equal(id, null, "lookup error must not claim row");
  equal(db.row?.status, "failed", "failed state remains unchanged");
  equal(messages.length, 1, "lookup error is logged");
});

Deno.test("conditional retry update errors fail closed", async () => {
  const db = fixture("failed");
  db.failUpdate = { code: "42501", message: "permission denied" };
  const messages: string[] = [];
  const id = await claimMailLog(db, ...args, (_message, detail) => messages.push(detail));
  equal(id, null, "retry update error returns no claim");
  equal(db.row?.status, "failed", "row remains failed after failed claim");
  equal(messages.length, 1, "retry update error is logged");
});

Deno.test("failed row can be conditionally claimed and moved to pending", async () => {
  const db = fixture("failed");
  const id = await claimMailLog(db, ...args);
  equal(id, "existing-1", "failed row id");
  equal(db.row?.status, "pending", "failed row moves to pending");
});

Deno.test("concurrent failed-row retry claims have a single winner", async () => {
  const db = fixture("failed");
  const results = await Promise.all([claimMailLog(db, ...args), claimMailLog(db, ...args)]);
  equal(results.filter(Boolean).length, 1, "exactly one retry claim succeeds");
  equal(db.row?.status, "pending", "winning retry owns pending state");
});

Deno.test("non-unique insert error fails closed without a retry", async () => {
  const db = fixture();
  db.failInsert = { code: "42501", message: "permission denied" };
  const messages: string[] = [];
  const id = await claimMailLog(db, ...args, (_message, detail) => messages.push(detail));
  equal(id, null, "failed insert returns no claim");
  equal(messages.length, 1, "insert failure is logged");
});

Deno.test("finalization only updates a pending row", async () => {
  const db = fixture("pending");
  equal(await finishMailLog(db, "existing-1", "sent"), true, "pending row finalizes");
  equal(db.row?.status, "sent", "row becomes sent");
  equal(await finishMailLog(db, "existing-1", "failed"), false, "non-pending row cannot be overwritten");
  equal(db.row?.status, "sent", "sent row remains sent");
});

Deno.test("ambiguous provider outcomes finalize to unknown and are never retried", async () => {
  const db = fixture("pending");
  equal(await finishMailLog(db, "existing-1", "unknown"), true, "unknown outcome is finalized");
  equal(db.row?.status, "unknown", "row is quarantined");
  equal(await claimMailLog(db, ...args), null, "unknown outcome is not retryable");
  equal(db.row?.status, "unknown", "quarantined state remains unchanged");
});

Deno.test("finalization database errors are surfaced and return false", async () => {
  const db = fixture("pending");
  db.failUpdate = { code: "08006", message: "connection lost" };
  const messages: string[] = [];
  equal(await finishMailLog(db, "existing-1", "sent", (_message, detail) => messages.push(detail)), false, "update error result");
  equal(db.row?.status, "pending", "failed finalization leaves pending row");
  equal(messages.length, 1, "finalization failure is logged");
});

Deno.test("missing pending row is not reported as finalized", async () => {
  const db = fixture();
  equal(await finishMailLog(db, "missing-id", "failed"), false, "missing row result");
});
