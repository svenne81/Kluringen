import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 38 — Sommarspecial: Biodlingen på Österlen (Skåne).
 */
export const week38: WeekPack = {
  id: "v38",
  label: "v.38",
  title: "Sommarspecial: Biodlingen på Österlen",
  season: "Vecka 38 · Sommarspecial",
  monday: "2027-08-30",
  people: ["disa", "edvin", "frida", "gunnar"],
  rooms: ["slungrum", "bigard", "kok", "bod"],
  items: ["gul", "bla", "rod", "vit"],
  crimeRoom: "slungrum",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Sensommarkväll i bigården",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I biodlarens anteckningsbok på Österlen i Skåne bildar de fem radernas första bokstäver ett ord från bigården." },
        {
          type: "ol",
          items: [
            "Kuporna står på rad i den soliga bigården.",
            "Unga bin surrar mellan lavendelstånden.",
            "Päronträden dignar av frukt vid staketet.",
            "Augustikvällen doftar av varmt vax.",
            "Nektarn samlas i ramarna inne i kupan.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["kupan", "kupa", "en kupa"] },
      close: [],
      reveal: "Kuporna, Unga, Päronträden, Augustikvällen och Nektarn ger K-U-P-A-N: kupan.",
      clueTitle: "Gunnar i boden",
      clueText: "Gunnar snickrade ramar i boden i sin vita jacka.",
      holds: (a: Assignment) => a.room.gunnar === "bod" && a.item.gunnar === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den öppnade honungsburken",
      hint: "Pröva varje person. Bara när Lea tog av locket talar exakt en person sanning (nämligen Kim).",
      answerLabel: "Namnet på den som tog av locket",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre hjälpredor — Kim, Lea eller Moa — öppnade burken med årets första honung före provsmakningen. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Kim", text: "Det var inte jag." },
            { speaker: "Lea", text: "Det var Kim." },
            { speaker: "Moa", text: "Det var inte Lea." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "lea", filler: ["det", "var"] },
      close: [
        { value: "kim", message: "Om det var Kim skulle både Lea och Moa tala sanning." },
        { value: "moa", message: "Om det var Moa skulle både Kim och Moa tala sanning." },
      ],
      reveal: "Om Lea öppnade burken talar bara Kim sanning, medan Lea och Moa ljuger. Svaret är Lea.",
      clueTitle: "Jackan i slungrummet",
      clueText: "Den som var inne i slungrummet bar den röda jackan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "slungrum");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Burkarna med honung",
      hint: "6 lådor × 8 burkar = 48 burkar, plus 4 lösa burkar.",
      answerLabel: "Antal burkar totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Årets honung tappas på burk i slungrummet. Hur många burkar blir det totalt?" },
        {
          type: "rules",
          items: [
            "6 lådor med 8 burkar i varje.",
            "Dessutom 4 lösa burkar på bordet.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["52", "52 burkar", "femtiotvå", "femtiotva"] },
      close: [{ value: "48", message: "Glöm inte de 4 lösa burkarna på bordet." }],
      reveal: "6 × 8 = 48, och 48 + 4 = 52 burkar.",
      clueTitle: "Fridas runda",
      clueText: "Frida var inte ute i bigården, och den gula jackan var inte hennes.",
      holds: (a: Assignment) => a.room.frida !== "bigard" && a.item.frida !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Skyddar golv och möbler och gör skor blanka — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fem bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["bi", "golv", "möbel", "sigill", "bil"] },
      ],
      accept: { kind: "one-of", values: ["vax", "vaxet", "ett vax"] },
      close: [{ value: "olja", message: "Möbelolja och golvolja finns, men ordet på tre bokstäver är vax." }],
      reveal: "Bivax, golvvax, möbelvax, sigillvax och bilvax. Efterledet är vax.",
      clueTitle: "Disa utanför bigården",
      clueText: "Biodlaren såg att Disa aldrig gick ut i bigården.",
      holds: (a: Assignment) => a.room.disa !== "bigard",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Biodlarens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På locket till en bikupa står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "BI", to: "3 · 11" },
        { type: "cipher", numbers: [12, 23, 19, 5, 19] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kupan", "kupa"] },
      close: [{ value: "bi", message: "BI är exemplet." }],
      reveal: "12−1=11 (K), 23−2=21 (U), 19−3=16 (P), 5−4=1 (A), 19−5=14 (N): kupan.",
      clueTitle: "Inte rött på Frida",
      clueText: "Frida bar inte den röda jackan.",
      holds: (a: Assignment) => a.item.frida !== "rod",
    },
  ],
  bonus: {
    title: "Edvin i bigården",
    text: "Edvin rökte bina lugna i bigården i sin gula jacka.",
    holds: (a: Assignment) => a.room.edvin === "bigard" && a.item.edvin === "gul",
  },
  weekend: {
    title: "Silverskeden på Österlen",
    kicker: "Sommarspecial · Veckans deckarmysterium",
    question: "Vem tog silverskeden ur slungrummet?",
    intro: [
      "På en biodling på Österlen i Skåne försvinner biodlarens gamla silversked från bordet i slungrummet en ljummen augustikväll, mitt under honungsskörden.",
      "Endast en av de fyra gästerna var inne i slungrummet under den kvarten, och den personen tog skeden.",
      "De fyra befann sig på var sin plats — slungrummet, bigården, köket och boden — och bar var sin jacka: gul, blå, röd eller vit.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "disa", name: "Disa Sand", role: "Biodlare", claim: "Jag diskade burkar i köket.", claimRoom: "kok" },
      { id: "edvin", name: "Edvin Berg", role: "Snickare", claim: "Jag snickrade ramar i köket.", claimRoom: "kok" },
      { id: "frida", name: "Frida Holm", role: "Lärare", claim: "Jag tittade på bina i bigården.", claimRoom: "bigard" },
      { id: "gunnar", name: "Gunnar Ås", role: "Trädgårdsmästare", claim: "Jag hämtade verktyg i boden.", claimRoom: "bod" },
    ],
    alibis: [
      { id: "fel-slungrum", text: "Tjuven påstod sig vara i slungrummet, men var i bigården." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i slungrummet." },
      { id: "fel-bigard", text: "Tjuven påstod sig vara i bigården, men var i slungrummet." },
      { id: "fel-bod", text: "Tjuven påstod sig vara i boden, men var i slungrummet." },
    ],
    culprit: "disa",
    alibi: "fel-kok",
    solution: [
      "Gunnar var i boden i sin vita jacka. Hans alibi håller.",
      "Varken Frida eller Disa var i bigården, så Edvin var i bigården.",
      "Den i slungrummet bar röd jacka och Frida bar inte rött. Därför var Frida i köket och Disa i slungrummet i röd jacka.",
      "Frida bar inte den gula jackan, så hon hade den blå och Edvin den gula.",
      "Disa tog silverskeden. Hon påstod sig vara i köket, men där var Frida.",
    ],
  },
};
