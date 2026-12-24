import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 26 — Kallbadhuset i Varberg (Halland).
 */
export const week26: WeekPack = {
  id: "v26",
  label: "v.26",
  title: "Kallbadhuset i Varberg",
  season: "Vecka 26",
  monday: "2027-06-07",
  people: ["torsten", "ulla", "vera", "walter"],
  rooms: ["bastu", "brygga", "kafe", "omklad"],
  items: ["bla", "vit", "rod", "gron"],
  crimeRoom: "bastu",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Morgondoppet vid Kattegatt",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På anslagstavlan vid kallbadhuset i Varberg sitter fem korta anteckningar. Begynnelsebokstäverna bildar dagens ord." },
        {
          type: "ol",
          items: [
            "Vinden från Kattegatt svalkar efter bastun.",
            "Året runt samlas morgonbadarna på bryggan.",
            "Glittret över vattnet syns ända från fästningen.",
            "Omklädningsrummen doftar nyborstad furu.",
            "Räcket längs trappan hålls fritt från tång.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["vågor", "vågorna"] },
      close: [{ value: "vågo", message: "Ta med den femte radens R." }],
      reveal: "Vinden, Året, Glittret, Omklädningsrummen och Räcket ger V-Å-G-O-R: vågor.",
      clueTitle: "Torsten i omklädningsrummet",
      clueText: "Torsten satt i omklädningsrummet i sin gröna badrock.",
      holds: (a: Assignment) => a.room.torsten === "omklad" && a.item.torsten === "gron",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den borttappade skåpnyckeln",
      hint: "Pröva varje badgäst. Bara när Ulf tappade nyckeln talar exakt en person sanning (nämligen Kia).",
      answerLabel: "Namnet på den som tappade nyckeln",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre morgonbadare — Jan, Kia eller Ulf — råkade tappa skåpnyckeln i glipan på bryggan. Exakt en av de tre talar sanning. Vem tappade den?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Jan", text: "Det var Kia." },
            { speaker: "Kia", text: "Det var inte jag." },
            { speaker: "Ulf", text: "Det var inte jag." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "ulf", filler: ["det", "var"] },
      close: [
        { value: "jan", message: "Om det var Jan skulle både Kia och Ulf tala sanning." },
        { value: "kia", message: "Om det var Kia skulle både Jan och Ulf tala sanning." },
      ],
      reveal: "Om det var Ulf ljuger Jan och Ulf medan bara Kia talar sanning — exakt en sanning. Svaret är Ulf.",
      clueTitle: "Badrocken i bastun",
      clueText: "Den som var inne i bastun bar den röda badrocken.",
      holds: (a: Assignment) => {
        const who = personIn(a, "bastu");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Badtemperaturen",
      hint: "Talserien ökar med +2, +4, +6, +8. Nästa steg är +10.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "På griffeltavlan vid bryggan står fem tal i en serie. Vilket tal följer härnäst?" },
        { type: "cipher", numbers: [11, 13, 17, 23, 31] },
      ],
      accept: { kind: "one-of", values: ["41", "fyrtioett"] },
      close: [{ value: "39", message: "Stegen är +2, +4, +6, +8 — nästa steg är +10." }],
      reveal: "Differensen ökar med 2 i varje steg: 31 + 10 = 41.",
      clueTitle: "Ullas runda",
      clueText: "Ulla gick inte in i kaféet, och den blå badrocken var inte hennes.",
      holds: (a: Assignment) => a.room.ulla !== "kafe" && a.item.ulla !== "bla",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Platsen där man tar ett dopp — tre bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på tre bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["kall", "havs", "morgon", "sol", "fot"] },
      ],
      accept: { kind: "one-of", values: ["bad", "badet", "ett bad"] },
      close: [{ value: "dopp", message: "Soldopp och fotdopp är inte de vanliga orden." }],
      reveal: "Kallbad, havsbad, morgonbad, solbad och fotbad. Efterledet är bad.",
      clueTitle: "Walter utanför kaféet",
      clueText: "Kafébiträdet intygar att Walter aldrig gick in i kaféet.",
      holds: (a: Assignment) => a.room.walter !== "kafe",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Kustkoden",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "På ett vykort från Varberg står sex tal kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "HAV", to: "9 · 3 · 25" },
        { type: "cipher", numbers: [3, 3, 7, 12, 26, 25] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["badhus", "badhuset"] },
      close: [{ value: "hav", message: "HAV är exemplet." }],
      reveal: "3−1=2 (B), 3−2=1 (A), 7−3=4 (D), 12−4=8 (H), 26−5=21 (U), 25−6=19 (S): badhus.",
      clueTitle: "Inte rött på Ulla",
      clueText: "Ulla bar inte den röda badrocken.",
      holds: (a: Assignment) => a.item.ulla !== "rod",
    },
  ],
  bonus: {
    title: "Vera i kaféet",
    text: "Vera drack kaffe i kaféet i sin blå badrock.",
    holds: (a: Assignment) => a.room.vera === "kafe" && a.item.vera === "bla",
  },
  weekend: {
    title: "Fickuret i Varberg",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog mässingsfickuret?",
    intro: [
      "På kallbadhuset i Varberg försvinner badmästarens antika fickur i mässing från hyllan i bastuns förrum under morgondoppet.",
      "Endast en av de fyra stamgästerna gick in i bastun under de tio minuterna, och den personen tog fickuret.",
      "De fyra befann sig på var sin plats — bastun, bryggan, kaféet och omklädningsrummet — och bar var sin badrock: blå, vit, röd eller grön.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "torsten", name: "Torsten Ek", role: "Fysioterapeut", claim: "Jag snörade skorna i omklädningsrummet.", claimRoom: "omklad" },
      { id: "ulla", name: "Ulla Sand", role: "Bibliotekarie", claim: "Jag stod ute på bryggan i solen.", claimRoom: "brygga" },
      { id: "vera", name: "Vera Holm", role: "Journalist", claim: "Jag drack kaffe inne i kaféet.", claimRoom: "kafe" },
      { id: "walter", name: "Walter Berg", role: "Arkitekt", claim: "Jag stod på bryggan och såg på seglen.", claimRoom: "brygga" },
    ],
    alibis: [
      { id: "fel-omklad", text: "Tjuven påstod sig vara i omklädningsrummet, men var i bastun." },
      { id: "fel-brygga", text: "Tjuven påstod sig stå på bryggan, men var i bastun." },
      { id: "fel-kafe", text: "Tjuven påstod sig vara i kaféet, men var i bastun." },
      { id: "fel-bastu", text: "Tjuven påstod sig vara i bastun, men var på bryggan." },
    ],
    culprit: "walter",
    alibi: "fel-brygga",
    solution: [
      "Torsten var i omklädningsrummet i sin gröna badrock. Hans alibi håller.",
      "Varken Ulla eller Walter var i kaféet, så Vera satt i kaféet.",
      "Den i bastun bar röd badrock och Ulla bar inte rött. Därför stod Ulla på bryggan och Walter var i bastun i röd badrock.",
      "Ulla bar inte den blå badrocken, så hon hade den vita och Vera den blå.",
      "Walter tog fickuret. Han påstod sig stå på bryggan, men där stod Ulla.",
    ],
  },
};
