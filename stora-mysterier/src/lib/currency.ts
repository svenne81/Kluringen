// Shared checkout currency rules for Stora Mysterier (client + worker safe, no DOM deps).

export type CheckoutCurrency = "sek" | "eur" | "usd";
/** Currencies a player can pick in English mode. */
export type EnglishCurrency = "eur" | "usd";

export const CHECKOUT_CURRENCIES: readonly CheckoutCurrency[] = ["sek", "eur", "usd"];

/** Amounts in the currency's minor unit (öre / cents). */
export const CHECKOUT_AMOUNTS: Record<CheckoutCurrency, number> = {
  sek: 12900,
  eur: 1200,
  usd: 1300,
};

export const CURRENCY_STORAGE_KEY = "vf-stora-currency";
/** Default choice in English mode (American English launch). */
export const DEFAULT_ENGLISH_CURRENCY: EnglishCurrency = "usd";

export function isCheckoutCurrency(value: unknown): value is CheckoutCurrency {
  return typeof value === "string" && (CHECKOUT_CURRENCIES as readonly string[]).includes(value);
}

export function normalizeEnglishCurrency(value: unknown): EnglishCurrency {
  const v = typeof value === "string" ? value.toLowerCase() : "";
  return v === "eur" || v === "usd" ? v : DEFAULT_ENGLISH_CURRENCY;
}

export function formatCurrencyAmount(currency: CheckoutCurrency): string {
  if (currency === "usd") return "$13";
  if (currency === "eur") return "€12";
  return "129 kr";
}
