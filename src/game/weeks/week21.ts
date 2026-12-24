import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 21 — Körsbärslunden på Kinnekulle (Västergötland).
 */
export const week21: WeekPack = {
  id: "v21",
  label: "v.21",
  title: "Körsbärslunden på Kinnekulle",
  season: "Vecka 21",
  monday: "2027-05-03",
  people: ["saga", "tomas", "ulrika", "viktor"],
  rooms: ["paviljong", "glanta", "utkik", "lada"],
  items: ["gul", "gron", "bla", "rod"],
  crimeRoom: "paviljong",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Vandring på platåberget",
      hint: "Lös de fem anagrammen (5 bokstäver) och läs den SISTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Fem omkastade vårord från en vandring på Kinnekulle vid Vänern. Ta den sista bokstaven i varje löst ord." },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            { scramble: "KRÖJB", clue: "Vitstammigt lövträd i hagen", answer: "björk", near: [] },
            { scramble: "TUBAS", clue: "Varmt badhus med vedugn vid sjön", answer: "bastu", near: [] },
            { scramble: "LEGÅF", clue: "Sjunger i körsbärsträden i maj", answer: "fågel", near: [] },
            { scramble: "LEVAG", clue: "Triangulär kortsida på en lada", answer: "gavel", near: [] },
            { scramble: "FEFAK", clue: "Varm dryck ur termosen i gläntan", answer: "kaffe", near: [] },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["kulle", "kullen", "en kulle"] },
      close: [{ value: "kull", message: "Ta med E:et från kaffe på slutet." }],
      reveal: "björK, bastU, fågeL, gaveL och kaffE ger K-U-L-L-E: kulle.",
      clueTitle: "Saga i ladan",
      clueText: "Saga satt i ladan hela eftermiddagen med sin röda ryggsäck.",
      holds: (a: Assignment) => a.room.saga === "lada" && a.item.saga === "rod",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den glömda floran",
      hint: "Pröva varje botanist som den som glömde boken. Bara när Curt glömde den talar exakt en person sanning (nämligen Beda).",
      answerLabel: "Namnet på den som glömde boken",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre botanister — Arne, Beda eller Curt — glömde sin fältflora på bänken. Exakt en av de tre talar sanning. Vem glömde boken?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Arne", text: "Det var Beda." },
            { speaker: "Beda", text: "Det var inte jag." },
            { speaker: "Curt", text: "Det var inte jag." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "curt", filler: ["det", "var"] },
      close: [
        { value: "arne", message: "Om det var Arne skulle både Beda och Curt tala sanning." },
        { value: "beda", message: "Om det var Beda skulle både Arne och Curt tala sanning." },
      ],
      reveal: "Om det var Curt ljuger Arne och Curt medan bara Beda talar sanning — exakt en sanning. Svaret är Curt.",
      clueTitle: "Ryggsäcken i paviljongen",
      clueText: "Den som besökte paviljongen bar den blå ryggsäcken.",
      holds: (a: Assignment) => {
        const who = personIn(a, "paviljong");
        return who !== undefined && a.item[who] === "bla";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Trappstegen till utsikten",
      hint: "Skillnaden fördubblas i varje steg: +4, +8, +16, +32. Nästa steg är +64.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "På en stolpe längs leden står fem tal inristade. Vilket tal kommer näst i serien?" },
        { type: "cipher", numbers: [5, 9, 17, 33, 65] },
      ],
      accept: { kind: "one-of", values: ["129", "etthundratjugonio"] },
      close: [{ value: "130", message: "Nästan! 65 + 64 blir 129." }],
      reveal: "Differenserna är 4, 8, 16, 32 och 64. 65 + 64 = 129.",
      clueTitle: "Tomas runda",
      clueText: "Tomas gick inte till gläntan, och den gula ryggsäcken var inte hans.",
      holds: (a: Assignment) => a.room.tomas !== "glanta" && a.item.tomas !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Växer med stam och krona — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["körsbärs", "äppel", "frukt", "löv", "barr"] },
      ],
      accept: { kind: "one-of", values: ["träd", "trädet", "ett träd"] },
      close: [{ value: "skog", message: "Äppelskog och fruktskog är inte de vanliga orden." }],
      reveal: "Körsbärsträd, äppelträd, fruktträd, lövträd och barrträd. Efterledet är träd.",
      clueTitle: "Viktor utanför gläntan",
      clueText: "Fågelskådaren vid stigen såg att Viktor aldrig gick in i gläntan.",
      holds: (a: Assignment) => a.room.viktor !== "glanta",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Botanistens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "I herbariet ligger en lapp med sex tal kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "MAJ", to: "14 · 3 · 13" },
        { type: "cipher", numbers: [3, 14, 18, 17, 18, 7] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["blomma", "blomman"] },
      close: [{ value: "maj", message: "MAJ är exemplet." }],
      reveal: "3−1=2 (B), 14−2=12 (L), 18−3=15 (O), 17−4=13 (M), 18−5=13 (M), 7−6=1 (A): blomma.",
      clueTitle: "Inte blått på Tomas",
      clueText: "Tomas bar inte den blå ryggsäcken.",
      holds: (a: Assignment) => a.item.tomas !== "bla",
    },
  ],
  bonus: {
    title: "Ulrika i gläntan",
    text: "Ulrika fotograferade i gläntan med sin gula ryggsäck.",
    holds: (a: Assignment) => a.room.ulrika === "glanta" && a.item.ulrika === "gul",
  },
  weekend: {
    title: "Kikaren på Kinnekulle",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog fågelkikaren?",
    intro: [
      "Under körsbärsblomningen på Kinnekulle i Västergötland försvinner naturguidens dyrbara fågelkikare från bordet i träpaviljongen under eftermiddagsfikat.",
      "Endast en av de fyra deltagarna i vandringsgruppen gick in i paviljongen, och den personen tog kikaren.",
      "De fyra befann sig på var sin plats — paviljongen, gläntan, utsiktsplatsen och ladan — och bar var sin ryggsäck: gul, grön, blå eller röd.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "saga", name: "Saga Holm", role: "Fotograf", claim: "Jag satt i ladan och bytte objektiv.", claimRoom: "lada" },
      { id: "tomas", name: "Tomas Ek", role: "Geolog", claim: "Jag stod vid utsikten mot Vänern.", claimRoom: "utkik" },
      { id: "ulrika", name: "Ulrika Nyman", role: "Botaniker", claim: "Jag antecknade växter i gläntan.", claimRoom: "glanta" },
      { id: "viktor", name: "Viktor Lind", role: "Kartritare", claim: "Jag ritade av horisonten vid utsikten.", claimRoom: "utkik" },
    ],
    alibis: [
      { id: "fel-lada", text: "Tjuven påstod sig vara i ladan, men var i paviljongen." },
      { id: "fel-utkik", text: "Tjuven påstod sig stå vid utsikten, men var i paviljongen." },
      { id: "fel-glanta", text: "Tjuven påstod sig vara i gläntan, men var i paviljongen." },
      { id: "fel-paviljong", text: "Tjuven påstod sig vara i paviljongen, men var vid utsikten." },
    ],
    culprit: "viktor",
    alibi: "fel-utkik",
    solution: [
      "Saga satt i ladan med sin röda ryggsäck. Hennes alibi håller.",
      "Varken Tomas eller Viktor var i gläntan, så Ulrika var i gläntan.",
      "Den i paviljongen bar blå ryggsäck och Tomas bar inte blått. Därför stod Tomas vid utsikten och Viktor var i paviljongen med blå ryggsäck.",
      "Tomas bar inte den gula ryggsäcken, så han hade den gröna och Ulrika den gula.",
      "Viktor tog fågelkikaren. Han påstod sig stå vid utsikten, men där stod Tomas.",
    ],
  },
};
