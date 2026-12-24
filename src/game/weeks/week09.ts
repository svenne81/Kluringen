import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 9 — Strömteatern i Norrköping.
 */
export const week09: WeekPack = {
  id: "v9",
  label: "v.9",
  title: "Strömteatern i Norrköping",
  season: "Vecka 9",
  monday: "2027-02-08",
  people: ["rebecka", "simon", "therese", "viktor"],
  rooms: ["loge", "foaje", "scen", "syatelje"],
  items: ["lila", "guld", "svart", "gron"],
  crimeRoom: "loge",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Siffra",
      title: "Radnumren i salongen",
      hint: "Titta på skillnaderna mellan talen: +2, +4, +6, +8. Nästa steg är +10.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "I ljusbåset sitter en lapp med fem tal för premiärkvällens belysning. Samma mönster fortsätter. Vilket tal kommer härnäst?",
        },
        { type: "cipher", numbers: [1, 3, 7, 13, 21] },
      ],
      accept: { kind: "one-of", values: ["31", "trettioett"] },
      close: [
        { value: "29", message: "Det är plus åtta igen. Steget ökar med två varje gång." },
        { value: "30", message: "Nästan. 21 plus 10 är 31." },
      ],
      reveal: "Skillnaderna är +2, +4, +6, +8 och +10. 21 + 10 = 31.",
      clueTitle: "Therese i syateljén",
      clueText: "Therese satt i syateljén hela pausen och bar den svarta sjalen.",
      holds: (a: Assignment) => a.room.therese === "syatelje" && a.item.therese === "svart",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Ord",
      title: "Sufflörens lapp",
      hint: "Läs bara den första bokstaven i varje rad, uppifrån och ned.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem rader ur inspicientens anteckningsbok före genrepet. Första bokstaven i varje mening bildar dagens svar.",
        },
        {
          type: "ol",
          items: [
            "Mässingslampan i logen stod fortfarande tänd.",
            "Alla kostymer hängde på sina galgar i källaren.",
            "Någon hade lämnat sceningången olåst mot gården.",
            "Under spegeln låg ett tappat gem från pärmen.",
            "Strålkastarna släcktes punktligt klockan sju.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["manus", "manuset"] },
      close: [
        { value: "manu", message: "Fem rader ger fem bokstäver. Ta med S:et." },
      ],
      reveal: "M, A, N, U och S bildar ordet manus.",
      clueTitle: "Viktors spår",
      clueText: "Viktor var inte uppe på scenen, och den gröna sjalen var inte hans.",
      holds: (a: Assignment) => a.room.viktor !== "scen" && a.item.viktor !== "gron",
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Logik",
      title: "Det spruckna färgfiltret",
      hint: "Prova Kalle, Maja och Stina i tur och ordning. Bara en ger exakt en lögnare som dessutom är den skyldige.",
      answerLabel: "Vem tappade filtret?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "Ett glasfilter till scenljuset har gått i kras. Kalle, Maja och Stina tillfrågas. Exakt en av dem ljuger, och den som ljuger tappade filtret.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Kalle", text: "Stina tappade filtret." },
            { speaker: "Maja", text: "Kalle gjorde det inte." },
            { speaker: "Stina", text: "Jag tappade det inte." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "stina",
        filler: ["det", "var", "tappade", "filtret", "gjorde", "som"],
      },
      close: [
        { value: "kalle", message: "Om Kalle tappade filtret ljuger både han och Maja." },
        { value: "maja", message: "Om Maja tappade filtret talar hon själv sanning, vilket inte stämmer med regeln." },
      ],
      reveal: "Om Stina tappade filtret talar både Kalle och Maja sanning, medan bara Stina ljuger. Det var Stina.",
      clueTitle: "Simon utanför scenen",
      clueText: "Ljusteknikern bekräftar att Simon inte var uppe på scenen under pausen.",
      holds: (a: Assignment) => a.room.simon !== "scen",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Ett stort rum där många människor kan samlas — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på tre bokstäver passar efter vart och ett av orden.",
        },
        { type: "compounds", words: ["teater", "konsert", "biograf", "mat", "fest"] },
      ],
      accept: { kind: "one-of", values: ["sal", "salen", "en sal"] },
      close: [
        { value: "rum", message: "Biografrum och konsertrum är inte de vanliga sammansättningarna." },
      ],
      reveal: "teatersal, konsertsal, biografsal, matsal och festsal. Efterledet är sal.",
      clueTitle: "Sjalen i logen",
      clueText: "Den som gick in i primadonnans loge bar guldsjalen.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "loge");
        return guest !== undefined && a.item[guest] === "guld";
      },
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Två steg bakåt",
      hint: "I exemplet har varje bokstav flyttats två steg bakåt (S→Q, C→A, E→C, N→L). Gör tvärtom — gå två steg framåt på varje bokstav i meddelandet.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        {
          type: "p",
          text: "På ett kvarglömt programblad står ett kodat ord. Exemplet visar regeln. Alfabetet är A till Z utan å, ä och ö.",
        },
        { type: "example", from: "SCEN", to: "QACL" },
        { type: "p", text: "Meddelandet: N P M J M E" },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["prolog", "prologen"] },
      close: [
        { value: "scen", message: "SCEN är exemplet, inte det kodade meddelandet." },
      ],
      reveal: "Två steg framåt ger N→P, P→R, M→O, J→L, M→O, E→G. Ordet är prolog.",
      clueTitle: "Inte guld på Viktor",
      clueText: "Viktor bar inte guldsjalen den kvällen.",
      holds: (a: Assignment) => a.item.viktor !== "guld",
    },
  ],
  bonus: {
    title: "Rebecka på scenen",
    text: "Rebecka stod på scenen hela pausen med den gröna sjalen om axlarna.",
    holds: (a: Assignment) => a.room.rebecka === "scen" && a.item.rebecka === "gron",
  },
  weekend: {
    title: "Originalmanuset på Strömteatern",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog manuset?",
    intro: [
      "Strömteatern i Norrköping, en kväll i februari inför vårens stora premiär. Under en tjugo minuter lång paus mellan 19:00 och 19:20 försvinner det handannoterade originalmanuset ur logen.",
      "Endast en person passerade dörren till logen under pausen. Den som var inne tog manuset.",
      "De fyra misstänkta befann sig på var sin plats: logen, foajén, scenen och syateljén. Var och en bar en egen sjal — lila, guld, svart eller grön. Ingen delade plats eller sjal.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de fyra säger här är bara deras egna alibin.",
    ],
    suspects: [
      {
        id: "rebecka",
        name: "Rebecka Falk",
        role: "Regissör",
        claim: "Jag stod på scenen och gick igenom ljussättningen.",
        claimRoom: "scen",
      },
      {
        id: "simon",
        name: "Simon Björk",
        role: "Skådespelare",
        claim: "Jag stod i foajén och övade repliker.",
        claimRoom: "foaje",
      },
      {
        id: "therese",
        name: "Therese Ljung",
        role: "Kostymör",
        claim: "Jag satt i syateljén och sydde fast en knapp.",
        claimRoom: "syatelje",
      },
      {
        id: "viktor",
        name: "Viktor Almqvist",
        role: "Teaterkritiker",
        claim: "Jag stod i foajén och läste programbladet.",
        claimRoom: "foaje",
      },
    ],
    alibis: [
      { id: "fel-scen", text: "Tjuven påstod sig stå på scenen, men var i logen." },
      { id: "fel-foaje", text: "Tjuven påstod sig stå i foajén, men var i logen." },
      { id: "fel-syatelje", text: "Tjuven påstod sig sitta i syateljén, men var i logen." },
      { id: "fel-loge", text: "Tjuven påstod sig vara i logen, men var i foajén." },
    ],
    culprit: "simon",
    alibi: "fel-foaje",
    solution: [
      "Therese satt i syateljén med den svarta sjalen. Hennes alibi håller.",
      "Varken Viktor eller Simon var på scenen, så Rebecka stod på scenen.",
      "Den som gick in i logen bar guldsjalen, och Viktor bar inte guld. Därför var Viktor i foajén och Simon i logen med guldsjalen.",
      "Viktor bar inte den gröna sjalen, så han bar den lila och Rebecka den gröna.",
      "Simon tog manuset. Han påstod sig stå i foajén, men där stod Viktor — Simons alibi spricker.",
    ],
  },
};
