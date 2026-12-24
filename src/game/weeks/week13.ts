import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 13 — Ringmurens urmakeri i Visby.
 */
export const week13: WeekPack = {
  id: "v13",
  label: "v.13",
  title: "Ringmurens urmakeri i Visby",
  season: "Vecka 13",
  monday: "2027-03-08",
  people: ["martin", "nadja", "olof", "paula"],
  rooms: ["verkstad", "tornrum", "butik", "innergard"],
  items: ["gra", "brun", "svart", "marin"],
  crimeRoom: "verkstad",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Siffra",
      title: "Tornurets slag",
      hint: "Lägg ihop slagen för varje hel timme: 1 + 2 + 3 + 4 + 5 + 6.",
      answerLabel: "Antal slag sammanlagt",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "Klocktornet intill urmakeriet slår varje hel timme lika många slag som timmen visar — ett slag klockan ett, två slag klockan två och så vidare. Hur många slag slår tornuret sammanlagt från och med klockan 1 till och med klockan 6?",
        },
      ],
      accept: { kind: "one-of", values: ["21", "tjugoett", "21 slag"] },
      close: [
        { value: "15", message: "Det är bara till klockan fem. Ta med klockan sex också." },
        { value: "20", message: "Räkna en gång till: 1 + 2 + 3 + 4 + 5 + 6." },
      ],
      reveal: "1 + 2 + 3 + 4 + 5 + 6 = 21 slag.",
      clueTitle: "Martin på innergården",
      clueText: "Martin stod ute på innergården hela halvtimmen i sin svarta rock.",
      holds: (a: Assignment) => a.room.martin === "innergard" && a.item.martin === "svart",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Ord",
      title: "Urmakarens anteckning",
      hint: "Läs bara den första bokstaven i varje rad, uppifrån och ned.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem korta rader i urmakarens arbetsbok från morgonen. Begynnelsebokstäverna bildar dagens svar.",
        },
        {
          type: "ol",
          items: [
            "Tornuret slog tio när dörren till verkstaden låstes upp.",
            "Inne på bänken låg ett guldfickur från 1890-talet.",
            "Mässingsfjädern hade just blivit smord och kalibrerad.",
            "Muren utanför låg i morgonsol efter nattens duggregn.",
            "En halvtimme senare var fickuret borta ur sitt etui.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["timme", "timmen", "en timme"] },
      close: [
        { value: "timm", message: "Fem rader ger fem bokstäver. Ta med E:et på slutet." },
      ],
      reveal: "T, I, M, M och E bildar ordet timme.",
      clueTitle: "Rocken i verkstaden",
      clueText: "Den som gick in i verkstaden bar den bruna ullrocken.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "verkstad");
        return guest !== undefined && a.item[guest] === "brun";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Logik",
      title: "Den spända fjädern",
      hint: "Pröva Doris, Georg och Helga en i taget. Bara ett namn ger exakt en lögnare som dessutom är den skyldige.",
      answerLabel: "Vem drog upp fjädern för hårt?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "Fjädern i ett gammalt bordsur har dragits upp för hårt. Doris, Georg och Helga svarar på frågan. Exakt en av dem ljuger, och den som ljuger gjorde det.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Doris", text: "Georg drog upp fjädern för hårt." },
            { speaker: "Georg", text: "Jag gjorde det inte." },
            { speaker: "Helga", text: "Doris gjorde det inte." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "georg",
        filler: ["det", "var", "drog", "upp", "fjädern", "fjadern", "gjorde", "som"],
      },
      close: [
        { value: "doris", message: "Om Doris gjorde det ljuger både hon och Helga." },
        { value: "helga", message: "Om Helga gjorde det talar hon själv sanning, vilket bryter mot regeln." },
      ],
      reveal: "Om Georg gjorde det talar både Doris och Helga sanning, medan bara Georg ljuger. Det var Georg.",
      clueTitle: "Olof och butiken",
      clueText: "Olof var inte inne i butiken, och den marinblå rocken var inte hans.",
      holds: (a: Assignment) => a.room.olof !== "butik" && a.item.olof !== "marin",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Ett kort, klassiskt svenskt ord för klocka — bara två bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Två bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på två bokstäver passar efter vart och ett av de fem orden.",
        },
        { type: "compounds", words: ["vägg", "fick", "bords", "torn", "sand"] },
      ],
      accept: { kind: "one-of", values: ["ur", "uret", "ett ur"] },
      close: [
        { value: "klocka", message: "Sandklocka och bordsklocka stämmer inte, och ordet har bara två bokstäver." },
      ],
      reveal: "väggur, fickur, bordsur, tornur och sandur. Efterledet är ur.",
      clueTitle: "Nadja utanför butiken",
      clueText: "Biträdet i kassan är säker på att Nadja inte var i butiken under halvtimmen.",
      holds: (a: Assignment) => a.room.nadja !== "butik",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Ett steg i taget",
      hint: "Varje bokstav i exemplet flyttas ett steg framåt (T→U, I→J, D→E). Gå ett steg bakåt på varje bokstav i meddelandet.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        {
          type: "p",
          text: "På ett kvitto i lådan står ett kort chiffer. Exemplet visar regeln. Alfabetet är A till Z utan å, ä och ö.",
        },
        { type: "example", from: "TID", to: "UJE" },
        { type: "p", text: "Meddelandet: W J T B S F" },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["visare", "visaren"] },
      close: [
        { value: "tid", message: "TID är exemplet, inte meddelandet." },
      ],
      reveal: "Ett steg bakåt ger W→V, J→I, T→S, B→A, S→R, F→E. Ordet är visare.",
      clueTitle: "Inte brunt på Olof",
      clueText: "Olof bar inte den bruna rocken.",
      holds: (a: Assignment) => a.item.olof !== "brun",
    },
  ],
  bonus: {
    title: "Paula i butiken",
    text: "Paula stod i butiken hela halvtimmen och bar den marinblå rocken.",
    holds: (a: Assignment) => a.room.paula === "butik" && a.item.paula === "marin",
  },
  weekend: {
    title: "Fickuret innanför ringmuren",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog guldfickuret?",
    intro: [
      "Ringmurens urmakeri i Visby, en blåsig marsförmiddag. Mellan klockan 10:00 och 10:30 försvinner ett nyrenoverat guldfickur från arbetsbänken i verkstaden.",
      "Dörrklockan till verkstaden ringde bara en gång under halvtimmen. Den enda person som gick in tog fickuret.",
      "De fyra som befann sig i huset höll till på var sin plats: verkstaden, tornrummet, butiken och innergården. Var och en bar en egen rock — grå, brun, svart eller marinblå. Ingen delade plats eller rock.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de fyra säger nedan är bara deras alibin.",
    ],
    suspects: [
      {
        id: "martin",
        name: "Martin Lindén",
        role: "Fastighetsskötare",
        claim: "Jag stod på innergården och sopade trappan.",
        claimRoom: "innergard",
      },
      {
        id: "nadja",
        name: "Nadja Karlsson",
        role: "Antikexpert",
        claim: "Jag var uppe i tornrummet och tittade på urverket.",
        claimRoom: "tornrum",
      },
      {
        id: "olof",
        name: "Olof Sjö",
        role: "Urmakare",
        claim: "Jag var uppe i tornrummet och justerade pendeln.",
        claimRoom: "tornrum",
      },
      {
        id: "paula",
        name: "Paula Berggren",
        role: "Butiksansvarig",
        claim: "Jag stod i butiken och skrev prislappar.",
        claimRoom: "butik",
      },
    ],
    alibis: [
      { id: "fel-innergard", text: "Tjuven påstod sig stå på innergården, men var i verkstaden." },
      { id: "fel-tornrum", text: "Tjuven påstod sig vara i tornrummet, men var i verkstaden." },
      { id: "fel-butik", text: "Tjuven påstod sig stå i butiken, men var i verkstaden." },
      { id: "fel-verkstad", text: "Tjuven påstod sig vara i verkstaden, men var i tornrummet." },
    ],
    culprit: "nadja",
    alibi: "fel-tornrum",
    solution: [
      "Martin stod på innergården i den svarta rocken. Hans alibi håller.",
      "Varken Olof eller Nadja var i butiken, så Paula stod i butiken.",
      "Den som gick in i verkstaden bar den bruna rocken, och Olof bar inte brunt. Alltså var Olof i tornrummet och Nadja i verkstaden i brun rock.",
      "Olof bar inte den marinblå rocken, så han hade den grå och Paula den marinblå.",
      "Nadja tog guldfickuret. Hon påstod sig ha varit i tornrummet, men där var Olof — Nadjas alibi spricker.",
    ],
  },
};
