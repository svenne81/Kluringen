import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 12 — Sjöviks konstmuseum vid Vättern.
 */
export const week12: WeekPack = {
  id: "v12",
  label: "v.12",
  title: "Sjöviks konstmuseum vid Vättern",
  season: "Vecka 12",
  monday: "2027-03-01",
  people: ["isak", "julia", "kevin", "linnea"],
  rooms: ["atelje", "galleri", "ramverkstad", "garderob"],
  items: ["rod", "bla", "gul", "gron"],
  crimeRoom: "atelje",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Utställningens ord",
      hint: "Lös varje fembokstavsanagram och läs den tredje bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av de tredje bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem omkastade ord från katalogens arbetsblad. Tredje bokstaven i varje löst ord bildar dagens svar.",
        },
        {
          type: "anagrams",
          rows: [
            {
              scramble: "GYTEB",
              clue: "Omdöme man får i skolan",
              answer: "betyg",
              near: [],
            },
            {
              scramble: "DEPAS",
              clue: "Redskap för att gräva i jorden",
              answer: "spade",
              near: [],
            },
            {
              scramble: "VAGEL",
              clue: "Kortsidan på ett hus",
              answer: "gavel",
              near: [{ word: "vagel", message: "Vagel är ett ord, men tänk på ett hus." }],
            },
            {
              scramble: "LALHY",
              clue: "Där står böcker och färgburkar på rad",
              answer: "hylla",
              near: [],
            },
            {
              scramble: "KALAS",
              clue: "Visar förhållandet mellan modell och verklighet",
              answer: "skala",
              near: [{ word: "kalas", message: "Kalas är trevligt, men här söks ett måttord." }],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["tavla", "tavlan"] },
      close: [
        { value: "tavl", message: "Fem rader ger fem bokstäver. Ta med A:et på slutet." },
      ],
      reveal: "beTyg, spAde, gaVel, hyLla och skAla ger T, A, V, L och A: tavla.",
      clueTitle: "Isak i garderoben",
      clueText: "Isak stod i garderoben under hela pausen med den blå katalogen under armen.",
      holds: (a: Assignment) => a.room.isak === "garderob" && a.item.isak === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Hängningen på väggen",
      hint: "Elsa är 1, Karl är 3 och Bror är 4. Kvar för plats 2 och 5 är Alma och Vera — och Vera hänger till höger om Alma.",
      answerLabel: "Ordningen från vänster till höger",
      placeholder: "Fem namn i ordning",
      blocks: [
        {
          type: "p",
          text: "Fem konstnärer — Alma, Bror, Elsa, Karl och Vera — hänger var sin målning på galleriets långvägg, från plats 1 till vänster till plats 5 till höger. I vilken ordning hänger deras verk?",
        },
        {
          type: "rules",
          items: [
            "Karl har sin målning exakt i mitten, på plats 3.",
            "Elsa har sin målning längst till vänster.",
            "Bror har sin målning direkt till höger om Karl.",
            "Vera har sin målning längre till höger än Alma.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["elsa", "alma", "karl", "bror", "vera"] },
      close: [],
      reveal: "Elsa är 1, Karl 3 och Bror 4. Eftersom Vera är till höger om Alma blir Alma 2 och Vera 5: Elsa, Alma, Karl, Bror och Vera.",
      clueTitle: "Mappen i ateljén",
      clueText: "Den som gick in i ateljén bar den röda utställningsmappen.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "atelje");
        return guest !== undefined && a.item[guest] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Katalognumren",
      hint: "Titta på skillnaderna mellan talen: +3, +6, +12, +24. Skillnaden fördubblas varje gång, så nästa steg är +48.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "På baksidan av en gammal ram står fem nummer i rad. Samma regel styr hela serien. Vilket tal kommer härnäst?",
        },
        { type: "cipher", numbers: [4, 7, 13, 25, 49] },
      ],
      accept: { kind: "one-of", values: ["97", "nittiosju"] },
      close: [
        { value: "98", message: "Nästan. Regeln är gånger två minus ett, inte bara gånger två." },
        { value: "73", message: "Det är plus tjugofyra. Skillnaden ska fördubblas till fyrtioåtta." },
      ],
      reveal: "4×2−1 = 7, 7×2−1 = 13, 13×2−1 = 25, 25×2−1 = 49, 49×2−1 = 97.",
      clueTitle: "Linneas runda",
      clueText: "Linnea var inte i ramverkstaden, och hon bar inte den gröna mappen.",
      holds: (a: Assignment) => a.room.linnea !== "ramverkstad" && a.item.linnea !== "gron",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det som en målare blandar på paletten — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på fyra bokstäver passar efter alla fem orden.",
        },
        { type: "compounds", words: ["olje", "vatten", "trä", "akryl", "hud"] },
      ],
      accept: { kind: "one-of", values: ["färg", "farg", "färgen", "en färg"] },
      close: [
        { value: "penna", message: "Oljepenna och hudpenna är inte vanliga ord." },
      ],
      reveal: "oljefärg, vattenfärg, träfärg, akrylfärg och hudfärg. Efterledet är färg.",
      clueTitle: "Kevin och ramverkstaden",
      clueText: "Rammakaren bekräftar att Kevin inte gick in i ramverkstaden under halvtimmen.",
      holds: (a: Assignment) => a.room.kevin !== "ramverkstad",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Konservatorns kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan talen till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        {
          type: "p",
          text: "På baksidan av ett vernissagekort står sex tal kodade med stigande skifte: +1 på första bokstaven, +2 på andra och så vidare.",
        },
        { type: "example", from: "RAM", to: "19 · 3 · 16" },
        { type: "cipher", numbers: [17, 7, 17, 23, 10, 18] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["pensel", "penseln"] },
      close: [
        { value: "ram", message: "RAM är exemplet, inte meddelandet." },
      ],
      reveal: "17−1=16 (P), 7−2=5 (E), 17−3=14 (N), 23−4=19 (S), 10−5=5 (E), 18−6=12 (L). Ordet är pensel.",
      clueTitle: "Inte rött åt Linnea",
      clueText: "Linnea bar inte den röda utställningsmappen.",
      holds: (a: Assignment) => a.item.linnea !== "rod",
    },
  ],
  bonus: {
    title: "Julia i ramverkstaden",
    text: "Julia stod i ramverkstaden hela tiden och hade den gröna utställningsmappen bredvid sig.",
    holds: (a: Assignment) => a.room.julia === "ramverkstad" && a.item.julia === "gron",
  },
  weekend: {
    title: "Miniatyren på Sjöviks museum",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog miniatyrmålningen?",
    intro: [
      "Sjöviks konstmuseum vid Vätterns strand, en solig marsdag före vernissagen. Mellan klockan 11:00 och 11:30 försvinner en inramad miniatyrmålning från staffliet i ateljén.",
      "Endast en person gick in i ateljén under halvtimmen. Den som var där inne tog målningen.",
      "De fyra som förberedde utställningen befann sig i var sitt rum: ateljén, galleriet, ramverkstaden och garderoben. Var och en bar en egen utställningsmapp — röd, blå, gul eller grön. Ingen delade rum eller mapp.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de fyra säger här är bara deras alibin.",
    ],
    suspects: [
      {
        id: "isak",
        name: "Isak Engström",
        role: "Museivärd",
        claim: "Jag stod i garderoben och märkte galgar.",
        claimRoom: "garderob",
      },
      {
        id: "julia",
        name: "Julia Hedlund",
        role: "Rammakare",
        claim: "Jag var i ramverkstaden och skar passepartout.",
        claimRoom: "ramverkstad",
      },
      {
        id: "kevin",
        name: "Kevin Sahl",
        role: "Samlare",
        claim: "Jag gick runt i galleriet och tittade på ljuset.",
        claimRoom: "galleri",
      },
      {
        id: "linnea",
        name: "Linnea Norberg",
        role: "Curator",
        claim: "Jag gick runt i galleriet och satte upp skyltar.",
        claimRoom: "galleri",
      },
    ],
    alibis: [
      { id: "fel-garderob", text: "Tjuven påstod sig stå i garderoben, men var i ateljén." },
      { id: "fel-ramverkstad", text: "Tjuven påstod sig vara i ramverkstaden, men var i ateljén." },
      { id: "fel-galleri", text: "Tjuven påstod sig gå i galleriet, men var i ateljén." },
      { id: "fel-atelje", text: "Tjuven påstod sig vara i ateljén, men var i galleriet." },
    ],
    culprit: "kevin",
    alibi: "fel-galleri",
    solution: [
      "Isak stod i garderoben med den blå mappen. Hans alibi håller.",
      "Varken Linnea eller Kevin var i ramverkstaden, så Julia var i ramverkstaden.",
      "Den som gick in i ateljén bar den röda mappen, och Linnea bar inte rött. Därför gick Linnea i galleriet och Kevin var i ateljén med den röda mappen.",
      "Linnea bar inte den gröna mappen, så hon bar den gula och Julia den gröna.",
      "Kevin tog miniatyrmålningen. Han påstod sig ha gått i galleriet, men där var Linnea — Kevins alibi spricker.",
    ],
  },
};
