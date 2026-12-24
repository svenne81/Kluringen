import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 20 — Valborgsspecial: Valborgseldarna i Västerås (Västmanland).
 * Innehåller fredag 30 april 2027 (Valborgsmässoafton).
 */
export const week20: WeekPack = {
  id: "v20",
  label: "v.20",
  title: "Valborgsspecial: Valborgseldarna i Västerås",
  season: "Vecka 20 · Valborgsspecial",
  monday: "2027-04-26",
  people: ["maja", "niklas", "olivia", "per"],
  rooms: ["scen", "talt", "logerum", "brygga"],
  items: ["rod", "gron", "vit", "bla"],
  crimeRoom: "scen",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Sångbladet inför Valborg",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På körledarens sångblad inför valborgsfirandet vid Mälaren bildar de fem radernas första bokstäver ett passande ord." },
        {
          type: "ol",
          items: [
            "Björkarna vid stranden börjar äntligen skifta i grönt.",
            "Rishögen på udden är staplad sedan i söndags.",
            "Alla sångare samlas bakom tältet klockan åtta.",
            "Sången ekar ut över vattnet när skymningen faller.",
            "Aprils sista kväll lockar hela staden ner till viken.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["brasa", "brasan", "en brasa"] },
      close: [{ value: "bras", message: "Ta med den femte radens A på slutet." }],
      reveal: "Björkarna, Rishögen, Alla, Sången och Aprils ger B-R-A-S-A: brasa.",
      clueTitle: "Per på bryggan",
      clueText: "Per stod nere på bryggan i sin blå yllemössa.",
      holds: (a: Assignment) => a.room.per === "brygga" && a.item.per === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Körens uppställning",
      hint: "Erik är 1, Disa är 2 och Moa är 3. Eftersom Fia står efter Hans blir Hans 4 och Fia 5.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem körsångare — Disa, Erik, Fia, Hans och Moa — ställer upp sig på rad från vänster (1) till höger (5). Vilken ordning står de i?" },
        {
          type: "rules",
          items: [
            "Erik står längst till vänster, på plats 1.",
            "Disa står direkt till höger om Erik.",
            "Moa står i mitten, på plats 3.",
            "Fia står till höger om Hans.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["erik", "disa", "moa", "hans", "fia"] },
      close: [],
      reveal: "Erik (1), Disa (2), Moa (3), Hans (4) och Fia (5).",
      clueTitle: "Mössan på scenen",
      clueText: "Den som var uppe på scenen bar den vita yllemössan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "scen");
        return who !== undefined && a.item[who] === "vit";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Kvällens körschema",
      hint: "Lägg ihop alla tre tidsblocken: 35 + 15 + 40 minuter.",
      answerLabel: "Antal minuter totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Inför valborgsfirandet följer kören ett noggrant schema. Hur många minuter tar hela programmet från start till slut?" },
        {
          type: "rules",
          items: [
            "Genrep och uppsjungning tar 35 minuter.",
            "Därefter är det 15 minuters kaffepaus i tältet.",
            "Själva vårsången och vårtalet tar 40 minuter.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["90", "90 minuter", "nittio"] },
      close: [{ value: "75", message: "Glöm inte att räkna med de 15 minuterna kaffepaus." }],
      reveal: "35 + 15 + 40 = 90 minuter.",
      clueTitle: "Niklas runda",
      clueText: "Niklas var inte i logerummet, och den röda mössan var inte hans.",
      holds: (a: Assignment) => a.room.niklas !== "logerum" && a.item.niklas !== "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det som sprakar och värmer på Valborg — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på tre bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["vår", "maj", "valborgs", "läger", "kamin"] },
      ],
      accept: { kind: "one-of", values: ["eld", "elden", "en eld"] },
      close: [{ value: "brasa", message: "Kaminbrasa finns, men valborgsbrasa är inte lika kort som tre bokstäver." }],
      reveal: "Våreld, majeld, valborgseld, lägereld och kamineld. Efterledet är eld.",
      clueTitle: "Maja utanför logerummet",
      clueText: "Vaktmästaren bekräftar att Maja inte var inne i logerummet.",
      holds: (a: Assignment) => a.room.maja !== "logerum",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Fackeltågets kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sju bokstäver",
      blocks: [
        { type: "p", text: "På valborgsaftonens programblad finns sju siffror kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "ELD", to: "6 · 14 · 7" },
        { type: "cipher", numbers: [23, 3, 15, 6, 20, 24, 14] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["valborg", "valborgs"] },
      close: [{ value: "eld", message: "ELD är exemplet." }],
      reveal: "23−1=22 (V), 3−2=1 (A), 15−3=12 (L), 6−4=2 (B), 20−5=15 (O), 24−6=18 (R), 14−7=7 (G): valborg.",
      clueTitle: "Inte vitt på Niklas",
      clueText: "Niklas bar inte den vita yllemössan.",
      holds: (a: Assignment) => a.item.niklas !== "vit",
    },
  ],
  bonus: {
    title: "Olivia i logerummet",
    text: "Olivia stämde stämmorna i logerummet i sin röda mössa.",
    holds: (a: Assignment) => a.room.olivia === "logerum" && a.item.olivia === "rod",
  },
  weekend: {
    title: "Stämgaffeln i Västerås",
    kicker: "Valborgsspecial · Veckans deckarmysterium",
    question: "Vem tog silverstämgaffeln?",
    intro: [
      "Valborgsmässoafton vid Mälarens strand i Västerås. Tjugo minuter innan vårsången ska börja försvinner körledarens hundraåriga silverstämgaffel från notstället uppe på scenen.",
      "Endast en av de fyra arrangörerna gick upp på scenen under de tjugo minuterna, och den personen tog stämgaffeln.",
      "De fyra befann sig på var sin plats — scenen, serveringstältet, logerummet och bryggan — och bar var sin yllemössa: röd, grön, vit eller blå.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "maja", name: "Maja Lundin", role: "Körsångare", claim: "Jag värmde glögg och kaffe i tältet.", claimRoom: "talt" },
      { id: "niklas", name: "Niklas Borg", role: "Ljudtekniker", claim: "Jag kopplade sladdar i tältet.", claimRoom: "talt" },
      { id: "olivia", name: "Olivia Sjö", role: "Dirigentassistent", claim: "Jag satt i logerummet med noterna.", claimRoom: "logerum" },
      { id: "per", name: "Per Sand", role: "Eldvakt", claim: "Jag stod nere på bryggan vid vattnet.", claimRoom: "brygga" },
    ],
    alibis: [
      { id: "fel-talt", text: "Tjuven påstod sig vara i tältet, men var på scenen." },
      { id: "fel-logerum", text: "Tjuven påstod sig vara i logerummet, men var på scenen." },
      { id: "fel-brygga", text: "Tjuven påstod sig stå på bryggan, men var på scenen." },
      { id: "fel-scen", text: "Tjuven påstod sig vara på scenen, men var i tältet." },
    ],
    culprit: "maja",
    alibi: "fel-talt",
    solution: [
      "Per stod på bryggan i sin blå mössa. Hans alibi håller.",
      "Varken Niklas eller Maja var i logerummet, så Olivia var i logerummet.",
      "Den på scenen bar vit mössa och Niklas bar inte vitt. Därför var Niklas i tältet och Maja på scenen i vit mössa.",
      "Niklas bar inte den röda mössan, så han hade den gröna och Olivia den röda.",
      "Maja tog silverstämgaffeln. Hon påstod sig vara i tältet, men där var Niklas.",
    ],
  },
};
