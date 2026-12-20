import type { Assignment, WeekPack } from "../types";

/**
 * Vecka 1 — Herrgård Solvik.
 * Varje vardags `holds` är exakt det som står i ledtrådstexten.
 * `npm test` kräver att de fem tillsammans ger en enda lösning,
 * och att mysteriet inte längre är entydigt om någon tas bort.
 */
export const week01: WeekPack = {
  id: "v1",
  label: "v.1",
  title: "Herrgård Solvik",
  season: "Vecka 1",
  monday: "2026-12-14",
  people: ["elin", "nils", "maja", "oskar"],
  rooms: ["musik", "matsal", "veranda", "bibliotek"],
  items: ["graddvit", "marinbla", "svart", "rostbrun"],
  crimeRoom: "bibliotek",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Mitt i ordet",
      hint: "Tredje bokstaven är bokstav nummer tre. De fem, uppifrån och ned, bildar ett substantiv för en lång berättelse.",
      answerLabel: "Ordet av de tredje bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem anagram. Varje definition pekar ut exakt ett svenskt ord på fem bokstäver. Ta den tredje bokstaven i varje ord. Tillsammans, uppifrån och ned, är det dagens svar.",
        },
        {
          type: "anagrams",
          rows: [
            {
              scramble: "SOROR",
              clue: "Blommor med taggar, i plural.",
              answer: "rosor",
              near: [],
            },
            {
              scramble: "TAKSA",
              clue: "Svartvit fågel som gärna plockar åt sig glänsande saker.",
              answer: "skata",
              near: [
                { word: "kasta", message: "Ett verb, inte fågeln." },
                { word: "sakta", message: "Det betyder långsamt, inte en fågel." },
                { word: "taska", message: "En väska, inte fågeln i definitionen." },
              ],
            },
            {
              scramble: "LEGES",
              clue: "Tygstycket som fångar vinden på en båt.",
              answer: "segel",
              near: [{ word: "segle", message: "Det är verbet. Här söker vi substantivet." }],
            },
            {
              scramble: "LAGAD",
              clue: "Rovfågel med kluven stjärt. Grundform, fem bokstäver — samma ord som hörs i rödglada.",
              answer: "glada",
              near: [
                { word: "lagad", message: "Det betyder reparerad, inte en fågel." },
                { word: "lagda", message: "En verbform. Definitionen pekar på fågeln." },
              ],
            },
            {
              scramble: "ASPEN",
              clue: "Gul, stark krydda gjord på frön.",
              answer: "senap",
              near: [
                { word: "aspen", message: "Det är trädet. Definitionen pekar på kryddan." },
                { word: "pensa", message: "Ett verb. Vi söker substantivet." },
              ],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["sagan"] },
      close: [
        { value: "saga", message: "Nästan. Det är fem bokstäver, inte fyra." },
        { value: "en saga", message: "Nästan. Räkna alla fem tredje bokstäverna, i bestämd form." },
        {
          value: "rosor skata segel glada senap",
          message: "Det är de fem orden. Svaret är ordet som tredje bokstäverna bildar.",
        },
      ],
      reveal: "Tredje bokstäverna är S, A, G, A och N. Tillsammans blir det sagan.",
      clueTitle: "Pianostämmaren",
      clueText:
        "Pianostämmaren såg Elin i musikrummet under hela tidsfönstret, klockan 15:00–15:30. Hon bar gräddvit rock.",
      holds: (a: Assignment) => a.room.elin === "musik" && a.item.elin === "graddvit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den tomma koppen",
      hint: "Börja med Hedvig. Om hon talar sanning, gör Freja det också — och då kan ingen av dem vara den enda lögnaren. Se vems påstående som då måste vara falskt.",
      answerLabel: "Vem drack upp koppen?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "Tre gäster, tre koppar, en lögnare. Den som dricker upp sin kopp ljuger. De andra två talar sanning.",
        },
        {
          type: "rules",
          items: [
            "Freja, Gustaf och Hedvig har var sin kopp: en med kaffe, en med te och en med choklad.",
            "Exakt en kopp töms. Den som tömmer den ljuger.",
            "De andra två talar sanning.",
          ],
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Freja", text: "Jag drack inte upp kaffet." },
            { speaker: "Gustaf", text: "Chokladen är inte tom." },
            { speaker: "Hedvig", text: "Freja talar sanning." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "gustaf",
        filler: ["det", "var", "drack", "upp", "chokladen", "choklad", "koppen", "kopp", "sin", "den", "tomma", "som"],
      },
      close: [{ value: "gustav", message: "Namnet stavas med f: Gustaf." }],
      reveal:
        "Hedvigs mening står och faller med Frejas, så de kan inte vara den enda lögnaren. Gustaf ljuger, chokladen är alltså tom, och det var han som drack upp den.",
      clueTitle: "Tråden i låset",
      clueText:
        "I skåpets lås satt en marinblå ylletråd. Den som bar marinblå rock satt i biblioteket.",
      holds: (a: Assignment) => {
        const navy = Object.keys(a.item).find((person) => a.item[person] === "marinbla");
        return navy !== undefined && a.room[navy] === "bibliotek";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Fyra av orden är träd. Regn är inte ett träd, så efterledet kan inte vara något som bara hör ihop med träd, som kott eller ved. Tänk på ett stort område — också ett tropiskt.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled passar vart och ett av orden och ger ett vanligt sammansatt ord. Efterledet är ett substantiv på fyra bokstäver.",
        },
        { type: "compounds", words: ["gran", "tall", "björk", "bok", "regn"] },
      ],
      accept: { kind: "one-of", values: ["skog", "skogen", "en skog"] },
      close: [
        { value: "skogar", message: "Obestämd form singular räcker, utan -ar." },
        { value: "ved", message: "Ved är tre bokstäver, och regnved är inget vanligt ord." },
        { value: "kott", message: "Regn bildar inget vanligt ord med det efterledet." },
        { value: "regnskog", message: "Det är ett av de sammansatta orden. Skriv bara efterledet." },
        { value: "trad", message: "Regn bildar inget vanligt ord med det efterledet." },
        { value: "träd", message: "Regn bildar inget vanligt ord med det efterledet." },
      ],
      reveal: "granskog, tallskog, björkskog, bokskog och regnskog. Efterledet är skog.",
      clueTitle: "Rocken på verandan",
      clueText: "Värden minns personen på verandan. Den rocken var svart.",
      holds: (a: Assignment) => {
        const guest = Object.keys(a.room).find((person) => a.room[person] === "veranda");
        return guest !== undefined && a.item[guest] === "svart";
      },
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Logik",
      title: "Fem stolar",
      hint: "Lås först mitten och platserna direkt intill Carl. Einar har redan tagit en ände. En person och en plats blir kvar.",
      answerLabel: "Ordningen från vänster",
      placeholder: "Fem namn",
      blocks: [
        {
          type: "p",
          text: "Fem personer sitter på rad, från vänster (plats 1) till höger (plats 5): Agnes, Berit, Carl, Disa och Einar. Skriv namnen i den ordning de sitter.",
        },
        {
          type: "ol",
          items: [
            "Carl sitter i mitten.",
            "Berit sitter omedelbart till höger om Carl.",
            "Einar sitter längst till höger.",
            "Agnes sitter omedelbart till vänster om Carl.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["disa", "agnes", "carl", "berit", "einar"] },
      close: [],
      reveal: "Plats 1 till 5: Disa, Agnes, Carl, Berit, Einar. Disa blir kvar längst till vänster.",
      clueTitle: "Portvaktens lista",
      clueText:
        "Portvakten är säker på två saker: Maja satt inte i matsalen, och den marinblå rocken var inte hennes.",
      holds: (a: Assignment) => a.room.maja !== "matsal" && a.item.maja !== "marinbla",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Ord & logik",
      title: "Lappens siffror",
      hint: "Jämför exemplet med bokstävernas vanliga plats. S är 19 men skrivs som 20, O är 15 men skrivs som 17, L är 12 men skrivs som 15. Tillägget är 1 för första bokstaven, 2 för andra, 3 för tredje.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Ett ord",
      blocks: [
        {
          type: "p",
          text: "En lapp i biblioteket är skriven i siffror. Exemplet visar hela regeln. Alfabetet är A till Z, utan å, ä och ö. A är 1. Samma regel gäller meddelandet.",
        },
        { type: "example", from: "SOL", to: "20  17  15" },
        { type: "cipher", numbers: [9, 7, 16, 16, 14, 13] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["hemlig"] },
      close: [
        { value: "hemligt", message: "Koden ger grundformen, utan t på slutet." },
        { value: "hemlighet", message: "Kortare än så. Sex bokstäver." },
        { value: "sol", message: "Sol är exemplet, inte meddelandet." },
      ],
      reveal: "9−1 = H, 7−2 = E, 16−3 = M, 16−4 = L, 14−5 = I, 13−6 = G. Ordet är hemlig.",
      clueTitle: "Garderobslistan",
      clueText: "Garderobslistan visar att Nils inte bar den rostbruna rocken.",
      holds: (a: Assignment) => a.item.nils !== "rostbrun",
    },
  ],
  bonus: {
    title: "Husföreståndarens minnesbild",
    text: "Husföreståndaren såg Oskar i matsalen under hela halvtimmen. Han bar den rostbruna rocken.",
    holds: (a: Assignment) => a.room.oskar === "matsal" && a.item.oskar === "rostbrun",
  },
  weekend: {
    title: "Broschen på Solvik",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog broschen?",
    intro: [
      "Herrgård Solvik, en vintrig eftermiddag. Mellan klockan 15:00 och 15:30 försvinner en gammal bärnstensbrosch ur det låsta glasskåpet i biblioteket.",
      "Husföreståndaren hade pudrat tröskeln med kritdamm strax före tre. När skåpet står tomt har exakt ett par skor gått in. Den som gick in tog broschen.",
      "Under den halvtimmen satt fyra gäster i varsitt rum: musikrummet, matsalen, verandan och biblioteket. Var och en bar en egen rock — gräddvit, marinblå, svart eller rostbrun. Ingen delade rum eller rock.",
      "Ledtrådarna på bevistavlan är kontrollerade fakta. Det gästerna säger här är bara deras alibin.",
    ],
    suspects: [
      {
        id: "elin",
        name: "Elin Vinter",
        role: "Pianist",
        claim: "Jag satt i musikrummet och övade hela tiden.",
        claimRoom: "musik",
      },
      {
        id: "nils",
        name: "Nils Berg",
        role: "Antikhandlare",
        claim: "Jag satt i matsalen och förhandlade om ett silverskrin.",
        claimRoom: "matsal",
      },
      {
        id: "maja",
        name: "Maja Ström",
        role: "Journalist",
        claim: "Jag satt på verandan och intervjuade värden.",
        claimRoom: "veranda",
      },
      {
        id: "oskar",
        name: "Oskar Lind",
        role: "Fotograf",
        claim: "Jag satt i biblioteket och läste.",
        claimRoom: "bibliotek",
      },
    ],
    alibis: [
      { id: "fel-musik", text: "Tjuven påstod sig sitta i musikrummet, men satt i biblioteket." },
      { id: "fel-matsal", text: "Tjuven påstod sig sitta i matsalen, men satt i biblioteket." },
      { id: "fel-veranda", text: "Tjuven påstod sig sitta på verandan, men satt i biblioteket." },
      { id: "fel-bibliotek", text: "Tjuven påstod sig sitta i biblioteket, men satt i matsalen." },
    ],
    culprit: "nils",
    alibi: "fel-matsal",
    solution: [
      "Elin satt i musikrummet i gräddvit rock. Hon var alltså inte i biblioteket.",
      "Den marinblå rocken satt i biblioteket, och den svarta på verandan. Då återstår den rostbruna rocken i matsalen — och den gräddvita i musikrummet, vilket stämmer med Elin.",
      "Maja satt inte i matsalen och bar inte marinblått. Marinblått är biblioteket, så hon var inte där heller. Musikrummet höll Elin. Alltså satt Maja på verandan i svart rock. Hennes alibi håller.",
      "Kvar åt Nils och Oskar är biblioteket i marinblått och matsalen i rostbrunt. Nils bar inte rostbrunt, så han satt inte i matsalen. Han satt i biblioteket. Oskar satt i matsalen.",
      "Bara en person korsade tröskeln. Det var Nils Berg, och han tog broschen. Han påstod att han satt i matsalen. Det är alibit som spricker.",
      "Oskar ljög också: han påstod att han läste i biblioteket, men han satt i matsalen. Fel rum för att vara tjuven.",
    ],
  },
};
