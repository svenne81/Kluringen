import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 44 — Kvarnen vid Emån (Småland).
 */
export const week44: WeekPack = {
  id: "v44",
  label: "v.44",
  title: "Kvarnen vid Emån",
  season: "Vecka 44",
  monday: "2027-10-11",
  people: ["ingrid", "johan", "klara", "ludvig"],
  rooms: ["kvarn", "magasin", "kok", "kvarnstuga"],
  items: ["gul", "bla", "rod", "vit"],
  crimeRoom: "kvarn",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Höst vid kvarnen",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På en lapp i en gammal kvarn vid Emån i Småland bildar de fem radernas första bokstäver ett ord från kvarnen." },
        {
          type: "ol",
          items: [
            "Kvarnhjulet snurrar i strömmen från Emån.",
            "Vattnet forsar under den gamla bron.",
            "Alarna vid åkanten gulnar i oktober.",
            "Rågen mals mellan de tunga stenarna.",
            "Natten faller tidigt över kvarndammen.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["kvarn", "kvarnen", "en kvarn"] },
      close: [],
      reveal: "Kvarnhjulet, Vattnet, Alarna, Rågen och Natten ger K-V-A-R-N: kvarn.",
      clueTitle: "Ludvig i kvarnstugan",
      clueText: "Ludvig lagade kvällsmat i kvarnstugan i sitt vita förkläde.",
      holds: (a: Assignment) => a.room.ludvig === "kvarnstuga" && a.item.ludvig === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Mjölsäcken som försvann",
      hint: "Pröva varje person. Bara när Tea bar bort säcken talar exakt en person sanning (nämligen Sven).",
      answerLabel: "Namnet på den som bar bort säcken",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre mjölnardrängar — Sven, Tea eller Ulf — bar bort en säck rågmjöl från kvarnen utan att säga till. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Sven", text: "Det var inte jag." },
            { speaker: "Tea", text: "Det var Sven." },
            { speaker: "Ulf", text: "Det var inte Tea." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "tea", filler: ["det", "var"] },
      close: [
        { value: "sven", message: "Om det var Sven skulle både Tea och Ulf tala sanning." },
        { value: "ulf", message: "Om det var Ulf skulle både Sven och Ulf tala sanning." },
      ],
      reveal: "Om Tea bar bort säcken talar bara Sven sanning, medan Tea och Ulf ljuger. Svaret är Tea.",
      clueTitle: "Förklädet i kvarnen",
      clueText: "Den som var inne i kvarnen bar det röda förklädet.",
      holds: (a: Assignment) => {
        const who = personIn(a, "kvarn");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Mjölsäckarna i magasinet",
      hint: "8 lass × 5 säckar = 40 säckar, plus 6 säckar som redan stod där.",
      answerLabel: "Antal säckar totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Under hösten körs säckar med mjöl in i magasinet. Hur många säckar finns där totalt?" },
        {
          type: "rules",
          items: [
            "8 lass med 5 säckar på varje.",
            "Dessutom 6 säckar som redan stod i magasinet.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["46", "46 säckar", "fyrtiosex"] },
      close: [{ value: "40", message: "Glöm inte de 6 säckarna som redan stod i magasinet." }],
      reveal: "8 × 5 = 40, och 40 + 6 = 46 säckar.",
      clueTitle: "Klaras runda",
      clueText: "Klara var inte inne i magasinet, och det gula förklädet var inte hennes.",
      holds: (a: Assignment) => a.room.klara !== "magasin" && a.item.klara !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Mal säd till mjöl med vatten, vind eller handkraft — fem bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fem bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["väder", "vatten", "skvalt", "hand", "mjöl"] },
      ],
      accept: { kind: "one-of", values: ["kvarn", "kvarnen", "en kvarn"] },
      close: [],
      reveal: "Väderkvarn, vattenkvarn, skvaltkvarn, handkvarn och mjölkvarn. Efterledet är kvarn.",
      clueTitle: "Ingrid utanför magasinet",
      clueText: "Mjölnaren såg att Ingrid aldrig gick in i magasinet.",
      holds: (a: Assignment) => a.room.ingrid !== "magasin",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Mjölnarens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "På sidan av en mjölbinge står fyra tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "MJOL", to: "14 · 12 · 18 · 16" },
        { type: "cipher", numbers: [9, 12, 24, 16] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["hjul", "hjulet", "ett hjul"] },
      close: [{ value: "mjol", message: "MJOL är exemplet." }],
      reveal: "9−1=8 (H), 12−2=10 (J), 24−3=21 (U), 16−4=12 (L): hjul.",
      clueTitle: "Inte rött på Klara",
      clueText: "Klara bar inte det röda förklädet.",
      holds: (a: Assignment) => a.item.klara !== "rod",
    },
  ],
  bonus: {
    title: "Johan i magasinet",
    text: "Johan staplade mjölsäckar i magasinet i sitt gula förkläde.",
    holds: (a: Assignment) => a.room.johan === "magasin" && a.item.johan === "gul",
  },
  weekend: {
    title: "Kvarnnyckeln vid Emån",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog den gamla kvarnnyckeln ur kvarnen?",
    intro: [
      "I en gammal kvarn vid Emån i Småland försvinner mjölnarens stora järnnyckel från kroken i kvarnen en kulen oktoberkväll, medan kvarnhjulet står stilla.",
      "Endast en av de fyra gästerna var inne i kvarnen under den kvarten, och den personen tog nyckeln.",
      "De fyra befann sig på var sin plats — kvarnen, magasinet, köket och kvarnstugan — och bar var sitt förkläde: gult, blått, rött eller vitt.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "ingrid", name: "Ingrid Sand", role: "Mjölnare", claim: "Jag bakade bröd i köket.", claimRoom: "kok" },
      { id: "johan", name: "Johan Berg", role: "Bonde", claim: "Jag staplade mjölsäckar i magasinet.", claimRoom: "magasin" },
      { id: "klara", name: "Klara Holm", role: "Lärare", claim: "Jag kokade kaffe i köket.", claimRoom: "kok" },
      { id: "ludvig", name: "Ludvig Ås", role: "Snickare", claim: "Jag lagade kvällsmat i kvarnstugan.", claimRoom: "kvarnstuga" },
    ],
    alibis: [
      { id: "fel-kvarn", text: "Tjuven påstod sig vara i kvarnen, men var i magasinet." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i kvarnen." },
      { id: "fel-magasin", text: "Tjuven påstod sig vara i magasinet, men var i kvarnen." },
      { id: "fel-kvarnstuga", text: "Tjuven påstod sig vara i kvarnstugan, men var i kvarnen." },
    ],
    culprit: "ingrid",
    alibi: "fel-kok",
    solution: [
      "Ludvig var i kvarnstugan i sitt vita förkläde. Hans alibi håller.",
      "Varken Klara eller Ingrid var i magasinet, så Johan var i magasinet.",
      "Den i kvarnen bar rött förkläde och Klara bar inte rött. Därför var Klara i köket och Ingrid i kvarnen i rött förkläde.",
      "Klara bar inte det gula förklädet, så hon hade det blå och Johan det gula.",
      "Ingrid tog kvarnnyckeln. Hon påstod sig vara i köket, men där var Klara.",
    ],
  },
};
