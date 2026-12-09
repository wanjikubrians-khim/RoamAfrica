"use client";

import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatPrice } from "@/lib/currency";

interface PriceDisplayProps {
  priceKes: number | null | undefined;
  priceUsd: number | null | undefined;
  originalPriceKes?: number | null;
  originalPriceUsd?: number | null;
  className?: string;
}

export function PriceDisplay({
  priceKes,
  priceUsd,
  originalPriceKes,
  originalPriceUsd,
  className = "",
}: PriceDisplayProps) {
  const { currency } = useCurrency();
  const formatted = formatPrice(priceKes, priceUsd, currency);
  const hasOriginal =
    (currency === "KES" && originalPriceKes) ||
    (currency === "USD" && originalPriceUsd);

  return (
    <span className={className}>
      {hasOriginal && (
        <span className="mr-2 text-xs font-normal text-slate-warm line-through">
          {formatPrice(originalPriceKes, originalPriceUsd, currency)}
        </span>
      )}
      <span>{formatted}</span>
    </span>
  );
}
