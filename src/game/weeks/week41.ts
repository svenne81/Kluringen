import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 41 — Lotsutkiken på Landsort (Stockholms södra skärgård).
 */
export const week41: WeekPack = {
  id: "v41",
  label: "v.41",
  title: "Lotsutkiken på Landsort",
  season: "Vecka 41",
  monday: "2027-09-20",
  people: ["sofia", "tobias", "ulrika", "viktor"],
  rooms: ["lotshus", "torn", "kok", "brygga"],
  items: ["rod", "gul", "vit", "bla"],
  crimeRoom: "lotshus",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Utsikten från Landsort",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I lotsarnas journal på Landsort i Stockholms södra skärgård bildar de fem radernas första bokstäver ett ord från utkiken." },
        {
          type: "ol",
          items: [
            "Utkiken högst upp i tornet har fönster åt alla håll.",
            "Trappan dit upp är brant och smal.",
            "Kikaren står riktad mot farleden.",
            "I skymningen tänds fyren längre bort.",
            "Klipporna nedanför är hala av höstregnet.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["utkik", "utkiken", "en utkik"] },
      close: [],
      reveal: "Utkiken, Trappan, Kikaren, I och Klipporna ger U-T-K-I-K: utkik.",
      clueTitle: "Viktor på bryggan",
      clueText: "Viktor gjorde fast lotsbåten vid bryggan i sin blå mössa.",
      holds: (a: Assignment) => a.room.viktor === "brygga" && a.item.viktor === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den trasiga kikaren",
      hint: "Pröva varje person. Bara när Bea tappade kikaren talar exakt en person sanning (nämligen Arne).",
      answerLabel: "Namnet på den som tappade kikaren",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre lotsar — Arne, Bea eller Curt — tappade kikaren i trappan upp till utkiken. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Arne", text: "Det var inte jag." },
            { speaker: "Bea", text: "Det var Arne." },
            { speaker: "Curt", text: "Det var inte Bea." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "bea", filler: ["det", "var"] },
      close: [
        { value: "arne", message: "Om det var Arne skulle både Bea och Curt tala sanning." },
        { value: "curt", message: "Om det var Curt skulle både Arne och Curt tala sanning." },
      ],
      reveal: "Om Bea tappade kikaren talar bara Arne sanning, medan Bea och Curt ljuger. Svaret är Bea.",
      clueTitle: "Mössan i lotshuset",
      clueText: "Den som var inne i lotshuset bar den vita mössan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "lotshus");
        return who !== undefined && a.item[who] === "vit";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Lotsningarna i farleden",
      hint: "Skillnaderna är 4, 6, 8 och 10. Nästa skillnad är 12.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "I lotsjournalen står antalet lotsningar vecka för vecka. Vilket tal följer härnäst?" },
        { type: "cipher", numbers: [2, 6, 12, 20, 30] },
      ],
      accept: { kind: "one-of", values: ["42", "fyrtiotvå", "fyrtiotva"] },
      close: [{ value: "40", message: "Skillnaderna ökar med 2 varje gång: 4, 6, 8, 10 och sedan 12." }],
      reveal: "Skillnaderna är 4, 6, 8 och 10. Nästa skillnad är 12, så 30 + 12 = 42.",
      clueTitle: "Ulrikas runda",
      clueText: "Ulrika var inte inne i köket, och den röda mössan var inte hennes.",
      holds: (a: Assignment) => a.room.ulrika !== "kok" && a.item.ulrika !== "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Vägleder fartyg genom farleder och hamnar — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["hamn", "sjö", "kust", "is", "kanal"] },
      ],
      accept: { kind: "one-of", values: ["lots", "lotsen", "en lots"] },
      close: [{ value: "kapten", message: "Hamnkapten finns, men ordet som passar alla fem är lots." }],
      reveal: "Hamnlots, sjölots, kustlots, islots och kanallots. Efterledet är lots.",
      clueTitle: "Sofia utanför köket",
      clueText: "Lotspersonalen bekräftar att Sofia aldrig gick in i köket.",
      holds: (a: Assignment) => a.room.sofia !== "kok",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Lotsjournalens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På sista sidan i lotsjournalen står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "LED", to: "13 · 7 · 7" },
        { type: "cipher", numbers: [22, 22, 14, 13, 16] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["utkik", "utkiken"] },
      close: [{ value: "led", message: "LED är exemplet." }],
      reveal: "22−1=21 (U), 22−2=20 (T), 14−3=11 (K), 13−4=9 (I), 16−5=11 (K): utkik.",
      clueTitle: "Inte vitt på Ulrika",
      clueText: "Ulrika bar inte den vita mössan.",
      holds: (a: Assignment) => a.item.ulrika !== "vit",
    },
  ],
  bonus: {
    title: "Tobias i köket",
    text: "Tobias kokade kaffe i köket i sin röda mössa.",
    holds: (a: Assignment) => a.room.tobias === "kok" && a.item.tobias === "rod",
  },
  weekend: {
    title: "Mässingskikaren på Landsort",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog mässingskikaren ur lotshuset?",
    intro: [
      "På Landsort i Stockholms södra skärgård försvinner lotsarnas gamla mässingskikare från bordet i lotshuset en blåsig septemberkväll, medan regnet piskar mot rutorna.",
      "Endast en av de fyra gästerna var inne i lotshuset under den kvarten, och den personen tog kikaren.",
      "De fyra befann sig på var sin plats — lotshuset, tornet, köket och bryggan — och bar var sin mössa: röd, gul, vit eller blå.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "sofia", name: "Sofia Holm", role: "Lots", claim: "Jag spanade från tornet.", claimRoom: "torn" },
      { id: "tobias", name: "Tobias Ås", role: "Kock", claim: "Jag kokade kaffe i köket.", claimRoom: "kok" },
      { id: "ulrika", name: "Ulrika Vik", role: "Sjökapten", claim: "Jag läste sjökort i tornet.", claimRoom: "torn" },
      { id: "viktor", name: "Viktor Ek", role: "Båtförare", claim: "Jag gjorde fast lotsbåten vid bryggan.", claimRoom: "brygga" },
    ],
    alibis: [
      { id: "fel-torn", text: "Tjuven påstod sig vara i tornet, men var i lotshuset." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i lotshuset." },
      { id: "fel-brygga", text: "Tjuven påstod sig vara på bryggan, men var i lotshuset." },
      { id: "fel-lotshus", text: "Tjuven påstod sig vara i lotshuset, men var i tornet." },
    ],
    culprit: "sofia",
    alibi: "fel-torn",
    solution: [
      "Viktor var på bryggan i sin blå mössa. Hans alibi håller.",
      "Varken Ulrika eller Sofia var i köket, så Tobias var i köket.",
      "Den i lotshuset bar vit mössa och Ulrika bar inte vitt. Därför var Ulrika i tornet och Sofia i lotshuset i vit mössa.",
      "Ulrika bar inte den röda mössan, så hon hade den gula och Tobias den röda.",
      "Sofia tog mässingskikaren. Hon påstod sig vara i tornet, men där var Ulrika.",
    ],
  },
};
