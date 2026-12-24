import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 14 — Stenstadens auktionshus i Sundsvall.
 */
export const week14: WeekPack = {
  id: "v14",
  label: "v.14",
  title: "Stenstadens auktionshus i Sundsvall",
  season: "Vecka 14",
  monday: "2027-03-15",
  people: ["rikard", "sofia", "tomas", "ulrika"],
  rooms: ["visning", "kassavalv", "packrum", "salong"],
  items: ["svart", "brun", "gron", "vinrod"],
  crimeRoom: "visning",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Auktionskatalogen",
      hint: "Lös varje anagram på fem bokstäver och läs den tredje bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av de tredje bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem omkastade ord ur auktionshusets förteckning. Tredje bokstaven i varje löst ord bildar dagens svar.",
        },
        {
          type: "anagrams",
          rows: [
            {
              scramble: "NEBUK",
              clue: "Tärningens geometriska form i bestämd form",
              answer: "kuben",
              near: [],
            },
            {
              scramble: "GATUS",
              clue: "Litet trähus på landet",
              answer: "stuga",
              near: [],
            },
            {
              scramble: "NIDES",
              clue: "Glansigt och följsamt tyg",
              answer: "siden",
              near: [],
            },
            {
              scramble: "LAPES",
              clue: "Det man gör med kort, schack eller piano",
              answer: "spela",
              near: [],
            },
            {
              scramble: "ÄTRAT",
              clue: "Justera ett fel till rätt svar",
              answer: "rätta",
              near: [],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["budet", "bud"] },
      close: [
        { value: "bude", message: "Fem rader ger fem bokstäver. Ta med T:et på slutet." },
      ],
      reveal: "kuBen, stUga, siDen, spEla och räTta ger B, U, D, E och T: budet.",
      clueTitle: "Rikard i salongen",
      clueText: "Rikard satt i salongen under hela visningen med den svarta portföljen i knät.",
      holds: (a: Assignment) => a.room.rikard === "salong" && a.item.rikard === "svart",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Första bänkraden",
      hint: "Beata är 2, Curt är 3 och Evert är 5. Kvar för plats 1 och 4 är Axel och Dagny — och Axel sitter längre fram än Dagny.",
      answerLabel: "Ordningen från plats 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        {
          type: "p",
          text: "Fem budgivare — Axel, Beata, Curt, Dagny och Evert — sitter på första raden från plats 1 till plats 5. Vilken ordning sitter de i?",
        },
        {
          type: "rules",
          items: [
            "Beata sitter på plats 2.",
            "Curt sitter direkt efter Beata.",
            "Evert sitter längst ut på plats 5.",
            "Axel sitter på ett lägre platsnummer än Dagny.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["axel", "beata", "curt", "dagny", "evert"] },
      close: [],
      reveal: "Beata är 2, Curt 3 och Evert 5. Eftersom Axel sitter före Dagny blir Axel 1 och Dagny 4: Axel, Beata, Curt, Dagny och Evert.",
      clueTitle: "Portföljen i visningsrummet",
      clueText: "Den som gick in i visningsrummet bar den bruna portföljen.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "visning");
        return guest !== undefined && a.item[guest] === "brun";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Utropsserien",
      hint: "Titta på hur mycket som läggs till för varje steg: +3, +6, +9, +12. Nästa steg är +15.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "I kanten av utropslistan står fem tal som följer en enkel regel. Vilket tal kommer härnäst?",
        },
        { type: "cipher", numbers: [2, 5, 11, 20, 32] },
      ],
      accept: { kind: "one-of", values: ["47", "fyrtiosju"] },
      close: [
        { value: "44", message: "Det är plus tolv igen. Steget ökar med tre varje gång." },
        { value: "46", message: "Nästan. 32 plus 15 är 47." },
      ],
      reveal: "Skillnaderna är +3, +6, +9, +12 och +15. 32 + 15 = 47.",
      clueTitle: "Sofias runda",
      clueText: "Sofia var inte i kassavalvet, och den vinröda portföljen var inte hennes.",
      holds: (a: Assignment) => a.room.sofia !== "kassavalv" && a.item.sofia !== "vinrod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Betalningsmedel av metall som ofta klubbas på auktion — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på fyra bokstäver passar till alla fem orden.",
        },
        { type: "compounds", words: ["guld", "silver", "koppar", "skilje", "minnes"] },
      ],
      accept: { kind: "one-of", values: ["mynt", "myntet", "ett mynt"] },
      close: [
        { value: "peng", message: "Skiljepeng och minnespeng är inte de vanliga orden." },
      ],
      reveal: "guldmynt, silvermynt, kopparmynt, skiljemynt och minnesmynt. Efterledet är mynt.",
      clueTitle: "Ulrika utanför kassavalvet",
      clueText: "Säkerhetsloggen visar att Ulrika aldrig gick in i kassavalvet.",
      holds: (a: Assignment) => a.room.ulrika !== "kassavalv",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Auktionskoden",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan talen till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        {
          type: "p",
          text: "På ett förseglat kuvert står sex siffror kodade med stigande skifte: +1 på första bokstaven, +2 på andra och så vidare.",
        },
        { type: "example", from: "BUD", to: "3 · 23 · 7" },
        { type: "cipher", numbers: [20, 11, 10, 13, 17, 18] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["sigill", "sigillet"] },
      close: [
        { value: "bud", message: "BUD är exemplet, inte det kodade ordet." },
      ],
      reveal: "20−1=19 (S), 11−2=9 (I), 10−3=7 (G), 13−4=9 (I), 17−5=12 (L), 18−6=12 (L). Ordet är sigill.",
      clueTitle: "Inte brunt åt Sofia",
      clueText: "Sofia bar inte den bruna portföljen.",
      holds: (a: Assignment) => a.item.sofia !== "brun",
    },
  ],
  bonus: {
    title: "Tomas i kassavalvet",
    text: "Tomas stod inne i kassavalvet hela pausen med den vinröda portföljen bredvid sig.",
    holds: (a: Assignment) => a.room.tomas === "kassavalv" && a.item.tomas === "vinrod",
  },
  weekend: {
    title: "Handelshusets sigill i Sundsvall",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog silversigillet?",
    intro: [
      "Stenstadens auktionshus i Sundsvall, en sen eftermiddag i mars före vårkvaliteten. Mellan klockan 17:00 och 17:20 försvinner ett 1800-talssigill i silver ur montern i visningsrummet.",
      "Endast en person gick in i visningsrummet under de tjugo minuterna. Den som var där tog sigillet.",
      "De fyra som befann sig i huset höll till i var sitt rum: visningsrummet, kassavalvet, packrummet och salongen. Var och en bar en egen portfölj — svart, brun, grön eller vinröd. Ingen delade rum eller portfölj.",
      "Ledtrådarna på bevistavlan är kontrollerade fakta. Det de fyra säger här är bara deras egna alibin.",
    ],
    suspects: [
      {
        id: "rikard",
        name: "Rikard Holmén",
        role: "Auktionsutropare",
        claim: "Jag satt i salongen och gick igenom utropslistan.",
        claimRoom: "salong",
      },
      {
        id: "sofia",
        name: "Sofia Nyman",
        role: "Värderingsman",
        claim: "Jag stod i packrummet och slog in porslin.",
        claimRoom: "packrum",
      },
      {
        id: "tomas",
        name: "Tomas Lund",
        role: "Säkerhetschef",
        claim: "Jag var i kassavalvet och inventerade smycken.",
        claimRoom: "kassavalv",
      },
      {
        id: "ulrika",
        name: "Ulrika Sten",
        role: "Konsthandlare",
        claim: "Jag var i packrummet och hämtade emballage.",
        claimRoom: "packrum",
      },
    ],
    alibis: [
      { id: "fel-salong", text: "Tjuven påstod sig sitta i salongen, men var i visningsrummet." },
      { id: "fel-packrum", text: "Tjuven påstod sig vara i packrummet, men var i visningsrummet." },
      { id: "fel-kassavalv", text: "Tjuven påstod sig vara i kassavalvet, men var i visningsrummet." },
      { id: "fel-visning", text: "Tjuven påstod sig vara i visningsrummet, men var i packrummet." },
    ],
    culprit: "ulrika",
    alibi: "fel-packrum",
    solution: [
      "Rikard satt i salongen med den svarta portföljen. Hans alibi håller.",
      "Varken Sofia eller Ulrika var i kassavalvet, så Tomas var i kassavalvet.",
      "Den som gick in i visningsrummet bar den bruna portföljen, och Sofia bar inte brunt. Därför stod Sofia i packrummet och Ulrika var i visningsrummet med den bruna portföljen.",
      "Sofia bar inte den vinröda portföljen, så hon bar den gröna och Tomas den vinröda.",
      "Ulrika tog silversigillet. Hon påstod sig ha varit i packrummet, men där stod Sofia — Ulrikas alibi spricker.",
    ],
  },
};
