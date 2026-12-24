import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 16 — Talluddens pensionat i Stockholms skärgård.
 */
export const week16: WeekPack = {
  id: "v16",
  label: "v.16",
  title: "Talluddens pensionat i skärgården",
  season: "Vecka 16",
  monday: "2027-03-29",
  people: ["alva", "bruno", "cecilia", "edvin"],
  rooms: ["veranda", "matsal", "brygghus", "salong"],
  items: ["vit", "bla", "rod", "gra"],
  crimeRoom: "veranda",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Vårtecken vid vattnet",
      hint: "Lös varje anagram på fem bokstäver och läs sedan den SISTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av de sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem omkastade skärgårdsord. Ta den sista bokstaven i varje löst ord — uppifrån och ned bildar de dagens svar.",
        },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            {
              scramble: "SNARK",
              clue: "Flätad ring av kvistar eller blommor",
              answer: "krans",
              near: [{ word: "snark", message: "Snark hör hemma i sovrummet, inte på dörren." }],
            },
            {
              scramble: "DIORA",
              clue: "Spelar nyheter och sjöväder i köket",
              answer: "radio",
              near: [],
            },
            {
              scramble: "LEGES",
              clue: "Fångar vinden på fjärden",
              answer: "segel",
              near: [],
            },
            {
              scramble: "LUBEL",
              clue: "Nygräddat kaffebröd på punschverandan",
              answer: "bulle",
              near: [],
            },
            {
              scramble: "KIVEN",
              clue: "Skyddad bukt där ekan ligger förtöjd",
              answer: "viken",
              near: [],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["solen", "sol"] },
      close: [
        { value: "sole", message: "Fem rader ger fem bokstäver. Ta med N:et på slutet." },
      ],
      reveal: "kranS, radiO, segeL, bullE och vikeN ger S, O, L, E och N: solen.",
      clueTitle: "Alva i salongen",
      clueText: "Alva satt i salongen hela eftermiddagen i den grå stickade koftan.",
      holds: (a: Assignment) => a.room.alva === "salong" && a.item.alva === "gra",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Landsättningen vid bryggan",
      hint: "Dag är 1, Ines är 2 och Hans är 3. Kvar för plats 4 och 5 är Fia och Knut — och Knut går iland efter Fia.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        {
          type: "p",
          text: "Fem gäster — Dag, Fia, Hans, Ines och Knut — kliver av skärgårdsbåten en efter en. Vilken ordning går de iland, från plats 1 till plats 5?",
        },
        {
          type: "rules",
          items: [
            "Hans går iland i mitten, som nummer 3.",
            "Ines går iland direkt före Hans.",
            "Dag går iland allra först.",
            "Knut går iland efter Fia.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["dag", "ines", "hans", "fia", "knut"] },
      close: [],
      reveal: "Dag är 1, Ines 2 och Hans 3. Eftersom Knut kommer efter Fia blir Fia 4 och Knut 5: Dag, Ines, Hans, Fia och Knut.",
      clueTitle: "Koftan på verandan",
      clueText: "Den som gick ut på punschverandan bar den röda koftan.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "veranda");
        return guest !== undefined && a.item[guest] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Summan av de två",
      hint: "Varje nytt tal är summan av de två föregående talen: 2+3=5, 3+5=8, 5+8=13, 8+13=21.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "På baksidan av ett sjökort står sex tal i en klassisk serie. Vilket tal följer härnäst?",
        },
        { type: "cipher", numbers: [2, 3, 5, 8, 13, 21] },
      ],
      accept: { kind: "one-of", values: ["34", "trettiofyra"] },
      close: [
        { value: "29", message: "Addera de två senaste talen: 13 + 21." },
        { value: "33", message: "Nästan. 13 plus 21 är 34." },
      ],
      reveal: "Varje tal är summan av de två närmast före. 13 + 21 = 34.",
      clueTitle: "Brunos runda",
      clueText: "Bruno var inte i brygghuset, och den vita koftan var inte hans.",
      holds: (a: Assignment) => a.room.bruno !== "brygghus" && a.item.bruno !== "vit",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "En skyddad plats där båtar lägger till — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden.",
        },
        { type: "compounds", words: ["båt", "fiske", "gäst", "natur", "hemma"] },
      ],
      accept: { kind: "one-of", values: ["hamn", "hamnen", "en hamn"] },
      close: [
        { value: "brygga", message: "Naturbrygga och hemmabrygga är inte de vanliga orden." },
      ],
      reveal: "båthamn, fiskehamn, gästhamn, naturhamn och hemmahamn. Efterledet är hamn.",
      clueTitle: "Edvin utanför brygghuset",
      clueText: "Värdinnan bekräftar att Edvin inte satte sin fot i brygghuset under eftermiddagen.",
      holds: (a: Assignment) => a.room.edvin !== "brygghus",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Skärgårdskoden",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan talen till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        {
          type: "p",
          text: "I gästbokens pärm ligger en lapp med sju siffror kodade med stigande skifte: +1 på första bokstaven, +2 på andra och så vidare.",
        },
        { type: "example", from: "KUST", to: "12 · 23 · 22 · 24" },
        { type: "cipher", numbers: [23, 7, 21, 5, 19, 10, 8] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["veranda", "verandan"] },
      close: [
        { value: "kust", message: "KUST är exemplet, inte det kodade meddelandet." },
      ],
      reveal: "23−1=22 (V), 7−2=5 (E), 21−3=18 (R), 5−4=1 (A), 19−5=14 (N), 10−6=4 (D), 8−7=1 (A). Ordet är veranda.",
      clueTitle: "Inte rött på Bruno",
      clueText: "Bruno bar inte den röda koftan.",
      holds: (a: Assignment) => a.item.bruno !== "rod",
    },
  ],
  bonus: {
    title: "Cecilia i brygghuset",
    text: "Cecilia var i brygghuset hela tiden och bar den vita koftan.",
    holds: (a: Assignment) => a.room.cecilia === "brygghus" && a.item.cecilia === "vit",
  },
  weekend: {
    title: "Gästboken på Talludden",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog gästboken?",
    intro: [
      "Talluddens pensionat i Stockholms skärgård, en solig vårhelg i början av april. Mellan klockan 16:00 och 16:25 försvinner pensionatets hundraåriga gästbok med gamla autografer från bordet på punschverandan.",
      "Verandadörren knarrar högt och bara en person gick ut på verandan under de tjugofem minuterna. Den personen tog gästboken.",
      "De fyra gästerna befann sig på var sin plats: verandan, matsalen, brygghuset och salongen. Var och en bar en egen stickad kofta — vit, blå, röd eller grå. Ingen delade plats eller kofta.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de fyra säger nedan är bara deras alibin.",
    ],
    suspects: [
      {
        id: "alva",
        name: "Alva Sjöholm",
        role: "Författare",
        claim: "Jag satt i salongen och läste tidningen.",
        claimRoom: "salong",
      },
      {
        id: "bruno",
        name: "Bruno Sandberg",
        role: "Arkitekt",
        claim: "Jag satt i matsalen och drack kaffe.",
        claimRoom: "matsal",
      },
      {
        id: "cecilia",
        name: "Cecilia Håkansson",
        role: "Keramiker",
        claim: "Jag var i brygghuset och tvättade penslar.",
        claimRoom: "brygghus",
      },
      {
        id: "edvin",
        name: "Edvin Holmberg",
        role: "Bokhandlare",
        claim: "Jag satt i matsalen och skrev vykort.",
        claimRoom: "matsal",
      },
    ],
    alibis: [
      { id: "fel-salong", text: "Tjuven påstod sig sitta i salongen, men var på verandan." },
      { id: "fel-matsal", text: "Tjuven påstod sig sitta i matsalen, men var på verandan." },
      { id: "fel-brygghus", text: "Tjuven påstod sig vara i brygghuset, men var på verandan." },
      { id: "fel-veranda", text: "Tjuven påstod sig vara på verandan, men var i matsalen." },
    ],
    culprit: "edvin",
    alibi: "fel-matsal",
    solution: [
      "Alva satt i salongen i den grå koftan. Hennes alibi håller.",
      "Varken Bruno eller Edvin var i brygghuset, så Cecilia var i brygghuset.",
      "Den som gick ut på verandan bar den röda koftan, och Bruno bar inte rött. Därför satt Bruno i matsalen och Edvin var på verandan i röd kofta.",
      "Bruno bar inte den vita koftan, så han hade den blå och Cecilia den vita.",
      "Edvin tog gästboken. Han påstod sig ha suttit i matsalen, men där satt Bruno — Edvins alibi spricker.",
    ],
  },
};
