import type { Currency } from "@/types/database";

export function formatPrice(
  amountKes: number | null | undefined,
  amountUsd: number | null | undefined,
  currency: Currency
): string {
  const value = currency === "KES" ? amountKes : amountUsd;
  if (value === null || value === undefined) {
    return "On Request";
  }

  if (currency === "KES") {
    return `KES ${Math.round(value).toLocaleString("en-KE")}`;
  }

  return `$${Math.round(value).toLocaleString("en-US")}`;
}
