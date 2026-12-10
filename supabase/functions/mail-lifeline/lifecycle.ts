export type MailDeliveryStatus = "pending" | "sent" | "failed";

export function deliveryStatus(providerAccepted: boolean): "sent" | "failed" {
  return providerAccepted ? "sent" : "failed";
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
