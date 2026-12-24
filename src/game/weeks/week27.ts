import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 27 — Handelsboden i Luleå skärgård (Norrbotten).
 */
export const week27: WeekPack = {
  id: "v27",
  label: "v.27",
  title: "Handelsboden i Luleå skärgård",
  season: "Vecka 27",
  monday: "2027-06-14",
  people: ["anders", "birgit", "carl", "diana"],
  rooms: ["kontor", "bod", "brygga", "magasin"],
  items: ["gul", "bla", "rod", "vit"],
  crimeRoom: "kontor",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Ljusa juninätter i Bottenviken",
      hint: "Lös varje fembokstavsanagram och läs den SISTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Fem omkastade skärgårdsord från Bottenviken. Ta den sista bokstaven i varje löst ord." },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            { scramble: "KIVEN", clue: "Skyddad vik där skärgårdsbåten lägger till", answer: "viken", near: [] },
            { scramble: "DIORA", clue: "Ger sjörapporten på morgonen", answer: "radio", near: [] },
            { scramble: "TOMOR", clue: "Driver båten ut mellan kobbarna", answer: "motor", near: [] },
            { scramble: "ROGÅN", clue: "Stiger från varmt vatten i kylig morgonluft", answer: "ångor", near: [] },
            { scramble: "GUSTA", clue: "Röd liten sommarbostad på ön", answer: "stuga", near: [] },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["norra", "norr"] },
      close: [{ value: "norr", message: "Fem rader ger fem bokstäver — ta med A:et på slutet." }],
      reveal: "vikeN, radiO, motoR, ångoR och stugA ger N-O-R-R-A: norra.",
      clueTitle: "Diana i magasinet",
      clueText: "Diana packade varor i magasinet i sin vita vindjacka.",
      holds: (a: Assignment) => a.room.diana === "magasin" && a.item.diana === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Postbåtens turordning",
      hint: "Pia är 1, Ola är 2 och Rut är 3. Kvar för plats 4 och 5 är Bo och Siv — och Siv kommer efter Bo.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem öbor — Bo, Ola, Pia, Rut och Siv — hämtar posten på bryggan i turordning från 1 till 5. Vilken ordning hämtar de i?" },
        {
          type: "rules",
          items: [
            "Pia hämtar sin post allra först.",
            "Ola hämtar direkt efter Pia.",
            "Rut kommer mitt i kön, som nummer 3.",
            "Siv hämtar efter Bo.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["pia", "ola", "rut", "bo", "siv"] },
      close: [],
      reveal: "Pia (1), Ola (2), Rut (3), Bo (4) och Siv (5).",
      clueTitle: "Vindjackan på kontoret",
      clueText: "Den som var inne på kontoret bar den röda vindjackan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "kontor");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Kassan i handelsboden",
      hint: "5 liter mjölk à 18 kr = 90 kr, plus 2 limpor à 42 kr = 84 kr. Lägg ihop!",
      answerLabel: "Summa i kronor",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "En stugägare handlar för helgen i handelsboden. Vad blir summan i kronor?" },
        {
          type: "rules",
          items: [
            "5 liter mjölk à 18 kr.",
            "2 färska råglimpor à 42 kr.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["174", "174 kr", "etthundrasjuttiofyra"] },
      close: [{ value: "132", message: "Glöm inte att det är 2 limpor à 42 kr." }],
      reveal: "5 × 18 = 90 kr och 2 × 42 = 84 kr. Totalt 174 kr.",
      clueTitle: "Birgits runda",
      clueText: "Birgit var inte ute på bryggan, och den gula vindjackan var inte hennes.",
      holds: (a: Assignment) => a.room.birgit !== "brygga" && a.item.birgit !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Liten ö eller skär, men också det som handelsboden ligger i — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på tre bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["handels", "sjö", "ved", "snickar", "verktygs"] },
      ],
      accept: { kind: "one-of", values: ["bod", "boden", "en bod"] },
      close: [{ value: "hus", message: "Vedhus och sjöhus är inte lika vanliga som det trebokstaviga ordet." }],
      reveal: "Handelsbod, sjöbod, vedbod, snickarbod och verktygsbod. Efterledet är bod.",
      clueTitle: "Anders ovanför bryggan",
      clueText: "Skepparen bekräftar att Anders aldrig gick ut på bryggan.",
      holds: (a: Assignment) => a.room.anders !== "brygga",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Postbåtens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "På fraktsedeln står sex tal kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "NORR", to: "15 · 17 · 21 · 22" },
        { type: "cipher", numbers: [3, 20, 28, 11, 12, 7] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["brygga", "bryggan"] },
      close: [{ value: "norr", message: "NORR är exemplet." }],
      reveal: "3−1=2 (B), 20−2=18 (R), 28−3=25 (Y), 11−4=7 (G), 12−5=7 (G), 7−6=1 (A): brygga.",
      clueTitle: "Inte rött på Birgit",
      clueText: "Birgit bar inte den röda vindjackan.",
      holds: (a: Assignment) => a.item.birgit !== "rod",
    },
  ],
  bonus: {
    title: "Carl på bryggan",
    text: "Carl tog emot postbåten på bryggan i sin gula vindjacka.",
    holds: (a: Assignment) => a.room.carl === "brygga" && a.item.carl === "gul",
  },
  weekend: {
    title: "Kassaboken i Luleå skärgård",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog den gamla kassaboken?",
    intro: [
      "I en sommaröppen handelsbod på en ö i Luleå skärgård försvinner bodens hundraåriga kassabok från skrivbordet inne på kontoret medan postbåten lägger till.",
      "Endast en av de fyra på ön gick in på kontoret under de tio minuterna, och den personen tog kassaboken.",
      "De fyra befann sig på var sin plats — kontoret, själva boden, bryggan och magasinet — och bar var sin vindjacka: gul, blå, röd eller vit.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "anders", name: "Anders Norr", role: "Fiskare", claim: "Jag köpte kaffe inne i boden.", claimRoom: "bod" },
      { id: "birgit", name: "Birgit Vik", role: "Lärare", claim: "Jag handlade mjölk inne i boden.", claimRoom: "bod" },
      { id: "carl", name: "Carl Holm", role: "Båtförare", claim: "Jag stod ute på bryggan.", claimRoom: "brygga" },
      { id: "diana", name: "Diana Berg", role: "Handlare", claim: "Jag inventerade i magasinet.", claimRoom: "magasin" },
    ],
    alibis: [
      { id: "fel-bod", text: "Tjuven påstod sig vara i boden, men var på kontoret." },
      { id: "fel-brygga", text: "Tjuven påstod sig stå på bryggan, men var på kontoret." },
      { id: "fel-magasin", text: "Tjuven påstod sig vara i magasinet, men var på kontoret." },
      { id: "fel-kontor", text: "Tjuven påstod sig vara på kontoret, men var i boden." },
    ],
    culprit: "anders",
    alibi: "fel-bod",
    solution: [
      "Diana var i magasinet i sin vita vindjacka. Hennes alibi håller.",
      "Varken Birgit eller Anders var på bryggan, så Carl stod på bryggan.",
      "Den på kontoret bar röd vindjacka och Birgit bar inte rött. Därför var Birgit i boden och Anders på kontoret i röd vindjacka.",
      "Birgit bar inte den gula jackan, så hon hade den blå och Carl den gula.",
      "Anders tog kassaboken. Han påstod sig vara i boden, men där var Birgit.",
    ],
  },
};
