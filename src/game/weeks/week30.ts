import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 30 — Sommarspecial: Seglarveckan i Lysekil (Bohuslän).
 */
export const week30: WeekPack = {
  id: "v30",
  label: "v.30",
  title: "Sommarspecial: Seglarveckan i Lysekil",
  season: "Vecka 30 · Sommarspecial",
  monday: "2027-07-05",
  people: ["malin", "nils", "olof", "paula"],
  rooms: ["klubbhus", "pir", "varv", "kafe"],
  items: ["bla", "vit", "rod", "gul"],
  crimeRoom: "klubbhus",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Regattans morgonrapport",
      hint: "Läs den första bokstaven på varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På tavlan utanför segelsällskapet i Lysekil står fem morgonrader. Begynnelsebokstäverna bildar ett seglarord." },
        {
          type: "ol",
          items: [
            "Kryssningen ut mot Gullmarsfjorden startar klockan tio.",
            "Rorsmannen kontrollerar skoten före startskottet.",
            "Yttre bojen rundas om babord i den friska vinden.",
            "Sjöbrisen väntas öka till åtta sekundmeter vid lunch.",
            "Sista båten går i mål strax före klockan fyra.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["kryss", "kryssen", "en kryss"] },
      close: [{ value: "krys", message: "Fem rader ger fem bokstäver — två S på slutet." }],
      reveal: "Kryssningen, Rorsmannen, Yttre, Sjöbrisen och Sista ger K-R-Y-S-S: kryss.",
      clueTitle: "Paula i kaféet",
      clueText: "Paula satt i hamnkaféet i sin gula flytväst.",
      holds: (a: Assignment) => a.room.paula === "kafe" && a.item.paula === "gul",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Vem lossade förtöjningen?",
      hint: "Pröva varje gast. Bara när Eli lossade linan talar exakt en person sanning (nämligen Pär).",
      answerLabel: "Namnet på gasten",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre gastar — Pär, Eli eller Bo — råkade lossa fel förtöjningslina. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Pär", text: "Det var inte jag." },
            { speaker: "Eli", text: "Det var Pär." },
            { speaker: "Bo", text: "Det var inte Eli." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "eli", filler: ["det", "var"] },
      close: [
        { value: "pär", message: "Om det var Pär skulle både Eli och Bo tala sanning." },
        { value: "bo", message: "Om det var Bo skulle både Pär och Bo tala sanning." },
      ],
      reveal: "Om Eli lossade linan talar bara Pär sanning medan Eli och Bo ljuger. Svaret är Eli.",
      clueTitle: "Flytvästen i klubbhuset",
      clueText: "Den som var inne i klubbhuset bar den röda flytvästen.",
      holds: (a: Assignment) => {
        const who = personIn(a, "klubbhus");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Regattans delsträckor",
      hint: "Lägg ihop de tre benen: 14 + 19 + 12 sjömil.",
      answerLabel: "Total sträcka i sjömil",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Dagens segling runt öarna utanför Lysekil består av tre delsträckor. Hur många sjömil är hela banan?" },
        {
          type: "rules",
          items: [
            "Första benet ut till bojen är 14 sjömil.",
            "Mellansträckan längs kusten är 19 sjömil.",
            "Sista benet in mot mål i hamnen är 12 sjömil.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["45", "45 sjömil", "fyrtiofem"] },
      close: [{ value: "33", message: "Glöm inte sista benet på 12 sjömil." }],
      reveal: "14 + 19 + 12 = 45 sjömil.",
      clueTitle: "Olofs runda",
      clueText: "Olof var inte inne på varvet, och den blå flytvästen var inte hans.",
      holds: (a: Assignment) => a.room.olof !== "varv" && a.item.olof !== "bla",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det som blåser i seglen — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["mot", "med", "sid", "sjö", "väst"] },
      ],
      accept: { kind: "one-of", values: ["vind", "vinden", "en vind"] },
      close: [{ value: "bris", message: "Motbris och medbris är inte de vanliga orden." }],
      reveal: "Motvind, medvind, sidvind, sjövind och västvind. Efterledet är vind.",
      clueTitle: "Malin utanför varvet",
      clueText: "Varvschefen bekräftar att Malin aldrig gick in på varvet.",
      holds: (a: Assignment) => a.room.malin !== "varv",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Skepparens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På startlistan står fem siffror kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "MAST", to: "14 · 3 · 22 · 24" },
        { type: "cipher", numbers: [20, 7, 10, 9, 17] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["segel", "seglet"] },
      close: [{ value: "mast", message: "MAST är exemplet." }],
      reveal: "20−1=19 (S), 7−2=5 (E), 10−3=7 (G), 9−4=5 (E), 17−5=12 (L): segel.",
      clueTitle: "Inte rött på Olof",
      clueText: "Olof bar inte den röda flytvästen.",
      holds: (a: Assignment) => a.item.olof !== "rod",
    },
  ],
  bonus: {
    title: "Nils på varvet",
    text: "Nils lagade ett roder på varvet i sin blå flytväst.",
    holds: (a: Assignment) => a.room.nils === "varv" && a.item.nils === "bla",
  },
  weekend: {
    title: "Vandringspokalen i Lysekil",
    kicker: "Sommarspecial · Veckans deckarmysterium",
    question: "Vem tog silverpokalen?",
    intro: [
      "Under seglarveckan i Lysekil i Bohuslän försvinner regattans graverade vandringspokal i silver från prisskåpet i klubbhuset en timme före prisutdelningen.",
      "Endast en av de fyra funktionärerna gick in i klubbhuset under den halvtimmen, och den personen tog pokalen.",
      "De fyra befann sig på var sin plats — klubbhuset, piren, varvet och hamnkaféet — och bar var sin flytväst: blå, vit, röd eller gul.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "malin", name: "Malin Sjö", role: "Tävlingsledare", claim: "Jag stod ute på piren med tidtagaruret.", claimRoom: "pir" },
      { id: "nils", name: "Nils Holm", role: "Båtmekaniker", claim: "Jag jobbade på varvet.", claimRoom: "varv" },
      { id: "olof", name: "Olof Lind", role: "Skeppare", claim: "Jag förtöjde följebåten vid piren.", claimRoom: "pir" },
      { id: "paula", name: "Paula Berg", role: "Sekreterare", claim: "Jag räknade resultat i kaféet.", claimRoom: "kafe" },
    ],
    alibis: [
      { id: "fel-pir", text: "Tjuven påstod sig stå på piren, men var i klubbhuset." },
      { id: "fel-varv", text: "Tjuven påstod sig vara på varvet, men var i klubbhuset." },
      { id: "fel-kafe", text: "Tjuven påstod sig vara i kaféet, men var i klubbhuset." },
      { id: "fel-klubbhus", text: "Tjuven påstod sig vara i klubbhuset, men var på piren." },
    ],
    culprit: "malin",
    alibi: "fel-pir",
    solution: [
      "Paula var i kaféet i gul flytväst. Hennes alibi håller.",
      "Varken Olof eller Malin var på varvet, så Nils var på varvet.",
      "Den i klubbhuset bar röd flytväst och Olof bar inte rött. Därför var Olof på piren och Malin i klubbhuset i röd flytväst.",
      "Olof bar inte den blå flytvästen, så han hade den vita och Nils den blå.",
      "Malin tog silverpokalen. Hon påstod sig stå på piren, men där var Olof.",
    ],
  },
};
