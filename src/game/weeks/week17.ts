import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 17 — Vårspecial: Konstmässan på Österlen (Skåne).
 */
export const week17: WeekPack = {
  id: "v17",
  label: "v.17",
  title: "Vårspecial: Konstmässan på Österlen",
  season: "Vecka 17 · Vårspecial",
  monday: "2027-04-05",
  people: ["astrid", "bengt", "clara", "david"],
  rooms: ["atelje", "lada", "orangeri", "kafe"],
  items: ["gron", "gul", "lila", "svart"],
  crimeRoom: "atelje",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Vårpaletten på Österlen",
      hint: "Lös varje anagram på fem bokstäver och läs sedan den FÖRSTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av första bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem omkastade ord från vårutställningen på Österlen. Ta den första bokstaven i varje löst ord — uppifrån och ned bildar de dagens svar.",
        },
        {
          type: "anagrams",
          letterIndex: 0,
          rows: [
            { scramble: "SISKS", clue: "Snabb blyertsteckning före målningen", answer: "skiss", near: [] },
            { scramble: "ALTAV", clue: "Inramat konstverk på väggen", answer: "tavla", near: [] },
            { scramble: "KITKU", clue: "Plats med fri sikt över rapsfälten", answer: "utkik", near: [] },
            { scramble: "SLANG", clue: "Lyster på en nymålad yta", answer: "glans", near: [{ word: "slang", message: "Slang hör hemma i trädgården, inte på en målning." }] },
            { scramble: "LYKRA", clue: "Snabbtorkande konstnärsfärg", answer: "akryl", near: [] },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["stuga", "stugan", "en stuga"] },
      close: [{ value: "stug", message: "Fem rader ger fem bokstäver — ta med A:et på slutet." }],
      reveal: "Skiss, Tavla, Utkik, Glans och Akryl ger S, T, U, G och A: stuga.",
      clueTitle: "Astrid i kaféet",
      clueText: "Astrid satt i kaféet hela förmiddagen i sin svarta halsduk.",
      holds: (a: Assignment) => a.room.astrid === "kafe" && a.item.astrid === "svart",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Kön till vernissagen",
      hint: "Bo står först (1) och Eva direkt bakom (2). Alva är i mitten (3). Pia går före Jan, så Pia är 4 och Jan 5.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        {
          type: "p",
          text: "Fem besökare — Alva, Bo, Eva, Jan och Pia — köar framför ateljédörren i Simrishamn. I vilken ordning går de in, från 1 till 5?",
        },
        {
          type: "rules",
          items: [
            "Bo går in allra först.",
            "Eva går in direkt efter Bo.",
            "Alva står mitt i kön, som nummer 3.",
            "Jan går in efter Pia.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["bo", "eva", "alva", "pia", "jan"] },
      close: [],
      reveal: "Bo (1), Eva (2), Alva (3). Kvar är Pia och Jan, där Pia går före Jan: Bo, Eva, Alva, Pia och Jan.",
      clueTitle: "Halsduken i ateljén",
      clueText: "Den som besökte ateljén bar den lila halsduken.",
      holds: (a: Assignment) => {
        const who = personIn(a, "atelje");
        return who !== undefined && a.item[who] === "lila";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Katalognumren",
      hint: "Skillnaden ökar med 1 i varje steg: +3, +4, +5, +6, +7. Lägg till 8 på det sista talet.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "På anslagstavlan sitter en lapp med sex nummer från konstkatalogen. Vilket tal kommer näst?",
        },
        { type: "cipher", numbers: [4, 7, 11, 16, 22, 29] },
      ],
      accept: { kind: "one-of", values: ["37", "trettiosju"] },
      close: [{ value: "36", message: "Stegen är +3, +4, +5, +6, +7 — nästa steg är +8." }],
      reveal: "Differensen ökar med 1 för varje steg: 29 + 8 = 37.",
      clueTitle: "Bengts runda",
      clueText: "Bengt gick inte in i orangeriet, och den gröna halsduken var inte hans.",
      holds: (a: Assignment) => a.room.bengt !== "orangeri" && a.item.bengt !== "gron",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det man målar med — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["olje", "vatten", "trä", "fasad", "grund"] },
      ],
      accept: { kind: "one-of", values: ["färg", "färgen", "en färg"] },
      close: [{ value: "lack", message: "Oljelack och fasadlack är inte de vanliga orden." }],
      reveal: "Oljefärg, vattenfärg, träfärg, fasadfärg och grundfärg. Efterledet är färg.",
      clueTitle: "David utanför orangeriet",
      clueText: "Kafévärden såg att David aldrig gick in i orangeriet.",
      holds: (a: Assignment) => a.room.david !== "orangeri",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Vernissagekoden",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        {
          type: "p",
          text: "I gästboken ligger en kodad hälsning med stigande skifte: +1 på första bokstaven, +2 på andra och så vidare.",
        },
        { type: "example", from: "KONST", to: "12 · 17 · 17 · 23 · 25" },
        { type: "cipher", numbers: [8, 3, 15, 16, 10, 24, 16] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["galleri", "galleriet"] },
      close: [{ value: "konst", message: "KONST är bara exemplet." }],
      reveal: "8−1=7 (G), 3−2=1 (A), 15−3=12 (L), 16−4=12 (L), 10−5=5 (E), 24−6=18 (R), 16−7=9 (I): galleri.",
      clueTitle: "Inte lila på Bengt",
      clueText: "Bengt bar inte den lila halsduken.",
      holds: (a: Assignment) => a.item.bengt !== "lila",
    },
  ],
  bonus: {
    title: "Clara i orangeriet",
    text: "Clara stod i orangeriet i sin gröna halsduk.",
    holds: (a: Assignment) => a.room.clara === "orangeri" && a.item.clara === "gron",
  },
  weekend: {
    title: "Skissen på Österlen",
    kicker: "Vårspecial · Veckans deckarmysterium",
    question: "Vem tog akvarellskissen?",
    intro: [
      "En solig vårdag under konstmässan på Österlen försvinner huvudutställarens inramade akvarellskiss från staffliet i ateljén mellan klockan 13:10 och 13:30.",
      "Endast en av de fyra inbjudna besökarna var inne i ateljén under de tjugo minuterna, och den personen tog skissen.",
      "De fyra befann sig på var sin plats — ateljén, ladan, orangeriet och kaféet — och bar var sin halsduk: grön, gul, lila eller svart.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras egna alibin.",
    ],
    suspects: [
      { id: "astrid", name: "Astrid Lindqvist", role: "Konstkritiker", claim: "Jag satt i kaféet och drack äppelmust.", claimRoom: "kafe" },
      { id: "bengt", name: "Bengt Åkerman", role: "Rammakare", claim: "Jag var i ladan och tittade på träsnitt.", claimRoom: "lada" },
      { id: "clara", name: "Clara Nyström", role: "Trädgårdsdesigner", claim: "Jag gick runt i orangeriet.", claimRoom: "orangeri" },
      { id: "david", name: "David Ekström", role: "Samlare", claim: "Jag stod i ladan hela tiden.", claimRoom: "lada" },
    ],
    alibis: [
      { id: "fel-kafe", text: "Tjuven påstod sig sitta i kaféet, men var i ateljén." },
      { id: "fel-lada", text: "Tjuven påstod sig vara i ladan, men var i ateljén." },
      { id: "fel-orangeri", text: "Tjuven påstod sig gå i orangeriet, men var i ateljén." },
      { id: "fel-atelje", text: "Tjuven påstod sig vara i ateljén, men var i ladan." },
    ],
    culprit: "david",
    alibi: "fel-lada",
    solution: [
      "Astrid satt i kaféet i svart halsduk. Hennes alibi håller.",
      "Varken Bengt eller David var i orangeriet, så Clara var i orangeriet.",
      "Den i ateljén bar lila halsduk och Bengt bar inte lila. Därför var Bengt i ladan och David i ateljén med lila halsduk.",
      "Bengt bar inte den gröna halsduken, så han hade den gula och Clara den gröna.",
      "David tog akvarellskissen. Han påstod sig stå i ladan, men där var Bengt.",
    ],
  },
};
