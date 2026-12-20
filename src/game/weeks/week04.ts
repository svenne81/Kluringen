import type { Assignment, WeekPack } from "../types";

function personWith(a: Assignment, item: string): string | undefined {
  return Object.keys(a.item).find((person) => a.item[person] === item);
}

/**
 * Vecka 4 — Observatoriet på Kvarnberget.
 */
export const week04: WeekPack = {
  id: "v4",
  label: "v.4",
  title: "Observatoriet på Kvarnberget",
  season: "Vecka 4",
  monday: "2027-01-04",
  people: ["alma", "vidar", "klara", "sten"],
  rooms: ["kupol", "bibliotek", "verkstad", "terrass"],
  items: ["vita", "svarta", "bruna", "bla"],
  crimeRoom: "kupol",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Ordet i kanten",
      hint: "Läs första bokstaven i varje rad. Tillsammans blir det något man tittar på himlen med.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Sju bokstäver",
      blocks: [
        {
          type: "p",
          text: "Sju rader ur nattvaktens bok. Ta första bokstaven i varje rad. Tillsammans, uppifrån och ned, är det dagens svar.",
        },
        {
          type: "ol",
          items: [
            "Kupolen vreds mot norr strax efter midnatt.",
            "Iskristallerna satt kvar på räcket.",
            "Kikaren låg i sitt fodral, men locket var öppet.",
            "Anteckningen om kometen saknades.",
            "Ritningen över stjärnkartan var borta.",
            "En handske låg kvar på trappan.",
            "Nyckeln till kupolen hängde inte på kroken.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["kikaren", "kikare"] },
      close: [
        { value: "kikar", message: "Sju rader ger sju bokstäver, i bestämd form." },
        { value: "kupol", message: "Kupol är bara första raden. Ta alla sju begynnelsebokstäverna." },
      ],
      reveal: "K, I, K, A, R, E och N. Ordet är kikaren.",
      clueTitle: "Sten på terrassen",
      clueText: "Sten stod på terrassen under hela tidsfönstret och bar de vita handskarna.",
      holds: (a: Assignment) => a.room.sten === "terrass" && a.item.sten === "vita",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Fem nattpass",
      hint: "Lås först mitten. Den som sitter omedelbart till höger om mitten är given. En person blir kvar längst till vänster.",
      answerLabel: "Ordningen från vänster",
      placeholder: "Fem namn",
      blocks: [
        {
          type: "p",
          text: "Fem observatörer sitter på rad vid pulpeten, från vänster (plats 1) till höger (plats 5): Pia, Rune, Signe, Tove och Uno. Skriv namnen i den ordning de sitter.",
        },
        {
          type: "ol",
          items: [
            "Signe sitter i mitten.",
            "Tove sitter omedelbart till höger om Signe.",
            "Uno sitter längst till höger.",
            "Rune sitter omedelbart till vänster om Signe.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["pia", "rune", "signe", "tove", "uno"] },
      close: [],
      reveal: "Plats 1 till 5: Pia, Rune, Signe, Tove, Uno. Pia blir kvar längst till vänster.",
      clueTitle: "Klaras handskar",
      clueText: "Klara stod inte i verkstaden, och de svarta handskarna var inte hennes.",
      holds: (a: Assignment) => a.room.klara !== "verkstad" && a.item.klara !== "svarta",
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Kupolens grader",
      hint: "Varje steg lägger till nästa udda tal: först 1, sedan 3, sedan 5, sedan 7. Från 20: 21, 24, 29, 36.",
      answerLabel: "Nästa gradtal",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "Kupolen vrids i steg. Gradtalen i journalen följer samma regel. Vilket tal kommer härnäst?",
        },
        { type: "cipher", numbers: [20, 21, 24, 29, 36] },
      ],
      accept: { kind: "one-of", values: ["45", "fyrtiofem"] },
      close: [
        { value: "43", message: "Skillnaderna är 1, 3, 5, 7 och sedan 9 — inte 7 igen." },
        { value: "44", message: "Nästa skillnad är nio, inte åtta. 36 + 9 = 45." },
        { value: "42", message: "Titta på hur mycket talen ökar: 1, 3, 5, 7 …" },
      ],
      reveal: "Skillnaderna är 1, 3, 5, 7 och sedan 9. 36 + 9 = 45.",
      clueTitle: "De blå handskarna",
      clueText: "Den som bar de blå handskarna stod i verkstaden.",
      holds: (a: Assignment) => {
        const guest = personWith(a, "bla");
        return guest !== undefined && a.room[guest] === "verkstad";
      },
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Tänk på en lysande prick på himlen — eller den som syns när man önskar något.",
      answerLabel: "Efterledet",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled passar vart och ett av orden och ger ett vanligt sammansatt ord. Efterledet är ett substantiv på fem bokstäver.",
        },
        { type: "compounds", words: ["afton", "nord", "jul", "önske", "film"] },
      ],
      accept: { kind: "one-of", values: ["stjärna", "stjarnan", "stjärnan", "en stjärna"] },
      close: [
        { value: "stjarna", message: "Skriv ordet med ä: stjärna." },
        { value: "ljus", message: "Nordljus är ett ord, men film och önske bildar inte samma efterled med ljus." },
        { value: "karta", message: "Nordkarta och filmkarta är inte de vanliga orden här." },
      ],
      reveal: "aftonstjärna, nordstjärna, julstjärna, önskestjärna och filmstjärna. Efterledet är stjärna.",
      clueTitle: "Vidars plats",
      clueText: "Vidar stod inte på terrassen, och de svarta handskarna var inte hans.",
      holds: (a: Assignment) => a.room.vidar !== "terrass" && a.item.vidar !== "svarta",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Lappens siffror",
      hint: "Samma regel som ett enkelt positionsskifte: A är 1, och varje bokstav får dessutom sitt platsnummer. Första bokstaven plus 1, andra plus 2, och så vidare. Gör tvärtom.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Ett ord",
      blocks: [
        {
          type: "p",
          text: "En lapp i kupolen är skriven i siffror. Exemplet visar hela regeln. Alfabetet är A till Z, utan å, ä och ö. A är 1. Samma regel gäller meddelandet.",
        },
        { type: "example", from: "NATT", to: "15  3  23  24" },
        { type: "cipher", numbers: [12, 17, 16, 9, 25, 11, 21] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kometen"] },
      close: [
        { value: "natt", message: "Natt är exemplet, inte meddelandet." },
        { value: "komet", message: "Koden ger bestämd form: kometen." },
      ],
      reveal: "12−1 = K, 17−2 = O, 16−3 = M, 9−4 = E, 25−5 = T, 11−6 = E, 21−7 = N. Ordet är kometen.",
      clueTitle: "Almas plats",
      clueText: "Alma stod inte i kupolen, och de vita handskarna var inte hennes.",
      holds: (a: Assignment) => a.room.alma !== "kupol" && a.item.alma !== "vita",
    },
  ],
  bonus: {
    title: "Biblioteket och de bruna",
    text: "Alma satt i biblioteket. Klara bar de bruna handskarna.",
    holds: (a: Assignment) => a.room.alma === "bibliotek" && a.item.klara === "bruna",
  },
  weekend: {
    title: "Stjärnkartan på Kvarnberget",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog stjärnkartan?",
    intro: [
      "Observatoriet på Kvarnberget, en klar januarikväll. Mellan klockan 21:00 och 21:30 försvinner den gamla stjärnkartan ur kupolen.",
      "Trappan var nysopad. När kartfodralet står tomt har exakt ett par skor gått upp. Den som gick upp tog kartan.",
      "Under den halvtimmen fanns fyra personer på var sin plats: kupolen, biblioteket, verkstaden och terrassen. Var och en bar ett eget par handskar — vita, svarta, bruna eller blå. Ingen delade plats eller handskar.",
      "Ledtrådarna på bevistavlan är kontrollerade fakta. Det de fyra säger här är bara deras alibin.",
    ],
    suspects: [
      {
        id: "alma",
        name: "Alma Vik",
        role: "Bibliotekarie",
        claim: "Jag satt i biblioteket och katalogiserade.",
        claimRoom: "bibliotek",
      },
      {
        id: "vidar",
        name: "Vidar Holm",
        role: "Tekniker",
        claim: "Jag stod i verkstaden och lagade uret.",
        claimRoom: "verkstad",
      },
      {
        id: "klara",
        name: "Klara Ek",
        role: "Astronom",
        claim: "Jag stod på terrassen och såg efter norrskenet.",
        claimRoom: "terrass",
      },
      {
        id: "sten",
        name: "Sten Åker",
        role: "Nattvakt",
        claim: "Jag stod på terrassen och rökte.",
        claimRoom: "terrass",
      },
    ],
    alibis: [
      { id: "fel-terrass", text: "Tjuven påstod sig stå på terrassen, men stod i kupolen." },
      { id: "fel-bibliotek", text: "Tjuven påstod sig sitta i biblioteket, men stod i kupolen." },
      { id: "fel-verkstad", text: "Tjuven påstod sig stå i verkstaden, men stod i kupolen." },
      { id: "fel-kupol", text: "Tjuven påstod sig stå i kupolen, men satt i biblioteket." },
    ],
    culprit: "klara",
    alibi: "fel-terrass",
    solution: [
      "Sten stod på terrassen i vita handskar. Han var alltså inte i kupolen, och hans alibi håller.",
      "De blå handskarna var i verkstaden. Alma stod inte i kupolen och bar inte vitt. Vitt har Sten, så Alma satt i biblioteket. Hennes alibi håller.",
      "Klara stod inte i verkstaden och bar inte svart. Vidar stod inte på terrassen och bar inte svart. Terrassen har Sten. Alltså stod Vidar i verkstaden — och då bar han de blå handskarna. Hans alibi håller.",
      "Kvar i kupolen är Klara, i bruna handskar. Hon tog stjärnkartan.",
      "Klara påstod att hon stod på terrassen. Det är alibit som spricker. Sten var den som faktiskt stod på terrassen.",
    ],
  },
};
