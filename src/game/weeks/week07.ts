import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 7 — Universitetsbiblioteket i Lund.
 */
export const week07: WeekPack = {
  id: "v7",
  label: "v.7",
  title: "Universitetsbiblioteket i Lund",
  season: "Vecka 7",
  monday: "2027-01-25",
  people: ["ida", "johan", "karin", "lukas"],
  rooms: ["lasesal", "magasin", "kafeteria", "binderi"],
  items: ["gront", "svart", "brunt", "blatt"],
  crimeRoom: "lasesal",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Katalogkorten",
      hint: "Läs bara den första bokstaven i varje rad, uppifrån och ned.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem kort låg i fel ordning i lådan, men i den här följden döljer begynnelsebokstäverna en plats i biblioteket.",
        },
        {
          type: "ol",
          items: [
            "Avhandlingen från 1784 låg i glasskåpet vid elva.",
            "Raritetsnyckeln hängde inte på kroken bakom disken.",
            "Klockan slog tolv när läsesalen tömdes på studenter.",
            "Ingen hörde trappan knarra mot källaren.",
            "Vaktmästaren upptäckte det tomma stället tjugo över tolv.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["arkiv", "arkivet"] },
      close: [
        { value: "arki", message: "Fem rader ger fem bokstäver. Ta med V:et på slutet." },
      ],
      reveal: "A, R, K, I och V bildar ordet arkiv.",
      clueTitle: "Johan vid kaffet",
      clueText: "Johan satt i kafeterian hela rasten och lade sitt svarta glasögonfodral bredvid koppen.",
      holds: (a: Assignment) => a.room.johan === "kafeteria" && a.item.johan === "svart",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Siffra",
      title: "Hyllnumren",
      hint: "Titta på skillnaderna mellan talen: +3, +5, +7, +9. Varje steg är udda och ökar med två.",
      answerLabel: "Nästa tal på hyllan",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "En gammal bibliotekarie märkte fem specialhyllor med en talserie. Vilket nummer får nästa hylla?",
        },
        { type: "cipher", numbers: [2, 5, 10, 17, 26] },
      ],
      accept: { kind: "one-of", values: ["37", "trettiosju"] },
      close: [
        { value: "35", message: "Det är plus nio igen. Nästa skillnad är elva." },
        { value: "36", message: "Nästan. 26 plus 11 är 37." },
      ],
      reveal: "Skillnaderna är +3, +5, +7, +9 och +11. 26 + 11 = 37.",
      clueTitle: "Fodralet i läsesalen",
      clueText: "Den som stod vid glasskåpet i läsesalen hade det gröna glasögonfodralet.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "lasesal");
        return guest !== undefined && a.item[guest] === "gront";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Logik",
      title: "Det förlagda bladet",
      hint: "Testa Oskar, Petra och Rut i tur och ordning. Bara en ger exakt en lögnare som dessutom är den skyldige.",
      answerLabel: "Vem lade bort bladet?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "Ett handskrivet blad saknas i samlingen. Oskar, Petra och Rut förhörs. Exakt en av dem ljuger, och just den personen lade bort bladet.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Oskar", text: "Jag lade inte bort bladet." },
            { speaker: "Petra", text: "Oskar gjorde det." },
            { speaker: "Rut", text: "Petra gjorde det inte." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "oskar",
        filler: ["det", "var", "gjorde", "lade", "bort", "bladet", "som"],
      },
      close: [
        { value: "petra", message: "Om Petra gjorde det ljuger både hon och Rut." },
        { value: "rut", message: "Om Rut gjorde det talar Rut själv sanning, vilket inte går ihop." },
      ],
      reveal: "Om Oskar gjorde det har både Petra och Rut rätt, medan bara Oskar ljuger. Det var Oskar.",
      clueTitle: "Lukas och binderiet",
      clueText: "Lukas var inte i binderiet, och det blå glasögonfodralet var inte hans.",
      holds: (a: Assignment) => a.room.lukas !== "binderi" && a.item.lukas !== "blatt",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Tänk på det som fyller hyllorna på ett bibliotek — ett kort ord på tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett och samma efterled på tre bokstäver passar till alla fem orden.",
        },
        { type: "compounds", words: ["dag", "ord", "hand", "läs", "fick"] },
      ],
      accept: { kind: "one-of", values: ["bok", "boken", "en bok"] },
      close: [
        { value: "blad", message: "Ordblad och läsblad är inte vanliga ord, och blad har fyra bokstäver." },
      ],
      reveal: "dagbok, ordbok, handbok, läsbok och fickbok. Efterledet är bok.",
      clueTitle: "Ida utanför binderiet",
      clueText: "Bokbindaren intygar att Ida aldrig gick in i binderiet under lunchtimmen.",
      holds: (a: Assignment) => a.room.ida !== "binderi",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Fyra steg fram",
      hint: "I exemplet har varje bokstav flyttats fyra steg framåt (B→F, O→S, K→O). Flytta varje bokstav i meddelandet fyra steg bakåt.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        {
          type: "p",
          text: "I marginalen på en anteckning står ett kodat ord. Exemplet visar skiftet. Alfabetet är A till Z utan å, ä och ö.",
        },
        { type: "example", from: "BOK", to: "FSO" },
        { type: "p", text: "Meddelandet: O E T M X I P" },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kapitel", "kapitlet"] },
      close: [
        { value: "bok", message: "BOK är bara exemplet." },
      ],
      reveal: "Fyra steg bakåt ger O→K, E→A, T→P, M→I, X→T, I→E, P→L. Ordet är kapitel.",
      clueTitle: "Inte grönt åt Lukas",
      clueText: "Lukas hade inte det gröna glasögonfodralet.",
      holds: (a: Assignment) => a.item.lukas !== "gront",
    },
  ],
  bonus: {
    title: "Karin i binderiet",
    text: "Karin arbetade i binderiet hela halvtimmen och hade sitt blå glasögonfodral på arbetsbänken.",
    holds: (a: Assignment) => a.room.karin === "binderi" && a.item.karin === "blatt",
  },
  weekend: {
    title: "Bladet i läsesalen",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog handskriften?",
    intro: [
      "Ett anrikt universitetsbibliotek i Lund, en grå januaridag. Mellan klockan 12:00 och 12:20 försvinner ett ovärderligt handskrivet blad ur raritetsskåpet i läsesalen.",
      "Larmet till ytterdörrarna löste aldrig ut, och bara en av de fyra forskarna i huset befann sig i läsesalen under de tjugo minuterna. Den personen tog bladet.",
      "De fyra befann sig i var sitt rum: läsesalen, magasinet, kafeterian och binderiet. Var och en bar ett eget glasögonfodral — grönt, svart, brunt eller blått. Ingen delade rum eller fodral.",
      "Ledtrådarna på bevistavlan är verifierade fakta. Det de fyra säger här är bara deras alibin.",
    ],
    suspects: [
      {
        id: "ida",
        name: "Ida Holmberg",
        role: "Historiker",
        claim: "Jag var nere i magasinet och letade efter brev.",
        claimRoom: "magasin",
      },
      {
        id: "johan",
        name: "Johan Lind",
        role: "Docent",
        claim: "Jag satt i kafeterian och tog en kaffe.",
        claimRoom: "kafeteria",
      },
      {
        id: "karin",
        name: "Karin Sund",
        role: "Konservator",
        claim: "Jag stod i binderiet och lagade en rygg.",
        claimRoom: "binderi",
      },
      {
        id: "lukas",
        name: "Lukas Wallin",
        role: "Doktorand",
        claim: "Jag var nere i magasinet och fotograferade kartor.",
        claimRoom: "magasin",
      },
    ],
    alibis: [
      { id: "fel-magasin", text: "Tjuven påstod sig vara i magasinet, men var i läsesalen." },
      { id: "fel-kafeteria", text: "Tjuven påstod sig sitta i kafeterian, men var i läsesalen." },
      { id: "fel-binderi", text: "Tjuven påstod sig vara i binderiet, men var i läsesalen." },
      { id: "fel-lasesal", text: "Tjuven påstod sig vara i läsesalen, men var i magasinet." },
    ],
    culprit: "ida",
    alibi: "fel-magasin",
    solution: [
      "Johan satt i kafeterian med det svarta fodralet. Hans alibi håller.",
      "Varken Lukas eller Ida var i binderiet, så Karin var i binderiet.",
      "Den som stod i läsesalen hade det gröna fodralet, och Lukas hade inte det gröna. Därför var Lukas i magasinet och Ida i läsesalen med det gröna fodralet.",
      "Lukas hade inte det blå fodralet, så han hade det bruna och Karin det blå.",
      "Ida tog handskriften. Hon påstod sig vara i magasinet, men där var Lukas — hennes alibi spricker.",
    ],
  },
};
