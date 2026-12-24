// Standardadress för spelarlänkar i mejl och delningstexter.
// Kan överstyras med miljövariabeln PUBLIC_APP_URL (t.ex. tillbaka till
// https://stora-mysterier.svenjanson.workers.dev). Lokala adresser
// (localhost/127.0.0.1) behåller alltid förfrågans egen origin så att
// utveckling och tester fungerar oförändrat.

export const DEFAULT_PUBLIC_APP_URL = "https://spela.veckansfall.se";

export function resolvePublicAppOrigin(requestOrigin: string, configured?: string | null): string {
  const override = configured?.trim().replace(/\/+$/, "");
  if (override) {
    try {
      return new URL(override).origin;
    } catch {
      // Ogiltigt värde ignoreras; fortsätt med standardlogiken.
    }
  }
  try {
    const u = new URL(requestOrigin);
    if (u.hostname === "localhost" || u.hostname === "127.0.0.1" || u.hostname === "[::1]") {
      return u.origin;
    }
  } catch {
    // Faller igenom till standardadressen.
  }
  return DEFAULT_PUBLIC_APP_URL;
}
