import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 10 — Malmbergs gruvmuseum i Bergslagen.
 */
export const week10: WeekPack = {
  id: "v10",
  label: "v.10",
  title: "Malmbergs gruvmuseum i Bergslagen",
  season: "Vecka 10",
  monday: "2027-02-15",
  people: ["agnes", "bengt", "celine", "dennis"],
  rooms: ["valv", "smedja", "butik", "fikarum"],
  items: ["gul", "vit", "rod", "bla"],
  crimeRoom: "valv",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Sista bokstaven",
      hint: "Lös de fem anagrammen och läs sedan den SISTA bokstaven i varje löst ord uppifrån och ned.",
      answerLabel: "Ordet av de sista bokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem omkastade fembokstavsord från Bergslagen. Ta den sista bokstaven i varje löst ord — uppifrån och ned bildar de dagens svar.",
        },
        {
          type: "anagrams",
          letterIndex: 4,
          rows: [
            {
              scramble: "GÄVNS",
              clue: "Kurva på vägen upp mot schaktet",
              answer: "sväng",
              near: [],
            },
            {
              scramble: "REGAL",
              clue: "Förråd där verktyg och prover förvaras",
              answer: "lager",
              near: [{ word: "regal", message: "Regal är ett ord, men tänk på ett förråd." }],
            },
            {
              scramble: "TUBAS",
              clue: "Varmt rum att värma sig i efter passet",
              answer: "bastu",
              near: [],
            },
            {
              scramble: "KIVAR",
              clue: "Plats där gamla kartor och protokoll sparas",
              answer: "arkiv",
              near: [],
            },
            {
              scramble: "KATYL",
              clue: "Lyser upp mörka gångar under jord",
              answer: "lykta",
              near: [],
            },
          ],
        },
      ],
      accept: { kind: "one-of", values: ["gruva", "gruvan"] },
      close: [
        { value: "gruv", message: "Fem rader ger fem bokstäver. Ta med A:et på slutet." },
      ],
      reveal: "svänG, lageR, bastU, arkiV och lyktA ger G, R, U, V och A: gruva.",
      clueTitle: "Agnes i fikarummet",
      clueText: "Agnes satt i fikarummet hela rasten med sin vita hjälm på bordet.",
      holds: (a: Assignment) => a.room.agnes === "fikarum" && a.item.agnes === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Visningarnas ordning",
      hint: "Göran är 5, Inger är 4 och Kenth är 3. Kvar för plats 1 och 2 är Bodil och Märta — och Bodil tar inte den första.",
      answerLabel: "Ordningen från 1 till 5",
      placeholder: "Fem namn i ordning",
      blocks: [
        {
          type: "p",
          text: "Fem guider — Bodil, Göran, Inger, Kenth och Märta — håller var sin visning under dagen. Vilken ordning går de i, från visning 1 till 5?",
        },
        {
          type: "rules",
          items: [
            "Inger leder dagens fjärde visning.",
            "Kenth leder visningen direkt före Inger.",
            "Göran leder dagens sista visning.",
            "Bodil leder inte den första visningen.",
          ],
        },
      ],
      accept: { kind: "ordered-names", names: ["märta", "bodil", "kenth", "inger", "göran"] },
      close: [],
      reveal: "Kenth är 3, Inger 4 och Göran 5. Eftersom Bodil inte är 1 blir Märta 1 och Bodil 2: Märta, Bodil, Kenth, Inger och Göran.",
      clueTitle: "Hjälmen i arkivvalvet",
      clueText: "Den som gick in i arkivvalvet bar den gula hjälmen.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "valv");
        return guest !== undefined && a.item[guest] === "gul";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Djupmarkeringarna",
      hint: "Talen minskar med mindre och mindre steg: −9, −8, −7, −6. Nästa steg är −5.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "På en gammal schaktkarta står fem tal i avtagande följd. Samma regel gäller hela vägen. Vilket tal kommer härnäst?",
        },
        { type: "cipher", numbers: [100, 91, 83, 76, 70] },
      ],
      accept: { kind: "one-of", values: ["65", "sextiofem"] },
      close: [
        { value: "64", message: "Det är minus sex en gång till. Steget minskar med ett varje gång." },
        { value: "66", message: "Nästan. 70 minus 5 är 65." },
      ],
      reveal: "Skillnaderna är −9, −8, −7, −6 och −5. 70 − 5 = 65.",
      clueTitle: "Bengts runda",
      clueText: "Bengt var inte i museibutiken, och han bar inte den blå hjälmen.",
      holds: (a: Assignment) => a.room.bengt !== "butik" && a.item.bengt !== "bla",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Hårt material som finns både i marken och på museets hyllor — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled på fyra bokstäver passar till alla fem orden.",
        },
        { type: "compounds", words: ["kalk", "sand", "grav", "ädel", "run"] },
      ],
      accept: { kind: "one-of", values: ["sten", "stenen", "en sten"] },
      close: [
        { value: "berg", message: "Gravberg och runberg är inga vanliga ord." },
      ],
      reveal: "kalksten, sandsten, gravsten, ädelsten och runsten. Efterledet är sten.",
      clueTitle: "Dennis utanför butiken",
      clueText: "Kassörskan är helt säker på att Dennis inte var i museibutiken under lunchtimmen.",
      holds: (a: Assignment) => a.room.dennis !== "butik",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Malmprovet",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan talen till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        {
          type: "p",
          text: "På en etikett i valvet står sex tal kodade med stigande skifte: +1 på första bokstaven, +2 på andra, +3 på tredje och så vidare.",
        },
        { type: "example", from: "MALM", to: "14 · 3 · 15 · 17" },
        { type: "cipher", numbers: [20, 11, 15, 26, 10, 24] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["silver", "silvret"] },
      close: [
        { value: "malm", message: "MALM är exemplet, inte det kodade ordet." },
      ],
      reveal: "20−1=19 (S), 11−2=9 (I), 15−3=12 (L), 26−4=22 (V), 10−5=5 (E), 24−6=18 (R). Ordet är silver.",
      clueTitle: "Inte gult på Bengt",
      clueText: "Bengt bar inte den gula hjälmen.",
      holds: (a: Assignment) => a.item.bengt !== "gul",
    },
  ],
  bonus: {
    title: "Celine i butiken",
    text: "Celine stod i museibutiken hela halvtimmen och hade sin blå hjälm under armen.",
    holds: (a: Assignment) => a.room.celine === "butik" && a.item.celine === "bla",
  },
  weekend: {
    title: "Silvermalmen i arkivvalvet",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog silvermalmen?",
    intro: [
      "Malmbergs gruvmuseum i Bergslagen, en snöig måndag i februari. Mellan klockan 13:00 och 13:30 försvinner museets sällsynta stycke ren silvermalm ur arkivvalvet.",
      "Kamerorna vid ytterdörren visar ingen utomstående, och bara en av de fyra anställda gick in i valvet under halvtimmen. Den personen tog malmen.",
      "De fyra befann sig i var sitt utrymme: arkivvalvet, smedjan, butiken och fikarummet. Var och en bar en egen skyddshjälm — gul, vit, röd eller blå. Ingen delade plats eller hjälm.",
      "Ledtrådarna på bevistavlan är bekräftade fakta. Uttalandena nedan är bara deras alibin.",
    ],
    suspects: [
      {
        id: "agnes",
        name: "Agnes Lindberg",
        role: "Intendent",
        claim: "Jag satt i fikarummet och åt lunch.",
        claimRoom: "fikarum",
      },
      {
        id: "bengt",
        name: "Bengt Söder",
        role: "Smed",
        claim: "Jag stod i smedjan och slipade en mejsel.",
        claimRoom: "smedja",
      },
      {
        id: "celine",
        name: "Celine Holmström",
        role: "Guide",
        claim: "Jag stod i butiken och räknade vykort.",
        claimRoom: "butik",
      },
      {
        id: "dennis",
        name: "Dennis Gran",
        role: "Geolog",
        claim: "Jag var i smedjan och tittade på gamla borrar.",
        claimRoom: "smedja",
      },
    ],
    alibis: [
      { id: "fel-fikarum", text: "Tjuven påstod sig sitta i fikarummet, men var i arkivvalvet." },
      { id: "fel-smedja", text: "Tjuven påstod sig vara i smedjan, men var i arkivvalvet." },
      { id: "fel-butik", text: "Tjuven påstod sig stå i butiken, men var i arkivvalvet." },
      { id: "fel-valv", text: "Tjuven påstod sig vara i arkivvalvet, men var i smedjan." },
    ],
    culprit: "dennis",
    alibi: "fel-smedja",
    solution: [
      "Agnes satt i fikarummet med den vita hjälmen. Hennes alibi håller.",
      "Varken Bengt eller Dennis var i butiken, så Celine var i butiken.",
      "Den som gick in i arkivvalvet bar den gula hjälmen, och Bengt bar inte gult. Alltså stod Bengt i smedjan och Dennis var i arkivvalvet med den gula hjälmen.",
      "Bengt bar inte den blå hjälmen, så han hade den röda och Celine den blå.",
      "Dennis tog silvermalmen. Han påstod sig vara i smedjan, men där stod Bengt — Dennis alibi spricker.",
    ],
  },
};
