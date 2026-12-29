import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 39 — Svampstugan i Tiveden (Närke/Västergötland).
 */
export const week39: WeekPack = {
  id: "v39",
  label: "v.39",
  title: "Svampstugan i Tiveden",
  season: "Vecka 39",
  monday: "2027-09-06",
  people: ["hanna", "isak", "julia", "kristoffer"],
  rooms: ["stuga", "bod", "kok", "skog"],
  items: ["rod", "gul", "vit", "bla"],
  crimeRoom: "stuga",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Svampturen i Tiveden",
      hint: "Lös varje fembokstavsanagram och läs den SISTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "Fem omkastade ord från en svampstuga i Tivedens skogar. Ta den sista bokstaven i varje löst ord." },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            { scramble: "SNALG", clue: "Skimrar på mossan efter regnet", answer: "glans", near: [] },
            { scramble: "KIVRA", clue: "Där gamla kartor och papper sparas", answer: "arkiv", near: [] },
            { scramble: "TAKRA", clue: "Visar stigarna genom skogen", answer: "karta", near: [] },
            { scramble: "MORTS", clue: "Får regnet att smattra mot taket", answer: "storm", near: [] },
            { scramble: "PARIS", clue: "Söt och klibbig, god på pannkakor", answer: "sirap", near: [] },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["svamp", "svampen", "en svamp"] },
      close: [{ value: "svam", message: "Ta med femte radens P." }],
      reveal: "glanS, arkiV, kartA, storM och siraP ger S-V-A-M-P: svamp.",
      clueTitle: "Kristoffer i skogen",
      clueText: "Kristoffer plockade svamp i skogen i sin blå tröja.",
      holds: (a: Assignment) => a.room.kristoffer === "skog" && a.item.kristoffer === "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Kön till svampkorgen",
      hint: "Nils är 1, Olga är 2 och Pia är 3. Kvar för plats 4 och 5 är Rut och Sten — och Sten kommer efter Rut.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        { type: "p", text: "Fem svampplockare — Nils, Olga, Pia, Rut och Sten — lämnar fram sina korgar för kontroll i turordning från 1 till 5. Vilken ordning går de i?" },
        {
          type: "rules",
          items: [
            "Nils lämnar fram sin korg allra först.",
            "Olga går direkt efter Nils.",
            "Pia går precis i mitten, som nummer 3.",
            "Sten går efter Rut.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["nils", "olga", "pia", "rut", "sten"] },
      close: [],
      reveal: "Nils (1), Olga (2), Pia (3), Rut (4) och Sten (5).",
      clueTitle: "Tröjan i stugan",
      clueText: "Den som var inne i stugan bar den vita tröjan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "stuga");
        return who !== undefined && a.item[who] === "vit";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Kantarellerna i korgarna",
      hint: "4 korgar × 7 kantareller = 28 kantareller, plus 5 i den lilla korgen.",
      answerLabel: "Antal kantareller totalt",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "Svampplockarna kommer tillbaka till stugan med sina korgar. Hur många kantareller har de hittat totalt?" },
        {
          type: "rules",
          items: [
            "4 korgar med 7 kantareller i varje.",
            "En liten korg med 5 kantareller.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["33", "33 kantareller", "trettiotre"] },
      close: [{ value: "28", message: "Glöm inte den lilla korgen med 5 kantareller." }],
      reveal: "4 × 7 = 28, och 28 + 5 = 33 kantareller.",
      clueTitle: "Julias runda",
      clueText: "Julia var inte inne i köket, och den röda tröjan var inte hennes.",
      holds: (a: Assignment) => a.room.julia !== "kok" && a.item.julia !== "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Bärs på armen och fylls med svamp — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["svamp", "bär", "picknick", "tvätt", "blom"] },
      ],
      accept: { kind: "one-of", values: ["korg", "korgen", "en korg"] },
      close: [{ value: "hink", message: "Bärhink finns, men ordet som passar alla fem är korg." }],
      reveal: "Svampkorg, bärkorg, picknickkorg, tvättkorg och blomkorg. Efterledet är korg.",
      clueTitle: "Hanna utanför köket",
      clueText: "Stugvärden bekräftar att Hanna aldrig gick in i köket.",
      holds: (a: Assignment) => a.room.hanna !== "kok",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Svampbokens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På pärmen till en gammal svampbok står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "SKOG", to: "20 · 13 · 18 · 11" },
        { type: "cipher", numbers: [20, 24, 4, 17, 21] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["svamp", "svampen"] },
      close: [{ value: "skog", message: "SKOG är exemplet." }],
      reveal: "20−1=19 (S), 24−2=22 (V), 4−3=1 (A), 17−4=13 (M), 21−5=16 (P): svamp.",
      clueTitle: "Inte vitt på Julia",
      clueText: "Julia bar inte den vita tröjan.",
      holds: (a: Assignment) => a.item.julia !== "vit",
    },
  ],
  bonus: {
    title: "Isak i köket",
    text: "Isak rensade kantareller i köket i sin röda tröja.",
    holds: (a: Assignment) => a.room.isak === "kok" && a.item.isak === "rod",
  },
  weekend: {
    title: "Svampkniven i Tiveden",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog den gamla svampkniven ur stugan?",
    intro: [
      "I en svampstuga i Tivedens skogar försvinner stugvärdens gamla svampkniv med borste från bordet i stugan en tidig septembermorgon, just när plockarna ska ge sig ut.",
      "Endast en av de fyra gästerna var inne i stugan under den kvarten, och den personen tog kniven.",
      "De fyra befann sig på var sin plats — stugan, boden, köket och skogen — och bar var sin tröja: röd, gul, vit eller blå.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "hanna", name: "Hanna Holm", role: "Svampkonsulent", claim: "Jag hämtade korgar i boden.", claimRoom: "bod" },
      { id: "isak", name: "Isak Ås", role: "Kock", claim: "Jag rensade kantareller i köket.", claimRoom: "kok" },
      { id: "julia", name: "Julia Vik", role: "Lärare", claim: "Jag letade efter stövlar i boden.", claimRoom: "bod" },
      { id: "kristoffer", name: "Kristoffer Ek", role: "Fotograf", claim: "Jag fotograferade mossan i skogen.", claimRoom: "skog" },
    ],
    alibis: [
      { id: "fel-bod", text: "Tjuven påstod sig vara i boden, men var i stugan." },
      { id: "fel-kok", text: "Tjuven påstod sig vara i köket, men var i stugan." },
      { id: "fel-skog", text: "Tjuven påstod sig vara i skogen, men var i stugan." },
      { id: "fel-stuga", text: "Tjuven påstod sig vara i stugan, men var i boden." },
    ],
    culprit: "hanna",
    alibi: "fel-bod",
    solution: [
      "Kristoffer var i skogen i sin blå tröja. Hans alibi håller.",
      "Varken Julia eller Hanna var i köket, så Isak var i köket.",
      "Den i stugan bar vit tröja och Julia bar inte vitt. Därför var Julia i boden och Hanna i stugan i vit tröja.",
      "Julia bar inte den röda tröjan, så hon hade den gula och Isak den röda.",
      "Hanna tog svampkniven. Hon påstod sig vara i boden, men där var Julia.",
    ],
  },
};
