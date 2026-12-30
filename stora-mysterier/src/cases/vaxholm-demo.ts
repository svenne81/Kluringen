import type { MysteryCase } from "./types";

export const vaxholmDemo: MysteryCase = {
  id: "smakprov-vaxholm",
  introVideoUrl: "/video/intros/vaxholm-intro.mp4",
  isDemo: true,
  publicationStatus: "demo",
  title: "Nyckeln vid Vaxholms kaj",
  subtitle: "Ett försvunnet 1700-talssjökort, en mässingsnyckel med rött vax och en omöjlig färjeavgång över Vaxholmsleden",
  location: "Söderhamnen & Kajmagasin 4 · Vaxholm, Stockholms skärgård",
  duration: "10–15 min (smakprov)",
  intro:
    "En klar men kylig septemberkväll i Vaxholm hittas den pensionerade sjökartografen Folke Bergman (71) avsvimmad vid dörren till det fiktiva Kajmagasin 4 i Söderhamnen klockan 19:35 (lindrig hjärnskakning, utom fara). Inne i magasinet står kassaskåpet tomt: den handritade 1700-talsvolymen Kastellatlasen (värderad till 450 000 kr) är borta — trots att porten öppnats utan brytmärken med den unika mässingsnyckeln med röd sigillbricka #4. Tre personer besökte Folke under eftermiddagen och samtliga har ett skenbart vattentätt alibi: på 18:40-färjan över Vaxholmsleden mot Rindö, på turbåten ut till Vaxholms Kastell eller på ett kafé vid Rådhustorget.",
  victim: "Folke Bergman (71), pensionerad sjökartograf & grundare av Skärgårdens Kartsamling (skadad, ej livshotande)",
  disclaimer:
    "Samtliga personer, företag, föreningar, båtar, dokument och händelser i detta smakprov är helt fiktiva. Endast geografin kring Vaxholm, Söderhamnen, Hamngatan, Rådhustorget, Vaxholms Kastell och bilfärjan över Vaxholmsleden mot Rindö är verklig.",
  suspects: [
    {
      id: "henrik",
      name: "Henrik Solberg",
      age: 44,
      role: "Antikvariatsvärderare, Skärgårdsantikvariatet Nord AB",
      monogram: "HS",
      accent: "#2e485c",
      portrait: "/cases/vaxholm/suspect-henrik.jpg",
      profile:
        "Driver det fiktiva bolaget Skärgårdsantikvariatet Nord AB. Värderade Kastellatlasen åt Folke två veckor tidigare och var den enda besökaren som hanterade Folkes katalogpärmar och nyckelkvittenser samma eftermiddag.",
      claimedAlibi:
        "Lämnade Kajmagasin 4 kl. 18:30, hämtade sin grå kombi och körde ombord på 18:40-färjan över Vaxholmsleden till Rindö (6 minuters överfart) utan att återvända till Vaxholm.",
      claims: [
        {
          id: "henrik-farja",
          label: "Lämnade Vaxholm med 18:40-färjan över Vaxholmsleden till Rindö och var aldrig kvar i centrum efter 18:40",
        },
        {
          id: "henrik-nyckel",
          label: "Har aldrig rört mässingsnyckeln med röd sigillbricka #4 eller haft något ekonomiskt intresse i Kastellatlasen",
        },
      ],
      testimonyAudio: {
        url: "/audio/vaxholm/testimony-henrik.mp3",
        durationHint: "0:28",
        voiceDirection: "Behärskad, saklig antikvariatsröst som skyndar förbi tiderna.",
        transcript:
          "Jag tackade för mig vid halv sju, arton trettio, efter att ha gått igenom värderingspärmen med Folke. Sen körde jag direkt ner till färjeläget och hann precis med arton fyrtio-färjan över Vaxholmsleden till Rindö — överfarten tar ju bara sex minuter. Att någon skulle ha låst upp Kajmagasin fyra en timme senare låter fruktansvärt, men då var jag långt borta på Rindö.",
      },
    },
    {
      id: "astrid",
      name: "Astrid Källman",
      age: 58,
      role: "Båtbyggare & nyckelansvarig, Vaxholms Båthusgille",
      monogram: "AK",
      accent: "#6b433a",
      portrait: "/cases/vaxholm/suspect-astrid.jpg",
      profile:
        "Sköter underhåll och nyckelskåp för det fiktiva Vaxholms Båthusgille i Söderhamnen. Hade en högljudd ordväxling med Folke under eftermiddagen om hyreshöjningen för Kajmagasin 4.",
      claimedAlibi:
        "Tog turbåten från kajplats 7 i Söderhamnen över till Vaxholms Kastell (4 minuters båtfärd) kl. 18:50 för att inspektera en lös bryggbom och återvände kl. 19:50.",
      claims: [
        {
          id: "astrid-kastellet",
          label: "Åkte över till Vaxholms Kastell med 18:50-båten och stannade där tills 19:50",
        },
      ],
      testimonyAudio: {
        url: "/audio/vaxholm/testimony-astrid.mp3",
        durationHint: "0:26",
        voiceDirection: "Rak, jordnära och lätt irriterad skärgårdsröst.",
        transcript:
          "Visst gruffade jag och Folke om kajhyran i eftermiddags, det sticker jag inte under stol med. Men klockan arton femtio klev jag ombord på turbåten från kajplats sju ut till Kastellet — det tar knappt fyra minuter över sundet — och skepparen kan intyga att jag kom tillbaka först tio i åtta. Skulle jag ha rånat min egen hyresgäst?",
      },
    },
    {
      id: "jonas",
      name: "Jonas Ekdahl",
      age: 33,
      role: "Fotograf, projektet Digitala Skärgårdskartor",
      monogram: "JE",
      accent: "#3d5a47",
      portrait: "/cases/vaxholm/suspect-jonas.jpg",
      profile:
        "Anlitad av Folke för att högupplöst fotografera Kastellatlasen. Skickade ett skarpt SMS kl. 17:40 om en obetald faktura men lämnade magasinet innan skymningen.",
      claimedAlibi:
        "Lämnade Kajmagasin 4 kl. 18:45, promenerade 4 minuter uppför Hamngatan till Rådhustorget och satt där på ett kafé fram till 19:45 medan bildfilerna laddades upp.",
      claims: [
        {
          id: "jonas-torget",
          label: "Lämnade Söderhamnen kl. 18:45 och satt kvar vid Rådhustorget ända till 19:45",
        },
      ],
      testimonyAudio: {
        url: "/audio/vaxholm/testimony-jonas.mp3",
        durationHint: "0:26",
        voiceDirection: "Snabb, lite defensiv men uppriktig yngre mansröst.",
        transcript:
          "Ja, jag var sur över fakturan, men det betyder inte att jag slår ner en sjuttioettåring. Jag packade kameraväskan kvart i sju, gick fyra minuter uppför Hamngatan till Rådhustorget och satt där med datorn till kvart i åtta. Jag laddade upp bilderna över kaféets nätverk och skickade till och med ett meddelande till Folke kvart över sju.",
      },
    },
  ],
  evidence: [
    {
      id: "ev-01",
      title: "Polisrapport — Överfallet vid Kajmagasin 4",
      kind: "rapport",
      stage: 1,
      stamp: "INITIALRAPPORT",
      source: "Polisens jourpatrull, Vaxholm",
      summary: "Folke Bergman slogs medvetslös mellan 19:20 och 19:35; Kastellatlasen försvunnen utan brytmärken.",
      body:
        "Kl. 19:35 larmade en förbipasserande om att Folke Bergman (71) låg avsvimmad innanför porten till Kajmagasin 4 i Söderhamnen. Ambulans konstaterade lindrig hjärnskakning efter ett slag i bakhuvudet med en tung, cylinderformad mässingsvikt från skrivbordet. Portens cylinderlås saknar brytmärken och måste ha öppnats med reservnyckeln — mässingsnyckel med röd sigillbricka #4 — som förvaras i gillets nyckelskåp i hallen. Ur det olåsta kassaskåpet saknas 1700-talsvolymen Kastellatlasen (värde 450 000 kr).",
      audioSrc: "/audio/vaxholm/report-polisrapport.mp3",
      audioCaption: "Uppläst polisrapport (0:51)",
      transcript:
        "Polisrapport. Överfallet vid Kajmagasin 4 i Vaxholm. Klockan nitton trettiofem larmade en förbipasserande om att Folke Bergman, sjuttioett år, låg avsvimmad innanför porten till Kajmagasin 4 i Söderhamnen. Ambulanspersonalen konstaterade en lindrig hjärnskakning efter ett slag i bakhuvudet med en tung, cylinderformad mässingsvikt från skrivbordet. Portens cylinderlås saknar brytmärken och måste ha öppnats med reservnyckeln, en mässingsnyckel med röd sigillbricka nummer fyra, som förvaras i gillets nyckelskåp i hallen. Ur det olåsta kassaskåpet saknas sjuttonhundratalsvolymen Kastellatlasen, värderad till fyrahundrafemtio tusen kronor.",
    },
    {
      id: "ev-02",
      title: "Brottsplatsfoto — Kajmagasin 4 i skymningen",
      kind: "foto",
      stage: 1,
      source: "Teknisk dokumentation, Söderhamnen",
      summary: "Närbild av porten till Kajmagasin 4 och grusgången utanför. Två spår går att markera i bilden.",
      body:
        "Fotot togs direkt efter larmet kl. 19:45. Granska både låsblecket på den mörkröda träporten och gruset nere vid kajkanten för att hitta spår efter gärningspersonen.",
      photo: {
        src: "/cases/vaxholm/scene-magasin.jpg",
        alt: "Mörkröd träport till Kajmagasin 4 vid Söderhamnen i skymningen med järnlås och grusgång.",
        hiddenClues: [
          {
            id: "clue-vaxholm-vax",
            label: "Röd droppe bokbinderivax på portens låsbleck",
            x: 34,
            y: 56,
            radius: 12,
          },
          {
            id: "clue-vaxholm-tub",
            label: "Böjt skrapmärke efter en rund dokumenttub i det våta gruset",
            x: 72,
            y: 78,
            radius: 12,
          },
        ],
      },
    },
    {
      id: "ev-03",
      title: "Vaxholmsleden — Bilfärjelogg 18:20–20:00",
      kind: "tidtabell",
      stage: 1,
      stamp: "TRAFIKLOGG",
      source: "Kameraregistrering vid färjeläget Vaxholm–Rindö",
      summary: "Överfartstid 6 minuter (970 m). Visar vilken avgång Henrik Solbergs bil (KAX 418) faktiskt tog.",
      body:
        "Vaxholmsleden mellan Vaxholm och Rindö har 6 minuters överfartstid och automatisk nummerskyltsläsning vid påfarten på Vaxholmssidan. Kontrollera om Henrik Solbergs grå kombi (reg.nr KAX 418) verkligen stod ombord på 18:40-färjan.",
      table: {
        headers: ["Avgång Vaxholm", "Ankomst Rindö", "Notering påfart Vaxholm"],
        rows: [
          ["18:20", "18:26", "14 fordon · KAX 418 ej registrerad"],
          ["18:40", "18:46", "19 fordon · KAX 418 ej registrerad"],
          ["19:00", "19:06", "11 fordon · KAX 418 ej registrerad"],
          ["19:20", "19:26", "9 fordon · KAX 418 ej registrerad"],
          ["19:40", "19:46", "7 fordon · Grå kombi KAX 418 kör ombord i hög fart kl. 19:39"],
          ["20:00", "20:06", "6 fordon · Inga avvikelser"],
        ],
        meta: ["Sträcka: Vaxholm–Rindö (970 m, 6 min)", "Henrik Solbergs fordon: KAX 418"],
      },
    },
    {
      id: "ev-04",
      title: "Hamnvy — Söderhamnen mot färjeläget & Kastellet",
      kind: "foto",
      stage: 1,
      source: "Kajrunda efter larmet, Vaxholm",
      summary: "Vy längs stenkajen mot färjeläget och Vaxholms Kastell. Ett avgörande föremål blänker i förgrunden.",
      body:
        "På väg mellan Kajmagasin 4 och bilfärjeläget (ca 200 meter längs kajen) hittades något som tappats i brådskan strax före 19:40-färjan. Zooma in kring gjutjärnspollaren.",
      photo: {
        src: "/cases/vaxholm/scene-farja.jpg",
        alt: "Skymningsvy över Söderhamnen mot Vaxholms Kastell med en gjutjärnspollare i förgrunden.",
        hiddenClues: [
          {
            id: "clue-vaxholm-nyckel",
            label: "Blänkande mässingsnyckel med röd sigillbricka under gjutjärnspollaren",
            x: 68,
            y: 74,
            radius: 13,
          },
        ],
      },
    },
    {
      id: "ev-05",
      title: "Beslag: Mässingsnyckel #4, mässingsvikt & bagerikvitto",
      kind: "exhibit",
      stage: 1,
      exhibit: "object",
      source: "Fynd vid pollaren & skrivbordet i Kajmagasin 4",
      summary: "Mässingsnyckeln bär röda vaxspår — och intill låg ett kvitto från Rådhustorget stämplat kl. 19:02.",
      body:
        "Under pollaren mot färjeläget låg den försvunna mässingsnyckeln med röd sigillbricka #4, ihopknycklad med ett kvitto från det fiktiva Torgets Bageri vid Rådhustorget (4 minuters promenad från Söderhamnen). Kvittot är stämplat kl. 19:02 och betalt med företagskort slutsiffror 8841 — registrerat på Skärgårdsantikvariatet Nord AB (Henrik Solberg). På både nyckeln och den tunga mässingsvikten från skrivbordet sitter små flagor av rött bokbinderivax. Beställ labbanalys för att binda vaxet till gärningspersonen.",
      photo: {
        src: "/cases/vaxholm/exhibit-nyckel.jpg",
        alt: "Antik mässingsnyckel med röd vaxsigillbricka, mässingsvikt och hopvikt kvitto på mörk skiffer.",
        hiddenClues: [],
      },
      lab: {
        pendingText: "Kemisk jämförelse av rött bokbinderivax på mässingsnyckel #4 och mässingsvikten pågår…",
        resultEvidenceId: "ev-09",
        unlockAfterClues: 1,
        requestableFindingId: "lab-vaxholm-vax",
      },
    },
    {
      id: "ev-06",
      title: "SMS-tråd mellan Jonas Ekdahl och Folke Bergman",
      kind: "sms",
      stage: 1,
      source: "Folke Bergmans mobiltelefon",
      summary: "Bekräftar fakturagrälet kl. 17:40 men också att Jonas satt vid Rådhustorget kl. 19:15.",
      body:
        "Genomgång av meddelandena mellan fotografen Jonas Ekdahl och Folke Bergman under kvällen.",
      smsThread: [
        {
          sender: "Jonas Ekdahl",
          time: "17:40",
          text: "Folke, fakturan för skanningen är 14 dagar sen nu. Jag vill ha besked innan jag lämnar över RAW-filerna.",
          align: "in",
        },
        {
          sender: "Folke Bergman",
          time: "17:52",
          text: "Du får pengarna i morgon bitti Jonas, lovar. Jag har ett annat bråk att reda ut med Henrik först.",
          align: "out",
        },
        {
          sender: "Jonas Ekdahl",
          time: "19:15",
          text: "Okej, bra. Sitter på kaféet vid Rådhustorget och laddar upp sista mappen nu. Såg förresten Henrik skynda förbi torget nyss — trodde han tog 18:40-färjan?",
          align: "in",
        },
      ],
    },
    {
      id: "ev-07",
      title: "Kajlogg — Turbåten kajplats 7 ↔ Vaxholms Kastell",
      kind: "logg",
      stage: 1,
      source: "Skepparens passageraranteckning, Söderhamnen",
      summary: "Bekräftar att Astrid Källman befann sig på Vaxholms Kastell mellan 18:50 och 19:50.",
      body:
        "Överfarten mellan kajplats 7 i Söderhamnen och Vaxholms Kastell tar cirka 4 minuter. Skepparen förde manuell lista för kvällens två sena turer.",
      table: {
        headers: ["Tid", "Tur", "Notering"],
        rows: [
          ["18:50", "Söderhamnen (kaj 7) → Kastellet", "Astrid Källman ombord med verktygslåda"],
          ["19:15", "Kastellet → Söderhamnen", "2 turister · Astrid kvar vid östra bryggbommen"],
          ["19:46", "Kastellet → Söderhamnen", "Astrid Källman återvänder (ankomst kaj 7 kl. 19:50)"],
        ],
      },
    },
    {
      id: "ev-08",
      title: "Avbrutet förmedlingsavtal & skattekrav",
      kind: "brev",
      stage: 2,
      stamp: "MOTIVBEVIS",
      source: "Folke Bergmans skrivbordsmapp, Kajmagasin 4",
      summary: "Skärgårdsantikvariatet Nord AB har 380 000 kr i förfallen skatteskuld — och Henrik hade lovat bort Kastellatlasen.",
      body:
        "I Folkes skrivbordsmapp låg ett utkast till förmedlingsavtal som Henrik Solberg undertecknat med en köpare i Köpenhamn om leverans av Kastellatlasen senast i morgon bitti mot en provision på 420 000 kr — samtidigt som ett färskt kravbrev visar att Skärgårdsantikvariatet Nord AB hotas av konkurs på grund av 380 000 kr i obetalda skatter. Över avtalet har Folke skrivit med bläck samma eftermiddag kl. 18:10: ”Avbryter affären omedelbart. Felaktig proveniensstämpel i Henriks papper — ringer advokaten i morgon.”",
    },
    {
      id: "ev-09",
      title: "Kriminaltekniskt labbsvar — Rött bokbinderivax",
      kind: "lab",
      stage: 2,
      stamp: "LABBMATCHNING",
      source: "NFC · Kriminalteknisk kemi",
      summary: "Vaxflagorna på låsblecket, mässingsnyckel #4 och mässingsvikten matchar Henriks sigillstämpel.",
      body:
        "Spektroskopisk analys visar att den röda vaxdroppen på Kajmagasin 4:s låsbleck, resterna på mässingsnyckel #4 och spåren på mässingsvikten (tillhygget) består av exakt samma sällsynta schellack- och cinnoberblandning som används i Skärgårdsantikvariatet Nord AB:s egen bokbindarstämpel. Ingen annan i gillet eller projektet använder denna vaxtyp.",
    },
    {
      id: "ev-10",
      title: "Husrannsakan — Fynd i grå kombi KAX 418 på Rindö",
      kind: "anteckning",
      stage: 2,
      stamp: "BESLAG",
      source: "Polisens ingripande vid Rindö färjeläge",
      summary: "Kastellatlasen återfunnen i en grå dokumenttub under bagagemattan i Henrik Solbergs bil.",
      body:
        "Sedan Henrik Solberg konfronterats med 19:40-loggen och kvittot från Rådhustorget stoppades hans grå kombi (KAX 418) på Rindö. Under bagagemattan låg en grå, cylinderformad dokumenttub — exakt passande skrapmärket i gruset vid Kajmagasin 4 — med den oskadda 1700-talsvolymen Kastellatlasen inuti.",
    },
  ],
  testimonies: [
    {
      id: "test-astrid",
      suspectId: "astrid",
      title: "Astrid bekräftar Kastellet — och avslöjar nyckelskåpet",
      body:
        "Astrids alibi på Vaxholms Kastell håller fullt ut enligt kajloggen. När hon slipper misstanken minns hon något avgörande: kl. 18:45, precis innan hon gick ner till turbåten, såg hon att nyckelskåpet i hallen stod på glänt — och Henrik Solberg hade dröjt sig kvar just där efter att ha sagt hej då till Folke kl. 18:30.",
      timelineEventId: "tl-01",
    },
    {
      id: "test-jonas",
      suspectId: "jonas",
      title: "Jonas alibi håller — han såg Henrik kl. 19:05 vid Rådhustorget",
      body:
        "Jonas SMS och kafélogg bekräftar att han satt vid Rådhustorget 18:50–19:45. I förhöret preciserar han sin iakttagelse: kl. 19:05 såg han Henrik Solberg gå snabbt från Rådhustorget nerför Hamngatan mot Söderhamnen med en grå dokumenttub under armen — tjugofem minuter efter att Henrik påstod sig ha tagit 18:40-färjan!",
      timelineEventId: "tl-02",
    },
    {
      id: "test-henrik",
      suspectId: "henrik",
      title: "Henriks färjealibi spricker totalt",
      body:
        "Ställd mot färjeloggen (KAX 418 körde ombord först 19:39 på 19:40-färjan) och företagskortets bagerikvitto från Rådhustorget kl. 19:02 tappar Henrik fattningen. Han medger att han aldrig tog 18:40-färjan utan väntade ut skymningen i Vaxholm, men vägrar kommentera hur nyckel #4 hamnade under pollaren. Hans erkännande ger polispatrullen grund för omedelbar husrannsakan i bilen på Rindö.",
      timelineEventId: "tl-03",
    },
  ],
  interrogations: [
    {
      id: "int-astrid",
      suspectId: "astrid",
      claimId: "astrid-kastellet",
      evidenceIds: ["ev-07"],
      testimonyId: "test-astrid",
      success: "Kajloggen friar Astrid — och hon avslöjar att nyckelskåpet stod på glänt kl. 18:45!",
    },
    {
      id: "int-jonas",
      suspectId: "jonas",
      claimId: "jonas-torget",
      evidenceIds: ["ev-06"],
      testimonyId: "test-jonas",
      success: "Jonas alibi håller — och han såg Henrik gå mot Söderhamnen med en dokumenttub kl. 19:05!",
    },
    {
      id: "int-henrik-farja",
      suspectId: "henrik",
      claimId: "henrik-farja",
      evidenceIds: ["ev-03", "ev-05"],
      testimonyId: "test-henrik",
      unlocksEvidenceIds: ["ev-10"],
      success: "Alibit krossat! 19:40-färjan och 19:02-kvittot avslöjar Henrik — och låser upp bilbeslaget på Rindö.",
    },
  ],
  timeline: [
    {
      id: "tl-01",
      time: "18:45",
      title: "Nyckelskåpet står på glänt i Söderhamnen",
      detail: "Astrid Källman ser nyckelskåpet öppet innan 18:50-båten till Kastellet — strax efter att Henrik dröjt kvar i hallen.",
      unlockedBy: { type: "testimony", id: "test-astrid" },
    },
    {
      id: "tl-02",
      time: "19:02–19:05",
      title: "Henrik vid Rådhustorget (trots 18:40-alibit)",
      detail: "Företagskort 8841 betalar på Torgets Bageri kl. 19:02 och Jonas ser Henrik skynda mot Söderhamnen med dokumenttub kl. 19:05.",
      unlockedBy: { type: "testimony", id: "test-jonas" },
    },
    {
      id: "tl-03",
      time: "19:20–19:40",
      title: "Överfallet i Kajmagasin 4 & flykt med 19:40-färjan",
      detail: "Porten låses upp med nyckel #4, Folke slås ner med mässingsvikten och KAX 418 rullar ombord på 19:40-färjan till Rindö.",
      unlockedBy: { type: "testimony", id: "test-henrik" },
    },
  ],
  stages: [
    {
      id: "stage-1",
      number: 1,
      kind: "deduction",
      title: "Etapp 1 · Det brutna färjealibit",
      prompt:
        "Vilken avgångstid med bilfärjan över Vaxholmsleden avslöjar att en av de misstänkta ljuger om när hen lämnade Vaxholm?",
      placeholder: "T.ex. 19:40",
      answers: [
        "19:40",
        "1940",
        "19.40",
        "kl 19:40",
        "klockan 19:40",
        "19:40-färjan",
        "19:40 farjan",
        "henrik 19:40",
        "henrik solberg 19:40",
      ],
      requiresTestimonyIds: ["test-henrik"],
      requiresEvidenceIds: ["ev-03", "ev-05"],
      paths: [
        { testimonyIds: ["test-henrik"] },
        { evidenceIds: ["ev-03", "ev-05"] },
      ],
      hints: [
        "Jämför Henrik Solbergs påstådda avgång (18:40) med den faktiska kameraregistreringen på Vaxholmsleden.",
        "Konfrontera Henrik i förhör med både Vaxholmsledens färjelogg (ev-03) och bagerikvittot från Rådhustorget (ev-05).",
        "Rätt avgångstid är 19:40 — bilen KAX 418 körde ombord först 19:39, bara minuter efter överfallet.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Vaxholmsleden",
          whenMissingEvidenceIds: ["ev-03"],
          text: "Granska Vaxholmsledens bilfärjelogg noggrant och jämför med vad de misstänkta påstår i sina förhör.",
        },
        {
          level: 1,
          focusLabel: "Alibikontroll",
          text: "En av de tre misstänkta påstår sig ha lämnat Vaxholm med bilfärjan redan kl. 18:40 — stämmer det med färjeloggen?",
        },
        {
          level: 2,
          focusLabel: "Förhör med Henrik",
          whenMissingTestimonyIds: ["test-henrik"],
          text: "Konfrontera Henrik Solberg om hans färjealibi genom att kombinera bilfärjeloggen med fyndet från pollaren (bagerikvittot kl. 19:02).",
        },
        {
          level: 2,
          focusLabel: "KAX 418",
          text: "Titta på vilken avgång Henriks grå kombi (KAX 418) faktiskt rullade ombord på i färjeloggen.",
        },
        {
          level: 3,
          focusLabel: "Exakt svar",
          text: "Konfrontera Henrik med färjeloggen + bagerikvittot om ni inte gjort det, och ange avgångstiden 19:40.",
        },
      ],
      introAudioUrl: "/audio/vaxholm/intro-etapp-1.mp3",
      introAudioTranscript:
        "Välkomna till Vaxholm och smakprovet Nyckeln vid Vaxholms kaj. Folke Bergman har slagits medvetslös i Kajmagasin fyra och den värdefulla Kastellatlasen är försvunnen — utan minsta brytmärke på dörren. Gå igenom bevisen i aktmappen, zooma in på fotona efter dolda spår, lyssna på de tre misstänkta och testa deras alibin i förhör. Börja med att ta reda på vilken färjeavgång som avslöjar lögnen.",
      success:
        "Mitt i prick! KAX 418 körde ombord på 19:40-färjan mot Rindö — inte 18:40. Nya motivbevis och labbsvaret öppnas nu inför ert slutliga åtal!",
    },
    {
      id: "stage-2",
      number: 2,
      kind: "accusation",
      title: "Etapp 2 · Slutligt åtal",
      prompt:
        "Bind ihop motiv, tillvägagångssätt, brottsplats, tidsfönster och minst två bärande bevis — och väck åtal mot den skyldige.",
      requiresTestimonyIds: ["test-henrik"],
      requiresEvidenceIds: ["ev-08"],
      paths: [
        { testimonyIds: ["test-henrik"], evidenceIds: ["ev-08"] },
        { evidenceIds: ["ev-08", "ev-09"] },
      ],
      hints: [
        "Begär labbanalys på mässingsnyckel #4 (i beslagsbeviset) och läs det avbrutna förmedlingsavtalet.",
        "Håll koll på alla delar: vem, varför (skatteskuld/avtal), hur (stulen nyckel #4 + mässingsvikt), var (Kajmagasin 4) och när (19:20–19:35).",
        "Gärningsperson: Henrik Solberg. Motiv: skatteskuld och avbrutet förmedlingsavtal. Vapen/metod: mässingsvikt & stulen nyckel #4. Plats: Kajmagasin 4. Tid: 19:20–19:35.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Labbsvar & motiv",
          whenMissingEvidenceIds: ["ev-09"],
          text: "Glöm inte att beställa labbanalys på vaxspåren i beslagsbeviset (mässingsnyckel #4) så att tekniken binder samman brottsplatsen.",
        },
        {
          level: 1,
          focusLabel: "Helhetsbilden",
          text: "Lägg ihop motivbeviset (förmedlingsavtalet), färjeloggen och bilbeslaget på Rindö innan ni formulerar åtalet.",
        },
        {
          level: 2,
          focusLabel: "Åtalets sex delar",
          text: "Kontrollera polisrapporten för exakt brottsplats (Kajmagasin 4 i Söderhamnen), tidsfönster (19:20–19:35) och tillhygge (mässingsvikt).",
        },
        {
          level: 3,
          focusLabel: "Komplett checklista",
          text: "Åtala Henrik Solberg för överfall med mässingsvikt (och stulen nyckel #4) i Kajmagasin 4 kl. 19:20–19:35, med motiv skatteskuld/förmedlingsavtal och välj t.ex. färjeloggen, förmedlingsavtalet, labbsvaret eller bilbeslaget som bärande bevis.",
        },
      ],
      introAudioUrl: "/audio/vaxholm/intro-etapp-2.mp3",
      introAudioTranscript:
        "Snyggt jobbat — färjealibit har spruckit och motivbilden klarnar. Granska det avbrutna förmedlingsavtalet, se till att labbanalysen på vaxspåren är klar och lägg ihop tidslinjen. När ni känner er säkra är det dags att väcka åtal och se den dramatiska upplösningen på skärmen.",
      success: "Åtalet är komplett och håller i rätten — se upplösningen steg för steg!",
    },
  ],
  solution: {
    culpritId: "henrik",
    culpritName: "Henrik Solberg",
    motiveId: "motive-debt",
    decisiveId: "dec-ferry-wax",
    brokenAlibi: "Påstod att han tog 18:40-färjan till Rindö men registrerades på 19:40-färjan och sågs vid Rådhustorget 19:02–19:05.",
    motive: "Skärgårdsantikvariatet Nord AB hotades av konkurs (380 000 kr skatteskuld) och Folke avbröt försäljningen av Kastellatlasen samma eftermiddag.",
    decisive: "Vaxholmsledens färjelogg (19:40), företagskortskvittot (19:02), matchande rött bokbinderivax och fyndet av Kastellatlasen i bilen på Rindö.",
    summary:
      "Henrik Solberg stal reservnyckel #4 ur nyckelskåpet kl. 18:45, väntade ut skymningen vid Rådhustorget, smög tillbaka till Kajmagasin 4 kl. 19:20, slog ner Folke med en mässingsvikt när Folke överraskade honom och flydde med Kastellatlasen i en grå dokumenttub på 19:40-färjan över Vaxholmsleden till Rindö.",
    reveal: [
      "18:10: Folke avbryter Henriks dolda förmedlingsavtal om Kastellatlasen efter att ha upptäckt en felaktig stämpel.",
      "18:45: Henrik smyger åt sig mässingsnyckel #4 ur nyckelskåpet i hallen — inte 18:40-färjan som han påstod.",
      "19:02–19:05: Henrik köper kaffe vid Rådhustorget med företagskortet och ses av Jonas på väg tillbaka mot Söderhamnen med en dokumenttub.",
      "19:20–19:35: Henrik låser upp Kajmagasin 4 utan brytmärken, tar Kastellatlasen och slår ner Folke med mässingsvikten.",
      "19:39–19:40: Henrik tappar nyckel #4 och bagerikvittot vid pollaren och kör i hög fart ombord på 19:40-färjan till Rindö, där atlasen senare beslagtas.",
    ],
    motives: [
      { id: "motive-debt", label: "Akut skatteskuld & avbrutet förmedlingsavtal om Kastellatlasen" },
      { id: "motive-rent", label: "Konflikt om kajhyran för Kajmagasin 4" },
      { id: "motive-invoice", label: "Obetald fotofaktura för skanningen" },
    ],
    decisiveOptions: [
      { id: "dec-ferry-wax", label: "19:40-färjeloggen, 19:02-kvittot, vaxmatchningen och bilbeslaget på Rindö" },
      { id: "dec-kastellet", label: "Kajloggen för turbåten till Vaxholms Kastell" },
      { id: "dec-sms", label: "SMS-grälet om fotofakturan kl. 17:40" },
    ],
    prosecution: {
      culprit: ["henrik", "henrik solberg", "solberg"],
      motive: [
        "skatteskuld",
        "skuld",
        "konkurs",
        "förmedlingsavtal",
        "formedlingsavtal",
        "avtal",
        "köpenhamn",
        "kopenhamn",
        "provision",
        "försäljning",
        "forsaljning",
        "pengar",
        "ekonomi",
      ],
      weapon: [
        "mässingsvikt",
        "massingsvikt",
        "vikt",
        "mässingsnyckel",
        "massingsnyckel",
        "nyckel",
        "nyckel 4",
        "nyckel #4",
        "slag",
        "tillhygge",
      ],
      scene: ["kajmagasin 4", "kajmagasin", "söderhamnen", "soderhamnen", "magasinet", "vaxholm"],
      window: ["19:20", "19:35", "19:20-19:35", "19:20–19:35", "19.20", "19.35", "19:25", "19:30", "19:20 till 19:35"],
      evidenceIds: ["ev-03", "ev-05", "ev-08", "ev-09", "ev-10"],
    },
    resolution: {
      introText:
        "Utredningen vid Söderhamnen i Vaxholm är avslutad. På bara femton minuter har ni avslöjat lögnen bakom 18:40-färjan och spårat den stulna Kastellatlasen hela vägen över Vaxholmsleden till Rindö.",
      culprit: {
        correctLabel: "Henrik Solberg (Skärgårdsantikvariatet Nord AB)",
        explanation:
          "Henrik utnyttjade sitt förtroende som värderare för att stjäla reservnyckel #4 ur hallens nyckelskåp och återvända i skymningen.",
      },
      motive: {
        correctLabel: "380 000 kr i förfallen skatteskuld & avbruten affär",
        explanation:
          "När Folke kl. 18:10 stoppade försäljningen av Kastellatlasen rasade Henriks sista räddning undan konkurs — och han valde att ta atlasen själv inför morgondagens leverans.",
      },
      weapon: {
        correctLabel: "Stulen mässingsnyckel #4 & tung mässingsvikt från skrivbordet",
        explanation:
          "Porten öppnades ljudlöst med reservnyckel #4 (som lämnade rött bokbinderivax på låsblecket), och när Folke återvände slog Henrik honom med skrivbordets mässingsvikt.",
      },
      scene: {
        correctLabel: "Kajmagasin 4, Söderhamnen i Vaxholm",
        explanation:
          "Överfallet skedde direkt innanför porten till Kajmagasin 4 — med skrapmärket efter den grå dokumenttuben kvar i gruset utanför.",
      },
      window: {
        correctLabel: "Kl. 19:20–19:35 (före 19:40-färjan mot Rindö)",
        explanation:
          "Efter kaffeköpet vid Rådhustorget kl. 19:02 och Jonas iakttagelse kl. 19:05 slog Henrik till mellan 19:20 och 19:35 och körde ombord på 19:40-färjan i sista sekund.",
      },
      evidence: {
        correctLabel: "19:40-färjeloggen, 19:02-kvittot, labbsvaret på vaxet & beslaget på Rindö",
        explanation:
          "Kombinationen av kameraregistreringen på Vaxholmsleden, företagskortets bagerikvitto, den kemiska vaxmatchningen och Kastellatlasen i dokumenttuben under bagagemattan lämnar inget rimligt tvivel.",
      },
      epilogue:
        "Folke Bergman har redan hämtat sig på sjukhuset och Kastellatlasen är tillbaka i säkert förvar vid Söderhamnen. Och det här var bara ett tio minuters smakprov — i Aktmapp 01 väntar en hel 2-timmars deckarkväll vid Grisslehamns färjeläge!",
      audioUrl: "/audio/vaxholm/resolution.mp3",
      audioTranscript:
        "Snyggt löst — fallet vid Vaxholms kaj är uppklarat! Henrik Solberg påstod att han tog arton fyrtio-färjan över Vaxholmsleden till Rindö, men i själva verket dröjde han kvar i Vaxholm efter att Folke stoppat försäljningen av Kastellatlasen. Med trehundraåttiotusen kronor i skatteskuld stal Henrik reservnyckel fyra ur nyckelskåpet, köpte kaffe vid Rådhustorget nitton noll två och återvände till Kajmagasin fyra i skymningen. När Folke överraskade honom slog Henrik till med en mässingsvikt, gömde sjökortet i en grå dokumenttub och flydde ombord på nitton fyrtio-färjan — men både rött bokbinderivax och den tappade nyckeln vid pollaren avslöjade honom. Folke mår bra och Kastellatlasen är återfunnen. Gillade ni smakprovet? Då väntar en hel deckarkväll i Aktmapp noll ett: Mysteriet vid Grisslehamns färjeläge!",
    },
  },
  missFeedback: "Inte riktigt än — dubbelkolla färjeloggen, förhören och bevisen i aktmappen.",
  cooldownFeedback: "Den misstänkte ber om en kort paus innan ni ställer nästa fråga.",
  catalog: {
    status: "demo",
    publicationStatus: "demo",
    locationLabel: "Vaxholm, Stockholms skärgård",
    durationLabel: "10–15 min",
    playersLabel: "1–4 mobiler",
    priceOre: 0,
    currency: "sek",
    teaser:
      "Ett kostnadsfritt 10-minuters smakprov utan spelkod — testa mobil + TV-synk, anslagstavla, upplästa förhör och dramatisk upplösning direkt.",
    highlights: [
      "Helt gratis — ingen spelkod och ingen betalning",
      "3 misstänkta, 10 bevis & 2 etapper med röstförhör",
      "Full mobil + TV-synk med anslagstavla och upplösning",
    ],
    badge: "Gratis smakprov",
    accentColor: "#2e485c",
  },
};
