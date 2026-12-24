import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 32 — Sommarspecial: Sommarteatern i Vadstena (Östergötland).
 */
export const week32: WeekPack = {
  id: "v32",
  label: "v.32",
  title: "Sommarspecial: Sommarteatern i Vadstena",
  season: "Vecka 32 · Sommarspecial",
  monday: "2027-07-19",
  people: ["anton", "bodil", "christer", "disa"],
  rooms: ["loge", "scen", "kostym", "foaje"],
  items: ["lila", "gron", "bla", "rod"],
  crimeRoom: "loge",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Ord",
      title: "Premiärprogrammet vid Vättern",
      hint: "Läs den första bokstaven i varje numrerad rad uppifrån och ned.",
      answerLabel: "Det dolda ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        { type: "p", text: "I programbladet till sommarföreställningen i Vadstena bildar de fem radernas begynnelsebokstäver ett teaterord." },
        {
          type: "ol",
          items: [
            "Riddarsalen ekar av stämmor under genrepet.",
            "I orkesterdiket stämmer fiolerna inför premiären.",
            "Dörren till borggården slås upp i skymningen.",
            "Åskådarna sätter sig tysta på träbänkarna.",
            "Nu går ljuset ned och föreställningen börjar.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["ridån", "ridå"] },
      close: [],
      reveal: "Riddarsalen, I, Dörren, Åskådarna och Nu ger R-I-D-Å-N: ridån.",
      clueTitle: "Anton i foajén",
      clueText: "Anton stod i foajén i sin röda sammetsväst.",
      holds: (a: Assignment) => a.room.anton === "foaje" && a.item.anton === "rod",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Logik",
      title: "Den försvunna peruken",
      hint: "Pröva varje statist. Bara när Neo gömde peruken talar exakt en person sanning (nämligen Ina).",
      answerLabel: "Namnet på statisten",
      placeholder: "Ett förnamn",
      blocks: [
        { type: "p", text: "En av tre statister — Leo, Ina eller Neo — råkade lägga en teaterperuk i fel kista. Exakt en av de tre talar sanning. Vem var det?" },
        {
          type: "quotes",
          lines: [
            { speaker: "Leo", text: "Det var Ina." },
            { speaker: "Ina", text: "Det var inte jag." },
            { speaker: "Neo", text: "Det var inte jag." },
          ],
        },
      ],
      accept: { kind: "sole-name", name: "neo", filler: ["det", "var"] },
      close: [
        { value: "leo", message: "Om det var Leo skulle både Ina och Neo tala sanning." },
        { value: "ina", message: "Om det var Ina skulle både Leo och Neo tala sanning." },
      ],
      reveal: "Om det var Neo ljuger Leo och Neo medan bara Ina talar sanning. Svaret är Neo.",
      clueTitle: "Västen i logen",
      clueText: "Den som var inne i logen bar den blå sammetsvästen.",
      holds: (a: Assignment) => {
        const who = personIn(a, "loge");
        return who !== undefined && a.item[who] === "bla";
      },
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Siffra",
      title: "Biljettkassan",
      hint: "4 vuxenbiljetter à 160 kr = 640 kr, plus 2 programblad à 35 kr = 70 kr.",
      answerLabel: "Total summa i kronor",
      placeholder: "Ett tal",
      blocks: [
        { type: "p", text: "En familj köper biljetter till kvällens föreställning i Vadstena. Vad blir totalbeloppet?" },
        {
          type: "rules",
          items: [
            "4 vuxenbiljetter à 160 kr.",
            "2 tryckta programblad à 35 kr.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["710", "710 kr", "sjuhundratio"] },
      close: [{ value: "675", message: "Glöm inte att det är 2 programblad à 35 kr." }],
      reveal: "4 × 160 = 640 kr och 2 × 35 = 70 kr. Totalt 710 kr.",
      clueTitle: "Disas runda",
      clueText: "Disa var inte i kostymförrådet, och den lila västen var inte hennes.",
      holds: (a: Assignment) => a.room.disa !== "kostym" && a.item.disa !== "lila",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Platsen där skådespelarna spelar — fyra bokstäver.",
      answerLabel: "Efterledet",
      placeholder: "Fyra bokstäver",
      blocks: [
        { type: "p", text: "Ett enda efterled på fyra bokstäver passar till vart och ett av orden." },
        { type: "compounds", words: ["huvud", "sommar", "frilufts", "teater", "konsert"] },
      ],
      accept: { kind: "one-of", values: ["scen", "scenen", "en scen"] },
      close: [{ value: "sal", message: "Friluftssal är inte ett vanligt ord." }],
      reveal: "Huvudscen, sommarscen, friluftsscen, teaterscen och konsertscen. Efterledet är scen.",
      clueTitle: "Christer utanför kostymförrådet",
      clueText: "Skräddaren intygar att Christer aldrig gick in i kostymförrådet.",
      holds: (a: Assignment) => a.room.christer !== "kostym",
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Sufflörens kod",
      hint: "Dra ifrån 1 på första talet, 2 på andra, 3 på tredje och så vidare. Översätt sedan till bokstäver (A = 1).",
      answerLabel: "Det avkodade ordet",
      placeholder: "Sex bokstäver",
      blocks: [
        { type: "p", text: "I manuskriptets marginal står sex tal kodade med stigande skifte (+1, +2, +3 osv.)." },
        { type: "example", from: "AKT", to: "2 · 13 · 23" },
        { type: "cipher", numbers: [21, 7, 4, 24, 10, 24] },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["teater", "teatern"] },
      close: [{ value: "akt", message: "AKT är exemplet." }],
      reveal: "21−1=20 (T), 7−2=5 (E), 4−3=1 (A), 24−4=20 (T), 10−5=5 (E), 24−6=18 (R): teater.",
      clueTitle: "Inte blått på Disa",
      clueText: "Disa bar inte den blå sammetsvästen.",
      holds: (a: Assignment) => a.item.disa !== "bla",
    },
  ],
  bonus: {
    title: "Bodil i kostymförrådet",
    text: "Bodil strök kragar i kostymförrådet i sin lila sammetsväst.",
    holds: (a: Assignment) => a.room.bodil === "kostym" && a.item.bodil === "lila",
  },
  weekend: {
    title: "Manuskriptet i Vadstena",
    kicker: "Sommarspecial · Veckans deckarmysterium",
    question: "Vem tog premiärmanuskriptet?",
    intro: [
      "Under sommarföreställningen i Vadstena i Östergötland försvinner regissörens kommenterade premiärmanuskript från sminkbordet i huvudlogen under pausen.",
      "Endast en av de fyra i ensemblen gick in i logen under pausen, och den personen tog manuskriptet.",
      "De fyra befann sig på var sin plats — logen, scenen, kostymförrådet och foajén — och bar var sin sammetsväst: lila, grön, blå eller röd.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de säger nedan är deras alibin.",
    ],
    suspects: [
      { id: "anton", name: "Anton Ek", role: "Biljettvärd", claim: "Jag tog emot publiken i foajén.", claimRoom: "foaje" },
      { id: "bodil", name: "Bodil Sjö", role: "Kostymör", claim: "Jag lagade en mantel i kostymförrådet.", claimRoom: "kostym" },
      { id: "christer", name: "Christer Holm", role: "Skådespelare", claim: "Jag övade repliker på scenen.", claimRoom: "scen" },
      { id: "disa", name: "Disa Lind", role: "Ljusdesigner", claim: "Jag justerade strålkastare på scenen.", claimRoom: "scen" },
    ],
    alibis: [
      { id: "fel-foaje", text: "Tjuven påstod sig vara i foajén, men var i logen." },
      { id: "fel-scen", text: "Tjuven påstod sig vara på scenen, men var i logen." },
      { id: "fel-kostym", text: "Tjuven påstod sig vara i kostymförrådet, men var i logen." },
      { id: "fel-loge", text: "Tjuven påstod sig vara i logen, men var på scenen." },
    ],
    culprit: "christer",
    alibi: "fel-scen",
    solution: [
      "Anton stod i foajén i sin röda väst. Hans alibi håller.",
      "Varken Disa eller Christer var i kostymförrådet, så Bodil var i kostymförrådet.",
      "Den i logen bar blå väst och Disa bar inte blått. Därför var Disa på scenen och Christer i logen i blå väst.",
      "Disa bar inte den lila västen, så hon hade den gröna och Bodil den lila.",
      "Christer tog premiärmanuskriptet. Han påstod sig öva på scenen, men där var Disa.",
    ],
  },
};
