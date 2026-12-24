import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 22 — Skeppshandeln i Karlskrona (Blekinge).
 */
export const week22: WeekPack = {
  id: "v22",
  label: "v.22",
  title: "Skeppshandeln i Karlskrona",
  season: "Vecka 22",
  monday: "2027-05-10",
  people: ["agnes", "bertil", "doris", "emil"],
  rooms: ["magasin", "brygga", "kontor", "bod"],
  items: ["bla", "vit", "brun", "gul"],
  crimeRoom: "magasin",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Loggbokens fem rader",
      hint: "Läs den allra första bokstaven på varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I en gammal loggbok i skeppshandeln i Karlskrona bildar de fem radernas första bokstäver ett maritimt ord." },
        {
          type: "ol",
          items: [
            "Sydlig bris blåser in över skärgården i Blekinge.",
            "Kajkanten luktar tjära och nysågat ekvirke.",
            "Ekstocken ligger färdigmålad vid den inre piren.",
            "Pappersrullarna med sjökort knyts ihop med snöre.",
            "På masttoppen vajar en nysydd vimpel.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["skepp", "skeppet", "ett skepp"] },
      close: [{ value: "skep", message: "Fem rader ger fem bokstäver — två P på slutet." }],
      reveal: "Sydlig, Kajkanten, Ekstocken, Pappersrullarna och På ger S-K-E-P-P: skepp.",
      clueTitle: "Agnes i boden",
      clueText: "Agnes städade i tågvirkesboden i sin gula oljerock.",
      holds: (a: Assignment) => a.room.agnes === "bod" && a.item.agnes === "gul",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Båtarna vid kajen",
      hint: "Ivar är 1, Ada är 2 och Nora är 3. Kvar är Bror och Eva — och Eva kommer efter Bror.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem skeppare — Ada, Bror, Eva, Ivar och Nora — förtöjer sina båtar längs kajen på plats 1 till 5. Vilken ordning ligger de i?" },
        {
          type: "rules",
          items: [
            "Ivar ligger längst in, på plats 1.",
            "Ada ligger direkt bredvid Ivar, på plats 2.",
            "Nora ligger mitt på kajen, som nummer 3.",
            "Eva ligger längre ut än Bror.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["ivar", "ada", "nora", "bror", "eva"] },
      close: [],
      reveal: "Ivar (1), Ada (2), Nora (3), Bror (4) och Eva (5).",
      clueTitle: "Oljerocken i magasinet",
      clueText: "Den som gick in i magasinet bar den bruna oljerocken.",
      holds: (a: Assignment) => {
        const who = personIn(a, "magasin");
        return who !== undefined && a.item[who] === "brun";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Kvittot i skeppshandeln",
      hint: "Räkna först 4 × 38 kr (= 152 kr) och lägg sedan till 145 kr för mässingslampan.",
      answerLabel: "Slutsumma i kronor",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "En seglare köper utrustning i skeppshandeln. Vad blir slutsumman på kvittot i kronor?" },
        {
          type: "rules",
          items: [
            "4 rullar hamprep à 38 kr styck.",
            "1 skeppslampa i mässing för 145 kr.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["297", "297 kr", "tvåhundranittiosju"] },
      close: [{ value: "183", message: "Glöm inte att det är 4 rullar rep à 38 kr." }],
      reveal: "4 × 38 = 152 kr. 152 + 145 = 297 kr.",
      clueTitle: "Bertils runda",
      clueText: "Bertil var inte på kontoret, och den blå oljerocken var inte hans.",
      holds: (a: Assignment) => a.room.bertil !== "kontor" && a.item.bertil !== "bla",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Färdmedel på sjön — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på tre bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["segel", "rodd", "motor", "trä", "fiske"] },
      ],
      accept: { kind: "one-of", values: ["båt", "båten", "en båt"] },
      close: [{ value: "skepp", message: "Roddskepp och motorskepp är inte de vanliga orden." }],
      reveal: "Segelbåt, roddbåt, motorbåt, träbåt och fiskebåt. Efterledet är båt.",
      clueTitle: "Emil utanför kontoret",
      clueText: "Kassören såg att Emil aldrig gick in på kontoret.",
      holds: (a: Assignment) => a.room.emil !== "kontor",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Navigatörens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        { type: "p", text: "På insidan av en sjökortslåda står sju tal kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "KURS", to: "12 · 23 · 21 · 23" },
        { type: "cipher", numbers: [12, 17, 16, 20, 6, 25, 26] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kompass", "kompassen"] },
      close: [{ value: "kurs", message: "KURS är exemplet." }],
      reveal: "12−1=11 (K), 17−2=15 (O), 16−3=13 (M), 20−4=16 (P), 6−5=1 (A), 25−6=19 (S), 26−7=19 (S): kompass.",
      clueTitle: "Inte brunt på Bertil",
      clueText: "Bertil bar inte den bruna oljerocken.",
      holds: (a: Assignment) => a.item.bertil !== "brun",
    },
  ],
  bonus: {
    title: "Doris på kontoret",
    text: "Doris satt på kontoret med kvittona i sin blå oljerock.",
    holds: (a: Assignment) => a.room.doris === "kontor" && a.item.doris === "bla",
  },
  weekend: {
    title: "Sextanten i Karlskrona",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog mässingssextanten?",
    intro: [
      "I den anrika skeppshandeln vid hamnen i Karlskrona försvinner en antik mässingssextant ur en trälåda i magasinet medan leveransen lastas av.",
      "Endast en av de fyra i skeppshandeln var inne i magasinet under den kvarten, och den personen tog sextanten.",
      "De fyra befann sig på var sin plats — magasinet, bryggan, kontoret och boden — och bar var sin oljerock: blå, vit, brun eller gul.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "agnes", name: "Agnes Kvist", role: "Riggare", claim: "Jag ordnade rep i boden.", claimRoom: "bod" },
      { id: "bertil", name: "Bertil Ström", role: "Segelmakare", claim: "Jag stod ute på bryggan.", claimRoom: "brygga" },
      { id: "doris", name: "Doris Ekman", role: "Bokförare", claim: "Jag satt på kontoret med fakturor.", claimRoom: "kontor" },
      { id: "emil", name: "Emil Lund", role: "Båtbyggare", claim: "Jag väntade ute på bryggan.", claimRoom: "brygga" },
    ],
    alibis: [
      { id: "fel-bod", text: "Tjuven påstod sig vara i boden, men var i magasinet." },
      { id: "fel-brygga", text: "Tjuven påstod sig stå på bryggan, men var i magasinet." },
      { id: "fel-kontor", text: "Tjuven påstod sig sitta på kontoret, men var i magasinet." },
      { id: "fel-magasin", text: "Tjuven påstod sig vara i magasinet, men var på bryggan." },
    ],
    culprit: "emil",
    alibi: "fel-brygga",
    solution: [
      "Agnes var i boden i sin gula oljerock. Hennes alibi håller.",
      "Varken Bertil eller Emil var på kontoret, så Doris satt på kontoret.",
      "Den i magasinet bar brun oljerock och Bertil bar inte brunt. Därför stod Bertil på bryggan och Emil var i magasinet i brun oljerock.",
      "Bertil bar inte den blå oljerocken, så han hade den vita och Doris den blå.",
      "Emil tog sextanten. Han påstod sig stå på bryggan, men där stod Bertil.",
    ],
  },
};
