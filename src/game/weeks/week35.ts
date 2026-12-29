import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 35 — Sommarspecial: Äppelgården i Kivik (Österlen, Skåne).
 */
export const week35: WeekPack = {
  id: "v35",
  label: "v.35",
  title: "Sommarspecial: Äppelgården i Kivik",
  season: "Vecka 35 · Sommarspecial",
  monday: "2027-08-09",
  people: ["astrid", "bengt", "cecilia", "david"],
  rooms: ["musteri", "lada", "kok", "lund"],
  items: ["rod", "gul", "vit", "bla"],
  crimeRoom: "musteri",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Skördedags i äppellunden",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På en anslagstavla i äppelgården i Kivik på Österlen bildar de fem radernas första bokstäver ett ord som hör skörden till." },
        {
          type: "ol",
          items: [
            "Äpplena hänger tunga och röda på de gamla träden.",
            "Päronen i spaljén längs ladugårdsväggen börjar också mogna.",
            "Plockarna ställer stegarna försiktigt mot grenarna.",
            "Lådorna staplas i skuggan bakom musteriet.",
            "Eftermiddagens sol värmer gårdsplanen en sista gång.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["äpple", "apple", "äpplet", "ett äpple"] },
      close: [],
      reveal: "Äpplena, Päronen, Plockarna, Lådorna och Eftermiddagens ger Ä-P-P-L-E: äpple.",
      clueTitle: "David i lunden",
      clueText: "David plockade fallfrukt i äppellunden i sitt blå förkläde.",
      holds: (a: Assignment) => a.room.david === "lund" && a.item.david === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Kön till äppelpressen",
      hint: "Alva är 1, Bo är 2 och Cia är 3. Kvar för plats 4 och 5 är Dan och Eva — och Eva kommer efter Dan.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem grannar — Alva, Bo, Cia, Dan och Eva — lämnar in sin frukt till äppelpressen i turordning från 1 till 5. Vilken ordning står de i?" },
        {
          type: "rules",
          items: [
            "Alva lämnar in sin frukt allra först.",
            "Bo står direkt bakom Alva.",
            "Cia står precis i mitten, som nummer 3.",
            "Eva står bakom Dan.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["alva", "bo", "cia", "dan", "eva"] },
      close: [],
      reveal: "Alva (1), Bo (2), Cia (3), Dan (4) och Eva (5).",
      clueTitle: "Förklädet i musteriet",
      clueText: "Den som var inne i musteriet bar det vita förklädet.",
      holds: (a: Assignment) => {
        const who = personIn(a, "musteri");
        return who !== undefined && a.item[who] === "vit";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Lådorna i ladan",
      hint: "7 lådor × 9 kilo = 63 kilo, plus 12 kilo i den sista lådan.",
      answerLabel: "Antal kilo totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Dagens skörd bärs in i ladan. Hur många kilo äpplen blir det totalt?" },
        {
          type: "rules",
          items: [
            "7 lådor med 9 kilo äpplen i varje.",
            "En sista låda med 12 kilo.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["75", "75 kilo", "75 kg", "sjuttiofem"] },
      close: [{ value: "63", message: "Glöm inte den sista lådan med 12 kilo." }],
      reveal: "7 × 9 = 63, och 63 + 12 = 75 kilo.",
      clueTitle: "Cecilias runda",
      clueText: "Cecilia var inte inne i köket, och det röda förklädet var inte hennes.",
      holds: (a: Assignment) => a.room.cecilia !== "kok" && a.item.cecilia !== "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Pressas av äpplen och tappas på flaska — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["äppel", "druv", "morots", "vin", "päron"] },
      ],
      accept: { kind: "one-of", values: ["must", "musten", "en must"] },
      close: [{ value: "juice", message: "Äppeljuice och morotsjuice går också, men ordet på fyra bokstäver är must." }],
      reveal: "Äppelmust, druvmust, morotsmust, vinmust och päronmust. Efterledet är must.",
      clueTitle: "Astrid utanför köket",
      clueText: "Gårdsfolket bekräftar att Astrid aldrig gick in i köket.",
      holds: (a: Assignment) => a.room.astrid !== "kok",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Mustmästarens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På locket till en äppellåda står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "MOST", to: "14 · 17 · 22 · 24" },
        { type: "cipher", numbers: [12, 11, 25, 13, 16] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kivik"] },
      close: [{ value: "most", message: "MOST är exemplet." }],
      reveal: "12−1=11 (K), 11−2=9 (I), 25−3=22 (V), 13−4=9 (I), 16−5=11 (K): Kivik.",
      clueTitle: "Inte vitt på Cecilia",
      clueText: "Cecilia bar inte det vita förklädet.",
      holds: (a: Assignment) => a.item.cecilia !== "vit",
    },
  ],
  bonus: {
    title: "Bengt i köket",
    text: "Bengt kokade äppelmos i köket i sitt röda förkläde.",
    holds: (a: Assignment) => a.room.bengt === "kok" && a.item.bengt === "rod",
  },
  weekend: {
    title: "Silverpokalen i Kivik",
    kicker: "Sommarspecial · Veckans deckarmysterium",
    question: "Vem tog silverpokalen ur musteriet?",
    intro: [
      "Under skördefesten på en äppelgård i Kivik på Österlen försvinner gårdens gamla silverpokal från hyllan i musteriet strax före prisutdelningen.",
      "Endast en av de fyra gästerna gick in i musteriet under den kvarten, och den personen tog pokalen.",
      "De fyra befann sig på var sin plats — musteriet, ladan, köket och äppellunden — och bar var sitt förkläde: rött, gult, vitt eller blått.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "astrid", name: "Astrid Holm", role: "Fruktodlare", claim: "Jag sorterade lådor i ladan.", claimRoom: "lada" },
      { id: "bengt", name: "Bengt Ås", role: "Kock", claim: "Jag kokade äppelmos i köket.", claimRoom: "kok" },
      { id: "cecilia", name: "Cecilia Vik", role: "Lärare", claim: "Jag hjälpte till att stapla lådor i ladan.", claimRoom: "lada" },
      { id: "david", name: "David Ek", role: "Fotograf", claim: "Jag fotograferade träden i äppellunden.", claimRoom: "lund" },
    ],
    alibis: [
      { id: "fel-lada", text: "Tjuven påstod sig vara i ladan, men var i musteriet." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i musteriet." },
      { id: "fel-lund", text: "Tjuven påstod sig vara i äppellunden, men var i musteriet." },
      { id: "fel-musteri", text: "Tjuven påstod sig vara i musteriet, men var i ladan." },
    ],
    culprit: "astrid",
    alibi: "fel-lada",
    solution: [
      "David var i äppellunden i sitt blå förkläde. Hans alibi håller.",
      "Varken Cecilia eller Astrid var i köket, så Bengt var i köket.",
      "Den i musteriet bar vitt förkläde och Cecilia bar inte vitt. Därför var Cecilia i ladan och Astrid i musteriet i vitt förkläde.",
      "Cecilia bar inte det röda förklädet, så hon hade det gula och Bengt det röda.",
      "Astrid tog silverpokalen. Hon påstod sig vara i ladan, men där var Cecilia.",
    ],
  },
};
