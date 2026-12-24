import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 33 — Sommarspecial: Kräftskivan vid Åsnen (Småland).
 */
export const week33: WeekPack = {
  id: "v33",
  label: "v.33",
  title: "Sommarspecial: Kräftskivan vid Åsnen",
  season: "Vecka 33 · Sommarspecial",
  monday: "2027-07-26",
  people: ["evald", "fanny", "goran", "helena"],
  rooms: ["sjobod", "brygga", "kok", "lusthus"],
  items: ["rod", "gul", "vit", "bla"],
  crimeRoom: "sjobod",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Sensommarkväll vid Åsnen",
      hint: "Lös varje fembokstavsanagram och läs den SISTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Fem omkastade sensommarord från en sjötomt vid Åsnen i Småland. Ta den sista bokstaven i varje löst ord." },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            { scramble: "RKSAN", clue: "Dekoration av kvistar och blommor", answer: "krans", near: [] },
            { scramble: "JÖBKR", clue: "Vitstammigt träd vid sjökanten", answer: "björk", near: [] },
            { scramble: "TRIPA", clue: "En omgång kortspelet på verandan", answer: "parti", near: [] },
            { scramble: "VURKS", clue: "Håller ihop brädorna på bryggan", answer: "skruv", near: [] },
            { scramble: "GATUS", clue: "Röd liten sommarbostad med vita knutar", answer: "stuga", near: [] },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["skiva", "skivan", "en skiva"] },
      close: [{ value: "skiv", message: "Ta med femte radens A." }],
      reveal: "kranS, björK, partI, skruV och stugA ger S-K-I-V-A: skiva.",
      clueTitle: "Helena i lusthuset",
      clueText: "Helena hängde papperslyktor i lusthuset i sin blå kofta.",
      holds: (a: Assignment) => a.room.helena === "lusthus" && a.item.helena === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Burarna i sjön",
      hint: "Rut är 1, Kaj är 2 och Eva är 3. Kvar för plats 4 och 5 är Bo och Pia — och Pia kommer efter Bo.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem gäster — Bo, Eva, Kaj, Pia och Rut — vittjar kräftburarna i turordning från 1 till 5. Vilken ordning går de i?" },
        {
          type: "rules",
          items: [
            "Rut vittjar sin bur allra först.",
            "Kaj går direkt efter Rut.",
            "Eva kommer precis i mitten, som nummer 3.",
            "Pia går efter Bo.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["rut", "kaj", "eva", "bo", "pia"] },
      close: [],
      reveal: "Rut (1), Kaj (2), Eva (3), Bo (4) och Pia (5).",
      clueTitle: "Koftan i sjöboden",
      clueText: "Den som var inne i sjöboden bar den vita koftan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "sjobod");
        return who !== undefined && a.item[who] === "vit";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Kräftfångsten",
      hint: "6 burar × 11 kräftor = 66 kräftor, plus 9 kräftor i den sjunde buren.",
      answerLabel: "Antal kräftor totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Morgonens vittjning i Åsnen ger god fångst. Hur många kräftor blir det totalt?" },
        {
          type: "rules",
          items: [
            "6 burar med 11 kräftor i varje.",
            "En sjunde bur med 9 kräftor.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["75", "75 kräftor", "sjuttiofem"] },
      close: [{ value: "66", message: "Glöm inte den sjunde buren med 9 kräftor." }],
      reveal: "6 × 11 = 66, och 66 + 9 = 75 kräftor.",
      clueTitle: "Görans runda",
      clueText: "Göran var inte inne i köket, och den röda koftan var inte hans.",
      holds: (a: Assignment) => a.room.goran !== "kok" && a.item.goran !== "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Lyser mjukt i augustimörkret på kräftskivan — fem bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fem bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["pappers", "storm", "gat", "fick", "ljus"] },
      ],
      accept: { kind: "one-of", values: ["lykta", "lyktan", "en lykta"] },
      close: [{ value: "lampa", message: "Stormlampa och papperslampa finns, men kräftskivans klassiska ord är lykta." }],
      reveal: "Papperslykta, stormlykta, gatlykta, ficklykta och ljuslykta. Efterledet är lykta.",
      clueTitle: "Evald utanför köket",
      clueText: "Värdinnan bekräftar att Evald aldrig gick in i köket.",
      holds: (a: Assignment) => a.room.evald !== "kok",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Månskenets kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På undersidan av en kräftbur står fem siffror kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "DILL", to: "5 · 11 · 15 · 16" },
        { type: "cipher", numbers: [13, 27, 14, 24, 6] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["lykta", "lyktan"] },
      close: [{ value: "dill", message: "DILL är exemplet." }],
      reveal: "13−1=12 (L), 27−2=25 (Y), 14−3=11 (K), 24−4=20 (T), 6−5=1 (A): lykta.",
      clueTitle: "Inte vitt på Göran",
      clueText: "Göran bar inte den vita koftan.",
      holds: (a: Assignment) => a.item.goran !== "vit",
    },
  ],
  bonus: {
    title: "Fanny i köket",
    text: "Fanny kokade krondillslagen i köket i sin röda kofta.",
    holds: (a: Assignment) => a.room.fanny === "kok" && a.item.fanny === "rod",
  },
  weekend: {
    title: "Dillspadet vid Åsnen",
    kicker: "Sommarspecial · Veckans deckarmysterium",
    question: "Vem tog den gamla sångboken ur sjöboden?",
    intro: [
      "Inför den årliga kräftskivan vid sjön Åsnen i Småland försvinner släktens handskrivna snapsvise- och sångbok från hyllan i sjöboden strax före middagen.",
      "Endast en av de fyra gästerna gick in i sjöboden under den kvarten, och den personen tog sångboken.",
      "De fyra befann sig på var sin plats — sjöboden, bryggan, köket och lusthuset — och bar var sin kofta: röd, gul, vit eller blå.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "evald", name: "Evald Ek", role: "Snickare", claim: "Jag förtöjde ekan vid bryggan.", claimRoom: "brygga" },
      { id: "fanny", name: "Fanny Lind", role: "Kock", claim: "Jag rörde om i grytan i köket.", claimRoom: "kok" },
      { id: "goran", name: "Göran Berg", role: "Lärare", claim: "Jag satt på bryggan i kvällssolen.", claimRoom: "brygga" },
      { id: "helena", name: "Helena Vik", role: "Florist", claim: "Jag pyntade i lusthuset.", claimRoom: "lusthus" },
    ],
    alibis: [
      { id: "fel-brygga", text: "Tjuven påstod sig vara på bryggan, men var i sjöboden." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i sjöboden." },
      { id: "fel-lusthus", text: "Tjuven påstod sig vara i lusthuset, men var i sjöboden." },
      { id: "fel-sjobod", text: "Tjuven påstod sig vara i sjöboden, men var på bryggan." },
    ],
    culprit: "evald",
    alibi: "fel-brygga",
    solution: [
      "Helena var i lusthuset i sin blå kofta. Hennes alibi håller.",
      "Varken Göran eller Evald var i köket, så Fanny var i köket.",
      "Den i sjöboden bar vit kofta och Göran bar inte vitt. Därför var Göran på bryggan och Evald i sjöboden i vit kofta.",
      "Göran bar inte den röda koftan, så han hade den gula och Fanny den röda.",
      "Evald tog sångboken. Han påstod sig vara på bryggan, men där satt Göran.",
    ],
  },
};
