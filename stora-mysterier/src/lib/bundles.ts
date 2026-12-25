// Spelpaket för Stora Mysterier (client + worker safe, no DOM deps).
// 2 fall för 240 kr / €22 / $24 · 3 fall för 300 kr / €28 / $30.
// Priserna räknas alltid fram på servern – klienten skickar aldrig något pris.

import type { CheckoutCurrency } from "./currency";

export type BundleSize = 2 | 3;

export const BUNDLE_SIZES: readonly BundleSize[] = [2, 3];

/** Paketpriser i valutans minsta enhet (öre / cent). */
export const BUNDLE_AMOUNTS: Record<BundleSize, Record<CheckoutCurrency, number>> = {
  2: { sek: 24000, eur: 2200, usd: 2400 },
  3: { sek: 30000, eur: 2800, usd: 3000 },
};

export function isBundleSize(value: unknown): value is BundleSize {
  return value === 2 || value === 3;
}

export function bundleAmount(size: BundleSize, currency: CheckoutCurrency): number {
  return BUNDLE_AMOUNTS[size][currency];
}

/** Besparing jämfört med att köpa fallen styckvis (i minsta enhet). */
export function bundleSavings(size: BundleSize, currency: CheckoutCurrency, singleAmount: number): number {
  return Math.max(0, size * singleAmount - BUNDLE_AMOUNTS[size][currency]);
}

export interface BundleOffer {
  size: BundleSize;
  amounts: Record<CheckoutCurrency, number>;
  /** Paketet visas bara när minst så här många fall är publicerade. */
  available: boolean;
}

export function listBundleOffers(publishedCount: number): BundleOffer[] {
  return BUNDLE_SIZES.map((size) => ({
    size,
    amounts: { ...BUNDLE_AMOUNTS[size] },
    available: publishedCount >= size,
  }));
}

export function formatBundlePrice(size: BundleSize, locale: "sv" | "en", currency: CheckoutCurrency): string {
  const amount = BUNDLE_AMOUNTS[size][currency] / 100;
  if (locale !== "en" || currency === "sek") return amount + " kr";
  if (currency === "eur") return "€" + amount;
  return "$" + amount;
}
