import type { CaseMapLocation, CaseMapRoute, CaseMapSpec, CaseMapWaterLabel } from "./types";

export interface VisibleCaseMap {
  regionLabel: string;
  waterPaths: string[];
  contourPaths: string[];
  waterLabels: CaseMapWaterLabel[];
  locations: CaseMapLocation[];
  routes: CaseMapRoute[];
  totalLocations: number;
  hiddenLocationsCount: number;
}

/**
 * Faktakollade, stiliserade områdeskartor (SVG 0..1000 x 0..560) för samtliga 13 fall.
 * Känsliga platser (kameror, mobilmaster, gömställen/beslag) är låsta bakom unlockEvidenceIds
 * så att inga spoilers visas förrän spelarna faktiskt hittat motsvarande bevis.
 */
export const CASE_MAPS: Record<string, CaseMapSpec> = {
  "grisslehamn-pilot": {
    regionLabel: "Grisslehamn & Roslagen · Väddö",
    waterPaths: [
      // Ålands hav (öster)
      "M 640 0 C 660 95, 625 185, 675 265 C 710 320, 670 430, 695 560 L 1000 560 L 1000 0 Z",
      // Grisslehamns inre vik & marinan
      "M 515 245 C 555 215, 625 225, 675 265 C 655 320, 585 335, 530 305 Z",
    ],
    contourPaths: [
      // Väg 283 & 76 mot Älmsta och Norrtälje
      "M 110 470 Q 250 405, 345 350 T 560 285",
      // Väddö kanal-markering
      "M 315 290 C 335 350, 320 420, 335 510",
    ],
    waterLabels: [
      { text: "ÅLANDS HAV", x: 855, y: 180 },
      { text: "Väddö kanal", x: 280, y: 455, rotate: -78 },
    ],
    locations: [
      {
        id: "sodra-piren",
        label: "Södra piren",
        sublabel: "Fyndplats · kl. 21:42",
        kind: "crime",
        x: 650,
        y: 285,
      },
      {
        id: "farjelaget",
        label: "Grisslehamns färjeläge",
        sublabel: "M/S Väddöfjord · Eckeröleden",
        kind: "ferry",
        x: 635,
        y: 195,
      },
      {
        id: "hamnkontoret",
        label: "Hamnkontoret & kiosken",
        sublabel: "Larm på 21:24 · kaffe 21:36",
        kind: "camera",
        x: 545,
        y: 235,
        unlockEvidenceIds: ["cctv-kiosk", "larmlogg"],
      },
      {
        id: "marinan-b14",
        label: "Grisslehamns marina · B-14",
        sublabel: "Struken kajplats · SE-Ö 418",
        kind: "hideout",
        x: 585,
        y: 345,
        unlockEvidenceIds: ["kajplatser", "foto"],
      },
      {
        id: "mast-hamn",
        label: "Mobilmast Grisslehamn hamn",
        sublabel: "Uppkoppling 21:41–21:49",
        kind: "mast",
        x: 495,
        y: 155,
        unlockEvidenceIds: ["telefonlista"],
      },
      {
        id: "almsta-varv",
        label: "Älmsta · Väddö Varv",
        sublabel: "Verkstadskamera 21:20–21:51",
        kind: "camera",
        x: 350,
        y: 355,
        unlockEvidenceIds: ["varvstampling"],
      },
      {
        id: "norrtalje",
        label: "Norrtälje centrum",
        sublabel: "Vernissage & middagsnota",
        kind: "landmark",
        x: 135,
        y: 465,
        unlockEvidenceIds: ["vernissage", "middagsnota"],
      },
    ],
    routes: [
      {
        id: "r-pir-farja",
        from: "sodra-piren",
        to: "farjelaget",
        distanceLabel: "ca 50 m",
        timeLabel: "1 min",
        mode: "walk",
      },
      {
        id: "r-pir-kontor",
        from: "hamnkontoret",
        to: "sodra-piren",
        distanceLabel: "ca 120 m",
        timeLabel: "2 min",
        mode: "walk",
        unlockEvidenceIds: ["larmlogg"],
      },
      {
        id: "r-pir-almsta",
        from: "almsta-varv",
        to: "sodra-piren",
        distanceLabel: "Väg 283",
        timeLabel: "ca 15 min",
        mode: "car",
        unlockEvidenceIds: ["varvstampling"],
      },
      {
        id: "r-almsta-norrtalje",
        from: "norrtalje",
        to: "almsta-varv",
        distanceLabel: "Väg 76 / 283",
        timeLabel: "ca 30 min (45 min t. Grisslehamn)",
        mode: "car",
        unlockEvidenceIds: ["vernissage", "middagsnota"],
      },
    ],
  },

  "siljan-langbryggan": {
    regionLabel: "Rättvik & Siljan · Dalarna",
    waterPaths: [
      // Siljan (väster och söder om Rättvik)
      "M 0 95 C 145 120, 260 110, 390 175 C 510 235, 575 305, 515 415 C 460 515, 290 545, 0 560 Z",
    ],
    contourPaths: [
      // Riksväg 70 längs östra stranden (Mora – Rättvik – Tällberg – Leksand)
      "M 210 55 Q 430 135, 650 225 T 735 375 T 675 505",
      // Långbryggan (628 m rakt ut i Siljan)
      "M 645 235 L 415 280",
    ],
    waterLabels: [
      { text: "SILJAN", x: 255, y: 345 },
    ],
    locations: [
      {
        id: "langbryggan",
        label: "Långbryggans ångbåtskaj",
        sublabel: "628 m ut i Siljan · kl. 21:38",
        kind: "crime",
        x: 415,
        y: 280,
      },
      {
        id: "strandpromenaden",
        label: "Strandpromenaden · Rättvik",
        sublabel: "Övervakningskamera 21:29",
        kind: "camera",
        x: 645,
        y: 235,
        unlockEvidenceIds: ["photo-cctv"],
      },
      {
        id: "siljans-bathus",
        label: "Siljans Båthus",
        sublabel: "Passerlogg bricka #04 · 21:26",
        kind: "hideout",
        x: 590,
        y: 305,
        unlockEvidenceIds: ["passerlogg-bathus", "photo-bathus"],
      },
      {
        id: "ateljen-rattvik",
        label: "Dalabild Restaurering",
        sublabel: "Larm på 20:55 · Rättvik",
        kind: "landmark",
        x: 745,
        y: 205,
        unlockEvidenceIds: ["atelje-larm"],
      },
      {
        id: "mast-rattvik",
        label: "Mast Rättvik Strand",
        sublabel: "Uppkoppling 21:36 & 21:41",
        kind: "mast",
        x: 695,
        y: 140,
        unlockEvidenceIds: ["mastlogg-siljan"],
      },
      {
        id: "mora",
        label: "Mora",
        sublabel: "Kortkvitto kl. 21:43",
        kind: "landmark",
        x: 225,
        y: 80,
        unlockEvidenceIds: ["kvitto-klas"],
      },
      {
        id: "tallberg",
        label: "Tällberg",
        sublabel: "Vägkamerabild kl. 21:18",
        kind: "camera",
        x: 730,
        y: 380,
        unlockEvidenceIds: ["kvitto-torsten"],
      },
      {
        id: "leksand",
        label: "Leksand",
        sublabel: "Kulturhus & kvitton 21:36–21:44",
        kind: "landmark",
        x: 655,
        y: 495,
        unlockEvidenceIds: ["kvitto-malin", "kvitto-torsten"],
      },
    ],
    routes: [
      {
        id: "r-bryggan",
        from: "strandpromenaden",
        to: "langbryggan",
        distanceLabel: "628 m",
        timeLabel: "7–8 min gång",
        mode: "walk",
        unlockEvidenceIds: ["photo-cctv"],
      },
      {
        id: "r-rattvik-mora",
        from: "strandpromenaden",
        to: "mora",
        distanceLabel: "38 km",
        timeLabel: "ca 33 min",
        mode: "car",
        unlockEvidenceIds: ["kvitto-klas"],
      },
      {
        id: "r-rattvik-tallberg",
        from: "strandpromenaden",
        to: "tallberg",
        distanceLabel: "12 km",
        timeLabel: "ca 13 min",
        mode: "car",
        unlockEvidenceIds: ["kvitto-torsten"],
      },
      {
        id: "r-tallberg-leksand",
        from: "tallberg",
        to: "leksand",
        distanceLabel: "11 km",
        timeLabel: "ca 15 min",
        mode: "car",
        unlockEvidenceIds: ["kvitto-torsten"],
      },
    ],
  },

  "smakprov-vaxholm": {
    regionLabel: "Söderhamnen & Vaxholmsleden · Stockholms skärgård",
    waterPaths: [
      // Kodjupet & sundet mellan Vaxön, Kastellet och Rindö
      "M 0 320 C 190 295, 390 285, 580 310 C 745 330, 880 300, 1000 280 L 1000 560 L 0 560 Z",
      // Kastellholmen som ö i sundet (utskuren via separat kontur)
    ],
    contourPaths: [
      // Kajlinje Söderhamnen
      "M 90 295 Q 350 278, 620 295",
      // Bilfärjeleden Vaxholm – Rindö
      "M 565 295 L 785 430",
      // Turbåt till Vaxholms Kastell
      "M 340 295 L 460 445",
    ],
    waterLabels: [
      { text: "KODJUPET · VAXHOLMSLEDEN", x: 205, y: 495 },
    ],
    locations: [
      {
        id: "kajmagasin-4",
        label: "Kajmagasin 4 · Söderhamnen",
        sublabel: "Brottsplats · 19:20–19:35",
        kind: "crime",
        x: 280,
        y: 265,
      },
      {
        id: "radhustorget",
        label: "Rådhustorget & bageriet",
        sublabel: "Kvitto 19:02 · 3 min till kajen",
        kind: "landmark",
        x: 375,
        y: 145,
      },
      {
        id: "farjelaget-vaxholm",
        label: "Vaxholmsleden · Färjeläget",
        sublabel: "Bilfärja 19:40 mot Rindö",
        kind: "ferry",
        x: 565,
        y: 270,
      },
      {
        id: "kastellet",
        label: "Vaxholms Kastell",
        sublabel: "Turbåt kajplats 7",
        kind: "ferry",
        x: 465,
        y: 445,
      },
      {
        id: "rindo-hamn",
        label: "Rindö färjeläge · Kombi KAX 418",
        sublabel: "Husrannsakan & vaxspår",
        kind: "hideout",
        x: 795,
        y: 430,
        unlockEvidenceIds: ["ev-10"],
      },
    ],
    routes: [
      {
        id: "r-magasin-torget",
        from: "kajmagasin-4",
        to: "radhustorget",
        distanceLabel: "ca 240 m",
        timeLabel: "3 min gång",
        mode: "walk",
      },
      {
        id: "r-magasin-farja",
        from: "kajmagasin-4",
        to: "farjelaget-vaxholm",
        distanceLabel: "ca 350 m",
        timeLabel: "4 min gång",
        mode: "walk",
      },
      {
        id: "r-vaxholm-rindo",
        from: "farjelaget-vaxholm",
        to: "rindo-hamn",
        distanceLabel: "Vaxholmsleden",
        timeLabel: "ca 12 min färja",
        mode: "ferry",
        unlockEvidenceIds: ["ev-10"],
      },
      {
        id: "r-magasin-kastellet",
        from: "kajmagasin-4",
        to: "kastellet",
        distanceLabel: "Kajplats 7",
        timeLabel: "ca 5 min båt",
        mode: "ferry",
      },
    ],
  },

  "visby-ringmur": {
    regionLabel: "Visby innerstad · Innanför ringmuren, Gotland",
    waterPaths: [
      // Östersjön & Visby hamn (väster)
      "M 0 0 L 295 0 C 260 120, 230 230, 255 340 C 275 430, 240 500, 220 560 L 0 560 Z",
    ],
    contourPaths: [
      // Visby ringmur (3,4 km båge runt innerstaden)
      "M 285 75 C 470 55, 760 115, 815 265 C 845 365, 725 480, 310 500",
      // S:t Hansgatan
      "M 435 150 Q 470 265, 455 385",
    ],
    waterLabels: [
      { text: "ÖSTERSJÖN", x: 115, y: 245, rotate: -90 },
    ],
    locations: [
      {
        id: "stora-torget",
        label: "Valvkammaren · Stora Torget",
        sublabel: "Brottsplats · kl. 21:14",
        kind: "crime",
        x: 525,
        y: 265,
      },
      {
        id: "st-hansgatan-cctv",
        label: "Grändkamera · S:t Hansgatan",
        sublabel: "Mörk kappa fångad kl. 21:19",
        kind: "camera",
        x: 455,
        y: 330,
        unlockEvidenceIds: ["photo-cctv"],
      },
      {
        id: "almedalen",
        label: "Almedalen & gästhamnen",
        sublabel: "380–440 m från Stora Torget",
        kind: "landmark",
        x: 330,
        y: 295,
      },
      {
        id: "osterport",
        label: "Österport",
        sublabel: "350 m österut · 5 min",
        kind: "landmark",
        x: 735,
        y: 270,
      },
      {
        id: "norderport",
        label: "Pensionat Norderport · Rum 4",
        sublabel: "Beslag & gästbok",
        kind: "hideout",
        x: 565,
        y: 105,
        unlockEvidenceIds: ["pensionat-logg", "husrannsakan-rum4"],
      },
      {
        id: "mast-innerstad",
        label: "Mast Visby Innerstad Öst",
        sublabel: "Basstationslogg 21:08–21:22",
        kind: "mast",
        x: 685,
        y: 185,
        unlockEvidenceIds: ["mastlogg-visby"],
      },
      {
        id: "farjeterminal",
        label: "Visby färjeterminal",
        sublabel: "M/S Gutavåg · ombord 21:06",
        kind: "ferry",
        x: 275,
        y: 475,
        unlockEvidenceIds: ["farjelogg-oskar"],
      },
    ],
    routes: [
      {
        id: "r-torg-almedalen",
        from: "stora-torget",
        to: "almedalen",
        distanceLabel: "ca 380 m",
        timeLabel: "5 min",
        mode: "walk",
      },
      {
        id: "r-torg-osterport",
        from: "stora-torget",
        to: "osterport",
        distanceLabel: "ca 350 m",
        timeLabel: "5 min",
        mode: "walk",
      },
      {
        id: "r-torg-norderport",
        from: "stora-torget",
        to: "norderport",
        distanceLabel: "ca 680 m",
        timeLabel: "9 min",
        mode: "walk",
        unlockEvidenceIds: ["pensionat-logg", "husrannsakan-rum4"],
      },
      {
        id: "r-torg-farja",
        from: "stora-torget",
        to: "farjeterminal",
        distanceLabel: "ca 1 300 m",
        timeLabel: "16 min",
        mode: "walk",
        unlockEvidenceIds: ["farjelogg-oskar"],
      },
    ],
  },

  "marstrand-fastning": {
    regionLabel: "Marstrandsön & Koön · Bohuslän",
    waterPaths: [
      // Marstrandsfjorden & sundet mellan Marstrandsön (vänster) och Koön (höger)
      "M 0 0 L 1000 0 L 1000 560 L 0 560 Z",
    ],
    contourPaths: [
      // Stiliserade ökonturer: Marstrandsön (vänster) och Koön (höger)
      "M 110 110 C 210 65, 395 85, 455 185 C 485 280, 460 415, 375 470 C 245 505, 115 445, 90 310 C 75 220, 80 140, 110 110 Z",
      "M 620 70 C 760 60, 915 100, 945 245 C 960 390, 895 495, 745 510 C 640 490, 600 375, 610 250 C 612 170, 595 100, 620 70 Z",
    ],
    waterLabels: [
      { text: "MARSTRANDSFJORDEN", x: 535, y: 120, rotate: 90 },
    ],
    locations: [
      {
        id: "kajboden",
        label: "Mätstationens kajbod",
        sublabel: "Brottsplats · kl. 21:29",
        kind: "crime",
        x: 425,
        y: 385,
      },
      {
        id: "farjelage-on",
        label: "Marstrandsöns färjeläge",
        sublabel: "21:45-färjan · bilfri ö",
        kind: "ferry",
        x: 455,
        y: 265,
      },
      {
        id: "societetshuset",
        label: "Societetshuset · Norra kajen",
        sublabel: "Regattamiddag · 280 m",
        kind: "landmark",
        x: 410,
        y: 165,
      },
      {
        id: "carlstens-fastning",
        label: "Carlstens fästning",
        sublabel: "Brant backe · 650 m",
        kind: "landmark",
        x: 225,
        y: 245,
      },
      {
        id: "hamnpromenaden-cctv",
        label: "Kamera · Södra hamnpromenaden",
        sublabel: "Skepparkavaj fångad kl. 21:38",
        kind: "camera",
        x: 440,
        y: 330,
        unlockEvidenceIds: ["photo-cctv"],
      },
      {
        id: "farjelage-koon",
        label: "Koön färjeläge & Arvidsvik",
        sublabel: "Fastland & busshållplats",
        kind: "ferry",
        x: 635,
        y: 265,
      },
      {
        id: "mast-marstrand",
        label: "Mobilmast Marstrand",
        sublabel: "Sektor Marstrandsön / Koön",
        kind: "mast",
        x: 735,
        y: 170,
        unlockEvidenceIds: ["mastlogg-marstrand"],
      },
      {
        id: "varvet-koon",
        label: "Varvshallen · Koön",
        sublabel: "Larm & husrannsakan",
        kind: "hideout",
        x: 810,
        y: 385,
        unlockEvidenceIds: ["varvslarm-koon", "husrannsakan-varv"],
      },
    ],
    routes: [
      {
        id: "r-sundet",
        from: "farjelage-on",
        to: "farjelage-koon",
        distanceLabel: "100–150 m",
        timeLabel: "2 min färja",
        mode: "ferry",
      },
      {
        id: "r-farja-kajbod",
        from: "farjelage-on",
        to: "kajboden",
        distanceLabel: "ca 220 m",
        timeLabel: "3 min",
        mode: "walk",
      },
      {
        id: "r-farja-societet",
        from: "farjelage-on",
        to: "societetshuset",
        distanceLabel: "ca 280 m",
        timeLabel: "3–4 min",
        mode: "walk",
      },
      {
        id: "r-farja-fastning",
        from: "farjelage-on",
        to: "carlstens-fastning",
        distanceLabel: "ca 650 m",
        timeLabel: "9 min upp / 7 min ned",
        mode: "walk",
      },
    ],
  },

  "abisko-fjallstation": {
    regionLabel: "Abisko, Abiskojåkka & Torneträsk · Lappland",
    waterPaths: [
      // Torneträsk (norr)
      "M 0 0 L 1000 0 L 1000 160 C 820 140, 620 185, 420 155 C 240 130, 120 175, 0 150 Z",
      // Abiskojåkka rinner ner i Torneträsk
      "M 365 560 C 375 430, 415 330, 405 155 L 435 155 C 445 330, 405 430, 395 560 Z",
    ],
    contourPaths: [
      // E10 & Malmbanan (Björkliden – Abisko – Abisko Östra – Kiruna)
      "M 60 285 Q 320 265, 535 280 T 940 315",
      // Linbana upp mot Nuolja
      "M 315 340 L 220 475",
    ],
    waterLabels: [
      { text: "TORNETRÄSK", x: 540, y: 78 },
      { text: "Abiskojåkka", x: 365, y: 450, rotate: -82 },
    ],
    locations: [
      {
        id: "glaciologiannexet",
        label: "Glaciologiannexet · Frysrummet",
        sublabel: "Brottsplats · Abisko Turiststation",
        kind: "crime",
        x: 495,
        y: 285,
      },
      {
        id: "skidskap-14",
        label: "Huvudbyggnaden · Skidskåp #14",
        sublabel: "120 m · beslag & passerlogg",
        kind: "hideout",
        x: 565,
        y: 235,
        unlockEvidenceIds: ["passerlogg-skidbod", "beslag-skap-14"],
      },
      {
        id: "strandstugan",
        label: "Torneträsks strandstuga",
        sublabel: "500 m norrut · 7 min gång",
        kind: "landmark",
        x: 525,
        y: 165,
      },
      {
        id: "nuolja-dalstation",
        label: "Nuoljas dalstation",
        sublabel: "Linbana · 650 m västerut",
        kind: "landmark",
        x: 315,
        y: 340,
      },
      {
        id: "abisko-ostra",
        label: "Abisko Östra · Fjällkaféet",
        sublabel: "2,0 km · 4 min skoter",
        kind: "camera",
        x: 785,
        y: 300,
        unlockEvidenceIds: ["photo-cctv", "skoterlogg-henrik"],
      },
      {
        id: "mast-abisko",
        label: "Mobilmast Abisko",
        sublabel: "Basstationslogg fjällstationen",
        kind: "mast",
        x: 685,
        y: 190,
        unlockEvidenceIds: ["mastlogg-abisko"],
      },
      {
        id: "bjorkliden",
        label: "Björkliden (E10 väst)",
        sublabel: "10 km · snödrev",
        kind: "landmark",
        x: 115,
        y: 275,
        unlockEvidenceIds: ["e10-torbjorn-bjorkliden"],
      },
    ],
    routes: [
      {
        id: "r-annex-huvud",
        from: "glaciologiannexet",
        to: "skidskap-14",
        distanceLabel: "120 m",
        timeLabel: "2 min gång",
        mode: "walk",
        unlockEvidenceIds: ["passerlogg-skidbod", "beslag-skap-14"],
      },
      {
        id: "r-annex-strand",
        from: "glaciologiannexet",
        to: "strandstugan",
        distanceLabel: "500 m",
        timeLabel: "7 min gång",
        mode: "walk",
      },
      {
        id: "r-annex-nuolja",
        from: "glaciologiannexet",
        to: "nuolja-dalstation",
        distanceLabel: "650 m",
        timeLabel: "9 min gång",
        mode: "walk",
      },
      {
        id: "r-annex-ostra",
        from: "glaciologiannexet",
        to: "abisko-ostra",
        distanceLabel: "2,0 km",
        timeLabel: "4 min skoter / 22 min gång",
        mode: "cablecar",
        unlockEvidenceIds: ["photo-cctv", "skoterlogg-henrik"],
      },
      {
        id: "r-abisko-bjorkliden",
        from: "glaciologiannexet",
        to: "bjorkliden",
        distanceLabel: "10 km E10",
        timeLabel: "10 min bil",
        mode: "car",
        unlockEvidenceIds: ["e10-torbjorn-bjorkliden"],
      },
    ],
  },

  "kalmar-slottssund": {
    regionLabel: "Kalmar, Kalmarsund & Ölandsbron · Småland / Öland",
    waterPaths: [
      // Kalmarsund mellan fastlandet (vänster) och Öland (höger)
      "M 495 0 C 520 140, 485 280, 445 410 C 420 480, 430 530, 440 560 L 820 560 C 805 415, 815 245, 845 0 Z",
    ],
    contourPaths: [
      // Ölandsbron (6 072 m över Kalmarsund)
      "M 485 165 L 825 220",
      // Länsväg 137 / infart Svinö – Kalmar
      "M 275 375 Q 375 265, 485 165",
    ],
    waterLabels: [
      { text: "KALMARSUND", x: 650, y: 390, rotate: -78 },
    ],
    locations: [
      {
        id: "arkivhuset",
        label: "Arkivhuset · Slottsparken",
        sublabel: "Brottsplats · kl. 21:06",
        kind: "crime",
        x: 245,
        y: 425,
      },
      {
        id: "kalmar-slott",
        label: "Kalmar Slott",
        sublabel: "150 m · 2 min promenad",
        kind: "landmark",
        x: 340,
        y: 455,
      },
      {
        id: "kalmar-c",
        label: "Kalmar C · Box #22",
        sublabel: "Kamera 21:14 & beslag",
        kind: "hideout",
        x: 325,
        y: 330,
        unlockEvidenceIds: ["bistro-karin-kalmarc", "beslag-box-22", "kamera-kalmarc-2114"],
      },
      {
        id: "kvarnholmen",
        label: "Kvarnholmen & Gästhamnen",
        sublabel: "900 m · 11 min promenad",
        kind: "landmark",
        x: 415,
        y: 350,
        unlockEvidenceIds: ["kvitto-hotell-kvarnholmen", "hamnlogg-johan"],
      },
      {
        id: "svino-kamera",
        label: "Brofästet Svinö · Ölandsbron",
        sublabel: "Trafikkamera kl. 21:19",
        kind: "camera",
        x: 490,
        y: 165,
        unlockEvidenceIds: ["photo-cctv", "mastlogg-kalmar"],
      },
      {
        id: "mast-kalmar",
        label: "Mast Slottsparken & Svinö",
        sublabel: "Mobilmastlogg",
        kind: "mast",
        x: 205,
        y: 260,
        unlockEvidenceIds: ["mastlogg-kalmar"],
      },
      {
        id: "farjestaden",
        label: "Färjestaden · Hamncaféet",
        sublabel: "Öland · ankomst kl. 21:28",
        kind: "landmark",
        x: 865,
        y: 235,
        unlockEvidenceIds: ["buss-perarne-oland", "vittne-farjestaden-kafe"],
      },
    ],
    routes: [
      {
        id: "r-arkiv-slott",
        from: "arkivhuset",
        to: "kalmar-slott",
        distanceLabel: "150 m",
        timeLabel: "2 min",
        mode: "walk",
      },
      {
        id: "r-arkiv-kalmarc",
        from: "arkivhuset",
        to: "kalmar-c",
        distanceLabel: "750 m",
        timeLabel: "9 min",
        mode: "walk",
        unlockEvidenceIds: ["bistro-karin-kalmarc", "beslag-box-22", "kamera-kalmarc-2114"],
      },
      {
        id: "r-kalmar-svino",
        from: "kalmar-c",
        to: "svino-kamera",
        distanceLabel: "4,5 km",
        timeLabel: "7 min bil",
        mode: "car",
        unlockEvidenceIds: ["photo-cctv", "mastlogg-kalmar"],
      },
      {
        id: "r-olandsbron",
        from: "svino-kamera",
        to: "farjestaden",
        distanceLabel: "6 072 m bro",
        timeLabel: "6 min (16–18 min tot.)",
        mode: "car",
        unlockEvidenceIds: ["photo-cctv", "vittne-farjestaden-kafe"],
      },
    ],
  },

  "are-kabinbana": {
    regionLabel: "Åre, Åreskutan, Björnänge & Duved · Jämtland",
    waterPaths: [
      // Åresjön längs södra kanten
      "M 0 435 C 210 415, 480 425, 730 445 C 860 455, 940 430, 1000 420 L 1000 560 L 0 560 Z",
    ],
    contourPaths: [
      // E14 väst–öst genom Åredalen (Duved – Såå – Åre – Björnänge)
      "M 70 365 Q 320 350, 560 360 T 930 375",
      // Kabinbanan upp mot Åreskutans topp
      "M 560 285 L 535 90",
    ],
    waterLabels: [
      { text: "ÅRESJÖN", x: 540, y: 505 },
    ],
    locations: [
      {
        id: "dalstationen",
        label: "Dalstationen · Tekniska annexet",
        sublabel: "Brottsplats · kl. 19:14 (421 m ö.h.)",
        kind: "crime",
        x: 560,
        y: 285,
      },
      {
        id: "bergstationen",
        label: "Kabinbanans bergstation",
        sublabel: "1 274 m ö.h. · stängd 18:40",
        kind: "landmark",
        x: 535,
        y: 95,
      },
      {
        id: "kutan-fjallgard",
        label: "Hotell Kutan Fjällgård",
        sublabel: "Tottbacken · 450 m",
        kind: "landmark",
        x: 685,
        y: 255,
        unlockEvidenceIds: ["kvitto-kutan"],
      },
      {
        id: "are-station",
        label: "Åre station · Skidskåp #17",
        sublabel: "Kamera & beslag kl. 19:21",
        kind: "hideout",
        x: 585,
        y: 375,
        unlockEvidenceIds: ["station-cctv-clara", "beslag-skap-17"],
      },
      {
        id: "bjornange",
        label: "Björnänge Vinterservice",
        sublabel: "E14 österut · 5 km",
        kind: "camera",
        x: 880,
        y: 370,
        unlockEvidenceIds: ["kvitto-bjornange"],
      },
      {
        id: "saa-kamera",
        label: "E14-kamera vid Såå",
        sublabel: "Kombi västerut kl. 19:26",
        kind: "camera",
        x: 340,
        y: 355,
        unlockEvidenceIds: ["photo-e14-cctv"],
      },
      {
        id: "mast-are",
        label: "Mast Åre torg & Duved",
        sublabel: "Mobilmastlogg 19:14–19:33",
        kind: "mast",
        x: 435,
        y: 220,
        unlockEvidenceIds: ["mastlogg-are"],
      },
      {
        id: "duved",
        label: "Duved · Värdshuset Duvedsbron",
        sublabel: "Ankomst kl. 19:33 · 9 km",
        kind: "landmark",
        x: 115,
        y: 365,
        unlockEvidenceIds: ["busslogg-torsten", "vittne-duved-servitor"],
      },
    ],
    routes: [
      {
        id: "r-kabinbanan",
        from: "dalstationen",
        to: "bergstationen",
        distanceLabel: "2,9 km (+853 m)",
        timeLabel: "7 min kabinbana",
        mode: "cablecar",
      },
      {
        id: "r-dal-station",
        from: "dalstationen",
        to: "are-station",
        distanceLabel: "600 m",
        timeLabel: "8 min gång",
        mode: "walk",
        unlockEvidenceIds: ["station-cctv-clara", "beslag-skap-17"],
      },
      {
        id: "r-are-bjornange",
        from: "are-station",
        to: "bjornange",
        distanceLabel: "5 km E14",
        timeLabel: "6 min bil",
        mode: "car",
        unlockEvidenceIds: ["kvitto-bjornange"],
      },
      {
        id: "r-are-saa",
        from: "are-station",
        to: "saa-kamera",
        distanceLabel: "E14 väst",
        timeLabel: "5 min bil",
        mode: "car",
        unlockEvidenceIds: ["photo-e14-cctv"],
      },
      {
        id: "r-saa-duved",
        from: "saa-kamera",
        to: "duved",
        distanceLabel: "9 km tot.",
        timeLabel: "10 min bil",
        mode: "car",
        unlockEvidenceIds: ["photo-e14-cctv", "vittne-duved-servitor"],
      },
    ],
  },

  "ystad-sandskog": {
    regionLabel: "Ystad Sandskog & Österlen · Skåne",
    waterPaths: [
      // Östersjön längs hela sydkusten
      "M 0 385 C 180 395, 420 405, 675 375 C 820 355, 920 310, 1000 265 L 1000 560 L 0 560 Z",
    ],
    contourPaths: [
      // Kustvägen (väg 9) Ystad – Sandskog – Kåseberga – Sandhammaren – Simrishamn
      "M 110 330 Q 335 340, 560 325 T 895 190",
    ],
    waterLabels: [
      { text: "ÖSTERSJÖN · SYDKUSTEN", x: 520, y: 490 },
    ],
    locations: [
      {
        id: "konstpaviljongen",
        label: "Sandskogens Konstpaviljong",
        sublabel: "Brottsplats · Ystad Sandskog",
        kind: "crime",
        x: 375,
        y: 345,
      },
      {
        id: "tallbacken",
        label: "Badhotellet Tallbacken",
        sublabel: "400 m · 5 min promenad",
        kind: "landmark",
        x: 455,
        y: 285,
      },
      {
        id: "ystad-stortorget",
        label: "Ystad Stortorget",
        sublabel: "3 km västerut · 5 min bil",
        kind: "landmark",
        x: 195,
        y: 315,
      },
      {
        id: "ystad-marina",
        label: "Ystad marina · Sjöbod #08",
        sublabel: "3,5 km · husrannsakan",
        kind: "hideout",
        x: 140,
        y: 390,
        unlockEvidenceIds: ["beslag-sjobod-08"],
      },
      {
        id: "kustvagen-cctv",
        label: "Trafikkamera · Kustvägen (väg 9)",
        sublabel: "Fordonspassage i kvällsmörkret",
        kind: "camera",
        x: 565,
        y: 325,
        unlockEvidenceIds: ["photo-kustvagen-cctv"],
      },
      {
        id: "mast-ystad",
        label: "Mast Ystad Sandskog",
        sublabel: "Basstationslogg",
        kind: "mast",
        x: 325,
        y: 225,
        unlockEvidenceIds: ["mastlogg-ystad"],
      },
      {
        id: "kaseberga",
        label: "Kåseberga / Ales stenar",
        sublabel: "18 km · 21 min bil",
        kind: "landmark",
        x: 730,
        y: 300,
        unlockEvidenceIds: ["kvitto-ingelstorp"],
      },
      {
        id: "simrishamn",
        label: "Simrishamn (väg 9)",
        sublabel: "40 km · 42–45 min bil",
        kind: "landmark",
        x: 890,
        y: 155,
      },
    ],
    routes: [
      {
        id: "r-pav-hotell",
        from: "konstpaviljongen",
        to: "tallbacken",
        distanceLabel: "400 m",
        timeLabel: "5 min gång",
        mode: "walk",
      },
      {
        id: "r-pav-ystad",
        from: "konstpaviljongen",
        to: "ystad-stortorget",
        distanceLabel: "3 km",
        timeLabel: "5 min bil",
        mode: "car",
      },
      {
        id: "r-pav-marina",
        from: "konstpaviljongen",
        to: "ystad-marina",
        distanceLabel: "3,5 km",
        timeLabel: "6 min bil",
        mode: "car",
        unlockEvidenceIds: ["beslag-sjobod-08"],
      },
      {
        id: "r-ystad-kaseberga",
        from: "konstpaviljongen",
        to: "kaseberga",
        distanceLabel: "18 km väg 9",
        timeLabel: "21 min bil",
        mode: "car",
        unlockEvidenceIds: ["kvitto-ingelstorp"],
      },
      {
        id: "r-kaseberga-simris",
        from: "kaseberga",
        to: "simrishamn",
        distanceLabel: "40 km tot.",
        timeLabel: "42–45 min bil",
        mode: "car",
        unlockEvidenceIds: ["kvitto-ingelstorp"],
      },
    ],
  },

  "hoga-kusten-bron": {
    regionLabel: "Nordingrå, Bönhamn & Högakustenbron · Ångermanland",
    waterPaths: [
      // Bottenhavet (öster)
      "M 660 0 C 710 110, 680 225, 735 315 C 660 390, 610 470, 645 560 L 1000 560 L 1000 0 Z",
      // Ångermanälvens mynning vid Högakustenbron
      "M 180 415 C 330 430, 485 450, 650 430 L 650 475 C 485 495, 330 475, 180 465 Z",
    ],
    contourPaths: [
      // E4 längs kusten över Högakustenbron
      "M 515 70 Q 450 220, 465 375 L 475 520",
    ],
    waterLabels: [
      { text: "BOTTENHAVET", x: 860, y: 230 },
      { text: "Ångermanälven", x: 300, y: 452 },
    ],
    locations: [
      {
        id: "rodbergets-varv",
        label: "Rödbergets varv · Nordingrå",
        sublabel: "Brottsplats · varvshallen",
        kind: "crime",
        x: 645,
        y: 265,
      },
      {
        id: "bonhamn",
        label: "Bönhamn · Sjöbod #11",
        sublabel: "3 km kustväg · beslag",
        kind: "hideout",
        x: 735,
        y: 295,
        unlockEvidenceIds: ["photo-bryggan", "beslag-sjobod-11"],
      },
      {
        id: "ullanger",
        label: "Ullånger (E4)",
        sublabel: "19 km · 25 min bil",
        kind: "landmark",
        x: 470,
        y: 205,
        unlockEvidenceIds: ["kvitto-ullanger"],
      },
      {
        id: "docksta",
        label: "Docksta · Skuleberget",
        sublabel: "29 km norrut · 30 min",
        kind: "landmark",
        x: 525,
        y: 90,
      },
      {
        id: "hogakustenbron",
        label: "Högakustenbron · E4-kamera",
        sublabel: "Trafiklogg & kamerabild",
        kind: "camera",
        x: 470,
        y: 445,
        unlockEvidenceIds: ["photo-e4-kamera", "e4-logg-bron"],
      },
      {
        id: "kramfors",
        label: "Kramfors",
        sublabel: "58 km · ca 70 min bil",
        kind: "landmark",
        x: 205,
        y: 345,
        unlockEvidenceIds: ["kvitto-kramfors"],
      },
      {
        id: "mast-nordingra",
        label: "Mast Nordingrå",
        sublabel: "Mobilmastlogg",
        kind: "mast",
        x: 585,
        y: 175,
        unlockEvidenceIds: ["mastlogg-nordingra"],
      },
    ],
    routes: [
      {
        id: "r-varv-bonhamn",
        from: "rodbergets-varv",
        to: "bonhamn",
        distanceLabel: "ca 3 km",
        timeLabel: "4–5 min bil",
        mode: "car",
        unlockEvidenceIds: ["photo-bryggan", "beslag-sjobod-11"],
      },
      {
        id: "r-varv-ullanger",
        from: "rodbergets-varv",
        to: "ullanger",
        distanceLabel: "19 km",
        timeLabel: "25 min bil",
        mode: "car",
        unlockEvidenceIds: ["kvitto-ullanger"],
      },
      {
        id: "r-ullanger-bron",
        from: "ullanger",
        to: "hogakustenbron",
        distanceLabel: "E4 söderut",
        timeLabel: "ca 35 min (60 min t. Härnösand)",
        mode: "car",
        unlockEvidenceIds: ["photo-e4-kamera", "e4-logg-bron"],
      },
      {
        id: "r-ullanger-kramfors",
        from: "ullanger",
        to: "kramfors",
        distanceLabel: "58 km tot.",
        timeLabel: "ca 70 min bil",
        mode: "car",
        unlockEvidenceIds: ["kvitto-kramfors"],
      },
    ],
  },

  "orebro-slott": {
    regionLabel: "Örebro Slott, Svartån & Wadköping · Närke",
    waterPaths: [
      // Svartån rinner väst–öst runt slottsholmen mot Hjälmaren
      "M 0 295 C 190 290, 320 275, 425 275 C 535 275, 690 290, 1000 310 L 1000 345 C 690 325, 535 315, 425 320 C 320 325, 190 330, 0 330 Z",
    ],
    contourPaths: [
      // Drottninggatan / Slottsgatan (nord–syd över Storbron)
      "M 430 85 L 430 495",
      // Järnväg från Örebro C mot Arboga/Kumla
      "M 110 115 L 895 115",
    ],
    waterLabels: [
      { text: "SVARTÅN", x: 645, y: 318 },
    ],
    locations: [
      {
        id: "galleriet",
        label: "Galleriet · Örebro Slott",
        sublabel: "Brottsplats · valvet vid Svartån",
        kind: "crime",
        x: 425,
        y: 295,
      },
      {
        id: "jarntorget",
        label: "Järntorget · Kafé Svartåbrinken",
        sublabel: "200 m norrut · 2–3 min",
        kind: "landmark",
        x: 425,
        y: 215,
        unlockEvidenceIds: ["kvitto-jarntorget-kafe"],
      },
      {
        id: "stortorget-orebro",
        label: "Stortorget · Hotell Kvarnbacken",
        sublabel: "350 m via Storbron · 4–5 min",
        kind: "landmark",
        x: 430,
        y: 440,
        unlockEvidenceIds: ["hotellogg-kvarnbacken"],
      },
      {
        id: "kanslibron-cctv",
        label: "Kamera · Kanslibron",
        sublabel: "Övervakningsfoto över Svartån",
        kind: "camera",
        x: 565,
        y: 280,
        unlockEvidenceIds: ["photo-kanslibron"],
      },
      {
        id: "orebro-c",
        label: "Örebro Centralstation",
        sublabel: "1,0 km · tåg mot Arboga 21:14 / 22:14",
        kind: "landmark",
        x: 430,
        y: 115,
        unlockEvidenceIds: ["taglogg-orebro-c", "kvitto-arboga-tag"],
      },
      {
        id: "mast-svartan",
        label: "Mast Svartån / Slottet",
        sublabel: "Mobilmastlogg",
        kind: "mast",
        x: 270,
        y: 205,
        unlockEvidenceIds: ["mastlogg-svartan"],
      },
      {
        id: "wadkoping-bod07",
        label: "Wadköping · Förrådsbod #07",
        sublabel: "1,4 km längs Svartån · beslag",
        kind: "hideout",
        x: 805,
        y: 335,
        unlockEvidenceIds: ["photo-kajen", "hyresavtal-bod-07", "beslag-bod-07"],
      },
    ],
    routes: [
      {
        id: "r-gal-jarntorget",
        from: "galleriet",
        to: "jarntorget",
        distanceLabel: "ca 200 m",
        timeLabel: "2–3 min",
        mode: "walk",
        unlockEvidenceIds: ["kvitto-jarntorget-kafe"],
      },
      {
        id: "r-gal-stortorget",
        from: "galleriet",
        to: "stortorget-orebro",
        distanceLabel: "ca 350 m",
        timeLabel: "4–5 min",
        mode: "walk",
        unlockEvidenceIds: ["hotellogg-kvarnbacken"],
      },
      {
        id: "r-gal-orebroc",
        from: "galleriet",
        to: "orebro-c",
        distanceLabel: "ca 1,0 km",
        timeLabel: "12–15 min gång",
        mode: "walk",
        unlockEvidenceIds: ["taglogg-orebro-c", "kvitto-arboga-tag"],
      },
      {
        id: "r-gal-wadkoping",
        from: "galleriet",
        to: "wadkoping-bod07",
        distanceLabel: "ca 1,4 km",
        timeLabel: "15–18 min gång",
        mode: "walk",
        unlockEvidenceIds: ["photo-kajen", "hyresavtal-bod-07", "beslag-bod-07"],
      },
    ],
  },

  "karlskrona-orlogsstad": {
    regionLabel: "Stumholmen, Trossö & Aspöleden · Karlskrona",
    waterPaths: [
      // Skärgårdshav runt Trossö, Stumholmen och Aspö
      "M 0 0 L 1000 0 L 1000 560 L 0 560 Z",
    ],
    contourPaths: [
      // Trossö (huvudön i mitten)
      "M 210 130 C 365 75, 585 95, 650 205 C 685 315, 565 400, 390 400 C 235 390, 155 270, 210 130 Z",
      // Stumholmen (öster om Trossö)
      "M 705 170 C 795 155, 865 215, 855 300 C 830 365, 735 360, 700 285 Z",
      // Aspö (sydväst)
      "M 95 455 C 185 435, 315 455, 345 535 L 85 535 Z",
    ],
    waterLabels: [
      { text: "KARLSKRONA SKÄRGÅRD", x: 645, y: 495 },
    ],
    locations: [
      {
        id: "stumholmen",
        label: "Sjökortsrummet · Stumholmen",
        sublabel: "Brottsplats · Örlogsarkivet",
        kind: "crime",
        x: 775,
        y: 255,
      },
      {
        id: "stortorget-trosso",
        label: "Stortorget · Trossö",
        sublabel: "900 m · 10–12 min gång",
        kind: "landmark",
        x: 475,
        y: 215,
      },
      {
        id: "fisktorget-cctv",
        label: "Fisktorget · Kajkamera",
        sublabel: "Kajpromenaden kl. 21:37",
        kind: "camera",
        x: 245,
        y: 215,
        unlockEvidenceIds: ["photo-fisktorget"],
      },
      {
        id: "handelshamnen",
        label: "Handelshamnen · Aspöfärjan",
        sublabel: "1,6 km · 20 min gång",
        kind: "ferry",
        x: 335,
        y: 350,
      },
      {
        id: "bryggudden-11",
        label: "Bryggudden · Sjöbod #11",
        sublabel: "Södra Trossö · husrannsakan",
        kind: "hideout",
        x: 525,
        y: 365,
        unlockEvidenceIds: ["hyresavtal-sjobod-11", "beslag-sjobod-11"],
      },
      {
        id: "mast-karlskrona",
        label: "Mobilmast Trossö",
        sublabel: "Basstationslogg",
        kind: "mast",
        x: 575,
        y: 135,
        unlockEvidenceIds: ["mastlogg-karlskrona"],
      },
      {
        id: "aspo",
        label: "Aspö färjeläge",
        sublabel: "6,7 km sjöväg · 25 min färja",
        kind: "ferry",
        x: 215,
        y: 490,
        unlockEvidenceIds: ["farjelogg-aspoleden"],
      },
    ],
    routes: [
      {
        id: "r-stum-stortorg",
        from: "stumholmen",
        to: "stortorget-trosso",
        distanceLabel: "ca 900 m",
        timeLabel: "10–12 min",
        mode: "walk",
      },
      {
        id: "r-stum-fisktorget",
        from: "stumholmen",
        to: "fisktorget-cctv",
        distanceLabel: "ca 1,5 km",
        timeLabel: "18–20 min",
        mode: "walk",
        unlockEvidenceIds: ["photo-fisktorget"],
      },
      {
        id: "r-fisk-bryggudden",
        from: "fisktorget-cctv",
        to: "bryggudden-11",
        distanceLabel: "ca 900 m",
        timeLabel: "12 min",
        mode: "walk",
        unlockEvidenceIds: ["photo-fisktorget", "hyresavtal-sjobod-11", "beslag-sjobod-11"],
      },
      {
        id: "r-aspoleden",
        from: "handelshamnen",
        to: "aspo",
        distanceLabel: "6,7 km",
        timeLabel: "25 min färja",
        mode: "ferry",
        unlockEvidenceIds: ["farjelogg-aspoleden"],
      },
    ],
  },

  "sigtuna-malaren": {
    regionLabel: "Sigtuna, Strandudden & Mälaren · Uppland",
    waterPaths: [
      // Sigtunafjärden / Mälaren (söder)
      "M 0 365 C 210 340, 460 355, 710 370 C 845 375, 935 350, 1000 335 L 1000 560 L 0 560 Z",
    ],
    contourPaths: [
      // Stora gatan längs Sigtuna stadskärna
      "M 235 280 Q 430 270, 650 285",
      // Väg 263 mot Märsta / Arlanda / Knivsta
      "M 475 260 Q 610 190, 845 115",
    ],
    waterLabels: [
      { text: "SIGTUNAFJÄRDEN · MÄLAREN", x: 510, y: 475 },
    ],
    locations: [
      {
        id: "bathuspaviljongen",
        label: "Båthuspaviljongen · Strandudden",
        sublabel: "Brottsplats · kl. 22:47",
        kind: "crime",
        x: 330,
        y: 345,
      },
      {
        id: "st-olof-parkering",
        label: "S:t Olofs ruin · Gästparkering",
        sublabel: "ANPR-kamera · 300 m",
        kind: "camera",
        x: 425,
        y: 235,
        unlockEvidenceIds: ["anpr-ruinparkering"],
      },
      {
        id: "mariakyrkan",
        label: "Mariakyrkan & Stora gatan",
        sublabel: "700 m · 8–10 min gång",
        kind: "landmark",
        x: 560,
        y: 265,
      },
      {
        id: "sigtuna-hamn",
        label: "Sigtuna hamn · Båtskjul #09",
        sublabel: "Kamera 23:01 & beslag",
        kind: "hideout",
        x: 535,
        y: 355,
        unlockEvidenceIds: ["photo-sigtunahamn", "hyresavtal-batskjul-09", "beslag-batskjul-09"],
      },
      {
        id: "mast-sigtuna",
        label: "Mast Sigtuna Strand",
        sublabel: "Samtal 22:34 & mastlogg",
        kind: "mast",
        x: 215,
        y: 255,
        unlockEvidenceIds: ["mastlogg-sigtuna"],
      },
      {
        id: "knivsta",
        label: "Knivsta · Drivmedelsstation",
        sublabel: "16 km · kortkvitto 22:44",
        kind: "landmark",
        x: 685,
        y: 95,
        unlockEvidenceIds: ["kvitto-knivsta-bensin"],
      },
      {
        id: "arlanda",
        label: "Arlanda flygplats",
        sublabel: "16 km · 15 min bil (väg 263/273)",
        kind: "landmark",
        x: 870,
        y: 135,
        unlockEvidenceIds: ["arlanda-ankomstlogg"],
      },
    ],
    routes: [
      {
        id: "r-strand-hamn",
        from: "bathuspaviljongen",
        to: "sigtuna-hamn",
        distanceLabel: "450 m",
        timeLabel: "6–8 min gång",
        mode: "walk",
        unlockEvidenceIds: ["photo-sigtunahamn", "hyresavtal-batskjul-09", "beslag-batskjul-09"],
      },
      {
        id: "r-strand-olof",
        from: "bathuspaviljongen",
        to: "st-olof-parkering",
        distanceLabel: "300 m",
        timeLabel: "3–5 min gång",
        mode: "walk",
        unlockEvidenceIds: ["anpr-ruinparkering"],
      },
      {
        id: "r-strand-maria",
        from: "bathuspaviljongen",
        to: "mariakyrkan",
        distanceLabel: "700 m",
        timeLabel: "8–10 min gång",
        mode: "walk",
      },
      {
        id: "r-sigtuna-knivsta",
        from: "st-olof-parkering",
        to: "knivsta",
        distanceLabel: "16 km",
        timeLabel: "17 min bil",
        mode: "car",
        unlockEvidenceIds: ["anpr-ruinparkering", "kvitto-knivsta-bensin"],
      },
      {
        id: "r-sigtuna-arlanda",
        from: "st-olof-parkering",
        to: "arlanda",
        distanceLabel: "16 km",
        timeLabel: "15 min bil",
        mode: "car",
        unlockEvidenceIds: ["anpr-ruinparkering", "arlanda-ankomstlogg"],
      },
    ],
  },
};

export function getCaseMap(caseId: string): CaseMapSpec | null {
  return CASE_MAPS[caseId] ?? null;
}

/**
 * Filtrerar kartan utifrån upplåsta bevis så att låsta gömställen, kameror och master
 * aldrig skickas till klienten förrän spelarna faktiskt har låst upp motsvarande bevis.
 */
export function buildVisibleCaseMap(
  spec: CaseMapSpec,
  unlockedEvidenceIds: readonly string[],
  revealAll: boolean,
): VisibleCaseMap {
  const unlockedSet = new Set(unlockedEvidenceIds);
  const isUnlocked = (ids?: string[]): boolean => {
    if (revealAll) return true;
    if (!ids || ids.length === 0) return true;
    return ids.some((id) => unlockedSet.has(id));
  };

  const locations = spec.locations.filter((loc) => isUnlocked(loc.unlockEvidenceIds));
  const visibleLocIds = new Set(locations.map((loc) => loc.id));
  const routes = spec.routes.filter(
    (route) =>
      visibleLocIds.has(route.from) &&
      visibleLocIds.has(route.to) &&
      isUnlocked(route.unlockEvidenceIds),
  );

  return {
    regionLabel: spec.regionLabel,
    waterPaths: [...spec.waterPaths],
    contourPaths: [...(spec.contourPaths ?? [])],
    waterLabels: [...(spec.waterLabels ?? [])],
    locations,
    routes,
    totalLocations: spec.locations.length,
    hiddenLocationsCount: Math.max(0, spec.locations.length - locations.length),
  };
}
