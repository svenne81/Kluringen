import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 28 — Midsommarspecial: Majstången i Siljansbygden (Dalarna).
 * Fredag 25 juni 2027 är Midsommarafton!
 */
export const week28: WeekPack = {
  id: "v28",
  label: "v.28",
  title: "Midsommarspecial: Majstången i Siljansbygden",
  season: "Vecka 28 · Midsommarspecial",
  monday: "2027-06-21",
  people: ["ebba", "fredrik", "gunilla", "hakan"],
  rooms: ["logen", "angen", "bryggan", "stugan"],
  items: ["gul", "bla", "rod", "vit"],
  crimeRoom: "logen",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Midsommarversen vid Siljan",
      hint: "Läs den allra första bokstaven på varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På programbladet vid midsommarfirandet i Siljansbygden bildar de fem radernas första bokstäver något alla gör runt stången." },
        {
          type: "ol",
          items: [
            "Dalarna blommar med prästkragar längs varje dike.",
            "Alla hjälps åt att klä björklövskransarna på morgonen.",
            "Nypotatisen kokar med färsk dill på spisen.",
            "Spelmännen stämmer sina fioler under björkarna.",
            "Aftonen blir aldrig riktigt mörk över Siljan.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["dansa", "dansen", "dans"] },
      close: [{ value: "dans", message: "Fem rader ger fem bokstäver — ta med A:et på slutet." }],
      reveal: "Dalarna, Alla, Nypotatisen, Spelmännen och Aftonen ger D-A-N-S-A: dansa.",
      clueTitle: "Ebba i stugan",
      clueText: "Ebba kokade jordgubbssaft i stugan i sin vita folkdräktssjal.",
      holds: (a: Assignment) => a.room.ebba === "stugan" && a.item.ebba === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Vem glömde fiolstråken?",
      hint: "Pröva varje spelman. Bara när Mona glömde stråken talar exakt en person sanning (nämligen Axel).",
      answerLabel: "Namnet på den som glömde stråken",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre spelmän — Axel, Mona eller Sten — glömde sin stråke vid bänken. Exakt en av de tre talar sanning. Vem glömde den?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Axel", text: "Det var inte jag." },
            { speaker: "Mona", text: "Det var Axel." },
            { speaker: "Sten", text: "Det var inte Mona." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "mona", filler: ["det", "var"] },
      close: [
        { value: "axel", message: "Om det var Axel skulle både Mona och Sten tala sanning." },
        { value: "sten", message: "Om det var Sten skulle både Axel och Sten tala sanning." },
      ],
      reveal: "Om Mona glömde stråken talar bara Axel sanning medan Mona och Sten ljuger. Svaret är Mona.",
      clueTitle: "Sjalen på logen",
      clueText: "Den som var inne på logen bar den röda sjalen.",
      holds: (a: Assignment) => {
        const who = personIn(a, "logen");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Sju sorters blommor",
      hint: "8 buketter × 7 blommor = 56 blommor, plus 14 prästkragar till kransen.",
      answerLabel: "Antal blommor totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Inför midsommarafton plockas blommor till borden och kransen. Hur många blommor plockas totalt?" },
        {
          type: "rules",
          items: [
            "8 små bordsbuketter med 7 sorters blommor i varje.",
            "14 extra prästkragar som flätas in i huvudkransen.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["70", "70 blommor", "sjuttio"] },
      close: [{ value: "56", message: "Glöm inte de 14 prästkragarna till kransen." }],
      reveal: "8 × 7 = 56, och 56 + 14 = 70 blommor.",
      clueTitle: "Håkans runda",
      clueText: "Håkan gick inte ner till bryggan, och den gula sjalen var inte hans.",
      holds: (a: Assignment) => a.room.hakan !== "bryggan" && a.item.hakan !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Flätas av björklöv och sommarblommor — fem bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fem bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["midsommar", "blomster", "löv", "dörr", "hår"] },
      ],
      accept: { kind: "one-of", values: ["krans", "kransen", "en krans"] },
      close: [{ value: "bukett", message: "Dörrbukett och hårbukett är inte de vanliga orden." }],
      reveal: "Midsommarkrans, blomsterkrans, lövkrans, dörrkrans och hårkrans. Efterledet är krans.",
      clueTitle: "Fredrik ovanför bryggan",
      clueText: "Kyrkbåtsroddarna såg att Fredrik aldrig gick ner till bryggan.",
      holds: (a: Assignment) => a.room.fredrik !== "bryggan",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Midsommarkoden",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        { type: "p", text: "På en liten lapp vid majstången står sju siffror kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "SOL", to: "20 · 17 · 15" },
        { type: "cipher", numbers: [12, 20, 4, 18, 24, 7, 25] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kransar", "kransarna"] },
      close: [{ value: "sol", message: "SOL är exemplet." }],
      reveal: "12−1=11 (K), 20−2=18 (R), 4−3=1 (A), 18−4=14 (N), 24−5=19 (S), 7−6=1 (A), 25−7=18 (R): kransar.",
      clueTitle: "Inte rött på Håkan",
      clueText: "Håkan bar inte den röda sjalen.",
      holds: (a: Assignment) => a.item.hakan !== "rod",
    },
  ],
  bonus: {
    title: "Gunilla vid bryggan",
    text: "Gunilla vinkade in kyrkbåtarna vid bryggan i sin gula sjal.",
    holds: (a: Assignment) => a.room.gunilla === "bryggan" && a.item.gunilla === "gul",
  },
  weekend: {
    title: "Spelmansfiolen vid Siljan",
    kicker: "Midsommarspecial · Veckans deckarmysterium",
    question: "Vem tog den gamla spelmansfiolen?",
    intro: [
      "Midsommarafton i Siljansbygden i Dalarna. Just när majstången ska resas upptäcker byns spelmanslag att deras älskade arvefiol försvunnit ur sitt fodral inne på logen.",
      "Endast en av de fyra medhjälparna gick in på logen under kvarten före resningen, och den personen tog fiolen.",
      "De fyra befann sig på var sin plats — logen, ängen, bryggan och stugan — och bar var sin sjal: gul, blå, röd eller vit.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "ebba", name: "Ebba Dal", role: "Bagare", claim: "Jag kokade saft i stugan.", claimRoom: "stugan" },
      { id: "fredrik", name: "Fredrik Lind", role: "Fiolbyggare", claim: "Jag hjälpte till ute på ängen.", claimRoom: "angen" },
      { id: "gunilla", name: "Gunilla Holm", role: "Väverska", claim: "Jag tog emot båtarna vid bryggan.", claimRoom: "bryggan" },
      { id: "hakan", name: "Håkan Berg", role: "Spelman", claim: "Jag klädde stången ute på ängen.", claimRoom: "angen" },
    ],
    alibis: [
      { id: "fel-stugan", text: "Tjuven påstod sig vara i stugan, men var på logen." },
      { id: "fel-angen", text: "Tjuven påstod sig vara på ängen, men var på logen." },
      { id: "fel-bryggan", text: "Tjuven påstod sig vara vid bryggan, men var på logen." },
      { id: "fel-logen", text: "Tjuven påstod sig vara på logen, men var på ängen." },
    ],
    culprit: "fredrik",
    alibi: "fel-angen",
    solution: [
      "Ebba var i stugan i sin vita sjal. Hennes alibi håller.",
      "Varken Håkan eller Fredrik var vid bryggan, så Gunilla var vid bryggan.",
      "Den på logen bar röd sjal och Håkan bar inte rött. Därför var Håkan på ängen och Fredrik på logen i röd sjal.",
      "Håkan bar inte den gula sjalen, så han hade den blå och Gunilla den gula.",
      "Fredrik tog spelmansfiolen. Han påstod sig vara på ängen, men där var Håkan.",
    ],
  },
};
