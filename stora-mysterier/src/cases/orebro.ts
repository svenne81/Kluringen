import type { MysteryCase } from "./types";

export const orebro: MysteryCase = {
  id: "orebro-slott",
  publicationStatus: "upcoming",
  title: "Klockslaget vid Svartån",
  subtitle: "Ett utbytt 1700-talsfickur, en regnig kammarafton och en sen passage över Kanslibron",
  location: "Svartåns Antikvariat & Kammargalleri, centrala Örebro · Närke",
  duration: "75–105 min",
  intro:
    "En regnig oktoberkväll i centrala Örebro, under en sluten antikvitetsutställning och kammarafton intill Örebro Slott, hittas den välrenommerade urmakarmästaren och dödsbokonservatorn Edvard Lindholm (69) livlös i värderingsvalvet på Svartåns Antikvariat & Kammargalleri. I sammetsasken ligger en modern urverkskopia i stället för det ovärderliga 1700-talsfickuret Hjälmar-kronometern 1784. Fem personer med koppling till kvällens utställning fanns i huset — och samtliga hävdar att de redan befann sig vid Järntorget, Stortorget, på tåget mot Kumla eller på 21:14-tåget från Örebro Centralstation mot Arboga.",
  victim: "Edvard Lindholm (69), urmakarmästare & antikvarisk dödsbokonservator",
  disclaimer:
    "Samtliga personer, gallerier, auktionshus, hotell, orkestrar, kaféer, urverk och företag i detta fall är helt fiktiva. Endast geografin kring Örebro Slott, Svartån, Kanslibron, Storbron, Järntorget, Stortorget, Stadsparken, Wadköping, Örebro Centralstation, Hjälmaren, Kumla och Arboga är verklig.",
  suspects: [
    {
      id: "martin",
      name: "Martin Ekblad",
      age: 46,
      role: "Auktionskommissarie & delägare, Närke Antik & Auktionshus",
      monogram: "ME",
      accent: "#3b5978",
      portrait: "/cases/orebro/suspect-martin.jpg",
      profile:
        "Driver det fiktiva bolaget Närke Antik & Auktionshus och är medarrangör för kvällens urmakarutställning vid Svartån. Har ansvarat för proveniensintyget och försäkringsvärderingen på 380 000 kronor för det sällsynta 1700-talsfickuret Hjälmar-kronometern 1784.",
      claimedAlibi:
        "Lämnade galleriet kl. 20:55, promenerade den dryga kilometern norrut till Örebro Centralstation och tog regionaltåget kl. 21:14 österut mot Arboga.",
      claims: [
        {
          id: "martin-proveniens",
          label: "Proveniensintyget och det inlämnade urverket i Hjälmar-kronometern 1784 är helt i sin ordning",
        },
        {
          id: "martin-arboga",
          label: "Lämnade galleriet kl. 20:55 och tog 21:14-tåget från Örebro Centralstation till Arboga",
        },
        {
          id: "martin-forrad",
          label: "Har varken rört passerkort #03 eller besökt någon förrådsbod längs Svartån mot Wadköping",
        },
      ],
      testimonyAudio: {
        url: "/audio/orebro/testimony-martin.mp3",
        durationHint: "0:32",
        transcript:
          "Edvard var en skicklig fackman men ibland onödigt petig kring äldre urverk. Proveniensintyget för Hjälmar-kronometern sjuttonhundraåttiofyra och värderingen på trehundraåttiotusen kronor är framtagna enligt alla regler. Jag lämnade galleriet klockan tjugo femtiofem, gick den dryga kilometern norrut till Örebro Centralstation och klev på tåget mot Arboga klockan tjugoett fjorton. Jag har aldrig rört passerkort nummer tre och har inget ärende bort mot Stadsparken eller Wadköping i ösregnet.",
        voiceDirection:
          "Polished, controlled Swedish male voice with a cool executive tone and subtle defensiveness.",
      },
    },
    {
      id: "birgitta",
      name: "Birgitta Holmén",
      age: 57,
      role: "Cellist & konstnärlig ledare, Slottsholmens Kammarensemble",
      monogram: "BH",
      accent: "#6e4d63",
      portrait: "/cases/orebro/suspect-birgitta.jpg",
      profile:
        "Leder kammarensemblen som spelade i galleriets övre sal under kvällen. Hade tidigare på dagen en högljudd dispyt med Edvard om akustiken och om att flytta ett antikt golvur ur konsertsalen.",
      claimedAlibi:
        "Avslutade konserten strax före kl. 21:00 och drack kvällste på Kafé Svartåbrinken vid Järntorget mellan kl. 21:10 och 22:00.",
      claims: [
        {
          id: "birgitta-kafe",
          label: "Satt på Kafé Svartåbrinken vid Järntorget hela timmen mellan kl. 21:10 och 22:00",
        },
      ],
      testimonyAudio: {
        url: "/audio/orebro/testimony-birgitta.mp3",
        durationHint: "0:29",
        transcript:
          "Ja, jag blev irriterad när Edvard vägrade flytta golvuret under vår repetition, men vi skakade hand före pausen. Direkt efter sista stycket packade jag cellon och gick de tvåhundra meterna upp till Kafé Svartåbrinken vid Järntorget. Klockan tjugoett tio satt jag med mitt te där och betalade notan tjugoett fyrtioåtta. Edvard nämnde i pausen att han hittat något graverande inne i fickuret, men han hann aldrig säga vem det gällde.",
        voiceDirection:
          "Composed, cultured Swedish female voice with a warm but direct cadence.",
      },
    },
    {
      id: "klas",
      name: "Klas Vesterlund",
      age: 63,
      role: "Dödsboförvaltare & jurist, Vesterlunds Juridik (Kumla)",
      monogram: "KV",
      accent: "#7a5c3b",
      portrait: "/cases/orebro/suspect-klas.jpg",
      profile:
        "Företräder dödsbodelägarna som äger Hjälmar-kronometern 1784. Har pressat Edvard på ett snabbt slutintyg så att auktionen kan genomföras innan höstterminens arvskifte.",
      claimedAlibi:
        "Lämnade galleriet kl. 20:40, promenerade till Örebro Centralstation och tog 21:02-tåget söderut till Kumla (12 minuters restid).",
      claims: [
        {
          id: "klas-kumla",
          label: "Lämnade galleriet kl. 20:40 och tog 21:02-tåget till Kumla där han handlade kl. 21:22",
        },
      ],
      testimonyAudio: {
        url: "/audio/orebro/testimony-klas.mp3",
        durationHint: "0:30",
        transcript:
          "Dödsboet ville få ut klockan på auktion i höst, så visst blev jag otålig när Edvard krävde en fullständig demontering av verket. Men jag gav mig av redan klockan tjugo fyrtio för att hinna med regionaltåget från Örebro Centralstation tjugoett noll två. Tåget till Kumla tar bara tolv minuter och jag köpte kvällstidningen i stationskiosken i Kumla klockan tjugoett tjugotvå. När jag gick ut från galleriet stod Martin kvar vid garderoben och studerade nyckelskåpet.",
        voiceDirection:
          "Measured, authoritative older Swedish male voice with a crisp legal rhythm.",
      },
    },
    {
      id: "sanna",
      name: "Sanna Lindgren",
      age: 34,
      role: "Urmakare & konservatorassistent, Svartåns Antikvariat & Kammargalleri",
      monogram: "SL",
      accent: "#4d7868",
      portrait: "/cases/orebro/suspect-sanna.jpg",
      profile:
        "Har arbetat sida vid sida med Edvard i fyra år och ansvarar för galleriets nyckel- och passerkortsregister. Var pressad av långa arbetspass inför utställningen men beundrade Edvards yrkesskicklighet.",
      claimedAlibi:
        "Låste utställningssalen kl. 20:58 och åt sen middag på Bistro Stortorget (350 m söder om slottet) mellan kl. 21:10 och 22:00.",
      claims: [
        {
          id: "sanna-stortorget",
          label: "Låste utställningssalen kl. 20:58 och åt middag på Bistro Stortorget kl. 21:10–22:00",
        },
      ],
      testimonyAudio: {
        url: "/audio/orebro/testimony-sanna.mp3",
        durationHint: "0:30",
        transcript:
          "Edvard bad mig stänga visningssalen klockan tjugo femtioåtta eftersom han ville granska fickuret ostört i värderingsvalvet. Jag lade mitt extra passerkort nummer tre i garderobsskåpet, gick över Storbron till Bistro Stortorget och slog mig ner klockan tjugoett tio. Jag betalade middagsnotan tjugoett femtiotvå och kom tillbaka först när nattvakten larmade efter tio. Det enda konstiga var att kort nummer tre inte låg kvar i skåpet när polisen kom.",
        voiceDirection:
          "Earnest, slightly shaken Swedish female voice, articulate and conscientious.",
      },
    },
    {
      id: "olof",
      name: "Olof Strandberg",
      age: 52,
      role: "Privat klocksamlar-agent, Strandberg Samlarobjekt",
      monogram: "OS",
      accent: "#5b6d5b",
      portrait: "/cases/orebro/suspect-olof.jpg",
      profile:
        "Köper in sällsynta svenska 1700-talsur åt anonyma samlare. Försökte tidigare i veckan köpa Hjälmar-kronometern direkt av dödsboet före auktionen och har skickat skarpa SMS till Edvard.",
      claimedAlibi:
        "Promenerade över Storbron kl. 20:50, checkade in på Hotell Kvarnbacken vid Stortorget kl. 21:08 och stannade i hotellbaren till kl. 22:05.",
      claims: [
        {
          id: "olof-hotell",
          label: "Checkade in på Hotell Kvarnbacken vid Stortorget kl. 21:08 och satt i hotellbaren till 22:05",
        },
      ],
      testimonyAudio: {
        url: "/audio/orebro/testimony-olof.mp3",
        durationHint: "0:31",
        transcript:
          "Jag ville mycket riktigt köpa klockan utanför auktionen, det sticker jag inte under stol med. Men när Edvard sa att något inte stämde med verkets serienummer drog jag öronen åt mig. Jag lämnade galleriet tio i nio, gick över Storbron och checkade in på Hotell Kvarnbacken vid Stortorget klockan tjugoett noll åtta. Jag satt i hotellbaren hela kvällen till fem över tio. Om någon bytt ut urverket är det den som hade tillgång till klockan innan utställningen öppnade.",
        voiceDirection:
          "Dry, observant Swedish male voice with a calm, slightly guarded cadence.",
      },
    },
  ],
  evidence: [
    // ================= ETAPP 1 =================
    {
      id: "brottsplatsrapport",
      title: "Brottsplatsrapport · Svartåns Antikvariat & Kammargalleri",
      kind: "brottsplats",
      stage: 1,
      stamp: "POLISEN ÖREBRO · K-2026-1019",
      source: "Kriminaltekniska gruppen, Lokalpolisområde Örebro",
      summary: "Fyndplats i värderingsvalvet mot Svartån, försvunnet 1700-talsfickur och stannat golvur.",
      audioSrc: "/audio/orebro/report-brottsplats.mp3",
      audioCaption: "Uppläst brottsplatsrapport · Kriminaltekniker Örebro",
      transcript:
        "Brottsplatsrapport, Svartåns Antikvariat och Kammargalleri, centrala Örebro. Klockan tjugotvå noll åtta anträffades urmakarmästare Edvard Lindholm, sextionio år, livlös vid arbetsbänken i det bakre värderingsvalvet som vetter mot Svartån och Örebro Slott. Dörren till valvet saknar brytmärken och öppnas med elektroniskt passerkort. På arbetsbänken står en öppen sammetsask innehållande ett guldfickur vars urverk bär moderna bearbetningsspår, medan det äkta sjuttonhundratalsverket och Edvards värderingsprotokoll saknas. På väggen intill bänken står ett antikt golvur med luckan på glänt — det högra mässingslodet är borta från sin kedja och uret har stannat. Runt kragen syns mörkgröna filtfibrer och spår av urmakarolja.",
      body:
        "Kl. 22:08 larmade galleriets nattvakt efter att ha funnit Edvard Lindholm (69) livlös vid arbetsbänken i det bakre värderingsvalvet mot Svartån. Valvdörren saknar brytmärken. På bänken ligger en öppen sammetsask med en modern urverkskopia i boetten; det äkta 1700-talsverket och Edvards värderingspärm är borta. På väggen intill står ett antikt golvur vars högra mässingslod (ca 1,8 kg) ryckts loss från kedjan.",
      exhibit: "document",
    },
    {
      id: "rattslakare",
      title: "Rättsläkarens preliminära utlåtande",
      kind: "rattslakare",
      stage: 1,
      stamp: "RÄTTSMEDICINALVERKET",
      source: "Rättsmedicinska avdelningen",
      summary: "Dödstid 21:15–21:40, trubbigt våld av tungt cylindriskt mässingsföremål och gröna filtfibrer.",
      audioSrc: "/audio/orebro/report-rattslakare.mp3",
      audioCaption: "Uppläst utlåtande · Rättsläkaren",
      transcript:
        "Preliminärt rättsmedicinskt utlåtande gällande Edvard Lindholm, sextionio år. Dödsorsaken är ett kraftigt slag mot bakhuvudet med ett tungt, cylindriskt metallföremål med en vikt kring ett komma åtta kilo, förenligt med ett större mässingslod till ett golvur. Ingen försvarsstrid föreligger — offret angreps bakifrån medan han satt framåtlutad över arbetsbänken. Dödstidpunkten fastställs utifrån kroppstemperatur och maginnehåll till mellan klockan tjugoett femton och tjugoett fyrtio. I sårranden och på kavajkragen har mikroskopiska mörkgröna klädesfibrer av samma typ som grön arbetsbänksfilt samt spår av syntetisk urmakarolja säkrats.",
      body:
        "Dödsorsak: Ett kraftigt slag mot bakhuvudet med ett tungt, cylindriskt mässingsföremål (~1,8 kg), förenligt med det saknade golvurslodet. Offret satt framåtlutad över bänken utan avvärjningsskador. Dödsfönster: 21:15–21:40. Mikroskopiska mörkgröna filtfibrer och urmakarolja säkrade på kavajkragen.",
      exhibit: "document",
    },
    {
      id: "photo-valvet",
      title: "Brottsplatsfoto · Värderingsvalvet mot Svartån",
      kind: "foto",
      stage: 1,
      summary: "Översiktsbild från värderingsvalvet: arbetsbänken, sammetsasken och det öppna golvuret.",
      body:
        "Kriminaltekniskt fotografi taget kl. 22:32 i värderingsvalvet. Inspektera noga golvuret till vänster, arbetsbänken i mitten och den omkullvälta urmakarluppen.",
      photo: {
        src: "/cases/orebro/photo-valvet.jpg",
        alt: "Värderingsvalvet med arbetsbänk i grön filt, öppen sammetsask och antikt golvur",
        hiddenClues: [
          {
            id: "clue-golvur-2124",
            label: "Stannat golvur kl. 21:24 — högra mässingslodet borta",
            x: 24,
            y: 42,
            radius: 13,
          },
          {
            id: "clue-filtfiber",
            label: "Avriven remsa mörkgrön bänkfilt & urmakarolja",
            x: 56,
            y: 72,
            radius: 13,
          },
          {
            id: "clue-lupp-stamplad",
            label: "Omkullvält mässingslupp intill öppnad 1784-boett",
            x: 74,
            y: 58,
            radius: 12,
          },
        ],
      },
    },
    {
      id: "valvlogg-galleri",
      title: "Elektronisk passerkorts- & vibrationslogg · Värderingsvalvet",
      kind: "logg",
      stage: 1,
      stamp: "GALLERIETS LARMEXPORT",
      source: "Svartåns Antikvariat & Kammargalleri · Larmcentral",
      summary: "Passerkortspassager till värderingsvalvet samt golvurets vibrationssensor under kvällen.",
      body:
        "Valvdörrens elektroniska kortläsare och vibrationssensorn i golvursfästet loggar varje händelse ned till sekunden.",
      table: {
        headers: ["Tid", "Sensor / Dörr", "Kort-ID", "Händelse"],
        rows: [
          ["20:58:14", "Utställningssal", "Kort #02", "Utpassage — låst inifrån (S. Lindgren)"],
          ["21:01:08", "Värderingsvalvet", "Kort #01", "Inpassage — E. Lindholm"],
          ["21:18:42", "Värderingsvalvet", "Kort #03", "Inpassage — bakre korridoren"],
          ["21:24:09", "Väggsensor · Golvur", "—", "Kraftig ryckning / kedjebrott (stannat ur)"],
          ["21:27:51", "Värderingsvalvet", "Kort #03", "Utpassage — bakre sidodörr mot Svartån"],
          ["22:08:03", "Värderingsvalvet", "Kort #05", "Inpassage — nattvakt (larmar 112)"],
        ],
        meta: ["Klockan synkad mot NTP (svensk normaltid)."],
      },
    },
    {
      id: "karta-orebro",
      title: "Avstånds- & restidstabell · Centrala Örebro, Svartån & regionaltåg",
      kind: "karta",
      stage: 1,
      stamp: "GEOGRAFISK REFERENS",
      source: "Faktakollad gång- och tågtidstabell · Örebro län",
      summary: "Verkliga gångavstånd kring Örebro Slott, Svartån, Wadköping och tågtider från Örebro C.",
      body:
        "Galleriet ligger vid norra Svartåstranden intill Kanslibron och Örebro Slott. Observera att Örebro Centralstation ligger 1 km rakt norrut, medan Stadsparken och Wadköping ligger 1,4 km åt motsatt håll österut längs Svartån.",
      table: {
        headers: ["Sträcka", "Avstånd", "Normal tid", "Anmärkning"],
        rows: [
          ["Galleriet → Järntorget (Kafé Svartåbrinken)", "ca 200 m", "2–3 min till fots", "Direkt norr om Örebro Slott"],
          ["Galleriet → Stortorget (via Storbron)", "ca 350 m", "4–5 min till fots", "Bistro Stortorget & Hotell Kvarnbacken"],
          ["Galleriet → Örebro Centralstation (Örebro C)", "ca 1,0 km", "12–15 min till fots", "Norrut längs Slottsgatan / Drottninggatan"],
          ["Galleriet → Wadköping (via Kanslibron & Stadsparken)", "ca 1,4 km", "15–18 min till fots", "Österut längs Svartån mot Hjälmaren"],
          ["Örebro C → Kumla (regionaltåg)", "ca 18 km", "11–16 min", "Avgångar 21:02 (framme 21:14) m.fl."],
          ["Örebro C → Arboga (regionaltåg)", "ca 45 km", "19–21 min", "Avgångar 21:14 (framme 21:34) & 22:14 (framme 22:34)"],
        ],
      },
    },
    {
      id: "sms-edvard",
      title: "SMS-konversation · Edvard Lindholm (kvällen 19 okt)",
      kind: "sms",
      stage: 1,
      summary: "Två sista meddelanden från Edvard före överfallet — ett till Olof Strandberg och ett sparat utkast.",
      body:
        "Utdrag ur Edvard Lindholms tjänstemobil. Det andra meddelandet hann aldrig skickas före överfallet.",
      smsThread: [
        {
          sender: "Olof Strandberg",
          time: "19:42",
          text: "Edvard, mitt bud på 340 000 kr för Hjälmar-kronometern står kvar till i kväll om dödsboet hoppar över auktionen.",
          align: "in",
        },
        {
          sender: "Edvard Lindholm",
          time: "19:56",
          text: "Avvakta, Olof. Jag öppnade boetten med lupp nyss — serienumret på verket stämmer inte med 1784. Det här är allvarligt.",
          align: "out",
        },
        {
          sender: "Edvard Lindholm (utkast till dödsboet)",
          time: "21:12",
          text: "Klas — stoppa auktionen omedelbart. Verket i 1784-boetten är en modern kopia och proveniensintyget är förfalskat. Polisanmäler i morgon bitti.",
          align: "out",
        },
      ],
    },

    // ================= ETAPP 2 =================
    {
      id: "passerkort-register",
      title: "Passerkortsregister · Svartåns Antikvariat & Kammargalleri",
      kind: "register",
      stage: 2,
      stamp: "NYCKELKVITTENS",
      source: "Galleriets säkerhetspärm",
      summary: "Förteckning över samtliga 5 aktiva passerkort till värderingsvalvet.",
      body:
        "Endast fem passerkort ger tillträde till det bakre värderingsvalvet. Kort #03 är utställningens gäst- och reservkort som förvaras i garderobsskåpet.",
      table: {
        headers: ["Kort-ID", "Innehavare", "Förvaring / Status"],
        rows: [
          ["Kort #01", "Edvard Lindholm", "Påträffat i offrets kavajficka"],
          ["Kort #02", "Sanna Lindgren", "Inlämnat till polis kl. 22:25"],
          ["Kort #03", "Gäst- & reservkort (utställning)", "SAKNAS ur garderobsskåpet kl. 22:25"],
          ["Kort #04", "Galleriets arkivkassaskåp", "Plomberat, orört"],
          ["Kort #05", "Nattvakt (Närke Bevakning)", "Använt kl. 22:08 vid upptäckten"],
        ],
      },
    },
    {
      id: "photo-kanslibron",
      title: "Övervakningsfoto · Kanslibron mot Örebro Slott & Svartån",
      kind: "cctv",
      stage: 2,
      stamp: "KAMERA K-04 · 21:33",
      source: "Kommunal gångstråkskamera vid Kanslibron",
      summary: "Regnig nattbild från Kanslibron kl. 21:33 visar en man i mörk rock på väg österut längs Svartån.",
      body:
        "Stillbild från gångstråkskameran vid norra fästet av Kanslibron kl. 21:33, sex minuter efter att kort #03 lämnade galleriets bakre sidodörr. Granska personen, väskan och gångriktningen noga.",
      photo: {
        src: "/cases/orebro/photo-kanslibron.jpg",
        alt: "Regnig nattbild över Kanslibron och Svartån med upplyst Örebro Slott och man i mörk rock",
        hiddenClues: [
          {
            id: "clue-rock-vaska",
            label: "Man i mörk skärprock med brun urmakarväska i läder",
            x: 52,
            y: 66,
            radius: 14,
          },
          {
            id: "clue-riktning-oster",
            label: "Gångriktning österut mot Stadsparken & Wadköping (bort från Örebro C)",
            x: 78,
            y: 60,
            radius: 13,
          },
          {
            id: "clue-paraply-slottet",
            label: "Tidsstämpel 21:33 — 6 min efter utpassage vid Svartån",
            x: 24,
            y: 34,
            radius: 13,
          },
        ],
      },
    },
    {
      id: "kvitto-kumla-tag",
      title: "Biljettlogg & kioskkvitto · Klas Vesterlund (Kumla)",
      kind: "kvitto",
      stage: 2,
      stamp: "STYRKT ALIBI",
      source: "Regionaltåget & Kumla Stationskiosk",
      summary: "Biljett skannad på 21:02-tåget mot Kumla samt kortköp i Kumla kl. 21:22.",
      body:
        "Klas Vesterlunds digitala tågbiljett skannades av tågvärden kl. 21:07 strax efter avgång från Örebro C (21:02). Klockan 21:22 betalade han med sitt personliga bankkort i stationskiosken i Kumla, 18 km söder om Örebro — två minuter före överfallet i valvet.",
      exhibit: "receipt",
    },
    {
      id: "kvitto-stortorget-bistro",
      title: "Middagsnota & vittnesintyg · Bistro Stortorget (Sanna Lindgren)",
      kind: "kvitto",
      stage: 2,
      stamp: "STYRKT ALIBI",
      source: "Bistro Stortorget, Örebro",
      summary: "Kortnota kl. 21:52 och hovmästare som bekräftar Sanna vid bord 6 kl. 21:10–22:00.",
      body:
        "Bistro Stortorget (350 m söder om Örebro Slott) bekräftar via bordsbokning, kassa och hovmästare att Sanna Lindgren satt ensam vid fönsterbord 6 från kl. 21:10 till 22:00 utan att lämna restaurangen. Nota betalad kl. 21:52.",
      exhibit: "receipt",
    },
    {
      id: "avtal-dodsbo-klas",
      title: "Uppdragsbrev · Dödsboförvaltningen (Kumla)",
      kind: "brev",
      stage: 2,
      source: "Vesterlunds Juridik, Kumla",
      summary: "Klas Vesterlunds formella förfrågan om snabb besiktning inför höstauktionen.",
      body:
        "Daterat tre dagar före mordet. Klas skriver att dödsboet redan fått muntlig garanti från Närke Antik & Auktionshus (Martin Ekblad) om att Hjälmar-kronometern 1784 kan ropas ut till minst 380 000 kr, och undrar varför Edvard dröjer med slutsignaturen.",
      exhibit: "document",
    },
    {
      id: "vittne-garderob",
      title: "Vittnesmål · Garderobiär vid kammaraftonen",
      kind: "vittne",
      stage: 2,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Polisförhör med extra garderobspersonal",
      summary: "Såg Martin Ekblad öppna garderobsskåpet kl. 20:59 — fyra minuter efter att han påstår sig ha gått.",
      body:
        "Garderobiären berättar: 'Sanna lade in reservkortet #03 i garderobsskåpet strax före nio. Bara en minut senare, kl. 20:59, kom Martin Ekblad tillbaka i sin mörkgrå skärprock, låtsades leta efter sin halsduk och stoppade snabbt ned ett vitt passerkort från skåpet i innerfickan innan han försvann nedför baktrappan mot valvet.'",
    },
    {
      id: "vittne-slottsgatan",
      title: "Vittnesmål · Kvällspromenerare vid Slottsgatan",
      kind: "vittne",
      stage: 2,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Polisförhör med boende vid Järntorget",
      summary: "Klas Vesterlund gick norrut mot Örebro C kl. 20:42 — men Martin Ekblad syntes aldrig på väg mot stationen kl. 20:55.",
      body:
        "En boende som rastade sin hund längs Slottsgatan mellan kl. 20:40 och 21:05 intygar att han hälsade på juristen Klas Vesterlund kl. 20:42 på väg mot stationen, men att ingen i mörk skärprock gick norrut från galleriet runt 20:55.",
    },

    // ================= ETAPP 3 =================
    {
      id: "kvitto-jarntorget-kafe",
      title: "Kassakvitto & personalintyg · Kafé Svartåbrinken (Birgitta Holmén)",
      kind: "kvitto",
      stage: 3,
      stamp: "STYRKT ALIBI",
      source: "Kafé Svartåbrinken vid Järntorget",
      summary: "Birgitta Holmén beställde te kl. 21:11, betalade 21:48 och satt kvar med sitt cellofodral till 22:00.",
      body:
        "Personalen på Kafé Svartåbrinken vid Järntorget intygar att Birgitta Holmén kom in med sin cello kl. 21:10, beställde kanna te kl. 21:11, betalade med kort kl. 21:48 och satt kvar i läsfåtöljen till 22:00.",
      exhibit: "receipt",
    },
    {
      id: "hotellogg-kvarnbacken",
      title: "Hotell- & barlogg · Hotell Kvarnbacken (Olof Strandberg)",
      kind: "logg",
      stage: 3,
      stamp: "STYRKT ALIBI",
      source: "Hotell Kvarnbacken, Stortorget",
      summary: "Incheckning kl. 21:08, nyckelkortslogg och tre barnotor mellan 21:15 och 22:05.",
      body:
        "Receptionen och hotellbaren på Hotell Kvarnbacken (Stortorget) bekräftar att Olof Strandberg checkade in kl. 21:08, öppnade rum 304 kl. 21:11 och satt i den kamerabevakade lobbybaren från kl. 21:15 till 22:05.",
      table: {
        headers: ["Tid", "Plats", "Registrering"],
        rows: [
          ["21:08", "Receptionen", "Incheckning & ID-kontroll (O. Strandberg)"],
          ["21:11", "Rum 304", "Nyckelkort in & ut (2 min)"],
          ["21:15–22:05", "Lobbybaren", "Två barnotor (21:17 & 21:46) + CCTV"],
        ],
      },
    },
    {
      id: "arkiv-auktionsbok",
      title: "Inlämningsbok · Närke Antik & Auktionshus",
      kind: "register",
      stage: 3,
      stamp: "REVISIONSUTDRAG",
      source: "Auktionshusets kundreskontra",
      summary: "Visar att Martin Ekblad hade ensam förvaring av Hjälmar-kronometern i tre veckor och en akut skuld på 380 000 kr.",
      body:
        "Revisionsutdraget visar att Martin Ekblad kvitterade ut Hjälmar-kronometern 1784 för 'fotografering och katalogisering' tre veckor före utställningen. Samma månad mottog Närke Antik & Auktionshus ett inkassokrav på exakt 380 000 kr efter en misslyckad godsförsäljning.",
      table: {
        headers: ["Datum", "Post", "Belopp / Notering"],
        rows: [
          ["28 sep", "Utkvittering: Hjälmar-kronometern 1784", "Endast M. Ekblad signerade"],
          ["04 okt", "Betalningsanmaning · Kreditgivare", "380 000 kr (förfaller 25 okt)"],
          ["15 okt", "Försäkrings- & värderingsintyg inlämnat", "Signerat M. Ekblad (380 000 kr)"],
        ],
      },
    },
    {
      id: "exhibit-kronometer",
      title: "Beslagsfoto · Öppnad boett till Hjälmar-kronometern",
      kind: "exhibit",
      stage: 3,
      summary: "Närbild på guldfickuret från värderingsvalvet — äkta 1784-boett men modernt CNC-fräst urverk.",
      body:
        "Kriminalteknisk närbild på uret i sammetsasken. Själva guldboetten är autentisk från 1784, men innanför locket sitter ett modernt mässingsurverk med maskinfrästa kugghjul och fräsch syntetisk urmakarolja.",
      photo: {
        src: "/cases/orebro/exhibit-kronometer.jpg",
        alt: "Öppnat guldfickur med modernt mässingsurverk på grön bänkfilt intill mässingslupp",
        hiddenClues: [],
      },
      exhibit: "object",
    },
    {
      id: "varderingsintyg-380",
      title: "Värderings- & försäkringsintyg · 380 000 kr",
      kind: "bank",
      stage: 3,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Överlämnat via Birgitta Holmén (utställningskatalogen)",
      summary: "Utställningens officiella värderingsintyg på 380 000 kr, undertecknat ensam av Martin Ekblad.",
      body:
        "Det signerade utställningsintyget värderar Hjälmar-kronometern 1784 till exakt 380 000 kr och garanterar att 'samtliga inre komponenter kontrollerats mot originalritning'. Edvard hade skrivit ett rött frågetecken i marginalen: 'Kopia i 1784-boett — värde max 12 000 kr!'",
      table: {
        headers: ["Objekt", "Intygat värde (M. Ekblad)", "Edvards marginalnotering"],
        rows: [
          ["Hjälmar-kronometern 1784 (komplett)", "380 000 kr", "Äkta urverk utbytt mot modern kopia"],
          ["Boett med kopierat verk", "—", "Skrot-/boettvärde ca 12 000 kr"],
          ["Differens / bedrägeribelopp", "380 000 kr", "Skall polisanmälas kl. 09:00"],
        ],
      },
      exhibit: "document",
    },
    {
      id: "exhibit-proveniens-kopia",
      title: "Kopia av omstritt proveniensintyg ('Stämpel 1784')",
      kind: "brev",
      stage: 3,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Överlämnat av Olof Strandberg",
      summary: "Proveniensintyg som Olof fick av Martin inför auktionen — bär en modern bläckstämpel och felaktigt verknummer.",
      body:
        "Olof Strandberg lämnar över sin kopia av det proveniensintyg Martin skickade veckan före utställningen. Dokumentet anger verknummer #1784-S, men pappersanalysen visar modernt arkivpapper och verknumret saknas helt i urmakarskråets bevarade listor.",
      exhibit: "document",
    },
    {
      id: "anteckning-edvard",
      title: "Edvards fickanteckning · 'Två ur, en skuld'",
      kind: "anteckning",
      stage: 3,
      source: "Påträffad i Edvard Lindholms bröstficka",
      summary: "Handskriven blyertsnotering från kl. 21:05 om det utbytta urverket och skulden på 380 000 kr.",
      body:
        "På baksidan av ett visitkort har Edvard skrivit med darrig men tydlig handstil: 'Boetten äkta, verket fräst 2024. Proveniensen fejkad för att täcka 380 000-skulden. Martin tog hem uret i tre veckor. Ringer honom nu — får han inte fram originalet före nio i morgon går jag till polisen.'",
      exhibit: "note",
    },
    {
      id: "labb-filt-request",
      title: "Labbegäran · Mörkgröna filtfibrer & syntetisk urmakarolja",
      kind: "lab",
      stage: 3,
      stamp: "NFC · KLAR FÖR BESTÄLLNING",
      source: "Kriminaltekniska gruppen Örebro",
      summary: "Skicka de säkrade gröna filtfibrerna och oljespåren från brottsplatsen till NFC för jämförelse.",
      body:
        "Begär kemisk och mikroskopisk jämförelse mellan den avrivna remsan av mörkgrön bänkfilt i valvet, fibrerna på Edvards krage och oljespåren i det förfalskade urverket.",
      lab: {
        pendingText: "NFC analyserar filtfibrer och syntetisk urmakarolja...",
        resultEvidenceId: "labb-filt-result",
        unlockAfterClues: 2,
        requestableFindingId: "lab-filt-olja",
      },
    },
    {
      id: "labb-filt-result",
      title: "NFC-svar · Filtfibrer & urmakarolja binder gärningsmannen till utbytet",
      kind: "lab",
      stage: 3,
      stamp: "NFC RAPPORT · 26-8841",
      source: "Nationellt forensiskt centrum (NFC)",
      summary: "Remsan av grön bänkfilt revs loss för att linda in mässingslodet — och bär samma syntetiska urmakarolja som i kopian.",
      body:
        "NFC fastställer att de mörkgröna ullfiltfibrerna på Edvards krage kommer från den avrivna remsan av valvets bänkfilt — gärningsmannen lindade in golvurslodet i filten för att dämpa ljud och blodstänk. På filtkanten återfinns dessutom spår av samma ovanliga schweiziska syntetolja som användes vid monteringen av kopieverket.",
    },

    // ================= ETAPP 4 =================
    {
      id: "photo-kajen",
      title: "Spaningsfoto · Förrådsbodarna längs Svartån mot Wadköping",
      kind: "foto",
      stage: 4,
      stamp: "SPANINGSFOTO · MORGONEN EFTER",
      source: "Örebro polisens spaningsgrupp",
      summary: "Röda träbodar längs grusgången vid Svartån i höjd med Stadsparken och Wadköping.",
      body:
        "Fotografi längs den regnvåta gruspromenaden vid Svartån, 1,4 km öster om galleriet. Granska hänglåset på bod #07 och spåren i det våta gruset.",
      photo: {
        src: "/cases/orebro/photo-kajen.jpg",
        alt: "Mörk höstkväll med röda träbodar, hänglås och fotspår i vått grus längs Svartån",
        hiddenClues: [
          {
            id: "clue-hanglas-bod07",
            label: "Nyskrapat mässingshänglås med grön filtfiber på förrådsbod #07",
            x: 61,
            y: 48,
            radius: 14,
          },
          {
            id: "clue-fotspar-grus",
            label: "Färska leriga herrskospår från Svartåpromenaden rakt till bod #07",
            x: 38,
            y: 78,
            radius: 14,
          },
        ],
      },
    },
    {
      id: "taglogg-orebro-c",
      title: "Tåg- & biljettlogg · Örebro Centralstation mot Arboga",
      kind: "tidtabell",
      stage: 4,
      stamp: "TÅGOPERATÖRENS LOGG",
      source: "Regionaltåget · Örebro C ↔ Arboga",
      summary: "Martin Ekblads 21:14-biljett skannades aldrig — han steg i stället på 22:14-tåget till Arboga!",
      body:
        "Utdrag ur biljett- och perrongkamerasystemet på Örebro Centralstation. Martin köpte en digital biljett kl. 20:50 till 21:14-tåget men gick aldrig ombord. I stället köpte han en ny enkelbiljett kl. 22:09 i automat och klev på 22:14-tåget mot Arboga (framme 22:34).",
      table: {
        headers: ["Avgång", "Sträcka", "Biljettstatus (M. Ekblad)", "Perrongkamera"],
        rows: [
          ["21:02", "Örebro C → Kumla", "K. Vesterlund skannad 21:07", "Bekräftad ombord"],
          ["21:14", "Örebro C → Arboga", "M. Ekblad — EJ SKANNAD (oanvänd)", "Ingen passering"],
          ["22:14", "Örebro C → Arboga", "M. Ekblad — köpt 22:09, skannad 22:19", "Mörk skärprock, leriga skor"],
        ],
      },
    },
    {
      id: "mastlogg-svartan",
      title: "Mobilmastlogg · Martin Ekblads telefon",
      kind: "logg",
      stage: 4,
      stamp: "TELEOPERATÖRSUTDRAG",
      source: "Basstationslogg, centrala Örebro",
      summary: "Telefonen var avslagen 21:12–21:46 och kopplade sedan upp mot masten vid Stadsparken / Wadköping kl. 21:48!",
      body:
        "Basstationsloggen krossar påståendet om 21:14-tåget till Arboga. Klockan 21:48 — när 21:14-tåget redan anlänt till Arboga 45 km österut — slås Martins telefon på vid masten i Stadsparken / Wadköping (1,4 km öster om galleriet längs Svartån).",
      table: {
        headers: ["Tid", "Basstation / Sektor", "Händelse"],
        rows: [
          ["20:55", "Örebro Centrum · Slottet", "Mobilen kvar i galleriets kvarter"],
          ["21:12", "Örebro Centrum · Slottet", "Telefonen stängs av manuellt"],
          ["21:48", "Stadsparken / Wadköping (Svartån)", "Telefonen slås på (1,4 km öster om galleriet)"],
          ["22:07", "Örebro Centralstation", "Ankomst perrong, köper ny Arbogabiljett"],
          ["22:34", "Arboga Station", "Ankomst med 22:14-tåget (20 min restid)"],
        ],
      },
    },
    {
      id: "samtalslista-edvard",
      title: "Samtalslista · Edvard Lindholms sista samtal",
      kind: "logg",
      stage: 4,
      source: "Teleoperatör · Edvard Lindholm",
      summary: "Edvard ringde Martin Ekblad kl. 21:08 (samtal 1 min 45 sek) — båda uppkopplade mot masten vid Örebro Slott.",
      body:
        "Klockan 21:08 ringde Edvard direkt till Martin Ekblad. Samtalet varade i en minut och fyrtiofem sekunder, och båda telefonerna var uppkopplade mot samma basstation vid Örebro Slott — trots att Martin påstår att han då nästan var framme vid Örebro Centralstation.",
    },
    {
      id: "kvitto-arboga-tag",
      title: "Kortkvitto · Biljettautomat Örebro C kl. 22:09",
      kind: "kvitto",
      stage: 4,
      source: "Örebro Centralstation · Automat #2",
      summary: "Martin Ekblads privata bankkort användes kl. 22:09 för en enkelbiljett Örebro C → Arboga.",
      body:
        "Kvitto från biljettautomat #2 i vänthallen på Örebro Centralstation kl. 22:09: 1 vuxen enkelbiljett Örebro C–Arboga (avgång 22:14), betald med Martin Ekblads eget bankkort.",
      exhibit: "receipt",
    },
    {
      id: "hyresavtal-bod-07",
      title: "Hyresavtal · Förrådsbod #07 vid Svartån (Wadköping)",
      kind: "brev",
      stage: 4,
      stamp: "UPPLÅST VIA FÖRHÖR",
      source: "Fastighetsregistret · Svartåns Förrådsförening",
      summary: "Förrådsbod #07 längs Svartåpromenaden mot Wadköping hyrs sedan i våras av Närke Antik & Auktionshus (Martin Ekblad).",
      body:
        "Korttidskontrakt för den röda träboden #07 vid Svartåns södra kaj intill Stadsparken och Wadköping, tecknat i maj av Martin Ekblad för 'tillfällig förvaring av auktionsgods'. Gångtid från Kanslibron: exakt 15 minuter i rask takt (21:33 → 21:48).",
      exhibit: "document",
    },

    // ================= ETAPP 5 =================
    {
      id: "beslag-bod-07",
      title: "Beslagsprotokoll · Husrannsakan i förrådsbod #07, Wadköping",
      kind: "rapport",
      stage: 5,
      stamp: "BESLAG · UPPLÅST VIA FÖRHÖR",
      source: "Polisen Örebro · Husrannsakan kl. 00:15",
      summary: "Golvurslodet inlindat i grön filt, det äkta 1784-urverket, Edvards värderingspärm och passerkort #03 säkrade!",
      body:
        "Vid omedelbar husrannsakan i förrådsbod #07 hittas en brun urmakarväska i läder under en golvlucka. I väskan ligger: (1) galleriets saknade mässingslod till golvuret (1,8 kg) inlindat i den avrivna mörkgröna bänkfilten, (2) det äkta 1784-urverket till Hjälmar-kronometern, (3) Edvards försvunna värderingspärm samt (4) galleriets saknade passerkort #03.",
      exhibit: "document",
    },
    {
      id: "exhibit-lod",
      title: "Beslagsfoto · Mässingslod till golvur & grön bänkfilt",
      kind: "exhibit",
      stage: 5,
      summary: "Det 1,8 kg tunga cylindriska mässingslodet från valvets golvur, delvis inlindat i grön arbetsbänksfilt.",
      body:
        "Kriminaltekniskt beslagsfoto från förrådsbod #07. Mässingslodets nederkant bär blodspår och fibrer som exakt passar brottsplatsens avrivna filt och skadorna på Edvard Lindholms bakhuvud.",
      photo: {
        src: "/cases/orebro/exhibit-lod.jpg",
        alt: "Tungt cylindriskt mässingslod till golvur inlindat i mörkgrön bänkfilt på kriminalteknisk bricka",
        hiddenClues: [],
      },
      exhibit: "object",
    },
    {
      id: "labb-lod-request",
      title: "Labbegäran · DNA & fingeravtryck på mässingslodet",
      kind: "lab",
      stage: 5,
      stamp: "NFC · PRIORITERAD ANALYS",
      source: "Kriminaltekniska gruppen Örebro",
      summary: "Skicka mässingslodet och passerkort #03 från bod #07 på expressanalys för DNA och fingeravtryck.",
      body:
        "Expressbegäran till NFC om DNA-matchning av blodspåren på mässingslodet samt fingeravtryck på lodets krok och det stulna passerkortet #03.",
      lab: {
        pendingText: "NFC kör DNA- och fingeravtrycksmatchning på mässingslodet...",
        resultEvidenceId: "labb-lod-result",
        unlockAfterClues: 1,
        requestableFindingId: "lab-lod-dna",
      },
    },
    {
      id: "labb-lod-result",
      title: "NFC-svar · Mässingslodet binder Martin Ekblad till mordet",
      kind: "lab",
      stage: 5,
      stamp: "NFC SLUTRAPPORT · 26-8894",
      source: "Nationellt forensiskt centrum (NFC)",
      summary: "Edvards blod på mässingslodets kant, samt Martin Ekblads tumavtryck och DNA på både krok och passerkort #03.",
      body:
        "NFC bekräftar full DNA-träff för Edvard Lindholm i blodspåren på mässingslodet. På lodets upphängningskrok samt på det beslagtagna passerkortet #03 säkras tydliga tumavtryck och epitel-DNA från Martin Ekblad. Bevisningen är slutgiltig.",
    },
  ],
  testimonies: [
    {
      id: "test-klas-alibi",
      suspectId: "klas",
      title: "Klas Vesterlund avförd via 21:02-tåget till Kumla",
      body: "Tågbiljetten skannades kl. 21:07 och kioskkvittot i Kumla kl. 21:22 visar att Klas befann sig 18 km söder om Örebro vid mordtillfället.",
    },
    {
      id: "test-sanna-alibi",
      suspectId: "sanna",
      title: "Sanna Lindgren avförd via Bistro Stortorget — och garderobiären kliver fram",
      body: "Bistro Stortorgets nota och hovmästare styrker Sannas alibi kl. 21:10–22:00. Garderobiären avslöjar samtidigt att Martin Ekblad tog reservkort #03 kl. 20:59.",
      timelineEventId: "tl-kort-2059",
    },
    {
      id: "test-birgitta-alibi",
      suspectId: "birgitta",
      title: "Birgitta Holmén avförd via Kafé Svartåbrinken vid Järntorget",
      body: "Kvitto och personal styrker Birgittas alibi kl. 21:10–22:00, och hon överlämnar utställningens signerade värderingsintyg på 380 000 kr.",
    },
    {
      id: "test-olof-alibi",
      suspectId: "olof",
      title: "Olof Strandberg avförd via Hotell Kvarnbacken vid Stortorget",
      body: "Incheckning kl. 21:08 och lobbybarens kameror 21:15–22:05 avför Olof, som överlämnar kopian av Martins förfalskade proveniensintyg.",
    },
    {
      id: "test-martin-motiv",
      suspectId: "martin",
      title: "Martin pressad om 380 000-kronorsbedrägeriet och kopieverket",
      body: "Konfronterad med värderingsintyget på 380 000 kr och det förfalskade proveniensintyget tappar Martin fattningen men nekar till brott — NFC-analysen av filtfibrerna kan nu begäras.",
    },
    {
      id: "test-martin-alibi",
      suspectId: "martin",
      title: "Arboga-alibit krossat av Kanslibron 21:33, mastlogg 21:48 & 22:14-tåget",
      body: "Martin kan inte förklara varför hans 21:14-biljett aldrig skannades, varför han filmades på Kanslibron kl. 21:33 på väg mot Wadköping eller varför mobilen pingade Stadsparken kl. 21:48.",
      timelineEventId: "tl-kanslibron-2133",
    },
    {
      id: "test-martin-forrad",
      suspectId: "martin",
      title: "Martin bunden till passerkort #03 och förrådsbod #07 vid Svartån",
      body: "Garderobiärens iakttagelse av kort #03 och hyresavtalet för förrådsbod #07 vid Wadköping leder till omedelbar husrannsakan och beslag av mordvapnet.",
      timelineEventId: "tl-bod-2148",
    },
  ],
  interrogations: [
    {
      id: "int-klas",
      suspectId: "klas",
      claimId: "klas-kumla",
      evidenceIds: ["kvitto-kumla-tag", "avtal-dodsbo-klas"],
      testimonyId: "test-klas-alibi",
      unlocksEvidenceIds: ["vittne-slottsgatan"],
      success: "Klas avförs via 21:02-tåget och kioskkvittot i Kumla kl. 21:22 — och vittnet från Slottsgatan kliver fram!",
    },
    {
      id: "int-sanna",
      suspectId: "sanna",
      claimId: "sanna-stortorget",
      evidenceIds: ["kvitto-stortorget-bistro", "passerkort-register"],
      testimonyId: "test-sanna-alibi",
      unlocksEvidenceIds: ["vittne-garderob"],
      success: "Sanna avförs via Bistro Stortorget — och garderobiären avslöjar vem som tog passerkort #03 ur skåpet kl. 20:59!",
    },
    {
      id: "int-birgitta",
      suspectId: "birgitta",
      claimId: "birgitta-kafe",
      evidenceIds: ["kvitto-jarntorget-kafe"],
      testimonyId: "test-birgitta-alibi",
      unlocksEvidenceIds: ["varderingsintyg-380"],
      success: "Birgittas alibi på Kafé Svartåbrinken styrks — och hon lämnar över värderingsintyget på 380 000 kr!",
    },
    {
      id: "int-olof",
      suspectId: "olof",
      claimId: "olof-hotell",
      evidenceIds: ["hotellogg-kvarnbacken", "arkiv-auktionsbok"],
      testimonyId: "test-olof-alibi",
      unlocksEvidenceIds: ["exhibit-proveniens-kopia"],
      success: "Olof avförs via Hotell Kvarnbacken — och han överlämnar sin kopia av det förfalskade proveniensintyget!",
    },
    {
      id: "int-martin-motiv",
      suspectId: "martin",
      claimId: "martin-proveniens",
      evidenceIds: ["varderingsintyg-380", "exhibit-proveniens-kopia"],
      testimonyId: "test-martin-motiv",
      unlocksEvidenceIds: ["labb-filt-request"],
      success: "Martin kan inte bortförklara varken värderingsintyget eller det fejkade proveniensintyget — ni kan nu beställa NFC-analys på filtfibrerna!",
    },
    {
      id: "int-martin-alibi",
      suspectId: "martin",
      claimId: "martin-arboga",
      evidenceIds: ["photo-kanslibron", "taglogg-orebro-c", "mastlogg-svartan"],
      testimonyId: "test-martin-alibi",
      unlocksEvidenceIds: ["hyresavtal-bod-07"],
      success: "Arboga-alibit faller helt — Kanslibron kl. 21:33, masten vid Wadköping kl. 21:48 och 22:14-tåget leder direkt till hyresavtalet för förrådsbod #07!",
    },
    {
      id: "int-martin-forrad",
      suspectId: "martin",
      claimId: "martin-forrad",
      evidenceIds: ["hyresavtal-bod-07", "vittne-garderob"],
      testimonyId: "test-martin-forrad",
      unlocksEvidenceIds: ["beslag-bod-07", "labb-lod-request"],
      success: "Konfrontationen om förrådsbod #07 och passerkort #03 ger omedelbar husrannsakan — mässingslodet och 1784-urverket säkras vid Svartån!",
    },
  ],
  timeline: [
    {
      id: "tl-kort-2059",
      time: "20:59",
      title: "Passerkort #03 tas ur garderobsskåpet",
      detail: "Garderobiären ser Martin Ekblad plocka åt sig galleriets reservkort #03 och gå mot baktrappan.",
      unlockedBy: { type: "testimony", id: "test-sanna-alibi" },
    },
    {
      id: "tl-samtal-2108",
      time: "21:08",
      title: "Edvard ringer Martin om det utbytta urverket",
      detail: "Båda telefonerna kopplar upp mot basstationen vid Örebro Slott — Martin är fortfarande kvar i huset.",
      unlockedBy: { type: "evidence", id: "samtalslista-edvard" },
    },
    {
      id: "tl-overfall-2124",
      time: "21:24",
      title: "Överfallet i värderingsvalvet (kort #03 kl. 21:18)",
      detail: "Kort #03 öppnar valvet kl. 21:18; golvurets högra mässingslod rycks loss och uret stannar exakt kl. 21:24.",
      unlockedBy: { type: "evidence", id: "photo-valvet" },
    },
    {
      id: "tl-kanslibron-2133",
      time: "21:33",
      title: "Kanslibrons kamera fångar flykten österut",
      detail: "En man i mörk skärprock med brun urmakarväska går österut längs Svartån mot Stadsparken och Wadköping.",
      unlockedBy: { type: "testimony", id: "test-martin-alibi" },
    },
    {
      id: "tl-bod-2148",
      time: "21:48",
      title: "Gömslet vid förrådsbod #07 (Wadköping)",
      detail: "Martins mobil slås på vid masten i Stadsparken/Wadköping efter exakt 15 minuters promenad från Kanslibron; kl. 22:14 tar han det sena tåget till Arboga.",
      unlockedBy: { type: "testimony", id: "test-martin-forrad" },
    },
    {
      id: "tl-beslag-0015",
      time: "00:15",
      title: "Husrannsakan i förrådsbod #07",
      detail: "Polisen säkrar mässingslodet i grön filt, det äkta 1784-urverket, Edvards pärm och passerkort #03.",
      unlockedBy: { type: "evidence", id: "beslag-bod-07" },
    },
  ],
  stages: [
    {
      id: "etapp-1",
      number: 1,
      introAudioUrl: "/audio/orebro/intro-etapp-1.mp3",
      introAudioTranscript:
        "Aktmapp tio. Etapp ett. Värderingsvalvet vid Svartån. En regnig oktoberkväll i centrala Örebro hittas urmakarmästare Edvard Lindholm livlös i det bakre värderingsvalvet intill Örebro Slott. Hans värderingspärm och ett sällsynt sjuttonhundratalsurverk saknas. Granska brottsplatsrapporten, valvloggen och bilden från valvet för att fastställa exakt när överfallet skedde.",
      kind: "deduction",
      title: "Etapp 1 · Värderingsvalvet vid Svartån",
      prompt: "Vid vilket exakt klockslag skedde överfallet inne i värderingsvalvet? Ange klockslaget ni kan belägga.",
      placeholder: "Klockslag (t.ex. 21:00)",
      answers: ["21:24", "2124", "21.24", "kl 21:24", "kl. 21:24"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { anyEvidenceIds: ["photo-valvet", "valvlogg-galleri", "rattslakare"], minUnlockedEvidence: 3 },
      ],
      hints: [
        "Jämför den elektroniska vibrationssensorn i valvloggen med brottsplatsfotot från värderingsvalvet.",
        "Granska det öppna golvuret på vänstra sidan av brottsplatsfotot — en kedja hänger tom och visarna har stannat.",
        "Både golvuret och väggsensorn i valvloggen bekräftar exakt kl. 21:24.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Valvlogg & foto",
          text: "Jämför väggsensorn i valvets larmexport med brottsplatsfotot från värderingsvalvet.",
        },
        {
          level: 2,
          focusLabel: "Stannat golvur",
          whenMissingHiddenClueIds: ["clue-golvur-2124"],
          text: "Granska golvuret på vänster sida i valvfotot — när det högra lodet rycktes loss stannade uret.",
        },
        {
          level: 3,
          focusLabel: "Exakt klockslag",
          text: "Överfallet skedde kl. 21:24.",
        },
      ],
      success: "21:24 fastställt — nu granskar ni vilket passerkort som öppnade värderingsvalvet sex minuter tidigare.",
    },
    {
      id: "etapp-2",
      number: 2,
      introAudioUrl: "/audio/orebro/intro-etapp-2.mp3",
      introAudioTranscript:
        "Etapp två. Det försvunna passerkortet. Sex minuter före överfallet låstes värderingsvalvet upp elektroniskt utan brytmärken. Pröva alibina från Kumla och Stortorget, granska övervakningsfotot från Kanslibron och fastställ vilket kortnummer som användes för att ta sig in i valvet.",
      kind: "deduction",
      title: "Etapp 2 · Det försvunna passerkortet",
      prompt: "Vilket nummer hade passerkortet som öppnade värderingsvalvet kl. 21:18?",
      placeholder: "Kortnummer (t.ex. 05)",
      answers: ["3", "03", "#3", "#03", "kort 3", "kort 03", "passerkort 3", "passerkort 03"],
      requiresTestimonyIds: ["test-sanna-alibi"],
      requiresEvidenceIds: ["passerkort-register"],
      paths: [
        { testimonyIds: ["test-sanna-alibi"], evidenceIds: ["passerkort-register", "valvlogg-galleri"] },
      ],
      hints: [
        "Kontrollera inpassagen kl. 21:18 i valvloggen och matcha kortnumret mot galleriets passerkortsregister.",
        "Konfrontera Sanna Lindgren med hennes middagsnota från Bistro Stortorget och passerkortsregistret för att få fram garderobiärens vittnesmål.",
        "Det var reserv- och gästkort #03 som togs ur garderobsskåpet kl. 20:59.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Passerkortsregister",
          text: "Läs raden för kl. 21:18 i valvloggen och jämför med galleriets passerkortsregister.",
        },
        {
          level: 2,
          focusLabel: "Förhör med Sanna",
          whenMissingTestimonyIds: ["test-sanna-alibi"],
          text: "Konfrontera Sanna Lindgren med Bistro Stortorget-kvittot och passerkortsregistret så kliver garderobiären fram.",
        },
        {
          level: 3,
          focusLabel: "Kortnummer",
          text: "Passerkortet som öppnade valvet hade nummer 03.",
        },
      ],
      success: "Passerkort #03 säkrat — nu granskar ni motivet bakom det utbytta 1700-talsurverket och det förfalskade intyget.",
    },
    {
      id: "etapp-3",
      number: 3,
      introAudioUrl: "/audio/orebro/intro-etapp-3.mp3",
      introAudioTranscript:
        "Etapp tre. Proveniens och värdering. Edvard hade nyss avslöjat att urverket i Hjälmar-kronometern sjuttonhundraåttiofyra bytts ut mot en modern kopia och att proveniensintyget var förfalskat. Kontrollera alibina från Järntorget och Hotell Kvarnbacken, och slå fast vilket försäkrings- och värderingsbelopp som stod på spel.",
      kind: "deduction",
      title: "Etapp 3 · Proveniens och värdering",
      prompt: "Hur stort värderingsbelopp (i kronor) gällde det officiella intyget för Hjälmar-kronometern 1784 som Edvard tänkte polisanmäla?",
      placeholder: "Belopp i kronor (t.ex. 250 000)",
      answers: ["380000", "380 000", "380000 kr", "380 000 kr", "380 000 kronor", "380000 kronor"],
      requiresTestimonyIds: ["test-birgitta-alibi", "test-olof-alibi"],
      requiresEvidenceIds: ["varderingsintyg-380", "exhibit-proveniens-kopia"],
      paths: [
        {
          testimonyIds: ["test-birgitta-alibi", "test-olof-alibi"],
          evidenceIds: ["varderingsintyg-380", "exhibit-proveniens-kopia"],
        },
      ],
      hints: [
        "Pröva Birgitta Holméns och Olof Strandbergs alibin med underlagen från Järntorget och Hotell Kvarnbacken.",
        "Läs värderingsintyget som Birgitta överlämnar och jämför med auktionshusets revisionsutdrag och Edvards fickanteckning.",
        "Värderingsintyget och auktionshusets akuta skuld uppgick båda till exakt 380 000 kr.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Förhör Birgitta & Olof",
          whenMissingTestimonyIds: ["test-birgitta-alibi", "test-olof-alibi"],
          text: "Avför Birgitta (Kafé Svartåbrinken) och Olof (Hotell Kvarnbacken) i förhör så låser ni upp både värderingsintyget och provenienskopian.",
        },
        {
          level: 2,
          focusLabel: "Värderingsintyget",
          whenMissingEvidenceIds: ["varderingsintyg-380"],
          text: "Granska tabellen i utställningens värderingsintyg och matcha beloppet mot inkassokravet i revisionsutdraget.",
        },
        {
          level: 3,
          focusLabel: "Exakt belopp",
          text: "Värderingsbeloppet var 380 000 kr.",
        },
      ],
      success: "Motivet på 380 000 kr är fastställt — nu granskar ni tågtiderna från Örebro C, Kanslibrons kamera och mobilmastloggen längs Svartån.",
    },
    {
      id: "etapp-4",
      number: 4,
      introAudioUrl: "/audio/orebro/intro-etapp-4.mp3",
      introAudioTranscript:
        "Etapp fyra. Det krossade tågalibit. Medan en av de misstänkta hävdar att han redan satt på regionaltåget mot Arboga visar gångstråkskameran vid Kanslibron, tågloggarna från Örebro Centralstation och basstationen vid Stadsparken en helt annan väg. Krossa alibit och ange numret på den förrådsbod längs Svartån där gömslet finns.",
      kind: "deduction",
      title: "Etapp 4 · Det krossade tågalibit",
      prompt: "Vilket nummer har förrådsboden längs Svartån mot Wadköping där gärningsmannen gömde det äkta urverket och mordvapnet?",
      placeholder: "Bodnummer (t.ex. 04)",
      answers: ["7", "07", "#7", "#07", "bod 7", "bod 07", "förrådsbod 7", "förrådsbod 07", "förrådsbod #07"],
      requiresTestimonyIds: ["test-martin-alibi"],
      requiresEvidenceIds: ["hyresavtal-bod-07"],
      paths: [
        { testimonyIds: ["test-martin-alibi"], evidenceIds: ["hyresavtal-bod-07", "photo-kajen"] },
      ],
      hints: [
        "Konfrontera Martin Ekblad om hans 21:14-tåg till Arboga med Kanslibron-fotot, tågloggen från Örebro C och mobilmastloggen.",
        "Granska hyresavtalet som låses upp och spaningsfotot från de röda träbodarna vid Svartåpromenaden mot Wadköping.",
        "Gömslet är förrådsbod #07 längs Svartån, 15 minuters promenad öster om Kanslibron.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Krossa Arboga-alibit",
          whenMissingTestimonyIds: ["test-martin-alibi"],
          text: "Konfrontera Martin Ekblad om Arboga-tåget med Kanslibron-fotot, tågloggen från Örebro C och mobilmastloggen.",
        },
        {
          level: 2,
          focusLabel: "Hyresavtal & spaningsfoto",
          whenMissingHiddenClueIds: ["clue-hanglas-bod07"],
          text: "Läs hyresavtalet och granska hänglåset och herrskospåren på spaningsfotot från bodarna mot Wadköping.",
        },
        {
          level: 3,
          focusLabel: "Bodnummer",
          text: "Gömslet var förrådsbod #07.",
        },
      ],
      success: "Förrådsbod #07 avslöjad — konfrontera Martin om förrådet och passerkort #03, beställ NFC-analys på mässingslodet och väck slutligt åtal!",
    },
    {
      id: "etapp-5",
      number: 5,
      introAudioUrl: "/audio/orebro/intro-etapp-5.mp3",
      introAudioTranscript:
        "Etapp fem. Slutligt åtal. Med husrannsakan i förrådsbod sju vid Wadköping och den kriminaltekniska analysen av mässingslodet ligger hela händelseförloppet vid Svartån öppet. Lägg fram ert samlade åtal inför åklagaren — gärningsman, motiv, mordvapen, brottsplats, tidsfönster och de två mest avgörande bevisen.",
      kind: "accusation",
      title: "Etapp 5 · Slutligt åtal",
      prompt: "Sammanställ åtalet i Klockslaget vid Svartån: gärningsman, motiv, mordvapen, brottsplats, tidsfönster och avgörande bevis.",
      requiresTestimonyIds: ["test-martin-forrad"],
      requiresEvidenceIds: ["beslag-bod-07", "labb-lod-result"],
      paths: [
        { testimonyIds: ["test-martin-forrad"], evidenceIds: ["beslag-bod-07", "labb-lod-result"] },
      ],
      hints: [
        "Konfrontera Martin Ekblad med hyresavtalet för förrådsbod #07 och garderobiärens vittnesmål om passerkort #03.",
        "Skicka mässingslodet från husrannsakan till NFC så att DNA- och fingeravtryckssvaret låses upp.",
        "Bind Martin Ekblad till mordet i värderingsvalvet kl. 21:24 (fönster 21:15–21:40) med golvurets mässingslod, beslaget i bod #07 och NFC-svaret.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Husrannsakan i bod #07",
          whenMissingTestimonyIds: ["test-martin-forrad"],
          text: "Konfrontera Martin Ekblad om förrådsbod #07 med hyresavtalet och garderobiärens vittnesmål.",
        },
        {
          level: 2,
          focusLabel: "NFC-svar på mässingslodet",
          whenMissingEvidenceIds: ["labb-lod-result"],
          text: "Beställ NFC-analys på mässingslodet från förrådsbod #07 och invänta slutrapporten.",
        },
        {
          level: 3,
          focusLabel: "Slutligt åtal",
          text: "Åtala Martin Ekblad för mordet i värderingsvalvet kl. 21:24 (21:15–21:40) med golvurets mässingslod för att dölja det utbytta 1784-urverket och 380 000-kronorsbedrägeriet.",
        },
      ],
      success: "Åtalet är väckt — TV-upplösningen spelas upp!",
    },
  ],
  solution: {
    culpritId: "martin",
    culpritName: "Martin Ekblad",
    motiveId: "motive-urverk-380",
    decisiveId: "decisive-lod-bod07",
    brokenAlibi:
      "Martin påstod att han lämnade galleriet kl. 20:55 och tog 21:14-tåget från Örebro C till Arboga, men hans 21:14-biljett skannades aldrig. I stället filmades han på Kanslibron kl. 21:33 på väg österut längs Svartån, mobilen pingade Stadsparken/Wadköping kl. 21:48 och han steg först på 22:14-tåget till Arboga.",
    motive:
      "För att täcka en akut skuld på 380 000 kr hade Martin bytt ut det äkta 1784-urverket i Hjälmar-kronometern mot en modern kopia och förfalskat proveniensintyget. När Edvard avslöjade bluffen och hotade med polisanmälan nästa morgon tystade Martin honom i valvet.",
    decisive:
      "Husrannsakan i förrådsbod #07 vid Svartån (Wadköping) säkrade golvurets mässingslod inlindat i grön bänkfilt, det äkta 1784-urverket, Edvards pärm och passerkort #03 — med Edvards blod och Martins DNA/tumavtryck på lodet.",
    summary:
      "Martin Ekblad stal reservkort #03 ur garderobsskåpet kl. 20:59, gick in i värderingsvalvet kl. 21:18 och slog ned Edvard Lindholm kl. 21:24 med det 1,8 kg tunga mässingslodet från valvets golvur inlindat i grön bänkfilt. Klockan 21:33 fångades han på Kanslibron på väg österut längs Svartån till sin hyrda förrådsbod #07 vid Wadköping, där han gömde mordvapnet och 1784-urverket innan han skyndade till Örebro C och tog 22:14-tåget till Arboga.",
    reveal: [
      "Klockan 20:59 plockade Martin Ekblad åt sig reservkort #03 ur garderobsskåpet — fyra minuter efter att han påstod sig ha gått mot Örebro Centralstation.",
      "Klockan 21:08 ringde Edvard till Martin om det utbytta 1784-urverket; båda telefonerna var uppkopplade mot samma basstation vid Örebro Slott.",
      "Klockan 21:18 öppnades värderingsvalvet med kort #03 och kl. 21:24 rycktes golvurets högra mässingslod loss och lindades i grön bänkfilt.",
      "Klockan 21:33 filmades Martin på Kanslibron på väg österut längs Svartån — raka motsatsen till Örebro C — och 15 minuter senare (21:48) pingade mobilen vid Stadsparken/Wadköping intill förrådsbod #07.",
      "Klockan 22:09 köpte han en ny biljett i automat på Örebro C och steg på 22:14-tåget till Arboga. Vid husrannsakan i bod #07 säkrades både mässingslodet (med Edvards blod och Martins DNA), passerkort #03 och det äkta 1784-urverket.",
    ],
    motives: [
      {
        id: "motive-urverk-380",
        label: "Dölja det utbytta 1784-urverket och det förfalskade värderingsintyget på 380 000 kr",
      },
      {
        id: "motive-akustik",
        label: "Konflikt om akustiken och placeringen av golvuret under kammaraftonen",
      },
      {
        id: "motive-overtid",
        label: "Lönetvist och obetald övertid inför urmakarutställningen",
      },
      {
        id: "motive-privatkop",
        label: "Hämnd för att inte få köpa Hjälmar-kronometern före auktionen",
      },
    ],
    decisiveOptions: [
      {
        id: "decisive-lod-bod07",
        label: "Beslaget i förrådsbod #07 (mässingslodet, 1784-urverket & kort #03) + NFC-DNA",
      },
      {
        id: "decisive-kanslibron",
        label: "Kanslibrons kamera kl. 21:33 + oanvänd 21:14-biljett till Arboga",
      },
      {
        id: "decisive-sms",
        label: "Edvards SMS-utkast till dödsboförvaltaren kl. 21:12",
      },
    ],
    prosecution: {
      culprit: ["martin", "martin ekblad", "ekblad"],
      motive: [
        "motive-urverk-380",
        "380 000",
        "380000",
        "utbytt urverk",
        "kopia",
        "proveniens",
        "bedrägeri",
        "skuld",
        "hjälmar-kronometern",
      ],
      weapon: [
        "mässingslod",
        "golvurslod",
        "lod",
        "mässingslod till golvur",
        "golvurets mässingslod",
        "pendellod",
      ],
      scene: [
        "värderingsvalvet",
        "valvet",
        "svartåns antikvariat",
        "galleriet",
        "bakre värderingsvalvet",
      ],
      window: ["21:24", "21:15–21:40", "21:15-21:40", "21.24", "21:18–21:27"],
      evidenceIds: [
        "labb-lod-result",
        "beslag-bod-07",
        "photo-kanslibron",
        "taglogg-orebro-c",
        "mastlogg-svartan",
        "labb-filt-result",
      ],
    },
    resolution: {
      introText:
        "Regnet faller tyst över Svartån och Örebro Slott medan åklagaren granskar ert åtal punkt för punkt.",
      culprit: {
        correctLabel: "Martin Ekblad (auktionskommissarie)",
        explanation:
          "Martin Ekblad var den enda med tillgång till Hjälmar-kronometern före utställningen, den som plockade reservkort #03 ur garderobsskåpet kl. 20:59 och den vars tågalibi till Arboga föll samman helt.",
      },
      motive: {
        correctLabel: "Utbytt 1784-urverk & förfalskat värderingsintyg på 380 000 kr",
        explanation:
          "För att täcka ett akut inkassokrav på 380 000 kr bytte Martin ut det äkta 1784-urverket mot en modern kopia och förfalskade proveniensintyget. När Edvard avslöjade bedrägeriet hotade han med polisanmälan nästa morgon.",
      },
      weapon: {
        correctLabel: "Mässingslod till golvur (1,8 kg) inlindat i grön bänkfilt",
        explanation:
          "Martin ryckte loss det 1,8 kg tunga högra mässingslodet från valvets antika golvur (som stannade exakt kl. 21:24) och lindade in det i en avriven remsa grön bänkfilt.",
      },
      scene: {
        correctLabel: "Värderingsvalvet på Svartåns Antikvariat & Kammargalleri",
        explanation:
          "Överfallet skedde inne i det bakre värderingsvalvet mot Svartån, dit Martin tog sig obemärkt med det stulna reservkortet #03 kl. 21:18.",
      },
      window: {
        correctLabel: "Kl. 21:24 (rättsmedicinskt fönster 21:15–21:40)",
        explanation:
          "Kort #03 låste upp valvet kl. 21:18, golvurets väggsensor och visare stannade kl. 21:24, och utpassagen mot Svartån registrerades kl. 21:27.",
      },
      evidence: {
        correctLabel: "Beslaget i förrådsbod #07 + NFC-DNA på mässingslodet (samt Kanslibron 21:33 & 22:14-tåget)",
        explanation:
          "Kanslibrons kamera kl. 21:33, masten vid Stadsparken/Wadköping kl. 21:48 och den oanvända 21:14-biljetten ledde direkt till förrådsbod #07, där mässingslodet med Edvards blod och Martins DNA säkrades.",
      },
      epilogue:
        "När gryningen lyser upp Örebro Slott och Svartåns mörka vatten sitter Martin Ekblad häktad, på sannolika skäl misstänkt för mord och grovt bedrägeri. Det äkta 1784-urverket återlämnas till dödsboet — och i värderingsvalvet står golvuret stilla på 21:24 som ett tyst vittne till kvällen då tiden hann ikapp förfalskaren.",
      audioUrl: "/audio/orebro/orebro-upplosning.mp3",
      audioTranscript:
        "Regnet har lagt sig över Örebro Slott och Svartån, och dimman lättar långsamt över Kanslibron. Nu står hela händelseförloppet klart. Under tre veckor före utställningen hade auktionskommissarien Martin Ekblad ensam förvarat det sällsynta sjuttonhundratalsfickuret Hjälmar-kronometern sjuttonhundraåttiofyra. Pressad av ett akut inkassokrav på trehundraåttiotusen kronor bytte han ut det äkta urverket mot en modern kopia och förfalskade proveniensintyget. Men på utställningskvällen öppnade urmakarmästare Edvard Lindholm boetten med sin lupp och genomskådade bluffen. Klockan tjugo femtioåtta lämnade assistenten Sanna Lindgren utställningssalen och lade reservkort nummer tre i garderobsskåpet. Bara en minut senare plockade Martin åt sig kortet i stället för att gå mot Örebro Centralstation. Klockan tjugoett arton låste han upp värderingsvalvet, och exakt klockan tjugoett tjugofyra ryckte han loss det tunga mässingslodet från valvets golvur, lindade in det i grön bänkfilt och slog ned Edvard bakifrån. Sex minuter efter att han lämnat sidodörren fångades han på gångstråkskameran vid Kanslibron, på väg österut längs Svartån i rakt motsatt riktning från stationen. Efter femton minuters promenad nådde han sin hyrda förrådsbod nummer sju intill Stadsparken och Wadköping, gömde mordvapnet, passerkortet och det äkta urverket, och skyndade sedan tillbaka till Örebro Centralstation för att ta det sena tåget mot Arboga klockan tjugotvå fjorton. Med beslaget i förrådsbod sju och den kriminaltekniska analysen av mässingslodet är fallet Klockslaget vid Svartån helt uppklart.",
    },
  },
  missFeedback:
    "Det spåret stämmer inte fullt ut — jämför klockslagen i valvloggen, Kanslibrons kamera och tågloggarna från Örebro C med de faktiska gång- och tågtiderna i Örebro.",
  cooldownFeedback: "Ta en kort paus och stäm av bevisen innan ni försöker igen.",
  catalog: {
    status: "upcoming",
    publicationStatus: "upcoming",
    locationLabel: "Örebro Slott & Svartån · Närke",
    durationLabel: "75–105 min",
    playersLabel: "1–6 spelare",
    priceOre: 12900,
    currency: "sek",
    teaser:
      "En regnig oktoberkväll intill Örebro Slott hittas en välrenommerad urmakarmästare livlös i värderingsvalvet vid Svartån. Ett utbytt 1700-talsfickur, ett förfalskat proveniensintyg på 380 000 kr och en sen passage över Kanslibron krossar ett noggrant planerat tågalibi.",
    highlights: [
      "5 misstänkta med upplästa förhör och faktakollade alibin kring Örebro Slott, Järntorget, Stortorget, Kumla & Arboga",
      "NFC-analys av bänkfilt & mässingslod, Kanslibrons kamera, Örebro C tågloggar & 8 dolda bildledtrådar",
      "TV-upplösning i 8 steg med uppläst epilog",
    ],
    badge: "Kommande · Aktmapp 10",
    accentColor: "#2f5d62",
    giftPlaceholder: "Trevlig deckarkväll i Örebro! Löser ni Klockslaget vid Svartån?",
  },
};
