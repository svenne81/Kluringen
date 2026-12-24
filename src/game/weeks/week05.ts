import type { Assignment, WeekPack } from "../types";

function personIn(a: Assignment, room: string): string | undefined {
  return Object.keys(a.room).find((person) => a.room[person] === room);
}

/**
 * Vecka 5 — Fjällstationen i Grövelsjön.
 */
export const week05: WeekPack = {
  id: "v5",
  label: "v.5",
  title: "Fjällstationen i Grövelsjön",
  season: "Vecka 5",
  monday: "2027-01-11",
  people: ["astrid", "bjorn", "clara", "david"],
  rooms: ["kartrum", "vallabod", "storstuga", "bastu"],
  items: ["rod", "bla", "gron", "gul"],
  crimeRoom: "kartrum",
  days: [
    {
      id: "mon",
      weekday: "Måndag",
      short: "Mån",
      kind: "Siffra",
      title: "Temperaturserien",
      hint: "Jämför avståndet mellan talen: 7 − 3 = 4, 15 − 7 = 8, 31 − 15 = 16. Skillnaden fördubblas för varje steg.",
      answerLabel: "Nästa tal i serien",
      placeholder: "Ett tal",
      blocks: [
        {
          type: "p",
          text: "I fjällstationens gästbok har någon klottrat en talserie. Samma regel styr hela raden. Vilket tal kommer härnäst?",
        },
        { type: "cipher", numbers: [3, 7, 15, 31] },
      ],
      accept: { kind: "one-of", values: ["63", "sextiotre"] },
      close: [
        { value: "62", message: "Nästan. Regeln är gånger två plus ett." },
        { value: "47", message: "Det är plus sexton. Skillnaden ska fördubblas till trettiotvå." },
        { value: "64", message: "En siffra för högt. 31 gånger två plus ett är 63." },
      ],
      reveal: "3×2+1 = 7, 7×2+1 = 15, 15×2+1 = 31, 31×2+1 = 63.",
      clueTitle: "Claras eftermiddag",
      clueText: "Clara var inte i vallaboden, och den blå mössan tillhörde inte henne.",
      holds: (a: Assignment) => a.room.clara !== "vallabod" && a.item.clara !== "bla",
    },
    {
      id: "tue",
      weekday: "Tisdag",
      short: "Tis",
      kind: "Ord",
      title: "Spår i snön",
      hint: "Läs bara första bokstaven i varje rad, uppifrån och ned.",
      answerLabel: "Ordet av begynnelsebokstäverna",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "Fem anteckningar ur stugvärdens kvällsrapport. Ta första bokstaven i varje mening uppifrån och ned. Tillsammans bildar de dagens svar.",
        },
        {
          type: "ol",
          items: [
            "Fjällkartan låg framme på bordet vid lunch.",
            "Jakthunden skällde mot ytterdörren strax före två.",
            "Älven nedanför låg helt täckt av drivsnö.",
            "Lyktan utanför vallaboden stod fortfarande tänd.",
            "Låset till kartrummet visade inga märken av brytning.",
          ],
        },
      ],
      accept: { kind: "one-of", values: ["fjäll", "fjall", "fjället", "fjallen"] },
      close: [
        { value: "fjäl", message: "Fem rader ger fem bokstäver. Ta med det sista l:et." },
      ],
      reveal: "F, J, Ä, L och L bildar ordet fjäll.",
      clueTitle: "Björn och vallaboden",
      clueText: "Stugvärden bekräftar att Björn inte var i vallaboden under halvtimmen.",
      holds: (a: Assignment) => a.room.bjorn !== "vallabod",
    },
    {
      id: "wed",
      weekday: "Onsdag",
      short: "Ons",
      kind: "Logik",
      title: "Den brutna staven",
      hint: "Pröva i tur och ordning vem som bröt staven. Bara ett namn gör att exakt en person ljuger — och att just den personen är den skyldige.",
      answerLabel: "Vem bröt skidstaven?",
      placeholder: "Förnamn",
      blocks: [
        {
          type: "p",
          text: "En av stationens turstavar har gått av. Alva, Emil och Frida ger var sitt svar. Exakt en av dem ljuger, och den som ljuger bröt staven.",
        },
        {
          type: "quotes",
          lines: [
            { speaker: "Alva", text: "Emil bröt staven." },
            { speaker: "Emil", text: "Jag bröt den inte." },
            { speaker: "Frida", text: "Alva bröt den inte." },
          ],
        },
      ],
      accept: {
        kind: "sole-name",
        name: "emil",
        filler: ["det", "var", "bröt", "brot", "staven", "skidstaven", "som"],
      },
      close: [
        { value: "alva", message: "Om Alva bröt staven ljuger både hon och Frida." },
        { value: "frida", message: "Om Frida bröt staven talar hon själv sanning, vilket bryter mot regeln." },
      ],
      reveal: "Om Emil bröt staven talar både Alva och Frida sanning, medan bara Emil ljuger. Det var Emil.",
      clueTitle: "Värmen i bastun",
      clueText: "David satt i bastun hela tiden och hade lagt sin röda mössa på bänken intill.",
      holds: (a: Assignment) => a.room.david === "bastu" && a.item.david === "rod",
    },
    {
      id: "thu",
      weekday: "Torsdag",
      short: "Tor",
      kind: "Ord",
      title: "Samma efterled",
      hint: "Tänk på vad man färdas längs — i skogen, på grus, med cykel eller uppe på fjället.",
      answerLabel: "Efterledet",
      placeholder: "Tre bokstäver",
      blocks: [
        {
          type: "p",
          text: "Ett enda efterled passar till alla fem orden och bildar vanliga svenska sammansättningar. Efterledet har tre bokstäver.",
        },
        { type: "compounds", words: ["skogs", "grus", "cykel", "gång", "fjäll"] },
      ],
      accept: { kind: "one-of", values: ["väg", "vag", "vägen", "en väg"] },
      close: [
        { value: "stig", message: "Cykelstig och grusstig används sällan, och gångstig har fyra bokstäver." },
        { value: "led", message: "Grusled och gångled är inga vanliga sammansättningar." },
      ],
      reveal: "skogsväg, grusväg, cykelväg, gångväg och fjällväg. Efterledet är väg.",
      clueTitle: "Mössan i kartrummet",
      clueText: "Den som smet in i kartrummet bar den gula mössan.",
      holds: (a: Assignment) => {
        const guest = personIn(a, "kartrum");
        return guest !== undefined && a.item[guest] === "gul";
      },
    },
    {
      id: "fri",
      weekday: "Fredag",
      short: "Fre",
      kind: "Chiffer",
      title: "Två steg i kylan",
      hint: "Varje bokstav i exemplet har flyttats två steg framåt i alfabetet. Gå två steg bakåt på varje bokstav i meddelandet.",
      answerLabel: "Det avkodade ordet",
      placeholder: "Fem bokstäver",
      blocks: [
        {
          type: "p",
          text: "På baksidan av en kvarglömd vallalapp står ett kodat ord. Exemplet visar regeln. Alfabetet är A till Z, utan å, ä och ö.",
        },
        { type: "example", from: "SKID", to: "UMKF" },
        { type: "p", text: "Meddelandet: M C T V C" },
        { type: "alphabet" },
      ],
      accept: { kind: "one-of", values: ["karta", "kartan"] },
      close: [
        { value: "skid", message: "SKID är exemplet, inte meddelandet." },
        { value: "kart", message: "Ta med alla fem bokstäverna." },
      ],
      reveal: "Två steg bakåt ger M→K, C→A, T→R, V→T, C→A. Ordet är karta.",
      clueTitle: "Inte gult på Clara",
      clueText: "Clara bar inte den gula mössan den eftermiddagen.",
      holds: (a: Assignment) => a.item.clara !== "gul",
    },
  ],
  bonus: {
    title: "Astrid i vallaboden",
    text: "Astrid stod i vallaboden hela halvtimmen och bar den blå mössan.",
    holds: (a: Assignment) => a.room.astrid === "vallabod" && a.item.astrid === "bla",
  },
  weekend: {
    title: "Den försvunna fjällkartan",
    kicker: "Veckans deckarmysterium",
    question: "Vem tog fjällkartan?",
    intro: [
      "Fjällstationen i Grövelsjön, en gnistrande januarieftermiddag. Mellan klockan 14:00 och 14:30 försvinner en unik handritad turkarta från 1950-talet ur kartrummet.",
      "Ingen dörr bröts upp och bara en person gick in i kartrummet under halvtimmen. Den som var där tog kartan.",
      "Fyra gäster befann sig på var sin plats: kartrummet, vallaboden, storstugan och bastun. Var och en bar en egen stickad mössa — röd, blå, grön eller gul. Ingen delade plats eller mössa.",
      "Ledtrådarna på bevistavlan är säkra fakta. Det de fyra säger här är bara deras egna alibin.",
    ],
    suspects: [
      {
        id: "astrid",
        name: "Astrid Lindqvist",
        role: "Turskidåkare",
        claim: "Jag stod i vallaboden och lade på fästvalla.",
        claimRoom: "vallabod",
      },
      {
        id: "bjorn",
        name: "Björn Nyström",
        role: "Kartograf",
        claim: "Jag satt i storstugan framför brasan.",
        claimRoom: "storstuga",
      },
      {
        id: "clara",
        name: "Clara Berg",
        role: "Naturfotograf",
        claim: "Jag satt i storstugan och gick igenom bilder.",
        claimRoom: "storstuga",
      },
      {
        id: "david",
        name: "David Fors",
        role: "Fjälledare",
        claim: "Jag satt i bastun och värmde mig.",
        claimRoom: "bastu",
      },
    ],
    alibis: [
      { id: "fel-vallabod", text: "Tjuven påstod sig vara i vallaboden, men var i kartrummet." },
      { id: "fel-storstuga", text: "Tjuven påstod sig sitta i storstugan, men var i kartrummet." },
      { id: "fel-bastu", text: "Tjuven påstod sig vara i bastun, men var i kartrummet." },
      { id: "fel-kartrum", text: "Tjuven påstod sig vara i kartrummet, men var i storstugan." },
    ],
    culprit: "bjorn",
    alibi: "fel-storstuga",
    solution: [
      "David satt i bastun med den röda mössan. Hans alibi håller.",
      "Varken Clara eller Björn var i vallaboden, så Astrid var i vallaboden.",
      "Clara bar varken blått eller gult, och rött hade David. Alltså hade Clara den gröna mössan. Eftersom den gula mössan var i kartrummet var Clara inte där — hon satt i storstugan.",
      "Kvar i kartrummet blir Björn, med den gula mössan (och Astrid får den blå). Björn tog alltså fjällkartan.",
      "Björn påstod sig sitta i storstugan, men där satt Clara. Det är Björns alibi som spricker.",
    ],
  },
};
