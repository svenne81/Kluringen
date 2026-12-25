import type { MysteryCase } from "./types";

export const marstrand: MysteryCase = {
  id: "marstrand-fastning",
  publicationStatus: "upcoming",
  title: "Dimman över Marstrandsfjorden",
  subtitle: "Ett fall ur Marstrands aktarkiv",
  location: "Marstrandsön & Koön, Bohuslän",
  duration: "90–150 minuter",
  victim: "Göran Sjöstrand, 59, regattakommissarie och arkivansvarig i Marstrands Segelsällskap 1898",
  disclaimer:
    "Alla personer, företag, sällskap, fartyg och händelser i det här fallet är påhittade. Platserna — Marstrandsön, Koön, Marstrandsfjorden, Carlstens fästning, Societetshuset och Arvidsvik — är verkliga.",
  intro:
    "En tät oktoberdimma ligger över Marstrandsfjorden under höstregattans lördagskväll den 10 oktober. Klockan 21:52 hittas regattakommissarien Göran Sjöstrand död i mätstationens kajbod på bilfria Marstrandsön — och den historiska Skagerakpokalen i silver (1912) samt originalloggboken är stulna. Mellan Marstrandsön och Koön går bara personfärjan över det 150 meter breda sundet, och tidtabellen ljuger inte. Ni har fått den förseglade aktmapp 04.",
  suspects: [
    {
      id: "viktor",
      name: "Viktor Nyman",
      age: 44,
      role: "Varvschef, Skagerak Båtvarv AB (Koön)",
      monogram: "VN",
      accent: "#1f475c",
      portrait: "/cases/marstrand/suspect-viktor.jpg",
      profile:
        "Driver båtvarvet på Koön mitt emot Marstrandsön. Ansvarar för kölvägning och reparationer inför höstregattan, men varvet har haft tuff likviditet hela året.",
      claimedAlibi:
        "Säger att han tog personfärjan över till Koön redan 21:15, låste in sig på varvet på Koön från 21:20 och aldrig satte sin fot i kajboden efter middagen.",
      claims: [
        { id: "viktor-farja", label: "Jag tog 21:15-färjan till Koön och var på varvet hela kvällen från 21:20." },
        { id: "viktor-kajbod", label: "Jag gick aldrig in i kajboden den kvällen — jag har inte ens något passerkort dit." },
        { id: "viktor-pokal", label: "Jag har aldrig ändrat några mätbrev eller erbjudit Skagerakpokalen till salu." },
      ],
      testimonyAudio: {
        url: "/audio/marstrand/testimony-viktor.mp3",
        durationHint: "0:34",
        transcript:
          "Jag lämnade regattamiddagen vid Societetshuset strax efter nio och tog kvart-över-nio-färjan tillbaka över sundet till Koön. Överfarten tar två minuter, så jag var på båtvarvet tjugo över nio och stannade där resten av kvällen. Nej, jag var inte i närheten av mätstationens kajbod, och jag har inte ens något eget passerkort dit. Och snacket om ändrade kölvikter eller Skagerakpokalen är bara dumheter — jag har aldrig haft något med någon marinauktion att göra.",
        voiceDirection:
          "Guarded, slightly gruff Swedish boatyard manager. Quick defensive denial on the ferry and the trophy.",
      },
    },
    {
      id: "helena",
      name: "Helena Fors",
      age: 51,
      role: "Skeppare och sponsoransvarig för höstregattan",
      monogram: "HF",
      accent: "#3b5968",
      portrait: "/cases/marstrand/suspect-helena.jpg",
      profile:
        "Rutinerad kappseglare som hamnade i en skarp ordväxling med Göran om handikappregeln under regattamiddagen vid Societetshuset kl. 20:50.",
      claimedAlibi:
        "Säger att hon drack kaffe på Kajkanten Mat & Kaffe kl. 21:26, tog 21:30-färjan över till Koön och körde ut från parkeringen vid Arvidsvik kl. 21:35.",
      claims: [
        { id: "helena-kafe", label: "Jag betalade på Kajkanten 21:26 och klev på 21:30-färjan mot Koön." },
        { id: "helena-brak", label: "Ordväxlingen vid Societetshuset gällde bara regattans handikappregler." },
        { id: "helena-båt", label: "Min båt passerade kölvägningen utan anmärkning." },
      ],
      testimonyAudio: {
        url: "/audio/marstrand/testimony-helena.mp3",
        durationHint: "0:32",
        transcript:
          "Ja, Göran och jag rök ihop om handikappregeln vid Societetshuset, det hörde halva salen. Men jag lugnade ner mig, gick bort till Kajkanten Mat och Kaffe vid hamnpromenaden, betalade min nota klockan tjugoett tjugosex och klev rakt på halv-tio-färjan över till Koön. Klockan tjugoett trettiofem rullade min bil ut ur parkeringsbommarna vid Arvidsvik.",
        voiceDirection:
          "Confident, brisk Swedish woman. Direct, unfazed, precise about timestamps.",
      },
    },
    {
      id: "marten",
      name: "Mårten Ek",
      age: 37,
      role: "Färjematros och nattvakt vid Marstrandsfjorden",
      monogram: "ME",
      accent: "#2d4c48",
      portrait: "/cases/marstrand/suspect-marten.jpg",
      profile:
        "Tjänstgör ombord på den fiktiva personfärjan M/S Fjordpendeln mellan Koön och Marstrandsön. Känner varje kaj och förråd i hamnen.",
      claimedAlibi:
        "Säger att han var i tjänst ombord på personfärjan under både 21:15-, 21:30- och 21:45-turerna mellan Koön och Marstrandsön.",
      claims: [
        { id: "marten-tjanst", label: "Jag bemannade 21:15-, 21:30- och 21:45-avgångarna utan att lämna färjan." },
        { id: "marten-oljerock", label: "Jag såg en man i gul oljerock springa ner mot 21:45-färjan med en tung sjösäck." },
        { id: "marten-nyckel", label: "Jag har aldrig lånat ut någon nyckel till kajboden." },
      ],
      testimonyAudio: {
        url: "/audio/marstrand/testimony-marten.mp3",
        durationHint: "0:32",
        transcript:
          "Jag stod på däck på M/S Fjordpendeln hela kvällen. Vi körde kvartstrafik — tjugoett femton, tjugoett trettio och tjugoett fyrtiofem — över det hundrafemtio meter breda sundet, med fulla passagerarlistor på varje tur. Men jag reagerade på en grej: precis före tjugoett fyrtiofem kom en karl i gul oljerock halvspringande ur dimman med en tung sjösäck och hoppade ombord i sista sekunden.",
        voiceDirection:
          "Calm, steady west-coast Swedish male voice. Observant and helpful.",
      },
    },
    {
      id: "lina",
      name: "Lina Holm",
      age: 33,
      role: "Marinhistoriker och gästföreläsare vid Carlstens fästning",
      monogram: "LH",
      accent: "#6e4638",
      portrait: "/cases/marstrand/suspect-lina.jpg",
      profile:
        "Forskar om bohuslänska regattatraditioner och hade bett att få digitalisera sällskapets 1912-loggbok. Befann sig uppe vid Carlstens fästning under kvällen.",
      claimedAlibi:
        "Säger att hon höll en kvällsvisning uppe på Carlstens fästning (9 min brant uppförsbacke från kajen) och passerade ut genom fästningsporten först 21:31.",
      claims: [
        { id: "lina-fastning", label: "Jag var uppe på Carlstens fästning fram till 21:31 — nio minuters backe från kajen." },
        { id: "lina-loggbok", label: "Jag ville bara fotografera 1912-loggboken till min bok, aldrig stjäla den." },
        { id: "lina-goran", label: "Göran hade lovat mig tillgång till arkivet på söndag förmiddag." },
      ],
      testimonyAudio: {
        url: "/audio/marstrand/testimony-lina.mp3",
        durationHint: "0:32",
        transcript:
          "Ja, jag har tjatat på Göran om att få läsa originalloggboken från nittonhundratolv, men han hade redan lovat mig tid i arkivet på söndag morgon. Hela kvällen mellan halv nio och tjugoett trettioett var jag uppe på Carlstens fästning och avslutade vår höstvisning. Det är nio minuters brant stenbacke ner till hamnen, så jag kunde omöjligt vara i kajboden tjugoett tjugonio.",
        voiceDirection:
          "Clear, thoughtful Swedish female academic voice. Honest and composed.",
      },
    },
    {
      id: "svenolof",
      name: "Sven-Olof Rydberg",
      age: 63,
      role: "Kassör i Marstrands Segelsällskap 1898",
      monogram: "SR",
      accent: "#4d4e5a",
      portrait: "/cases/marstrand/suspect-svenolof.jpg",
      profile:
        "Sköter sällskapets ekonomi och kassaskåp. Hade skickat ett skarpt mejl till Göran i september om kostnaderna för nya startbojar.",
      claimedAlibi:
        "Säger att han tog 21:00-färjan till Koön, klev på buss 302 från hållplatsen Arvidsvik kl. 21:08 mot Kungälv och tankade bilen i Kungälv kl. 21:34.",
      claims: [
        { id: "svenolof-buss", label: "Jag tog 21:00-färjan till Koön och buss 302 från Arvidsvik kl. 21:08." },
        { id: "svenolof-mejl", label: "Mitt mejl handlade om budgetdisciplin, inte om någon personlig konflikt." },
        { id: "svenolof-skuld", label: "Sällskapets kassa stämmer på kronan — det saknas inga medel." },
      ],
      testimonyAudio: {
        url: "/audio/marstrand/testimony-svenolof.mp3",
        durationHint: "0:31",
        transcript:
          "Jag gillar ordning i räkenskaperna, så ja, jag skrev ett rakt mejl till Göran om bojkostnaderna. Men jag gick tidigt från middagen, tog nio-färjan över till Koön och hoppade på buss trehundratvå från Arvidsvik trettio meter från färjeläget klockan tjugoett noll åtta. Klockan tjugoett trettiofyra tankade jag i Kungälv. Det är enkelt att kontrollera.",
        voiceDirection:
          "Formal, measured older Swedish male voice. Crisp and slightly stern.",
      },
    },
  ],
  evidence: [
    // === ETAPP 1 (Brottsplats & tidpunkt 21:29) ===
    {
      id: "brottsplatsrapport",
      title: "Brottsplatsrapport · Mätstationens kajbod (Marstrandsön)",
      kind: "brottsplats",
      stage: 1,
      summary: "Göran Sjöstrand hittades död i kajboden kl. 21:52; Skagerakpokalen (1912) och loggboken saknas.",
      body: "Klockan 21:52 larmade en nattvakt sedan dörren till Marstrands Segelsällskap 1898:s kajbod (vid hamnpromenaden nedanför Carlstens fästnings södra backe) stod på glänt i dimman. Inne i boden låg regattakommissarien Göran Sjöstrand avliden vid mätbordet. Mahognypiedestalen för Skagerakpokalen (1912) stod tom och originalloggboken saknades. På det fuktiga trägolvet låg Görans krossade regattaklocka och vid dörrtröskeln låg en avriven färjebiljett.",
      audioSrc: "/audio/marstrand/report-brottsplats.mp3",
      audioCaption: "Uppläst brottsplatsrapport (Marstrandsön)",
      stamp: "AKTMAPP 04",
      source: "Polisen Västra Götaland · Tekniska roteln",
      fragments: [
        {
          id: "frag-kajbod-1",
          label: "Mätutrustning & verktygstavla",
          body: "Startbojens sändare var sönderslagen för att fördröja söndagens kontrollvägning. På verktygstavlan saknades bronsvinschvev #2 (25 cm, 2,6 kg).",
        },
        {
          id: "frag-kajbod-2",
          label: "Golvfynd",
          body: "Görans vattentäta regattaklocka hade krossats mot bordskanten under fallet, och en fuktig pappersflik från en kvällsbiljett till M/S Fjordpendeln låg vid tröskeln.",
        },
      ],
    },
    {
      id: "rattslakare",
      title: "Rättsläkarens utlåtande · Skadebild",
      kind: "rattslakare",
      stage: 1,
      summary: "Ett kraftigt slag i bakhuvudet med ett rakt, 3,8 cm brett bronsföremål (ca 2,5–2,8 kg).",
      body: "Dödsorsak: svår skallskada genom trubbigt våld bakifrån. Skadan uppvisar ett rakt, 3,8 cm brett metallavtryck med mikroskopiska partiklar av oxiderad brons och mörkblå marin bottenfärg. Dödstidpunkten uppskattas till 21:20–21:40. Offret stod framåtlutat över mätprotokollen när slaget träffade.",
      audioSrc: "/audio/marstrand/report-rattslakare.mp3",
      audioCaption: "Uppläst rättsmedicinskt utlåtande",
      stamp: "RÄTTSMEDICIN",
      source: "Rättsmedicinska enheten Göteborg",
    },
    {
      id: "photo-kajbod",
      title: "Brottsplatsfoto · Kajboden på Marstrandsön",
      kind: "foto",
      stage: 1,
      summary: "Översiktsfoto av mätstationens kajbod. Zooma in — fyra spår finns markerade i bilden.",
      body: "Kriminaltekniskt fotografi från kajboden taget kl. 22:08. Granska golvet nere till vänster, piedestalen i mitten, verktygstavlan till höger och dörrtröskeln nere till höger.",
      photo: {
        src: "/cases/marstrand/photo-kajbod.jpg",
        alt: "Brottsplatsfoto inifrån kajboden på Marstrandsön med krossad klocka, tom piedestal och tom verktygskrok",
        hiddenClues: [
          { id: "klocka-2129", label: "Krossad vattentät regattaklocka på golvet — stannade exakt 21:29", x: 24, y: 76, radius: 10 },
          { id: "tom-piedestal-1912", label: "Tom mahognypiedestal — Skagerakpokalen (1912) stulen", x: 50, y: 44, radius: 12 },
          { id: "tom-vinsch-krok", label: "Verktygstavla: bronsvinschvev #2 (2,6 kg) saknas från sin krok", x: 78, y: 48, radius: 10 },
          { id: "farjebiljett-2145", label: "Avriven färjebiljett till M/S Fjordpendeln (avgång 21:45) vid tröskeln", x: 72, y: 82, radius: 9 },
        ],
      },
    },
    {
      id: "karta-marstrand",
      title: "Karta & faktiska tider · Marstrandsön och Koön",
      kind: "karta",
      stage: 1,
      summary: "Bilfri ö, 100–150 m sund (2 min färja) och exakta gångtider mellan kajen, Societetshuset och Carlstens fästning.",
      body: "Marstrandsön är helt bilfri. Alla som ska till eller från fastlandet (Koön) måste ta personfärjan över det 100–150 meter breda Marstrandsfjorden-sundet (överfartstid ca 2 minuter; avgång varje kvart t.o.m. 22:00, därefter halvtimmestrafik efter beställning 5 min före avgång).",
      table: {
        headers: ["Sträcka i Marstrand", "Avstånd", "Faktisk tid"],
        rows: [
          ["Koön ↔ Marstrandsön (personfärja)", "100–150 m", "2 min överfart (var 15:e min)"],
          ["Färjeläget ↔ Kajboden (södra hamnpromenaden)", "ca 220 m", "3 min promenad"],
          ["Färjeläget ↔ Societetshuset (norra kajen)", "ca 280 m", "3–4 min promenad"],
          ["Färjeläget ↔ Carlstens fästning (brant backe)", "ca 650 m", "9 min uppför / 7 min nedför"],
          ["Koön färjeläge ↔ Arvidsvik busshållplats", "ca 30 m", "1 min promenad"],
        ],
      },
      source: "Marstrands hamnplan · Polisen Västra Götaland",
    },
    {
      id: "regattaschema",
      title: "Kvällslogg · Regattamiddag vid Societetshuset",
      kind: "register",
      stage: 1,
      summary: "Tidpunkter när de fem misstänkta lämnade Societetshuset under kvällen.",
      body: "Höstregattans middag hölls vid Societetshuset på Marstrandsöns norra hamnpromenad. Värdinnan noterade när gästerna tackade för sig.",
      table: {
        headers: ["Namn", "Lämnade Societetshuset", "Uppgiven destination"],
        rows: [
          ["Sven-Olof Rydberg", "20:54", "21:00-färjan till Koön & buss 302"],
          ["Viktor Nyman", "21:07", "21:15-färjan till Koön (Skagerak Båtvarv)"],
          ["Helena Fors", "21:14", "Kajkanten Mat & Kaffe, sedan 21:30-färjan"],
          ["Lina Holm", "20:25", "Kvällsvisning på Carlstens fästning"],
          ["Mårten Ek", "Ej på middagen", "Tjänst ombord M/S Fjordpendeln"],
        ],
      },
    },
    {
      id: "mätlogg-boj",
      title: "Digital logg · Mätstationens larm- och strömavbrott",
      kind: "logg",
      stage: 1,
      summary: "Startbojens laddstation i kajboden tappade kontakten exakt kl. 21:29:12.",
      body: "Regattans digitala mätserver loggade att startbojens radiomottagare inne i kajboden slogs ut med ett kraftigt strömavbrott kl. 21:29:12 — i samma minut som Görans regattaklocka krossades.",
      table: {
        headers: ["Tid", "Enhet", "Status"],
        rows: [
          ["20:42", "Mätstation · Kajbod", "Göran Sjöstrand loggar in"],
          ["21:24", "Kajbod · Entrédörr", "Passerkort #11 inregistrerat"],
          ["21:29", "Startboj / mätbord", "Plötsligt avbrott (fysisk åverkan)"],
          ["21:52", "Hamnkontor", "Nattvakt slår larm"],
        ],
      },
    },

    // === ETAPP 2 (Färjeloggen, passerkort #11 & alibiprövning) ===
    {
      id: "passerlogg-kajbod",
      title: "Passerlogg · Kajbodens kortläsare",
      kind: "logg",
      stage: 2,
      summary: "Regattakort #11 (utkvitterat av Skagerak Båtvarv AB) öppnade kajboden kl. 21:24 — nio minuter efter 21:15-färjan.",
      body: "Kajbodens kortläsare loggade bara två passeringar under kvällen: Görans eget kort (#01) kl. 20:42 och varvskortet #11 kl. 21:24:05.",
      table: {
        headers: ["Tid", "Kort", "Registrerad mottagare", "Händelse"],
        rows: [
          ["20:42", "#01", "Göran Sjöstrand", "Kajbod · In"],
          ["21:24", "#11", "Skagerak Båtvarv AB (gäst-/mätkort)", "Kajbod · In"],
        ],
      },
      stamp: "NYCKELSPÅR",
    },
    {
      id: "farjelogg-marstrand",
      title: "Biljett- & avropslogg · M/S Fjordpendeln",
      kind: "tidtabell",
      stage: 2,
      summary: "Viktor Nyman klev INTE på 21:15-färjan — hans månadskort blippad först kl. 21:44 på 21:45-avgången!",
      body: "Personfärjan M/S Fjordpendeln registrerar alla årskort och mobilbiljetter vid ombordstigning. Viktor Nymans årskort saknas helt på 21:15-turen men registrerades 21:44:18 på 21:45-avgången från Marstrandsön till Koön.",
      table: {
        headers: ["Avgång", "Riktning", "Noterade passagerare i utredningen"],
        rows: [
          ["21:00", "Marstrandsön → Koön", "Sven-Olof Rydberg (20:58) · Matros: Mårten Ek"],
          ["21:15", "Marstrandsön → Koön", "11 passagerare (EJ Viktor Nyman) · Matros: Mårten Ek"],
          ["21:30", "Marstrandsön → Koön", "Helena Fors (21:29) · Matros: Mårten Ek"],
          ["21:45", "Marstrandsön → Koön", "Viktor Nyman (blipp 21:44) · Matros: Mårten Ek"],
        ],
      },
      stamp: "FÄRJELOGG",
      source: "Marstrandsfärjan (fiktiv driftlogg)",
    },
    {
      id: "photo-farjelage",
      title: "Platsfoto · Marstrandsöns färjeläge i dimman",
      kind: "foto",
      stage: 2,
      summary: "Nattfoto av färjeläget på Marstrandsön. Två viktiga spår syns på kajen.",
      body: "Fotografi taget kl. 22:25 vid färjeläget. Granska kortläsarstolpen till vänster och förtöjningspollaren nere till höger.",
      photo: {
        src: "/cases/marstrand/photo-farjelage.jpg",
        alt: "Färjeläget på Marstrandsön i höstdimma med kortläsare och gul oljerocksfiber på pollaren",
        hiddenClues: [
          { id: "kortlasare-kaj", label: "Kortläsarstolpe vid färjeläget — registrerade Viktors årskort kl. 21:44", x: 22, y: 68, radius: 9 },
          { id: "gul-oljerock-fiber", label: "Avriven gul PVC-oljerocksfiber fastkilad på förtöjningspollaren", x: 76, y: 74, radius: 10 },
        ],
      },
    },
    {
      id: "photo-cctv",
      title: "Övervakningsbild · Hamnpromenaden södra (21:38)",
      kind: "cctv",
      stage: 2,
      summary: "Hamnkameran fångar en person i gul oljerock med en tung sjösäck på väg mot färjeläget kl. 21:38.",
      body: "CAM-03 vid södra hamnpromenaden (mellan kajboden och färjeläget) fångade en ensam man i gul oljerock som skyndade mot färjeläget kl. 21:38:14 bärande på en fylld sjösäck.",
      photo: {
        src: "/cases/marstrand/photo-cctv.jpg",
        alt: "Övervakningsbild från hamnpromenaden på Marstrandsön kl 21:38 med man i gul oljerock och sjösäck",
        hiddenClues: [
          { id: "cctv-oljerock-2138", label: "Man i gul oljerock skyndar mot färjeläget i dimman kl. 21:38", x: 48, y: 58, radius: 12 },
          { id: "cctv-sjosack-2138", label: "Tung kanvas-sjösäck tillräckligt stor för Skagerakpokalen (1912) och loggboken", x: 61, y: 66, radius: 10 },
        ],
      },
    },
    {
      id: "kvitto-helena",
      title: "Kortkvitto & parkeringslogg · Helena Fors",
      kind: "kvitto",
      stage: 2,
      summary: "Helena betalade på Kajkanten 21:26, klev på 21:30-färjan och lämnade Koöns parkering 21:35.",
      body: "Kassakvitto från Kajkanten Mat & Kaffe (21:26:40), vittnesmål från två bordsgrannar, färjeblipp 21:29 och utpassering från parkeringsbommen vid Arvidsvik på Koön kl. 21:35 bekräftar Helenas alibi sekund för sekund.",
      exhibit: "receipt",
      table: {
        headers: ["Tid", "Plats", "Verifikation"],
        rows: [
          ["21:26", "Kajkanten Mat & Kaffe", "Kortbetalning 94 kr + två vittnen"],
          ["21:29", "Marstrandsön färjeläge", "Ombordstigning 21:30-färjan"],
          ["21:35", "Arvidsvik parkering, Koön", "Utcheckning bilbom"],
        ],
      },
    },
    {
      id: "logg-lina-fastning",
      title: "Besöks- & portlogg · Carlstens fästning (Lina Holm)",
      kind: "logg",
      stage: 2,
      summary: "Lina Holm loggades ut genom Carlstens fästningsport kl. 21:31 — 9 minuters brant backe från kajboden.",
      body: "Carlstens fästnings kvällsvärd och den elektroniska portloggen bekräftar att Lina Holm avslutade visningen uppe på borggården kl. 21:25 och låste ut sig genom fästningsporten kl. 21:31. Med 7–9 minuters brant stenbacke ner till hamnen kunde hon omöjligt vara i kajboden 21:29.",
    },
    {
      id: "kvitto-svenolof",
      title: "Bussbiljett & bensinkvitto · Sven-Olof Rydberg",
      kind: "kvitto",
      stage: 2,
      summary: "Sven-Olof klev på buss 302 vid Arvidsvik 21:08 och tankade i Kungälv (25 km bort) kl. 21:34.",
      body: "Västtrafiks biljettlogg visar ombordstigning på buss 302 vid Arvidsvik (Koön, 30 m från färjeläget) kl. 21:08, och mackkvittot i Kungälv kl. 21:34 avför Sven-Olof helt från brottsplatsen.",
    },
    {
      id: "tjanstelogg-marten",
      title: "Tjänstgöringslogg · M/S Fjordpendeln (Mårten Ek)",
      kind: "logg",
      stage: 2,
      summary: "Mårten Ek bemannade samtliga kvällsturer 21:00, 21:15, 21:30 och 21:45 — bekräftat av kaptenen och 14 passagerare.",
      body: "Färjekaptenen intygar att Mårten Ek inte lämnade fartyget mellan 20:45 och 22:15. Det var Mårten som såg mannen i gul oljerock springa ombord på 21:45-färjan.",
    },
    {
      id: "kvittens-kort-11",
      title: "Kvittens · Gäst- & mätkort #11 (Skagerak Båtvarv AB)",
      kind: "kvitto",
      stage: 2,
      summary: "Viktor Nyman signerade ut mätkort #11 inför höstregattans kölvägning den 6 oktober.",
      body: "I Marstrands Segelsällskap 1898:s nyckelpärm finns kvittensen för passerkort #11 till kajboden, utlämnat den 6 oktober för kölvägningen och signerat 'V. Nyman, Skagerak Båtvarv AB'.",
      exhibit: "document",
      stamp: "SIGNERAD V.N.",
    },
    {
      id: "sms-viktor-varv",
      title: "SMS-tråd · Viktor Nyman & varvsmekanikern (Koön)",
      kind: "sms",
      stage: 2,
      summary: "Mekanikern på Koön frågade var Viktor var kl. 21:35 eftersom varvsporten fortfarande var låst.",
      body: "Utdrag ur varvsmekanikern Jonas Lindhs mobil på Koön från lördagskvällen.",
      smsThread: [
        { sender: "Jonas", time: "10 okt 21:22", text: "Viktor, är du på varvet? Du sa att du skulle ta 21:15-färjan.", align: "in" },
        { sender: "Jonas", time: "10 okt 21:35", text: "Hallå? Porten är fortfarande larmad och mörk. Åker hem nu.", align: "in" },
        { sender: "Viktor", time: "10 okt 21:51", text: "Blev kvar på ön längre än tänkt. Glöm det, jag tar båt #22 i morgon bitti.", align: "out" },
      ],
    },

    // === ETAPP 3 (Sabotaget, bronsvinschveven & labbsvar) ===
    {
      id: "labb-vinschvev-bestallning",
      title: "Kriminalteknisk analys · Bronsvinschveven (beställning)",
      kind: "lab",
      stage: 3,
      summary: "Begär spåranalys av den 2,6 kg tunga bronsvinschveven som hittades i en verktygslåda på Skagerak Båtvarv AB.",
      body: "Polisen säkrade en avsköljd men repig bronsvinschvev (#2, 25 cm, 2,6 kg) på Skagerak Båtvarv AB på Koön. Skicka den till tekniska labbet för blod-, färg- och fiberanalys.",
      lab: {
        pendingText: "Skicka bronsvinschveven från Skagerak Båtvarv till tekniska labbet.",
        resultEvidenceId: "labb-vinschvev-resultat",
        unlockAfterClues: 2,
      },
    },
    {
      id: "labb-vinschvev-resultat",
      title: "Labbsvar · Bronsvinschvev #2 (full matchning)",
      kind: "lab",
      stage: 3,
      summary: "Blod från Göran, marin bottenfärg från Skagerak Båtvarv och gul oljerocksfiber hittades på vinschveven.",
      body: "Tekniska labbets analys B-404 visar mikroskopiska blodspår från Göran Sjöstrand på vinschvevens okantade greppände, samma mörkblå epoxi-bottenfärg som på Skagerak Båtvarvs slip på Koön, samt gula PVC-fibrer identiska med fyndet på kajpollaren. Måttet (3,8 cm brett rakt metallavtryck) matchar obduktionen exakt.",
      stamp: "LABB BEKRÄFTAT",
      exhibit: "object",
      photo: {
        src: "/cases/marstrand/exhibit-labb.jpg",
        alt: "Kriminalteknisk spåranalys av bronsvinschvev #2 med blod-, färg- och fiberspår",
        hiddenClues: [],
      },
    },
    {
      id: "mastlogg-marstrand",
      title: "Basstationslogg · Marstrandsön Kaj vs Koön",
      kind: "logg",
      stage: 3,
      summary: "Viktors mobil kopplade upp mot Marstrandsön Kaj kl. 21:27 och 21:39 — först kl. 21:48 bytte den till Koön.",
      body: "Operatörens teledata krossar Viktors 21:15-alibi: hans telefon låg kvar på sektormasten 'Marstrandsön Kaj' (som täcker kajboden och hamnpromenaden) kl. 21:27 och 21:39, och bytte till masten 'Koön Varv' först kl. 21:48 efter 21:45-färjan.",
      table: {
        headers: ["Tid", "Abonnent", "Basstation", "Plats"],
        rows: [
          ["21:05", "Viktor Nyman", "Marstrandsön Norr", "Societetshuset"],
          ["21:27", "Viktor Nyman", "Marstrandsön Kaj", "Kajboden / södra hamnpromenaden"],
          ["21:39", "Viktor Nyman", "Marstrandsön Kaj", "Färjeläget Marstrandsön"],
          ["21:48", "Viktor Nyman", "Koön Varv", "Skagerak Båtvarv AB, Koön"],
        ],
      },
      stamp: "TELEDATA",
    },
    {
      id: "varvslarm-koon",
      title: "Larmlogg · Skagerak Båtvarv AB (Koön)",
      kind: "logg",
      stage: 3,
      summary: "Varvet på Koön larmades av först kl. 21:50 — 30 minuter efter Viktors påstådda ankomst.",
      body: "Skagerak Båtvarv AB:s eget larmsystem på Koön var pålarmat hela kvällen fram till kl. 21:50:11, då Viktor Nymans personliga kod slog av larmet — tre minuter efter att 21:45-färjan lagt till på Koön.",
    },
    {
      id: "mejl-svenolof",
      title: "Mejl från Sven-Olof Rydberg (19 september)",
      kind: "brev",
      stage: 3,
      summary: "Ett torrt budgetmejl om nya startbojar — ett villospår utan koppling till mordet.",
      body: "»Göran, vi kan inte köpa in tre nya GPS-bojar utan styrelsebeslut. Ta fram en offert före årsmötet så ser vi vad kassan tål. / Sven-Olof«",
    },
    {
      id: "labb-oljerock-bestallning",
      title: "Kriminalteknisk analys · Gul oljerock (beställning)",
      kind: "lab",
      stage: 3,
      summary: "Jämför Viktors gula oljerock på båtvarvet mot fiberfyndet på förtöjningspollaren.",
      body: "På Skagerak Båtvarv AB hängde en fuktig gul PVC-oljerock med en färsk reva vid högra fickan. Begär fiber- och brottytesanalys mot tygfliken från Marstrandsöns färjeläge.",
      lab: {
        pendingText: "Skicka Viktors gula oljerock för passformskontroll mot fiberfyndet vid färjeläget.",
        resultEvidenceId: "labb-oljerock-resultat",
        unlockAfterClues: 2,
      },
    },
    {
      id: "labb-oljerock-resultat",
      title: "Labbsvar · Gul oljerock (exakt passform)",
      kind: "lab",
      stage: 3,
      summary: "Tygfliken på pollaren vid färjeläget passar kant i kant med revan i Viktors gula oljerock.",
      body: "Mikroskopisk brottytesanalys visar att den gula PVC-fiberfliken från förtöjningspollaren vid Marstrandsöns färjeläge passar exakt kant i kant med revan i Viktor Nymans oljerock.",
      stamp: "FULL MATCHNING",
    },

    // === ETAPP 4 (Motivet: ändrade kölvikter & 72 000 kr) ===
    {
      id: "exhibit-loggbok",
      title: "Mätprotokoll, Görans notering & kontraktsutkast",
      kind: "exhibit",
      stage: 4,
      summary: "Göran avslöjade att båt #22 manipulerats (1 490 → 1 310 kg) och att 1912-loggboken utlovats för 72 000 kr.",
      body: "Två sidor som binder ihop hela motivet: Görans anteckning från 19:40 om att båt #22 (Skagerak VII) omstämplats på Skagerak Båtvarv AB och hans krav på möte i kajboden 21:20 — samt ett beslagtaget kontraktsutkast från Västkustens Marinauktion HB på 72 000 kr för Skagerakpokalen (1912) och originalloggboken.",
      exhibit: "document",
      photo: {
        src: "/cases/marstrand/exhibit-loggbok.jpg",
        alt: "Mätbrev med ändrad kölvikt och kontraktsutkast på 72 000 kr från Västkustens Marinauktion HB",
        hiddenClues: [],
      },
    },
    {
      id: "bankutdrag-viktor",
      title: "Bankutdrag · Skagerak Båtvarv AB (Koön)",
      kind: "bank",
      stage: 4,
      summary: "Två inbetalningar om totalt 72 000 kr (40 000 + 32 000 kr) från Västkustens Marinauktion HB.",
      body: "Granskning av varvets företagskonto visar akut konkursrisk i september — räddad av två överföringar från Västkustens Marinauktion HB märkta 'Maritima samlarobjekt 1912'.",
      table: {
        headers: ["Datum", "Avsändare", "Referens", "Belopp"],
        rows: [
          ["28 sep", "Västkustens Marinauktion HB", "Förskott 1912-objekt (del 1)", "+40 000 kr"],
          ["7 okt", "Västkustens Marinauktion HB", "Slutbetalning inför leverans (del 2)", "+32 000 kr"],
          ["Totalt", "Mottagen summa", "Pokal & loggbok 1912", "72 000 kr"],
        ],
      },
      stamp: "EKOBROTT",
    },
    {
      id: "sms-goran-viktor",
      title: "SMS · Göran Sjöstrand till Viktor Nyman kl. 21:04",
      kind: "sms",
      stage: 4,
      summary: "Göran kallade Viktor till kajboden 21:20 om både kölfusket och den saknade 1912-loggboken.",
      body: "Sista SMS:et från Göran Sjöstrands telefon tre minuter innan Viktor lämnade Societetshuset.",
      smsThread: [
        { sender: "Göran", time: "10 okt 21:04", text: "Viktor, jag vet att kölvikten på båt #22 ändrades på ditt varv och att du frågat om 1912-pokalen. Kom till kajboden 21:20 innan jag ringer styrelsen.", align: "out" },
      ],
    },
    {
      id: "sms-viktor-auktion",
      title: "Meddelandelogg · Viktor & Västkustens Marinauktion HB",
      kind: "sms",
      stage: 4,
      summary: "Köparen krävde leverans av silverpokalen och loggboken på söndag morgon efter att ha betalat 72 000 kr.",
      body: "Återskapade meddelanden ur Viktor Nymans kontorsdator på Koön.",
      smsThread: [
        { sender: "Marinauktion", time: "8 okt 16:40", text: "72 000 kr är överförda. Vi hämtar pokalen och 1912-loggboken på Koön söndag kl. 08:00.", align: "in" },
        { sender: "Viktor", time: "8 okt 17:02", text: "Klart. Regattakvällen i dimman är bästa läget — ingen har koll på kajboden då.", align: "out" },
      ],
    },
    {
      id: "skuldregister-varv",
      title: "Bolagsutdrag · Skagerak Båtvarv AB",
      kind: "register",
      stage: 4,
      summary: "Varvet hade ett betalningsföreläggande på 195 000 kr med förfallodag den 12 oktober.",
      body: "Utdrag ur bolags- och skuldregistret visar att Skagerak Båtvarv AB stod inför omedelbar konkurs på måndagen den 12 oktober om inte förfallna leverantörsskulder betalades.",
    },
    {
      id: "vittne-marten",
      title: "Kompletterande vittnesmål · Mårten Ek (21:45-färjan)",
      kind: "vittne",
      stage: 4,
      summary: "Mårten känner igen Viktor som mannen i gul oljerock som sprang ombord 21:44 med en klirrande sjösäck.",
      body: "När Mårten Ek konfronteras med CCTV-bilden 21:38 och färjeblippen 21:44 bekräftar han att det var Viktor Nyman som hoppade ombord i sista sekunden på 21:45-färjan med en tung kanvassäck som klirrade av silver.",
    },

    // === ETAPP 5 (Beslag på Koön inför åtal) ===
    {
      id: "husrannsakan-varv",
      title: "Beslagsprotokoll · Skagerak Båtvarv AB (Koön)",
      kind: "rapport",
      stage: 5,
      summary: "Skagerakpokalen (1912), originalloggboken och passerkort #11 hittades i en sjösäck under en presenning på Koön.",
      body: "Vid husrannsakan i båthallen på Skagerak Båtvarv AB på Koön säkrades den stulna Skagerakpokalen i silver (1912), originalloggboken och regattakort #11 nedstoppade i den blöta kanvassäcken under en presenning. Samtliga tider mellan 21:24 och 21:50 stämmer på minuten mot Marstrandsfärjans tidtabell.",
      stamp: "BESLAG",
    },
  ],
  testimonies: [
    {
      id: "test-viktor-farja",
      suspectId: "viktor",
      title: "Viktors 21:15-alibi på färjan faller",
      body: "Ställd mot färjeloggen 21:44 och masten Marstrandsön Kaj 21:27/21:39 medger Viktor att han missade 21:15-färjan och stannade på Marstrandsön till 21:45.",
      timelineEventId: "tl-viktor-farja-2145",
    },
    {
      id: "test-viktor-kajbod",
      suspectId: "viktor",
      title: "Viktor tvingas erkänna kort #11 i kajboden",
      body: "Konfronterad med kvittensen från 6 oktober och passerloggen 21:24 erkänner Viktor att han gick in i kajboden för att möta Göran.",
      timelineEventId: "tl-kort-11",
    },
    {
      id: "test-viktor-pokal",
      suspectId: "viktor",
      title: "Viktor bryter ihop inför 72 000 kr-bevisen",
      body: "Inför bankutdraget på 72 000 kr från Västkustens Marinauktion HB och Görans SMS 21:04 erkänner Viktor stölden och överfallet.",
      timelineEventId: "tl-sms-2104",
    },
    {
      id: "test-helena-kafe",
      suspectId: "helena",
      title: "Helena avförs via Kajkanten och 21:30-färjan",
      body: "Kortkvittot 21:26, färjeblippen 21:29 och utpasseringen på Koön 21:35 avför Helena helt.",
    },
    {
      id: "test-marten-tjanst",
      suspectId: "marten",
      title: "Mårten avförs och pekar ut mannen i gul oljerock",
      body: "Tjänstgöringsloggen visar att Mårten var på färjan hela kvällen, och han identifierar mannen på 21:45-turen.",
    },
    {
      id: "test-lina-fastning",
      suspectId: "lina",
      title: "Lina avförs via Carlstens fästningsport 21:31",
      body: "Utpasseringen uppe vid fästningen 21:31 (9 min brant backe bort) gör det omöjligt för Lina att vara i kajboden 21:29.",
    },
    {
      id: "test-svenolof-buss",
      suspectId: "svenolof",
      title: "Sven-Olof avförs via buss 302 och Kungälv",
      body: "Bussbiljetten från Arvidsvik 21:08 och bensinkvittot i Kungälv 21:34 friar Sven-Olof helt.",
    },
  ],
  interrogations: [
    {
      id: "int-viktor-farja",
      suspectId: "viktor",
      claimId: "viktor-farja",
      evidenceIds: ["farjelogg-marstrand", "mastlogg-marstrand"],
      testimonyId: "test-viktor-farja",
      unlocksEvidenceIds: ["vittne-marten"],
      success: "Färjeloggen 21:44 och basstationen Marstrandsön Kaj krossar Viktors 21:15-alibi helt.",
    },
    {
      id: "int-viktor-kajbod",
      suspectId: "viktor",
      claimId: "viktor-kajbod",
      evidenceIds: ["passerlogg-kajbod", "kvittens-kort-11"],
      testimonyId: "test-viktor-kajbod",
      unlocksEvidenceIds: ["varvslarm-koon"],
      success: "Kvittensen på kort #11 och passerloggen 21:24 tvingar Viktor att medge att han gick in i kajboden.",
    },
    {
      id: "int-viktor-pokal",
      suspectId: "viktor",
      claimId: "viktor-pokal",
      evidenceIds: ["bankutdrag-viktor", "sms-goran-viktor"],
      testimonyId: "test-viktor-pokal",
      unlocksEvidenceIds: ["husrannsakan-varv"],
      success: "Inför de 72 000 kronorna från Västkustens Marinauktion HB och Görans SMS 21:04 faller Viktors försvar samman.",
    },
    {
      id: "int-helena-kafe",
      suspectId: "helena",
      claimId: "helena-kafe",
      evidenceIds: ["kvitto-helena", "farjelogg-marstrand"],
      testimonyId: "test-helena-kafe",
      success: "Helenas kvitto 21:26, 21:30-färjan och parkeringen på Koön 21:35 friar henne.",
    },
    {
      id: "int-marten-tjanst",
      suspectId: "marten",
      claimId: "marten-tjanst",
      evidenceIds: ["tjanstelogg-marten", "farjelogg-marstrand"],
      testimonyId: "test-marten-tjanst",
      success: "Mårten var på färjan hela kvällen och hans observation av den gula oljerocken blir avgörande.",
    },
    {
      id: "int-lina-fastning",
      suspectId: "lina",
      claimId: "lina-fastning",
      evidenceIds: ["logg-lina-fastning", "karta-marstrand"],
      testimonyId: "test-lina-fastning",
      success: "Portloggen vid Carlstens fästning 21:31 och den 9 minuter branta backen friar Lina.",
    },
    {
      id: "int-svenolof-buss",
      suspectId: "svenolof",
      claimId: "svenolof-buss",
      evidenceIds: ["kvitto-svenolof", "farjelogg-marstrand"],
      testimonyId: "test-svenolof-buss",
      success: "Buss 302 från Arvidsvik 21:08 och tankningen i Kungälv 21:34 avför Sven-Olof.",
    },
  ],
  timeline: [
    {
      id: "tl-sms-2104",
      time: "21:04",
      title: "Göran kallar Viktor till kajboden",
      detail: "Göran skickar SMS om kölfusket på båt #22 och den saknade 1912-loggboken.",
      unlockedBy: { type: "evidence", id: "sms-goran-viktor" },
    },
    {
      id: "tl-kort-11",
      time: "21:24",
      title: "Passerkort #11 öppnar kajboden",
      detail: "Skagerak Båtvarvs mätkort #11 registreras i kajbodens dörrläsare.",
      unlockedBy: { type: "evidence", id: "passerlogg-kajbod" },
    },
    {
      id: "tl-overfall-2129",
      time: "21:29",
      title: "Överfallet i kajboden",
      detail: "Görans regattaklocka krossas 21:29 och startbojens sändare slås ut.",
      unlockedBy: { type: "stage", id: "etapp-2" },
    },
    {
      id: "tl-viktor-farja-2145",
      time: "21:44",
      title: "Viktor springer ombord på 21:45-färjan",
      detail: "Efter CCTV-bilden 21:38 blippar Viktor sitt årskort 21:44 och larmar av varvet på Koön 21:50.",
      unlockedBy: { type: "testimony", id: "test-viktor-farja" },
    },
  ],
  stages: [
    {
      id: "etapp-1",
      number: 1,
      introAudioUrl: "/audio/marstrand/intro-etapp-1.mp3",
      introAudioTranscript:
        "Aktmapp fyra. Etapp ett. Kajboden i höstdimman. Under höstregattan på bilfria Marstrandsön hittas regattakommissarien Göran Sjöstrand död i mätstationens kajbod, och den historiska Skagerakpokalen från nittonhundratolv är försvunnen. Granska brottsplatsen, det krossade uret och mätloggen för att fastställa exakt när dådet skedde.",
      kind: "deduction",
      title: "Etapp 1 · Kajboden i höstdimman",
      prompt: "Vid vilket exakt klockslag skedde överfallet i mätstationens kajbod? Skriv klockslaget.",
      placeholder: "Klockslag (t.ex. 21:00)",
      answers: ["21:29", "2129", "21.29", "21:29:12"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: [],
      paths: [
        { anyEvidenceIds: ["photo-kajbod", "mätlogg-boj", "rattslakare"], minUnlockedEvidence: 3 },
      ],
      hints: [
        "Jämför mätstationens digitala strömavbrott med föremålen på brottsplatsfotot från kajboden.",
        "Zooma in nere till vänster på brottsplatsfotot — Görans krossade regattaklocka visar exakt minut.",
        "Överfallet skedde kl. 21:29.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Brottsplatsfoto · Kajboden",
          whenMissingHiddenClueIds: ["klocka-2129"],
          text: "Zooma in på brottsplatsfotot från kajboden — Görans krossade klocka ligger nere till vänster på trägolvet.",
        },
        {
          level: 2,
          focusLabel: "Regattaklockan & mätloggen",
          text: "Både klockan på golvet och startbojens avbrott i mätloggen pekar på samma minut strax före halv tio.",
        },
        {
          level: 3,
          focusLabel: "21:29",
          text: "Skriv in 21:29 för att öppna kuvert 2.",
        },
      ],
      success: "Tidpunkten 21:29 är bekräftad. Kuvert 2 öppnas.",
    },
    {
      id: "etapp-2",
      number: 2,
      introAudioUrl: "/audio/marstrand/intro-etapp-2.mp3",
      introAudioTranscript:
        "Etapp två. Färjan över Marstrandsfjorden. På bilfria Marstrandsön avslöjar personfärjans kvartstrafik och den branta backen upp till Carlstens fästning vem som talar sanning och vem som ljuger. Granska färjeloggen, kamerabilden och kortläsaren vid kajboden för att ta reda på vilket passerkort som öppnade dörren fem minuter före dådet.",
      kind: "deduction",
      title: "Etapp 2 · Färjan över Marstrandsfjorden",
      prompt: "Vilket nummer har passerkortet som öppnade kajboden kl. 21:24?",
      placeholder: "Kortnummer (t.ex. 01)",
      answers: ["11", "#11", "kort 11", "passerkort 11", "mätkort 11", "bricka 11"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: ["passerlogg-kajbod"],
      paths: [
        { evidenceIds: ["passerlogg-kajbod"], minUnlockedEvidence: 8 },
      ],
      hints: [
        "Kolla passerloggen för kajbodens kortläsare — endast ett kort utöver Görans eget användes under kvällen.",
        "Jämför loggen med kvittensen från 6 oktober som signerades av Skagerak Båtvarv AB.",
        "Det var passerkort #11 (skriv 11).",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Passerloggen",
          whenMissingEvidenceIds: ["passerlogg-kajbod"],
          text: "Öppna kajbodens passerlogg och jämför med kvittensen från Skagerak Båtvarv AB.",
        },
        {
          level: 2,
          focusLabel: "Varvets mätkort",
          text: "Klockan 21:24 öppnades dörren med Skagerak Båtvarv AB:s gäst- och mätkort.",
        },
        {
          level: 3,
          focusLabel: "#11",
          text: "Skriv in 11 för passerkort #11 så öppnas kuvert 3.",
        },
      ],
      success: "Passerkort #11 binder Skagerak Båtvarv AB till kajboden 21:24. Kuvert 3 öppnas.",
    },
    {
      id: "etapp-3",
      number: 3,
      introAudioUrl: "/audio/marstrand/intro-etapp-3.mp3",
      introAudioTranscript:
        "Etapp tre. Sabotaget i båtverkstaden. Teledata från Marstrandsön och larmloggen på Koön visar att någon ljugit om sin färjetur i dimman. Skicka verktygsfyndet och oljerocken till tekniska labbet och fastställ vilket föremål från båtverkstaden som användes som tillhygge.",
      kind: "deduction",
      title: "Etapp 3 · Sabotaget i båtverkstaden",
      prompt: "Vilket tungt verktyg från båtverkstaden användes som tillhygge enligt labbsvaret?",
      placeholder: "Verktyg (t.ex. skiftnyckel)",
      answers: ["vinschvev", "bronsvinschvev", "bronsvinschveven", "vinschveven", "vinschvev #2", "bronsvinschvev #2"],
      requiresTestimonyIds: [],
      requiresEvidenceIds: ["labb-vinschvev-resultat"],
      paths: [
        { evidenceIds: ["labb-vinschvev-resultat"], minUnlockedEvidence: 14 },
      ],
      hints: [
        "Skicka in labbbeställningen på verktyget som säkrades på Skagerak Båtvarv AB.",
        "Jämför med den tomma kroken (#2) på verktygstavlan i brottsplatsfotot från kajboden.",
        "Tillhygget var en bronsvinschvev (2,6 kg).",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Labbbeställning",
          whenMissingEvidenceIds: ["labb-vinschvev-resultat"],
          text: "Skicka verktyget från Skagerak Båtvarv till tekniska labbet och granska under tiden mastloggen.",
        },
        {
          level: 2,
          focusLabel: "3,8 cm bronsavtryck",
          text: "Rättsläkaren hittade brons och blå bottenfärg — labbsvaret B-404 binder ett 25 cm långt båtverktyg i brons.",
        },
        {
          level: 3,
          focusLabel: "Bronsvinschvev",
          text: "Skriv in vinschvev (eller bronsvinschvev) för att öppna kuvert 4.",
        },
      ],
      success: "Bronsvinschvev #2 är bekräftad med blod, bottenfärg och oljerocksfiber. Kuvert 4 öppnas.",
    },
    {
      id: "etapp-4",
      number: 4,
      introAudioUrl: "/audio/marstrand/intro-etapp-4.mp3",
      introAudioTranscript:
        "Etapp fyra. Skagerakpokalen och skulderna. Bakom den dimmiga regattakvällen döljer sig både manipulerade kölvikter och en desperat uppgörelse för att rädda ett skuldsatt båtvarv på Koön. Granska bankutdraget, mätbreven och de sista meddelandena innan ni lägger fram ert åtal.",
      kind: "deduction",
      title: "Etapp 4 · Skagerakpokalen och skulderna",
      prompt: "Hur stort belopp i kronor betalades ut från Västkustens Marinauktion HB för pokalen och 1912-loggboken?",
      placeholder: "Belopp i kr (t.ex. 50 000)",
      answers: ["72 000", "72000", "72 000 kr", "72000 kr", "sjuttiotvå tusen"],
      requiresTestimonyIds: ["test-viktor-farja"],
      requiresEvidenceIds: ["bankutdrag-viktor"],
      paths: [
        { testimonyIds: ["test-viktor-farja"], evidenceIds: ["bankutdrag-viktor"] },
        { evidenceIds: ["bankutdrag-viktor", "sms-viktor-auktion"] },
      ],
      hints: [
        "Lägg ihop de två överföringarna från Västkustens Marinauktion HB på Skagerak Båtvarvs bankutdrag.",
        "Totalbeloppet står också på det beslagtagna kontraktsutkastet och i meddelandetråden från 8 oktober.",
        "Summan var 72 000 kr (40 000 + 32 000 kr).",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Bankutdrag & kontraktsutkast",
          whenMissingEvidenceIds: ["bankutdrag-viktor"],
          text: "Granska Skagerak Båtvarvs bankutdrag och bilagan med kontraktsutkastet.",
        },
        {
          level: 2,
          focusLabel: "Två delbetalningar",
          text: "Addera 40 000 kr (28 sep) och 32 000 kr (7 okt) från Västkustens Marinauktion HB.",
        },
        {
          level: 3,
          focusLabel: "72 000 kr",
          text: "Skriv in 72 000 för att gå vidare till åtalet.",
        },
      ],
      success: "Motivet är helt klarlagt: 72 000 kr för 1912-pokalen och loggboken samt mörkat kölfusk. Dags för åtal.",
    },
    {
      id: "etapp-5",
      number: 5,
      introAudioUrl: "/audio/marstrand/intro-etapp-5.mp3",
      introAudioTranscript:
        "Etapp fem. Åtalet. Dimman över Marstrandsfjorden har skingrats. Nu ska ni sammanfatta ert åtal i sex punkter — gärningsperson, motiv, tillhygge, brottsplats, tidsfönster och de avgörande bevisen. Samla gruppen och lägg fram er slutplädering.",
      kind: "accusation",
      title: "Etapp 5 · Väck åtal",
      prompt: "Sammanställ åtalet i sex punkter: gärningsperson, motiv, tillhygge, brottsplats, tidsfönster och avgörande bevis.",
      requiresTestimonyIds: ["test-viktor-pokal"],
      requiresEvidenceIds: ["husrannsakan-varv"],
      paths: [
        { testimonyIds: ["test-viktor-pokal"], evidenceIds: ["labb-vinschvev-resultat", "farjelogg-marstrand"] },
        { evidenceIds: ["husrannsakan-varv", "labb-vinschvev-resultat"] },
      ],
      hints: [
        "Konfrontera Viktor om pokalen med bankutdraget och Görans SMS 21:04 om ni ännu saknar beslaget på Koön.",
        "Bind ihop Viktor Nyman med 72 000 kr + kölfusk, bronsvinschveven, kajboden på Marstrandsön och 21:29.",
        "Peka ut de starkaste tekniska bevisen: färjeloggen 21:44, kort #11, mastloggen, labbsvaret på vinschveven och beslaget på Koön.",
      ],
      stageHints: [
        {
          level: 1,
          focusLabel: "Slutförhör",
          whenMissingTestimonyIds: ["test-viktor-pokal"],
          text: "Konfrontera Viktor Nyman med bankutdraget (72 000 kr) och Görans SMS från kl. 21:04.",
        },
        {
          level: 2,
          focusLabel: "Sex åtalspunkter",
          text: "Gärningsperson: Viktor Nyman. Motiv: dölja kölfusk och 72 000 kr för 1912-pokalen. Tillhygge: bronsvinschvev. Plats: kajboden på Marstrandsön. Tid: 21:29.",
        },
        {
          level: 3,
          focusLabel: "Avgörande bevis",
          text: "Välj färjeloggen (21:44), mastloggen (Marstrandsön Kaj), passerkort #11, labbsvaret på bronsvinschveven och beslaget på Koön.",
        },
      ],
      success: "Åtalet håller i domstol. Fallet över Marstrandsfjorden är löst!",
    },
  ],
  solution: {
    culpritId: "viktor",
    culpritName: "Viktor Nyman",
    motiveId: "motive-viktor-72000",
    decisiveId: "decisive-marstrand-tech",
    brokenAlibi: "Viktor påstod att han tog 21:15-färjan till Koön, men färjeloggen 21:44, masten Marstrandsön Kaj 21:27/21:39 och varvslarmet 21:50 krossar alibit.",
    motive: "Dölja den manipulerade kölvikten på båt #22 och leverera den sålda Skagerakpokalen (1912) & loggboken för 72 000 kr till Västkustens Marinauktion HB.",
    decisive: "Färjeloggen (blipp 21:44), mastloggen Marstrandsön Kaj, kort #11 kl. 21:24, labbsvaret på bronsvinschveven och beslaget i båthallen på Koön.",
    summary:
      "Viktor Nyman stod inför konkurs på Skagerak Båtvarv AB och hade tagit emot 72 000 kr från Västkustens Marinauktion HB för 1912-pokalen och originalloggboken, samtidigt som han fuskat med kölvikten på båt #22. När Göran Sjöstrand kallade honom till kajboden 21:20 använde Viktor mätkort #11 kl. 21:24, slog ner Göran med bronsvinschvev #2 kl. 21:29, packade pokalen i en sjösäck och sprang till 21:45-färjan mot Koön.",
    reveal: [
      "Göran Sjöstrand skickade SMS 21:04 och konfronterade Viktor om kölfusket på båt #22 och 1912-loggboken.",
      "Viktor hoppade över 21:15-färjan och öppnade kajboden med sitt utkvitterade kort #11 kl. 21:24.",
      "Klockan 21:29 slog han ner Göran med bronsvinschvev #2 (2,6 kg), krossade hans regattaklocka och tog pokalen & loggboken.",
      "Klockan 21:38 fångades han i gul oljerock på hamnkameran, slet upp en reva på kajpollaren och blippade ombord på 21:45-färjan kl. 21:44.",
      "Varvslarmet på Koön 21:50, labbsvaret B-404 och beslaget under presenningen binder honom helt.",
    ],
    motives: [
      { id: "motive-viktor-72000", label: "Dölja kölfusk på båt #22 och leverera 1912-pokalen & loggboken för 72 000 kr för att rädda båtvarvet" },
      { id: "motive-helena-regel", label: "Ilska över handikappregeln under regattamiddagen" },
      { id: "motive-lina-forskning", label: "Stjäla originalloggboken till en bok om bohuslänsk segling" },
      { id: "motive-svenolof-budget", label: "Tvist om budgeten för nya GPS-startbojar" },
    ],
    decisiveOptions: [
      { id: "decisive-marstrand-tech", label: "Färjeloggen 21:44, mastloggen Marstrandsön Kaj, kort #11, labbsvaret på vinschveven & beslaget på Koön" },
      { id: "decisive-helena-brak", label: "Helena bråkade med Göran vid Societetshuset kl. 20:50" },
      { id: "decisive-lina-intresse", label: "Lina ville läsa 1912-loggboken och var på ön under kvällen" },
      { id: "decisive-marten-nyckel", label: "Mårten jobbade på färjan och kände till hamnen" },
    ],
    prosecution: {
      culprit: ["viktor", "viktor nyman", "nyman"],
      motive: ["72 000", "72000", "konkurs", "köl", "kölvikt", "pokal", "marinauktion", "skuld"],
      weapon: ["vinschvev", "bronsvinschvev", "brons", "vev"],
      scene: ["kajboden", "mätstationen", "marstrandsön", "hamnpromenaden"],
      window: ["21:29", "2129", "21.29", "21:24", "21:30"],
      evidenceIds: ["farjelogg-marstrand", "passerlogg-kajbod", "mastlogg-marstrand", "labb-vinschvev-resultat", "husrannsakan-varv"],
    },
    resolution: {
      introText: "Åklagaren prövar ert åtal punkt för punkt mot färjetidtabellen och spåren över Marstrandsfjorden.",
      culprit: {
        correctLabel: "Viktor Nyman (varvschef, Skagerak Båtvarv AB)",
        explanation:
          "Viktor hävdade att han tog 21:15-färjan till Koön, men kort #11 i kajboden 21:24, masten Marstrandsön Kaj 21:27/21:39, färjeblippen 21:44 och varvslarmet på Koön 21:50 krossar alibit.",
      },
      motive: {
        correctLabel: "Rädda det skuldsatta båtvarvet via 72 000 kr-försäljning av 1912-pokalen samt dölja kölfusk",
        explanation:
          "Skagerak Båtvarv AB stod inför konkurs och Viktor hade redan tagit emot 72 000 kr (40 000 + 32 000 kr) från Västkustens Marinauktion HB. När Göran avslöjade både kölfusket på båt #22 och den saknade loggboken 21:04 slog Viktor till.",
      },
      weapon: {
        correctLabel: "Bronsvinschvev #2 (2,6 kg, 25 cm)",
        explanation:
          "Labbsvar B-404 påvisade Görans blod, mörkblå epoxi-bottenfärg från Skagerak Båtvarvs slip och gul oljerocksfiber på vinschveven — med exakt 3,8 cm bredd mot obduktionen.",
      },
      scene: {
        correctLabel: "Mätstationens kajbod på Marstrandsön",
        explanation:
          "Överfallet skedde inne i kajboden vid södra hamnpromenaden, där Görans regattaklocka krossades och startbojens mottagare slogs ut.",
      },
      window: {
        correctLabel: "Klockan 21:29 (21:24–21:38)",
        explanation:
          "Regattaklockan stannade och mätloggen bröts exakt kl. 21:29, mitt mellan passerkort #11 kl. 21:24 och hamnkameran CAM-03 kl. 21:38.",
      },
      evidence: {
        correctLabel: "Färjelogg (21:44), mastlogg (Marstrandsön Kaj), kort #11, labbsvar på vinschveven & beslaget på Koön",
        explanation:
          "Tidtabellen över det 150 meter breda sundet och de tekniska spåren binder Viktor samtidigt som Helena (21:30-färjan), Lina (Carlstens fästning 21:31), Mårten (i tjänst) och Sven-Olof (buss 302 kl. 21:08) frias helt.",
      },
      epilogue:
        "Skagerakpokalen från 1912 och originalloggboken är återbördad till Marstrandsön. Viktor Nyman binds till mordet på Göran Sjöstrand kl. 21:29 och aktmapp 04 kan läggas till handlingarna.",
      audioUrl: "/audio/marstrand/marstrand-upplosning.mp3",
      audioTranscript:
        "Utredningen över Marstrandsfjorden är avslutad. Höstdimman lördagen den tionde oktober kunde inte dölja spåren på bilfria Marstrandsön. Klockan tjugoett tjugonio krossades regattakommissarien Göran Sjöstrands vattentäta klocka av ett dödande slag med en tung bronsvinschvev inne i mätstationens kajbod. Bakom dådet stod varvschefen Viktor Nyman på Skagerak Båtvarv på Koön. För att rädda sitt konkursmässiga varv hade han tagit emot sjuttiotvå tusen kronor från Västkustens Marinauktion för att smuggla ut den historiska Skagerakpokalen från nittonhundratolv och originalloggboken, samtidigt som han fuskat med kölvikten på båt nummer tjugotvå. När Göran avslöjade allt i ett SMS klockan tjugoett noll fyra hoppade Viktor över kvart-över-nio-färjan, öppnade kajboden med sitt mätkort nummer elva klockan tjugoett tjugofyra och slog till fem minuter senare. Klockan tjugoett trettioåtta fångades hans gula oljerock på hamnkameran med sjösäcken, en tygflik fastnade på kajpollaren, och först klockan tjugoett fyrtiofyra blippade han ombord på tjugoett fyrtiofem-färjan till Koön — tätt följt av varvslarmet klockan tjugoett femtio. Helena Fors, Mårten Ek, Lina Holm och Sven-Olof Rydberg kunde samtliga avföras mot färjetidtabellen och gångavstånden på Marstrandsön. Rättvisan är skipad, och aktmapp fyra kan läggas till handlingarna.",
    },
  },
  missFeedback:
    "Det påståendet rubbas inte av den kombinationen. Välj rätt utsaga och lägg fram de dokument som faktiskt motbevisar den.",
  cooldownFeedback: "Inga fler kommentarer — resten tar vi med min advokat.",
  catalog: {
    status: "upcoming",
    publicationStatus: "upcoming",
    locationLabel: "Marstrandsön & Koön, Bohuslän",
    durationLabel: "90–150 minuter",
    playersLabel: "1–4 mobiler + valfri TV",
    priceOre: 12900,
    currency: "sek",
    teaser:
      "I tät oktoberdimma på bilfria Marstrandsön hittas regattakommissarien död i mätstationens kajbod — och Skagerakpokalen från 1912 är borta. Pröva fem alibin mot personfärjans kvartstrafik över Marstrandsfjorden, hamnkameror och tekniska spår.",
    highlights: [
      "Engångsköp 129 kr — inget abonnemang",
      "1–4 mobiler spelar tillsammans i realtid",
      "Valfri stor utredningstavla på TV eller dator",
      "Spelkoden gäller i 7 dagar från att ni startar",
    ],
    badge: "Aktmapp 04",
    accentColor: "#1f475c",
    giftPlaceholder: "God jul! Samla vännerna och lös mysteriet i dimman över Marstrandsfjorden.",
  },
};
