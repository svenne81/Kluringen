import type { MysteryCase } from "./types";

export const sigtuna: MysteryCase = {
  id: "sigtuna-malaren",
  publicationStatus: "upcoming",
  title: "Midsommarnatten i Sigtuna",
  subtitle: "Ett förfalskat markskifte, en tystnad skeppsklocka och en omöjlig bilfärd mot Arlanda",
  location: "Strandudden Herrgård, Sigtunafjärden · Sigtuna, Uppland",
  duration: "75–105 min",
  intro:
    "Under en ljus midsommarnatt vid Sigtunafjärden i Mälaren samlas fem gäster till en sluten middag och överlämning av förvaltningen på Strandudden Herrgård, ett stenkast väster om Sigtuna hamn. Klockan 23:20 hittas kulturarvsfilantropen och testamentsexekutorn Birgitta Ekström (69) livlös inne i den låsta Båthuspaviljongen längst ut på bryggan. Ur paviljongens entrébjälke saknas den tunga skeppsklockan i gjuten mässing, och i herrgårdens kassaskåp har Stiftelsen Mälarkronans historiska silverreplika Sigtunakronan bytts ut mot en tennkopia. Samtliga fem gäster hävdar att de redan lämnat udden — till fots längs Stora gatan mot Mariakyrkan, med bil mot Märsta och Arlanda, på väg till Knivsta, i herrgårdens kök eller norrut mot Uppsala.",
  victim: "Birgitta Ekström (69), kulturarvsfilantrop & testamentsexekutor för Stiftelsen Mälarkronan",
  disclaimer:
    "Samtliga personer, stiftelser, herrgårdar, juridik- och byggbolag, båtar, båtskjul och föremål i detta fall är helt fiktiva. Endast geografin kring Sigtuna, Stora gatan, Strandpromenaden, Sigtuna hamn, Sigtunafjärden, Mälaren, S:t Olofs ruin, Mariakyrkan, Märsta, Arlanda, Knivsta och Uppsala är verklig.",
  suspects: [
    {
      id: "martin",
      name: "Martin Lindholm",
      age: 47,
      role: "Fastighetsjurist & förvaltare, Uppland Egendom & Juridik AB",
      monogram: "ML",
      accent: "#2b4c5e",
      portrait: "/cases/sigtuna/suspect-martin.jpg",
      profile:
        "Driver det fiktiva bolaget Uppland Egendom & Juridik AB och har under två år skött den ekonomiska och juridiska förvaltningen av Stiftelsen Mälarkronans fastigheter, markskiften och renoveringsfond kring Strandudden.",
      claimedAlibi:
        "Lämnade Strandudden Herrgård kl. 22:25 i sin bil, körde österut via väg 263 förbi Märsta (9 km, 10 min) till Arlanda (16 km, 15 min) för att hämta en utländsk klient med 22:45-flyget.",
      claims: [
        {
          id: "martin-forvaltning",
          label: "Stiftelsens renoveringsfond, Skifte 4:18 och silverreplikan Sigtunakronan är helt i sin ordning",
        },
        {
          id: "martin-arlanda",
          label: "Lämnade Strandudden kl. 22:25 med bil och körde direkt till Arlanda inför 22:45-ankomsten",
        },
        {
          id: "martin-batskjul",
          label: "Har varken tagit reservbricka #07 eller gömt något i något båtskjul vid Sigtuna hamn",
        },
      ],
      testimonyAudio: {
        url: "/audio/sigtuna/testimony-martin.mp3",
        durationHint: "0:34",
        voiceDirection: "Behärskad, välartikulerad och saklig juriststämma — lätt spänd när tiderna nämns.",
        transcript:
          "Jag bröt upp från middagen tjugotvå tjugofem för att hinna hämta en klient på Arlanda vars plan landade tjugotvå fyrtiofem. Det är sexton kilometer dit, ungefär en kvart med bil via Märsta, så jag körde raka vägen österut. Birgitta verkade trött men lugn när jag sa god natt. Att det skulle saknas pengar i renoveringsfonden eller vara fel på Skifte fyra arton låter fullständigt obegripligt — jag lämnar alltid över kompletta pärmar.",
      },
    },
    {
      id: "cecilia",
      name: "Cecilia Nordin",
      age: 52,
      role: "Kulturhistoriker & styrelseledamot, Stiftelsen Mälarkronan",
      monogram: "CN",
      accent: "#6b4453",
      portrait: "/cases/sigtuna/suspect-cecilia.jpg",
      profile:
        "Nära vän och styrelsekollega till Birgitta Ekström. Hade nyligen föreslagit att stiftelsen borde öppna Strandudden för sommarutställningar i stället för att sälja av sjötomter.",
      claimedAlibi:
        "Lämnade middagen kl. 22:30 och promenerade österut längs Stora gatan (ca 700 meter, 9 minuter) hem till sitt radhus intill Mariakyrkan, där hon kom in kl. 22:41.",
      claims: [
        {
          id: "cecilia-promenad",
          label: "Promenerade raka vägen längs Stora gatan hem till Mariakyrkan kl. 22:30–22:41",
        },
      ],
      testimonyAudio: {
        url: "/audio/sigtuna/testimony-cecilia.mp3",
        durationHint: "0:30",
        voiceDirection: "Varm, eftertänksam och märkbart skakad stämma.",
        transcript:
          "Jag gick vid halv elva, tjugotvå trettio, i den ljusa midsommarnatten. Det är bara sjuhundra meter längs Stora gatan hem till mitt hus vid Mariakyrkan, och min granne vinkade till mig när jag låste upp porten tjugotvå fyrtioett. Under desserten viskade Birgitta att hon fått nya papper från lantmäteriet och ville prata med mig i morgon bitti — jag anade aldrig att hon var i fara.",
      },
    },
    {
      id: "viktor",
      name: "Viktor Holm",
      age: 39,
      role: "Entreprenör & byggherre, Mälardalen Trä & Brygga AB",
      monogram: "VH",
      accent: "#4a5d3f",
      portrait: "/cases/sigtuna/suspect-viktor.jpg",
      profile:
        "Driver det fiktiva byggbolaget Mälardalen Trä & Brygga AB och lade i våras ett bud på att bebygga strandskiftet 4:18 efter att ha fått besked av Martin Lindholm om att avstyckningen var klar.",
      claimedAlibi:
        "Lämnade Strandudden kl. 22:20 i sin skåpbil och körde 16 km norrut till Knivsta (ca 17 min) för att tanka och möta sin virkesleverantör.",
      claims: [
        {
          id: "viktor-knivsta",
          label: "Körde till Knivsta kl. 22:20 och tankade där redan kl. 22:44",
        },
      ],
      testimonyAudio: {
        url: "/audio/sigtuna/testimony-viktor.mp3",
        durationHint: "0:31",
        voiceDirection: "Rakt på sak, lätt irriterad men uppriktig röst.",
        transcript:
          "Ja, jag var förbannad under förrätten för att Birgitta plötsligt stoppade vårt bryggprojekt på Skifte fyra arton. Men jag åkte därifrån tjugotvå tjugo och körde raka vägen sexton kilometer till Knivsta. Jag har bensinmacks-kvittot därifrån klockan tjugotvå fyrtiofyra. Om pappren som Martin visade mig i våras var förfalskade är jag lika lurad som Birgitta.",
      },
    },
    {
      id: "hanna",
      name: "Hanna Berglund",
      age: 31,
      role: "Arkivarie & utställningsassistent, Strandudden Herrgård",
      monogram: "HB",
      accent: "#7c5a3b",
      portrait: "/cases/sigtuna/suspect-hanna.jpg",
      profile:
        "Ansvarar för visningar, arkivpärmar och nyckelrutiner på Strandudden Herrgård. Hjälpte Birgitta Ekström att ta fram äldre fastighetsakter veckan före midsommar.",
      claimedAlibi:
        "Låste arkivflygeln kl. 22:25 och gick en kort sväng mot S:t Olofs ruin innan hon återvände till herrgårdens köksingång kl. 22:45.",
      claims: [
        {
          id: "hanna-nyckelskap",
          label: "Låste alltid nyckelskåpet i hallen ordentligt och vet inte vem som tog reservbricka #07",
        },
      ],
      testimonyAudio: {
        url: "/audio/sigtuna/testimony-hanna.mp3",
        durationHint: "0:29",
        voiceDirection: "Ung, nervös men samarbetsvillig röst som tvekar lite kring nyckelrutinen.",
        transcript:
          "Jag låste arkivflygeln vid tjugotvå tjugofem och tog en snabb nypa luft bort mot Sankt Olofs ruin, det är ju bara trehundra meter upp från gatan. Klockan tjugotvå fyrtiofem gick jag in genom köksdörren och slog på larmet i köksgången. Nyckelskåpet i stora hallen rörde jag aldrig efter middagen — eller, jag tror i alla fall att jag vred om nyckeln.",
      },
    },
    {
      id: "goran",
      name: "Göran Sjöberg",
      age: 61,
      role: "F.d. sjökapten & ideell båtansvarig vid Stranduddens brygga",
      monogram: "GS",
      accent: "#3e4a61",
      portrait: "/cases/sigtuna/suspect-goran.jpg",
      profile:
        "Pensionerad sjökapten som sköter bryggor, bojar och förtöjningar åt Stiftelsen Mälarkronan. Känner varje båtskjul längs Strandpromenaden och Sigtuna hamn.",
      claimedAlibi:
        "Lämnade herrgården kl. 22:15 och körde de 32 kilometerna norrut mot Uppsala (ca 33 min) för att sova hos sin syster.",
      claims: [
        {
          id: "goran-uppsala",
          label: "Körde norrut mot Uppsala redan kl. 22:15 och såg ingenting vid Sigtuna hamn under kvällen",
        },
      ],
      testimonyAudio: {
        url: "/audio/sigtuna/testimony-goran.mp3",
        durationHint: "0:30",
        voiceDirection: "Trygg, sträv och fåordig sjömansröst med viss tvekan.",
        transcript:
          "Jag tackade för sillen och gick tidigt, tjugotvå femton, för jag tänkte köra de trettiotvå kilometerna upp till Uppsala medan kvällen var ljus. Det brukar ta lite drygt en halvtimme. Skeppsklockan på båthusbalken hängde stadigt när jag gick förbi före middagen — den väger två kilo gjuten mässing, inget som ramlar ned av sig självt.",
      },
    },
  ],
  evidence: [
    // ================= ETAPP 1 =================
    {
      id: "brottsplats-bathus",
      title: "Brottsplatsprotokoll · Båthuspaviljongen, Strandudden",
      kind: "brottsplats",
      stage: 1,
      stamp: "POLISEN UPPLAND",
      source: "Kriminaltekniker · Sigtuna · Midsommarafton kl. 23:35",
      summary: "Birgitta Ekström hittad livlös i låsta Båthuspaviljongen kl. 23:20. Skeppsklockan (2,0 kg mässing) saknas från balkkroken, bordsuret vält och en grön kapellvävsremsa ligger på golvet.",
      body:
        "Klockan 23:20 upptäcker herrgårdens kvällsvärd Birgitta Ekström livlös intill ekbordet i Båthuspaviljongen längst ut på Stranduddens träbrygga. Dörren var låst utan brytmärken. På ekbordet ligger ett vält antikt bordsur i mässing samt ett halvfärdigt utdrag om Skifte 4:18. Högst upp på entrébjälken hänger en tom smideskrok där paviljongens 2,0 kg tunga skeppsklocka i gjuten mässing normalt sitter. På plankgolvet till höger ligger en avriven trekantig remsa mörkgrön vaxad kapellväv.",
      audioSrc: "/audio/sigtuna/report-brottsplats.mp3",
      audioCaption: "Uppläst brottsplatsprotokoll · Båthuspaviljongen (0:36)",
      transcript:
        "Brottsplatsprotokoll, Båthuspaviljongen, Strandudden Herrgård, Sigtuna. Klockan tjugotre tjugo på midsommarafton anträffades Birgitta Ekström livlös intill ekbordet. Entrédörren mot bryggan var låst inifrån kodlåset utan brytmärken. Den två kilo tunga skeppsklockan i gjuten mässing saknas från smideskroken på entrébjälken. Ett tungt bordsur har fallit omkull i samband med överfallet, och en avriven remsa mörkgrön vaxad kapellväv har säkrats på plankgolvet.",
    },
    {
      id: "rattslakare-birgitta",
      title: "Rättsmedicinskt utlåtande · Birgitta Ekström",
      kind: "rattslakare",
      stage: 1,
      stamp: "RÄTTSMEDICIN",
      source: "Rättsmedicinalverket · Uppsala",
      summary: "Dödsorsak: ett kraftigt slag mot bakhuvudet med tungt, bågformat mässingsföremål (~2 kg). Dödstidpunkt: kl. 22:35–23:05.",
      body:
        "Preliminär obduktion visar ett enstaka, kraftigt trubbigt våld mot vänster bakhuvud. Skadebilden uppvisar en karakteristisk krökt kantavtryckning som stämmer med brättet på en ca 2,0 kg tung skeppsklocka i gjuten mässing. Mikrokorn av vaxad grön textilfärg säkrades i sårranden, vilket talar för att vapnet lindats in före slaget. Uppskattat dödsfönster: kl. 22:35–23:05.",
      audioSrc: "/audio/sigtuna/report-rattslakare.mp3",
      audioCaption: "Uppläst rättsmedicinskt utlåtande (0:31)",
      transcript:
        "Preliminärt rättsmedicinskt utlåtande avseende Birgitta Ekström, sextionio år. Dödsorsaken är ett enstaka kraftigt slag mot bakhuvudet med ett tungt, cirkelformat metallföremål på omkring två kilo — fullt förenligt med brättet på en gjuten skeppsklocka. I sårranden finns mikroskopiska spår av mörkgrön vaxad textil, vilket tyder på att föremålet varit inlindat. Dödstidpunkten bedöms till mellan klockan tjugotvå trettiofem och tjugotre noll fem.",
    },
    {
      id: "photo-bathus",
      title: "Brottsplatsfoto · Båthuspaviljongen i midsommarskymning",
      kind: "foto",
      stage: 1,
      source: "Kriminalteknik · Polisen Uppland",
      summary: "Granska tre detaljer i Båthuspaviljongen: det välta bordsuret, den tomma smideskroken på bjälken och den avrivna gröna kapellväven.",
      body:
        "Översiktsfoto taget direkt efter att polisen öppnade Båthuspaviljongen vid Sigtunafjärden. Undersök fotot noggrant för att lokalisera exakt klockslag, det försvunna tillhygget och textilspåret på golvet.",
      photo: {
        src: "/cases/sigtuna/photo-bathus.jpg",
        alt: "Brottsplatsfoto inne i Båthuspaviljongen vid Sigtunafjärden med vält bordsur på ekbordet, tom krok på takbjälken och en avriven remsa mörkgrön kapellväv på plankgolvet",
        hiddenClues: [
          {
            id: "clue-bordsur-2247",
            label: "Vält mässingsbordsur på ekbordet — visarna stannade exakt kl. 22:47",
            x: 24,
            y: 62,
            radius: 13,
          },
          {
            id: "clue-tom-klockkrok",
            label: "Tom smideskrok på entrébjälken — den 2,0 kg tunga skeppsklockan i gjuten mässing saknas",
            x: 50,
            y: 22,
            radius: 13,
          },
          {
            id: "clue-kapellvav",
            label: "Avriven trekantig remsa mörkgrön vaxad kapellväv på plankgolvet",
            x: 78,
            y: 78,
            radius: 13,
          },
        ],
      },
    },
    {
      id: "karta-sigtuna",
      title: "Geografi- & restidsöversikt · Sigtuna & Uppland",
      kind: "karta",
      stage: 1,
      source: "Utredningskarta · Faktakollade gång- och körtider",
      summary: "Exakta gång- och körtider kring Strandudden, Stora gatan (700 m), Sigtuna hamn (450 m), Märsta (9 km), Arlanda (16 km), Knivsta (16 km) och Uppsala (32 km).",
      body:
        "Samtliga gästalibin prövas mot verkliga avstånd och restider utifrån Sigtuna centrum och Sigtunafjärden.",
      table: {
        headers: ["Sträcka", "Avstånd", "Normal restid", "Anmärkning"],
        rows: [
          ["Strandudden → Sigtuna hamn (Strandpromenaden)", "450 m", "6–8 min gång", "Båtskjulslänga direkt öster om hamnpiren"],
          ["Strandudden → Mariakyrkan (via Stora gatan)", "700 m", "8–10 min gång", "Sveriges äldsta gågata genom stadskärnan"],
          ["Strandudden → S:t Olofs ruin / gästparkering", "300 m", "3–5 min gång", "Norr om Stora gatan"],
          ["Sigtuna → Märsta (via väg 263)", "9 km", "10 min bil", "Mot E4 och järnvägsstationen"],
          ["Sigtuna → Arlanda flygplats", "16 km", "15 min bil", "Direkt bilväg via väg 263 / 273"],
          ["Sigtuna → Knivsta", "16 km", "17 min bil", "Norrut längs länsväg"],
          ["Sigtuna → Uppsala centrum", "32 km", "33 min bil", "Norrut mot Uppsala"],
        ],
      },
    },
    {
      id: "gastlista-midsommar",
      title: "Gästlista & kvällsschema · Midsommarmiddagen på Strandudden",
      kind: "register",
      stage: 1,
      source: "Stiftelsen Mälarkronan · Strandudden Herrgård",
      summary: "Fem gäster närvarade vid middagen. Birgitta Ekström gick ut mot Båthuspaviljongen kl. 22:30 med en blå aktmapp under armen.",
      body:
        "19:00 Välkomstskål på terrassen mot Sigtunafjärden. 20:00 Midsommarmiddag i matsalen (Birgitta, Martin, Cecilia, Viktor, Hanna, Göran). 22:15 Göran tackar för sig. 22:20 Viktor bryter upp efter en kort ordväxling om Skifte 4:18. 22:25 Martin och Hanna lämnar salongen. 22:30 Cecilia går hemåt längs Stora gatan; Birgitta tar sin blå aktmapp och går ensam ut mot Båthuspaviljongen.",
      exhibit: "document",
    },
    {
      id: "exhibit-sigtunakronan",
      title: "Beslagsfoto · Silverreplikan Sigtunakronan (utbytt i kassaskåpet)",
      kind: "exhibit",
      stage: 1,
      source: "Kriminalteknik · Kassaskåpet, Strandudden",
      summary: "Den ornamenterade 1800-talssilverreplikan i kassaskåpet visade sig vara en lättare tennkopia — originalet är försvunnet.",
      body:
        "Stiftelsen Mälarkronans symbol, den vikingatidsinspirerade silvermedaljongen Sigtunakronan (tillverkad 1884, 580 gram sterlingsilver), hittades i sin sammetsask i herrgårdens kassaskåp. En snabb vägning på plats visade dock att föremålet i asken bara väger 412 gram.",
      photo: {
        src: "/cases/sigtuna/exhibit-sigtunakronan.jpg",
        alt: "Närbild av ornamenterad silvermedaljong i mörkblå sammetsask på bevisbord",
        hiddenClues: [],
      },
    },
    {
      id: "sms-birgitta-utkast",
      title: "Oskickat SMS-utkast · Birgitta Ekströms telefon kl. 22:36",
      kind: "sms",
      stage: 1,
      source: "Birgitta Ekströms mobil · Sparat utkast",
      summary: "Kl. 22:36 skrev Birgitta ett utkast till Cecilia om att Skifte 4:18 är förfalskat och att 680 000 kr saknas — men hann aldrig skicka det.",
      body:
        "Telefonen låg kvar i Birgittas jackficka i Båthuspaviljongen med ett sparat men aldrig avsänt utkast till styrelsekollegan Cecilia Nordin.",
      smsThread: [
        {
          sender: "Birgitta Ekström (utkast till Cecilia)",
          time: "22:36",
          align: "out",
          text: "Cecilia, lantmäteriets original kom i dag. Skifte 4:18 är förfalskat och 680 000 kr har förts ut ur renoveringsfonden. Dessutom är silverkronan utbytt! Han kommer ned till båthuset nu, vi måste polisanmäla i morgon bitti.",
        },
      ],
    },

    // ================= ETAPP 2 =================
    {
      id: "passerlogg-bryggport",
      title: "Elektronisk kodlogg · Bryggporten & Båthuspaviljongen",
      kind: "logg",
      stage: 2,
      stamp: "SÄKERHETSLOGG",
      source: "Strandudden Herrgård · Passersystem",
      summary: "Birgitta gick in kl. 22:31. Reservbricka #07 låste upp Båthuspaviljongen kl. 22:41 och passerade ut kl. 22:50 — exakt över 22:47-överfallet!",
      body:
        "Kodlåset vid Båthuspaviljongens bryggdörr registrerar varje blipp med sekundprecision. Inga brytmärken finns på dörren; gärningsmannen använde herrgårdens egen reservbricka #07.",
      table: {
        headers: ["Tid", "Dörr", "Bricka / Användare", "Riktning"],
        rows: [
          ["22:31:08", "Båthuspaviljongen", "#01 · Birgitta Ekström", "Inpassage"],
          ["22:41:14", "Båthuspaviljongen", "#07 · Reservbricka (Hallskåp)", "Inpassage"],
          ["22:47:02", "Båthuspaviljongen", "Vibrationssensor (ekbord)", "Kraftig stöt"],
          ["22:50:19", "Båthuspaviljongen", "#07 · Reservbricka (Hallskåp)", "Utpassage"],
          ["23:20:04", "Båthuspaviljongen", "#02 · Kvällsvärd", "Inpassage (fynd)"],
        ],
      },
    },
    {
      id: "photo-hall",
      title: "Brottsplatsfoto · Stora hallen, Strandudden Herrgård",
      kind: "foto",
      stage: 2,
      source: "Kriminalteknik · Polisen Uppland",
      summary: "Granska det öppna nyckelskåpet på vänster vägg och det fuktiga skospåret på kalkstensgolvet.",
      body:
        "Foto från stora hallen precis innanför herrgårdens sjöentré. Nyckelskåpet stod på glänt när polisen anlände, och på det ljusa kalkstensgolvet syns ett färskt spår från sjökanten.",
      photo: {
        src: "/cases/sigtuna/photo-hall.jpg",
        alt: "Herrgårdshall i midsommarskymning med öppet mörkt nyckelskåp på vänster vägg och ett fuktigt skospår med tallbarr på kalkstensgolvet",
        hiddenClues: [
          {
            id: "clue-nyckelskap-07",
            label: "Öppet nyckelskåp — krok #07 (Båthuspaviljongens reservbricka) gapar tom",
            x: 22,
            y: 44,
            radius: 13,
          },
          {
            id: "clue-skospar-barr",
            label: "Fuktigt skospår på kalkstensgolvet med krossade tallbarr och grus från Strandpromenaden",
            x: 64,
            y: 78,
            radius: 14,
          },
        ],
      },
    },
    {
      id: "vittne-granne-stora-gatan",
      title: "Vittnesmål · Granne vid Mariakyrkan / Stora gatan",
      kind: "vittne",
      stage: 2,
      source: "Polisförhör · Stora gatan Östra, Sigtuna",
      summary: "Grannen pratade med Cecilia Nordin vid hennes port intill Mariakyrkan kl. 22:41 — och såg henne i köksfönstret kl. 22:50.",
      body:
        "En pensionerad granne som satt på sin veranda vid Stora gatan bekräftar att Cecilia Nordin kom promenerande österifrån exakt kl. 22:41 efter den 700 meter långa promenaden från Strandudden. Hon vinkade, låste upp porten och tände i köket, där grannen såg henne koka te kl. 22:50.",
    },
    {
      id: "kokslarm-herrgard",
      title: "Larmlogg · Herrgårdens köksingång",
      kind: "logg",
      stage: 2,
      source: "Strandudden Herrgård · Skalskydd",
      summary: "Hanna Berglund gick in genom köksingången kl. 22:45 och slog på köksgångens nattlarm kl. 22:48.",
      body:
        "Klockan 22:45:12 använde Hanna Berglund sin personliga kod i köksingången (norra sidan av huvudbyggnaden) och aktiverade köksgångens nattlarm kl. 22:48:05 — samtidigt som överfallet skedde nere i Båthuspaviljongen kl. 22:47.",
    },
    {
      id: "labb-kapell-request",
      title: "NFC-uppdrag · Analys av grön vaxad kapellväv & golvspår",
      kind: "lab",
      stage: 2,
      summary: "Skicka den avrivna gröna kapellvävsremsan från Båthuspaviljongen och barr-/tjära-provet från hallgolvet till NFC.",
      body:
        "Den trekantiga remsan mörkgrön vaxad kapellväv på båthusgolvet kan bindas till en specifik båt eller sjöbod. Begär snabbspårsanalys hos NFC.",
      lab: {
        pendingText: "NFC analyserar vaxblandning, textilväv och spår av linoljetjära...",
        resultEvidenceId: "labb-kapell-result",
        unlockAfterClues: 1,
        requestableFindingId: "kapell-analys",
      },
    },
    {
      id: "labb-kapell-result",
      title: "NFC-svar · Grön kapellväv matchar båtkapell & linoljetjära vid Sigtuna hamn",
      kind: "lab",
      stage: 2,
      stamp: "NFC-RAPPORT KLAR",
      source: "Nationellt forensiskt centrum · Linköping",
      summary: "Kapellväven är specialimpregnerad med mörkgrönt bivax + talltjära — identisk med kapellväven och tjärspåren vid båtskjulslängan i Sigtuna hamn.",
      body:
        "NFC fastställer att den avrivna trekanten kommer från en sliten mörkgrön kapellväska eller båtkapell impregnerat med bivax och roslagsmahogny/linoljetjära. Samma vaxpigment återfanns i Birgitta Ekströms sårkant — vilket bevisar att skeppsklockan lindades in i väven vid slaget. Tallbarren och tjäran i skospåret i hallen matchar gångstigen vid båtskjulen i Sigtuna hamn.",
    },
    {
      id: "vittne-hushallerska",
      title: "Vittnesmål · Herrgårdens hushållerska om hallskåpet kl. 22:28",
      kind: "vittne",
      stage: 2,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Kompletterande polisförhör · Strandudden",
      summary: "Hushållerskan såg Martin Lindholm stå ensam vid det olåsta nyckelskåpet i hallen kl. 22:28 — tre minuter efter att han påstod att han kört iväg!",
      body:
        "Efter att Hanna erkänt att hon glömt låsa hallskåpet hörde polisen herrgårdens hushållerska. Hon berättar att hon kl. 22:28 gick över övervåningens galleri och såg Martin Lindholm stå ensam framför det öppna nyckelskåpet i mörk linnekavaj, stoppa något litet i bröstfickan och skynda ut mot sjösidan.",
    },

    // ================= ETAPP 3 =================
    {
      id: "kvitto-knivsta-bensin",
      title: "Kortkvitto · Drivmedelsstation i Knivsta kl. 22:44",
      kind: "kvitto",
      stage: 3,
      source: "Automattankning · Knivsta (16 km från Sigtuna)",
      summary: "Viktor Holm tankade sin skåpbil i Knivsta kl. 22:44 (bekräftat av stationskamera) — 16 km och 17 minuters bilresa från Sigtuna.",
      body:
        "Kortköp 642 kr diesel kl. 22:44 i Knivsta centrum, bekräftat av mackens övervakningskamera som visar Viktor Holm vid pumpen. Det är fysiskt omöjligt för honom att ha befunnit sig i Båthuspaviljongen i Sigtuna tre minuter senare kl. 22:47.",
      exhibit: "receipt",
    },
    {
      id: "lantmateri-skifte-418",
      title: "Lantmäteriutdrag · Strandudden Skifte 4:18",
      kind: "brev",
      stage: 3,
      stamp: "ORIGINALHANDLING",
      source: "Fastighetsregistret · Sigtuna kommun",
      summary: "Ingen avstyckning av Skifte 4:18 har någonsin godkänts — handlingen som Martin Lindholm visade för Viktor Holm och styrelsen är förfalskad.",
      body:
        "Officiellt registerutdrag utskrivet åt Birgitta Ekström dagen före midsommar. Stranduddens södra sjötomt (Skifte 4:18) omfattas av strandskydd och donationsförbehåll. Det avstyckningsbeslut med falsk stämpel som Martin Lindholm lämnat till byggbolaget saknar varje motsvarighet i registret.",
      exhibit: "document",
    },
    {
      id: "ekonomi-malarkronan",
      title: "Revisionsutdrag · Stiftelsen Mälarkronans renoveringsfond",
      kind: "bank",
      stage: 3,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Auktoriserad revisor · Akutgranskning",
      summary: "Exakt 680 000 kronor har slussats ut i tre fejkade byggfakturor till ett konto kontrollerat av Uppland Egendom & Juridik AB (Martin Lindholm).",
      body:
        "Akut kontogenomgång visar att Martin Lindholm under våren attesterat tre falska förskottsfakturor för 'projektering Skifte 4:18' (240 000 kr + 210 000 kr + 230 000 kr = 680 000 kr) till ett klientmedelskonto som direkt tömdes till hans eget skuldsatta bolag Uppland Egendom & Juridik AB.",
      table: {
        headers: ["Datum", "Fakturareferens", "Mottagare", "Belopp"],
        rows: [
          ["14 mars", "Projekt Skifte 4:18 — etapp A", "UEJ Klientkonto (M. Lindholm)", "240 000 kr"],
          ["29 april", "Projekt Skifte 4:18 — etapp B", "UEJ Klientkonto (M. Lindholm)", "210 000 kr"],
          ["08 juni", "Projekt Skifte 4:18 — slutavrop", "UEJ Klientkonto (M. Lindholm)", "230 000 kr"],
          ["TOTALT", "Saknas i renoveringsfonden", "Förskingrat belopp", "680 000 kr"],
        ],
      },
    },
    {
      id: "metallanalys-kronan",
      title: "Kort anteckning · Vägning av Sigtunakronan",
      kind: "rapport",
      stage: 3,
      source: "Birgitta Ekströms aktmapp · Strandudden",
      summary: "Sigtunakronan i kassaskåpet väger bara 412 g (tennlegering) mot inventarielistans 580 g sterlingsilver.",
      body:
        "Birgitta hade låtit kontrollväga silverreplikan inför sommarens överlämning. Originalet från 1884 väger 580 gram sterlingsilver; föremålet i kassaskåpet väger 412 gram och saknar kontrollstämpel. Endast Birgitta och Martin hade tillgång till kassaskåpskoden.",
      exhibit: "note",
    },
    {
      id: "mejl-borgen-uppsala",
      title: "Kravmejl · Privat långivare om 680 000 kr borgensskuld",
      kind: "brev",
      stage: 3,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Martin Lindholms arbetsmejl · Utskrift",
      summary: "En privat långivare krävde 680 000 kr av Martin Lindholm senast före midsommarhelgen — exakt samma belopp som försvann ur fonden.",
      body:
        "Mejl daterat 18 juni till Martin Lindholm: 'Om inte hela borgensskulden om 680 000 kr inklusive upplupen ränta är löst före midsommarafton går ärendet vidare till Kronofogden och Advokatsamfundet på måndag.'",
      exhibit: "document",
    },
    {
      id: "anteckning-birgitta",
      title: "Handskriven lapp · Birgittas blå aktmapp i Båthuspaviljongen",
      kind: "anteckning",
      stage: 3,
      source: "Säkrad på ekbordet · Båthuspaviljongen",
      summary: "Birgitta skrev ned '680 000 kr borta + falsk 4:18 + tennkrona — polisanmälan i morgon kl. 09' strax innan hon blev överfallen.",
      body:
        "På översta bladet i den blå aktmappen på ekbordet står Birgittas tydliga handstil: 'Skifte 4:18 förfalskat. 680 000 kr slussade till M.L. Silverkronan utbytt mot tennkopia. Konfronterar M. nu kl. 22:40 — polisanmälan i morgon kl. 09:00.'",
      exhibit: "note",
    },

    // ================= ETAPP 4 =================
    {
      id: "photo-sigtunahamn",
      title: "Hamnkamera · Strandpromenaden & Sigtuna hamn kl. 23:01",
      kind: "cctv",
      stage: 4,
      stamp: "ÖVERVAKNINGSKAMERA",
      source: "Sigtuna hamn · Mastkamera Östra piren · 23:01",
      summary: "Kl. 23:01 fångar hamnkameran en man i mörk linnekavaj med en tung mörkgrön kapellväska på väg mot båtskjulslängan vid Sigtuna hamn!",
      body:
        "Stillbild från hamnkameran vid Sigtuna hamn, 450 meter öster om Strandudden längs Strandpromenaden. Klockan 23:01 — exakt 11 minuter efter utpassagen från Båthuspaviljongen kl. 22:50 — passerar en man i mörk linnekavaj i snabb takt österut mot båtskjulen. Granska de tre detaljerna i bilden.",
      photo: {
        src: "/cases/sigtuna/photo-sigtunahamn.jpg",
        alt: "Övervakningsbild i ljus midsommarskymning från Sigtuna hamn med en hastande man i mörk linnekavaj bärande en tung mörkgrön kapellväska förbi båtskjulen",
        hiddenClues: [
          {
            id: "clue-linnekavaj",
            label: "Hastande man i mörk marinblå linnekavaj — exakt samma klädsel som Martin bar på middagen",
            x: 34,
            y: 48,
            radius: 13,
          },
          {
            id: "clue-kapellvaska",
            label: "Tung mörkgrön vaxad kapellväska i höger hand — matchar den avrivna väven i Båthuspaviljongen",
            x: 42,
            y: 66,
            radius: 13,
          },
          {
            id: "clue-batskjul",
            label: "Båtskjulslängan längs Sigtunafjärden — personen viker rakt in mot båtskjul #09",
            x: 78,
            y: 52,
            radius: 14,
          },
        ],
      },
    },
    {
      id: "anpr-ruinparkering",
      title: "Parkeringskamera (ANPR) · Gästparkeringen vid S:t Olofs ruin",
      kind: "logg",
      stage: 4,
      stamp: "KAMERALOGG",
      source: "Sigtuna centrum · Infartskamera S:t Olofs ruin",
      summary: "Martin Lindholms bil stod kvar på parkeringen vid S:t Olofs ruin ända till kl. 23:18 — han körde aldrig mot Arlanda kl. 22:25!",
      body:
        "Infarts- och utfartskameran vid gästparkeringen bakom S:t Olofs ruin (300 m från Strandudden) visar att Martin Lindholms bil stod parkerad där från 18:48 ända till kl. 23:18. Dessutom visar kameran att Göran Sjöbergs bil aldrig lämnade Sigtuna förrän kl. 23:14.",
      table: {
        headers: ["Tid", "Registrerad bil", "Riktning", "Kommentar"],
        rows: [
          ["22:21", "Viktor Holm (skåpbil)", "Utfart norrut", "Stämmer med Knivsta-kvittot 22:44"],
          ["23:14", "Göran Sjöberg (kombi)", "Utfart norrut", "Lämnade Sigtuna 59 min senare än påstått"],
          ["23:18", "Martin Lindholm (sedan)", "Utfart väg 263", "Stod kvar i Sigtuna under hela mordet!"],
        ],
      },
    },
    {
      id: "arlanda-ankomstlogg",
      title: "Kontroll · Arlanda flygplats ankomst 22:45 & korttidsparkering",
      kind: "tidtabell",
      stage: 4,
      source: "Poliskontroll · Arlanda Terminal 5",
      summary: "Ingen bil registrerad på Martin Lindholm körde in på Arlanda mellan 22:00 och 23:30 — och klienten han nämnde landade redan kl. 16:10.",
      body:
        "Avstämning mot Arlandas infartskameror och flygankomstlistor visar att Martin Lindholms bil aldrig passerade Arlanda (16 km från Sigtuna) under midsommarafton. Den utländska klient han hänvisade till reste dessutom in redan på eftermiddagen kl. 16:10 och tog Arlanda Express till Stockholm.",
    },
    {
      id: "mastlogg-sigtuna",
      title: "Mobilmastlogg · Martin Lindholms telefon",
      kind: "logg",
      stage: 4,
      stamp: "TELEOPERATÖRSUTDRAG",
      source: "Basstationslogg · Sigtuna & Märsta",
      summary: "Kl. 22:34 tog Martin emot samtal från Birgitta på masten Sigtuna Strand, stängde av mobilen 22:37–23:06 och slog på den vid Sigtuna Hamn kl. 23:07!",
      body:
        "Basstationsloggen slår sönder Arlanda-alibit totalt. Telefonen lämnade aldrig Sigtuna förrän kl. 23:18.",
      table: {
        headers: ["Tid", "Basstation / Sektor", "Händelse"],
        rows: [
          ["22:34", "Sigtuna Strand / Sigtunafjärden", "Inkommande samtal från Birgitta Ekström (1 min 22 sek)"],
          ["22:37", "Sigtuna Strand / Sigtunafjärden", "Telefonen sätts i flygplansläge / stängs av"],
          ["23:07", "Sigtuna Hamn / Stora gatan Östra", "Telefonen slås på intill båtskjulslängan"],
          ["23:18", "Sigtuna Centrum / S:t Olofs ruin", "Avfärd med bil österut på väg 263"],
          ["23:28", "Märsta / Väg 263 (9 km)", "Passerar Märsta 10 minuter efter avfärd"],
        ],
      },
    },
    {
      id: "samtalslista-birgitta",
      title: "Samtalslista · Birgitta Ekströms sista samtal kl. 22:34",
      kind: "logg",
      stage: 4,
      source: "Teleoperatör · Birgitta Ekström",
      summary: "Kl. 22:34 ringde Birgitta till Martin Lindholm — båda telefonerna låg då på samma basstation vid Sigtuna Strand!",
      body:
        "Nio minuter efter att Martin påstod att han kört mot Arlanda ringde Birgitta honom kl. 22:34. Samtalet varade i 1 minut och 22 sekunder och kopplades upp via exakt samma basstation vid Sigtuna Strand.",
    },
    {
      id: "vittne-goran-hamn",
      title: "Vittnesmål · Göran Sjöbergs iakttagelse vid Sigtuna hamn kl. 23:01",
      kind: "vittne",
      stage: 4,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Kompletterande polisförhör · Sigtuna",
      summary: "Göran erkänner att han stannade i Sigtuna hamn och reparerade sin jolle — och såg Martin Lindholm skynda in i båtskjul #09 kl. 23:01 med en grön kapellväska!",
      body:
        "När Göran konfronteras med att hans bil inte lämnade Sigtuna förrän 23:14 berättar han sanningen: han hade råkat repa en grannes bryggstolpe med sin jolle tidigare på dagen och lagade den i smyg nere i Sigtuna hamn. Exakt kl. 23:01 såg han Martin Lindholm komma gående i snabb takt längs Strandpromenaden i mörk linnekavaj med en tung mörkgrön kapellväska och låsa upp båtskjul #09.",
    },
    {
      id: "hyresavtal-batskjul-09",
      title: "Hyresavtal · Båtskjul #09 vid Sigtuna hamn",
      kind: "brev",
      stage: 4,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Sigtunafjärdens Båtskjulssamfällighet (fiktiv)",
      summary: "Båtskjul #09 vid östra delen av Sigtuna hamn hyrs sedan i februari av Martin Lindholm / Uppland Egendom & Juridik AB.",
      body:
        "Hyreskontrakt för förråds- och båtskjul #09 längs båtskjulslängan i Sigtuna hamn, 450 meter öster om Strandudden (6–8 minuters gångväg). Kontraktet är undertecknat av Martin Lindholm för 'förvaring av båtkapell och arkivmaterial'.",
      exhibit: "document",
    },

    // ================= ETAPP 5 =================
    {
      id: "beslag-batskjul-09",
      title: "Beslagsprotokoll · Husrannsakan i båtskjul #09, Sigtuna hamn",
      kind: "rapport",
      stage: 5,
      stamp: "BESLAG · UPPLÅST VIA FÖRHÖR",
      source: "Polisen Uppland · Husrannsakan kl. 01:15",
      summary: "Den 2,0 kg tunga skeppsklockan i gjuten mässing inlindad i grön kapellväv, reservbricka #07, äkta silver-Sigtunakronan (580 g) och Skifte 4:18-akten säkrade!",
      body:
        "Vid omedelbar husrannsakan i båtskjul #09 vid Sigtuna hamn säkrar polisen en mörkgrön vaxad kapellväska undangömd under durken. Inuti väskan ligger: (1) Båthuspaviljongens saknade skeppsklocka i gjuten mässing (2,0 kg) med brättet inlindat i den avrivna gröna kapellväven och synliga blodspår, (2) herrgårdens stulna reservbricka #07, (3) den äkta silverreplikan Sigtunakronan (580 g sterlingsilver), samt (4) en kopia av den förfalskade avstyckningshandlingen för Skifte 4:18.",
    },
    {
      id: "exhibit-skeppsklocka",
      title: "Beslagsfoto · Skeppsklocka i gjuten mässing & grön kapellväv",
      kind: "exhibit",
      stage: 5,
      summary: "Kriminaltekniskt foto av den 2,0 kg tunga skeppsklockan med avriven grön kapellväv och blodspår längs mässingsbrättet.",
      body:
        "Närbild från beslaget i båtskjul #09. Den cirkelformade mässingskanten stämmer exakt med rättsläkarens skadebild, och revan i den mörkgröna vaxade kapellväven passar kant-i-kant med triangeln som hittades på golvet i Båthuspaviljongen.",
      photo: {
        src: "/cases/sigtuna/exhibit-skeppsklocka.jpg",
        alt: "Tung skeppsklocka i gjuten mässing delvis inlindad i mörkgrön vaxad kapellväv med svaga blodspår längs brättet",
        hiddenClues: [],
      },
    },
    {
      id: "labb-klocka-request",
      title: "NFC-uppdrag · DNA & fingeravtryck på skeppsklockan",
      kind: "lab",
      stage: 5,
      summary: "Begär snabbspårsanalys hos NFC på den beslagtagna skeppsklockan i mässing och den gröna kapellväven.",
      body:
        "Kriminalteknikern har säkrat blodspår längs klockbrättet och latenta avtryck på insidan av kläppen och den vaxade kapellväven. Skicka direkt till NFC för slutgiltig bindning inför åtal.",
      lab: {
        pendingText: "NFC kör DNA- och fingeravtrycksanalys på skeppsklockan i mässing...",
        resultEvidenceId: "labb-klocka-result",
        unlockAfterClues: 0,
        requestableFindingId: "klocka-dna",
      },
    },
    {
      id: "labb-klocka-result",
      title: "NFC-slutrapport · Birgittas blod & Martin Lindholms tumavtryck/DNA på skeppsklockan",
      kind: "lab",
      stage: 5,
      stamp: "AVGÖRANDE BEVIS",
      source: "Nationellt forensiskt centrum · Linköping",
      summary: "Blodet på mässingsbrättet är Birgitta Ekströms; på insidan av den gröna kapellväven och klockbygeln finns Martin Lindholms tumavtryck och DNA!",
      body:
        "1. Blodspåren längs skeppsklockans undre brätte tillhör med >99,999 % sannolikhet Birgitta Ekström.\n2. På klockans övre fästbygel och insidan av den mörkgröna vaxade kapellväven har ett komplett höger tumavtryck samt kontakt-DNA tillhörande Martin Lindholm säkrats.\n3. Rivkanten i kapellväven passar fysiskt 100 % mot den trekantiga tygbiten från Båthuspaviljongens golv.",
    },
    {
      id: "skeppsklocka-inventarie",
      title: "Inventarieblad · Båthuspaviljongens skeppsklocka (1912)",
      kind: "register",
      stage: 5,
      source: "Stiftelsen Mälarkronan · Inventarieregister",
      summary: "Bekräftar att skeppsklockan i gjuten mässing (2,0 kg, diameter 19 cm) hängde på Båthuspaviljongens entrébjälke.",
      body:
        "Inventariepost #14: Skeppsklocka i gjuten mässing från 1912, vikt 2,0 kg, fäst på smideskrok över entrédörren inne i Båthuspaviljongen. Saknades direkt efter överfallet kl. 22:47.",
      exhibit: "document",
    },
  ],
  testimonies: [
    {
      id: "test-cecilia-stora-gatan",
      suspectId: "cecilia",
      title: "Cecilia frias — och bekräftar Birgittas oro för 680 000 kr",
      body:
        "Grannens observation kl. 22:41 och 22:50 bekräftar Cecilias promenad längs Stora gatan helt. Hon bryter ihop när hon ser Birgittas oskickade SMS och berättar att Birgitta bad Martin lämna fram originalpärmarna för Skifte 4:18 och renoveringsfonden redan under kvällen.",
    },
    {
      id: "test-hanna-nyckel",
      suspectId: "hanna",
      title: "Hanna erkänner det olåsta nyckelskåpet — hushållerskan hörde och såg",
      body:
        "Inför passerloggen och fotot från hallen erkänner Hanna gråtande att hon glömde låsa nyckelskåpet före middagen för att vaktmästaren behövde en förrådsnyckel. Köksloggen kl. 22:45–22:48 friar henne från överfallet kl. 22:47, och hennes uppgift leder polisen direkt till hushållerskans observation i hallen kl. 22:28.",
      timelineEventId: "tl-nyckelskap",
    },
    {
      id: "test-viktor-skifte",
      suspectId: "viktor",
      title: "Viktor frias av Knivsta-kvittot — och avslöjar Martins förfalskade 4:18-handling",
      body:
        "Bensinkvittot och kameran i Knivsta kl. 22:44 friar Viktor helt. När han ser lantmäteriets äkta utdrag blir han rasande och överlämnar mejl och kopior som visar att det var Martin Lindholm som skapade den falska avstyckningen och begärde utbetalningar ur renoveringsfonden — vilket öppnar akutrevisionen av stiftelsens konton.",
    },
    {
      id: "test-martin-ekonomi",
      suspectId: "martin",
      title: "Martin pressas om de 680 000 kronorna och borgensskulden",
      body:
        "Inför revisionsutdraget på 680 000 kr, Birgittas anteckning och NFC-svaret på den gröna kapellväven tappar Martin fattningen ett ögonblick. Han hävdar att de tre utbetalningarna bara var 'tillfälliga klientlån' för att täcka en akut privat borgen — men polisens genomgång låser genast upp kravmejlet på exakt 680 000 kr.",
      timelineEventId: "tl-mote-bathus",
    },
    {
      id: "test-goran-uppsala",
      suspectId: "goran",
      title: "Göran erkänner sin vita lögn — och pekar ut Martin vid båtskjul #09 kl. 23:01",
      body:
        "Ställd mot parkeringskameran vid S:t Olofs ruin (utfart 23:14) medger Göran skamset att han stannade i Sigtuna hamn för att laga en repad bryggstolpe. I utbyte berättar han att han såg Martin Lindholm skynda förbi båtskjulslängan kl. 23:01 med en tung mörkgrön kapellväska och låsa upp båtskjul #09.",
      timelineEventId: "tl-sigtuna-hamn",
    },
    {
      id: "test-martin-alibi",
      suspectId: "martin",
      title: "Arlanda-alibit krossas helt — båtskjul #09 kopplas till Martin",
      body:
        "När hamnkameran från Sigtuna hamn kl. 23:01, Arlandas tomma infartslogg och basstationsloggen från Sigtuna Strand kl. 22:34 och Sigtuna Hamn kl. 23:07 läggs framför honom tystnar Martin. Han vägrar svara på vad han gjorde nere vid båtskjulen, men registret visar att han själv hyr båtskjul #09.",
    },
    {
      id: "test-martin-batskjul",
      suspectId: "martin",
      title: "Husrannsakan i båtskjul #09 beordras omedelbart",
      body:
        "Konfronterad med hyresavtalet för båtskjul #09, hushållerskans iakttagelse kl. 22:28 och Görans vittnesmål från Sigtuna hamn kl. 23:01 begär Martin omedelbart försvarare. Jouråklagaren beslutar om husrannsakan i båtskjul #09.",
      timelineEventId: "tl-beslag",
    },
  ],
  interrogations: [
    {
      id: "int-cecilia-stora-gatan",
      suspectId: "cecilia",
      claimId: "cecilia-promenad",
      evidenceIds: ["vittne-granne-stora-gatan", "sms-birgitta-utkast"],
      testimonyId: "test-cecilia-stora-gatan",
      success: "Cecilias promenad längs Stora gatan bekräftas — och hon bekräftar Birgittas konfrontation om renoveringsfonden!",
    },
    {
      id: "int-hanna-nyckel",
      suspectId: "hanna",
      claimId: "hanna-nyckelskap",
      evidenceIds: ["passerlogg-bryggport", "photo-hall", "kokslarm-herrgard"],
      testimonyId: "test-hanna-nyckel",
      unlocksEvidenceIds: ["vittne-hushallerska"],
      success: "Hanna erkänner det olåsta nyckelskåpet — och hushållerskans vittnesmål om Martin kl. 22:28 låses upp!",
    },
    {
      id: "int-viktor-skifte",
      suspectId: "viktor",
      claimId: "viktor-knivsta",
      evidenceIds: ["kvitto-knivsta-bensin", "lantmateri-skifte-418"],
      testimonyId: "test-viktor-skifte",
      unlocksEvidenceIds: ["ekonomi-malarkronan"],
      success: "Viktor frias av Knivsta-kvittot — och hans uppgifter om Skifte 4:18 låser upp revisionsutdraget på 680 000 kr!",
    },
    {
      id: "int-martin-ekonomi",
      suspectId: "martin",
      claimId: "martin-forvaltning",
      evidenceIds: ["ekonomi-malarkronan", "anteckning-birgitta", "labb-kapell-result"],
      testimonyId: "test-martin-ekonomi",
      unlocksEvidenceIds: ["mejl-borgen-uppsala"],
      success: "Martin vacklar inför de 680 000 kronorna och NFC-svaret — och kravmejlet om borgensskulden låses upp!",
    },
    {
      id: "int-goran-uppsala",
      suspectId: "goran",
      claimId: "goran-uppsala",
      evidenceIds: ["photo-sigtunahamn", "anpr-ruinparkering"],
      testimonyId: "test-goran-uppsala",
      unlocksEvidenceIds: ["vittne-goran-hamn"],
      success: "Göran erkänner att han var kvar i Sigtuna hamn — och hans vittnesmål om Martin vid båtskjul #09 kl. 23:01 låses upp!",
    },
    {
      id: "int-martin-alibi",
      suspectId: "martin",
      claimId: "martin-arlanda",
      evidenceIds: ["photo-sigtunahamn", "arlanda-ankomstlogg", "mastlogg-sigtuna"],
      testimonyId: "test-martin-alibi",
      unlocksEvidenceIds: ["hyresavtal-batskjul-09"],
      success: "Arlanda-alibit faller helt — och hyresavtalet för båtskjul #09 i Sigtuna hamn låses upp!",
    },
    {
      id: "int-martin-batskjul",
      suspectId: "martin",
      claimId: "martin-batskjul",
      evidenceIds: ["hyresavtal-batskjul-09", "vittne-hushallerska", "vittne-goran-hamn"],
      testimonyId: "test-martin-batskjul",
      unlocksEvidenceIds: ["beslag-batskjul-09"],
      success: "Åklagaren ger klartecken — beslagsprotokollet från husrannsakan i båtskjul #09 är nu upplåst!",
    },
  ],
  timeline: [
    {
      id: "tl-nyckelskap",
      time: "22:28",
      title: "Reservbricka #07 tas ur det olåsta hallskåpet",
      detail: "Hushållerskan ser Martin Lindholm ensam vid nyckelskåpet i hallen, tre minuter efter att han påstod att han kört mot Arlanda.",
      unlockedBy: { type: "testimony", id: "test-hanna-nyckel" },
    },
    {
      id: "tl-mote-bathus",
      time: "22:34",
      title: "Birgitta ringer Martin — båda på masten Sigtuna Strand",
      detail: "Birgitta konfronterar Martin om Skifte 4:18 och de 680 000 kronorna; kl. 22:37 stänger Martin av mobilen.",
      unlockedBy: { type: "testimony", id: "test-martin-ekonomi" },
    },
    {
      id: "tl-inpassage",
      time: "22:41",
      title: "Reservbricka #07 låser upp Båthuspaviljongen",
      detail: "Passerloggen visar inpassage med den stulna reservbrickan #07 sex minuter före överfallet.",
      unlockedBy: { type: "evidence", id: "passerlogg-bryggport" },
    },
    {
      id: "tl-overfall",
      time: "22:47",
      title: "Överfallet i Båthuspaviljongen",
      detail: "Bordsuret stannar kl. 22:47 och vibrationssensorn slår ut när Birgitta slås ned med den 2,0 kg tunga skeppsklockan i mässing.",
      unlockedBy: { type: "stage", id: "etapp-1" },
    },
    {
      id: "tl-sigtuna-hamn",
      time: "23:01",
      title: "Martin fångas vid Sigtuna hamn med grön kapellväska",
      detail: "Hamnkameran och Göran Sjöberg ser Martin skynda längs Strandpromenaden in i båtskjul #09; mobilen slås på kl. 23:07.",
      unlockedBy: { type: "testimony", id: "test-goran-uppsala" },
    },
    {
      id: "tl-beslag",
      time: "01:15",
      title: "Husrannsakan i båtskjul #09 säkrar skeppsklockan & Sigtunakronan",
      detail: "Polisen beslagtar skeppsklockan med blod och DNA, reservbricka #07 och den äkta 580-grams silverreplikan Sigtunakronan.",
      unlockedBy: { type: "testimony", id: "test-martin-batskjul" },
    },
  ],
  stages: [
    {
      id: "etapp-1",
      number: 1,
      introAudioUrl: "/audio/sigtuna/intro-etapp-1.mp3",
      introAudioTranscript:
        "Etapp ett. Båthuspaviljongen vid Sigtunafjärden. En ljus midsommarnatt på Strandudden Herrgård har Birgitta Ekström hittats livlös bakom en låst dörr utan brytmärken. Lyssna igenom brottsplatsprotokollet och rättsläkarens utlåtande, studera gästlistan och granska detaljerna i fotot från Båthuspaviljongen för att fastställa det exakta klockslaget för överfallet.",
      kind: "deduction",
      title: "Etapp 1 · Båthuspaviljongen vid Sigtunafjärden",
      prompt: "Vilket exakt klockslag inträffade överfallet i Båthuspaviljongen?",
      placeholder: "Klockslag (t.ex. 22:30)",
      answers: ["22:47", "2247", "22.47", "kl 22:47", "kl. 22:47"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: ["photo-bathus", "rattslakare-birgitta"],
      paths: [
        { evidenceIds: ["photo-bathus", "rattslakare-birgitta"] },
      ],
      hints: [
        "Läs rättsläkarens dödsfönster (22:35–23:05) och leta efter ett föremål i brottsplatsfotot som stannade i samband med slaget.",
        "Titta på vänstra sidan av ekbordet i fotot från Båthuspaviljongen — där ligger ett vält antikt bordsur i mässing.",
        "Bordsuret stannade exakt kl. 22:47.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Dödsfönstret",
          whenMissingEvidenceIds: ["rattslakare-birgitta"],
          text: "Börja med brottsplatsprotokollet och rättsläkarens utlåtande för att ringa in dödstidpunkten.",
        },
        {
          level: 2,
          focusLabel: "Brottsplatsfotot",
          whenMissingHiddenClueIds: ["clue-bordsur-2247"],
          text: "Granska det välta bordsuret i mässing till vänster på ekbordet i fotot från Båthuspaviljongen.",
        },
        {
          level: 3,
          focusLabel: "Exakt klockslag",
          text: "Överfallet skedde kl. 22:47.",
        },
      ],
      success: "22:47 fastställt — nu granskar ni vilken nyckelbricka som låste upp Båthuspaviljongen sex minuter tidigare.",
    },
    {
      id: "etapp-2",
      number: 2,
      introAudioUrl: "/audio/sigtuna/intro-etapp-2.mp3",
      introAudioTranscript:
        "Etapp två. Den saknade reservbrickan. Sex minuter före överfallet låstes Båthuspaviljongen upp med herrgårdens egen passerbricka utan ett enda brytmärke. Granska fotot från stora hallen, kontrollera gästernas rörelser längs Stora gatan och i köksgången, och skicka den avrivna gröna kapellväven till NFC för att ta reda på vilken bricka som användes.",
      kind: "deduction",
      title: "Etapp 2 · Den saknade reservbrickan",
      prompt: "Vilket nummer har reservbrickan som låste upp Båthuspaviljongen kl. 22:41?",
      placeholder: "Bricknummer (t.ex. #01)",
      answers: ["07", "7", "#07", "#7", "bricka 07", "bricka #07", "reservbricka 07", "reservbricka #07"],
      requiresTestimonyIds: ["test-hanna-nyckel"],
      requiresEvidenceIds: ["vittne-hushallerska"],
      paths: [
        { testimonyIds: ["test-hanna-nyckel"], evidenceIds: ["vittne-hushallerska"] },
      ],
      hints: [
        "Granska det öppna nyckelskåpet på vänster vägg i fotot från stora hallen och jämför med bryggportens kodlogg.",
        "Konfrontera Hanna Berglund med kodloggen, hallfotot och köksingångens larmlogg så låses hushållerskans vittnesmål upp.",
        "Det var reservbricka #07 som togs ur hallskåpet kl. 22:28 och låste upp Båthuspaviljongen kl. 22:41.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Stora hallen",
          whenMissingHiddenClueIds: ["clue-nyckelskap-07"],
          text: "Undersök det öppna nyckelskåpet på vänster vägg i fotot från stora hallen.",
        },
        {
          level: 2,
          focusLabel: "Förhör med Hanna",
          whenMissingTestimonyIds: ["test-hanna-nyckel"],
          text: "Konfrontera Hanna Berglund med kodloggen, hallfotot och köksingångens larmlogg.",
        },
        {
          level: 3,
          focusLabel: "Bricknummer",
          text: "Gärningsmannen använde reservbricka #07.",
        },
      ],
      success: "Reservbricka #07 bekräftad — och hushållerskan såg Martin Lindholm ensam vid nyckelskåpet kl. 22:28!",
    },
    {
      id: "etapp-3",
      number: 3,
      introAudioUrl: "/audio/sigtuna/intro-etapp-3.mp3",
      introAudioTranscript:
        "Etapp tre. Skifte fyra arton. I Birgittas efterlämnade aktmapp pekar allt mot en omfattande förfalskning kring Stranduddens södra sjötomt och en utbytt silverkrona. Kontrollera byggherrens resa till Knivsta, invänta NFC-analysen av den gröna kapellväven och följ pengaspåret i stiftelsens renoveringsfond.",
      kind: "deduction",
      title: "Etapp 3 · Skifte 4:18 och renoveringsfonden",
      prompt: "Hur stort belopp i kronor har förskingrats ur Stiftelsen Mälarkronans renoveringsfond?",
      placeholder: "Belopp i kronor (t.ex. 250 000)",
      answers: ["680000", "680 000", "680000 kr", "680 000 kr", "680 000 kronor", "680000 kronor", "680 000 sek"],
      requiresTestimonyIds: ["test-martin-ekonomi"],
      requiresEvidenceIds: ["ekonomi-malarkronan", "mejl-borgen-uppsala"],
      paths: [
        { testimonyIds: ["test-martin-ekonomi"], evidenceIds: ["ekonomi-malarkronan", "mejl-borgen-uppsala"] },
      ],
      hints: [
        "Förhör Viktor Holm med Knivsta-kvittot och lantmäteriutdraget så låses revisionsutdraget för renoveringsfonden upp.",
        "Se till att NFC-analysen av kapellväven är klar och konfrontera sedan Martin Lindholm med revisionsutdraget, Birgittas anteckning och NFC-svaret.",
        "Exakt 680 000 kronor förskingrades i tre falska fakturor ur renoveringsfonden.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Viktor & Skifte 4:18",
          whenMissingEvidenceIds: ["ekonomi-malarkronan"],
          text: "Förhör Viktor Holm med Knivsta-kvittot och lantmäteriutdraget för att låsa upp stiftelsens revisionsutdrag.",
        },
        {
          level: 2,
          focusLabel: "Pressa Martin",
          whenMissingTestimonyIds: ["test-martin-ekonomi"],
          text: "Slutför NFC-analysen på den gröna kapellväven och konfrontera Martin Lindholm med revisionsutdraget, Birgittas anteckning och NFC-svaret.",
        },
        {
          level: 3,
          focusLabel: "Förskingrat belopp",
          text: "Det förskingrade beloppet är 680 000 kr.",
        },
      ],
      success: "680 000 kronor fastställt — nu återstår att krossa Martin Lindholms alibi om bilfärden till Arlanda!",
    },
    {
      id: "etapp-4",
      number: 4,
      introAudioUrl: "/audio/sigtuna/intro-etapp-4.mp3",
      introAudioTranscript:
        "Etapp fyra. Den omöjliga resan mot Arlanda. Martin Lindholm hävdar att han körde österut mot Märsta och Arlanda redan tjugotvå tjugofem. Men kamerorna vid Sankt Olofs ruin, Arlandas infartslogg, basstationerna och hamnkameran nere vid Sigtuna hamn berättar en helt annan historia. Fastställ klockslaget då han fångades längs Strandpromenaden.",
      kind: "deduction",
      title: "Etapp 4 · Den omöjliga resan mot Arlanda",
      prompt: "Vilket klockslag fångades Martin Lindholm av hamnkameran vid Sigtuna hamn?",
      placeholder: "Klockslag (t.ex. 23:00)",
      answers: ["23:01", "2301", "23.01", "kl 23:01", "kl. 23:01"],
      requiresTestimonyIds: ["test-martin-alibi"],
      requiresEvidenceIds: ["hyresavtal-batskjul-09"],
      paths: [
        { testimonyIds: ["test-martin-alibi"], evidenceIds: ["hyresavtal-batskjul-09"] },
      ],
      hints: [
        "Granska alla tre dolda detaljerna på hamnkameran från Sigtuna hamn och jämför med Arlandas ankomstlogg och mobilmastloggen.",
        "Konfrontera Martin Lindholm om hans Arlanda-alibi med hamnkameran, Arlandas kontroll och mobilmastloggen.",
        "Hamnkameran vid Sigtuna hamn fångade Martin Lindholm exakt kl. 23:01.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Sigtuna hamn",
          whenMissingHiddenClueIds: ["clue-linnekavaj", "clue-kapellvaska", "clue-batskjul"],
          text: "Granska alla tre dolda detaljer i hamnkamerabilden från Sigtuna hamn.",
        },
        {
          level: 2,
          focusLabel: "Krossa Arlanda-alibit",
          whenMissingTestimonyIds: ["test-martin-alibi"],
          text: "Konfrontera Martin Lindholm om Arlanda-resan med hamnkameran, Arlandas kontroll och mobilmastloggen.",
        },
        {
          level: 3,
          focusLabel: "Exakt klockslag",
          text: "Martin fångades på hamnkameran vid Sigtuna hamn kl. 23:01.",
        },
      ],
      success: "Kl. 23:01 vid Sigtuna hamn fastställt — och hyresavtalet visar att båtskjul #09 står på Martin Lindholm!",
    },
    {
      id: "etapp-5",
      number: 5,
      introAudioUrl: "/audio/sigtuna/intro-etapp-5.mp3",
      introAudioTranscript:
        "Etapp fem. Sista beviset vid båtskjul nio. Nu ligger alla pusselbitar kring Strandudden och Sigtuna hamn inom räckhåll. Kontrollera sjökaptenens iakttagelse i hamnen, pressa Martin om båtskjul nio för att säkra husrannsakan, och invänta det slutliga NFC-svaret innan ni väcker åtal.",
      kind: "accusation",
      title: "Etapp 5 · Slutligt åtal i Sigtuna",
      prompt: "Sammanställ åtalet: vem mördade Birgitta Ekström, med vilket motiv, vapen, plats och tidpunkt — samt vilka avgörande bevis binder gärningsmannen?",
      requiresTestimonyIds: ["test-martin-batskjul"],
      requiresEvidenceIds: ["beslag-batskjul-09", "labb-klocka-result"],
      paths: [
        { testimonyIds: ["test-martin-batskjul"], evidenceIds: ["beslag-batskjul-09", "labb-klocka-result"] },
      ],
      hints: [
        "Se till att du förhört Göran Sjöberg om Uppsala-resan så hans hamnvittnesmål låses upp, och konfrontera sedan Martin Lindholm om båtskjul #09.",
        "Skicka skeppsklockan i gjuten mässing från husrannsakan till NFC så att DNA- och fingeravtrycksrapporten låses upp.",
        "Åtala Martin Lindholm för mordet i Båthuspaviljongen kl. 22:47 (22:35–23:05) med skeppsklockan i gjuten mässing.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Husrannsakan i båtskjul #09",
          whenMissingTestimonyIds: ["test-martin-batskjul"],
          text: "Konfrontera Martin Lindholm om båtskjul #09 med hyresavtalet, hushållerskans vittnesmål och Görans observation i hamnen.",
        },
        {
          level: 2,
          focusLabel: "NFC-svar på skeppsklockan",
          whenMissingEvidenceIds: ["labb-klocka-result"],
          text: "Beställ NFC-analys på skeppsklockan från båtskjul #09 och invänta slutrapporten.",
        },
        {
          level: 3,
          focusLabel: "Slutligt åtal",
          text: "Åtala Martin Lindholm för mordet i Båthuspaviljongen kl. 22:47 (22:35–23:05) med skeppsklockan i mässing för att dölja förskingringen på 680 000 kr och det förfalskade Skifte 4:18.",
        },
      ],
      success: "Åtalet är väckt — TV-upplösningen spelas upp!",
    },
  ],
  solution: {
    culpritId: "martin",
    culpritName: "Martin Lindholm",
    motiveId: "motive-forskingring-680",
    decisiveId: "decisive-klocka-batskjul09",
    brokenAlibi:
      "Martin påstod att han körde till Arlanda (16 km, 15 min) kl. 22:25, men hans bil stod kvar vid S:t Olofs ruin till kl. 23:18. Kl. 22:34 låg hans mobil kvar på masten Sigtuna Strand, och efter mordet kl. 22:47 (utpassage 22:50) fångades han till fots vid Sigtuna hamn kl. 23:01 innan han slog på mobilen vid båtskjulen kl. 23:07.",
    motive:
      "För att lösa en akut privat borgensskuld på 680 000 kronor förfalskade Martin avstyckningen av Skifte 4:18, slussade 680 000 kr ur Stiftelsen Mälarkronans renoveringsfond och bytte ut silverreplikan Sigtunakronan mot en tennkopia. När Birgitta avslöjade allt på midsommarafton tystade han henne.",
    decisive:
      "Husrannsakan i båtskjul #09 vid Sigtuna hamn gav den 2,0 kg tunga skeppsklockan i gjuten mässing inlindad i grön kapellväv (med Birgittas blod och Martins tumavtryck/DNA), reservbricka #07 samt den äkta silverreplikan Sigtunakronan.",
    summary:
      "Martin Lindholm tog reservbricka #07 ur hallskåpet kl. 22:28, låste upp Båthuspaviljongen kl. 22:41 och slog ned Birgitta Ekström kl. 22:47 med den 2,0 kg tunga skeppsklockan i gjuten mässing inlindad i mörkgrön vaxad kapellväv. Han skyndade 450 m längs Strandpromenaden till Sigtuna hamn (kamera kl. 23:01), gömde bevisen i båtskjul #09 och körde därifrån först kl. 23:18.",
    reveal: [
      "Inför midsommarafton fick Birgitta Ekström lantmäteriets originalutdrag som avslöjade att Skifte 4:18 var förfalskat, att 680 000 kr saknades i renoveringsfonden och att silverkronan var utbytt.",
      "Klockan 22:28 — tre minuter efter att Martin påstod att han kört mot Arlanda — såg hushållerskan honom plocka åt sig reservbricka #07 ur det olåsta hallskåpet.",
      "Efter Birgittas samtal kl. 22:34 stängde Martin av mobilen, låste upp Båthuspaviljongen med bricka #07 kl. 22:41, lyfte ned den 2,0 kg tunga skeppsklockan i gjuten mässing, lindade in den i grön kapellväv och slog ned Birgitta exakt kl. 22:47.",
      "Efter utpassagen kl. 22:50 gick han 450 meter längs Strandpromenaden till Sigtuna hamn, där både hamnkameran och Göran Sjöberg såg honom kl. 23:01 med den gröna kapellväskan på väg in i båtskjul #09.",
      "Vid husrannsakan i båtskjul #09 säkrade polisen skeppsklockan med Birgittas blod och Martins tumavtryck/DNA, reservbricka #07 och den äkta silverreplikan Sigtunakronan.",
    ],
    motives: [
      {
        id: "motive-forskingring-680",
        label: "Förskingring på 680 000 kr, förfalskat Skifte 4:18 & utbytt silverkrona (akut borgensskuld)",
      },
      {
        id: "motive-utstallning",
        label: "Styrelsetvist om sommarutställningar på Strandudden Herrgård",
      },
      {
        id: "motive-brygga",
        label: "Oenighet om båtplatser och vinterförvaring vid Stranduddens brygga",
      },
    ],
    decisiveOptions: [
      {
        id: "decisive-klocka-batskjul09",
        label: "Beslaget i båtskjul #09 (skeppsklockan, äkta Sigtunakronan & bricka #07) + NFC-DNA",
      },
      {
        id: "decisive-hamnkamera",
        label: "Hamnkameran vid Sigtuna hamn kl. 23:01 + parkeringskameran vid S:t Olofs ruin",
      },
      {
        id: "decisive-sms",
        label: "Birgittas oskickade SMS-utkast till Cecilia kl. 22:36",
      },
    ],
    prosecution: {
      culprit: ["martin", "martin lindholm", "lindholm"],
      motive: [
        "motive-forskingring-680",
        "680 000",
        "680000",
        "förskingring",
        "skifte 4:18",
        "4:18",
        "förfalskat",
        "borgensskuld",
        "silverkrona",
        "sigtunakronan",
      ],
      weapon: [
        "skeppsklocka",
        "skeppsklockan",
        "mässingsklocka",
        "skeppsklocka i mässing",
        "skeppsklocka i gjuten mässing",
        "klocka",
      ],
      scene: [
        "båthuspaviljongen",
        "strandudden",
        "strandudden herrgård",
        "paviljongen",
        "båthuset",
      ],
      window: ["22:47", "22:35–23:05", "22:35-23:05", "22.47", "22:41–22:50"],
      evidenceIds: [
        "labb-klocka-result",
        "beslag-batskjul-09",
        "photo-sigtunahamn",
        "anpr-ruinparkering",
        "mastlogg-sigtuna",
        "labb-kapell-result",
      ],
    },
    resolution: {
      introText:
        "Midsommarnattens bleka gryningsljus breder ut sig över Sigtunafjärden medan åklagaren prövar ert åtal punkt för punkt.",
      culprit: {
        correctLabel: "Martin Lindholm (fastighetsjurist & förvaltare)",
        explanation:
          "Martin Lindholm stod vid det olåsta nyckelskåpet kl. 22:28, hade ensam tillgång till både renoveringsfondens utbetalningar och kassaskåpet, och hans Arlanda-alibi krossades helt av kameror och mobilmaster.",
      },
      motive: {
        correctLabel: "Förskingring på 680 000 kr, förfalskat Skifte 4:18 & utbytt silverkrona",
        explanation:
          "Pressad av en akut privat borgensskuld på 680 000 kr förfalskade Martin avstyckningen av Skifte 4:18, slussade 680 000 kr ur renoveringsfonden och ersatte den äkta silverreplikan Sigtunakronan med en tennkopia.",
      },
      weapon: {
        correctLabel: "Skeppsklocka i gjuten mässing (2,0 kg) inlindad i mörkgrön vaxad kapellväv",
        explanation:
          "Martin lyfte ned Båthuspaviljongens 2,0 kg tunga skeppsklocka från smideskroken och lindade in brättet i mörkgrön vaxad kapellväv för att dämpa ljud och blodstänk.",
      },
      scene: {
        correctLabel: "Båthuspaviljongen vid Strandudden Herrgård, Sigtunafjärden",
        explanation:
          "Överfallet skedde inne i den låsta Båthuspaviljongen längst ut på bryggan, dit Martin släppte in sig med den stulna reservbrickan #07 kl. 22:41.",
      },
      window: {
        correctLabel: "Kl. 22:47 (rättsmedicinskt fönster 22:35–23:05)",
        explanation:
          "Bricka #07 öppnade dörren kl. 22:41, mässingsbordsuret och vibrationssensorn registrerade slaget exakt kl. 22:47, och utpassagen skedde kl. 22:50.",
      },
      evidence: {
        correctLabel: "Beslaget i båtskjul #09 + NFC-DNA på skeppsklockan (samt Sigtuna hamn 23:01 & ANPR 23:18)",
        explanation:
          "Hamnkameran kl. 23:01, parkeringskameran vid S:t Olofs ruin (utfart 23:18) och masten vid Sigtuna Hamn kl. 23:07 ledde direkt till båtskjul #09, där skeppsklockan med Birgittas blod och Martins DNA säkrades.",
      },
      epilogue:
        "När midsommardagens morgonsol speglar sig i Sigtunafjärden och kyrkklockorna hörs bortifrån Mariakyrkan sitter Martin Lindholm anhållen för mord, grov förskingring och urkundsförfalskning. Den äkta silverreplikan Sigtunakronan och Stranduddens stränder är räddade åt framtiden — och lugnet lägger sig åter över Sveriges äldsta stad.",
      audioUrl: "/audio/sigtuna/sigtuna-upplosning.mp3",
      audioTranscript:
        "Midsommardagens första morgonljus glider sakta fram över Sigtunafjärden, Stora gatan och de gamla ruinerna i Sveriges äldsta stad. Nu ligger hela sanningen bakom mordet på Birgitta Ekström i öppen dager. Under två år hade fastighetsjuristen Martin Lindholm förvaltat Stiftelsen Mälarkronans ekonomi — och samtidigt hamnat i en akut privat borgensskuld på sexhundraåttio tusen kronor. För att rädda sig själv förfalskade han avstyckningshandlingarna för Stranduddens södra sjötomt, Skifte fyra arton, slussade ut exakt sexhundraåttio tusen kronor i tre falska fakturor ur renoveringsfonden och bytte ut stiftelsens historiska silverreplika Sigtunakronan mot en lättare tennkopia. Men dagen före midsommar fick Birgitta lantmäteriets originalutdrag och genomskådade hela bedrägeriet. Klockan tjugotvå tjugoåtta — tre minuter efter att Martin påstod att han kört österut mot Märsta och Arlanda — såg hushållerskan honom plocka åt sig reservbricka nummer sju ur det olåsta nyckelskåpet i stora hallen. Klockan tjugotvå trettiofyra ringde Birgitta honom medan båda telefonerna fortfarande låg på basstationen vid Sigtuna Strand. Martin stängde av sin mobil, låste upp Båthuspaviljongen med bricka nummer sju klockan tjugotvå fyrtioett, lyfte ned entrébjälkens två kilo tunga skeppsklocka i gjuten mässing, lindade in brättet i mörkgrön vaxad kapellväv och slog ned Birgitta exakt klockan tjugotvå fyrtiosju — i samma sekund som mässingsbordsuret på ekbordet stannade. Efter utpassagen klockan tjugotvå femtio skyndade han de fyrahundrafemtio metrarna längs Strandpromenaden mot Sigtuna hamn. Klockan tjugotre noll ett fångades han av både hamnkameran och sjökaptenen Göran Sjöberg när han bar in den tunga gröna kapellväskan i sitt hyrda båtskjul nummer nio, innan hans bil till slut lämnade parkeringen vid Sankt Olofs ruin klockan tjugotre arton. Vid husrannsakan i båtskjul nio säkrade polisen skeppsklockan med Birgittas blod och Martins tumavtryck och DNA, reservbricka nummer sju och den äkta silverreplikan Sigtunakronan. Fallet Midsommarnatten i Sigtuna är helt uppklart.",
    },
  },
  missFeedback:
    "Det spåret stämmer inte fullt ut — jämför klockslagen i kodloggen, hamnkameran vid Sigtuna hamn, parkeringskameran vid S:t Olofs ruin och mobilmasterna med de verkliga restiderna i Sigtuna.",
  cooldownFeedback: "Ta en kort paus och stäm av bevisen innan ni försöker igen.",
  catalog: {
    status: "upcoming",
    publicationStatus: "upcoming",
    locationLabel: "Sigtunafjärden & Stora gatan · Sigtuna, Uppland",
    durationLabel: "75–105 min",
    playersLabel: "1–6 spelare",
    priceOre: 12900,
    currency: "sek",
    teaser:
      "En ljus midsommarnatt vid Sigtunafjärden hittas Stiftelsen Mälarkronans testamentsexekutor livlös i den låsta Båthuspaviljongen. Ett förfalskat markskifte, 680 000 försvunna kronor, en tystnad skeppsklocka och en omöjlig bilfärd mot Arlanda krossar ett noggrant planerat alibi.",
    highlights: [
      "5 misstänkta med upplästa förhör och faktakollade alibin kring Stora gatan, Sigtuna hamn, Märsta, Arlanda, Knivsta & Uppsala",
      "NFC-analys av vaxad kapellväv & skeppsklocka, ANPR-logg vid S:t Olofs ruin, hamnkamera & 8 dolda bildledtrådar",
      "TV-upplösning i 8 steg med uppläst epilog",
    ],
    badge: "Kommande · Aktmapp 12",
    accentColor: "#264653",
    giftPlaceholder: "Trevlig deckarkväll vid Mälaren! Löser ni Midsommarnatten i Sigtuna?",
  },
};
