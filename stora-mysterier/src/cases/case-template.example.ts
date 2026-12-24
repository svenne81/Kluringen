import type { MysteryCase } from "./types";

/**
 * MALL FÖR NYTT FALL I STORA MYSTERIER
 *
 * Kopiera den här filen till t.ex. `src/cases/mitt-fall.ts`, byt ut innehållet
 * och registrera fallet i `src/cases/registry.ts`.
 *
 * Den här mallfilen importeras INTE av produktionsappen och hamnar inte i bygget.
 * Kör alltid `npm run validate-cases && npm test` efter att du skapat ett nytt fall.
 */
export const caseTemplateExample: MysteryCase = {
  // Unikt slug-id (används i koder, rum och ordrar — byt aldrig efter lansering)
  id: "mitt-nya-fall",
  title: "Mysteriet vid ...",
  subtitle: "Aktmapp 02 · Plats",
  location: "Verklig svensk plats",
  duration: "90–150 minuter",
  intro: "Kort introduktion som visas i lobbyn och öppnar utredningen.",
  victim: "Offrets namn (ålder)",
  disclaimer:
    "Alla personer, företag och händelser i det här fallet är påhittade. Geografiska platser är verkliga.",

  // 1. Misstänkta (porträtt i public/portraits/ och ljud i public/audio/testimonies/)
  suspects: [
    {
      id: "misstankt-1",
      name: "Förnamn Efternamn",
      age: 45,
      role: "Roll i berättelsen",
      monogram: "FE",
      accent: "#1b4332",
      portrait: "/portraits/misstankt-1.jpg",
      profile: "Kort bakgrund och koppling till offret.",
      claimedAlibi: "Vad personen påstår sig ha gjort vid tiden för brottet.",
      claims: [
        { id: "m1-alibi", label: "Jag lämnade platsen klockan 21:00." },
      ],
      testimonyAudio: {
        url: "/audio/testimonies/misstankt-1.mp3",
        durationHint: "0:30",
        transcript: "Fullständigt manus för vittnesmålet.",
        voiceDirection: "Röstregi för TTS-generering.",
      },
    },
  ],

  // 2. Bevis (stage: 1 öppnas direkt vid start; stage: 2 öppnas efter etapp 1 osv.)
  evidence: [
    {
      id: "bevis-logg",
      title: "Passerlogg",
      kind: "logg",
      stage: 1,
      summary: "Kort sammanfattning för korktavlan.",
      body: "Fullständig text i beviset.",
      stamp: "BILAGA A",
      source: "Källhänvisning",
    },
    {
      id: "bevis-foto",
      title: "Brottsplatsfoto",
      kind: "foto",
      stage: 1,
      summary: "Foto med en dold ledtråd (procentkoordinater i intervallet 0–100).",
      body: "Beskrivning av fotot.",
      photo: {
        src: "/photos/mitt-fall-brottsplats.jpg",
        alt: "Beskrivande alt-text",
        hiddenClues: [
          { id: "ledtrad-1", label: "Detalj i bilden", x: 50, y: 50, radius: 10 },
        ],
      },
    },
    {
      id: "bevis-motiv",
      title: "Hittat brev",
      kind: "brev",
      stage: 2,
      summary: "Låses upp när etapp 1 är löst.",
      body: "Brevets innehåll som visar motivet.",
    },
  ],

  // 3. Vittnesmål som låses upp vid lyckade förhör
  testimonies: [
    {
      id: "vittne-1",
      suspectId: "misstankt-1",
      title: "Alibit spricker",
      body: "Vad den misstänkte erkänner när bevisen läggs fram.",
      timelineEventId: "tid-1",
    },
  ],

  // 4. Förhörsregler: påstående + exakt beviskombination -> låser upp vittnesmål
  interrogations: [
    {
      id: "forhor-1",
      suspectId: "misstankt-1",
      claimId: "m1-alibi",
      evidenceIds: ["bevis-logg"],
      testimonyId: "vittne-1",
      success: "Bekräftelsemeddelande som visas när förhöret lyckas.",
    },
  ],

  // 5. Verifierad tidslinje (låses upp av bevis, vittnesmål eller avklarad etapp)
  timeline: [
    {
      id: "tid-1",
      time: "21:15",
      title: "Händelse på tidslinjen",
      detail: "Kort förklaring.",
      unlockedBy: { type: "testimony", id: "vittne-1" },
    },
  ],

  // 6. Etapper (numrerade 1..N, sista etappen MÅSTE ha kind: "accusation")
  stages: [
    {
      id: "etapp-1",
      number: 1,
      kind: "deduction",
      title: "Etapp 1",
      prompt: "Fråga som spelarna besvarar för att låsa upp etapp 2.",
      placeholder: "T.ex. 21:15",
      answers: ["21:15", "2115"],
      requiresTestimonyIds: ["vittne-1"],
      requiresEvidenceIds: ["bevis-logg"],
      hints: ["Lätt ledtråd", "Tydligare ledtråd"],
      success: "Bra jobbat! Etapp 2 är nu upplåst.",
    },
    {
      id: "etapp-2",
      number: 2,
      kind: "accusation",
      title: "Lägg fram åtalet",
      prompt: "Peka ut gärningsperson, motiv, metod, plats, tid och bärande bevis.",
      requiresTestimonyIds: ["vittne-1"],
      requiresEvidenceIds: ["bevis-logg", "bevis-motiv"],
      hints: ["Koppla samman motivet med tidpunkten."],
      success: "Fallet är löst!",
    },
  ],

  // 7. Facit och åtalssvar
  solution: {
    culpritId: "misstankt-1",
    culpritName: "Förnamn Efternamn",
    motiveId: "motiv-1",
    decisiveId: "avgorande-1",
    brokenAlibi: "Hur alibit sprack.",
    motive: "Varför brottet begicks.",
    decisive: "Vilken kombination av bevis som avgjorde fallet.",
    summary: "Kort sammanfattning av upplösningen.",
    reveal: ["Steg 1 i upplösningen.", "Steg 2 i upplösningen."],
    motives: [{ id: "motiv-1", label: "Kort beskrivning av motivet" }],
    decisiveOptions: [{ id: "avgorande-1", label: "Kort beskrivning av avgörande bevis" }],
    prosecution: {
      culprit: ["förnamn", "efternamn"],
      motive: ["nyckelord för motiv"],
      weapon: ["nyckelord för metod"],
      scene: ["nyckelord för brottsplats"],
      window: ["21:15", "2115"],
      // Minst 2 giltiga bevis-id:n som bär åtalet
      evidenceIds: ["bevis-logg", "bevis-motiv"],
    },
  },

  missFeedback: "Det där påståendet rubbas inte av just den bevisningen.",
  cooldownFeedback: "Jag tänker inte svara på fler gissningar — prata med min advokat.",

  // 8. Katalog- och köpmetadata (en enda sanningskälla för startsida, Stripe och /admin)
  catalog: {
    status: "draft", // Byt till "published" när fallet ska synas i katalogen och gå att köpa
    locationLabel: "Plats, Landskap",
    durationLabel: "90–150 minuter",
    playersLabel: "1–4 mobiler + valfri TV",
    priceOre: 12900,
    currency: "sek",
    teaser: "Säljande beskrivning som visas på startsidan.",
    highlights: [
      "Engångsköp 129 kr — inget abonnemang",
      "1–4 mobiler spelar tillsammans i realtid",
      "Valfri stor utredningstavla på TV eller dator",
      "Spelkoden gäller i 7 dagar från att ni startar",
    ],
    badge: "Aktmapp 02",
    accentColor: "#8a6230",
    giftPlaceholder: "Samla gänget och lös mysteriet tillsammans!",
  },
};
