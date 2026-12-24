import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 18 — Pappersbruket vid Klarälven (Värmland).
 */
export const week18: WeekPack = {
  id: "v18",
  label: "v.18",
  title: "Pappersbruket vid Klarälven",
  season: "Vecka 18",
  monday: "2027-04-12",
  people: ["elsa", "filip", "greta", "henrik"],
  rooms: ["torksal", "kontor", "lager", "brygga"],
  items: ["brun", "bla", "rod", "vit"],
  crimeRoom: "torksal",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Raderna i bruksboken",
      hint: "Läs den allra första bokstaven på varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I den gamla bruksboken vid Klarälven har någon markerat fem rader. Begynnelsebokstäverna bildar ett ord." },
        {
          type: "ol",
          items: [
            "Almarna skuggar dammluckan ovanför fallet.",
            "Rullarna av oblekt papper vägs före leverans.",
            "Klockan slår sju när morgonskiftet börjar.",
            "Isen har äntligen släppt längs hela älvstranden.",
            "Vattenhjulet knarrar i jämn takt hela dagen.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["arkiv", "arkivet", "ett arkiv"] },
      close: [{ value: "arki", message: "Ta med den femte radens första bokstav också." }],
      reveal: "Almarna, Rullarna, Klockan, Isen och Vattenhjulet ger A-R-K-I-V: arkiv.",
      clueTitle: "Elsa på bryggan",
      clueText: "Elsa stod ute på älvbryggan i sin vita regnjacka.",
      holds: (a: Assignment) => a.room.elsa === "brygga" && a.item.elsa === "vit",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den öppna dammluckan",
      hint: "Pröva vem som glömde luckan. Bara när Lena är skyldig talar exakt en av de tre sanning (nämligen Gert).",
      answerLabel: "Namnet på den skyldige",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre skiftledare — Gert, Lena eller Mats — glömde stänga dammluckan. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Gert", text: "Det var inte jag." },
            { speaker: "Lena", text: "Det var Gert." },
            { speaker: "Mats", text: "Det var inte Lena." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "lena", filler: ["det", "var"] },
      close: [
        { value: "gert", message: "Om det var Gert skulle både Lena och Mats tala sanning." },
        { value: "mats", message: "Om det var Mats skulle både Gert och Mats tala sanning." },
      ],
      reveal: "Om Lena glömde luckan talar Gert sanning medan Lena och Mats ljuger — exakt en sanning. Svaret är Lena.",
      clueTitle: "Jackan i torksalen",
      clueText: "Den som gick in i torksalen bar den röda regnjackan.",
      holds: (a: Assignment) => {
        const who = personIn(a, "torksal");
        return who !== undefined && a.item[who] === "rod";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Vågen i lastkajen",
      hint: "Addera de tre pappersbalarna (45 + 60 + 75) och lägg sedan till vagnens egenvikt (30).",
      answerLabel: "Total vikt i kilo",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "En handdragen vagn rullas upp på bruksvågen med tre pappersbalar. Hur många kilo visar vågen totalt?",
        },
        {
          type: "rules",
          items: [
            "Den minsta balen väger 45 kg.",
            "Mellanbalen väger 60 kg och den största 75 kg.",
            "Själva vagnen väger 30 kg utan last.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["210", "210 kg", "tvåhundratio"] },
      close: [{ value: "180", message: "Glöm inte att räkna med vagnens egenvikt på 30 kg." }],
      reveal: "45 + 60 + 75 = 180 kg last. Plus vagnen på 30 kg blir det 210 kg.",
      clueTitle: "Henriks runda",
      clueText: "Henrik var inte i lagret, och den bruna regnjackan var inte hans.",
      holds: (a: Assignment) => a.room.henrik !== "lager" && a.item.henrik !== "brun",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Det som tillverkas på bruket — sex bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på sex bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["tidnings", "skriv", "rit", "silkes", "present"] },
      ],
      accept: { kind: "one-of", values: ["papper", "pappret", "papperet"] },
      close: [{ value: "blad", message: "Presentblad och silkesblad är inte de vanliga orden." }],
      reveal: "Tidningspapper, skrivpapper, ritpapper, silkespapper och presentpapper. Efterledet är papper.",
      clueTitle: "Filip utanför lagret",
      clueText: "Lagerförmannen intygar att Filip aldrig var inne i lagret.",
      holds: (a: Assignment) => a.room.filip !== "lager",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Stämpelkoden",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "På en gammal vattenstämpel står fem tal kodade med stigande skifte (+1, +2, +3, +4, +5)." },
        { type: "example", from: "BRUK", to: "3 · 20 · 24 · 15" },
        { type: "cipher", numbers: [12, 24, 4, 22, 19] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["kvarn", "kvarnen"] },
      close: [{ value: "bruk", message: "BRUK är exemplet." }],
      reveal: "12−1=11 (K), 24−2=22 (V), 4−3=1 (A), 22−4=18 (R), 19−5=14 (N): kvarn.",
      clueTitle: "Inte rött på Henrik",
      clueText: "Henrik bar inte den röda regnjackan.",
      holds: (a: Assignment) => a.item.henrik !== "rod",
    },
  ],
  bonus: {
    title: "Greta i lagret",
    text: "Greta var i lagret hela tiden och bar den bruna regnjackan.",
    holds: (a: Assignment) => a.room.greta === "lager" && a.item.greta === "brun",
  },
  weekend: {
    title: "Vattenstämpeln vid Klarälven",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog mässingsstämpeln?",
    intro: [
      "På ett litet handpappersbruk vid Klarälven i Värmland försvinner brukets äldsta vattenstämpel i mässing från hyllan i torksalen under lunchrasten.",
      "Bara en av de fyra personerna på området var inne i torksalen under rasten, och den personen tog stämpeln.",
      "De fyra befann sig på var sin plats — torksalen, kontoret, lagret och bryggan — och bar var sin regnjacka: brun, blå, röd eller vit.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är bara deras alibin.",
    ],
    suspects: [
      { id: "elsa", name: "Elsa Berglund", role: "Pappersmakare", claim: "Jag stod på bryggan och kollade vattenståndet.", claimRoom: "brygga" },
      { id: "filip", name: "Filip Wallin", role: "Bokbindare", claim: "Jag satt på kontoret och räknade ark.", claimRoom: "kontor" },
      { id: "greta", name: "Greta Sjöberg", role: "Arkivarie", claim: "Jag sorterade rullar i lagret.", claimRoom: "lager" },
      { id: "henrik", name: "Henrik Dal", role: "Maskinist", claim: "Jag satt på kontoret med ritningarna.", claimRoom: "kontor" },
    ],
    alibis: [
      { id: "fel-brygga", text: "Tjuven påstod sig stå på bryggan, men var i torksalen." },
      { id: "fel-kontor", text: "Tjuven påstod sig sitta på kontoret, men var i torksalen." },
      { id: "fel-lager", text: "Tjuven påstod sig vara i lagret, men var i torksalen." },
      { id: "fel-torksal", text: "Tjuven påstod sig vara i torksalen, men var på kontoret." },
    ],
    culprit: "filip",
    alibi: "fel-kontor",
    solution: [
      "Elsa stod på bryggan i sin vita jacka. Hennes alibi håller.",
      "Varken Henrik eller Filip var i lagret, så Greta var i lagret.",
      "Den i torksalen bar röd jacka och Henrik bar inte rött. Därför satt Henrik på kontoret och Filip var i torksalen i röd jacka.",
      "Henrik bar inte den bruna jackan, så han hade den blå och Greta den bruna.",
      "Filip tog vattenstämpeln. Han påstod sig sitta på kontoret, men där satt Henrik.",
    ],
  },
};
