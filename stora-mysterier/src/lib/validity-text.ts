import { CODE_VALIDITY_DAYS, formatExpiryDate } from "./code-validity";

export type EmailLocale = "sv" | "en";

/**
 * Rad om 90 dagars startgiltighet, eller tom sträng för koder utan startgräns.
 * Mejlen är i övrigt på svenska, så raden visas tvåspråkigt (svenska + engelska) med köparens språk först.
 */
export function validityLine(expiresAt: string | null | undefined, locale: EmailLocale): string {
  if (!expiresAt) return "";
  const date = formatExpiryDate(expiresAt);
  if (!date) return "";
  const sv = "Giltig i " + CODE_VALIDITY_DAYS + " dagar för spelstart – giltig t.o.m. " + date + ".";
  const en = "Valid for " + CODE_VALIDITY_DAYS + " days to start playing – valid until " + date + ".";
  return locale === "en" ? en + " / " + sv : sv + " / " + en;
}
