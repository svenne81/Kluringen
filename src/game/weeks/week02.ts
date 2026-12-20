import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 2 — Fyrplatsen på Väderön.
 */
export const week02: WeekPack = {
  id: "v2",
  label: "v.2",
  title: "Fyrplatsen på Väderön",
  season: "Vecka 2",
  monday: "2026-12-21",
  people: ["liv", "teo", "nora", "ivar"],
  rooms: ["fyren", "sjobod", "kok", "brygga"],
  items: ["rod", "gul", "gra", "bla"],
  crimeRoom: "fyren",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Siffra",
      title: "Loggbokens tal",
      hint: "Titta på skillnaden mellan talen. 9 − 4 är 5, 19 − 9 är 10, 39 − 19 är 20. Skillnaden fördubblas varje gång.",
      answerLabel: "Nästa tal i loggboken",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "I fyrens loggbok står en rad tal. Regeln är densamma hela vägen. Vilket tal kommer härnäst?",
        },
        { type: "cipher", numbers: [4, 9, 19, 39] },
      ],
      accept: { kind: "one-of", values: ["79", "sjuttionio", "sjuttinio"] },
      close: [
        { value: "78", message: "Nästan. Regeln är gånger två, plus ett — inte bara gånger två." },
        { value: "80", message: "Nästan. 39 gånger två är 78, och sedan ska ett läggas till." },
        { value: "59", message: "Det är plus tjugo. Skillnaden ska fördubblas, inte stanna." },
      ],
      reveal: "4×2+1 = 9, 9×2+1 = 19, 19×2+1 = 39, 39×2+1 = 79.",
      clueTitle: "Målarens plats",
      clueText: "Nora satt inte i sjöboden, och den blå halsduken var inte hennes.",
      holds: (a: Assignment) => a.room.nora !== "sjobod" && a.item.nora !== "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Ord",
      title: "Begynnelseorden",
      hint: "Läs bara första bokstaven i varje mening, uppifrån och ned. Det blir en plats på ön.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem korta rader ur lotsens anteckning. Ta första bokstaven i varje rad. Tillsammans, uppifrån och ned, är det dagens svar.",
        },
        {
          type: "ol",
          items: [
            "Fyren släcktes först klockan sex.",
            "Ytterdörren stod på glänt mot vinden.",
            "Räddningsvästen hängde inte på sin krok.",
            "Ekan låg uppdragen ovanför tången.",
            "Nyckeln till fyren saknades i skåpet.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["fyren", "fyren."] },
      close: [
        { value: "fyr", message: "Nästan. Ta med alla fem begynnelsebokstäverna." },
        { value: "fyre", message: "En bokstav till. Fem rader ger fem bokstäver." },
      ],
      reveal: "F, Y, R, E och N. Ordet är fyren.",
      clueTitle: "Teo vid sjöboden",
      clueText: "Lotsen är säker: Teo syntes inte vid sjöboden under tidsfönstret.",
      holds: (a: Assignment) => a.room.teo !== "sjobod",
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Logik",
      title: "Tre lotsar, en nyckel",
      hint: "Anta i tur och ordning att Bo, Cia eller Disa tog nyckeln. Bara ett antagande gör att exakt en person ljuger.",
      answerLabel: "Vem tog mässingsnyckeln?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "En mässingsnyckel är borta. Bo, Cia och Disa lämnar var sitt besked. Exakt en av dem ljuger. De andra två talar sanning. Den som ljuger tog nyckeln.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Bo", text: "Cia tog nyckeln." },
            { speaker: "Cia", text: "Jag tog den inte." },
            { speaker: "Disa", text: "Bo tog den inte." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "cia",
        filler: ["det", "var", "tog", "nyckeln", "massingsnyckeln", "mässingsnyckeln", "som"],
      },
      close: [
        { value: "bo", message: "Om Bo tog nyckeln blir fler än en lögnare. Prova nästa namn." },
        { value: "disa", message: "Disas besked kan vara sant. Det är inte hon som ljuger." },
      ],
      reveal:
        "Om Cia tog nyckeln ljuger bara hon: Bo har rätt, Disa har rätt, och Cia nekar. Alltså var det Cia.",
      clueTitle: "Köket efter kaffet",
      clueText: "Ivar satt i köket under hela tidsfönstret och bar den röda halsduken.",
      holds: (a: Assignment) => a.room.ivar === "kok" && a.item.ivar === "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Tänk på det som syns i mörkret — från månen, från norr, från en låga och från fyren.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled passar vart och ett av orden och ger ett vanligt sammansatt ord. Efterledet är ett substantiv på fyra bokstäver.",
        },
        { type: "compounds", words: ["mån", "norr", "eld", "fyr", "ljus"] },
      ],
      accept: { kind: "one-of", values: ["sken", "skenet", "ett sken"] },
      close: [
        { value: "ljus", message: "Ljusken blir inget ord, och fyrljus är redan ett helt ord." },
        { value: "skenet", message: "Obestämd form räcker." },
        { value: "fyrsken", message: "Det är ett av de sammansatta orden. Skriv bara efterledet." },
      ],
      reveal: "månsken, norrsken, eldsken, fyrsken och ljussken. Efterledet är sken.",
      clueTitle: "Halsduken i fyren",
      clueText: "Den som gick in i fyren bar den gula halsduken.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "fyren");
        return guest !== undefined && a.item[guest] === "gul";
      },
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Tre steg fram",
      hint: "Varje bokstav i exemplet har flyttats tre steg framåt i alfabetet. F blev I, Y blev B eftersom alfabetet tar slut och börjar om. Gör tvärtom med meddelandet.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Ett ord",
      blocks: [
        {
          type: "p",
          text: "En lapp i sjöboden är skriven med ett enkelt skifte. Exemplet visar hela regeln. Alfabetet är A till Z, utan å, ä och ö. Samma regel gäller meddelandet.",
        },
        { type: "example", from: "FYR", to: "IBU" },
        {
          type: "p",
          text: "Meddelandet: O R J J E R N",
        },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["loggbok", "loggboken"] },
      close: [
        { value: "logg", message: "Längre än så. Sju bokstäver." },
        { value: "fyr", message: "Fyr är exemplet, inte meddelandet." },
      ],
      reveal: "Varje bokstav flyttas tre steg bakåt: O→L, R→O, J→G, J→G, E→B, R→O, N→K. Ordet är loggbok.",
      clueTitle: "Den gula halsduken",
      clueText: "Nora bar inte den gula halsduken.",
      holds: (a: Assignment) => a.item.nora !== "gul",
    },
  ],
  bonus: {
    title: "Livs blå halsduk",
    text: "Liv syntes i sjöboden hela tiden. Hon bar den blå halsduken.",
    holds: (a: Assignment) => a.room.liv === "sjobod" && a.item.liv === "bla",
  },
  weekend: {
    title: "Loggboken på Väderön",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog loggboken?",
    intro: [
      "Fyrplatsen på Väderön, en blåsig eftermiddag. Mellan klockan 16:00 och 16:30 försvinner fyrens loggbok ur det låsta skåpet högst upp i fyren.",
      "Tröskeln var nysopad. När skåpet står tomt har exakt ett par stövlar gått uppför trappan. Den som gick in tog loggboken.",
      "Under den halvtimmen fanns fyra personer på var sin plats: fyren, sjöboden, köket och bryggan. Var och en bar en egen halsduk — röd, gul, grå eller blå. Ingen delade plats eller halsduk.",
      "Ledtrådarna på bevistavlan är kontrollerade fakta. Det de fyra säger här är bara deras alibin.",
    ],
    suspects: [
      {
        id: "liv",
        name: "Liv Holm",
        role: "Fyrvaktare",
        claim: "Jag satt i sjöboden och lagade en lykta.",
        claimRoom: "sjobod",
      },
      {
        id: "teo",
        name: "Teo Sand",
        role: "Dykare",
        claim: "Jag stod på bryggan och såg efter båten.",
        claimRoom: "brygga",
      },
      {
        id: "nora",
        name: "Nora Ek",
        role: "Målare",
        claim: "Jag satt på bryggan och skissade fyren.",
        claimRoom: "brygga",
      },
      {
        id: "ivar",
        name: "Ivar Dahl",
        role: "Lots",
        claim: "Jag satt i köket och drack kaffe.",
        claimRoom: "kok",
      },
    ],
    alibis: [
      { id: "fel-sjobod", text: "Tjuven påstod sig vara i sjöboden, men var i fyren." },
      { id: "fel-kok", text: "Tjuven påstod sig sitta i köket, men var i fyren." },
      { id: "fel-brygga", text: "Tjuven påstod sig vara på bryggan, men var i fyren." },
      { id: "fel-fyren", text: "Tjuven påstod sig vara i fyren, men var i köket." },
    ],
    culprit: "teo",
    alibi: "fel-brygga",
    solution: [
      "Ivar satt i köket i röd halsduk. Han var alltså inte i fyren, och hans alibi håller.",
      "Nora bar inte blått och satt inte i sjöboden. Hon bar inte heller gult. Den gula halsduken var i fyren, så Nora var inte där. Kvar åt henne är bryggan i grått. Hennes alibi håller.",
      "Liv kan inte ha den röda halsduken — den har Ivar. Teo syntes inte vid sjöboden. Alltså satt Liv i sjöboden. Då återstår den blå halsduken åt henne.",
      "Kvar i fyren är Teo, och den gula halsduken sitter där. Teo tog loggboken.",
      "Teo påstod att han stod på bryggan. Det är alibit som spricker. Nora var den som faktiskt satt på bryggan.",
    ],
  },
};
