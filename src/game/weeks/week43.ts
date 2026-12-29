import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 43 — Brukshotellet i Forsvik (Vättern, Västergötland).
 */
export const week43: WeekPack = {
  id: "v43",
  label: "v.43",
  title: "Brukshotellet i Forsvik",
  season: "Vecka 43",
  monday: "2027-10-04",
  people: ["ebba", "filip", "greta", "hugo"],
  rooms: ["salong", "matsal", "kok", "tradgard"],
  items: ["rod", "gul", "vit", "bla"],
  crimeRoom: "salong",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Oktoberkväll på brukshotellet",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I gästboken på ett brukshotell i Forsvik vid Vättern bildar de fem radernas första bokstäver ett ord från salongen." },
        {
          type: "ol",
          items: [
            "Brasan sprakar i salongens kakelugn.",
            "Regnet slår mot rutorna i oktoberkvällen.",
            "Aftonen är stilla på brukshotellet.",
            "Stearinljusen tänds i matsalen.",
            "Askan glöder länge i den öppna spisen.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["brasa", "brasan", "en brasa"] },
      close: [],
      reveal: "Brasan, Regnet, Aftonen, Stearinljusen och Askan ger B-R-A-S-A: brasa.",
      clueTitle: "Hugo i trädgården",
      clueText: "Hugo krattade löv i trädgården i sin blå väst.",
      holds: (a: Assignment) => a.room.hugo === "tradgard" && a.item.hugo === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den försvunna rumsnyckeln",
      hint: "Pröva varje person. Bara när Pia tog nyckeln talar exakt en person sanning (nämligen Ove).",
      answerLabel: "Namnet på den som tog nyckeln",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre hotellgäster — Ove, Pia eller Rut — tog rumsnyckeln till sviten från receptionsdisken. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Ove", text: "Det var inte jag." },
            { speaker: "Pia", text: "Det var Ove." },
            { speaker: "Rut", text: "Det var inte Pia." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "pia", filler: ["det", "var"] },
      close: [
        { value: "ove", message: "Om det var Ove skulle både Pia och Rut tala sanning." },
        { value: "rut", message: "Om det var Rut skulle både Ove och Rut tala sanning." },
      ],
      reveal: "Om Pia tog nyckeln talar bara Ove sanning, medan Pia och Rut ljuger. Svaret är Pia.",
      clueTitle: "Västen i salongen",
      clueText: "Den som var inne i salongen bar den vita västen.",
      holds: (a: Assignment) => {
        const who = personIn(a, "salong");
        return who !== undefined && a.item[who] === "vit";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Rumsnumren i korridoren",
      hint: "Skillnaderna är 3, 4, 5 och 6. Nästa skillnad är 7.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "På dörrarna i hotellets korridor står fem tal i en serie. Vilket tal följer härnäst?" },
        { type: "cipher", numbers: [10, 13, 17, 22, 28] },
      ],
      accept: { kind: "one-of", values: ["35", "trettiofem"] },
      close: [{ value: "34", message: "Skillnaderna ökar med 1 varje gång: 3, 4, 5, 6 och sedan 7." }],
      reveal: "Skillnaderna är 3, 4, 5 och 6. Nästa skillnad är 7, så 28 + 7 = 35.",
      clueTitle: "Gretas runda",
      clueText: "Greta var inte inne i köket, och den röda västen var inte hennes.",
      holds: (a: Assignment) => a.room.greta !== "kok" && a.item.greta !== "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Större rum där man äter, dansar eller väntar — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på tre bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["mat", "dans", "hör", "läse", "samlings"] },
      ],
      accept: { kind: "one-of", values: ["sal", "salen", "en sal"] },
      close: [{ value: "rum", message: "Dansrum och läsrum finns, men ordet som passar alla fem är sal." }],
      reveal: "Matsal, danssal, hörsal, läsesal och samlingssal. Efterledet är sal.",
      clueTitle: "Ebba utanför köket",
      clueText: "Hovmästaren bekräftar att Ebba aldrig gick in i köket.",
      holds: (a: Assignment) => a.room.ebba !== "kok",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Portierens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I portierens liggare står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "SAL", to: "20 · 3 · 15" },
        { type: "cipher", numbers: [3, 20, 4, 23, 6] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["brasa", "brasan"] },
      close: [{ value: "sal", message: "SAL är exemplet." }],
      reveal: "3−1=2 (B), 20−2=18 (R), 4−3=1 (A), 23−4=19 (S), 6−5=1 (A): brasa.",
      clueTitle: "Inte vitt på Greta",
      clueText: "Greta bar inte den vita västen.",
      holds: (a: Assignment) => a.item.greta !== "vit",
    },
  ],
  bonus: {
    title: "Filip i köket",
    text: "Filip kokade kaffe i köket i sin röda väst.",
    holds: (a: Assignment) => a.room.filip === "kok" && a.item.filip === "rod",
  },
  weekend: {
    title: "Silverljusstaken i Forsvik",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog silverljusstaken ur salongen?",
    intro: [
      "På ett brukshotell i Forsvik vid Vättern försvinner salongens gamla silverljusstake från pianot en regnig oktoberkväll, medan brasan brinner i kakelugnen.",
      "Endast en av de fyra gästerna var inne i salongen under den kvarten, och den personen tog ljusstaken.",
      "De fyra befann sig på var sin plats — salongen, matsalen, köket och trädgården — och bar var sin väst: röd, gul, vit eller blå.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "ebba", name: "Ebba Holm", role: "Pianist", claim: "Jag åt middag i matsalen.", claimRoom: "matsal" },
      { id: "filip", name: "Filip Ås", role: "Kock", claim: "Jag kokade kaffe i köket.", claimRoom: "kok" },
      { id: "greta", name: "Greta Vik", role: "Konstnär", claim: "Jag läste tidningen i matsalen.", claimRoom: "matsal" },
      { id: "hugo", name: "Hugo Ek", role: "Trädgårdsmästare", claim: "Jag krattade löv i trädgården.", claimRoom: "tradgard" },
    ],
    alibis: [
      { id: "fel-matsal", text: "Tjuven påstod sig vara i matsalen, men var i salongen." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i salongen." },
      { id: "fel-tradgard", text: "Tjuven påstod sig vara i trädgården, men var i salongen." },
      { id: "fel-salong", text: "Tjuven påstod sig vara i salongen, men var i matsalen." },
    ],
    culprit: "ebba",
    alibi: "fel-matsal",
    solution: [
      "Hugo var i trädgården i sin blå väst. Hans alibi håller.",
      "Varken Greta eller Ebba var i köket, så Filip var i köket.",
      "Den i salongen bar vit väst och Greta bar inte vitt. Därför var Greta i matsalen och Ebba i salongen i vit väst.",
      "Greta bar inte den röda västen, så hon hade den gula och Filip den röda.",
      "Ebba tog silverljusstaken. Hon påstod sig vara i matsalen, men där var Greta.",
    ],
  },
};
