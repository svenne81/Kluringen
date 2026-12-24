import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 6 — Nattåget mot Kiruna.
 */
export const week06: WeekPack = {
  id: "v6",
  label: "v.6",
  title: "Nattåget mot Kiruna",
  season: "Vecka 6",
  monday: "2027-01-18",
  people: ["emma", "filip", "greta", "henrik"],
  rooms: ["kupe", "bistro", "bagage", "salong"],
  items: ["svarta", "bruna", "gra", "vinroda"],
  crimeRoom: "kupe",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Fem resord",
      hint: "Lös varje fembokstavsanagram. Läs sedan den tredje bokstaven i varje ord uppifrån och ned.",
      answerLabel: "Ordet av de tredje bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Varje rad är ett omkastat svenskt ord på fem bokstäver. Ta den tredje bokstaven ur varje löst ord — uppifrån och ned bildar de dagens svar.",
        },
        {
          type: "anagrams",
          rows: [
            {
              scramble: "ATKAR",
              clue: "Visar vägen genom fjäll och skog",
              answer: "karta",
              near: [],
            },
            {
              scramble: "GETES",
              clue: "Klättrar man på för att nå övre bädden",
              answer: "stege",
              near: [],
            },
            {
              scramble: "SÄKVA",
              clue: "Packas inför tågresan norrut",
              answer: "väska",
              near: [],
            },
            {
              scramble: "STALP",
              clue: "Står tryckt på sittplatsbiljetten",
              answer: "plats",
              near: [],
            },
            {
              scramble: "TEVAN",
              clue: "Värmer handen i vinterkylan",
              answer: "vante",
              near: [],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["resan", "resa"] },
      close: [
        { value: "resar", message: "Kontrollera sista ordet — tredje bokstaven i vante är N." },
      ],
      reveal: "kaRta, stEge, väSka, plAts och vaNte ger bokstäverna R, E, S, A och N: resan.",
      clueTitle: "Filip i salongen",
      clueText: "Filip satt i salongsvagnen under hela uppehållet och bar de svarta handskarna.",
      holds: (a: Assignment) => a.room.filip === "salong" && a.item.filip === "svarta",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Kön till bistron",
      hint: "Placera först Anna på plats 1 och Karin på plats 3. Då hamnar Lars på plats 4, och Mona kan inte stå sist.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        {
          type: "p",
          text: "Fem resenärer — Anna, Bertil, Karin, Lars och Mona — står i kö i bistron. Vilken ordning står de i, från plats 1 till plats 5?",
        },
        {
          type: "rules",
          items: [
            "Karin står exakt i mitten, på plats 3.",
            "Lars står direkt efter Karin.",
            "Anna står först i kön.",
            "Mona står inte sist.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["anna", "mona", "karin", "lars", "bertil"] },
      close: [],
      reveal: "Anna är 1, Karin är 3 och Lars är 4. Eftersom Mona inte står sist blir hon 2 och Bertil 5: Anna, Mona, Karin, Lars och Bertil.",
      clueTitle: "Handskarna i kupén",
      clueText: "Den som gick in i konduktörskupén bar de bruna handskarna.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "kupe");
        return guest !== undefined && a.item[guest] === "bruna";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Vagnsnumren",
      hint: "Titta på hur mycket som läggs till varje gång: +4, +6, +8, +10. Nästa steg är +12.",
      answerLabel: "Nästa tal i följden",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "På baksidan av en tågtidtabell står en rad siffror. Mönstret fortsätter på samma sätt. Vilket tal kommer näst?",
        },
        { type: "cipher", numbers: [2, 6, 12, 20, 30] },
      ],
      accept: { kind: "one-of", values: ["42", "fyrtiotvå", "fyrtiotva"] },
      close: [
        { value: "40", message: "Det är plus tio en gång till. Steget ökar med två varje gång." },
        { value: "44", message: "Nästan. 30 plus 12 är 42." },
      ],
      reveal: "Skillnaderna ökar med 2: +4, +6, +8, +10, +12. 30 + 12 = 42.",
      clueTitle: "Henriks spår",
      clueText: "Henrik var inte i bistron, och han bar inte de vinröda handskarna.",
      holds: (a: Assignment) => a.room.henrik !== "bistro" && a.item.henrik !== "vinroda",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Tänk på det som rullar på räls — eller som man skjuter framför sig med ett litet barn i.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på fyra bokstäver passar till alla fem orden och ger välkända svenska ord.",
        },
        { type: "compounds", words: ["sov", "gods", "restaurang", "barn", "spår"] },
      ],
      accept: { kind: "one-of", values: ["vagn", "vagnen", "en vagn"] },
      close: [
        { value: "tåg", message: "Barntåg och spårtåg är inte de vanliga sammansättningarna." },
        { value: "bil", message: "Sovbil och barnbil stämmer inte." },
      ],
      reveal: "sovvagn, godsvagn, restaurangvagn, barnvagn och spårvagn. Efterledet är vagn.",
      clueTitle: "Greta och bistron",
      clueText: "Bistropersonalen är säker på att Greta inte satte sin fot i bistron under uppehållet.",
      holds: (a: Assignment) => a.room.greta !== "bistro",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Stigande skifte",
      hint: "Första talet minskas med 1, andra med 2, tredje med 3 och så vidare. Översätt sedan talen till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        {
          type: "p",
          text: "En lapp i korridoren använder ett stegvis sifferskifte. Exemplet visar regeln: första bokstaven ökas med 1, andra med 2, tredje med 3 och fjärde med 4.",
        },
        { type: "example", from: "VAGN", to: "23 · 3 · 10 · 18" },
        { type: "cipher", numbers: [12, 11, 21, 25, 19, 7] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kiruna"] },
      close: [
        { value: "vagn", message: "VAGN är exemplet, inte det kodade meddelandet." },
      ],
      reveal: "12−1=11 (K), 11−2=9 (I), 21−3=18 (R), 25−4=21 (U), 19−5=14 (N), 7−6=1 (A). Ordet är Kiruna.",
      clueTitle: "Inte brunt på Henrik",
      clueText: "Henrik bar inte de bruna handskarna den kvällen.",
      holds: (a: Assignment) => a.item.henrik !== "bruna",
    },
  ],
  bonus: {
    title: "Emma i bistron",
    text: "Emma satt i bistron hela uppehållet med sina vinröda handskar på bordet.",
    holds: (a: Assignment) => a.room.emma === "bistro" && a.item.emma === "vinroda",
  },
  weekend: {
    title: "Portföljen på nattåget",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog portföljen?",
    intro: [
      "Nattåget norrut mot Kiruna stannar för tågmöte strax efter klockan 22:00. Under det tjugo minuter långa uppehållet försvinner en låst läderportfölj ur konduktörskupén.",
      "Korridoren är smal och bara en av de fyra resenärerna i vagnen gick in i konduktörskupén. Den personen tog portföljen.",
      "Under uppehållet befann sig de fyra på var sin plats: konduktörskupén, bistron, bagageutrymmet och salongen. Var och en bar egna handskar — svarta, bruna, grå eller vinröda. Ingen delade plats eller handskar.",
      "Ledtrådarna på bevistavlan är kontrollerade fakta. De fyra påståendena nedan är bara deras alibin.",
    ],
    suspects: [
      {
        id: "emma",
        name: "Emma Vik",
        role: "Geolog",
        claim: "Jag satt i bistron och drack te.",
        claimRoom: "bistro",
      },
      {
        id: "filip",
        name: "Filip Sjöberg",
        role: "Journalist",
        claim: "Jag satt i salongen och skrev anteckningar.",
        claimRoom: "salong",
      },
      {
        id: "greta",
        name: "Greta Nordin",
        role: "Antikhandlare",
        claim: "Jag stod i bagageutrymmet och letade efter min ryggsäck.",
        claimRoom: "bagage",
      },
      {
        id: "henrik",
        name: "Henrik Blom",
        role: "Ingenjör",
        claim: "Jag stod i bagageutrymmet och kontrollerade mina skidor.",
        claimRoom: "bagage",
      },
    ],
    alibis: [
      { id: "fel-bistro", text: "Tjuven påstod sig sitta i bistron, men var i kupén." },
      { id: "fel-salong", text: "Tjuven påstod sig sitta i salongen, men var i kupén." },
      { id: "fel-bagage", text: "Tjuven påstod sig vara i bagageutrymmet, men var i kupén." },
      { id: "fel-kupe", text: "Tjuven påstod sig vara i kupén, men var i bistron." },
    ],
    culprit: "greta",
    alibi: "fel-bagage",
    solution: [
      "Filip satt i salongen i svarta handskar. Hans alibi håller.",
      "Varken Henrik eller Greta var i bistron, så Emma satt i bistron.",
      "Den som gick in i konduktörskupén bar bruna handskar, och Henrik bar inte bruna. Därför var Henrik inte i kupén utan i bagageutrymmet.",
      "Kvar i konduktörskupén är Greta, i bruna handskar. Henrik hade inte vinröda handskar, så Henrik hade de grå och Emma de vinröda.",
      "Greta tog portföljen. Hon påstod sig ha stått i bagageutrymmet, men där stod Henrik — hennes alibi spricker.",
    ],
  },
};
