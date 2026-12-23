import type { MysteryCase } from "./types";

export const grisslehamn: MysteryCase = {
  id: "grisslehamn-pilot",
  title: "Mysteriet vid Grisslehamns färjeläge",
  subtitle: "Pilotfall",
  location: "Grisslehamns färjeläge, Roslagen",
  duration: "25–40 minuter",
  victim: "Erik Sandell, 58, antikvarie",
  intro:
    "Fredagskvällen den 18 september hittas Erik Sandell död vid Grisslehamns färjeläge. Polisen kallar det först en drunkning. Ni har fått den förseglade aktmappen. Fyra personer hade skäl att vilja se Erik tystna. En av dem ljuger om var hen befann sig när färjan skulle ha gått.",
  suspects: [
    {
      id: "ingrid",
      name: "Ingrid Holm",
      role: "Hamnfogde",
      monogram: "IH",
      accent: "#1b4332",
      profile:
        "Har styrt hamnen i elva år. Noggrann, fåordig och mån om att liggaren ser proper ut inför kommunen.",
      claimedAlibi: "Säger att hon låste hamnkontoret och satt kvar med bokslutet till klockan 22.",
    },
    {
      id: "mats",
      name: "Mats Ek",
      role: "Befälhavare på M/S Roslagen",
      monogram: "ME",
      accent: "#7a3b32",
      profile:
        "Kör kvällsturen mot Eckerö. Känd för att hålla tiden, och för att bli tvär när någon frågar om lasten i förliga magasinet.",
      claimedAlibi:
        "Säger att han lämnade Grisslehamns färjeläge med 21:15-turen. Överfarten tar cirka två timmar, så han skulle ha varit tillbaka först efter midnatt.",
    },
    {
      id: "lena",
      name: "Lena Vinter",
      role: "Gallerist i Norrtälje",
      monogram: "LV",
      accent: "#a56b2b",
      profile:
        "Sålde Erik en marinmålning i våras. Har nyligen öppnat en filial vid Grisslehamns marina och behöver goda vitsord.",
      claimedAlibi: "Säger att hon var på vernissage i Norrtälje från 19 till 23.",
    },
    {
      id: "oskar",
      name: "Oskar Berg",
      role: "Eriks brorson",
      monogram: "OB",
      accent: "#3d4f66",
      profile:
        "Arbetar i Sandells sjöbod och står som närmaste arvinge. Bråkade med Erik om boden samma eftermiddag.",
      claimedAlibi: "Säger att han lagade nät i boden och hörde tumultet först när ambulansen kom.",
    },
  ],
  evidence: [
    {
      id: "polisrapport",
      title: "Polisrapport, Grisslehamn",
      kind: "rapport",
      stage: 1,
      summary: "Fyndplats, tid och första iakttagelser.",
      body:
        "Kl. 21:40 anträffas Erik Sandell på kajen vid Grisslehamns färjeläge, strax intill Grisslehamns marina. Ett slag mot tinningen. Inga tecken på att han fallit i vattnet först. Ett vittne hörde en kort ordväxling strax efter 21:30. Färjan M/S Roslagen låg enligt vittnet fortfarande vid kaj, trots att kvällstidtabellen anger avgång 21:15.",
    },
    {
      id: "tidtabell",
      title: "Färjetidtabell, M/S Roslagen",
      kind: "tidtabell",
      stage: 1,
      summary: "Den tryckta kvällsturen från Grisslehamns färjeläge som Mats Ek hänvisar till.",
      body:
        "Fredag 18 september. Grisslehamns färjeläge–Eckerö. Annonserad avgång 21:15. Överfarten tar cirka två timmar. Ankomst Eckerö 00:15 åländsk tid (23:15 svensk tid). Befälhavare: Mats Ek. Tidtabellen är den Mats visar upp. Den säger ingenting om förseningar.",
    },
    {
      id: "kvitto",
      title: "Sönderrivet kassakvitto",
      kind: "kvitto",
      stage: 1,
      summary: "Fyra remsor från hamnkiosken. Varje mobil får sin del.",
      body:
        "Kvittot är rivet i fyra delar. Tillsammans visar remsorna att Mats Ek stod i kiosken 21:36 och försökte lösa en ny biljett, eftersom han inte kommit ombord.",
      fragments: [
        {
          id: "kvitto-1",
          label: "Del 1",
          body: "GRISSLEHAMNS HAMNKIOSK\nOrg.nr 556812-4410\nKvitto nr 1842",
        },
        {
          id: "kvitto-2",
          label: "Del 2",
          body: "Datum: 18 september\nTid: 21:36\nKassa: Grisslehamns färjeläge",
        },
        {
          id: "kvitto-3",
          label: "Del 3",
          body: "Kund: Mats Ek\nVara: Enkel resa Grisslehamns färjeläge–Eckerö",
        },
        {
          id: "kvitto-4",
          label: "Del 4",
          body: "Anteckning i marginalen:\n\"Ej ombord. Återköp nekas. Fartyget ligger kvar.\"",
        },
      ],
    },
    {
      id: "sms",
      title: "SMS mellan Erik och Ingrid",
      kind: "sms",
      stage: 1,
      summary: "En kort tråd från kvällen.",
      body:
        "21:08 Erik: Jag står vid färjeläget. Ta med liggaren.\n21:11 Ingrid: Jag kommer ner när jag låst.\n21:19 Erik: Färjan har inte gått. Mats är kvar på kajen.\n21:24 Ingrid: Jag går hem nu. Prata med honom själv.",
    },
    {
      id: "karta",
      title: "Skiss över färjeläget och marinan",
      kind: "karta",
      stage: 1,
      summary: "Hamnkontor, kiosk, Grisslehamns färjeläge, Grisslehamns marina och sjöbod.",
      body:
        "Fyndplatsen ligger på kajen vid Grisslehamns färjeläge, mellan färjeläget och Sandells sjöbod. Grisslehamns marina syns strax intill. Från hamnkontoret syns kiosken, men inte den yttre kajkanten. Sjöboden skyms av magasinet.",
      diagram: "brygga",
    },
    {
      id: "hamnliggare",
      title: "Hamnliggaren, rättad sida",
      kind: "anteckning",
      stage: 2,
      summary: "Den handskrivna avgången som inte står i tidtabellen.",
      body:
        "M/S Roslagen. Annonserad avgång 21:15. Faktisk avgång 21:48. Orsak: fel på babords pump. Befälhavare Ek kvar i land till 21:44. Signatur saknas. Sidan är inlagd löst i liggaren.",
    },
    {
      id: "foto",
      title: "Sönderrivet fotografi",
      kind: "foto",
      stage: 2,
      summary: "Fyra hörn av ett foto Erik tog kvällen innan.",
      body:
        "När hörnen läggs ihop syns Mats Ek vid en omärkt låda, medan Erik fotograferar från magasinet.",
      fragments: [
        {
          id: "foto-1",
          label: "Del 1",
          body: "Övre vänstra hörnet: en man i kaptensmössa på kajkanten. Jackan har färjans märke.",
        },
        {
          id: "foto-2",
          label: "Del 2",
          body: "Övre högra hörnet: en trälåda märkt TRANSIT — EJ TULL. Inget fraktsedelnummer.",
        },
        {
          id: "foto-3",
          label: "Del 3",
          body: "Nedre vänstra hörnet: en spegelreflexkamera i förgrunden. Remmen är broderad E.S.",
        },
        {
          id: "foto-4",
          label: "Del 4",
          body: "Nedre högra hörnet: magasinets klocka visar 20:55. I glaset speglas Erik Sandell.",
        },
      ],
    },
    {
      id: "rostbrevlada",
      title: "Röstmeddelande från maskinisten",
      kind: "ljud",
      stage: 2,
      summary: "Ett pip, en mistlur och knackningar i morse.",
      body:
        "Meddelandet inleds med två telefonsignaler och en mistlur från Grisslehamns färjeläge. Därefter knackas KVAR 2148. Maskinisten hann inte tala in något mer. Färjan låg alltså kvar vid färjeläget klockan 21:48.",
      audioSrc: "/audio/rostbrevlada-bryggan.wav",
      audioCaption: "Syntetiserat röstmeddelande från Grisslehamns färjeläge. Morse: KVAR 2148.",
    },
    {
      id: "vernissage",
      title: "Program och kortkvitto, Norrtälje",
      kind: "kvitto",
      stage: 2,
      summary: "Lena Vinters alibi går att kontrollera.",
      body:
        "Galleri Vinter, Norrtälje. Vernissage 18 september 19:00–23:00. Kortköp kl. 21:27 på Lena Vinter, belopp 186 kr. Kvittot är utfärdat i Norrtälje, fyra mil från Grisslehamns färjeläge.",
    },
    {
      id: "bodlogg",
      title: "Sjöbodens kvällslogg",
      kind: "anteckning",
      stage: 3,
      summary: "Oskar Bergs förehavanden efter bråket.",
      body:
        "21:05 Oskar Berg kvitterar ut nätgarn. 21:33 grannen Siv noterar att lampan i boden är tänd och att Oskar syns genom fönstret. 21:41 Oskar ringer 112. Boden ligger utom synhåll från kajen vid Grisslehamns färjeläge.",
    },
  ],
  testimonies: [
    {
      id: "mats-tidtabell",
      suspectId: "mats",
      title: "Mats håller fast vid tidtabellen",
      body:
        "Mats Ek knackar på den tryckta tiden. \"21:15. Vi lade ut från färjeläget. Överfarten tar två timmar, så jag var inte tillbaka förrän efter midnatt. Fråga vem som helst som såg oss lägga ut.\" Han vägrar visa någon försening.",
      timelineEventId: "t-mats-pastaende",
    },
    {
      id: "mats-kvitto",
      suspectId: "mats",
      title: "Kvittot spräcker avgången",
      body:
        "När kvittot från 21:36 läggs fram tystnar Mats. \"Pumpen krånglade. Jag gick i land efter biljetter åt en passagerare. Erik stod och viftade med en kamera. Jag rörde honom inte.\" Alibit om 21:15 håller inte.",
      timelineEventId: "t-kvitto",
    },
    {
      id: "lena-vernissage",
      suspectId: "lena",
      title: "Lenas kvitto håller",
      body:
        "Lena Vinter visar samma kortköp som programmet. \"Jag var i Norrtälje. Erik och jag var osams om tavlan, men jag körde inte ut till färjeläget.\" Tiden stämmer.",
      timelineEventId: "t-lena",
    },
    {
      id: "ingrid-sms",
      suspectId: "ingrid",
      title: "Ingrid gick hem 21:24",
      body:
        "Ingrid Holm medger att hon mötte Erik. \"Han ville se liggaren. Jag sa att den var låst och gick hem 21:24. Larmet på kontoret slogs på då.\" Hon såg Mats på kajen, inte slaget.",
      timelineEventId: "t-ingrid",
    },
    {
      id: "mats-foto",
      suspectId: "mats",
      title: "Fotot visar lasten",
      body:
        "Mats stirrar på lådan. \"Erik hade fotograferat transitgodset. Han tänkte gå till tullen i morgon bitti. Jag bad honom radera bilderna. Det blev bråk.\" Motivets kontur syns, men han erkänner inte slaget.",
      timelineEventId: "t-foto",
    },
    {
      id: "mats-ljud",
      suspectId: "mats",
      title: "Morsekoden KVAR 2148",
      body:
        "När meddelandet spelas upp säger Mats: \"Maskinisten skulle inte ha skickat det där. Vi låg kvar. Jag var på kajen när Erik föll.\" Han rättar sig genast: \"När han redan låg.\"",
      timelineEventId: "t-ljud",
    },
    {
      id: "oskar-bod",
      suspectId: "oskar",
      title: "Oskar syns i boden",
      body:
        "Oskar Berg pekar på grannens notering. \"Jag var arg på Erik om arvet, ja. Men jag satt med näten. Siv såg mig. Jag sprang ner först när jag hörde skriket.\"",
      timelineEventId: "t-oskar",
    },
  ],
  interrogations: [
    {
      id: "forhor-mats-tidtabell",
      suspectId: "mats",
      evidenceId: "tidtabell",
      testimonyId: "mats-tidtabell",
      success: "Mats upprepar 21:15. Tidtabellen ensam räcker inte för att spräcka honom.",
    },
    {
      id: "forhor-mats-kvitto",
      suspectId: "mats",
      evidenceId: "kvitto",
      testimonyId: "mats-kvitto",
      unlocksEvidenceIds: ["hamnliggare"],
      success: "Kvittot visar att Mats stod i kiosken 21:36. Hamnliggarens rättade sida lämnas ut.",
    },
    {
      id: "forhor-lena-vernissage",
      suspectId: "lena",
      evidenceId: "vernissage",
      testimonyId: "lena-vernissage",
      success: "Lena Vinters alibi håller. Hon var i Norrtälje.",
    },
    {
      id: "forhor-ingrid-sms",
      suspectId: "ingrid",
      evidenceId: "sms",
      testimonyId: "ingrid-sms",
      success: "Ingrid medger mötet men lämnade färjeläget 21:24.",
    },
    {
      id: "forhor-mats-foto",
      suspectId: "mats",
      evidenceId: "foto",
      testimonyId: "mats-foto",
      success: "Fotot ger Mats ett motiv: Erik tänkte anmäla lasten.",
    },
    {
      id: "forhor-mats-ljud",
      suspectId: "mats",
      evidenceId: "rostbrevlada",
      testimonyId: "mats-ljud",
      success: "Röstmeddelandet placerar färjan kvar 21:48, med Mats i land.",
    },
    {
      id: "forhor-oskar-bod",
      suspectId: "oskar",
      evidenceId: "bodlogg",
      testimonyId: "oskar-bod",
      success: "Oskar syns i sjöboden när slaget måste ha skett.",
    },
  ],
  timeline: [
    {
      id: "t-foto-taget",
      time: "20:55",
      title: "Fotot tas vid magasinet",
      detail: "Erik fotograferar en omärkt låda medan Mats står på kajen.",
      unlockedBy: { type: "evidence", id: "foto" },
    },
    {
      id: "t-sms",
      time: "21:08",
      title: "Erik kallar på Ingrid",
      detail: "Erik sms:ar att han står vid Grisslehamns färjeläge och vill se liggaren.",
      unlockedBy: { type: "evidence", id: "sms" },
    },
    {
      id: "t-tidtabell",
      time: "21:15",
      title: "Annonserad avgång",
      detail: "Tidtabellen säger att M/S Roslagen ska lämna Grisslehamns färjeläge 21:15. Överfarten till Eckerö tar cirka två timmar, med ankomst 00:15 åländsk tid.",
      unlockedBy: { type: "evidence", id: "tidtabell" },
    },
    {
      id: "t-mats-pastaende",
      time: "21:15",
      title: "Mats påstår att färjan gick",
      detail: "I förhör hänvisar Mats Ek enbart till den tryckta tiden.",
      unlockedBy: { type: "testimony", id: "mats-tidtabell" },
    },
    {
      id: "t-ingrid",
      time: "21:24",
      title: "Ingrid lämnar hamnen",
      detail: "Ingrid Holm går hem. Kontorslarmet slås på.",
      unlockedBy: { type: "testimony", id: "ingrid-sms" },
    },
    {
      id: "t-lena",
      time: "21:27",
      title: "Lena betalar i Norrtälje",
      detail: "Kortköpet placerar Lena Vinter fyra mil från Grisslehamns färjeläge.",
      unlockedBy: { type: "testimony", id: "lena-vernissage" },
    },
    {
      id: "t-fynd",
      time: "21:40",
      title: "Erik hittas",
      detail: "Polisrapporten anger fyndplatsen på kajen vid Grisslehamns färjeläge.",
      unlockedBy: { type: "evidence", id: "polisrapport" },
    },
    {
      id: "t-kvitto",
      time: "21:36",
      title: "Mats står i kiosken",
      detail: "Kvittot visar att Mats Ek inte var ombord.",
      unlockedBy: { type: "testimony", id: "mats-kvitto" },
    },
    {
      id: "t-oskar",
      time: "21:33",
      title: "Oskar syns i boden",
      detail: "Grannen ser lampan tänd och Oskar genom fönstret.",
      unlockedBy: { type: "testimony", id: "oskar-bod" },
    },
    {
      id: "t-foto",
      time: "20:55",
      title: "Mats konfronteras med fotot",
      detail: "Lasten märkt TRANSIT — EJ TULL blir ett motiv.",
      unlockedBy: { type: "testimony", id: "mats-foto" },
    },
    {
      id: "t-ljud",
      time: "21:48",
      title: "Färjan ligger kvar",
      detail: "Maskinistens morse säger KVAR 2148.",
      unlockedBy: { type: "testimony", id: "mats-ljud" },
    },
    {
      id: "t-losning",
      time: "21:32",
      title: "Slaget vid färjeläget",
      detail: "Utredningen placerar Mats Ek ensam med Erik när färjan ännu låg kvar vid Grisslehamns färjeläge.",
      unlockedBy: { type: "stage", id: "etapp-3" },
    },
  ],
  stages: [
    {
      id: "etapp-1",
      number: 1,
      title: "Etapp 1 · Spräck alibit",
      prompt: "Vems alibi spricker när kvällens tider läggs bredvid varandra?",
      choices: [
        { id: "ingrid", label: "Ingrid Holm" },
        { id: "mats", label: "Mats Ek" },
        { id: "lena", label: "Lena Vinter" },
        { id: "oskar", label: "Oskar Berg" },
      ],
      answerId: "mats",
      requiresTestimonyIds: ["mats-kvitto"],
      hints: [
        "Jämför den tryckta avgången med vad som faktiskt hände efter 21:15.",
        "Lägg ihop kvittoremsorna. Vem står i kiosken 21:36?",
        "Förhör Mats Ek med det hopsatta kvittot. Då spricker 21:15-turen.",
      ],
      success: "Mats Eks alibi håller inte. Nästa kuvert öppnas.",
    },
    {
      id: "etapp-2",
      number: 2,
      title: "Etapp 2 · Motiv och nyckelbevis",
      prompt: "Vilket motiv knyter den spruckna berättelsen till brottet?",
      choices: [
        { id: "arv", label: "Oskar ville åt arvet efter sjöboden" },
        { id: "smuggling", label: "Erik hade fotograferat en omärkt last och tänkte gå till tullen" },
        { id: "tavla", label: "Lena hade sålt en förfalskad marinmålning" },
        { id: "hamn", label: "Ingrid tog svarta hamnavgifter" },
      ],
      answerId: "smuggling",
      requiresTestimonyIds: ["mats-foto"],
      hints: [
        "Det nya kuvertet innehåller ett sönderrivet foto och ett röstmeddelande.",
        "Lägg fotohörnen bredvid varandra. Vad står på lådan?",
        "Förhör Mats med det hopsatta fotot. Han medger att Erik tänkte gå till tullen.",
      ],
      success: "Motivet är lasten och fotot. Sista kuvertet öppnas.",
    },
    {
      id: "etapp-3",
      number: 3,
      title: "Etapp 3 · Peka ut gärningspersonen",
      prompt: "Vem dödade Erik Sandell, och vilket påstående faller?",
      choices: [
        { id: "ingrid", label: "Ingrid Holm — hon låste aldrig kontoret" },
        { id: "mats", label: "Mats Ek — färjan hade inte gått 21:15, trots den två timmar långa överfarten" },
        { id: "lena", label: "Lena Vinter — vernissagen var påhittad" },
        { id: "oskar", label: "Oskar Berg — boden var tom" },
      ],
      answerId: "mats",
      requiresTestimonyIds: ["mats-kvitto", "mats-foto"],
      hints: [
        "Tre alibin går att styrka. Ett gör det inte.",
        "Gärningspersonen var kvar på kajen efter den påstådda avgången.",
        "Svaret är Mats Ek. Hans färja låg kvar, och Erik hade fotot.",
      ],
      success: "Fallet är löst.",
    },
  ],
  solution: {
    culpritId: "mats",
    culpritName: "Mats Ek",
    brokenAlibi:
      "Färjan M/S Roslagen hade inte avgått 21:15 från Grisslehamns färjeläge. Hon låg kvar till 21:48. Överfarten tar cirka två timmar, så Mats kunde inte ha varit tillbaka samma kväll om tidtabellen stämt.",
    motive: "Erik Sandell hade fotograferat en omärkt transitlast och tänkte lämna bilden till tullen.",
    summary:
      "Mats Ek slog Erik Sandell på kajen vid Grisslehamns färjeläge strax efter 21:30. Han påstod att han redan lämnat färjeläget med 21:15-turen och att den två timmar långa överfarten höll honom borta till efter midnatt. Kvittot, hamnliggaren och maskinistens meddelande visar att färjan låg kvar. Ingrid, Lena och Oskar har alibin som håller.",
    reveal: [
      "Kvittot från 21:36 placerar Mats i hamnkiosken vid Grisslehamns färjeläge, inte ombord.",
      "Hamnliggaren anger faktisk avgång 21:48 efter pumpfel. Med två timmars överfart skulle ankomsten till Eckerö då ha blivit cirka 00:48 åländsk tid.",
      "Röstmeddelandet knackar KVAR 2148.",
      "Fotot visar Mats vid lådan märkt TRANSIT — EJ TULL, med Eriks kamera i bild.",
      "Lena köpte något i Norrtälje 21:27. Ingrid gick hem 21:24. Oskar syntes i boden 21:33.",
    ],
  },
  missFeedback:
    "Det här beviset rubbar inte den misstänktes berättelse. Prova en annan kombination, eller lägg ihop de delade remsorna först.",
};
