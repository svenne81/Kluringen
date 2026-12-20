import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 3 — Julbordet på Brukshotellet.
 */
export const week03: WeekPack = {
  id: "v3",
  label: "v.3",
  title: "Julbordet på Brukshotellet",
  season: "Vecka 3",
  monday: "2026-12-28",
  people: ["saga", "folke", "mira", "hugo"],
  rooms: ["salong", "kok", "kallare", "gard"],
  items: ["svart", "vitt", "gront", "rott"],
  crimeRoom: "kallare",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Sista bokstaven",
      hint: "Sista bokstaven är den bakersta. De fem, uppifrån och ned, bildar något man hänger i granen eller lägger på dörren.",
      answerLabel: "Ordet av de sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem anagram. Varje definition pekar ut exakt ett svenskt ord på fem bokstäver. Ta den sista bokstaven i varje ord. Tillsammans, uppifrån och ned, är det dagens svar.",
        },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            {
              scramble: "KIMSU",
              clue: "Konsten med toner, rytm och klang.",
              answer: "musik",
              near: [],
            },
            {
              scramble: "KASER",
              clue: "Flera ting, i plural och obestämd form.",
              answer: "saker",
              near: [
                { word: "raske", message: "En böjd form av rask. Definitionen pekar på tingen." },
                { word: "karse", message: "Det är krassen. Här söker vi pluralen av sak." },
              ],
            },
            {
              scramble: "CAULI",
              clue: "Hon kommer med ljus i håret den 13 december.",
              answer: "lucia",
              near: [],
            },
            {
              scramble: "LEJUN",
              clue: "Högtiden vi just har firat, i bestämd form.",
              answer: "julen",
              near: [{ word: "julne", message: "Det är inget vanligt ord. Högtiden heter julen." }],
            },
            {
              scramble: "NGLAS",
              clue: "När något skiner fint, utan att vara matt.",
              answer: "glans",
              near: [{ word: "slang", message: "Ett rör eller vardagligt språk, inte det som skiner." }],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["krans", "kransen", "en krans"] },
      close: [
        { value: "kransar", message: "Singular räcker." },
        { value: "kran", message: "Fem bokstäver, inte fyra." },
      ],
      reveal: "Sista bokstäverna är K, R, A, N och S. Tillsammans blir det krans.",
      clueTitle: "Förklädet i salongen",
      clueText: "Den som satt i salongen bar det gröna förklädet.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "salong");
        return guest !== undefined && a.item[guest] === "gront";
      },
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Sista saffransbullen",
      hint: "Två talar sanning och en ljuger. Prova vem som kan ha tagit bullen utan att två lögnare uppstår.",
      answerLabel: "Vem tog saffransbullen?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "Den sista saffransbullen är borta. Saga, Folke och Hugo lämnar var sitt besked. Exakt en ljuger. Den som ljuger tog bullen.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Saga", text: "Jag tog den inte." },
            { speaker: "Folke", text: "Hugo tog bullen." },
            { speaker: "Hugo", text: "Saga tog bullen." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "hugo",
        filler: ["det", "var", "tog", "bullen", "saffransbullen", "saffransbulle", "som"],
      },
      close: [
        { value: "saga", message: "Om Saga tog bullen blir fler än en lögnare." },
        { value: "folke", message: "Folke nekar, men det är inte han som ljuger i den enda hållbara lösningen." },
      ],
      reveal:
        "Om Hugo tog bullen talar Saga och Folke sanning, och bara Hugo ljuger när han pekar ut Saga. Alltså var det Hugo.",
      clueTitle: "Folke efter maten",
      clueText: "Folke satt inte i köket, och det röda förklädet var inte hans.",
      holds: (a: Assignment) => a.room.folke !== "kok" && a.item.folke !== "rott",
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Degarna i köket",
      hint: "Varje ny sats är dubbelt så stor som den förra. 3 blir 6, 6 blir 12, 12 blir 24.",
      answerLabel: "Nästa antal bullar",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "Kocken bakar saffransbullar i satser. Första satsen gav 3 bullar. Varje följande sats är dubbelt så stor. Hur många bullar ger den femte satsen?",
        },
        { type: "cipher", numbers: [3, 6, 12, 24] },
      ],
      accept: { kind: "one-of", values: ["48", "fyrtioatta", "fyrtioåtta"] },
      close: [
        { value: "36", message: "Det är plus tolv. Satserna fördubblas, de ökar inte med samma tal." },
        { value: "27", message: "Det är gånger tre plus något. Här gäller bara fördubbling." },
        { value: "42", message: "Nästan, men 24 gånger två är 48." },
      ],
      reveal: "3, 6, 12, 24 och sedan 48. Varje sats är dubbelt så stor.",
      clueTitle: "Mirakoket",
      clueText: "Mira stod inte i köket, och det vita förklädet var inte hennes.",
      holds: (a: Assignment) => a.room.mira !== "kok" && a.item.mira !== "vitt",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Tänk på en möbel med skiva — där man äter, bakar, skriver eller dukar upp till jul.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled passar vart och ett av orden och ger ett vanligt sammansatt ord. Efterledet är ett substantiv på fyra bokstäver.",
        },
        { type: "compounds", words: ["jul", "smörgås", "bak", "skriv", "mat"] },
      ],
      accept: { kind: "one-of", values: ["bord", "bordet", "ett bord"] },
      close: [
        { value: "bänk", message: "Julbänk är inget vanligt ord. Tänk på julbord." },
        { value: "duk", message: "Skrivduk är inget vanligt ord." },
        { value: "julbord", message: "Det är ett av de sammansatta orden. Skriv bara efterledet." },
      ],
      reveal: "julbord, smörgåsbord, bakbord, skrivbord och matbord. Efterledet är bord.",
      clueTitle: "Hugo på gården",
      clueText: "Hugo stod på gården under hela tidsfönstret och bar det vita förklädet.",
      holds: (a: Assignment) => a.room.hugo === "gard" && a.item.hugo === "vitt",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Alfabetet baklänges",
      hint: "A blir Z, B blir Y, C blir X. Jämför exemplet. Samma spegling gäller meddelandet.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Ett ord",
      blocks: [
        {
          type: "p",
          text: "Receptkortet i källaren är speglat i alfabetet. Exemplet visar hela regeln. Alfabetet är A till Z, utan å, ä och ö. Samma regel gäller meddelandet.",
        },
        { type: "example", from: "JUL", to: "QFO" },
        { type: "p", text: "Meddelandet: I V X V K G" },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["recept", "receptet"] },
      close: [
        { value: "jul", message: "Jul är exemplet, inte meddelandet." },
        { value: "recep", message: "En bokstav till. Sex bokstäver." },
      ],
      reveal: "I→R, V→E, X→C, V→E, K→P, G→T. Ordet är recept.",
      clueTitle: "Sagas förkläde",
      clueText: "Saga bar inte det röda förklädet.",
      holds: (a: Assignment) => a.item.saga !== "rott",
    },
  ],
  bonus: {
    title: "Gården och det svarta",
    text: "Hugo stod på gården. Saga bar det svarta förklädet.",
    holds: (a: Assignment) => a.room.hugo === "gard" && a.item.saga === "svart",
  },
  weekend: {
    title: "Receptboken på Brukshotellet",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog receptboken?",
    intro: [
      "Brukshotellet, dagen efter julbordet. Mellan klockan 14:00 och 14:30 försvinner husets handskrivna receptbok ur vinkällaren.",
      "Trappan var nyskurad. När hyllan står tom har exakt ett par skor gått ner. Den som gick ner tog boken.",
      "Under den halvtimmen fanns fyra personer på var sin plats: salongen, köket, vinkällaren och gården. Var och en bar ett eget förkläde — svart, vitt, grönt eller rött. Ingen delade plats eller förkläde.",
      "Ledtrådarna på bevistavlan är kontrollerade fakta. Det de fyra säger här är bara deras alibin.",
    ],
    suspects: [
      {
        id: "saga",
        name: "Saga Lind",
        role: "Kock",
        claim: "Jag stod i köket och diskade.",
        claimRoom: "kok",
      },
      {
        id: "folke",
        name: "Folke Åker",
        role: "Hovmästare",
        claim: "Jag satt i salongen och vek servetter.",
        claimRoom: "salong",
      },
      {
        id: "mira",
        name: "Mira Holm",
        role: "Sommelier",
        claim: "Jag satt i salongen och skrev vinlistan.",
        claimRoom: "salong",
      },
      {
        id: "hugo",
        name: "Hugo Ek",
        role: "Portier",
        claim: "Jag stod på gården och tog emot ved.",
        claimRoom: "gard",
      },
    ],
    alibis: [
      { id: "fel-salong", text: "Tjuven påstod sig sitta i salongen, men stod i vinkällaren." },
      { id: "fel-kok", text: "Tjuven påstod sig stå i köket, men stod i vinkällaren." },
      { id: "fel-gard", text: "Tjuven påstod sig stå på gården, men stod i vinkällaren." },
      { id: "fel-kallare", text: "Tjuven påstod sig stå i vinkällaren, men stod i köket." },
    ],
    culprit: "mira",
    alibi: "fel-salong",
    solution: [
      "Hugo stod på gården i vitt förkläde. Han var alltså inte i källaren, och hans alibi håller.",
      "Den som satt i salongen bar grönt. Folke bar inte rött och satt inte i köket. Vitt har Hugo, så Folke satt i salongen i grönt. Hans alibi håller.",
      "Mira stod inte i köket och bar inte vitt. Rött är kvar bland de två som inte har grönt eller vitt — Saga och Mira. Saga bar inte rött, så Mira bar rött.",
      "Kvar åt Saga är köket i svart. Hennes alibi håller. Då står Mira i vinkällaren. Hon tog receptboken.",
      "Mira påstod att hon satt i salongen. Det är alibit som spricker. Folke var den som faktiskt satt i salongen.",
    ],
  },
};
