import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 11 — Klippholmens båtvarv i Bohuslän.
 */
export const week11: WeekPack = {
  id: "v11",
  label: "v.11",
  title: "Klippholmens båtvarv i Bohuslän",
  season: "Vecka 11",
  monday: "2027-02-22",
  people: ["elias", "fanny", "gustav", "hannah"],
  rooms: ["snickeri", "bathall", "riggloft", "kaj"],
  items: ["gul", "marinbla", "gron", "svart"],
  crimeRoom: "snickeri",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Siffra",
      title: "Varvets kvitto",
      hint: "Räkna först 3 × 420 kr. Lägg sedan till hälften av 420 kr, alltså 210 kr.",
      answerLabel: "Totalsumman i kronor",
      placeholder: "Ett belopp",
      blocks: [
        {
          type: "p",
          text: "På snickeriets arbetsbänk ligger ett halvt avrivet kvitto där slutsumman saknas. Tre nya furuåror kostar 420 kronor styck, och en rulle tågvirke kostar exakt hälften så mycket som en åra. Vad blir totalsumman i kronor?",
        },
      ],
      accept: { kind: "one-of", values: ["1470", "1470 kr", "1 470", "1 470 kr", "1470 kronor"] },
      close: [
        { value: "1260", message: "Det är bara de tre årorna. Glöm inte rullen med tågvirke." },
        { value: "1680", message: "Tågvirket kostar hälften av en åra, inte lika mycket som en hel åra." },
      ],
      reveal: "Tre åror kostar 3 × 420 = 1 260 kr. Tågvirket kostar 420 / 2 = 210 kr. Totalt 1 470 kr.",
      clueTitle: "Elias på kajen",
      clueText: "Elias stod ute på kajen hela eftermiddagen i den svarta oljerocken.",
      holds: (a: Assignment) => a.room.elias === "kaj" && a.item.elias === "svart",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Ord",
      title: "Hamnkaptenens rader",
      hint: "Läs bara den första bokstaven i varje rad, uppifrån och ned.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem korta anteckningar ur varvets dagbok. Ta första bokstaven i varje rad uppifrån och ned.",
        },
        {
          type: "ol",
          items: [
            "Sydvästvinden mojnar framåt fyra.",
            "Ekplankorna i båthallen luktar nyhyvlat.",
            "Gångjärnet till snickeriet gnisslade till.",
            "En mässingskompass saknas ur verktygslådan.",
            "Länspumpen på pråmen gick tyst igen.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["segel", "seglet"] },
      close: [
        { value: "sege", message: "Fem rader ger fem bokstäver. Ta med L:et på slutet." },
      ],
      reveal: "S, E, G, E och L bildar ordet segel.",
      clueTitle: "Oljerocken i snickeriet",
      clueText: "Den som gick in i snickeriet bar den gula oljerocken.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "snickeri");
        return guest !== undefined && a.item[guest] === "gul";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Logik",
      title: "Den öppna färgburken",
      hint: "Prova Arvid, Britta och Conny en i taget. Bara ett antagande gör att exakt en ljuger och att just den personen glömde locket.",
      answerLabel: "Vem glömde locket?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "En burk bottenfärg har stått öppen över natten. Arvid, Britta och Conny lämnar var sitt svar. Exakt en av dem ljuger, och den som ljuger glömde locket.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Arvid", text: "Jag glömde inte locket." },
            { speaker: "Britta", text: "Conny gjorde det inte." },
            { speaker: "Conny", text: "Arvid glömde locket." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "arvid",
        filler: ["det", "var", "glömde", "glomde", "locket", "gjorde", "som"],
      },
      close: [
        { value: "britta", message: "Om Britta glömde locket talar hon själv sanning, vilket bryter mot regeln." },
        { value: "conny", message: "Om Conny glömde locket ljuger både Britta och Conny." },
      ],
      reveal: "Om Arvid glömde locket har både Britta och Conny rätt, medan bara Arvid ljuger. Det var Arvid.",
      clueTitle: "Gustav och riggloftet",
      clueText: "Gustav var inte uppe på riggloftet, och den marinblå oljerocken var inte hans.",
      holds: (a: Assignment) => a.room.gustav !== "riggloft" && a.item.gustav !== "marinbla",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det som byggs och lagas på ett varv — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på tre bokstäver passar till vart och ett av orden.",
        },
        { type: "compounds", words: ["segel", "motor", "rodd", "gummi", "liv"] },
      ],
      accept: { kind: "one-of", values: ["båt", "bat", "båten", "en båt"] },
      close: [
        { value: "skepp", message: "Rodskepp och gummiskepp är inga vanliga ord." },
      ],
      reveal: "segelbåt, motorbåt, roddbåt, gummibåt och livbåt. Efterledet är båt.",
      clueTitle: "Fanny och riggloftet",
      clueText: "Förmannen intygar att Fanny inte gick upp på riggloftet under halvtimmen.",
      holds: (a: Assignment) => a.room.fanny !== "riggloft",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Tre steg längs kusten",
      hint: "Varje bokstav i exemplet flyttas tre steg framåt i alfabetet (K→N, A→D, J→M). Gå tre steg bakåt på varje bokstav i meddelandet.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        {
          type: "p",
          text: "På insidan av sjökortspärmen finns ett kort chiffer. Exemplet visar hela regeln. Alfabetet är A till Z utan å, ä och ö.",
        },
        { type: "example", from: "KAJ", to: "NDM" },
        { type: "p", text: "Meddelandet: N R P S D V V" },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kompass", "kompassen"] },
      close: [
        { value: "kaj", message: "KAJ är exemplet, inte meddelandet." },
      ],
      reveal: "Tre steg bakåt ger N→K, R→O, P→M, S→P, D→A, V→S, V→S. Ordet är kompass.",
      clueTitle: "Inte gult på Gustav",
      clueText: "Gustav bar inte den gula oljerocken.",
      holds: (a: Assignment) => a.item.gustav !== "gul",
    },
  ],
  bonus: {
    title: "Hannah på riggloftet",
    text: "Hannah arbetade uppe på riggloftet hela tiden och bar den marinblå oljerocken.",
    holds: (a: Assignment) => a.room.hannah === "riggloft" && a.item.hannah === "marinbla",
  },
  weekend: {
    title: "Mässingskompassen i snickeriet",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog mässingskompassen?",
    intro: [
      "Klippholmens båtvarv i Bohuslän, en råkall eftermiddag i slutet av februari. Mellan klockan 14:30 och 15:00 försvinner en antik mässingskompass från arbetsbänken i snickeriet.",
      "Nysågat spån på golvet visar att bara en person gick in i snickeriet under halvtimmen. Den som gick in tog kompassen.",
      "De fyra som befann sig på varvet höll till på var sin plats: snickeriet, båthallen, riggloftet och kajen. Var och en bar en egen oljerock — gul, marinblå, grön eller svart. Ingen delade plats eller rock.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de fyra säger nedan är bara deras alibin.",
    ],
    suspects: [
      {
        id: "elias",
        name: "Elias Strand",
        role: "Båtbyggare",
        claim: "Jag stod ute på kajen och kontrollerade förtöjningarna.",
        claimRoom: "kaj",
      },
      {
        id: "fanny",
        name: "Fanny Krantz",
        role: "Segelmakare",
        claim: "Jag var inne i båthallen och mätte en mast.",
        claimRoom: "bathall",
      },
      {
        id: "gustav",
        name: "Gustav Borg",
        role: "Motorreparatör",
        claim: "Jag var inne i båthallen och bytte oljefilter.",
        claimRoom: "bathall",
      },
      {
        id: "hannah",
        name: "Hannah Lindgren",
        role: "Riggare",
        claim: "Jag var uppe på riggloftet och splitsade tamp.",
        claimRoom: "riggloft",
      },
    ],
    alibis: [
      { id: "fel-kaj", text: "Tjuven påstod sig stå på kajen, men var i snickeriet." },
      { id: "fel-bathall", text: "Tjuven påstod sig vara i båthallen, men var i snickeriet." },
      { id: "fel-riggloft", text: "Tjuven påstod sig vara på riggloftet, men var i snickeriet." },
      { id: "fel-snickeri", text: "Tjuven påstod sig vara i snickeriet, men var i båthallen." },
    ],
    culprit: "fanny",
    alibi: "fel-bathall",
    solution: [
      "Elias stod på kajen i den svarta oljerocken. Hans alibi håller.",
      "Varken Gustav eller Fanny var på riggloftet, så Hannah var på riggloftet.",
      "Den som gick in i snickeriet bar den gula oljerocken, och Gustav bar inte gult. Därför var Gustav i båthallen och Fanny i snickeriet i gul oljerock.",
      "Gustav bar inte den marinblå rocken, så han bar den gröna och Hannah den marinblå.",
      "Fanny tog mässingskompassen. Hon påstod sig ha varit i båthallen, men där var Gustav — Fannys alibi spricker.",
    ],
  },
};
