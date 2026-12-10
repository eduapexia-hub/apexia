export type MailDeliveryStatus = "pending" | "sent" | "failed";

export function deliveryStatus(providerAccepted: boolean): "sent" | "failed" {
  return providerAccepted ? "sent" : "failed";
}

export function canClaimExistingStatus(status: string): boolean {
  return status === "failed";
}

export function hasDailyCapacity(sentToday: number, dailyCap: number): boolean {
  return Number.isFinite(sentToday) && Number.isFinite(dailyCap) && sentToday >= 0 && dailyCap > 0 && sentToday < dailyCap;
}
