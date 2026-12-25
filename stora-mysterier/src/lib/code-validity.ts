/**
 * Betalda spelkoder (Stripe-köp och presentkort) är giltiga för spelstart i 90 dagar
 * från köpdatum. När spelet väl har startats gäller den vanliga 7-dagarsregeln från start,
 * så ingen blir utelåst mitt i ett pågående eller avslutat fall.
 *
 * OBS: kolumnen case_codes.expires_at används redan för rummets 7-dagarsgräns efter start
 * (skrivs över av saveCodeFromRoom). Startgiltigheten lagras därför i en egen kolumn,
 * case_codes.start_expires_at. NULL = äldre kod eller kod utan startgräns.
 */
export const CODE_VALIDITY_DAYS = 90;

export const CODE_VALIDITY_MS = CODE_VALIDITY_DAYS * 24 * 60 * 60 * 1000;

export function computeStartExpiresAt(createdAt: Date | string): string {
  const base = typeof createdAt === "string" ? new Date(createdAt) : createdAt;
  return new Date(base.getTime() + CODE_VALIDITY_MS).toISOString();
}

/** Sant när en ännu inte startad kod har passerat sin startgiltighet. */
export function isStartExpired(
  record: { status: string; roomId: string | null; startExpiresAt?: string | null },
  now: Date = new Date(),
): boolean {
  if (!record.startExpiresAt) return false;
  if (record.roomId || record.status !== "unused") return false;
  const limit = new Date(record.startExpiresAt).getTime();
  return Number.isFinite(limit) && now.getTime() > limit;
}

/** YYYY-MM-DD i svensk tid (Europe/Stockholm). */
export function formatExpiryDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export const START_EXPIRED_MESSAGES = {
  sv: "Spelkoden har gått ut (gällde i 90 dagar från köpdatum).",
  en: "This game code has expired (valid for 90 days from purchase).",
} as const;
