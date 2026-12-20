/**
 * Central plats för annonser, affiliate och senare klippkort.
 * Klistra in riktiga id:n och URL:er här när de finns.
 * Tomma fält visar en diskret platshållare — ingen köpknapp och ingen "kommer snart".
 */

/** Sätt till true först när Stripe-klippkort faktiskt går att köpa. */
export const ENABLE_PAID_CLUES = false;

/** Sätt till true först när ett betalt återställningsköp faktiskt ska synas. */
export const ENABLE_PAID_RESET = false;

export const ADSENSE = {
  /** t.ex. "ca-pub-xxxxxxxxxxxxxxxx" */
  clientId: "ca-pub-3728781994519127",
  /** t.ex. "1234567890". Tomt tills Google godkänner sajten och en annonsenhet finns. */
  slotId: "",
};

/** Google Analytics 4. Samma id laddas i index.html innan gtag.js. */
export const GA_MEASUREMENT_ID = "G-6Y4V1PQ1X6";

export const AFFILIATE = {
  heading: "Veckans deckartips",
  disclosure: "Annonslänk",
  storytelUrl: "",
  nextoryUrl: "",
  liveItUrl: "",
  /** Visas när minst en URL är ifylld. */
  blurb: "Vill du ha mer mysterium efter helgens fall? Här är veckans deckartips.",
};

export function adsenseConfigured(): boolean {
  return Boolean(ADSENSE.clientId.trim() && ADSENSE.slotId.trim());
}

export function affiliateLinks(): { label: string; href: string }[] {
  return [
    { label: "Storytel", href: AFFILIATE.storytelUrl.trim() },
    { label: "Nextory", href: AFFILIATE.nextoryUrl.trim() },
    { label: "Live it", href: AFFILIATE.liveItUrl.trim() },
  ].filter((item) => item.href.length > 0);
}
