import { canClaimExistingStatus, parseSentCount } from "./lifecycle.ts";

export interface MailLogResult {
  data: { id?: string; status?: unknown } | null;
  error: { code?: string; message?: string } | null;
}

interface MailLogQuery {
  insert(values: Record<string, unknown>): MailLogQuery;
  update(values: Record<string, unknown>): MailLogQuery;
  select(columns: string): MailLogQuery;
  eq(column: string, value: string): MailLogQuery;
  maybeSingle(): Promise<MailLogResult>;
}

export interface MailLogClient {
  from(table: string): MailLogQuery;
}

export type MailLogLogger = (message: string, detail: string) => void;

export async function claimMailLog(
  db: MailLogClient,
  kind: "instant" | "digest" | "test",
  to: string,
  subject: string,
  ref: string,
  log: MailLogLogger = () => {},
): Promise<string | null> {
  const inserted = await db.from("mail_log")
    .insert({ kind, to_email: to, subject, ref_key: ref, status: "pending" })
    .select("id").maybeSingle();

  if (!inserted.error) return inserted.data?.id ?? null;
  if (inserted.error.code !== "23505") {
    log("mail_log claim insert failed", inserted.error.code ?? inserted.error.message ?? "unknown");
    return null;
  }

  const existing = await db.from("mail_log").select("status").eq("ref_key", ref).maybeSingle();
  if (existing.error) {
    log("mail_log existing-state lookup failed", existing.error.code ?? existing.error.message ?? "unknown");
    return null;
  }
  if (!existing.data || !canClaimExistingStatus(existing.data.status)) return null;

  // The status predicate makes the failed -> pending transition a single-winner claim.
  const retried = await db.from("mail_log").update({ status: "pending" })
    .eq("ref_key", ref).eq("status", "failed").select("id").maybeSingle();

  if (retried.error) {
    log("mail_log retry claim failed", retried.error.code ?? retried.error.message ?? "unknown");
    return null;
  }
  return retried.data?.id ?? null;
}

export async function finishMailLog(
  db: MailLogClient,
  id: string,
  status: "sent" | "failed" | "unknown",
  log: MailLogLogger = () => {},
): Promise<boolean> {
  const result = await db.from("mail_log").update({ status })
    .eq("id", id).eq("status", "pending").select("id").maybeSingle();

  if (result.error || !result.data?.id) {
    log("mail_log finalization failed", result.error?.code ?? result.error?.message ?? "NO_PENDING_ROW");
    return false;
  }
  return true;
}

interface MailCountResult {
  count: number | null;
  error: { code?: string; message?: string } | null;
}

interface MailCountQuery extends PromiseLike<MailCountResult> {
  select(columns: string, options: { count: "exact"; head: true }): MailCountQuery;
  in(column: string, values: string[]): MailCountQuery;
  gte(column: string, value: string): MailCountQuery;
  lt(column: string, value: string): MailCountQuery;
}

export interface MailCountClient {
  from(table: string): MailCountQuery;
}

export async function countReservedMailSlots(
  db: MailCountClient,
  dayStart: string,
  dayEnd: string,
): Promise<number> {
  const { count, error } = await db.from("mail_log")
    .select("id", { count: "exact", head: true })
    .in("status", ["sent", "pending", "unknown"])
    .gte("created_at", dayStart)
    .lt("created_at", dayEnd);

  if (error) throw new Error("mail_log daily count failed: " + (error.code ?? error.message ?? "unknown"));
  return parseSentCount(count);
}
