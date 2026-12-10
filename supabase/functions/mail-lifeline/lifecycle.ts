export type MailDeliveryStatus = "pending" | "sent" | "failed" | "unknown";

export type ProviderOutcome =
  | { kind: "response"; ok: boolean; status: number }
  | { kind: "transport_error" };

export function deliveryStatus(outcome: ProviderOutcome): "sent" | "failed" | "unknown" {
  if (outcome.kind === "transport_error") return "unknown";
  if (outcome.ok) return "sent";

  // A timeout/conflict/early-data response or server error may follow provider-side
  // acceptance. Quarantine those outcomes; never make them automatically retryable.
  if (outcome.status >= 400 && outcome.status < 500 && ![408, 409, 425].includes(outcome.status)) {
    return "failed";
  }
  return "unknown";
}

export function canClaimExistingStatus(status: unknown): boolean {
  return status === "failed";
}

export function parseSentCount(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    throw new Error("mail_sent_today returned an invalid count");
  }
  return value;
}

export function hasDailyCapacity(sentToday: number, dailyCap: number): boolean {
  return Number.isFinite(sentToday) && Number.isFinite(dailyCap) && sentToday >= 0 && dailyCap > 0 && sentToday < dailyCap;
}

export function finalDeliveryStatus(
  providerStatus: "sent" | "failed" | "unknown",
  finalized: boolean,
): "sent" | "failed" | "unknown" {
  return finalized ? providerStatus : "unknown";
}
