export const sv = {
  // Demo / Smakprov — startsida
  "demo.kicker": "Gratis smakprov · 10–15 min",
  "demo.title": "Nyckeln vid Vaxholms kaj",
  "demo.subtitle":
    "Testa hela spelupplevelsen gratis — utan spelkod och utan betalning. Mobil + TV-synk, anslagstavla med röda trådar, upplästa förhör och dramatisk upplösning.",
  "demo.meta": "1–4 mobiler · 2 etapper · 3 misstänkta · 0 kr",
  "demo.nameLabel": "Ditt namn (valfritt)",
  "demo.namePlaceholder": "Detektiv",
  "demo.cta": "Prova gratis (10 min)",
  "demo.starting": "Skapar provrum…",
  "demo.errorStart": "Kunde inte starta smakprovet just nu. Försök igen om en stund.",
  "demo.defaultPlayerName": "Detektiv",

  // Demo-banner i aktivt rum (mobil & TV)
  "demo.bannerBadge": "Gratis smakprov",
  "demo.bannerText":
    "Ni spelar det kostnadsfria 10-minuters smakprovet (rumskod {code}). Fler spelare kan ansluta med koden och ni kan koppla in /tv precis som i ett helt fall.",
  "demo.bannerCta": "Se hela Aktmapp 01 (129 kr)",
  "demo.tvBadge": "GRATIS SMAKPROV · {code}",

  // Konverteringskort efter avslutat smakprov (mobil & TV)
  "demo.ctaKicker": "Gillade ni smakprovet?",
  "demo.ctaTitle": "Fortsätt kvällen med hela Aktmapp 01",
  "demo.ctaBody":
    "Mysteriet vid Grisslehamns färjeläge ger er en hel deckarkväll (90–150 min) med 5 misstänkta, 30+ bevis, 5 etapper, röstförhör och full TV-upplösning — 129 kr, engångsköp utan prenumeration.",
  "demo.ctaButton": "Köp Aktmapp 01 — 129 kr",
  "demo.ctaSecondary": "Tillbaka till katalogen",
  "demo.tvCtaKicker": "Redo för en hel deckarkväll?",
  "demo.tvCtaTitle": "Fortsätt med Aktmapp 01 — Mysteriet vid Grisslehamns färjeläge",
  "demo.tvCtaBody": "90–150 min · 5 misstänkta · 5 etapper · 129 kr engångsköp på spela.veckansfall.se",
  "demo.tvCtaHint": "Öppna köpknappen på mobilen eller gå till spela.veckansfall.se",

  // Delade UI-nycklar för kommande etapper (#4 karta/tidslinje, #6 förhandsvisning, #2 full EN)
  "common.brand": "Veckans Fall",
  "common.appTitle": "Stora Mysterier",
  "common.backToCatalog": "Tillbaka till startsidan",
  "common.openTv": "Öppna TV-vyn",
  "common.leave": "Lämna",
  "common.free": "Gratis",
} as const;

export type TranslationKey = keyof typeof sv;
