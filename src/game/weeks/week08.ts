import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 8 — Smedby glasbruk i Småland.
 */
export const week08: WeekPack = {
  id: "v8",
  label: "v.8",
  title: "Smedby glasbruk i Småland",
  season: "Vecka 8",
  monday: "2027-02-01",
  people: ["malin", "niklas", "olivia", "per"],
  rooms: ["hytta", "sliperi", "utstallning", "kontor"],
  items: ["blatt", "gratt", "brunt", "vitt"],
  crimeRoom: "hytta",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Hantverkets ord",
      hint: "Lös varje anagram på fem bokstäver och läs tredje bokstaven i varje ord uppifrån och ned.",
      answerLabel: "Ordet av de tredje bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem omkastade ord från en arbetsdag på glasbruket. Den tredje bokstaven i varje löst ord bildar tillsammans dagens svar.",
        },
        {
          type: "anagrams",
          rows: [
            {
              scramble: "FEKFA",
              clue: "Ryker ur termosen på rasten",
              answer: "kaffe",
              near: [],
            },
            {
              scramble: "LAKSO",
              clue: "Plats där lärlingar lär sig ett yrke",
              answer: "skola",
              near: [],
            },
            {
              scramble: "MÄVRE",
              clue: "Strömmar ut från den glödande ugnen",
              answer: "värme",
              near: [],
            },
            {
              scramble: "PAMLA",
              clue: "Ger ljus över slipbänken",
              answer: "lampa",
              near: [],
            },
            {
              scramble: "KARED",
              clue: "Eldsprutande sagofigur",
              answer: "drake",
              near: [],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["forma", "form"] },
      close: [
        { value: "form", message: "Ta med alla fem bokstäverna — sista ordet ger A." },
      ],
      reveal: "kaFfe, skOla, väRme, laMpa och drAke ger F, O, R, M och A: forma.",
      clueTitle: "Olivia på kontoret",
      clueText: "Olivia satt på kontoret hela eftermiddagen i sitt grå förkläde.",
      holds: (a: Assignment) => a.room.olivia === "kontor" && a.item.olivia === "gratt",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Skiftschemat",
      hint: "Joel är 2, Lisa är 3 och Otto är 5. Då återstår bara plats 1 och 4 åt Erik och Hanna.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        {
          type: "p",
          text: "Fem glasblåsare — Erik, Hanna, Joel, Lisa och Otto — avlöser varandra vid ugnen under dagen. Vilken är ordningen från skift 1 till skift 5?",
        },
        {
          type: "rules",
          items: [
            "Joel tar det andra skiftet.",
            "Lisa går på direkt efter Joel.",
            "Otto tar dagens sista skift.",
            "Erik arbetar tidigare på dagen än Hanna.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["erik", "joel", "lisa", "hanna", "otto"] },
      close: [],
      reveal: "Joel är 2, Lisa 3 och Otto 5. Eftersom Erik går före Hanna blir Erik 1 och Hanna 4: Erik, Joel, Lisa, Hanna och Otto.",
      clueTitle: "Förklädet i hyttan",
      clueText: "Den som gick in i hyttan bar det bruna läderförklädet.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "hytta");
        return guest !== undefined && a.item[guest] === "brunt";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Ugnens märkningar",
      hint: "Skillnaderna är +6, +12 och +24. Precis som tidigare fördubblas skillnaden varje steg.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "På hyttans krittavla står fyra tal i rad. Samma regel binder ihop dem. Vilket tal står på tur?",
        },
        { type: "cipher", numbers: [5, 11, 23, 47] },
      ],
      accept: { kind: "one-of", values: ["95", "nittiofem"] },
      close: [
        { value: "94", message: "Nästan. 47 gånger två är 94, och sedan ska ett läggas till." },
        { value: "71", message: "Det är plus tjugofyra. Skillnaden ska fördubblas till fyrtioåtta." },
      ],
      reveal: "5×2+1 = 11, 11×2+1 = 23, 23×2+1 = 47, 47×2+1 = 95.",
      clueTitle: "Niklas spår",
      clueText: "Niklas syntes inte i utställningen, och han bar inte det vita förklädet.",
      holds: (a: Assignment) => a.room.niklas !== "utstallning" && a.item.niklas !== "vitt",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det material hela bruket arbetar med — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på fyra bokstäver passar efter vart och ett av de fem orden.",
        },
        { type: "compounds", words: ["dricks", "fönster", "förstorings", "tim", "vin"] },
      ],
      accept: { kind: "one-of", values: ["glas", "glaset", "ett glas"] },
      close: [
        { value: "vas", message: "Fönstervas och förstoringsvas är inga riktiga ord." },
      ],
      reveal: "dricksglas, fönsterglas, förstoringsglas, timglas och vinglas. Efterledet är glas.",
      clueTitle: "Per och utställningen",
      clueText: "Vakten bekräftar att Per inte var inne i utställningen under tidsfönstret.",
      holds: (a: Assignment) => a.room.per !== "utstallning",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Mästarens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje, 4 på fjärde och 5 på femte. Slå sedan upp bokstäverna (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "På pärmen till en mapp står fem siffror kodade med stigande skifte: +1 på första bokstaven, +2 på andra och så vidare.",
        },
        { type: "example", from: "UGN", to: "22 · 9 · 17" },
        { type: "cipher", numbers: [20, 13, 12, 23, 24] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["skiss", "skissen"] },
      close: [
        { value: "ugn", message: "UGN är exemplet, inte det kodade ordet." },
      ],
      reveal: "20−1=19 (S), 13−2=11 (K), 12−3=9 (I), 23−4=19 (S), 24−5=19 (S). Ordet är skiss.",
      clueTitle: "Inte brunt på Niklas",
      clueText: "Niklas bar inte det bruna förklädet.",
      holds: (a: Assignment) => a.item.niklas !== "brunt",
    },
  ],
  bonus: {
    title: "Malin i utställningen",
    text: "Malin stod i utställningen hela tiden och bar det vita förklädet.",
    holds: (a: Assignment) => a.room.malin === "utstallning" && a.item.malin === "vitt",
  },
  weekend: {
    title: "Skissboken i glashyttan",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog skissboken?",
    intro: [
      "Smedby glasbruk i de småländska skogarna, en kylig februarieftermiddag. Mellan klockan 15:00 och 15:25 försvinner mästarens hemliga skissbok från arbetsbänken i hyttan.",
      "Hyttans värmesensor visar att exakt en person var där inne under de tjugofem minuterna. Den personen tog skissboken.",
      "De fyra hantverkarna fanns i var sitt rum: hyttan, sliperiet, utställningen och kontoret. Var och en bar ett eget förkläde — blått, grått, brunt eller vitt. Ingen delade rum eller förkläde.",
      "Ledtrådarna på bevistavlan är kontrollerade fakta. Uttalandena nedan är bara de misstänktas alibin.",
    ],
    suspects: [
      {
        id: "malin",
        name: "Malin Ekström",
        role: "Formgivare",
        claim: "Jag gick runt i utställningen och ställde i ordning vaser.",
        claimRoom: "utstallning",
      },
      {
        id: "niklas",
        name: "Niklas Åberg",
        role: "Slipare",
        claim: "Jag stod i sliperiet och polerade en karaff.",
        claimRoom: "sliperi",
      },
      {
        id: "olivia",
        name: "Olivia Ström",
        role: "Brukschef",
        claim: "Jag satt på kontoret och räknade på beställningar.",
        claimRoom: "kontor",
      },
      {
        id: "per",
        name: "Per Lindholm",
        role: "Glasblåsare",
        claim: "Jag stod i sliperiet och väntade på en slipskiva.",
        claimRoom: "sliperi",
      },
    ],
    alibis: [
      { id: "fel-utstallning", text: "Tjuven påstod sig vara i utställningen, men var i hyttan." },
      { id: "fel-sliperi", text: "Tjuven påstod sig stå i sliperiet, men var i hyttan." },
      { id: "fel-kontor", text: "Tjuven påstod sig sitta på kontoret, men var i hyttan." },
      { id: "fel-hytta", text: "Tjuven påstod sig vara i hyttan, men var i sliperiet." },
    ],
    culprit: "per",
    alibi: "fel-sliperi",
    solution: [
      "Olivia satt på kontoret i det grå förklädet. Hennes alibi håller.",
      "Varken Niklas eller Per var i utställningen, så Malin var i utställningen.",
      "Den som var i hyttan bar det bruna förklädet, och Niklas bar inte brunt. Alltså stod Niklas i sliperiet och Per var i hyttan i brunt förkläde.",
      "Niklas bar inte det vita förklädet, så han hade det blå och Malin det vita.",
      "Per tog skissboken. Han påstod att han stod i sliperiet, men där stod Niklas — Pers alibi spricker.",
    ],
  },
};
