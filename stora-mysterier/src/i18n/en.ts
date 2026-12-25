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

  // TV remote controls (#4 map & timeline)
  "tv.controlsLabel": "TV controls",
  "tv.connected": "TV connected",
  "tv.disconnected": "TV disconnected",
  "tv.view.tavla": "TV: board",
  "tv.view.karta": "TV: map & timeline",
  "tv.view.misstankta": "TV: suspects",
  "tv.view.tidslinje": "TV: timeline",

  // Visual area map & clock timeline (#4)
  "map.kicker": "Area map & clock timeline",
  "map.discoveredCount": "{shown} of {total} locations discovered",
  "map.hiddenHint": "More pins light up as you uncover new evidence",
  "map.allDiscovered": "All map locations discovered",
  "map.compassNorth": "N",
  "map.empty": "No area map is linked to this case yet.",
  "map.legend.crime": "Crime scene",
  "map.legend.camera": "Camera / CCTV",
  "map.legend.mast": "Cell tower / trace",
  "map.legend.ferry": "Ferry / pier",
  "map.legend.landmark": "Landmark / alibi",
  "map.legend.hideout": "Hideout / seizure",
  "map.mode.walk": "Walk",
  "map.mode.car": "Drive",
  "map.mode.ferry": "Ferry / boat",
  "map.mode.train": "Train",
  "map.mode.cablecar": "Cable car / sled",
  "map.timelineKicker": "Clock timeline",
  "map.timelineSpan": "{start} – {end}",
  "map.timelineEmpty": "No timestamps recorded yet — inspect logs, receipts, and testimonies to light up the timeline.",
  "map.timelineConflict": "Overlap / alibi check",
  "map.timelineConflictCount": "{count} time overlaps flagged",
  "map.timelinePrior": "Earlier events",
  "map.timelineUnverified": "Unverified",
  "map.pinDetailClose": "Close",
  "map.mobileToggleShow": "Show map & clock timeline",
  "map.mobileToggleHide": "Hide map & clock timeline",
  "map.routesCount": "{count} travel times",
};
