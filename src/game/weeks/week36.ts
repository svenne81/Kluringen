import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 36 — Sommarspecial: Segelsömmeriet i Marstrand (Bohuslän).
 */
export const week36: WeekPack = {
  id: "v36",
  label: "v.36",
  title: "Sommarspecial: Segelsömmeriet i Marstrand",
  season: "Vecka 36 · Sommarspecial",
  monday: "2027-08-16",
  people: ["elin", "folke", "greta", "henrik"],
  rooms: ["sommeri", "brygga", "verkstad", "kaj"],
  items: ["gul", "bla", "rod", "vit"],
  crimeRoom: "sommeri",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Sensommar vid kajen",
      hint: "Lös varje fembokstavsanagram och läs den SISTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Fem omkastade ord från segelsömmeriet i Marstrand i Bohuslän. Ta den sista bokstaven i varje löst ord." },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            { scramble: "TALPS", clue: "Där segelduken läggs ut för att mätas", answer: "plats", near: [] },
            { scramble: "EKFFA", clue: "Dricks ur termos på bryggan", answer: "kaffe", near: [] },
            { scramble: "GALSN", clue: "Böjlig ledning till vatten eller luft", answer: "slang", near: [] },
            { scramble: "NEPIN", clue: "Liten trästicka som håller fast duken", answer: "pinne", near: [] },
            { scramble: "LEGES", clue: "Sys av duk och hissas i masten", answer: "segel", near: [] },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["segel", "seglet", "ett segel"] },
      close: [{ value: "sege", message: "Ta med femte radens L." }],
      reveal: "platS, kaffE, slanG, pinnE och segeL ger S-E-G-E-L: segel.",
      clueTitle: "Henrik på kajen",
      clueText: "Henrik bar iland lådor på kajen i sin vita väst.",
      holds: (a: Assignment) => a.room.henrik === "kaj" && a.item.henrik === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den försvunna segelsaxen",
      hint: "Pröva varje person. Bara när Rut tog saxen talar exakt en person sanning (nämligen Ove).",
      answerLabel: "Namnet på den som tog saxen",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre seglare — Ove, Rut eller Siv — lånade segelmakarens stora sax och lämnade inte tillbaka den. Exakt en av de tre talar sanning. Vem tog saxen?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Ove", text: "Det var inte jag." },
            { speaker: "Rut", text: "Det var Ove." },
            { speaker: "Siv", text: "Det var inte Rut." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "rut", filler: ["det", "var"] },
      close: [
        { value: "ove", message: "Om det var Ove skulle både Rut och Siv tala sanning." },
        { value: "siv", message: "Om det var Siv skulle både Ove och Siv tala sanning." },
      ],
      reveal: "Om Rut tog saxen talar bara Ove sanning, medan Rut och Siv ljuger. Svaret är Rut.",
      clueTitle: "Västen i segelsömmeriet",
      clueText: "Den som var inne i segelsömmeriet bar den röda västen.",
      holds: (a: Assignment) => {
        const who = personIn(a, "sommeri");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Segelduken på bordet",
      hint: "Skillnaderna är 3, 5, 7 och 9. Nästa skillnad är 11.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "På segelmakarens måttband är fem tal markerade. Vilket tal följer härnäst?" },
        { type: "cipher", numbers: [2, 5, 10, 17, 26] },
      ],
      accept: { kind: "one-of", values: ["37", "trettiosju"] },
      close: [{ value: "35", message: "Skillnaderna ökar med 2 varje gång: 3, 5, 7, 9 och sedan 11." }],
      reveal: "Skillnaderna är 3, 5, 7 och 9. Nästa skillnad är 11, så 26 + 11 = 37.",
      clueTitle: "Gretas runda",
      clueText: "Greta gick inte ut på bryggan, och den gula västen var inte hennes.",
      holds: (a: Assignment) => a.room.greta !== "brygga" && a.item.greta !== "gul",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Hissas i masten och fångar vinden — fem bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fem bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["stor", "för", "rå", "topp", "mesan"] },
      ],
      accept: { kind: "one-of", values: ["segel", "seglet", "ett segel"] },
      close: [{ value: "mast", message: "Stormast och mesanmast finns, men efterledet som passar alla fem är segel." }],
      reveal: "Storsegel, försegel, råsegel, toppsegel och mesansegel. Efterledet är segel.",
      clueTitle: "Elin utanför bryggan",
      clueText: "Hamnvakten såg att Elin aldrig gick ut på bryggan.",
      holds: (a: Assignment) => a.room.elin !== "brygga",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Segelmakarens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På insidan av en segelsäck står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "DUK", to: "5 · 23 · 14" },
        { type: "cipher", numbers: [20, 7, 10, 9, 17] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["segel", "seglet"] },
      close: [{ value: "duk", message: "DUK är exemplet." }],
      reveal: "20−1=19 (S), 7−2=5 (E), 10−3=7 (G), 9−4=5 (E), 17−5=12 (L): segel.",
      clueTitle: "Inte rött på Greta",
      clueText: "Greta bar inte den röda västen.",
      holds: (a: Assignment) => a.item.greta !== "rod",
    },
  ],
  bonus: {
    title: "Folke på bryggan",
    text: "Folke kontrollerade förtöjningarna på bryggan i sin gula väst.",
    holds: (a: Assignment) => a.room.folke === "brygga" && a.item.folke === "gul",
  },
  weekend: {
    title: "Kompassen i Marstrand",
    kicker: "Sommarspecial · Veckans deckarmysterium",
    question: "Vem tog mässingskompassen ur segelsömmeriet?",
    intro: [
      "I ett gammalt segelsömmeri vid hamnen i Marstrand i Bohuslän försvinner segelmakarens mässingskompass från arbetsbordet en blåsig augustikväll.",
      "Endast en av de fyra gästerna var inne i segelsömmeriet under den kvarten, och den personen tog kompassen.",
      "De fyra befann sig på var sin plats — segelsömmeriet, bryggan, verkstaden och kajen — och bar var sin väst: gul, blå, röd eller vit.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "elin", name: "Elin Sand", role: "Segelmakare", claim: "Jag letade efter tyg i verkstaden.", claimRoom: "verkstad" },
      { id: "folke", name: "Folke Berg", role: "Båtbyggare", claim: "Jag slipade verktyg i verkstaden.", claimRoom: "verkstad" },
      { id: "greta", name: "Greta Holm", role: "Kappseglare", claim: "Jag stod och pratade på bryggan.", claimRoom: "brygga" },
      { id: "henrik", name: "Henrik Ås", role: "Hamnvakt", claim: "Jag bar lådor på kajen.", claimRoom: "kaj" },
    ],
    alibis: [
      { id: "fel-sommeri", text: "Tjuven påstod sig vara i segelsömmeriet, men var på bryggan." },
      { id: "fel-verkstad", text: "Tjuven påstod sig vara i verkstaden, men var i segelsömmeriet." },
      { id: "fel-brygga", text: "Tjuven påstod sig vara på bryggan, men var i segelsömmeriet." },
      { id: "fel-kaj", text: "Tjuven påstod sig vara på kajen, men var i segelsömmeriet." },
    ],
    culprit: "elin",
    alibi: "fel-verkstad",
    solution: [
      "Henrik var på kajen i sin vita väst. Hans alibi håller.",
      "Varken Greta eller Elin var på bryggan, så Folke var på bryggan.",
      "Den i segelsömmeriet bar röd väst och Greta bar inte rött. Därför var Greta i verkstaden och Elin i segelsömmeriet i röd väst.",
      "Greta bar inte den gula västen, så hon hade den blå och Folke den gula.",
      "Elin tog mässingskompassen. Hon påstod sig vara i verkstaden, men där var Greta.",
    ],
  },
};
