import type { MysteryCase } from "./types";

export const siljan: MysteryCase = {
  id: "siljan-langbryggan",
  introVideoUrl: "/video/intros/siljan-intro.mp4",
  publicationStatus: "published",
  title: "Mysteriet vid Långbryggan i Rättvik",
  subtitle: "Ett fall ur Siljans aktarkiv",
  location: "Långbryggan, Rättvik vid Siljan",
  duration: "90–150 minuter",
  victim: "Birger Nyström, 64, konstvärderare och ordförande i Stiftelsen Siljans Kulturarv",
  disclaimer:
    "Alla personer, företag, fartyg och händelser i det här fallet är påhittade. Platserna runt Siljan — Rättvik, Långbryggan, Tällberg, Leksand och Mora — är verkliga.",
  intro:
    "Fredagskvällen den 16 oktober påträffas konstvärderaren Birger Nyström död vid ångbåtskajen allra längst ut på den 628 meter långa Långbryggan i Rättvik. Polisen utgår först från en halkolycka i höstdimman. Ni har fått den förseglade aktmapp 02. Fem personer runt Siljan hade skäl att vilja stoppa Birger — men vägarna mellan Rättvik, Tällberg, Leksand och Mora ljuger inte.",
  suspects: [
    {
      id: "astrid",
      name: "Astrid Falk",
      age: 52,
      role: "Konservator, Dalabild Restaurering AB",
      monogram: "AF",
      accent: "#2e5468",
      portrait: "/cases/siljan/suspect-astrid.jpg",
      profile:
        "Högt ansedd konservator i Rättvik som under flera år restaurerat äldre dalmåleri åt Stiftelsen Siljans Kulturarv. Metodisk, lågmäld och har tillgång till stiftelsens arkiv och båthus vid stranden.",
      claimedAlibi:
        "Säger att hon larmade sin ateljé i Rättvik 20:55, körde de 12 kilometerna till sitt fritidshus i Tällberg och var där från 21:10 hela kvällen.",
      claims: [
        { id: "astrid-tallberg", label: "Jag körde till Tällberg 20:55 och var där från 21:10 hela kvällen." },
        { id: "astrid-bryggan", label: "Jag satte aldrig min fot på Långbryggan den kvällen." },
        { id: "astrid-tavla", label: "K-42 är ett äkta 1700-talsverk — jag har aldrig tagit emot pengar för någon målning." },
      ],
      testimonyAudio: {
        url: "/audio/siljan/testimony-astrid.mp3",
        durationHint: "0:36",
        transcript:
          "Jag låste ateljén i Rättvik tjugo över, nej, fem i nio, klockan tjugo femtiofem. Det syns i larmloggen. Sedan körde jag direkt ner till huset i Tällberg och var framme tio över nio. Jag satt där resten av kvällen. Birger och jag hade arbetat ihop i flera år kring stiftelsens målningar, men nej, jag satte aldrig min fot ute på Långbryggan den kvällen. Och målningen K-42 är naturligtvis äkta. Jag har aldrig tagit emot några privata pengar för en målning.",
        voiceDirection:
          "Calm, measured conservator voice. Slight slip before correcting to 20:55. Flat denial on Långbryggan and K-42.",
      },
    },
    {
      id: "klas",
      name: "Klas Holmberg",
      age: 57,
      role: "Skeppare på M/S Siljans Stjärna, Siljans Sjöfart AB",
      monogram: "KH",
      accent: "#6e473b",
      portrait: "/cases/siljan/suspect-klas.jpg",
      profile:
        "Driver charterturer på Siljan med hemmahamn vid Rättviks brygga. Rak på sak men irriterad på stiftelsens nya bryggavgifter och noggranna kassakontroller.",
      claimedAlibi:
        "Säger att han lade till vid Rättviks brygga 20:30, låste båten 20:45 och körde direkt norrut till Mora (38 km) där han satt på Mora Gästgiveri resten av kvällen.",
      claims: [
        { id: "klas-mora", label: "Jag lämnade Rättvik 20:45 och körde rakt till Mora." },
        { id: "klas-charter", label: "Jag har inget otalt med Birger och var inte i närheten av bryggan efter 20:45." },
      ],
      testimonyAudio: {
        url: "/audio/siljan/testimony-klas.mp3",
        durationHint: "0:29",
        transcript:
          "Jag lade till vid Rättviks brygga halv nio, säkrade förtöjningarna på Siljans Stjärna och låste båten kvart i nio. Efter det satte jag mig i bilen och körde raka vägen norrut till Mora. Det är närmare fyra mil dit, så jag satt på Mora Gästgiveri resten av kvällen. Birger? Han brukade lägga sig i bryggavgifterna, men jag var inte i närheten av Långbryggan efter kvart i nio.",
        voiceDirection:
          "Gruff, practical lake skipper. Dismissive about Birger, overly certain about 20:45.",
      },
    },
    {
      id: "malin",
      name: "Malin Sjöberg",
      age: 41,
      role: "Auktionsspecialist, Dala Auktionsverk AB (Birgers brorsdotter)",
      monogram: "MS",
      accent: "#5a3d5c",
      portrait: "/cases/siljan/suspect-malin.jpg",
      profile:
        "Birgers brorsdotter och skarp auktionsspecialist i Leksand. Hon och Birger hade hamnat i en bitter arvstvist sedan Birger velat skänka sin privata konstsamling till stiftelsen.",
      claimedAlibi:
        "Säger att hon var på en kvällsvisning på Leksands Kulturhus (21 km från Rättvik) från 20:30 till efter 22:00.",
      claims: [
        { id: "malin-leksand", label: "Jag var i Leksand på kulturhuset från 20:30 till efter 22." },
      ],
      testimonyAudio: {
        url: "/audio/siljan/testimony-malin.mp3",
        durationHint: "0:27",
        transcript:
          "Ja, Birger och jag rök ihop på telefon tidigare under fredagen, det sticker jag inte under stol med. Vi såg helt olika på vad som skulle hända med hans privata samling. Men på kvällen var jag i Leksand, på kulturhusets visning från halv nio till efter tio. Det finns både gästlista och kvitton som visar det. Man kör inte fram och tillbaka till Rättvik mitt under en kvällsvisning.",
        voiceDirection:
          "Poised, sharp, candid about the argument, confident about her Leksand alibi.",
      },
    },
    {
      id: "torsten",
      name: "Torsten Lindqvist",
      age: 61,
      role: "F.d. vaktmästare och bryggvärd, Stiftelsen Siljans Kulturarv",
      monogram: "TL",
      accent: "#3f5a36",
      portrait: "/cases/siljan/suspect-torsten.jpg",
      profile:
        "Skötte båthuset och stiftelsens bryggunderhåll i tio år tills Birger sade upp honom i september efter en konflikt om renoveringsfakturor. Känner varje bräda på Långbryggan.",
      claimedAlibi:
        "Säger att han satt i sin snickeriverkstad i Tällberg hela kvällen och inte åkte någonstans.",
      claims: [
        { id: "torsten-tallberg", label: "Jag satt i verkstaden i Tällberg hela kvällen och åkte ingenstans." },
        { id: "torsten-brev", label: "Jag har inte haft någon kontakt med Birger sen jag slutade." },
      ],
      testimonyAudio: {
        url: "/audio/siljan/testimony-torsten.mp3",
        durationHint: "0:23",
        transcript:
          "Visst blev jag förbannad när Birger sa upp mig från stiftelsen i september. Jag hade skött den där bryggan och båthuset i tio år. Men jag har inte haft någon kontakt med honom sedan jag slutade, och fredagskvällen tillbringade jag i min verkstad i Tällberg med några gamla fönsterbågar. Jag åkte ingenstans den kvällen.",
        voiceDirection:
          "Weathered, bitter, defensive about the firing.",
      },
    },
    {
      id: "signe",
      name: "Signe Ekström",
      age: 36,
      role: "Kulturjournalist, Siljans Tidende (Mora)",
      monogram: "SE",
      accent: "#8a5a2b",
      portrait: "/cases/siljan/suspect-signe.jpg",
      profile:
        "Grävande kulturjournalist på den fiktiva lokaltidningen Siljans Tidende i Mora. Har länge intresserat sig för olaglig handel med äldre allmogekonst i Dalarna.",
      claimedAlibi:
        "Säger att hon satt på redaktionen i Mora (38 km bort) hela kvällen och skickade in en krönika 21:40 utan att någonsin köra till Rättvik.",
      claims: [
        { id: "signe-mora", label: "Jag satt på redaktionen i Mora hela kvällen och åkte aldrig till Rättvik." },
        { id: "signe-mote", label: "Jag hade inget möte med Birger den kvällen." },
      ],
      testimonyAudio: {
        url: "/audio/siljan/testimony-signe.mp3",
        durationHint: "0:21",
        transcript:
          "Jag satt på redaktionen på Siljans Tidende i Mora hela kvällen och skrev klart en kulturkrönika som gick in tjugo fyrtio. Birger Nyström kände jag bara som intervjuperson i kulturfrågor. Nej, jag hade inget möte inbokat med honom på fredagskvällen och jag körde aldrig ner till Rättvik.",
        voiceDirection:
          "Quick, journalistic, slightly guarded when denying the meeting.",
      },
    },
  ],
  evidence: [
    // ==================== ETAPP 1 (9 bevis) ====================
    {
      id: "brottsplatsrapport",
      title: "Brottsplatsrapport, Långbryggan",
      kind: "rapport",
      stage: 1,
      stamp: "POLIS",
      source: "Polisen Rättvik · 16 okt",
      summary: "Birger Nyström hittades 22:45 vid ångbåtskajen, 628 m ut på Siljan.",
      body:
        "Klockan 22:45 påträffades Birger Nyström livlös intill förtöjningspollaren vid ångbåtskajen allra längst ut på Långbryggan i Rättvik (628 meter från stranden). Rå höstdimma och våta plankor. Vid kroppen säkrades en sprucken digital fältdiktafon vars display stannat på 21:38, en avsliten hörnflik av ett brunt arkivkuvert märkt K-42 samt ett cirkelformat skrapmärke i plankorna intill pollaren.",
      audioSrc: "/audio/siljan/report-brottsplats.mp3",
      audioCaption: "Uppläst brottsplatsrapport (0:36)",
      transcript:
        "Brottsplatsrapport, Långbryggan i Rättvik, den sextonde oktober. Klockan tjugotvå fyrtiofem påträffas Birger Nyström livlös vid ångbåtskajen, allra längst ut på den sexhundratjugoåtta meter långa bryggan. Tunn höstdimma och fuktiga plankor. Intill den svarta förtöjningspollaren ligger en sprucken digital fältdiktafon vars tidsstämpel stannat klockan tjugoett trettioåtta, samt en avsliten hörnflik av ett brunt arkivkuvert märkt K-42. En rund skrapmarkering i träet talar för ett tungt metallföremål.",
    },
    {
      id: "obduktion",
      title: "Obduktionsprotokoll, Birger Nyström",
      kind: "obduktion",
      stage: 1,
      stamp: "RÄTTSMED",
      source: "Rättsmedicin · Preliminärt",
      summary: "Kraftigt trubbigt våld mot bakhuvudet — inte en fallolycka.",
      body:
        "Dödsorsak: svår skallskada till följd av ett enskilt, kraftigt slag mot bakhuvudet med ett tungt cirkulärt metallföremål (diameter ca 13–15 cm, exempelvis fotringen på en äldre gjutjärnslykta). Skadevinkeln utesluter fall mot plana bryggplankor. Dödstidpunkt bedöms till 21:35–21:45. I sårkanterna säkrades mikroskopiska partiklar av järnoxid och ett ovanligt vitt pigment.",
      exhibit: "document",
      audioSrc: "/audio/siljan/report-obduktion.mp3",
      audioCaption: "Uppläst obduktionsprotokoll (0:37)",
      transcript:
        "Obduktionsprotokoll gällande Birger Nyström. Dödsorsaken är en svår skallskada till följd av ett enskilt, kraftigt slag mot bakhuvudet, med ett tungt, cirkulärt metallföremål. Diametern är cirka tretton till femton centimeter, exempelvis fotringen på en äldre gjutjärnslykta. Skadevinkeln utesluter ett fall mot plana bryggplankor. Dödstidpunkten bedöms till mellan tjugoett trettiofem och tjugoett fyrtiofem. I sårkanterna säkrades mikroskopiska partiklar av järnoxid och ett ovanligt vitt pigment.",
    },
    {
      id: "rattslakare",
      title: "Rättsläkarens ljudanteckning",
      kind: "rattslakare",
      stage: 1,
      stamp: "LJUD",
      source: "Rättsläkare · Dikterat utlåtande",
      summary: "Bekräftar slag med tungt gjutjärnsföremål och vitt pigment i såret.",
      body:
        "Rättsläkaren avfärdar halkolycka. Skadebilden motsvarar den runda bottenringen på en tung gjutjärnslykta och tidsfönstret sätts till 21:35–21:45. Sårkanterna innehåller både järnoxid och spår av ett vitt färgpigment som skickats vidare för analys.",
      audioSrc: "/audio/siljan/report-rattslakare.mp3",
      audioCaption: "Rättsläkarens utlåtande (0:29)",
      transcript:
        "Rättsmedicinskt utlåtande gällande Birger Nyström. Dödsorsaken är kraftigt trubbigt våld mot bakhuvudet, helt oförenligt med ett vanligt fall mot plana bryggplankor. Skadebilden stämmer med den runda fotringen på ett tungt gjutjärnsföremål, exempelvis en äldre stormlykta. I sårkanterna säkras mikroskopiska spår av järnoxid samt en ovanlig vit pigmentblandning. Dödstidpunkten bedöms till mellan tjugoett trettiofem och tjugoett fyrtiofem.",
    },
    {
      id: "photo-bryggan",
      title: "Brottsplatsfoto, Långbryggans ångbåtskaj",
      kind: "brottsplats",
      stage: 1,
      stamp: "FOTO",
      source: "Kriminalteknik · 23:10",
      summary: "Nattfoto från Långbryggans ångbåtskaj.",
      body:
        "Fotografi taget längst ut på Långbryggan (628 m från land) i höstdimman.",
      photo: {
        src: "/cases/siljan/photo-bryggan.jpg",
        alt: "Brottsplatsfoto från Långbryggans ångbåtskaj i Rättvik nattetid",
        hiddenClues: [
          { id: "diktafon-2138", label: "En liten apparat ligger på plankorna med skärmen fortfarande tänd", x: 26, y: 74, radius: 10 },
          { id: "lykta-avtryck", label: "En liten mörk klump sitter intill pollarens högra fästbult", x: 73, y: 42, radius: 10 },
          { id: "kuvert-remsa", label: "Papprets kant är ojämnt riven och ytan bucklig av fukt", x: 75, y: 79, radius: 11 },
        ],
      },
    },
    {
      id: "karta-siljan",
      title: "Karta & verkliga restider runt Siljan",
      kind: "karta",
      stage: 1,
      stamp: "REFERENS",
      source: "Trafikdata · Riksväg 70 & Långbryggan",
      summary: "Verkliga bilavstånd mellan Rättvik, Tällberg, Leksand och Mora samt gångtid på bryggan.",
      body:
        "Långbryggan i Rättvik är 628 meter lång (byggd 1895, nyinvigd 1992 med 2 938 bryggplankor). Rask promenad ut till ångbåtskajen tar cirka 7–8 minuter enkel väg (ca 15–16 min tur och retur). Jämför alltid misstänktas alibin mot de verkliga bilrestiderna runt Siljan.",
      table: {
        headers: ["Sträcka", "Avstånd", "Normal restid", "Anmärkning"],
        rows: [
          ["Rättvik – Tällberg", "12 km", "ca 13 min (bil)", "Längs Siljans östra strand"],
          ["Tällberg – Leksand", "11 km", "ca 15 min (bil)", "Söderut mot Leksand"],
          ["Rättvik – Leksand", "21 km", "ca 19 min (bil)", "Via riksväg 70"],
          ["Rättvik – Mora", "38 km", "ca 33 min (bil)", "Norrut via riksväg 70"],
          ["Leksand – Mora", "58 km", "ca 49 min (bil)", "Via riksväg 70"],
          ["Långbryggan (enkel väg)", "628 m", "ca 8 min (till fots)", "Stranden till ångbåtskajen"],
        ],
        meta: ["Verkliga vägavstånd runt Siljan i Dalarna."],
      },
    },
    {
      id: "sms-birger",
      title: "SMS-tråd, Birger Nyström & Astrid Falk",
      kind: "sms",
      stage: 1,
      stamp: "MOBIL",
      source: "Birgers telefon · 16 okt",
      summary: "Birger konfronterade Astrid om en UV-rapport samma eftermiddag.",
      body: "Utdrag ur Birger Nyströms telefon från fredagseftermiddagen den 16 oktober.",
      smsThread: [
        {
          sender: "Birger Nyström",
          time: "17:14",
          text: "Astrid, jag fick tillbaka UV-granskningen på arkivverket i dag. Vi måste prata i enrum innan styrelsen får pappren på måndag.",
          align: "out",
        },
        {
          sender: "Astrid Falk",
          time: "17:29",
          text: "Det måste vara något missförstånd med belysningen, Birger. Jag sitter i ateljén till sent och åker sen till Tällberg.",
          align: "in",
        },
        {
          sender: "Birger Nyström",
          time: "20:52",
          text: "Jag går ut till paviljongen på Långbryggan och läser igenom mina anteckningar i lugn och ro. Kom om du vill förklara dig innan jag träffar pressen kl 22.",
          align: "out",
        },
      ],
    },
    {
      id: "vittne-strand",
      title: "Vittnesmål, nattvandrare vid Strandpromenaden",
      kind: "vittne",
      stage: 1,
      stamp: "VITTNE",
      source: "Förhörsprotokoll · 16 okt 23:20",
      summary: "Hittade Birger 22:45 och såg dörren till Siljans Båthus stå på glänt.",
      body:
        "\"Jag gick min kvällsrunda ut på Långbryggan trots dimman. Klockan 22:45 hittade jag en man liggande vid ångbåtskajen längst ut och larmade 112 direkt. När jag sprang in mot land för att möta ambulansen klockan 22:50 lade jag märke till att sidodörren på Siljans Båthus vid bryggfästet stod en springa öppen, trots att det var helt mörkt där inne.\"",
    },
    {
      id: "lab-fibrer-pending",
      title: "Labbsvar, första spåromgången (bryggräcket)",
      kind: "lab",
      stage: 1,
      stamp: "LAB",
      source: "Väntande analys",
      summary: "Fibrer säkrade från bryggräcket har skickats på analys.",
      body: "Första spåromgången från Långbryggans räcke analyseras. Svaret kommer när utredningen gått vidare.",
      lab: {
        pendingText: "Analys pågår. Labbet återkommer när fler fynd säkrats.",
        resultEvidenceId: "lab-fibrer-svar",
        unlockAfterClues: 6,
        coldTrail: true,
      },
    },
    {
      id: "lab-lykta-pending",
      title: "Labbsvar, gjutjärnslyktan i vassen",
      kind: "lab",
      stage: 1,
      stamp: "LAB",
      source: "Begärbar kriminalteknisk analys",
      summary: "En tung gjutjärnslykta hittad i vassen intill båthuset kan skickas på spåranalys.",
      body:
        "Dykare har bärgat en 3,4 kg tung gjutjärnslykta ur vassen strax intill Siljans Båthus. Handtaget och fotringen är ännu oanalyserade — skicka in den till labbet för DNA- och pigmentanalys.",
      lab: {
        pendingText: "Lykta inlämnad till kriminaltekniskt labb för blod- och pigmentanalys.",
        resultEvidenceId: "lab-lykta-svar",
        unlockAfterClues: 9,
        requestableFindingId: "lykta-sparanalys",
      },
    },

    // ==================== ETAPP 2 (9 bevis) ====================
    {
      id: "photo-cctv",
      title: "Övervakningskamera, Strandpromenaden",
      kind: "cctv",
      stage: 2,
      stamp: "CCTV",
      source: "Kamera 02 · Bryggfästet",
      summary: "En gestalt i ljus regnkappa går ut på Långbryggan 21:29 och återvänder 21:46.",
      body:
        "Stillbild från kamera 02 vid Långbryggans landfäste. Samma gestalt i ljus regnkappa med axelväska registrerades på väg tillbaka in mot land 21:46:08 — exakt 17 minuter senare (628 m ut + 628 m tillbaka i rask takt).",
      photo: {
        src: "/cases/siljan/photo-cctv.jpg",
        alt: "Infraröd övervakningsbild från Strandpromenaden vid Långbryggan 21:29",
        hiddenClues: [
          { id: "cctv-tid-2129", label: "Kameran visar datumet 16 OKT och klockslaget på samma rad", x: 13, y: 7, radius: 10 },
          { id: "cctv-regnkappa", label: "Personen går nära det högra räcket och bär något mörkt vid sidan", x: 60, y: 37, radius: 10 },
          { id: "siljan-pensel-vit", label: "En pensel med ljusa borst ligger bland löven", x: 18, y: 82, radius: 7 },
          { id: "siljan-farg-racke", label: "En ljus färgfläck syns på det närmaste räcket", x: 59, y: 81, radius: 6 },
        ],
      },
    },
    {
      id: "passerlogg-bathus",
      title: "Passerlogg, Siljans Båthus",
      kind: "logg",
      stage: 2,
      stamp: "LOGG",
      source: "Elektroniskt låssystem · 16 okt",
      summary: "Reservbricka #04 (utkvitterad av Astrid Falk) öppnade båthuset 21:26.",
      body:
        "Siljans Båthus vid Långbryggans fäste har elektroniskt bricklås. Loggen visar att nyckelbricka #04 — stiftelsens reservbricka utkvitterad av Astrid Falk för transport av konstlådor — användes både före och efter mordminuten 21:38.",
      table: {
        headers: ["Tid", "Dörr", "Bricka", "Registrerad innehavare"],
        rows: [
          ["16:12", "Sidodörr båthus", "Bricka #01", "Birger Nyström (ordförande)"],
          ["16:40", "Sidodörr båthus", "Bricka #01", "Birger Nyström (låsning)"],
          ["21:26", "Sidodörr båthus", "Bricka #04", "Astrid Falk (reservbricka)"],
          ["21:49", "Sidodörr båthus", "Bricka #04", "Astrid Falk (ej helt reglad)"],
        ],
        meta: ["Torsten Lindqvists bricka #02 spärrades den 18 september."],
      },
    },
    {
      id: "kvitto-klas",
      title: "Kvitton, Klas Holmberg (Rättvik & Mora)",
      kind: "kvitto",
      stage: 2,
      exhibit: "receipt",
      stamp: "KVITTO",
      source: "Kortutdrag · 16 okt",
      summary: "Tankade i Rättvik 21:08 — men betalade i Mora 21:43 (38 km / 33 min bort).",
      body:
        "Två kortköp på Klas Holmbergs betalkort: 1) Rättviks Vägservice kl. 21:08 (diesel 680 kr). 2) Mora Gästgiveri, Mora, kl. 21:43 (varmrätt & lättöl 245 kr). Avståndet Rättvik–Mora är 38 km (ca 33 min körning). Klas lämnade alltså Rättvik 23 minuter senare än han påstod — men kan omöjligt ha varit på Långbryggan 21:38.",
    },
    {
      id: "kvitto-malin",
      title: "Gästlista & kvitto, Leksands Kulturhus",
      kind: "kvitto",
      stage: 2,
      exhibit: "receipt",
      stamp: "KVITTO",
      source: "Leksands Kulturhus · 16 okt",
      summary: "Malin Sjöberg checkade in 20:28 och betalade i Leksand 21:44.",
      body:
        "Incheckningslista och kortkvitto från kvällsvisningen på Leksands Kulturhus (21 km / ca 19 min bilresa från Rättvik): Malin Sjöberg registrerades 20:28, höll introduktion om allmogekonst 21:30 enligt värdinnan och betalade i garderoben kl. 21:44.",
    },
    {
      id: "kvitto-torsten",
      title: "Vägkamerabild & kortköp, Torsten Lindqvist",
      kind: "kvitto",
      stage: 2,
      exhibit: "receipt",
      stamp: "KVITTO",
      source: "Tällberg & Leksand · 16 okt",
      summary: "Passerade Tällberg 21:18 och handlade i Leksand 21:36.",
      body:
        "Torsten ljög om att han stannade i verkstaden hela kvällen: hans skåpbil fångades av en trafikräknare på väg söderut genom Tällberg 21:18 och hans kort användes vid självbetjäningsautomaten på Leksands Kvällsbygg kl. 21:36 (21 km / ca 19 min från Rättvik) — två minuter före mordet.",
    },
    {
      id: "parkering-signe",
      title: "Redaktionslogg Mora & parkeringsbiljett Rättvik",
      kind: "kvitto",
      stage: 2,
      exhibit: "receipt",
      stamp: "KVITTO",
      source: "Siljans Tidende & Rättvik P-zon",
      summary: "Signe var i Mora 21:19 och anlände i Rättvik först 21:55.",
      body:
        "Signe Ekströms kort betalade kaffe vid Mora Kafferosteri 21:19 och hon loggade ut från redaktionen i Mora 21:22 (38 km / ca 33 min norr om Rättvik). Kl. 21:55 löste hennes bil parkeringsbiljett vid Rättviks Strandpromenad — 17 minuter efter att Birgers diktafon stannat 21:38.",
    },
    {
      id: "brev-torsten",
      title: "Hätskt brev från Torsten Lindqvist",
      kind: "brev",
      stage: 2,
      exhibit: "document",
      stamp: "BESLAG",
      source: "Birgers skrivbord · 24 sep",
      summary: "Torsten skrev ett argt brev efter uppsägningen i september.",
      body:
        "Handskrivet brev daterat 24 september, funnet i Birgers skrivbordslåda: \"Du tror att du äger hela Långbryggan, Birger. Tio års slit och du kastar ut mig för en faktura som du själv godkände i våras. Vi är inte klara med varandra. / Torsten\".",
    },
    {
      id: "charter-logg",
      title: "Kassabok, M/S Siljans Stjärna",
      kind: "logg",
      stage: 2,
      stamp: "BESLAG",
      source: "Kajutan på M/S Siljans Stjärna",
      summary: "Oredovisade kontantintäkter förklarar varför Klas dröjde sig kvar till 21:08.",
      body:
        "En handskriven sidoanteckning i skepparens kajuta visar kontantbetalda höstcharterturer som aldrig bokförts mot stiftelsens bryggavgift. Klas stannade ombord till efter 21:00 för att gömma kassaboken — därav den försenade avfärden mot Mora.",
      table: {
        headers: ["Datum", "Tur", "Kontant", "Rapporterad till stiftelsen"],
        rows: [
          ["2 okt", "Sällskap 18 pers", "4 500 kr", "Ej redovisad"],
          ["9 okt", "Sällskap 22 pers", "5 500 kr", "Ej redovisad"],
          ["16 okt", "Kvällstur Siljan", "3 800 kr", "Ej redovisad"],
        ],
      },
    },
    {
      id: "atelje-larm",
      title: "Larmlogg, Dalabild Restaurering AB",
      kind: "logg",
      stage: 2,
      stamp: "LOGG",
      source: "Larmcentralen · Rättvik",
      summary: "Astrid slog på ateljélarmet 20:55 — men åkte inte till Tällberg.",
      body:
        "Ateljéns larm i centrala Rättvik (bara 900 meter från Långbryggans fäste) aktiverades av Astrid Falk klockan 20:55. Inga fler händelser under natten.",
      table: {
        headers: ["Tid", "Händelse", "Kod", "Plats"],
        rows: [
          ["08:14", "Avlarmning", "Kod 01 (Astrid Falk)", "Dalabild Restaurering, Rättvik"],
          ["20:55", "Tillkoppling (nattlarm)", "Kod 01 (Astrid Falk)", "Dalabild Restaurering, Rättvik"],
        ],
      },
    },

    // ==================== ETAPP 3 (8 bevis) ====================
    {
      id: "arkivblad-fragment",
      title: "Sönderrivna arkivblad från Birgers portfölj",
      kind: "anteckning",
      stage: 3,
      stamp: "FRAGMENT",
      source: "Uppdelat mellan utredarna",
      summary: "Fyra lösa blad ur Birgers arkivgenomgång om ett utbytt dalmåleri.",
      body:
        "Birgers egna granskningsblad var spridda i hans axelväska. Lägg ihop varje utredares del för att se hela bilden.",
      fragments: [
        {
          id: "frag-arkiv-1",
          label: "Blad 1 av 4",
          body: "Stiftelsens inventering, 14 okt: Verket katalognummer K-42 (\"Vinterbröllop vid Siljan\", daterat 1784) kom tillbaka från konservering i augusti.",
        },
        {
          id: "frag-arkiv-2",
          label: "Blad 2 av 4",
          body: "Baksidans gamla lackstämpel saknar krackelering och luktar svagt av färsk linolja. Duken är spänd med nyare nubb än i protokollet från 2019.",
        },
        {
          id: "frag-arkiv-3",
          label: "Blad 3 av 4",
          body: "UV-test 365 nm den 15 okt gav kraftig vit fluorescens i kurbitsblomman — tydligt utslag för titandioxid (TiO2), ett pigment som inte fanns före 1920-talet.",
        },
        {
          id: "frag-arkiv-4",
          label: "Blad 4 av 4",
          body: "Konservator: Dalabild Restaurering AB (Astrid Falk). Spårat försäljningsrykte via en förmedlare i Uppsala — måste stämma av med Signe Ekström fredag kl 22:00.",
        },
      ],
    },
    {
      id: "exhibit-uv-rapport",
      title: "Beslag, UV-kontroll av katalognummer K-42",
      kind: "exhibit",
      stage: 3,
      exhibit: "document",
      stamp: "BESLAG",
      source: "Birgers portfölj · 15 okt",
      summary: "UV-fotot avslöjar modernt vitt pigment (TiO2) i ett påstått 1700-talsverk.",
      body:
        "Birger Nyströms egen UV-granskning av målningen K-42 visar stark vit fluorescens i kurbitsblomman — ett otvetydigt bevis på att tavlan som hänger i stiftelsens arkiv är en modern kopia.",
      photo: {
        src: "/cases/siljan/exhibit-uv-rapport.jpg",
        alt: "UV-kontrollblad för katalognummer K-42 bredvid belyst kurbitsmålning",
        hiddenClues: [
          { id: "uv-titandioxid", label: "Bara en del av blomman lyser upp, resten förblir mörk", x: 67, y: 58, radius: 10 },
        ],
      },
    },
    {
      id: "urklipp-stiftelsen",
      title: "Arkivurklipp, Siljans Tidende",
      kind: "urklipp",
      stage: 3,
      exhibit: "document",
      stamp: "ARKIV",
      source: "Siljans Tidende · Fiktiv lokaltidning",
      summary: "Notis om att Dalabild Restaurering fick uppdraget att restaurera K-42.",
      body:
        "Tidningsnotis från maj månad: \"Stiftelsen Siljans Kulturarv lämnar nu över klenoden 'Vinterbröllop vid Siljan' (kat. K-42) för varsam rengöring hos konservator Astrid Falk på Dalabild Restaurering AB i Rättvik. Verket beräknas återlämnas till sensommaren.\"",
    },
    {
      id: "katalog-register",
      title: "Konstregister, Stiftelsen Siljans Kulturarv",
      kind: "register",
      stage: 3,
      stamp: "REGISTER",
      source: "Stiftelsens arkiv · Rättvik",
      summary: "Endast Astrid Falk hade tillgång till K-42 under sommaren.",
      body: "Utdrag ur stiftelsens utlånings- och konserveringsliggare.",
      table: {
        headers: ["Kat.nr", "Verk", "Utlämnad", "Återlämnad", "Ansvarig"],
        rows: [
          ["K-39", "Dalahäst & krans (1812)", "12 mar", "28 apr", "Astrid Falk"],
          ["K-41", "Kyrkbåt vid Rättvik (1798)", "Ej utlånad", "I arkiv", "—"],
          ["K-42", "Vinterbröllop vid Siljan (1784)", "19 maj", "11 aug", "Astrid Falk"],
          ["K-44", "Bröllopsfölje, Leksand (1824)", "Ej utlånad", "I arkiv", "—"],
        ],
      },
    },
    {
      id: "sms-signe",
      title: "SMS-tråd, Signe Ekström & Birger",
      kind: "sms",
      stage: 3,
      stamp: "MOBIL",
      source: "Signes telefon · 16 okt",
      summary: "Avslöjar att Signe bokat ett hemligt möte kl. 22:00 vid Strandpromenaden.",
      body: "SMS-växling mellan kulturjournalisten Signe Ekström och Birger Nyström på fredagskvällen.",
      smsThread: [
        {
          sender: "Birger Nyström",
          time: "19:40",
          text: "Signe, jag har bevisen nu. Ett av våra 1700-talsverk är utbytt. Kan du komma ner till Rättvik vid 22? Strandpromenaden.",
          align: "in",
        },
        {
          sender: "Signe Ekström",
          time: "19:46",
          text: "Lämnar redaktionen i Mora strax efter 21:20 så är jag framme strax före 22. Håll kuvertet i säkerhet.",
          align: "out",
        },
        {
          sender: "Signe Ekström",
          time: "21:56",
          text: "Birger? Jag står vid Strandpromenaden nu, du svarar inte. Är allt okej?",
          align: "out",
        },
      ],
    },
    {
      id: "testamente-utkast",
      title: "Utkast till testamente, Birger Nyström",
      kind: "brev",
      stage: 3,
      exhibit: "document",
      stamp: "ARKIV",
      source: "Juristbyrån · Kopia",
      summary: "Förklarar bråket mellan Birger och brorsdottern Malin Sjöberg.",
      body:
        "Oundertecknat utkast daterat 10 oktober där Birger föreslår att hans privata dalmålningssamling ska tillfalla Stiftelsen Siljans Kulturarv i stället för hans närmaste släkting Malin Sjöberg. Förklarar fredagens hätska telefonsamtal, men rubbar inte Malins alibi i Leksand.",
    },
    {
      id: "photo-bathus",
      title: "Brottsplatsfoto, insidan av Siljans Båthus",
      kind: "foto",
      stage: 3,
      stamp: "FOTO",
      source: "Kriminalteknik · 17 okt 00:15",
      summary: "En tom krok på väggen och våta fotspår på trägolvet.",
      body:
        "Fotografi från insidan av Siljans Båthus vid Långbryggans fäste.",
      photo: {
        src: "/cases/siljan/photo-bathus.jpg",
        alt: "Insidan av Siljans Båthus",
        hiddenClues: [
          { id: "saknad-lykta", label: "Kroken sitter kvar, men det som hängt där har lämnat en ljusare kontur", x: 59, y: 44, radius: 11 },
        ],
      },
    },
    {
      id: "mastlogg-siljan",
      title: "Basstationslogg, mobilmaster runt Siljan",
      kind: "logg",
      stage: 3,
      stamp: "TEKNIK",
      source: "Teleoperatör · Domstolsbeslut",
      summary: "Astrids mobil kopplar upp mot Rättvik Strand 21:36 och 21:41 — inte Tällberg!",
      body:
        "Uppkopplingar för de fem misstänktas mobiltelefoner fredagskvällen den 16 oktober. Masten Rättvik Strand täcker Strandpromenaden, båthuset och Långbryggan, men når inte till Tällberg (12 km söderut).",
      table: {
        headers: ["Person", "Tid", "Basstation", "Avstånd till Långbryggan"],
        rows: [
          ["Astrid Falk", "21:36", "Rättvik Strand", "0 km (vid bryggan)"],
          ["Astrid Falk", "21:41", "Rättvik Strand", "0 km (vid bryggan)"],
          ["Torsten Lindqvist", "21:36", "Leksand Centrum", "21 km (ca 19 min)"],
          ["Malin Sjöberg", "21:39", "Leksand Kulturhus", "21 km (ca 19 min)"],
          ["Klas Holmberg", "21:42", "Mora Centrum", "38 km (ca 33 min)"],
          ["Signe Ekström", "21:21 → 21:54", "Mora → Rättvik Strand", "Anlände 16 min efter dådet"],
        ],
      },
    },

    // ==================== ETAPP 4 (6 bevis) ====================
    {
      id: "bank-proveniens",
      title: "Kontoutdrag & förmedlingsavräkning, Nordisk Proveniens HB",
      kind: "bank",
      stage: 4,
      stamp: "BANK",
      source: "Ekobrottsutdrag · Uppsala/Rättvik",
      summary: "Två delutbetalningar till Astrid Falk summerar till 64 000 kr.",
      body:
        "Förmedlingsbolaget Nordisk Proveniens HB i Uppsala betalade ut två poster till Astrid Falks privata konto under hösten med referensen \"K-42 förmedling\".",
      table: {
        headers: ["Datum", "Avsändare", "Mottagare", "Referens", "Belopp"],
        rows: [
          ["14 aug", "Nordisk Proveniens HB", "Astrid Falk (privat)", "K-42 förmedling del 1", "38 000 kr"],
          ["2 okt", "Nordisk Proveniens HB", "Astrid Falk (privat)", "K-42 förmedling del 2", "26 000 kr"],
        ],
        meta: ["Sammanlagd utbetalning: 38 000 + 26 000 = 64 000 kr."],
      },
      fragments: [
        {
          id: "frag-bank-1",
          label: "Avräkning 14 aug",
          body: "Nordisk Proveniens HB (Uppsala) utbetalar 38 000 kr till Astrid Falks privatkonto, referens: K-42 förmedling del 1.",
        },
        {
          id: "frag-bank-2",
          label: "Avräkning 2 okt",
          body: "Slutlikvid från Nordisk Proveniens HB: 26 000 kr till samma privatkonto, referens: K-42 förmedling del 2.",
        },
      ],
    },
    {
      id: "exhibit-anteckning",
      title: "Beslag, Birgers fuktskadade fickanteckningsbok",
      kind: "exhibit",
      stage: 4,
      exhibit: "note",
      stamp: "BESLAG",
      source: "Birgers rockficka",
      summary: "Birger hade ringat in totalsumman från Nordisk Proveniens HB.",
      body:
        "Uppslag ur Birger Nyströms fickanteckningsbok från den 15 oktober. De två utbetalningarna och totalsumman är inringade i rött.",
      photo: {
        src: "/cases/siljan/exhibit-anteckning.jpg",
        alt: "Birgers fuktskadade anteckningsbok med inringad summa 64 000 kr",
        hiddenClues: [
          { id: "summa-64000", label: "Ovanför totalsumman står två delbelopp, och en anteckning längst ner", x: 69, y: 66, radius: 11 },
        ],
      },
    },
    {
      id: "inventering-bathus",
      title: "Inventarielista, Siljans Båthus",
      kind: "register",
      stage: 4,
      stamp: "INVENTARIE",
      source: "Stiftelsen Siljans Kulturarv",
      summary: "Gjutjärnslykta #2 (3,4 kg, fotring 14 cm) saknas sedan den 16 oktober.",
      body: "Kontroll av utrustningen på väggkrokarna i Siljans Båthus morgonen efter mordet.",
      table: {
        headers: ["Krok", "Föremål", "Vikt / mått", "Status 17 okt"],
        rows: [
          ["Krok 1", "Förtöjningstross (hampa)", "4,2 kg", "På plats"],
          ["Krok 2", "Gjutjärnslykta #2 (stormlykta)", "3,4 kg · fotring 14 cm", "SAKNAS"],
          ["Krok 3", "Livboj, klassisk vit", "2,8 kg", "På plats"],
        ],
      },
    },
    {
      id: "fargprov-atelje",
      title: "Pigmentbeslag, Dalabild Restaurering AB",
      kind: "rapport",
      stage: 4,
      stamp: "BESLAG",
      source: "Husrannsakan · 17 okt",
      summary: "Astrids egen vitblandning (titandioxid + zinkvitt + linolja) hittas i ateljén.",
      body:
        "Vid husrannsakan i Astrid Falks ateljé säkrades en specialblandad vit oljefärg (titandioxid TiO2, zinkvitt och kallpressad linolja) samt en ljus regnkappa som fortfarande var fuktig i fållen. Blandningen har en unik kemisk profil som jämförts med både målningen K-42 och fynden på mordvapnet.",
    },
    {
      id: "vittne-kiosk",
      title: "Vittnesmål, hundägare vid Strandpromenaden",
      kind: "vittne",
      stage: 4,
      stamp: "VITTNE",
      source: "Kompletterande förhör · 17 okt",
      summary: "Såg en kvinna i ljus regnkappa skynda från Långbryggan mot båthuset 21:47.",
      body:
        "\"Jag rastade hunden vid Strandpromenaden strax före kvart i tio. Klockan var 21:47 när en kvinna i ljus regnkappa med huva och axelväska kom skyndande in från Långbryggan. Hon vek av direkt ner mot det mörka båthuset och såg inte åt mitt håll.\"",
    },
    {
      id: "tidtabell-batar",
      title: "Bryggjournal & båttrafik, Rättvik",
      kind: "tidtabell",
      stage: 4,
      stamp: "JOURNAL",
      source: "Rättviks bryggvakt · 16 okt",
      summary: "Inga fartyg lade till eller avgick efter 20:30 den 16 oktober.",
      body:
        "Hösten innebär gles trafik på Siljan. Sista fartyget vid Långbryggan var charterbåten M/S Siljans Stjärna som lade till 20:30. Ingen annan båt anlöpte ångbåtskajen under kvällen.",
      table: {
        headers: ["Tid", "Fartyg", "Händelse", "Kaj"],
        rows: [
          ["17:00", "M/S Siljans Stjärna", "Avgång kvällscharter", "Ångbåtskajen"],
          ["20:30", "M/S Siljans Stjärna", "Ankomst & förtöjning", "Ångbåtskajen"],
          ["20:30–24:00", "Övrig trafik", "Ingen båttrafik", "Stängd"],
        ],
      },
    },

    // ==================== LABBSVAR (STAGE 9) ====================
    {
      id: "lab-fibrer-svar",
      title: "Labbsvar, ullfibrer från bryggräcket",
      kind: "lab",
      stage: 9,
      stamp: "LAB",
      source: "Första spåromgången",
      summary: "Kallt spår — vanliga mörka ullfibrer utan individuell matchning.",
      body:
        "Ullfibrerna från Långbryggans räcke kommer från en vanlig fabriksstickad mörk ylletröja. Ingen DNA-profil kunde utvinnas och fibrerna kan inte knytas till någon enskild person. Spåret är kallt.",
    },
    {
      id: "lab-lykta-svar",
      title: "Labbsvar, gjutjärnslyktan från vassen",
      kind: "lab",
      stage: 9,
      stamp: "LAB",
      source: "Kriminaltekniskt labb · Avgörande",
      summary: "Birgers blod på fotringen och Astrids unika TiO2-pigment på handtaget.",
      body:
        "Den 3,4 kg tunga gjutjärnslyktan (#2 från Siljans Båthus) som bärgades ur vassen bär spår av Birger Nyströms blod längs den 14 cm breda fotringen — exakt matchning mot obduktionens skadebild. På handtaget säkrades dessutom mikroskopiska rester av exakt samma specialblandade titandioxid- och linoljefärg som påträffades i Astrid Falks ateljé och på den förfalskade kopian av K-42.",
    },
  ],
  testimonies: [
    {
      id: "astrid-tallberg-sprackt",
      suspectId: "astrid",
      title: "Astrid var aldrig i Tällberg 21:38",
      body:
        "När larmloggen från 20:55 läggs bredvid basstationsloggen från Rättvik Strand (21:36 och 21:41) stelnar Astrid. \"Masten kanske når över sjön...\" — men Tällberg ligger 12 kilometer söderut och täcks av en helt annan mast.",
      timelineEventId: "t-astrid-mast",
    },
    {
      id: "astrid-bryggan-sprackt",
      suspectId: "astrid",
      title: "Passerbricka #04 och kameran binder Astrid till bryggan",
      body:
        "Inför passerloggen från Siljans Båthus (21:26 och 21:49) och kamerabilden på den ljusa regnkappan 21:29 tystnar Astrid länge. \"Jag hämtade bara ett fuktskadat verk i båthuset. Jag gick inte ända ut till ångbåtskajen.\"",
      timelineEventId: "t-astrid-cctv",
    },
    {
      id: "astrid-tavla-sprackt",
      suspectId: "astrid",
      title: "64 000 kr och UV-rapporten spräcker förnekandet",
      body:
        "När UV-rapporten på K-42 (titandioxid från 1900-talet) och kontoutdraget på 64 000 kr från Nordisk Proveniens HB läggs fram vägrar Astrid svara utan sin advokat.",
      timelineEventId: "t-bank-64000",
    },
    {
      id: "klas-mora-sprackt",
      suspectId: "klas",
      title: "Klas ljög om 20:45 — men frias av Mora-kvittot",
      body:
        "Klas erkänner motvilligt att han tankade i Rättvik 21:08 innan han körde de 38 kilometerna till Mora (ca 33 min). Kortkvittot från Mora Gästgiveri 21:43 visar att han inte kan ha varit ute på Långbryggan 21:38.",
      timelineEventId: "t-klas-mora",
    },
    {
      id: "klas-charter-erkannande",
      suspectId: "klas",
      title: "Klas erkänner den oredovisade charterkassan",
      body:
        "Inför kassaboken medger Klas att han smusslat undan kontanter från höstchartern för att slippa stiftelsens avgifter. \"Det var därför jag ljög om tiden. Men jag dödade inte Birger.\"",
      timelineEventId: "t-klas-tankning",
    },
    {
      id: "malin-leksand-haller",
      suspectId: "malin",
      title: "Malins alibi i Leksand håller",
      body:
        "Gästlistan och kvittot från Leksands Kulturhus 21:44 bekräftar att Malin Sjöberg befann sig 21 km (ca 19 min) bort under mordminuten 21:38. Arvstvisten var verklig, men hon kan avföras.",
      timelineEventId: "t-malin-leksand",
    },
    {
      id: "torsten-tallberg-sprackt",
      suspectId: "torsten",
      title: "Torsten körde till Leksand — friad 21:36",
      body:
        "Torsten suckar inför vägkameran i Tällberg 21:18 och kortköpet i Leksand 21:36. \"Jag ville inte bli indragen. Jag åkte och hämtade virke i Leksand.\" Två minuter före dådet var han 21 km från Rättvik.",
      timelineEventId: "t-torsten-leksand",
    },
    {
      id: "torsten-brev-erkannande",
      suspectId: "torsten",
      title: "Torsten medger det hätska brevet",
      body:
        "\"Ja, jag skrev det där brevet i ilska i september. Men jag rörde aldrig gubben, och min passerbricka till båthuset spärrades för en månad sedan.\"",
    },
    {
      id: "signe-mora-sprackt",
      suspectId: "signe",
      title: "Signe körde från Mora 21:22 och kom fram 21:55",
      body:
        "Signe medger att hon lämnade Mora 21:22 (38 km / ca 33 min) och parkerade i Rättvik 21:55 — 17 minuter efter att diktafonen stannade. \"Jag fick kalla fötter när jag hörde om mordet.\"",
      timelineEventId: "t-signe-rattvik",
    },
    {
      id: "signe-mote-erkannande",
      suspectId: "signe",
      title: "Signe avslöjar Birgers förfalskningsbevis",
      body:
        "Inför SMS-tråden berättar Signe sanningen: Birger skulle lämna över bevis kl. 22:00 om att ett av stiftelsens 1700-talsverk bytts ut mot en kopia. När han inte svarade 21:56 vände hon hem.",
    },
  ],
  interrogations: [
    {
      id: "forhor-astrid-tallberg",
      suspectId: "astrid",
      claimId: "astrid-tallberg",
      evidenceIds: ["atelje-larm", "mastlogg-siljan"],
      testimonyId: "astrid-tallberg-sprackt",
      success: "Ateljélarmet 20:55 och basstationen Rättvik Strand 21:36 & 21:41 krossar Tällbergs-alibit.",
    },
    {
      id: "forhor-astrid-bryggan",
      suspectId: "astrid",
      claimId: "astrid-bryggan",
      evidenceIds: ["passerlogg-bathus", "photo-cctv"],
      testimonyId: "astrid-bryggan-sprackt",
      success: "Passerbricka #04 i båthuset 21:26 och CCTV-bilden 21:29 placerar Astrid vid Långbryggan.",
    },
    {
      id: "forhor-astrid-tavla",
      suspectId: "astrid",
      claimId: "astrid-tavla",
      evidenceIds: ["exhibit-uv-rapport", "bank-proveniens"],
      testimonyId: "astrid-tavla-sprackt",
      success: "UV-rapporten (TiO2) och de 64 000 kronorna från Nordisk Proveniens HB avslöjar förfalskningen av K-42.",
    },
    {
      id: "forhor-klas-mora",
      suspectId: "klas",
      claimId: "klas-mora",
      evidenceIds: ["kvitto-klas", "karta-siljan"],
      testimonyId: "klas-mora-sprackt",
      success: "Klas tankade i Rättvik 21:08 men betalade i Mora 21:43 (38 km / 33 min) — han frias från 21:38.",
    },
    {
      id: "forhor-klas-charter",
      suspectId: "klas",
      claimId: "klas-charter",
      evidenceIds: ["charter-logg", "kvitto-klas"],
      testimonyId: "klas-charter-erkannande",
      success: "Kassaboken avslöjar varför Klas dröjde sig kvar — oredovisad charterkassa, inte mord.",
    },
    {
      id: "forhor-malin-leksand",
      suspectId: "malin",
      claimId: "malin-leksand",
      evidenceIds: ["kvitto-malin"],
      testimonyId: "malin-leksand-haller",
      success: "Kvittot från Leksands Kulturhus 21:44 bekräftar att Malin Sjöbergs alibi håller.",
    },
    {
      id: "forhor-torsten-tallberg",
      suspectId: "torsten",
      claimId: "torsten-tallberg",
      evidenceIds: ["kvitto-torsten", "karta-siljan"],
      testimonyId: "torsten-tallberg-sprackt",
      success: "Torsten körde från Tällberg 21:18 och betalade i Leksand 21:36 — 21 km från brottsplatsen.",
    },
    {
      id: "forhor-torsten-brev",
      suspectId: "torsten",
      claimId: "torsten-brev",
      evidenceIds: ["brev-torsten"],
      testimonyId: "torsten-brev-erkannande",
      success: "Torsten erkänner hotbrevet från september, men hans bricka var spärrad och han var i Leksand 21:36.",
    },
    {
      id: "forhor-signe-mora",
      suspectId: "signe",
      claimId: "signe-mora",
      evidenceIds: ["parkering-signe", "karta-siljan"],
      testimonyId: "signe-mora-sprackt",
      success: "Signe lämnade Mora 21:22 och parkerade i Rättvik 21:55 — 17 minuter efter dådet.",
    },
    {
      id: "forhor-signe-mote",
      suspectId: "signe",
      claimId: "signe-mote",
      evidenceIds: ["sms-signe"],
      testimonyId: "signe-mote-erkannande",
      success: "SMS-tråden avslöjar 22:00-mötet om det utbytta 1700-talsverket.",
    },
  ],
  timeline: [
    {
      id: "t-bank-64000",
      time: "14 aug / 2 okt",
      title: "64 000 kr från Nordisk Proveniens HB",
      detail: "Två delutbetalningar (38 000 + 26 000 kr) går till Astrid Falk med referens K-42.",
      unlockedBy: { type: "evidence", id: "bank-proveniens" },
    },
    {
      id: "t-birger-sms",
      time: "20:52",
      title: "Birger sms:ar Astrid från stranden",
      detail: "Birger skriver att han går ut på Långbryggan innan mötet med pressen kl 22.",
      unlockedBy: { type: "evidence", id: "sms-birger" },
    },
    {
      id: "t-astrid-larm",
      time: "20:55",
      title: "Astrid larmar ateljén i Rättvik",
      detail: "Dalabild Restaurering AB larmas — bara 900 meter från Långbryggans fäste.",
      unlockedBy: { type: "evidence", id: "atelje-larm" },
    },
    {
      id: "t-klas-tankning",
      time: "21:08",
      title: "Klas tankar i Rättvik",
      detail: "Klas Holmberg tankar på Rättviks Vägservice och kör sedan norrut mot Mora (38 km).",
      unlockedBy: { type: "evidence", id: "kvitto-klas" },
    },
    {
      id: "t-torsten-tallberg",
      time: "21:18",
      title: "Torstens bil passerar Tällberg söderut",
      detail: "På väg mot Leksand (11 km från Tällberg).",
      unlockedBy: { type: "evidence", id: "kvitto-torsten" },
    },
    {
      id: "t-astrid-bathus",
      time: "21:26",
      title: "Bricka #04 öppnar Siljans Båthus",
      detail: "Astrid Falks reservbricka låser upp båthuset där gjutjärnslykta #2 hängde.",
      unlockedBy: { type: "evidence", id: "passerlogg-bathus" },
    },
    {
      id: "t-astrid-cctv",
      time: "21:29",
      title: "Ljus regnkappa går ut på Långbryggan",
      detail: "Kamera 02 fångar gestalten på väg ut längs den 628 meter långa bryggan (~8 min gångtid).",
      unlockedBy: { type: "evidence", id: "photo-cctv" },
    },
    {
      id: "t-torsten-leksand",
      time: "21:36",
      title: "Torsten handlar i Leksand",
      detail: "Kortköp på Leksands Kvällsbygg (21 km / ~19 min från Rättvik).",
      unlockedBy: { type: "testimony", id: "torsten-tallberg-sprackt" },
    },
    {
      id: "t-astrid-mast",
      time: "21:36 & 21:41",
      title: "Astrids mobil på Rättvik Strand-masten",
      detail: "Uppkopplad direkt vid bryggan — inte i Tällberg 12 km bort.",
      unlockedBy: { type: "evidence", id: "mastlogg-siljan" },
    },
    {
      id: "t-dodsminut",
      time: "21:38",
      title: "Birgers diktafon stannar 21:38",
      detail: "Överfallet med gjutjärnslyktan sker längst ut vid ångbåtskajen.",
      unlockedBy: { type: "evidence", id: "brottsplatsrapport" },
    },
    {
      id: "t-klas-mora",
      time: "21:43",
      title: "Klas betalar i Mora",
      detail: "Mora Gästgiveri, 38 km (~33 min) norr om Rättvik.",
      unlockedBy: { type: "testimony", id: "klas-mora-sprackt" },
    },
    {
      id: "t-malin-leksand",
      time: "21:44",
      title: "Malin betalar i Leksand",
      detail: "Leksands Kulturhus, 21 km (~19 min) från Rättvik.",
      unlockedBy: { type: "testimony", id: "malin-leksand-haller" },
    },
    {
      id: "t-astrid-retur",
      time: "21:46–21:49",
      title: "Retur från bryggan och båthuset",
      detail: "Gestalten passerar kameran 21:46, ses av hundägaren 21:47 och låser båthuset 21:49.",
      unlockedBy: { type: "evidence", id: "vittne-kiosk" },
    },
    {
      id: "t-signe-rattvik",
      time: "21:55",
      title: "Signe parkerar i Rättvik",
      detail: "Anländer från Mora 17 minuter efter dådet och får inget svar från Birger.",
      unlockedBy: { type: "testimony", id: "signe-mora-sprackt" },
    },
  ],
  stages: [
    {
      id: "etapp-1",
      number: 1,
      introAudioUrl: "/audio/siljan/intro-etapp-1.mp3",
      introAudioTranscript:
        "Aktmapp två. Etapp ett. Fyndplatsen vid ångbåtskajen. En rå oktoberkväll hittas konstvärderaren Birger Nyström död allra längst ut på den sexhundratjugoåtta meter långa Långbryggan i Rättvik. Polisen misstänkte först en halkolycka i dimman, men spåren på de våta plankorna berättar något helt annat. Granska fynden och fastställ exakt när kvällen tog slut för Birger.",
      kind: "deduction",
      title: "Etapp 1 · Fyndplatsen vid ångbåtskajen",
      prompt:
        "När avbröts Birger Nyströms sista inspelning ute på Långbryggan? Skriv det klockslag ni kan belägga.",
      placeholder: "Er slutsats (t.ex. 21:00)",
      answers: ["21:38", "2138", "21.38", "diktafonen stannade 21:38"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { anyEvidenceIds: ["obduktion", "rattslakare", "photo-bryggan"], minUnlockedEvidence: 4 },
        { evidenceIds: ["brottsplatsrapport"], minUnlockedEvidence: 5 },
      ],
      hints: [
        "Polisen kallade det först en halkolycka, men obduktionen och fynden på plankorna visar något annat.",
        "Zooma in på brottsplatsfotot från Långbryggan — ett litet elektroniskt föremål ligger i förgrunden.",
        "Fältdiktafonens tidsstämpel stannade klockan 21:38.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Brottsplatsfoto från Långbryggan",
          whenMissingHiddenClueIds: ["diktafon-2138"],
          text: "Polisen utgick först från en halkolycka, men brottsplatsfotot från ångbåtskajen rymmer tre tydliga spår på de våta plankorna. Zooma in på bilden.",
        },
        {
          level: 1,
          focusLabel: "Obduktion & rapport",
          text: "Jämför brottsplatsrapporten med obduktionen och rättsläkarens utlåtande för att se när överfallet skedde.",
        },
        {
          level: 2,
          focusLabel: "Fältdiktafonen",
          whenMissingHiddenClueIds: ["diktafon-2138"],
          text: "Titta nere till vänster på brottsplatsfotot från Långbryggan — Birgers spruckna fältdiktafon stannade i samma ögonblick som slaget föll.",
        },
        {
          level: 2,
          focusLabel: "Fältdiktafonen",
          text: "Birgers digitala fältdiktafon avbröts i exakt samma minut som slaget föll — tiden står både i brottsplatsrapporten och på fotot.",
        },
        {
          level: 3,
          focusLabel: "21:38",
          text: "Birgers fältdiktafon stannade 21:38 — skriv in 21:38 för att öppna nästa kuvert.",
        },
      ],
      success: "Dödsminuten är 21:38. Kuvert 2 öppnas.",
    },
    {
      id: "etapp-2",
      number: 2,
      introAudioUrl: "/audio/siljan/intro-etapp-2.mp3",
      introAudioTranscript:
        "Etapp två. Vägarna runt Siljan. Nu när tidsfönstret står klart prövas de misstänktas berättelser mot de verkliga avstånden mellan Rättvik, Tällberg, Leksand och Mora. Flera av kvällens alibin döljer halvsanningar, men bara en person rör sig vid strandkanten och båthuset strax före dådet. Granska loggarna, kamerabilden och kvittona.",
      kind: "deduction",
      title: "Etapp 2 · Vägarna runt Siljan",
      prompt:
        "Vilken nyckelbricka öppnade Siljans Båthus vid Långbryggans fäste strax före dådet? Ange brickans nummer.",
      placeholder: "Bricknummer",
      answers: ["04", "#04", "4", "bricka 04", "nyckelbricka 04", "nr 04", "bricka 4"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { evidenceIds: ["passerlogg-bathus"] },
        { anyEvidenceIds: ["photo-cctv", "kvitto-klas"], minUnlockedEvidence: 9 },
      ],
      hints: [
        "Flera misstänkta ljuger om sina kvällsärenden, men kvittona från Mora och Leksand friar dem mot de verkliga restiderna.",
        "Granska det elektroniska låssystemet för Siljans Båthus vid bryggfästet.",
        "Det var reservbricka #04 som öppnade båthuset klockan 21:26.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Övervakningskameran",
          whenMissingHiddenClueIds: ["cctv-tid-2129"],
          text: "Granska övervakningsbilden från Strandpromenaden och jämför tiderna med passerloggen från Siljans Båthus.",
        },
        {
          level: 1,
          focusLabel: "Restider & båthuslogg",
          text: "Klas, Malin, Torsten och Signe har kvitton som måste ställas mot de verkliga bilrestiderna runt Siljan — men titta samtidigt på vem som låste upp båthuset vid bryggfästet.",
        },
        {
          level: 2,
          focusLabel: "Passerlogg Siljans Båthus",
          text: "I passerloggen för Siljans Båthus syns en reservbricka som användes både 21:26 och 21:49 — alldeles före och efter mordminuten 21:38.",
        },
        {
          level: 3,
          focusLabel: "Bricka #04",
          text: "Nyckelbrickan som öppnade Siljans Båthus 21:26 är bricka 04 (skriv 04 eller #04).",
        },
      ],
      success: "Reservbricka #04 låste upp Siljans Båthus 21:26. Kuvert 3 öppnas.",
    },
    {
      id: "etapp-3",
      number: 3,
      introAudioUrl: "/audio/siljan/intro-etapp-3.mp3",
      introAudioTranscript:
        "Etapp tre. Konstverket i arkivet. Varför ville någon tysta ordföranden i Stiftelsen Siljans Kulturarv just denna fredagskväll? Birger bar på ett avslöjande om ett äldre dalmåleri som nyligen passerat konservering. Pussla ihop arkivfragmenten, granska UV-kontrollen och ta reda på vilket verk som egentligen står i centrum.",
      kind: "deduction",
      title: "Etapp 3 · Konstverket i arkivet",
      prompt:
        "Vilket katalognummer bär den målning i stiftelsens arkiv som Birger avslöjade som utbytt?",
      placeholder: "Katalognummer",
      answers: ["K-42", "K42", "k 42", "katalognummer k-42", "kat k-42"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { evidenceIds: ["exhibit-uv-rapport"] },
        { anyEvidenceIds: ["arkivblad-fragment", "katalog-register"], minUnlockedEvidence: 14 },
      ],
      hints: [
        "Lägg ihop de sönderrivna arkivbladen och jämför med stiftelsens konstregister.",
        "Titta på beslaget från Birgers UV-kontroll — ett modernt vitt pigment avslöjar kopian.",
        "Katalognumret är K-42.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "UV-kontrollen",
          whenMissingHiddenClueIds: ["uv-titandioxid"],
          text: "Pussla ihop Birgers sönderrivna arkivblad och zooma in på fotot av UV-kontrollen för att se vilket dalmåleri som inte är från 1700-talet.",
        },
        {
          level: 1,
          focusLabel: "Arkivbladen & registret",
          text: "Jämför Birgers anteckningar om titandioxid med stiftelsens konstregister och tidningsurklippet.",
        },
        {
          level: 2,
          focusLabel: "Vinterbröllop vid Siljan",
          text: "Det verk som nyligen återlämnats från Dalabild Restaurering AB och gav utslag för modernt TiO2-pigment heter \"Vinterbröllop vid Siljan\" — läs dess katalognummer.",
        },
        {
          level: 3,
          focusLabel: "K-42",
          text: "Målningens katalognummer är K-42 — skriv in K-42 för att öppna nästa kuvert.",
        },
      ],
      success: "Katalognummer K-42 har bytts ut mot en kopia. Kuvert 4 öppnas.",
    },
    {
      id: "etapp-4",
      number: 4,
      introAudioUrl: "/audio/siljan/intro-etapp-4.mp3",
      introAudioTranscript:
        "Etapp fyra. Pengaspåret. Ett utbytt konstverk lämnar sällan bara färgspår — det lämnar också kvitton och banköverföringar. Birger hade börjat spåra utbetalningar från en förmedlare i Uppsala och saknade ett tungt föremål i båthuset. Följ siffrorna, lägg ihop delposterna och knyt ihop motivet med mordvapnet.",
      kind: "deduction",
      title: "Etapp 4 · Pengaspåret",
      prompt:
        "Hur stor är den sammanlagda utbetalningen från Nordisk Proveniens HB som binder affären till gärningspersonen? Ange beloppet i kronor.",
      placeholder: "Summa i kronor",
      answers: ["64000", "64 000", "64.000", "64000 kr", "64 000 kr"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { evidenceIds: ["bank-proveniens"] },
        { anyEvidenceIds: ["exhibit-anteckning"], minUnlockedEvidence: 18 },
      ],
      hints: [
        "Förmedlaren i Uppsala betalade ut ersättningen i två olika delposter under hösten.",
        "Lägg ihop utbetalningarna i kontoutdraget och jämför med Birgers inringade summa i fickanteckningsboken.",
        "Den sammanlagda summan är 64 000 kr.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Birgers anteckningsbok",
          whenMissingHiddenClueIds: ["summa-64000"],
          text: "Följ pengaspåret från Nordisk Proveniens HB och zooma in på fotot av Birgers fickanteckningsbok.",
        },
        {
          level: 1,
          focusLabel: "Kontoutdraget",
          text: "Nordisk Proveniens HB gjorde två delutbetalningar med referensen K-42. Summera dem.",
        },
        {
          level: 2,
          focusLabel: "38 000 + 26 000",
          text: "Lägg ihop delutbetalningen den 14 augusti (38 000 kr) med slutlikviden den 2 oktober (26 000 kr).",
        },
        {
          level: 3,
          focusLabel: "64 000 kr",
          text: "Den sammanlagda summan är 64 000 kr — skriv in 64000 för att gå vidare till åtalet.",
        },
      ],
      success: "64 000 kronor binder förfalskningen till Astrid Falk. Nu återstår åtalet.",
    },
    {
      id: "etapp-5",
      number: 5,
      introAudioUrl: "/audio/siljan/intro-etapp-5.mp3",
      introAudioTranscript:
        "Etapp fem. Åtalet. Alla pusselbitar kring Långbryggan ligger nu på bordet. Tiderna runt Siljan har friat de oskyldiga, medan tekniska spår, basstationer och pigmentprover sluter cirkeln kring en enda gärningsperson. Sammanställ ert fullständiga åtal och lägg fram bevisningen.",
      kind: "accusation",
      title: "Etapp 5 · Åtalet",
      prompt:
        "Ni är redo att väcka åtal. Ange gärningsperson, motiv, mordvapen, brottsplats, tidsfönster och nyckelbevis.",
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { evidenceIds: ["mastlogg-siljan", "bank-proveniens"] },
        { anyEvidenceIds: ["lab-lykta-svar", "inventering-bathus"], minUnlockedEvidence: 20 },
      ],
      hints: [
        "Ställ allas alibin mot de verkliga bilrestiderna (Mora 33 min, Leksand 19 min, Tällberg 13 min).",
        "Knyt ihop basstationen Rättvik Strand, passerbricka #04, den saknade gjutjärnslyktan och de 64 000 kronorna.",
        "Gärningspersonen är Astrid Falk — överfallet skedde vid Långbryggans ångbåtskaj 21:38 med båthusets gjutjärnslykta.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Labbsvaret på lyktan",
          whenMissingEvidenceIds: ["lab-lykta-svar"],
          text: "Glöm inte att skicka in den bärgade gjutjärnslyktan från vassen till labbet — spåren på handtaget och fotringen knyter samman allt.",
        },
        {
          level: 1,
          focusLabel: "Sista pusselbitarna",
          text: "Kontrollera att ni har alla sex delar av åtalet klara: vem, varför (K-42 & pengarna), vilket vapen, var på bryggan, när och vilka tekniska bevis som fäller alibit.",
        },
        {
          level: 2,
          focusLabel: "Mordvapen & tidsfönster",
          text: "Gjutjärnslykta #2 saknas i båthuset där bricka #04 användes 21:26, och diktafonen stannade 21:38 medan Astrids mobil låg på Rättvik Strand-masten.",
        },
        {
          level: 3,
          focusLabel: "Fullständigt åtal",
          text: "Åtala Astrid Falk för att dölja förfalskningen av K-42 (64 000 kr), med gjutjärnslyktan vid Långbryggans ångbåtskaj ca 21:38, styrkt av basstationslogg, passerlogg, obduktion/rättsläkare och labbsvaret på lyktan.",
        },
      ],
      success: "Åtalet är komplett och prövas nu mot bevisningen.",
    },
  ],
  solution: {
    culpritId: "astrid",
    culpritName: "Astrid Falk",
    motiveId: "astrid-k42",
    decisiveId: "rattvik-strand-2138",
    brokenAlibi:
      "Astrid slog på ateljélarmet 20:55 för att se ut att ha åkt till Tällberg (12 km), men bricka #04 öppnade Siljans Båthus 21:26, kameran fångade hennes ljusa regnkappa ut på Långbryggan 21:29 och mobilen kopplade upp mot Rättvik Strand 21:36 och 21:41.",
    motive:
      "Astrid hade bytt ut 1700-talsmålningen K-42 (\"Vinterbröllop vid Siljan\") mot en egen kopia med modern titandioxid och fått 64 000 kr (38 000 + 26 000 kr) från Nordisk Proveniens HB. Birger tänkte avslöja henne.",
    decisive:
      "Basstationen Rättvik Strand 21:36 & 21:41, passerbricka #04 i båthuset 21:26, diktafonen som stannar 21:38 samt labbsvaret på gjutjärnslyktan (Birgers blod + Astrids unika TiO2-pigment).",
    summary:
      "Astrid Falk slog ihjäl Birger Nyström med båthusets 3,4 kg tunga gjutjärnslykta ute vid ångbåtskajen på Långbryggan klockan 21:38 för att stoppa avslöjandet av förfalskningen av K-42 och de 64 000 kronorna.",
    reveal: [
      "Klas Holmberg tankade i Rättvik 21:08 men betalade på Mora Gästgiveri 21:43 — 38 km (ca 33 min) bort.",
      "Malin Sjöberg checkade in och betalade på Leksands Kulturhus 21:44 (21 km / ca 19 min bort).",
      "Torsten Lindqvist passerade Tällberg 21:18 och betalade i Leksand 21:36 (21 km bort).",
      "Signe Ekström lämnade Mora 21:22 och parkerade i Rättvik 21:55 — 17 minuter efter dådet.",
      "Astrid Falk öppnade båthuset med bricka #04 kl. 21:26, fångades på CCTV 21:29, kopplade upp mot Rättvik Strand 21:36 & 21:41 och lämnade sitt TiO2-pigment på gjutjärnslyktan.",
    ],
    motives: [
      { id: "astrid-k42", label: "Dölja förfalskningen av K-42 och de 64 000 kronorna från Nordisk Proveniens HB" },
      { id: "klas-charter", label: "Dölja oredovisade kontantintäkter från M/S Siljans Stjärna" },
      { id: "malin-arv", label: "Stoppa testamentet och säkra Birgers privata konstsamling" },
      { id: "torsten-hamnd", label: "Hämnd för uppsägningen som bryggvärd och vaktmästare" },
      { id: "signe-scoop", label: "Tysta Birger om en journalistisk källa i Mora" },
    ],
    prosecution: {
      culprit: ["astrid", "astrid falk", "falk"],
      motive: ["k-42", "k42", "64000", "64 000", "förfalskning", "forfalskning", "proveniens", "kopia", "målning", "malning"],
      weapon: ["gjutjärnslykta", "gjutjarnslykta", "stormlykta", "lykta", "lyktan"],
      scene: ["långbryggan", "langbryggan", "ångbåtskajen", "angbatskajen", "bryggan"],
      window: ["21:38", "2138", "21.38", "21:35", "21:45"],
      evidenceIds: [
        "mastlogg-siljan",
        "passerlogg-bathus",
        "obduktion",
        "rattslakare",
        "lab-lykta-svar",
        "brottsplatsrapport",
      ],
    },
    resolution: {
      introText:
        "Utredningen vid Långbryggan i Rättvik är slutförd. Nu prövas ert åtal steg för steg mot bevisningen — från gärningsperson och motiv till mordvapen, plats, tidsfönster och nyckelbevis.",
      culprit: {
        correctLabel: "Astrid Falk",
        explanation:
          "Astrid larmade ateljén 20:55 för att skapa ett Tällbergs-alibi, men reservbricka #04 i båthuset 21:26, CCTV 21:29 och basstationen Rättvik Strand 21:36 & 21:41 binder henne rakt till brottsplatsen.",
      },
      motive: {
        correctLabel: "Dölja förfalskningen av K-42 och de 64 000 kr från Nordisk Proveniens HB",
        explanation:
          "Birger hade genom UV-kontroll (titandioxid, 1920+) avslöjat att Astrid bytt ut 1700-talsverket K-42 mot en kopia och sålt originalet via Nordisk Proveniens HB för 64 000 kr (38 000 + 26 000 kr).",
      },
      weapon: {
        correctLabel: "Gjutjärnslykta #2 från Siljans Båthus (3,4 kg)",
        explanation:
          "Obduktionen och rättsläkaren påvisade trubbigt våld från en cirkulär metallfot (14 cm). Lyktan saknades på krok 2 i båthuset och bar både Birgers blod och Astrids unika TiO2-pigment.",
      },
      scene: {
        correctLabel: "Ångbåtskajen längst ut på Långbryggan (628 m ut i Siljan)",
        explanation:
          "Överfallet skedde allra längst ut på den 628 meter långa Långbryggan i dimman, där skrapmärket vid förtöjningspollaren, diktafonen och kuvertfliken säkrades.",
      },
      window: {
        correctLabel: "Cirka 21:38 (21:35–21:45)",
        explanation:
          "Birgers fältdiktafon avbröts 21:38, precis mitt i Astrids 17-minuterspromenad ut och in på Långbryggan (CCTV 21:29–21:46) och mellan hennes mastuppkopplingar 21:36 och 21:41.",
      },
      evidence: {
        correctLabel: "Basstationslogg (Rättvik Strand), passerlogg (#04), obduktion/rättsläkare och labbsvaret på lyktan",
        explanation:
          "De tekniska bevisen krossar Astrids alibi samtidigt som verkliga restider runt Siljan friar Klas (Mora 38 km), Malin och Torsten (Leksand 21 km) samt Signe (ankomst 21:55).",
      },
      epilogue:
        "Rättvisan är skipad vid Långbryggan i Rättvik. Astrid Falk binds till mordet på Birger Nyström klockan 21:38 och aktmapp 02 kan läggas till handlingarna.",
      audioUrl: "/audio/siljan/siljan-upplosning.mp3",
      audioTranscript:
        "Utredningen vid Långbryggan i Rättvik är avslutad. Höstkvällen den sextonde oktober var ingen fallolycka i dimman. Klockan tjugoett trettioåtta avbröts Birger Nyströms fältdiktafon av ett dödande slag med en tung gjutjärnslykta ute vid ångbåtskajen, sexhundratjugoåtta meter ut på Siljan. Bakom dådet stod konservatorn Astrid Falk. Hon hade bytt ut stiftelsens sjuttonhundratalsmålning katalognummer K-42 mot en egen kopia med modern titandioxid och fått sextiofyra tusen kronor från Nordisk Proveniens. För att bygga ett alibi larmade hon sin ateljé klockan tjugo femtiofem, men reservbricka nummer fyra öppnade Siljans Båthus klockan tjugoett tjugosex, kameran fångade hennes ljusa regnkappa ut på bryggan klockan tjugoett tjugonio, och basstationen Rättvik Strand avslöjade henne klockan tjugoett trettiosex och tjugoett fyrtioett. Klas Holmberg, Malin Sjöberg, Torsten Lindqvist och Signe Ekström kunde samtliga avföras mot de verkliga restiderna runt Siljan. Rättvisan är skipad, och aktmapp två kan läggas till handlingarna.",
    },
    decisiveOptions: [
      { id: "rattvik-strand-2138", label: "Astrid på Rättvik Strand-masten 21:36/21:41, bricka #04 kl. 21:26 och labbsvaret på gjutjärnslyktan" },
      { id: "klas-2108", label: "Klas ljög om 20:45 och tankade i Rättvik 21:08, alltså mördade han Birger" },
      { id: "torsten-brev", label: "Torsten skrev ett hotbrev i september och körde därför tillbaka från Tällberg" },
      { id: "signe-parkering", label: "Signe parkerade vid Strandpromenaden 21:55 efter att ha åkt från Mora" },
    ],
  },
  missFeedback:
    "Det där påståendet rubbas inte av just den bevisningen. Välj rätt utsaga och lägg fram den kombination som faktiskt motsäger den.",
  cooldownFeedback: "Jag tänker inte svara på fler spekulationer — prata med min advokat.",
  catalog: {
    status: "published",
    locationLabel: "Rättvik & Siljan, Dalarna",
    durationLabel: "90–150 minuter",
    playersLabel: "1–4 mobiler + valfri TV",
    priceOre: 9900,
    currency: "sek",
    teaser:
      "En dimmig oktoberkväll hittas konstvärderaren Birger Nyström död längst ut på den 628 meter långa Långbryggan i Rättvik. Pröva fem misstänktas alibin mot verkliga bilrestider runt Siljan, övervakningsbilder, UV-fynd och bankspår.",
    highlights: [
      "Engångsköp 99 kr — inget abonnemang",
      "1–4 mobiler spelar tillsammans i realtid",
      "Valfri stor utredningstavla på TV eller dator",
      "Spelkoden gäller i 7 dagar från att ni startar",
    ],
    badge: "Aktmapp 02",
    accentColor: "#2e5468",
    giftPlaceholder: "God jul! Samla vännerna och lös mysteriet vid Långbryggan i Rättvik.",
  },
};
