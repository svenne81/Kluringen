import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 40 — Höstmarknaden i Skara (Västergötland).
 */
export const week40: WeekPack = {
  id: "v40",
  label: "v.40",
  title: "Höstmarknaden i Skara",
  season: "Vecka 40",
  monday: "2027-09-13",
  people: ["nina", "oskar", "petra", "rickard"],
  rooms: ["bod", "torg", "kok", "scen"],
  items: ["gul", "bla", "rod", "vit"],
  crimeRoom: "bod",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Marknadsdags i Skara",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På ett anslag vid höstmarknaden i Skara i Västergötland bildar de fem radernas första bokstäver namnet på staden." },
        {
          type: "ol",
          items: [
            "Stånden ställs upp på torget tidigt på morgonen.",
            "Korgarna fylls med äpplen, päron och rotfrukter.",
            "Affärerna runt torget öppnar när klockan slår nio.",
            "Röster och skratt hörs mellan marknadsstånden.",
            "Alla vill hinna handla innan höstregnet kommer.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["skara"] },
      close: [],
      reveal: "Stånden, Korgarna, Affärerna, Röster och Alla ger S-K-A-R-A: Skara.",
      clueTitle: "Rickard på scenen",
      clueText: "Rickard bar fram stolar till scenen i sin vita halsduk.",
      holds: (a: Assignment) => a.room.rickard === "scen" && a.item.rickard === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Kön till våffelståndet",
      hint: "Albin är 1, Bea är 2 och Cajsa är 3. Kvar för plats 4 och 5 är Dora och Erik — och Erik står efter Dora.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem marknadsbesökare — Albin, Bea, Cajsa, Dora och Erik — köar till våffelståndet i turordning från 1 till 5. Vilken ordning står de i?" },
        {
          type: "rules",
          items: [
            "Albin står allra först i kön.",
            "Bea står direkt bakom Albin.",
            "Cajsa står precis i mitten, som nummer 3.",
            "Erik står bakom Dora.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["albin", "bea", "cajsa", "dora", "erik"] },
      close: [],
      reveal: "Albin (1), Bea (2), Cajsa (3), Dora (4) och Erik (5).",
      clueTitle: "Halsduken i marknadsboden",
      clueText: "Den som var inne i marknadsboden bar den röda halsduken.",
      holds: (a: Assignment) => {
        const who = personIn(a, "bod");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Lådorna med äpplen",
      hint: "5 stånd × 12 lådor = 60 lådor, plus 7 lådor på lagret.",
      answerLabel: "Antal lådor totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Till höstmarknaden körs äpplen in till torget. Hur många lådor blir det totalt?" },
        {
          type: "rules",
          items: [
            "5 stånd får 12 lådor äpplen var.",
            "På lagret står ytterligare 7 lådor.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["67", "67 lådor", "sextiosju"] },
      close: [{ value: "60", message: "Glöm inte de 7 lådorna på lagret." }],
      reveal: "5 × 12 = 60, och 60 + 7 = 67 lådor.",
      clueTitle: "Petras runda",
      clueText: "Petra var inte ute på torget, och den gula halsduken var inte hennes.",
      holds: (a: Assignment) => a.room.petra !== "torg" && a.item.petra !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Öppen plats mitt i staden där marknaden hålls — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["salu", "stor", "fiske", "järn", "hö"] },
      ],
      accept: { kind: "one-of", values: ["torg", "torget", "ett torg"] },
      close: [{ value: "plats", message: "Saluplats finns, men ordet som passar alla fem är torg." }],
      reveal: "Salutorg, stortorg, fisketorg, järntorg och hötorg. Efterledet är torg.",
      clueTitle: "Nina utanför torget",
      clueText: "Marknadsvakten såg att Nina aldrig gick ut på torget.",
      holds: (a: Assignment) => a.room.nina !== "torg",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Marknadsfogdens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På baksidan av en marknadsbod står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "TOR", to: "21 · 17 · 21" },
        { type: "cipher", numbers: [20, 13, 4, 22, 6] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["skara"] },
      close: [{ value: "tor", message: "TOR är exemplet." }],
      reveal: "20−1=19 (S), 13−2=11 (K), 4−3=1 (A), 22−4=18 (R), 6−5=1 (A): Skara.",
      clueTitle: "Inte rött på Petra",
      clueText: "Petra bar inte den röda halsduken.",
      holds: (a: Assignment) => a.item.petra !== "rod",
    },
  ],
  bonus: {
    title: "Oskar på torget",
    text: "Oskar sålde äpplen på torget i sin gula halsduk.",
    holds: (a: Assignment) => a.room.oskar === "torg" && a.item.oskar === "gul",
  },
  weekend: {
    title: "Kassaskrinet i Skara",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog kassaskrinet ur marknadsboden?",
    intro: [
      "Under höstmarknaden i Skara i Västergötland försvinner marknadsbodens kassaskrin med dagens försäljning en eftermiddag i september, medan musiken spelar på torget.",
      "Endast en av de fyra medhjälparna var inne i marknadsboden under den kvarten, och den personen tog skrinet.",
      "De fyra befann sig på var sin plats — marknadsboden, torget, köket och scenen — och bar var sin halsduk: gul, blå, röd eller vit.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "nina", name: "Nina Sand", role: "Kassör", claim: "Jag räknade växel i köket.", claimRoom: "kok" },
      { id: "oskar", name: "Oskar Berg", role: "Frukthandlare", claim: "Jag sålde äpplen på torget.", claimRoom: "torg" },
      { id: "petra", name: "Petra Holm", role: "Bagare", claim: "Jag dukade fram bullar i köket.", claimRoom: "kok" },
      { id: "rickard", name: "Rickard Ås", role: "Vaktmästare", claim: "Jag bar fram stolar till scenen.", claimRoom: "scen" },
    ],
    alibis: [
      { id: "fel-bod", text: "Tjuven påstod sig vara i marknadsboden, men var på torget." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i marknadsboden." },
      { id: "fel-torg", text: "Tjuven påstod sig vara på torget, men var i marknadsboden." },
      { id: "fel-scen", text: "Tjuven påstod sig vara på scenen, men var i marknadsboden." },
    ],
    culprit: "nina",
    alibi: "fel-kok",
    solution: [
      "Rickard var på scenen i sin vita halsduk. Hans alibi håller.",
      "Varken Petra eller Nina var på torget, så Oskar var på torget.",
      "Den i marknadsboden bar röd halsduk och Petra bar inte rött. Därför var Petra i köket och Nina i marknadsboden i röd halsduk.",
      "Petra bar inte den gula halsduken, så hon hade den blå och Oskar den gula.",
      "Nina tog kassaskrinet. Hon påstod sig vara i köket, men där var Petra.",
    ],
  },
};
