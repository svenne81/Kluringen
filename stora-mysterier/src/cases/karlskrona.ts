import type { MysteryCase } from "./types";

export const karlskrona: MysteryCase = {
  id: "karlskrona-orlogsstad",
  publicationStatus: "upcoming",
  title: "Signalerna i Karlskrona skärgård",
  subtitle: "Ett 1600-talssjökort, en slocknad signallykta och en omöjlig färjeavgång från Trossö",
  location: "Stiftelsen Blekinge Sjöfartsarkiv, Stumholmen · Karlskrona, Blekinge",
  duration: "75–105 min",
  intro:
    "En kylig aprilkväll i Karlskrona, under en sluten vårvisning i det gamla tegelvalvet hos Stiftelsen Blekinge Sjöfartsarkiv på Stumholmen, hittas den pensionerade sjökartografen och marinarkivarien Evert Holmberg (71) livlös i det låsta Sjökortsrummet mot inloppet. I glasmontren ligger en skickligt åldrad faksimil i stället för det ovärderliga 1600-talssjökortet Inloppets Karta 1689, och väggkonsolens tunga signallykta i gjuten brons är borta. Fem personer med koppling till vårvisningen befann sig i huset — och samtliga hävdar att de redan befann sig på Stortorget, på väg österut mot Sturkö, vid Fisktorget, i taxi på norra Trossö eller ombord på 21:30-färjan över Aspöleden.",
  victim: "Evert Holmberg (71), pensionerad sjökartograf & marinarkivarie",
  disclaimer:
    "Samtliga personer, stiftelser, konserveringsbolag, antikvariat, charterbåtar, föremål och företag i detta fall är helt fiktiva. Endast geografin kring Karlskrona, Stumholmen, Trossö, Stortorget, Fisktorget, Handelshamnen, Aspö, Aspöleden, Hasslö, Sturkö och Kungsholms fort är verklig.",
  suspects: [
    {
      id: "henrik",
      name: "Henrik Sandqvist",
      age: 48,
      role: "Konservator & delägare, Blekinge Kustarv & Konservering AB",
      monogram: "HS",
      accent: "#2d4c63",
      portrait: "/cases/karlskrona/suspect-henrik.jpg",
      profile:
        "Driver det fiktiva bolaget Blekinge Kustarv & Konservering AB i Karlskrona och har under fyra veckor ensam ansvarat för rengöring, ramning och värderingsintyg på 420 000 kronor för det sällsynta 1600-talssjökortet Inloppets Karta 1689.",
      claimedAlibi:
        "Lämnade Stumholmen kl. 20:55, promenerade västerut över Trossö till Handelshamnen (1,6 km) och tog bilfärjan kl. 21:30 över Aspöleden till sin stuga på Aspö.",
      claims: [
        {
          id: "henrik-proveniens",
          label: "Inloppets Karta 1689 i montern är helt äkta och hans bolags ekonomi är i balans",
        },
        {
          id: "henrik-aspo",
          label: "Lämnade Stumholmen kl. 20:55 och åkte med 21:30-färjan från Handelshamnen till Aspö",
        },
        {
          id: "henrik-sjobod",
          label: "Har varken rört nyckelbricka #04 eller gömt något i någon sjöbod på Trossö",
        },
      ],
      testimonyAudio: {
        url: "/audio/karlskrona/testimony-henrik.mp3",
        durationHint: "0:34",
        voiceDirection: "Lugn, saklig och metodisk baryton — nästan lite för prydligt förberedd.",
        transcript:
          "Jag lämnade Stumholmen strax före nio, tjugo femtiofem, när de flesta gästerna började runda av. Det är ungefär tjugo minuters promenad över Trossö till Handelshamnen, så jag gick i lugn takt och klev ombord på tjugoett trettio-färjan över till Aspö. Evert verkade trött men nöjd med min konservering av sextonhundraåttioniokartan. Att någon skulle ha bytt ut den mot en kopia låter helt befängt — mitt intyg bygger på noggrann analys.",
      },
    },
    {
      id: "astrid",
      name: "Astrid Lindberg",
      age: 54,
      role: "Styrelseordförande, Stiftelsen Blekinge Sjöfartsarkiv",
      monogram: "AL",
      accent: "#6e4b3a",
      portrait: "/cases/karlskrona/suspect-astrid.jpg",
      profile:
        "Ordförande i stiftelsen på Stumholmen. Hade en skarp styrelsekonflikt med Evert om att hyra ut arkivets östra flygel för kommersiella kvällsevent, något Evert motsatte sig i skrift.",
      claimedAlibi:
        "Lämnade arkivet kl. 21:05 och gick de tio minuterna in över bron till Stortorget, där hon mötte sin make och betalade på ett kvällskafé kl. 21:15.",
      claims: [
        {
          id: "astrid-stortorget",
          label: "Lämnade Stumholmen kl. 21:05 och var på Stortorget kl. 21:15 — helt ovetande om någon kartförfalskning",
        },
      ],
      testimonyAudio: {
        url: "/audio/karlskrona/testimony-astrid.mp3",
        durationHint: "0:31",
        voiceDirection: "Stram, välartikulerad och lätt irriterad altstämma.",
        transcript:
          "Ja, Evert och jag tyckte olika om att hyra ut sidoflygeln — stiftelsen behöver intäkter. Men att kalla det ett bråk är överdrivet. Jag låste kontoret tjugoett noll fem och gick rakt över bron upp mot Stortorget för att möta min man. Klockan tjugoett femton satt vi med varsin kopp te vid torget. Och om kartan verkligen var utbytt så hade Henrik ensam nyckel till konserveringsverkstaden i fyra veckor.",
      },
    },
    {
      id: "oskar",
      name: "Oskar Bergström",
      age: 36,
      role: "Skärgårdsskeppare & ägare, charterbåten Skärgårdsfalken",
      monogram: "OB",
      accent: "#3c6352",
      portrait: "/cases/karlskrona/suspect-oskar.jpg",
      profile:
        "Kör kvällsturer i Karlskrona skärgård förbi Kungsholms fort och Aspö med sin fiktiva träbåt Skärgårdsfalken. Låg i tvist med Evert om en historisk ankringsplats vid Aspös östra udde.",
      claimedAlibi:
        "Lade till vid Fisktorget kl. 20:45 efter en skymningstur och stannade ombord för att länspumpa kölsvinet ända till kl. 21:35.",
      claims: [
        {
          id: "oskar-fisktorget",
          label: "Stannade ombord på Skärgårdsfalken vid Fisktorget hela tiden mellan 20:45 och 21:35",
        },
      ],
      testimonyAudio: {
        url: "/audio/karlskrona/testimony-oskar.mp3",
        durationHint: "0:32",
        voiceDirection: "Raspig, rak och något rastlös röst med sjömanskadens.",
        transcript:
          "Evert var envis som synden om den gamla ankringsviken borta vid Aspö, det sticker jag inte under stol med. Men jag satte aldrig min fot inne i Sjökortsrummet efter visningen. Jag lade till med Skärgårdsfalken vid Fisktorget tjugo fyrtiofem, kollade pumparna och höll mig vid båten tills klockan var över halv tio. Ni kan fråga vem ni vill nere på kajen.",
      },
    },
    {
      id: "klara",
      name: "Klara Nyström",
      age: 31,
      role: "Arkivassistent & digitaliserare, Stiftelsen Blekinge Sjöfartsarkiv",
      monogram: "KN",
      accent: "#7a5b3e",
      portrait: "/cases/karlskrona/suspect-klara.jpg",
      profile:
        "Ansvarar för katalogisering, högupplöst skanning av sjökort och utlåning av arkivets nyckelbrickor på Stumholmen.",
      claimedAlibi:
        "Stängde utställningsdisken kl. 20:56, hängde tillbaka reservnyckelbricka #04 i entrékorridorens nyckelskåp kl. 20:57 och körde bil österut mot Sturkö kl. 21:04.",
      claims: [
        {
          id: "klara-nyckel",
          label: "Hängde tillbaka reservnyckelbricka #04 i nyckelskåpet kl. 20:57 och lämnade Stumholmen före 21:05",
        },
      ],
      testimonyAudio: {
        url: "/audio/karlskrona/testimony-klara.mp3",
        durationHint: "0:31",
        voiceDirection: "Snabb, uppriktig och märkbart skakad ung kvinnoröst.",
        transcript:
          "Jag stängde kassan tjugo femtiosex och hängde in reservbricka nummer fyra på sin krok i nyckelskåpet i entrékorridoren minuten efter. Då stod Evert fortfarande kvar borta vid Sjökortsrummet och kalibrerade UV-lampan. Jag sprang ut till bilen, körde över bron och tankade på vägen ut mot Sturkö strax efter nio. Jag svär att brickan hängde i skåpet när jag gick.",
      },
    },
    {
      id: "torsten",
      name: "Torsten Falk",
      age: 64,
      role: "Antikvitetshandlare & donator, Karlskrona Marinantikvariat",
      monogram: "TF",
      accent: "#6b3e4f",
      portrait: "/cases/karlskrona/suspect-torsten.jpg",
      profile:
        "Driver det fiktiva Karlskrona Marinantikvariat på Trossö och är en av stiftelsens största givare. Försökte tidigare under våren köpa Inloppets Karta 1689 privat för 250 000 kronor, vilket Evert avvisade bestämt.",
      claimedAlibi:
        "Lämnade vårvisningen kl. 20:50 och åkte taxi direkt till sin bostad på norra Trossö, där han handlade i en närbutik kl. 21:14.",
      claims: [
        {
          id: "torsten-privatkop",
          label: "Lämnade Stumholmen kl. 20:50 i taxi och känner inte till vem som annars velat köpa 1689-kartan",
        },
      ],
      testimonyAudio: {
        url: "/audio/karlskrona/testimony-torsten.mp3",
        durationHint: "0:31",
        voiceDirection: "Varm, kultiverad och eftertänksam äldre herröst.",
        transcript:
          "Visst lade jag ett bud på tvåhundrafemtio tusen i februari, mest för att förhindra att kartan hamnade i fel händer. Evert sa nej, och jag respekterade det. Klockan tjugo femtio tog jag en taxi från Stumholmen hem till norra Trossö och stannade på vägen vid närbutiken vid kvart över nio. Men mellan oss sagt — i branschen har det gått rykten om en köpare i Hamburg som var beredd att betala över fyrahundra tusen.",
      },
    },
  ],
  evidence: [
    // ================= ETAPP 1 =================
    {
      id: "rapport-brottsplats",
      title: "Brottsplatsrapport · Sjökortsrummet, Stumholmen",
      kind: "brottsplats",
      stage: 1,
      stamp: "POLISEN KARLSKRONA",
      source: "Kriminaltekniker M. Sjöberg · 00:10",
      summary: "Evert Holmberg hittades kl. 22:05 i det låsta Sjökortsrummet. Inget inbrott, väggkonsolens bronslykta saknas och bordsbarografen har stannat.",
      body:
        "Klockan 22:05 larmade nattväktaren polis till Stiftelsen Blekinge Sjöfartsarkiv på Stumholmen sedan Evert Holmbergs gröna skrivbordslampa fortfarande brann bakom den låsta dörren till Sjökortsrummet. Inga brytmärken finns på dörr eller fönster. Offret låg framstupa intill ekbordet. Glasmontren för Inloppets Karta 1689 stod öppen, en tung signallykta i gjuten brons (2,1 kg) saknas från sin väggkonsol, bordsbarografen på bordskanten har välts snett och stannat, och på stengolvet ligger en avriven triangel av mörk vaxad segelduk.",
      audioSrc: "/audio/karlskrona/report-brottsplats.mp3",
      audioCaption: "Uppläst brottsplatsrapport från Sjökortsrummet på Stumholmen",
      transcript:
        "Brottsplatsrapport, Sjökortsrummet, Stiftelsen Blekinge Sjöfartsarkiv på Stumholmen. Offret Evert Holmberg påträffades klockan tjugotvå noll fem på stengolvet intill kartbordet. Rummet var låst utifrån med elektronisk nyckelbricka utan några spår av inbrott. Glasmontren stod uppfälld, den två komma ett kilo tunga signallyktan i brons saknas från väggkonsolen, bordsbarografen har fått en stöt och stannat, och en avriven bit mörk vaxad segelduk låg bredvid en tappad mässingskompass på golvet.",
    },
    {
      id: "rapport-rattslakare",
      title: "Preliminärt rättsläkarutlåtande · Evert Holmberg",
      kind: "rattslakare",
      stage: 1,
      stamp: "RÄTTSMEDICIN",
      source: "Rättsläkare Dr. H. Ekström",
      summary: "Dödsorsak: kraftigt trubbigt våld bakifrån med tungt, åttakantigt metallföremål (ca 2 kg). Dödsspan: kl. 21:05–21:35.",
      body:
        "Ett enda kraftigt slag mot bakhuvudet orsakade omedelbar medvetslöshet och död. Sårkanterna visar avtryck av en åttakantig, hård metallkant med mikroskopiska spår av gjuten brons samt fibrer av mörk, vaximpregnerad segelduk — förenligt med att gärningsmannen lindat in vapnets bas för att dämpa ljudet och undvika stänk. Beräknat dödsfönster: kl. 21:05–21:35.",
      audioSrc: "/audio/karlskrona/report-rattslakare.mp3",
      audioCaption: "Uppläst preliminärt rättsläkarutlåtande",
      transcript:
        "Preliminärt rättsläkarutlåtande gällande Evert Holmberg, sjuttioett år. Dödsorsaken är ett kraftigt slag mot bakhuvudet med ett tungt, kantigt metallföremål på omkring två kilo. I sårkanterna finns mikroskopiska spår av gjuten brons och mörk vaxad segelduk, vilket tyder på att föremålet lindats in före slaget. Utifrån kroppstemperatur och maginnehåll fastställs dödsfönstret till mellan klockan tjugoett noll fem och tjugoett trettiofem.",
    },
    {
      id: "photo-sjokortsrum",
      title: "Brottsplatsfoto · Sjökortsrummet på Stumholmen",
      kind: "foto",
      stage: 1,
      summary: "Granska tre detaljer i rummet: den stannade barografen, den tomma väggkonsolen och den avrivna segelduken på golvet.",
      body:
        "Kriminaltekniskt översiktsfoto taget kl. 22:30 från dörröppningen. På ekbordet lyser skrivbordslampan över den öppna kartmontren. Klicka på de tre avgörande spåren i bilden.",
      photo: {
        src: "/cases/karlskrona/photo-sjokortsrum.jpg",
        alt: "Välvt tegelrum med ekbord, grön skrivbordslampa, öppen kartmonter, stannad barograf till vänster, tom väggkonsol uppe till höger och avriven segelduk på golvet nere till höger",
        hiddenClues: [
          {
            id: "clue-barograf-2116",
            label: "Bordsbarografen har vält snett vid överfallet — nålen fastnade exakt kl. 21:16",
            x: 16,
            y: 66,
            radius: 11,
          },
          {
            id: "clue-tom-konsol",
            label: "Tom väggkonsol med hängande kedja — 2,1 kg tung bronslykta saknas",
            x: 78,
            y: 20,
            radius: 11,
          },
          {
            id: "clue-segelduk",
            label: "Avriven triangel av mörk vaxad segelduk intill mässingskompassen",
            x: 82,
            y: 84,
            radius: 11,
          },
        ],
      },
    },
    {
      id: "passerlogg-arkiv",
      title: "Elektronisk passer- & sensorlogg · Stiftelsen Blekinge Sjöfartsarkiv",
      kind: "logg",
      stage: 1,
      stamp: "SYSTEMEXPORT",
      source: "Passersystemet · Stumholmen",
      summary: "Reservnyckelbricka #04 öppnade Sjökortsrummet kl. 21:11, barografens stötsensor löste ut kl. 21:16 och utpassage skedde kl. 21:19.",
      body:
        "Export från stiftelsens elektroniska passersystem och monterlarm. När vårvisningen avslutades var endast Evert Holmbergs bricka (#01) incheckad i Sjökortsrummet, tills reservbricka #04 registrerades kl. 21:11.",
      table: {
        headers: ["Tid", "Dörr / Sensor", "Bricka / Händelse"],
        rows: [
          ["20:50", "Huvudentré (ut)", "Besöksbricka — T. Falk lämnar"],
          ["20:56", "Utställningsdisk (låsning)", "Bricka #02 (K. Nyström) stänger disken"],
          ["21:05", "Kontorskorridor (ut)", "Bricka #03 (A. Lindberg) lämnar huset"],
          ["21:11", "Sjökortsrummet (in)", "Reservbricka #04 öppnar dörren"],
          ["21:16", "Kartbord · vibrationssensor", "Kraftig stöt — barografens klockverk stannar"],
          ["21:19", "Sjökortsrummet (ut) + Sidodörr", "Reservbricka #04 låser rummet och öppnar sidodörren"],
        ],
      },
    },
    {
      id: "karta-karlskrona",
      title: "Geografisk översikt · Gång- & färjetider i Karlskrona",
      kind: "karta",
      stage: 1,
      source: "Kartunderlag · Trossö, Stumholmen & Karlskrona skärgård",
      summary: "Faktakollade avstånd: Stumholmen–Stortorget 900 m (10–12 min), Stumholmen–Fisktorget 1,5 km (18–20 min), Stumholmen–Handelshamnen 1,6 km (20 min), Aspöleden 6,7 km (25 min).",
      body:
        "Stumholmen ligger öster om Trossö och nås via bron mot centrala Karlskrona. Härifrån går man västerut över Trossö mot Stortorget (ca 900 m, 10–12 min), vidare ner mot Fisktorget på västra Trossö (ca 1,5 km, 18–20 min) och strax norr därom till Handelshamnen där Aspöfärjan avgår (ca 1,6 km, ca 20 min rask promenad). Från Fisktorget söderut längs kajen mot båthusen vid Bryggudden är det ca 900 m (12 min promenad). Aspöleden mellan Handelshamnen och Aspö är 6,7 km lång med en överfartstid på ca 25 minuter. Utanför Aspö ligger Kungsholms fort österut och Hasslö västerut; bilvägen från Stumholmen österut över broarna mot Sturkö tar ca 25–30 minuter.",
      table: {
        headers: ["Sträcka", "Avstånd", "Normal restid"],
        rows: [
          ["Stumholmen → Stortorget (Trossö)", "ca 900 m", "10–12 min promenad"],
          ["Stumholmen → Fisktorget (västra Trossö)", "ca 1,5 km", "18–20 min promenad"],
          ["Stumholmen → Handelshamnen (Aspöfärjan)", "ca 1,6 km", "ca 20 min promenad"],
          ["Fisktorget → Brygguddens sjöbodar", "ca 900 m", "ca 12 min promenad"],
          ["Handelshamnen → Aspö (Aspöleden)", "6,7 km (sjöväg)", "ca 25 min med färja"],
        ],
      },
    },
    {
      id: "tidtabell-aspoleden",
      title: "Kvällstidtabell · Aspöleden (Handelshamnen ↔ Aspö)",
      kind: "tidtabell",
      stage: 1,
      source: "Tidtabell · Aspöleden (6,7 km · 25 min överfart)",
      summary: "Viktig kvällslucka: mellan 19:30 och 21:30 går ingen färja från Karlskrona till Aspö — därefter avgår färjan 21:30 och 22:30.",
      body:
        "Färjan på Aspöleden går mellan Handelshamnen på Trossö och Aspö (6,7 km, ca 25 min överfart, gratis resa). Under kvällen finns en tvåtimmarslucka mellan 19:30 och 21:30 från Karlskrona, vilket gör 21:30-avgången och 22:30-avgången avgörande för alibikontrollen.",
      table: {
        headers: ["Avgång", "Från", "Till", "Beräknad ankomst"],
        rows: [
          ["18:30", "Karlskrona (Handelshamnen)", "Aspö", "18:55"],
          ["19:30", "Karlskrona (Handelshamnen)", "Aspö", "19:55"],
          ["20:00", "Aspö", "Karlskrona (Handelshamnen)", "20:25"],
          ["21:30", "Karlskrona (Handelshamnen)", "Aspö", "21:55"],
          ["22:00", "Aspö", "Karlskrona (Handelshamnen)", "22:25"],
          ["22:30", "Karlskrona (Handelshamnen)", "Aspö", "22:55"],
          ["23:00", "Aspö", "Karlskrona (Handelshamnen)", "23:25"],
        ],
      },
    },
    {
      id: "uv-anteckning-evert",
      title: "Handskriven lapp · Evert Holmbergs UV-kontroll",
      kind: "anteckning",
      stage: 1,
      source: "Skrivbordet i Sjökortsrummet · kl. 20:55",
      summary: "Evert upptäckte att kartan i montern saknar 1689 års vattenmärke och fluorescerar av modern pappersmassa.",
      body:
        "«20:55 — UV-lampa + 10x lupp på Inloppets Karta 1689: pappersmassan lyser kallblått (optiskt vitmedel!) och vattenmärket med tre kronor saknas helt. Det här är en modern faksimil på artificiellt åldrat papper! Ringde H.S. — måste anmälas till styrelsen och polisen i morgon bitti.»",
      exhibit: "note",
    },
    {
      id: "exhibit-sjokort",
      title: "Beslagsfoto · Kartan i glasmontren under UV-ljus",
      kind: "exhibit",
      stage: 1,
      summary: "UV-belysningen avslöjar optiskt vitmedel i pappersfibrerna — kartan i montern är en modern kopia, inte 1689 års original.",
      body:
        "Kriminalteknisk närbild från Sjökortsrummets undersökningsbord. Under UV-lampan lyser kartans papper svagt violettblått, ett säkert tecken på modern tillverkning som tonats med te- och valnötsbets för att efterlikna 1600-talspergament.",
      photo: {
        src: "/cases/karlskrona/exhibit-sjokort.jpg",
        alt: "Antikt skärgårdssjökort under violett UV-lampa med mässingslupp på mörkt skifferbord",
        hiddenClues: [],
      },
    },

    // ================= ETAPP 2 =================
    {
      id: "photo-entrekorridor",
      title: "Brottsplatsfoto · Entrékorridoren på Stumholmen",
      kind: "foto",
      stage: 2,
      summary: "Nyckelskåpet på väggen står på glänt med tom krok #04, och blöta stövelspår med mörk trätjära leder mot sidodörren.",
      body:
        "Kriminaltekniskt foto från korridoren utanför Sjökortsrummet. Granska skåpet på vänster vägg och stengolvet framför sidoutgången.",
      photo: {
        src: "/cases/karlskrona/photo-entrekorridor.jpg",
        alt: "Välvd tegelkorridor med öppnat nyckelskåp till vänster och blöta stövelspår mot en tung trädörr till höger",
        hiddenClues: [
          {
            id: "clue-nyckelskap-04",
            label: "Öppnat nyckelskåp — krok #04 för reservnyckelbrickan är tom",
            x: 26,
            y: 38,
            radius: 12,
          },
          {
            id: "clue-tjarspar",
            label: "Blöta stövelspår med mörk skärgårdstjära leder ut genom sidodörren",
            x: 58,
            y: 82,
            radius: 11,
          },
        ],
      },
    },
    {
      id: "kvitto-stortorget",
      title: "Kortkvitto · Kvällskafé vid Stortorget, Trossö",
      kind: "kvitto",
      stage: 2,
      source: "Kassaregister · Stortorget, Karlskrona",
      summary: "Astrid Lindbergs kort drogs kl. 21:15 på Stortorget — 10 min promenad från Stumholmen — och servitören bekräftar att hon stannade till 21:55.",
      body:
        "Kassakvitto från kaféet vid Stortorget daterat kl. 21:15: två koppar te och kardemummabulle, betalt med Astrid Lindbergs bankkort. Både servitören och Astrids make intygar att paret satt vid fönsterbordet mellan 21:15 och 21:55.",
      exhibit: "receipt",
    },
    {
      id: "sms-evert-utkast",
      title: "Oskickat SMS-utkast · Evert Holmbergs mobil",
      kind: "sms",
      stage: 2,
      source: "Evert Holmbergs telefon · sparat kl. 21:07",
      summary: "Evert skrev ett utkast till Astrid om att Inloppets Karta 1689 bytts ut under konserveringen — men hann aldrig trycka på skicka.",
      body:
        "I Everts mobil hittas en kort SMS-tråd med Astrid Lindberg från kvällen samt ett osparat utkast klockan 21:07 som aldrig skickades innan överfallet.",
      smsThread: [
        {
          sender: "Evert Holmberg",
          time: "20:42",
          text: "Astrid, jag stannar kvar en halvtimme i Sjökortsrummet och går igenom 1689-kartan med UV-lampan.",
          align: "out",
        },
        {
          sender: "Astrid Lindberg",
          time: "20:44",
          text: "Gör så. Jag går upp mot Stortorget strax efter nio, vi tar flygel-frågan på måndag.",
          align: "in",
        },
        {
          sender: "Evert Holmberg (UTKAST — EJ SKICKAT)",
          time: "21:07",
          text: "AKUT: Inloppets Karta 1689 är utbytt mot en kopia! Henrik Sandqvist har haft ensam tillgång i 4 veckor. Måste polisanmälas imorgon.",
          align: "out",
        },
      ],
    },
    {
      id: "konserveringsintyg",
      title: "Konserverings- & värderingsintyg · Inloppets Karta 1689",
      kind: "brev",
      stage: 2,
      stamp: "VERIFIERAT DOKUMENT",
      source: "Blekinge Kustarv & Konservering AB",
      summary: "Undertecknat av Henrik Sandqvist: garanterar äktheten och anger ett försäkrings- och samlarvärde på 420 000 kronor.",
      body:
        "Intyg utfärdat den 4 april av Henrik Sandqvist, Blekinge Kustarv & Konservering AB. Dokumentet bekräftar att konserveringsbolaget haft ensam besittning av 1600-talssjökortet Inloppets Karta 1689 mellan 7 mars och 4 april, att kartan återlämnats i orört originalskick samt att dess uppdaterade marknadsvärde uppgår till 420 000 SEK.",
      exhibit: "document",
    },
    {
      id: "kvitto-sturko",
      title: "Bensinkvitto · Trafikplats på vägen mot Sturkö",
      kind: "kvitto",
      stage: 2,
      source: "Självbetjäningspump · Östra infarten mot Sturkö",
      summary: "Klara Nyström tankade sin bil öster om Trossö kl. 21:14 — omöjligt att vara kvar på Stumholmen kl. 21:16.",
      body:
        "Kvitto och stationskamera bekräftar att Klara Nyström tankade 34 liter bensin kl. 21:14 längs vägen österut mot Sturkö (ca 10 min bilresa från Stumholmen). Hennes alibi är därmed helt vattentätt.",
      exhibit: "receipt",
    },
    {
      id: "vittne-vaktmastare",
      title: "Vittnesförhör · Arkivets nattvaktmästare",
      kind: "vittne",
      stage: 2,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Förhör med vaktmästare B. Håkansson",
      summary: "Vaktmästaren såg Henrik Sandqvist dröja kvar vid nyckelskåpet i entrékorridoren kl. 20:58 — en minut efter att Klara hängt in bricka #04!",
      body:
        "«Jag kom ut från pannrummet kl. 20:58 och såg Henrik Sandqvist stå framåtlutad precis vid nyckelskåpet i entrékorridoren. När han hörde mig låtsades han knyta vänster känga och sa att han glömt sina handskar. Sekunderna senare försvann han inte ut genom huvudentrén utan längre in mot bakre korridoren.»",
    },
    {
      id: "labb-segelduk-request",
      title: "NFC-uppdrag · Vaxad segelduk & trätjära från korridoren",
      kind: "lab",
      stage: 2,
      summary: "Skicka den avrivna segelduken från Sjökortsrummet och tjärspåren från entrékorridoren till NFC för fiber- och kemianalys.",
      body:
        "Kriminalteknikerna har säkrat den mörka, vaxade segelduken intill mässingskompassen samt skrapprover från de mörka tjärfläckarna i stövelspåren vid sidodörren. Begär laboratorieanalys för att koppla materialet till verkstad eller båthus.",
      lab: {
        pendingText: "NFC analyserar vävstruktur i vaxad segelduk och kemisk profil på trätjäran...",
        resultEvidenceId: "labb-segelduk-result",
        unlockAfterClues: 2,
        requestableFindingId: "lab-segelduk-tjara",
      },
    },
    {
      id: "labb-segelduk-result",
      title: "NFC-svar · Vaxad segelduk & Brygguddens trätjära",
      kind: "lab",
      stage: 2,
      stamp: "NFC SLUTRAPPORT",
      source: "Nationellt forensiskt centrum",
      summary: "Segelduken kommer från en specialrulle i Blekinge Kustarvs verkstad, och trätjäran matchar nystrukna sjöbodar vid Bryggudden på södra Trossö!",
      body:
        "1. Textilanalys: Den mörka vaxade segelduken är en specialimpregnerad linneväv med exakt samma bivaxblandning som används till skyddsrullar i Henrik Sandqvists konserveringsverkstad.\n2. Kemisk tjäranalys: Tjärresterna i stövelspåren innehåller färsk dalbränd furutjära blandad med rödockra — en ovanlig underhållsblandning som förra veckan ströks på bryggdäcket framför sjöbodslängan vid Bryggudden på södra Trossö.",
    },

    // ================= ETAPP 3 =================
    {
      id: "taxilogg-torsten",
      title: "Taxi-GPS & butikskvitto · Torsten Falk",
      kind: "logg",
      stage: 3,
      source: "Växeldata & kortköp · Norra Trossö",
      summary: "Torsten lämnade Stumholmen med taxi kl. 20:51 och betalade i en närbutik på norra Trossö kl. 21:14 — alibit håller.",
      body:
        "GPS-loggen från taxibokningen visar upphämtning vid Stumholmens brofäste kl. 20:51 och avstigning på norra Trossö kl. 20:59. Klockan 21:14 registrerades Torsten Falks bankkort och övervakningsbild i närbutiken två kvarter från hans bostad.",
    },
    {
      id: "ekonomi-skatteskuld",
      title: "Ekonomiskt utdrag · Blekinge Kustarv & Konservering AB",
      kind: "bank",
      stage: 3,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Finanspolisen · Bolags- & kontogranskning",
      summary: "Henrik Sandqvists bolag har en akut skatteskuld på 410 000 kr med konkursvarning nästa vecka — och en utlandsbetalning på 420 000 kr på väg från Hamburg!",
      body:
        "Granskningen av Blekinge Kustarv & Konservering AB visar att bolaget har en förfallen skatte- och leverantörsskuld på 410 000 kronor med slutdatum om fem dagar. Samtidigt finns en föravisering på 420 000 SEK från ett klientmedelskonto i Hamburg märkt 'Archipel-Karte 1689 — slutleverans bekräftad'.",
      table: {
        headers: ["Post", "Belopp", "Status / Referens"],
        rows: [
          ["Förfallen skatte- & hyresskuld", "-410 000 kr", "Konkursansökan hotar om 5 dagar"],
          ["Handpenning från Hamburg (mars)", "+80 000 kr", "Inbetald via tysk konstförmedlare"],
          ["Slutlikvid vid leverans (april)", "+340 000 kr", "Totalt pris: 420 000 kr (Archipel-Karte 1689)"],
        ],
      },
    },
    {
      id: "hamnlogg-oskar",
      title: "AIS- & kajlogg · Charterbåten Skärgårdsfalken",
      kind: "logg",
      stage: 3,
      source: "Hamnkontoret · Fisktorget",
      summary: "Oskar ljög om att han låg kvar vid Fisktorget — han smög ut kl. 21:00 mot Hasslö och lade till igen kl. 21:34!",
      body:
        "Hamnens kameror vid Fisktorget visar att Oskar Bergström kastade loss med Skärgårdsfalken kl. 21:00 med släckt AIS och rundade udden västerut mot Hasslö. Han återvände till Fisktorget kl. 21:34 — mitt under sin påstådda länspumpning, vilket däremot utesluter honom från Stumholmen kl. 21:16.",
      table: {
        headers: ["Tid", "Position", "Observation"],
        rows: [
          ["20:45", "Fisktorget", "Skärgårdsfalken lägger till efter skymningstur"],
          ["21:00", "Fisktorget (ut)", "Kastar loss ensam, kurs västerut mot Hasslö"],
          ["21:18", "Hasslö östra vik", "Mötande båt tar emot tre dunkar skattefri marinbränsle"],
          ["21:34", "Fisktorget (in)", "Lägger till igen vid södra kajkanten"],
        ],
      },
    },
    {
      id: "branslekvitto-hasslo",
      title: "Handskriven följesedel · Marinbränsle vid Hasslö",
      kind: "kvitto",
      stage: 3,
      source: "Beslag ombord på Skärgårdsfalken",
      summary: "Bekräftar att Oskar sålde oskattat båtbränsle vid Hasslö kl. 21:18 — ett skattebrott, men ett vattentätt alibi för mordet kl. 21:16.",
      body:
        "En skrynklig följesedel i styrhytten visar leverans av 180 liter marindiesel vid Hasslö östra vik kl. 21:18, signerad av en båtägare som bekräftar tiden. Oskar var miltals från Sjökortsrummet vid mordtillfället.",
      exhibit: "receipt",
    },
    {
      id: "vittne-skeppare-fisktorget",
      title: "Kompletterande vittnesmål · Oskar Bergström vid Fisktorget",
      kind: "vittne",
      stage: 3,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Tilläggsförhör med Oskar Bergström",
      summary: "När Oskar förtöjde kl. 21:37 såg han en man i mörk skepparkavaj med en grön karttub skynda SÖDERUT från Fisktorget — bort från Aspöfärjan!",
      body:
        "«Okej, jag smög ut till Hasslö för att kränga lite diesel, det erkänner jag. Men precis när jag kastade i aktertampen vid Fisktorget kl. 21:37 kom en man i mörk skepparkavaj och glasögon gående i rasande fart nerifrån centrum med en lång mörkgrön karttub i höger hand. Han tittade inte ens åt Handelshamnen och färjeläget — han vek tvärt söderut längs kajen mot sjöbodarna vid Bryggudden!»",
    },
    {
      id: "brev-hamburg",
      title: "Krypterat e-postutdrag · Mäklaren i Hamburg",
      kind: "brev",
      stage: 3,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Husrannsakan · Blekinge Kustarvs e-postserver",
      summary: "Bekräftar att Henrik Sandqvist sålt det äkta 1689-sjökortet för 420 000 kr och lovat skicka det i en vattentät grön karttub via kurir från Karlskrona.",
      body:
        "Från: K. Brandt, Hamburg Kunstvermittlung\nTill: henrik@blekingekustarv.se\nDatum: 11 april kl. 14:18\nÄmne: Archipel-Karte 1689 — 420 000 SEK\n\n«Vår köpare accepterar priset på 420 000 SEK under förutsättning att originalkartan från 1689 packas i den gröna aluminiumförstärkta karttuben och överlämnas till vår kurir i Karlskrona i morgon förmiddag. Slutlikviden på 340 000 SEK frisläpps direkt vid verifierat vattenmärke.»",
      exhibit: "document",
    },
    {
      id: "varningsbrev-evert",
      title: "Styrelseinlaga · Everts protest om östra flygeln",
      kind: "brev",
      stage: 3,
      source: "Stiftelsens protokollpärm",
      summary: "Förklarar konflikten mellan Astrid och Evert — men visar att tvisten gällde lokaluthyrning, inte 1689-kartan.",
      body:
        "Brev från Evert Holmberg till stiftelsens styrelse den 2 april där han avråder från kommersiella kvällsevenemang i östra flygeln på Stumholmen av klimatskäl. Ett tydligt villospår utan koppling till kartförfalskningen.",
      exhibit: "document",
    },

    // ================= ETAPP 4 =================
    {
      id: "photo-fisktorget",
      title: "Övervakningskamera · Kajpromenaden vid Fisktorget kl. 21:37",
      kind: "foto",
      stage: 4,
      stamp: "HAMNKAMERA · 21:37",
      source: "Karlskrona hamnövervakning · Fisktorget",
      summary: "Exakt 18 min efter utpassagen på Stumholmen (21:19) fångas en man i mörk skepparkavaj med grön karttub på väg söderut mot sjöbodarna!",
      body:
        "Stillbild från hamnpromenadens nattkamera vid Fisktorget kl. 21:37 — sju minuter EFTER att 21:30-färjan till Aspö redan lagt ut från Handelshamnen. Klicka på de tre avgörande detaljerna i bilden.",
      photo: {
        src: "/cases/karlskrona/photo-fisktorget.jpg",
        alt: "Nattlig hamnkamera över kullerstenskaj där en man i mörk skepparkavaj bär en mörkgrön karttub söderut mot träbodar längs vattnet",
        hiddenClues: [
          {
            id: "clue-karttub",
            label: "Mörkgrön cylindrisk karttub i höger hand — exakt den som nämns i Hamburg-mejlet",
            x: 64,
            y: 71,
            radius: 10,
          },
          {
            id: "clue-skepparkavaj",
            label: "Mörkblå skepparkavaj — samma ytterplagg som Henrik Sandqvist bar under visningen",
            x: 60,
            y: 60,
            radius: 10,
          },
          {
            id: "clue-sjobodar",
            label: "Sjöbodslängan längs södra kajen mot Bryggudden — rakt bort från Aspöfärjan!",
            x: 22,
            y: 20,
            radius: 12,
          },
        ],
      },
    },
    {
      id: "farjelogg-aspoleden",
      title: "Däckskamera & passagerarlogg · Aspöleden",
      kind: "logg",
      stage: 4,
      stamp: "VERIFIERAD FÄRJELOGG",
      source: "Färjeläget Handelshamnen · Karlskrona",
      summary: "Henrik Sandqvist fanns INTE ombord på 21:30-färjan till Aspö — han steg i stället på 22:30-färjan (registrerad kl. 22:24)!",
      body:
        "Genomgång av påstigningskamerorna vid Handelshamnen för kvällens avgångar på Aspöleden (6,7 km, 25 min överfart). Ingen person eller bil kopplad till Henrik Sandqvist passerade bommarna inför 21:30-avgången. Däremot syns Henrik kliva ombord som fotpassagerare kl. 22:24 inför 22:30-färjan till Aspö.",
      table: {
        headers: ["Avgång", "Sträcka", "Kamera · Handelshamnen", "Status (H. Sandqvist)"],
        rows: [
          ["19:30", "Karlskrona → Aspö", "Normal kvällstrafik", "Ej ombord (på Stumholmen)"],
          ["21:30", "Karlskrona → Aspö", "Samtliga passagerare & bilar granskade", "EJ OMBORD (alibi motbevisat)"],
          ["22:30", "Karlskrona → Aspö", "Passagerare i mörk skepparkavaj kl. 22:24", "BEKRÄFTAD OMBORD (ankomst Aspö 22:55)"],
        ],
      },
    },
    {
      id: "mastlogg-karlskrona",
      title: "Mobilmastlogg · Henrik Sandqvists telefon",
      kind: "logg",
      stage: 4,
      stamp: "TELEOPERATÖRSUTDRAG",
      source: "Basstationslogg · Karlskrona & Aspö",
      summary: "Telefonen var kvar på Stumholmen kl. 21:02, avstängd 21:05–21:50 och slogs sedan på vid Södra Trossö / Bryggudden kl. 21:51!",
      body:
        "Basstationsloggen slår undan benen på 21:30-alibit. Klockan 21:51 — när 21:30-färjan redan nästan var framme vid Aspö 6,7 km bort — slås Henriks mobil på vid masten Södra Trossö / Bryggudden, exakt 14 minuters gångväg från Fisktorget (21:37 → 21:51).",
      table: {
        headers: ["Tid", "Basstation / Sektor", "Händelse"],
        rows: [
          ["21:02", "Stumholmen / Östra Trossö", "Inkommande samtal från Evert Holmberg (1 min 38 sek)"],
          ["21:05", "Stumholmen / Östra Trossö", "Telefonen sätts i flygplansläge / stängs av"],
          ["21:51", "Södra Trossö / Bryggudden", "Telefonen slås på intill sjöbodslängan"],
          ["22:21", "Västra Trossö / Handelshamnen", "Ankomst färjeläget inför 22:30-avgången"],
          ["22:55", "Aspö färjeläge", "Ankomst med 22:30-färjan (25 min överfart)"],
        ],
      },
    },
    {
      id: "samtalslista-evert",
      title: "Samtalslista · Evert Holmbergs sista samtal",
      kind: "logg",
      stage: 4,
      source: "Teleoperatör · Evert Holmberg",
      summary: "Evert ringde Henrik Sandqvist kl. 21:02 — båda telefonerna låg då på samma basstation vid Stumholmen!",
      body:
        "Klockan 21:02 ringde Evert Holmberg direkt till Henrik Sandqvist. Samtalet varade i 1 minut och 38 sekunder, och båda mobilerna var uppkopplade mot masten på Stumholmen — trots att Henrik påstår att han lämnade ön redan kl. 20:55.",
    },
    {
      id: "parkeringskvitto-handelshamnen",
      title: "Kortkvitto · Varuautomat vid Handelshamnen kl. 22:22",
      kind: "kvitto",
      stage: 4,
      source: "Väntsalen, Handelshamnen · Karlskrona",
      summary: "Henrik Sandqvists privata bankkort användes kl. 22:22 vid Handelshamnen — två minuter innan han klev på 22:30-färjan.",
      body:
        "Kvitto på en flaska vatten och kaffe i väntsalens automat vid Handelshamnen kl. 22:22, betalt med Henrik Sandqvists eget bankkort.",
      exhibit: "receipt",
    },
    {
      id: "hyresavtal-sjobod-11",
      title: "Hyresavtal · Sjöbod #11 vid Bryggudden, Södra Trossö",
      kind: "brev",
      stage: 4,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Hamn- & bodföreningen · Södra Trossö",
      summary: "Sjöbod #11 längs det nystrukna tjärbryggdäcket vid Bryggudden hyrs sedan i mars av Blekinge Kustarv & Konservering AB (Henrik Sandqvist).",
      body:
        "Korttidskontrakt för träbod #11 vid Brygguddens södra kaj, tecknat i mars av Henrik Sandqvist för 'tillfällig förvaring av ramar och konserveringsmaterial'. Gångtid från Fisktorget: 12–14 minuter (21:37 → 21:51). Bryggdäcket framför boden ströks förra veckan med exakt den furutjära och rödockra som NFC hittade i stövelspåren på Stumholmen.",
      exhibit: "document",
    },

    // ================= ETAPP 5 =================
    {
      id: "beslag-sjobod-11",
      title: "Beslagsprotokoll · Husrannsakan i sjöbod #11, Bryggudden",
      kind: "rapport",
      stage: 5,
      stamp: "BESLAG · UPPLÅST VIA FÖRHÖR",
      source: "Polisen Karlskrona · Husrannsakan kl. 00:35",
      summary: "Den 2,1 kg tunga signallyktan i brons inlindad i vaxad segelduk, reservnyckelbricka #04 och äkta Inloppets Karta 1689 i grön karttub säkrade!",
      body:
        "Vid omedelbar husrannsakan i sjöbod #11 på södra Trossö bryts en låst sjökista upp under arbetsbänken. I kistan ligger: (1) Sjökortsrummets saknade signallykta i gjuten brons (2,1 kg) med foten inlindad i den avrivna remsan mörk vaxad segelduk, (2) den gröna aluminiumförstärkta karttuben med det äkta 1600-talssjökortet Inloppets Karta 1689 komplett med 1689 års vattenmärke, samt (3) stiftelsens saknade reservnyckelbricka #04.",
    },
    {
      id: "exhibit-lykta",
      title: "Beslagsfoto · Signallykta i gjuten brons & vaxad segelduk",
      kind: "exhibit",
      stage: 5,
      summary: "Kriminaltekniskt foto av den 2,1 kg tunga signallyktan med åttakantig bas, avriven segelduk och blodspår längs nederkanten.",
      body:
        "Närbild från beslaget i sjöbod #11. Den åttakantiga basen i gjuten brons stämmer exakt med rättsläkarens skadebild, och den mörka vaxade segelduken passar kant-i-kant med triangeln som hittades på golvet i Sjökortsrummet.",
      photo: {
        src: "/cases/karlskrona/exhibit-lykta.jpg",
        alt: "Tung antik signallykta i gjuten brons med åttakantig bas delvis inlindad i mörk vaxad segelduk med svaga blodspår",
        hiddenClues: [],
      },
    },
    {
      id: "labb-lykta-request",
      title: "NFC-uppdrag · DNA & fingeravtryck på bronslyktan",
      kind: "lab",
      stage: 5,
      summary: "Begär snabbspårsanalys hos NFC på signallyktan i brons och den vaxade segelduken från sjöbod #11.",
      body:
        "Signallyktan från sjöbod #11 sänds direkt till NFC för DNA-matchning mot Evert Holmberg samt avtrycks- och epitelanalys under den vaxade segelduken.",
      lab: {
        pendingText: "NFC kör DNA- och fingeravtrycksmatchning på bronslyktan och segelduken...",
        resultEvidenceId: "labb-lykta-result",
        unlockAfterClues: 1,
        requestableFindingId: "lab-lykta-dna",
      },
    },
    {
      id: "labb-lykta-result",
      title: "NFC-svar · DNA- & avtrycksmatchning på signallyktan",
      kind: "lab",
      stage: 5,
      stamp: "AVGÖRANDE BEVIS",
      source: "Nationellt forensiskt centrum",
      summary: "100 % träff: Evert Holmbergs blod på bronslyktans åttakantiga bas + Henrik Sandqvists tumavtryck och DNA under segelduksremsan!",
      body:
        "1. Blodspåren på bronslyktans åttakantiga nederkant tillhör Evert Holmberg (sannolikhetskvot > 10⁹).\n2. Metallprofilen på lyktans gjutna brons överensstämmer helt med metallfragmenten i offrets sårkant.\n3. På lyktans övre grepp och på insidan av den vaxade segelduken säkras Henrik Sandqvists kompletta högra tumavtryck och epitel-DNA.",
    },
  ],
  testimonies: [
    {
      id: "test-klara-nyckel",
      suspectId: "klara",
      title: "Klara Nyström styrker nyckelbricka #04 och pekar mot korridoren",
      body:
        "Klara visar sitt bensinkvitto mot Sturkö och upprepar under förhör att bricka #04 hängde på kroken kl. 20:57. Vaktmästaren kallas in och bekräftar att han såg Henrik Sandqvist stå precis vid nyckelskåpet minuten senare, kl. 20:58!",
      timelineEventId: "tl-bricka-2058",
    },
    {
      id: "test-astrid-alibi",
      suspectId: "astrid",
      title: "Astrid Lindberg avskrivs helt & bekräftar Henriks ensamtillgång",
      body:
        "Kafékvittot från Stortorget kl. 21:15 friar Astrid från brottsplatsen. Hon blir skakad av Everts SMS-utkast och bekräftar att Henrik Sandqvist var den enda som hade ensam tillgång till 1689-kartan under fyra veckor före visningen.",
    },
    {
      id: "test-torsten-hamburg",
      suspectId: "torsten",
      title: "Torsten Falk avskrivs & avslöjar Hamburg-spåret",
      body:
        "Taxiloggen och butikskvittot på norra Trossö kl. 21:14 friar Torsten helt. Han namnger den tyska förmedlaren i Hamburg som jagat Inloppets Karta 1689 — vilket ger polisen skäl att omedelbart granska Henrik Sandqvists bolagsekonomi.",
    },
    {
      id: "test-oskar-hasslo",
      suspectId: "oskar",
      title: "Oskar Bergström erkänner Hasslö-turen & blir nyckelvittne vid Fisktorget",
      body:
        "Konfronterad med hamnloggen och följesedeln erkänner Oskar sin olagliga bränsleleverans vid Hasslö kl. 21:18 (vilket friar honom från mordet). I stället avslöjar han vad han såg när han lade till vid Fisktorget kl. 21:37: en man i mörk skepparkavaj med en grön karttub som skyndade söderut mot Bryggudden!",
    },
    {
      id: "test-henrik-ekonomi",
      suspectId: "henrik",
      title: "Henrik pressas om 420 000-kronorsaffären och skatteskulden",
      body:
        "Konfronterad med skatteskulden på 410 000 kronor, UV-anteckningen och segelduksanalysen vägrar Henrik svara utan advokat, men polisens e-posthusrannsakan låser upp det krypterade Hamburg-mejlet på 420 000 kronor och den gröna karttuben.",
    },
    {
      id: "test-henrik-alibi",
      suspectId: "henrik",
      title: "Aspöfärje-alibit krossas helt — 22:30-färjan & Bryggudden",
      body:
        "Fisktorgets kamera kl. 21:37, avsaknaden på 21:30-färjan och basstationen vid Södra Trossö / Bryggudden kl. 21:51 smular sönder Henriks alibi. Polisen spårar direkt hyresavtalet för sjöbod #11 vid Bryggudden.",
      timelineEventId: "tl-fisktorget-2137",
    },
    {
      id: "test-henrik-sjobod",
      suspectId: "henrik",
      title: "Konfrontationen om sjöbod #11 ger husrannsakan i Bryggudden",
      body:
        "När Henrik ställs mot hyresavtalet för sjöbod #11, vaktmästarens vittnesmål om bricka #04 och Oskars observation av den gröna karttuben ger åklagaren omedelbart beslut om husrannsakan i bod #11.",
      timelineEventId: "tl-sjobod-2151",
    },
  ],
  interrogations: [
    {
      id: "int-klara-nyckel",
      suspectId: "klara",
      claimId: "klara-nyckel",
      evidenceIds: ["passerlogg-arkiv", "photo-entrekorridor"],
      testimonyId: "test-klara-nyckel",
      unlocksEvidenceIds: ["vittne-vaktmastare"],
      success: "Klaras utsaga stämmer — vaktmästaren kliver fram och avslöjar vem som stod vid nyckelskåpet kl. 20:58!",
    },
    {
      id: "int-astrid-alibi",
      suspectId: "astrid",
      claimId: "astrid-stortorget",
      evidenceIds: ["kvitto-stortorget", "sms-evert-utkast"],
      testimonyId: "test-astrid-alibi",
      success: "Astrid Lindberg avskrivs via Stortorget-kvittot och bekräftar att Henrik hade ensam nyckel till kartan i fyra veckor.",
    },
    {
      id: "int-torsten-hamburg",
      suspectId: "torsten",
      claimId: "torsten-privatkop",
      evidenceIds: ["taxilogg-torsten", "konserveringsintyg"],
      testimonyId: "test-torsten-hamburg",
      unlocksEvidenceIds: ["ekonomi-skatteskuld"],
      success: "Torsten avskrivs helt — och hans tips om Hamburg-köparen öppnar en akut ekonomigranskning av Henrik Sandqvists bolag!",
    },
    {
      id: "int-oskar-hasslo",
      suspectId: "oskar",
      claimId: "oskar-fisktorget",
      evidenceIds: ["hamnlogg-oskar", "branslekvitto-hasslo"],
      testimonyId: "test-oskar-hasslo",
      unlocksEvidenceIds: ["vittne-skeppare-fisktorget"],
      success: "Oskar erkänner bränsleturen till Hasslö — men blir ett guldvärt vittne om mannen med grön karttub vid Fisktorget kl. 21:37!",
    },
    {
      id: "int-henrik-ekonomi",
      suspectId: "henrik",
      claimId: "henrik-proveniens",
      evidenceIds: ["ekonomi-skatteskuld", "uv-anteckning-evert", "labb-segelduk-result"],
      testimonyId: "test-henrik-ekonomi",
      unlocksEvidenceIds: ["brev-hamburg"],
      success: "Skatteskulden på 410 000 kr och segelduksanalysen knäcker fasaden — e-posthusrannsakan säkrar Hamburg-mejlet på 420 000 kr!",
    },
    {
      id: "int-henrik-alibi",
      suspectId: "henrik",
      claimId: "henrik-aspo",
      evidenceIds: ["photo-fisktorget", "farjelogg-aspoleden", "mastlogg-karlskrona"],
      testimonyId: "test-henrik-alibi",
      unlocksEvidenceIds: ["hyresavtal-sjobod-11"],
      success: "Aspöfärje-alibit faller platt — Fisktorget kl. 21:37, Bryggudden kl. 21:51 och 22:30-färjan leder rakt till sjöbod #11!",
    },
    {
      id: "int-henrik-sjobod",
      suspectId: "henrik",
      claimId: "henrik-sjobod",
      evidenceIds: ["hyresavtal-sjobod-11", "vittne-vaktmastare", "vittne-skeppare-fisktorget"],
      testimonyId: "test-henrik-sjobod",
      unlocksEvidenceIds: ["beslag-sjobod-11", "exhibit-lykta", "labb-lykta-request"],
      success: "Konfrontationen ger omedelbar husrannsakan i sjöbod #11 — bronslyktan, bricka #04 och äkta 1689-kartan säkras!",
    },
  ],
  timeline: [
    {
      id: "tl-bricka-2058",
      time: "20:58",
      title: "Reservnyckelbricka #04 stjäls i entrékorridoren",
      detail: "Vaktmästaren ser Henrik Sandqvist vid nyckelskåpet en minut efter att Klara hängt in bricka #04.",
      unlockedBy: { type: "testimony", id: "test-klara-nyckel" },
    },
    {
      id: "tl-samtal-2102",
      time: "21:02",
      title: "Evert ringer Henrik om den falska 1689-kartan",
      detail: "Båda telefonerna kopplar upp mot basstationen vid Stumholmen — Henrik har inte lämnat ön.",
      unlockedBy: { type: "evidence", id: "samtalslista-evert" },
    },
    {
      id: "tl-overfall-2116",
      time: "21:16",
      title: "Överfallet i Sjökortsrummet (bricka #04 kl. 21:11)",
      detail: "Bricka #04 öppnar Sjökortsrummet kl. 21:11; bronslyktan lyfts ned och bordsbarografen stannar exakt kl. 21:16.",
      unlockedBy: { type: "evidence", id: "photo-sjokortsrum" },
    },
    {
      id: "tl-fisktorget-2137",
      time: "21:37",
      title: "Hamnkameran vid Fisktorget fångar flykten söderut",
      detail: "Efter 18 min promenad från Stumholmen (ut 21:19) missar Henrik 21:30-färjan och skyndar med grön karttub söderut mot Bryggudden.",
      unlockedBy: { type: "testimony", id: "test-henrik-alibi" },
    },
    {
      id: "tl-sjobod-2151",
      time: "21:51",
      title: "Gömslet i sjöbod #11 (Bryggudden) & 22:30-färjan",
      detail: "Henriks mobil slås på vid Bryggudden kl. 21:51 efter att han gömt lyktan och kartan; kl. 22:24 kliver han på 22:30-färjan till Aspö.",
      unlockedBy: { type: "testimony", id: "test-henrik-sjobod" },
    },
    {
      id: "tl-beslag-0035",
      time: "00:35",
      title: "Husrannsakan i sjöbod #11 vid Bryggudden",
      detail: "Polisen säkrar bronslyktan i vaxad segelduk, äkta Inloppets Karta 1689 i den gröna karttuben och bricka #04.",
      unlockedBy: { type: "evidence", id: "beslag-sjobod-11" },
    },
  ],
  stages: [
    {
      id: "etapp-1",
      number: 1,
      introAudioUrl: "/audio/karlskrona/intro-etapp-1.mp3",
      introAudioTranscript:
        "Aktmapp elva. Etapp ett. Sjökortsrummet på Stumholmen. En kylig aprilkväll i Karlskrona hittas den pensionerade sjökartografen Evert Holmberg livlös i det låsta Sjökortsrummet hos Stiftelsen Blekinge Sjöfartsarkiv. Glasmontren för sextonhundratalskartan står öppen och en tung signallykta i brons saknas från väggen. Granska brottsplatsrapporten, passerloggen och bilden från rummet för att fastställa exakt när överfallet skedde.",
      kind: "deduction",
      title: "Etapp 1 · Sjökortsrummet på Stumholmen",
      prompt: "Vid vilket exakt klockslag skedde överfallet inne i Sjökortsrummet? Ange klockslaget ni kan belägga.",
      placeholder: "Klockslag (t.ex. 21:00)",
      answers: ["21:16", "2116", "21.16", "kl 21:16", "kl. 21:16"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { anyEvidenceIds: ["photo-sjokortsrum", "passerlogg-arkiv", "rapport-rattslakare"], minUnlockedEvidence: 3 },
      ],
      hints: [
        "Jämför den elektroniska vibrationssensorn i passerloggen med brottsplatsfotot från Sjökortsrummet.",
        "Granska mässingsbarografen till vänster på ekbordet i brottsplatsfotot — nålen har fastnat när bordet fick en kraftig stöt.",
        "Både bordsbarografen och kartbordets vibrationssensor i passerloggen visar exakt kl. 21:16.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Passerlogg & foto",
          text: "Jämför kartbordets vibrationssensor i passerloggen med brottsplatsfotot från Sjökortsrummet.",
        },
        {
          level: 2,
          focusLabel: "Stannad barograf",
          whenMissingHiddenClueIds: ["clue-barograf-2116"],
          text: "Granska bordsbarografen till vänster på ekbordet i fotot från Sjökortsrummet.",
        },
        {
          level: 3,
          focusLabel: "Exakt klockslag",
          text: "Överfallet skedde kl. 21:16.",
        },
      ],
      success: "21:16 fastställt — nu granskar ni vilken nyckelbricka som öppnade Sjökortsrummet fem minuter tidigare.",
    },
    {
      id: "etapp-2",
      number: 2,
      introAudioUrl: "/audio/karlskrona/intro-etapp-2.mp3",
      introAudioTranscript:
        "Etapp två. Den försvunna nyckelbrickan. Fem minuter före överfallet låstes Sjökortsrummet upp inifrån korridoren utan minsta brytmärke. Granska fotot från entrékorridoren, ställ arkivassistenten och ordföranden mot bevisen och skicka den avrivna segelduken på analys för att ta reda på vilken nyckelbricka som användes.",
      kind: "deduction",
      title: "Etapp 2 · Den försvunna nyckelbrickan",
      prompt: "Vilket nummer har reservnyckelbrickan som öppnade Sjökortsrummet kl. 21:11?",
      placeholder: "Bricknummer (t.ex. #01)",
      answers: ["04", "4", "#04", "#4", "bricka 04", "bricka #04", "nyckelbricka 04", "nyckelbricka #04"],
      requiresTestimonyIds: ["test-klara-nyckel"],
      requiresEvidenceIds: ["vittne-vaktmastare"],
      paths: [
        { testimonyIds: ["test-klara-nyckel"], evidenceIds: ["vittne-vaktmastare"] },
      ],
      hints: [
        "Granska nyckelskåpet på vänster vägg i fotot från entrékorridoren och jämför med passerloggen.",
        "Konfrontera Klara Nyström med passerloggen och entrékorridorens foto så låses vaktmästarens vittnesmål upp.",
        "Det var reservnyckelbricka #04 som stals ur skåpet kl. 20:58 och öppnade Sjökortsrummet kl. 21:11.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Entrékorridoren",
          whenMissingHiddenClueIds: ["clue-nyckelskap-04"],
          text: "Undersök det öppna nyckelskåpet på vänster vägg i fotot från entrékorridoren.",
        },
        {
          level: 2,
          focusLabel: "Förhör med Klara",
          whenMissingTestimonyIds: ["test-klara-nyckel"],
          text: "Konfrontera Klara Nyström med passerloggen och fotot från entrékorridoren.",
        },
        {
          level: 3,
          focusLabel: "Bricknummer",
          text: "Gärningsmannen använde reservnyckelbricka #04.",
        },
      ],
      success: "Reservnyckelbricka #04 bekräftad — och vaktmästaren såg Henrik Sandqvist precis vid nyckelskåpet kl. 20:58!",
    },
    {
      id: "etapp-3",
      number: 3,
      introAudioUrl: "/audio/karlskrona/intro-etapp-3.mp3",
      introAudioTranscript:
        "Etapp tre. Skuggan från Hamburg. Under UV-lampan avslöjade Evert Holmberg att sextonhundraåttioniokartan i montern är en modern kopia. Kontrollera skepparens och antikvitetshandlarens alibin, invänta NFC-svaret på segelduken och följ pengaspåret för att fastställa hur mycket det äkta sjökortet sålts för.",
      kind: "deduction",
      title: "Etapp 3 · Skuggan från Hamburg",
      prompt: "För vilket belopp i kronor har det äkta 1600-talssjökortet Inloppets Karta 1689 sålts till köparen i Hamburg?",
      placeholder: "Belopp i kronor (t.ex. 250 000)",
      answers: ["420000", "420 000", "420000 kr", "420 000 kr", "420 000 kronor", "420000 kronor", "420 000 sek"],
      requiresTestimonyIds: ["test-henrik-ekonomi"],
      requiresEvidenceIds: ["ekonomi-skatteskuld", "brev-hamburg"],
      paths: [
        { testimonyIds: ["test-henrik-ekonomi"], evidenceIds: ["ekonomi-skatteskuld", "brev-hamburg"] },
      ],
      hints: [
        "Börja med att förhöra Torsten Falk med taxiloggen och konserveringsintyget så låses ekonomigranskningen upp.",
        "Se till att NFC-analysen av segelduken är färdig och konfrontera sedan Henrik Sandqvist med skatteskulden, UV-anteckningen och NFC-svaret.",
        "Det äkta sjökortet såldes till köparen i Hamburg för exakt 420 000 kronor.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Torsten & Hamburg",
          whenMissingEvidenceIds: ["ekonomi-skatteskuld"],
          text: "Förhör Torsten Falk med taxiloggen och konserveringsintyget för att låsa upp bolagets ekonomiutdrag.",
        },
        {
          level: 2,
          focusLabel: "Pressa Henrik",
          whenMissingTestimonyIds: ["test-henrik-ekonomi"],
          text: "Slutför NFC-analysen på segelduken och konfrontera Henrik Sandqvist med skatteskulden, UV-anteckningen och NFC-svaret.",
        },
        {
          level: 3,
          focusLabel: "Köpesumman",
          text: "Priset i både värderingsintyget och Hamburg-mejlet är 420 000 kr.",
        },
      ],
      success: "420 000 kronor fastställt — nu återstår att krossa Henrik Sandqvists alibi om 21:30-färjan till Aspö!",
    },
    {
      id: "etapp-4",
      number: 4,
      introAudioUrl: "/audio/karlskrona/intro-etapp-4.mp3",
      introAudioTranscript:
        "Etapp fyra. Den missade färjan över Aspöleden. Henrik Sandqvist hävdar att han lämnade Stumholmen strax före nio och klev ombord på tjugoett trettio-färjan från Handelshamnen till Aspö. Jämför gångtiderna över Trossö med hamnkameran vid Fisktorget, färjeloggen och mobilmasterna för att ta reda på vilken färjeavgång han i själva verket tog.",
      kind: "deduction",
      title: "Etapp 4 · Den missade färjan över Aspöleden",
      prompt: "Vilken färjeavgång från Handelshamnen till Aspö steg Henrik Sandqvist i själva verket ombord på?",
      placeholder: "Avgångstid (t.ex. 21:30)",
      answers: ["22:30", "2230", "22.30", "kl 22:30", "kl. 22:30"],
      requiresTestimonyIds: ["test-henrik-alibi"],
      requiresEvidenceIds: ["hyresavtal-sjobod-11"],
      paths: [
        { testimonyIds: ["test-henrik-alibi"], evidenceIds: ["hyresavtal-sjobod-11"] },
      ],
      hints: [
        "Granska de tre dolda detaljerna på hamnkameran från Fisktorget kl. 21:37 och jämför med Aspöledens färjelogg.",
        "Konfrontera Henrik Sandqvist om hans Aspö-alibi med Fisktorget-fotot, färjeloggen och mobilmastloggen.",
        "Henrik missade 21:30-färjan och klev i stället ombord kl. 22:24 på 22:30-färjan till Aspö.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Fisktorget kl. 21:37",
          whenMissingHiddenClueIds: ["clue-karttub", "clue-skepparkavaj", "clue-sjobodar"],
          text: "Granska alla tre ledtrådarna i hamnkamerabilden från Fisktorget kl. 21:37.",
        },
        {
          level: 2,
          focusLabel: "Krossa Aspö-alibit",
          whenMissingTestimonyIds: ["test-henrik-alibi"],
          text: "Konfrontera Henrik Sandqvist med Fisktorget-fotot, färjeloggen för Aspöleden och mobilmastloggen.",
        },
        {
          level: 3,
          focusLabel: "Rätt avgång",
          text: "Henrik tog den sena färjan kl. 22:30 från Handelshamnen till Aspö.",
        },
      ],
      success: "22:30-färjan fastställd — och spåret leder rakt till Henrik Sandqvists hyrda sjöbod #11 vid Bryggudden!",
    },
    {
      id: "etapp-5",
      number: 5,
      introAudioUrl: "/audio/karlskrona/intro-etapp-5.mp3",
      introAudioTranscript:
        "Etapp fem. Slutligt åtal. Med spåret mot sjöbod elva vid Bryggudden har ni allt som krävs för att framtvinga en husrannsakan och säkra mordvapnet. Konfrontera den misstänkte, beställ NFC-analys på beslaget och lägg sedan fram ert samlade åtal inför åklagaren — gärningsman, motiv, mordvapen, brottsplats, tidsfönster och de mest avgörande bevisen.",
      kind: "accusation",
      title: "Etapp 5 · Slutligt åtal",
      prompt: "Sammanställ åtalet i Signalerna i Karlskrona skärgård: gärningsman, motiv, mordvapen, brottsplats, tidsfönster och avgörande bevis.",
      requiresTestimonyIds: ["test-henrik-sjobod"],
      requiresEvidenceIds: ["beslag-sjobod-11", "labb-lykta-result"],
      paths: [
        { testimonyIds: ["test-henrik-sjobod"], evidenceIds: ["beslag-sjobod-11", "labb-lykta-result"] },
      ],
      hints: [
        "Se till att du förhört Oskar Bergström om Hasslö-turen så att hans Fisktorget-vittnesmål är upplåst, och konfrontera sedan Henrik Sandqvist om sjöbod #11.",
        "Skicka signallyktan i brons från husrannsakan till NFC så att DNA- och fingeravtryckssvaret låses upp.",
        "Åtala Henrik Sandqvist för mordet i Sjökortsrummet på Stumholmen kl. 21:16 (21:05–21:35) med signallyktan i gjuten brons.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Husrannsakan i sjöbod #11",
          whenMissingTestimonyIds: ["test-henrik-sjobod"],
          text: "Konfrontera Henrik Sandqvist om sjöbod #11 med hyresavtalet, vaktmästarens vittnesmål och Oskars observation vid Fisktorget.",
        },
        {
          level: 2,
          focusLabel: "NFC-svar på bronslyktan",
          whenMissingEvidenceIds: ["labb-lykta-result"],
          text: "Beställ NFC-analys på signallyktan från sjöbod #11 och invänta slutrapporten.",
        },
        {
          level: 3,
          focusLabel: "Slutligt åtal",
          text: "Åtala Henrik Sandqvist för mordet i Sjökortsrummet kl. 21:16 (21:05–21:35) med signallyktan i brons för att dölja det utbytta 1689-sjökortet och försäljningen på 420 000 kr.",
        },
      ],
      success: "Åtalet är väckt — TV-upplösningen spelas upp!",
    },
  ],
  solution: {
    culpritId: "henrik",
    culpritName: "Henrik Sandqvist",
    motiveId: "motive-sjokort-420",
    decisiveId: "decisive-lykta-sjobod11",
    brokenAlibi:
      "Henrik påstod att han lämnade Stumholmen kl. 20:55 och tog 21:30-färjan över Aspöleden till Aspö, men kl. 21:02 låg hans telefon kvar på Stumholmen. Efter mordet kl. 21:16 (utpassage 21:19) hann han inte 1,6 km till 21:30-färjan — i stället fångades han vid Fisktorget kl. 21:37, slogs på vid Bryggudden kl. 21:51 och klev på 22:30-färjan.",
    motive:
      "För att rädda sitt bolag från en akut skatteskuld på 410 000 kronor sålde Henrik det äkta 1600-talssjökortet Inloppets Karta 1689 till en tysk köpare i Hamburg för 420 000 kronor och lade en modern faksimil i montern. När Evert avslöjade bluffen under UV-lampan tystade Henrik honom.",
    decisive:
      "Husrannsakan i sjöbod #11 vid Bryggudden gav signallyktan i brons inlindad i vaxad segelduk (med Everts blod och Henriks tumavtryck/DNA), det äkta 1689-sjökortet i den gröna karttuben samt reservnyckelbricka #04.",
    summary:
      "Henrik Sandqvist stal reservnyckelbricka #04 kl. 20:58, låste upp Sjökortsrummet kl. 21:11 och slog ned Evert Holmberg kl. 21:16 med den 2,1 kg tunga signallyktan i gjuten brons inlindad i vaxad segelduk. Han flydde förbi Fisktorget kl. 21:37, gömde bevisen i sjöbod #11 vid Bryggudden och tog 22:30-färjan till Aspö.",
    reveal: [
      "Evert Holmberg genomskådade faksimilen av Inloppets Karta 1689 under UV-lampan kl. 20:55 och ringde Henrik Sandqvist kl. 21:02 — när båda fortfarande befann sig på Stumholmen.",
      "Redan kl. 20:58 hade Henrik plockat åt sig reservnyckelbricka #04 ur nyckelskåpet i entrékorridoren, iakttagen av nattvaktmästaren.",
      "Kl. 21:11 låste Henrik upp Sjökortsrummet, lyfte ned väggkonsolens 2,1 kg tunga bronslykta, lindade in foten i vaxad segelduk och slog ned Evert exakt kl. 21:16 när barografen stannade.",
      "Efter utpassagen kl. 21:19 var det omöjligt att hinna 1,6 km till 21:30-färjan vid Handelshamnen; i stället fångades han vid Fisktorget kl. 21:37 på väg söderut med den gröna karttuben.",
      "I sjöbod #11 vid Bryggudden säkrade polisen bronslyktan med Everts blod och Henriks DNA, nyckelbricka #04 och det äkta 1689-sjökortet inför den planerade 420 000-kronorsleveransen till Hamburg.",
    ],
    motives: [
      {
        id: "motive-sjokort-420",
        label: "Utbytt 1600-talssjökort sålt till Hamburg för 420 000 kr (akut skatteskuld)",
      },
      {
        id: "motive-flygel",
        label: "Styrelsetvist om kommersiell uthyrning av östra flygeln på Stumholmen",
      },
      {
        id: "motive-ankring",
        label: "Tvist om gamla ankringsrättigheter i viken vid Aspö",
      },
    ],
    decisiveOptions: [
      {
        id: "decisive-lykta-sjobod11",
        label: "Beslaget i sjöbod #11 (bronslyktan, äkta 1689-kartan & bricka #04) + NFC-DNA",
      },
      {
        id: "decisive-fisktorget",
        label: "Hamnkameran vid Fisktorget kl. 21:37 + 22:30-färjan över Aspöleden",
      },
      {
        id: "decisive-sms",
        label: "Everts oskickade SMS-utkast till Astrid kl. 21:07",
      },
    ],
    prosecution: {
      culprit: ["henrik", "henrik sandqvist", "sandqvist"],
      motive: [
        "motive-sjokort-420",
        "420 000",
        "420000",
        "utbytt sjökort",
        "faksimil",
        "kopia",
        "hamburg",
        "skatteskuld",
        "bedrägeri",
        "1689",
      ],
      weapon: [
        "signallykta",
        "bronslykta",
        "signallyktan",
        "signallykta i brons",
        "signallykta i gjuten brons",
        "lykta",
      ],
      scene: [
        "sjökortsrummet",
        "stumholmen",
        "stiftelsen blekinge sjöfartsarkiv",
        "sjöfartsarkivet",
        "arkivet",
      ],
      window: ["21:16", "21:05–21:35", "21:05-21:35", "21.16", "21:11–21:19"],
      evidenceIds: [
        "labb-lykta-result",
        "beslag-sjobod-11",
        "photo-fisktorget",
        "farjelogg-aspoleden",
        "mastlogg-karlskrona",
        "labb-segelduk-result",
      ],
    },
    resolution: {
      introText:
        "Vårvinden sveper in över Stumholmen och Karlskrona skärgård medan åklagaren prövar ert åtal punkt för punkt.",
      culprit: {
        correctLabel: "Henrik Sandqvist (konservator)",
        explanation:
          "Henrik Sandqvist var den enda som haft ensam tillgång till 1689-kartan i fyra veckor, den som stod vid nyckelskåpet kl. 20:58 och den vars alibi på 21:30-färjan till Aspö föll samman helt.",
      },
      motive: {
        correctLabel: "Utbytt 1689-sjökort sålt till Hamburg för 420 000 kr (410 000 kr skatteskuld)",
        explanation:
          "Pressad av en akut skatteskuld på 410 000 kr sålde Henrik originalet av Inloppets Karta 1689 till en tysk köpare i Hamburg för 420 000 kr och placerade en faksimil i montern. När Evert avslöjade bluffen under UV-lampan tystade Henrik honom.",
      },
      weapon: {
        correctLabel: "Signallykta i gjuten brons (2,1 kg) inlindad i vaxad segelduk",
        explanation:
          "Henrik lyfte ned Sjökortsrummets 2,1 kg tunga signallykta från väggkonsolen och lindade in den åttakantiga basen i en remsa vaxad segelduk från sin verkstad.",
      },
      scene: {
        correctLabel: "Sjökortsrummet hos Stiftelsen Blekinge Sjöfartsarkiv, Stumholmen",
        explanation:
          "Överfallet skedde inne i det låsta Sjökortsrummet på Stumholmen, dit Henrik släppte in sig med den stulna reservnyckelbrickan #04 kl. 21:11.",
      },
      window: {
        correctLabel: "Kl. 21:16 (rättsmedicinskt fönster 21:05–21:35)",
        explanation:
          "Bricka #04 öppnade rummet kl. 21:11, bordsbarografen och vibrationssensorn stannade exakt kl. 21:16, och utpassagen mot sidodörren skedde kl. 21:19.",
      },
      evidence: {
        correctLabel: "Beslaget i sjöbod #11 + NFC-DNA på bronslyktan (samt Fisktorget 21:37 & 22:30-färjan)",
        explanation:
          "Fisktorgets kamera kl. 21:37, masten vid Bryggudden kl. 21:51 och 22:30-färjan ledde direkt till sjöbod #11, där bronslyktan med Everts blod och Henriks tumavtryck/DNA samt äkta 1689-kartan säkrades.",
      },
      epilogue:
        "När morgonljuset bryter fram över Kungsholms fort, Aspö och tegelvalven på Stumholmen sitter Henrik Sandqvist häktad, på sannolika skäl misstänkt för mord och grovt bedrägeri. Det äkta 1600-talssjökortet Inloppets Karta 1689 återvänder till sin monter — och ute på fjärden går första morgonfärjan över Aspöleden utan fler lögner ombord.",
      audioUrl: "/audio/karlskrona/karlskrona-upplosning.mp3",
      audioTranscript:
        "Vårnatten lättar sakta över Stumholmen, Trossö och inloppet förbi Kungsholms fort. Nu står hela händelseförloppet klart. Under fyra veckor före vårvisningen hade konservatorn Henrik Sandqvist ensam förvarat det ovärderliga sextonhundratalssjökortet Inloppets Karta sextonhundraåttionio. Pressad av en akut skatteskuld på fyrahundratio tusen kronor sålde han originalet till en förmedlare i Hamburg för fyrahundratjugo tusen kronor och lade i stället en åldrad faksimil i glasmontren. Men klockan tjugo femtiofem granskade sjökartografen Evert Holmberg pappret under sin UV-lampa och genomskådade bluffen direkt. Bara tre minuter senare, klockan tjugo femtioåtta, plockade Henrik åt sig reservnyckelbricka nummer fyra ur nyckelskåpet i entrékorridoren — iakttagen av nattvaktmästaren. Klockan tjugoett elva låste han upp Sjökortsrummet, lyfte ned väggkonsolens tunga signallykta i gjuten brons, lindade in basen i vaxad segelduk och slog ned Evert exakt klockan tjugoett sexton, i samma ögonblick som bordsbarografen stannade. När han flydde ut genom sidodörren klockan tjugoett nitton var det omöjligt att hinna de sextonhundra metrarna över Trossö till tjugoett trettio-färjan vid Handelshamnen. I stället fångades han på hamnkameran vid Fisktorget klockan tjugoett trettiosju med den gröna karttuben under armen, på väg söderut mot sin hyrda sjöbod nummer elva vid Bryggudden. Där gömde han mordvapnet, nyckelbrickan och det äkta sjökortet innan han klev på den sena tjugotvå trettio-färjan över Aspöleden. Med beslaget i sjöbod elva och NFC-svaret på bronslyktan är fallet Signalerna i Karlskrona skärgård helt uppklart.",
    },
  },
  missFeedback:
    "Det spåret stämmer inte fullt ut — jämför klockslagen i passerloggen, Fisktorgets kamera och Aspöledens färjelogg med de faktiska gång- och färjetiderna i Karlskrona.",
  cooldownFeedback: "Ta en kort paus och stäm av bevisen innan ni försöker igen.",
  catalog: {
    status: "upcoming",
    publicationStatus: "upcoming",
    locationLabel: "Stumholmen & Trossö · Karlskrona, Blekinge",
    durationLabel: "75–105 min",
    playersLabel: "1–6 spelare",
    priceOre: 12900,
    currency: "sek",
    teaser:
      "En kylig aprilkväll på Stumholmen i Karlskrona hittas en pensionerad sjökartograf livlös i det låsta Sjökortsrummet. Ett utbytt 1600-talssjökort på 420 000 kr, en slocknad bronslykta och en missad färjeavgång över Aspöleden krossar ett noggrant planerat alibi.",
    highlights: [
      "5 misstänkta med upplästa förhör och faktakollade alibin kring Stumholmen, Trossö, Fisktorget, Aspö, Hasslö & Sturkö",
      "NFC-analys av vaxad segelduk & bronslykta, Aspöledens färjelogg, Fisktorgets kamera & 8 dolda bildledtrådar",
      "TV-upplösning i 8 steg med uppläst epilog",
    ],
    badge: "Kommande · Aktmapp 11",
    accentColor: "#1f4e5f",
    giftPlaceholder: "Trevlig deckarkväll i Karlskrona! Löser ni Signalerna i Karlskrona skärgård?",
  },
};
