import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 25 — Nationaldagsspecial: Flaggfesten i Mariefred (Södermanland).
 * Söndag 6 juni 2027 är Sveriges nationaldag!
 */
export const week25: WeekPack = {
  id: "v25",
  label: "v.25",
  title: "Nationaldagsspecial: Flaggfesten i Mariefred",
  season: "Vecka 25 · Nationaldagsspecial",
  monday: "2027-05-31",
  people: ["oskar", "petra", "rikard", "sofia"],
  rooms: ["paviljong", "park", "kaj", "torg"],
  items: ["bla", "gul", "vit", "rod"],
  crimeRoom: "paviljong",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Festligheter vid Mälaren",
      hint: "Lös varje fembokstavsanagram och läs MITTBOKSTAVEN (den 3:e bokstaven) i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av mittbokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Fem omkastade försommarord från förberedelserna i Mariefred inför nationaldagen. Mittbokstäverna bildar dagens svar." },
        {
          type: "anagrams",
          letterIndex: 2,
          rows: [
            { scramble: "ORKAK", clue: "Serveras på fat till nationaldagsfikat", answer: "kakor", near: [] },
            { scramble: "TMRAV", clue: "Skönt väder i junisolen", answer: "varmt", near: [] },
            { scramble: "ALOKS", clue: "Platsen där skolavslutningen snart hålls", answer: "skola", near: [] },
            { scramble: "KSDAN", clue: "Från grannlandet vid Öresund", answer: "dansk", near: [] },
            { scramble: "STALP", clue: "Sittplats på bänkarna i parken", answer: "plats", near: [] },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["krona", "kronan", "en krona"] },
      close: [{ value: "kron", message: "Ta med femte radens A." }],
      reveal: "kaKor, vaRmt, skOla, daNsk och plAts ger K-R-O-N-A: krona.",
      clueTitle: "Sofia på torget",
      clueText: "Sofia hjälpte till på rådhustorget i sin röda kavaj.",
      holds: (a: Assignment) => a.room.sofia === "torg" && a.item.sofia === "rod",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Fanborgen genom gränden",
      hint: "Dan är 1, Liv är 2 och Tor är 3. Kvar för plats 4 och 5 är Ewa och Per — och Per går efter Ewa.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem fanbärare — Dan, Ewa, Liv, Per och Tor — marscherar på led genom Mariefred från 1 till 5. Vilken ordning går de i?" },
        {
          type: "rules",
          items: [
            "Dan går allra först, som nummer 1.",
            "Liv går direkt bakom Dan.",
            "Tor går precis i mitten, som nummer 3.",
            "Per går bakom Ewa.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["dan", "liv", "tor", "ewa", "per"] },
      close: [],
      reveal: "Dan (1), Liv (2), Tor (3), Ewa (4) och Per (5).",
      clueTitle: "Kavajen i paviljongen",
      clueText: "Den som var i musikpaviljongen bar den vita kavajen.",
      holds: (a: Assignment) => {
        const who = personIn(a, "paviljong");
        return who !== undefined && a.item[who] === "vit";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Flaggspelen i parken",
      hint: "6 flaggspel × 12 vimplar = 72 vimplar, plus 18 extra vimplar vid scenen.",
      answerLabel: "Antal vimplar totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Inför den 6 juni hängs blågula vimplar upp i slottsparken. Hur många vimplar hängs upp totalt?" },
        {
          type: "rules",
          items: [
            "6 långa flaggspel med 12 vimplar på varje.",
            "Dessutom 18 lösa vimplar runt musikpaviljongen.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["90", "90 vimplar", "nittio"] },
      close: [{ value: "72", message: "Glöm inte de 18 extra vimplarna vid paviljongen." }],
      reveal: "6 × 12 = 72, och 72 + 18 = 90 vimplar.",
      clueTitle: "Petras runda",
      clueText: "Petra var inte nere vid kajen, och den blå kavajen var inte hennes.",
      holds: (a: Assignment) => a.room.petra !== "kaj" && a.item.petra !== "bla",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Vajar i blått och gult den 6 juni — sex bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på sex bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["bords", "fasad", "signal", "vimpel", "mål"] },
      ],
      accept: { kind: "one-of", values: ["flagga", "flaggan", "en flagga"] },
      close: [{ value: "stång", message: "Signalstång och målstång passar inte lika bra — ordet har sex bokstäver." }],
      reveal: "Bordsflagga, fasadflagga, signalflagga, vimpelflagga och målflagga. Efterledet är flagga.",
      clueTitle: "Oskar ovanför kajen",
      clueText: "Hamnvakten bekräftar att Oskar aldrig gick ner till ångbåtskajen.",
      holds: (a: Assignment) => a.room.oskar !== "kaj",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Nationaldagskoden",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "I festkommitténs pärm ligger sex siffror kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "JUNI", to: "11 · 23 · 17 · 13" },
        { type: "cipher", numbers: [7, 14, 4, 11, 12, 7] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["flagga", "flaggan"] },
      close: [{ value: "juni", message: "JUNI är exemplet." }],
      reveal: "7−1=6 (F), 14−2=12 (L), 4−3=1 (A), 11−4=7 (G), 12−5=7 (G), 7−6=1 (A): flagga.",
      clueTitle: "Inte vitt på Petra",
      clueText: "Petra bar inte den vita kavajen.",
      holds: (a: Assignment) => a.item.petra !== "vit",
    },
  ],
  bonus: {
    title: "Rikard vid kajen",
    text: "Rikard mötte gästerna vid kajen i sin blå kavaj.",
    holds: (a: Assignment) => a.room.rikard === "kaj" && a.item.rikard === "bla",
  },
  weekend: {
    title: "Talmanuset i Mariefred",
    kicker: "Nationaldagsspecial · Veckans deckarmysterium",
    question: "Vem tog högtidstalets manuskript?",
    intro: [
      "På nationaldagsförmiddagen den 6 juni i Mariefred försvinner borgmästarens inbundna högtidstal från talarstolen i musikpaviljongen en kvart före ceremonin.",
      "Endast en av de fyra i festkommittén var uppe i musikpaviljongen under den kvarten, och den personen tog manuskriptet.",
      "De fyra befann sig på var sin plats — musikpaviljongen, parken, kajen och torget — och bar var sin kavaj: blå, gul, vit eller röd.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "oskar", name: "Oskar Strand", role: "Konferencier", claim: "Jag ställde ut stolar i parken.", claimRoom: "park" },
      { id: "petra", name: "Petra Berg", role: "Musiker", claim: "Jag stämde fiolen i parken.", claimRoom: "park" },
      { id: "rikard", name: "Rikard Holm", role: "Värd", claim: "Jag tog emot besökare vid kajen.", claimRoom: "kaj" },
      { id: "sofia", name: "Sofia Lind", role: "Koordinator", claim: "Jag delade ut program på torget.", claimRoom: "torg" },
    ],
    alibis: [
      { id: "fel-park", text: "Tjuven påstod sig vara i parken, men var i paviljongen." },
      { id: "fel-kaj", text: "Tjuven påstod sig vara vid kajen, men var i paviljongen." },
      { id: "fel-torg", text: "Tjuven påstod sig vara på torget, men var i paviljongen." },
      { id: "fel-paviljong", text: "Tjuven påstod sig vara i paviljongen, men var i parken." },
    ],
    culprit: "oskar",
    alibi: "fel-park",
    solution: [
      "Sofia var på torget i röd kavaj. Hennes alibi håller.",
      "Varken Petra eller Oskar var vid kajen, så Rikard var vid kajen.",
      "Den i paviljongen bar vit kavaj och Petra bar inte vitt. Därför var Petra i parken och Oskar i paviljongen i vit kavaj.",
      "Petra bar inte den blå kavajen, så hon hade den gula och Rikard den blå.",
      "Oskar tog talmanuskriptet. Han påstod sig vara i parken, men där var Petra.",
    ],
  },
};
