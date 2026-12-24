import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 34 — Sommarspecial: Fyrmästarens båthus i Höga Kusten (Ångermanland).
 */
export const week34: WeekPack = {
  id: "v34",
  label: "v.34",
  title: "Sommarspecial: Fyrmästarens båthus i Höga Kusten",
  season: "Vecka 34 · Sommarspecial",
  monday: "2027-08-02",
  people: ["ivar", "jenny", "kalle", "lotta"],
  rooms: ["bathus", "fyr", "brygga", "stuga"],
  items: ["gul", "bla", "rod", "vit"],
  crimeRoom: "bathus",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Utsikten från Höga Kusten",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I fyrmästarens gamla anteckningsbok vid Höga Kusten i Ångermanland bildar de fem radernas första bokstäver ett kustord." },
        {
          type: "ol",
          items: [
            "Höga klippor reser sig brant direkt ur Bottenhavet.",
            "Alla båtar förtöjs ordentligt inför kvällsbrisen.",
            "Vinden för in frisk saltluft över viken.",
            "En vit träbåt guppar stilla vid båthusets brygga.",
            "Tallarna på åsen susar mjukt i augustikvällen.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["havet", "hav"] },
      close: [],
      reveal: "Höga, Alla, Vinden, En och Tallarna ger H-A-V-E-T: havet.",
      clueTitle: "Ivar i stugan",
      clueText: "Ivar satt i fyrvaktarstugan i sin vita regnrock.",
      holds: (a: Assignment) => a.room.ivar === "stuga" && a.item.ivar === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den tända fotogenlyktan",
      hint: "Pröva varje gäst. Bara när Liv lämnade lyktan tänd talar exakt en person sanning (nämligen Dan).",
      answerLabel: "Namnet på gästen",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre gäster — Dan, Liv eller Per — glömde släcka fotogenlyktan på bryggan. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Dan", text: "Det var inte jag." },
            { speaker: "Liv", text: "Det var Dan." },
            { speaker: "Per", text: "Det var inte Liv." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "liv", filler: ["det", "var"] },
      close: [
        { value: "dan", message: "Om det var Dan skulle både Liv och Per tala sanning." },
        { value: "per", message: "Om det var Per skulle både Dan och Per tala sanning." },
      ],
      reveal: "Om Liv glömde släcka lyktan talar bara Dan sanning medan Liv och Per ljuger. Svaret är Liv.",
      clueTitle: "Regnrocken i båthuset",
      clueText: "Den som var inne i båthuset bar den röda regnrocken.",
      holds: (a: Assignment) => {
        const who = personIn(a, "bathus");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Trappstegen i fyren",
      hint: "Serien ökar med +7, +9, +11, +13. Nästa steg är +15.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "På fyrtrappans avsatser står fem tal inristade. Vilket tal följer härnäst?" },
        { type: "cipher", numbers: [8, 15, 24, 35, 48] },
      ],
      accept: { kind: "one-of", values: ["63", "sextiotre"] },
      close: [{ value: "61", message: "Stegen är +7, +9, +11, +13 — nästa steg är +15." }],
      reveal: "Differensen ökar med 2 i varje steg: 48 + 15 = 63.",
      clueTitle: "Lottas runda",
      clueText: "Lotta gick inte ut på bryggan, och den gula regnrocken var inte hennes.",
      holds: (a: Assignment) => a.room.lotta !== "brygga" && a.item.lotta !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Byggnad som lyser för sjöfarten — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på tre bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["kust", "skärgårds", "inlopps", "hamn", "sten"] },
      ],
      accept: { kind: "one-of", values: ["fyr", "fyren", "en fyr"] },
      close: [{ value: "båk", message: "Inloppsbåk och stenbåk är inte lika vanliga som det trebokstaviga ordet." }],
      reveal: "Kustfyr, skärgårdsfyr, inloppsfyr, hamnfyr och stenfyr. Efterledet är fyr.",
      clueTitle: "Jenny utanför bryggan",
      clueText: "Fiskaren i viken såg att Jenny aldrig gick ut på bryggan.",
      holds: (a: Assignment) => a.room.jenny !== "brygga",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Fyrmästarens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I sjökortslådan ligger en lapp med fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "VIK", to: "23 · 11 · 14" },
        { type: "cipher", numbers: [7, 27, 21, 9, 19] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["fyren", "fyr"] },
      close: [{ value: "vik", message: "VIK är exemplet." }],
      reveal: "7−1=6 (F), 27−2=25 (Y), 21−3=18 (R), 9−4=5 (E), 19−5=14 (N): fyren.",
      clueTitle: "Inte rött på Lotta",
      clueText: "Lotta bar inte den röda regnrocken.",
      holds: (a: Assignment) => a.item.lotta !== "rod",
    },
  ],
  bonus: {
    title: "Kalle på bryggan",
    text: "Kalle kollade förtöjningarna på bryggan i sin gula regnrock.",
    holds: (a: Assignment) => a.room.kalle === "brygga" && a.item.kalle === "gul",
  },
  weekend: {
    title: "Sjökortet i Höga Kusten",
    kicker: "Sommarspecial · Veckans deckarmysterium",
    question: "Vem tog det gamla sjökortet?",
    intro: [
      "I fyrmästarens båthus på en ö i Höga Kusten i Ångermanland försvinner ett inramat sjökort från 1890-talet medan augustiregnet trummar mot taket.",
      "Endast en av de fyra sommargästerna var inne i båthuset under den kvarten, och den personen tog sjökortet.",
      "De fyra befann sig på var sin plats — båthuset, fyrtornet, bryggan och fyrvaktarstugan — och bar var sin regnrock: gul, blå, röd eller vit.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "ivar", name: "Ivar Berg", role: "Historiker", claim: "Jag läste loggböcker i stugan.", claimRoom: "stuga" },
      { id: "jenny", name: "Jenny Ek", role: "Konstnär", claim: "Jag stod uppe i fyrtornet.", claimRoom: "fyr" },
      { id: "kalle", name: "Kalle Sjö", role: "Båtsman", claim: "Jag kontrollerade linorna på bryggan.", claimRoom: "brygga" },
      { id: "lotta", name: "Lotta Lind", role: "Fotograf", claim: "Jag fotograferade utsikten i fyrtornet.", claimRoom: "fyr" },
    ],
    alibis: [
      { id: "fel-stuga", text: "Tjuven påstod sig vara i stugan, men var i båthuset." },
      { id: "fel-fyr", text: "Tjuven påstod sig stå i fyrtornet, men var i båthuset." },
      { id: "fel-brygga", text: "Tjuven påstod sig vara på bryggan, men var i båthuset." },
      { id: "fel-bathus", text: "Tjuven påstod sig vara i båthuset, men var i fyrtornet." },
    ],
    culprit: "jenny",
    alibi: "fel-fyr",
    solution: [
      "Ivar var i stugan i sin vita regnrock. Hans alibi håller.",
      "Varken Lotta eller Jenny var på bryggan, så Kalle var på bryggan.",
      "Den i båthuset bar röd regnrock och Lotta bar inte rött. Därför var Lotta i fyrtornet och Jenny i båthuset i röd regnrock.",
      "Lotta bar inte den gula regnrocken, så hon hade den blå och Kalle den gula.",
      "Jenny tog det gamla sjökortet. Hon påstod sig stå i fyrtornet, men där stod Lotta.",
    ],
  },
};
