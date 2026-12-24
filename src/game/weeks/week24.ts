import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 24 — Keramikverkstaden på Öland.
 */
export const week24: WeekPack = {
  id: "v24",
  label: "v.24",
  title: "Keramikverkstaden på Öland",
  season: "Vecka 24",
  monday: "2027-05-24",
  people: ["karl", "linnea", "martin", "nina"],
  rooms: ["ugn", "butik", "drejsal", "tradgard"],
  items: ["gul", "gra", "rod", "bla"],
  crimeRoom: "ugn",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Anteckningar vid drejskivan",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "På väggen i keramikverkstaden på södra Öland sitter fyra minnesrader. Begynnelsebokstäverna bildar ett ord." },
        {
          type: "ol",
          items: [
            "Långa stengärdsgårdar löper ut mot alvaret.",
            "Efter bränningen svalnar ugnen över natten.",
            "Råvaran hämtas från den gamla täkten i dalen.",
            "Alla kannor signeras i botten innan de torkar.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["lera", "leran"] },
      close: [{ value: "ler", message: "Ta med fjärde radens A." }],
      reveal: "Långa, Efter, Råvaran och Alla ger L-E-R-A: lera.",
      clueTitle: "Karl i trädgården",
      clueText: "Karl satt i trädgården i sin blå linneskjorta.",
      holds: (a: Assignment) => a.room.karl === "tradgard" && a.item.karl === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den spruckna vasen",
      hint: "Pröva varje lärling. Bara när Sara tappade vasen talar exakt en person sanning (nämligen Emil).",
      answerLabel: "Namnet på den som tappade vasen",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre lärlingar — Emil, Sara eller Ture — råkade stöta till en obränd vas. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Emil", text: "Det var inte jag." },
            { speaker: "Sara", text: "Det var Emil." },
            { speaker: "Ture", text: "Det var inte Sara." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "sara", filler: ["det", "var"] },
      close: [
        { value: "emil", message: "Om det var Emil skulle både Sara och Ture tala sanning." },
        { value: "ture", message: "Om det var Ture skulle både Emil och Ture tala sanning." },
      ],
      reveal: "Om Sara stötte till vasen talar bara Emil sanning medan Sara och Ture ljuger. Svaret är Sara.",
      clueTitle: "Skjortan vid brännugnen",
      clueText: "Den som var vid brännugnen bar den röda linneskjortan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "ugn");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Kassan i gårdsbutiken",
      hint: "3 muggar à 120 kr = 360 kr, plus 1 tekanna för 285 kr.",
      answerLabel: "Total summa i kronor",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "En sommargäst handlar handdrejad keramik i gårdsbutiken. Vad blir totalsumman?" },
        {
          type: "rules",
          items: [
            "3 kaffemuggar à 120 kr styck.",
            "1 glaserad tekanna för 285 kr.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["645", "645 kr", "sexhundrafyrtiofem"] },
      close: [{ value: "405", message: "Glöm inte att det är 3 muggar à 120 kr." }],
      reveal: "3 × 120 = 360 kr. 360 + 285 = 645 kr.",
      clueTitle: "Ninas runda",
      clueText: "Nina var inte i drejsalen, och den gula linneskjortan var inte hennes.",
      holds: (a: Assignment) => a.room.nina !== "drejsal" && a.item.nina !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Kärl för krukväxter eller blommor — fem bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fem bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["ler", "blom", "ytter", "terrakotta", "krydd"] },
      ],
      accept: { kind: "one-of", values: ["kruka", "krukan", "en kruka"] },
      close: [{ value: "vas", message: "Yttervas och kryddvas är inte de vanliga orden." }],
      reveal: "Lerkruka, blomkruka, ytterkruka, terrakottakruka och kryddkruka. Efterledet är kruka.",
      clueTitle: "Martin utanför drejsalen",
      clueText: "Butiksbiträdet såg att Martin aldrig gick in i drejsalen.",
      holds: (a: Assignment) => a.room.martin !== "drejsal",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Glasyrreceptet",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "På locket till en pigmentburk står sex siffror kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "UGN", to: "22 · 9 · 17" },
        { type: "cipher", numbers: [8, 14, 4, 23, 30, 24] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["glasyr", "glasyren"] },
      close: [{ value: "ugn", message: "UGN är exemplet." }],
      reveal: "8−1=7 (G), 14−2=12 (L), 4−3=1 (A), 23−4=19 (S), 30−5=25 (Y), 24−6=18 (R): glasyr.",
      clueTitle: "Inte rött på Nina",
      clueText: "Nina bar inte den röda linneskjortan.",
      holds: (a: Assignment) => a.item.nina !== "rod",
    },
  ],
  bonus: {
    title: "Linnea i drejsalen",
    text: "Linnea drejade i drejsalen i sin gula linneskjorta.",
    holds: (a: Assignment) => a.room.linnea === "drejsal" && a.item.linnea === "gul",
  },
  weekend: {
    title: "Skålen på Öland",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog den koboltblå skålen?",
    intro: [
      "I en keramikverkstad på Öland försvinner en unik koboltblå prakt­skål från svalningshyllan vid brännugnen under förmiddagsrasten.",
      "Endast en av de fyra i verkstaden var inne vid brännugnen, och den personen tog skålen.",
      "De fyra befann sig på var sin plats — vid brännugnen, i butiken, i drejsalen och i trädgården — och bar var sin linneskjorta: gul, grå, röd eller blå.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "karl", name: "Karl Berg", role: "Snickare", claim: "Jag lagade staketet i trädgården.", claimRoom: "tradgard" },
      { id: "linnea", name: "Linnea Sjö", role: "Keramiker", claim: "Jag satt vid drejskivan i drejsalen.", claimRoom: "drejsal" },
      { id: "martin", name: "Martin Lund", role: "Gallerist", claim: "Jag pratade med kunder i butiken.", claimRoom: "butik" },
      { id: "nina", name: "Nina Holm", role: "Formgivare", claim: "Jag packade paket i butiken.", claimRoom: "butik" },
    ],
    alibis: [
      { id: "fel-tradgard", text: "Tjuven påstod sig vara i trädgården, men var vid ugnen." },
      { id: "fel-butik", text: "Tjuven påstod sig vara i butiken, men var vid ugnen." },
      { id: "fel-drejsal", text: "Tjuven påstod sig vara i drejsalen, men var vid ugnen." },
      { id: "fel-ugn", text: "Tjuven påstod sig vara vid ugnen, men var i butiken." },
    ],
    culprit: "martin",
    alibi: "fel-butik",
    solution: [
      "Karl var i trädgården i sin blå skjorta. Hans alibi håller.",
      "Varken Nina eller Martin var i drejsalen, så Linnea var i drejsalen.",
      "Den vid brännugnen bar röd skjorta och Nina bar inte rött. Därför var Nina i butiken och Martin vid ugnen i röd skjorta.",
      "Nina bar inte den gula skjortan, så hon hade den grå och Linnea den gula.",
      "Martin tog den koboltblå skålen. Han påstod sig vara i butiken, men där var Nina.",
    ],
  },
};
