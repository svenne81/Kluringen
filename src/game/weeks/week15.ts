import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 15 — Linnéparkens orangeri i Uppsala.
 */
export const week15: WeekPack = {
  id: "v15",
  label: "v.15",
  title: "Linnéparkens orangeri i Uppsala",
  season: "Vecka 15",
  monday: "2027-03-22",
  people: ["vera", "wilhelm", "ylva", "zack"],
  rooms: ["vaxthus", "herbarium", "pottbod", "terrass"],
  items: ["grona", "gula", "svarta", "bla"],
  crimeRoom: "vaxthus",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Siffra",
      title: "Fuktighetsmätaren",
      hint: "Talen sjunker med ett mindre steg för varje mätning: −8, −7, −6, −5. Nästa steg är −4.",
      answerLabel: "Nästa tal i mätningen",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "På växthusets vägg sitter en logg med fem tal från morgonens mätningar. Mönstret fortsätter likadant. Vilket tal kommer näst?",
        },
        { type: "cipher", numbers: [80, 72, 65, 59, 54] },
      ],
      accept: { kind: "one-of", values: ["50", "femtio"] },
      close: [
        { value: "49", message: "Det är minus fem igen. Steget minskar med ett varje gång." },
        { value: "51", message: "Nästan. 54 minus 4 är 50." },
      ],
      reveal: "Skillnaderna är −8, −7, −6, −5 och −4. 54 − 4 = 50.",
      clueTitle: "Vera på terrassen",
      clueText: "Vera stod ute på terrassen hela förmiddagen i sina svarta stövlar.",
      holds: (a: Assignment) => a.room.vera === "terrass" && a.item.vera === "svarta",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Ord",
      title: "Botanikerns blad",
      hint: "Läs bara den första bokstaven i varje rad, uppifrån och ned.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem rader ur trädgårdsmästarens anteckningar kring vårdagjämningen. Första bokstaven i varje rad bildar dagens svar.",
        },
        {
          type: "ol",
          items: [
            "Frökapseln stod under glaskupan vid nio.",
            "Låset till växthuset var inte uppbrutet.",
            "Orangeriets dörr stod en springa öppen mot söder.",
            "Rabatterna på terrassen var nykrattade efter regnet.",
            "Allt som fanns kvar var en torr jordfläck på bordet.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["flora", "floran"] },
      close: [
        { value: "flor", message: "Fem rader ger fem bokstäver. Ta med A:et på slutet." },
      ],
      reveal: "F, L, O, R och A bildar ordet flora.",
      clueTitle: "Stövlarna i växthuset",
      clueText: "Den som gick in i växthuset bar de gula gummistövlarna.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "vaxthus");
        return guest !== undefined && a.item[guest] === "gula";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Logik",
      title: "Den öppna glasdörren",
      hint: "Testa Beda, Folke och Greta i tur och ordning. Bara en ger exakt en lögnare som dessutom är den skyldige.",
      answerLabel: "Vem lämnade dörren på glänt?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "Glasdörren till kaktusrummet har lämnats på glänt i nattkylan. Beda, Folke och Greta ger var sitt besked. Exakt en av dem ljuger, och den som ljuger gjorde det.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Beda", text: "Jag lämnade inte dörren på glänt." },
            { speaker: "Folke", text: "Beda gjorde det." },
            { speaker: "Greta", text: "Folke gjorde det inte." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "beda",
        filler: ["det", "var", "lämnade", "lamnade", "dörren", "dorren", "gjorde", "som"],
      },
      close: [
        { value: "folke", message: "Om Folke gjorde det ljuger både han och Greta." },
        { value: "greta", message: "Om Greta gjorde det talar hon själv sanning, vilket inte stämmer med regeln." },
      ],
      reveal: "Om Beda gjorde det talar både Folke och Greta sanning, medan bara Beda ljuger. Det var Beda.",
      clueTitle: "Ylva och pottboden",
      clueText: "Ylva var inte i pottboden, och de blå stövlarna var inte hennes.",
      holds: (a: Assignment) => a.room.ylva !== "pottbod" && a.item.ylva !== "bla",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det som slår ut i rabatter, ängar och krukor — sex bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Sex bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på sex bokstäver passar efter vart och ett av de fem orden.",
        },
        { type: "compounds", words: ["sommar", "vår", "skogs", "ängs", "kruk"] },
      ],
      accept: { kind: "one-of", values: ["blomma", "blomman", "en blomma"] },
      close: [
        { value: "växt", message: "Ängsväxt är ovanligt och växt har bara fyra bokstäver." },
      ],
      reveal: "sommarblomma, vårblomma, skogsblomma, ängsblomma och krukblomma. Efterledet är blomma.",
      clueTitle: "Wilhelm utanför pottboden",
      clueText: "Trädgårdsmästaren är säker på att Wilhelm inte var i pottboden under halvtimmen.",
      holds: (a: Assignment) => a.room.wilhelm !== "pottbod",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Fem steg i vårsolen",
      hint: "Varje bokstav i exemplet har flyttats fem steg framåt (B→G, L→Q, A→F, D→I). Flytta varje bokstav i meddelandet fem steg bakåt.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        {
          type: "p",
          text: "På en träetikett i jorden står ett kodat ord. Exemplet visar regeln. Alfabetet är A till Z utan å, ä och ö.",
        },
        { type: "example", from: "BLAD", to: "GQFI" },
        { type: "p", text: "Meddelandet: U Q F S Y T W" },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["plantor", "plantorna"] },
      close: [
        { value: "blad", message: "BLAD är exemplet, inte meddelandet." },
      ],
      reveal: "Fem steg bakåt ger U→P, Q→L, F→A, S→N, Y→T, T→O, W→R. Ordet är plantor.",
      clueTitle: "Inte gult på Ylva",
      clueText: "Ylva bar inte de gula stövlarna.",
      holds: (a: Assignment) => a.item.ylva !== "gula",
    },
  ],
  bonus: {
    title: "Zack i pottboden",
    text: "Zack stod i pottboden hela tiden och bar de blå gummistövlarna.",
    holds: (a: Assignment) => a.room.zack === "pottbod" && a.item.zack === "bla",
  },
  weekend: {
    title: "Frökapseln i orangeriet",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog frökapseln?",
    intro: [
      "Linnéparkens orangeri i Uppsala, en klar morgon kring vårdagjämningen. Mellan klockan 09:00 och 09:30 försvinner en sällsynt frökapsel ur glaskupan i växthuset.",
      "Nyspolade plattor visar att bara ett par stövlar gick in i växthuset under halvtimmen. Den personen tog frökapseln.",
      "De fyra som arbetade i parken befann sig på var sin plats: växthuset, herbariet, pottboden och terrassen. Var och en bar egna gummistövlar — gröna, gula, svarta eller blå. Ingen delade plats eller stövelpar.",
      "Ledtrådarna på bevistavlan är säkra fakta. Uttalandena nedan är bara deras alibin.",
    ],
    suspects: [
      {
        id: "vera",
        name: "Vera Ekman",
        role: "Trädgårdsmästare",
        claim: "Jag stod ute på terrassen och klippte rosor.",
        claimRoom: "terrass",
      },
      {
        id: "wilhelm",
        name: "Wilhelm Nord",
        role: "Botaniker",
        claim: "Jag var i herbariet och pressade vårlök.",
        claimRoom: "herbarium",
      },
      {
        id: "ylva",
        name: "Ylva Forsberg",
        role: "Forskare",
        claim: "Jag var i herbariet och fotograferade blad.",
        claimRoom: "herbarium",
      },
      {
        id: "zack",
        name: "Zack Lindblad",
        role: "Praktikant",
        claim: "Jag var i pottboden och fyllde krukor med jord.",
        claimRoom: "pottbod",
      },
    ],
    alibis: [
      { id: "fel-terrass", text: "Tjuven påstod sig stå på terrassen, men var i växthuset." },
      { id: "fel-herbarium", text: "Tjuven påstod sig vara i herbariet, men var i växthuset." },
      { id: "fel-pottbod", text: "Tjuven påstod sig vara i pottboden, men var i växthuset." },
      { id: "fel-vaxthus", text: "Tjuven påstod sig vara i växthuset, men var i herbariet." },
    ],
    culprit: "wilhelm",
    alibi: "fel-herbarium",
    solution: [
      "Vera stod på terrassen i de svarta stövlarna. Hennes alibi håller.",
      "Varken Ylva eller Wilhelm var i pottboden, så Zack var i pottboden.",
      "Den som gick in i växthuset bar de gula stövlarna, och Ylva bar inte gult. Alltså var Ylva i herbariet och Wilhelm i växthuset i gula stövlar.",
      "Ylva bar inte de blå stövlarna, så hon hade de gröna och Zack de blå.",
      "Wilhelm tog frökapseln. Han påstod sig ha varit i herbariet, men där var Ylva — Wilhelms alibi spricker.",
    ],
  },
};
