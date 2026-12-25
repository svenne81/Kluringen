import type { TranslationKey } from "./sv";

export const en: Record<TranslationKey, string> = {
  // Demo / Free taster — landing page
  "demo.kicker": "Free taster · 10–15 min",
  "demo.title": "The Key at Vaxholm Quay",
  "demo.subtitle":
    "Try the full experience for free — no game code and no payment required. Mobile + TV sync, corkboard with red strings, voiced testimonies, and dramatic resolution.",
  "demo.meta": "1–4 phones · 2 stages · 3 suspects · Free",
  "demo.nameLabel": "Your name (optional)",
  "demo.namePlaceholder": "Detective",
  "demo.cta": "Try free (10 min)",
  "demo.starting": "Creating demo room…",
  "demo.errorStart": "Could not start the free demo right now. Please try again in a moment.",
  "demo.defaultPlayerName": "Detective",

  // Demo banner in active room (mobile & TV)
  "demo.bannerBadge": "Free demo",
  "demo.bannerText":
    "You are playing the free 10-minute demo (room code {code}). More players can join with this code and you can pair /tv just like a full case.",
  "demo.bannerCta": "See full Case File 01 (129 SEK)",
  "demo.tvBadge": "FREE DEMO · {code}",

  // Post-demo conversion card (mobile & TV)
  "demo.ctaKicker": "Enjoyed the taster?",
  "demo.ctaTitle": "Continue the evening with full Case File 01",
  "demo.ctaBody":
    "The Grisslehamn Ferry Terminal Mystery delivers a full mystery night (90–150 min) with 5 suspects, 30+ exhibits, 5 stages, voiced interrogations, and full TV resolution — 129 SEK one-time purchase, no subscription.",
  "demo.ctaButton": "Buy Case File 01 — 129 SEK",
  "demo.ctaSecondary": "Back to catalog",
  "demo.tvCtaKicker": "Ready for a full mystery night?",
  "demo.tvCtaTitle": "Continue with Case File 01 — The Grisslehamn Ferry Terminal Mystery",
  "demo.tvCtaBody": "90–150 min · 5 suspects · 5 stages · 129 SEK one-time purchase at spela.veckansfall.se",
  "demo.tvCtaHint": "Tap the purchase button on your phone or visit spela.veckansfall.se",

  // Shared UI keys ready for upcoming milestones (#4 map/timeline, #6 showcase, #2 full EN)
  "common.brand": "Veckans Fall",
  "common.appTitle": "Stora Mysterier",
  "common.backToCatalog": "Back to home",
  "common.openTv": "Open TV view",
  "common.leave": "Leave",
  "common.free": "Free",
};
