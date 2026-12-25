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

  // TV-styrning (#4 karta & tidslinje)
  "tv.controlsLabel": "TV-styrning",
  "tv.connected": "TV ansluten",
  "tv.disconnected": "TV frånkopplad",
  "tv.view.tavla": "TV: tavla",
  "tv.view.karta": "TV: karta & tidslinje",
  "tv.view.misstankta": "TV: misstänkta",
  "tv.view.tidslinje": "TV: tidslinje",

  // Visuell karta & klockslagslinje (#4)
  "map.kicker": "Områdeskarta & klockslagslinje",
  "map.discoveredCount": "{shown} av {total} platser upptäckta",
  "map.hiddenHint": "Fler platser tänds upp när ni hittar nya bevis",
  "map.allDiscovered": "Alla kartplatser upptäckta",
  "map.compassNorth": "N",
  "map.empty": "Ingen områdeskarta är kopplad till det här fallet ännu.",
  "map.legend.crime": "Brottsplats",
  "map.legend.camera": "Kamera / övervakning",
  "map.legend.mast": "Mobilmast / spår",
  "map.legend.ferry": "Färja / kaj",
  "map.legend.landmark": "Plats / alibi",
  "map.legend.hideout": "Gömställe / beslag",
  "map.mode.walk": "Gång",
  "map.mode.car": "Bil",
  "map.mode.ferry": "Färja / båt",
  "map.mode.train": "Tåg",
  "map.mode.cablecar": "Linbana / skoter",
  "map.timelineKicker": "Klockslagslinje",
  "map.timelineSpan": "{start} – {end}",
  "map.timelineEmpty": "Inga klockslag registrerade ännu — granska loggar, kvitton och förhör för att tända upp tidslinjen.",
  "map.timelineConflict": "Överlapp / alibikoll",
  "map.timelineConflictCount": "{count} tidskonflikter markerade",
  "map.timelinePrior": "Tidigare händelser",
  "map.timelineUnverified": "Overifierad",
  "map.pinDetailClose": "Stäng",
  "map.mobileToggleShow": "Visa karta & klockslagslinje",
  "map.mobileToggleHide": "Dölj karta & klockslagslinje",
  "map.routesCount": "{count} restider",
} as const;

export type TranslationKey = keyof typeof sv;
