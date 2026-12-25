import type { CaseTranslation } from "../localize";

export const areEn: CaseTranslation = {
  caseId: "are-kabinbana",
  locale: "en",
  title: "The Last Ride in Åre",
  subtitle: "Case File 07 · Åre & Åreskutan, Jämtland",
  location: "Kabinbanan Valley Station at Stjärntorget & Highway E14 toward Duved",
  duration: "75–105 min · 1–6 players",
  intro:
    "Easter week in Åre. At 18:40, the Kabinbanan cable car closes its final descent from the mountain station (1,274 m elevation) to the valley station at Stjärntorget (421 m elevation) as alpine winds on Åreskutan (1,420 m) surpass 18 m/s. Barely an hour later, at 19:42, renowned alpine course architect and investor Henrik Lindström is found dead inside the valley station's technical annex. His waterproof safety binder with new inspection reports is missing — and between the lift-pass RFID log, the ski lockers at Åre station, and the traffic camera on E14 toward Duved, a seemingly airtight alibi shatters.",
  victim: "Henrik Lindström (54), alpine course architect & investor at Nordic Skidlabb AB",
  disclaimer:
    "All characters, businesses, hotels, inns, and companies in this case are entirely fictional. Only the geography around Åre, Åreskutan, Kabinbanan, Tottbacken, Björnänge, and Duved is real.",
  missFeedback:
    "That lead does not quite add up — compare the timestamps in the logs with the travel times between Åre, Björnänge, and Duved.",
  cooldownFeedback: "Take a brief pause and review the evidence before trying again.",
  catalog: {
    locationLabel: "Åre · Jämtland",
    durationLabel: "75–105 min",
    playersLabel: "1–6 players",
    teaser:
      "The last cable car has closed in fierce mountain winds over Åreskutan. Inside the valley station annex, an alpine course architect is found dead — and between RFID logs, ski lockers, and the E14 camera toward Duved, a polished alibi breaks apart.",
    highlights: [
      "5 suspects with voiced testimonies and fact-checked alibis in Åre, Björnänge & Duved",
      "RFID logs, E14 traffic camera, forensic lab analysis & 8 hidden image clues",
      "8-step TV resolution with narrated epilogue",
    ],
    badge: "Upcoming · Case File 07",
    giftPlaceholder: "Have a great mountain evening! Can you solve The Last Ride in Åre together?",
  },
  suspects: {
    jonas: {
      role: "Operations Manager at Fjällbanan Drift AB, Åre",
      profile:
        "Experienced operations project manager overseeing slope and cable-car engineering. Over the winter he handled procurement for slope anchors and safety inspections — an assignment Henrik Lindström had just begun auditing in detail.",
      claimedAlibi:
        "Left Stjärntorget at 18:50, drove 9 km along E14 to Duved, and sat at Värdshuset Duvedsbron from 19:02 to 19:45.",
      claims: {
        "jonas-duved": "I drove from Stjärntorget at 18:50 and was already at Värdshuset Duvedsbron by 19:02.",
        "jonas-fakturor": "All consulting invoices to Fjällteknik Jämtland HB are completely legitimate and approved.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "As soon as the last cable car came down from the mountain station at eighteen forty, I walked out to my car at Stjärntorget. I drove off at eighteen fifty heading west along E14 toward Duved — it's nine kilometers and takes ten minutes in normal traffic. I sat at Värdshuset Duvedsbron from nineteen oh-two to nineteen forty-five. Service card forty-four is Viktor's, not mine, and the inspection invoices are completely in order.",
        voiceDirection:
          "Composed, authoritative American male operations manager. Slight clipped tension on the final denial.",
        englishAudioUrl: "/audio/en/are/testimony-jonas.mp3",
      },
    },
    astrid: {
      role: "Hotel Director at Hotell Kutan Fjällgård, Åre",
      profile:
        "Driven hotel director whose property borders Tottbacken. Had a loud dispute with Henrik over a planned rerouting of the ski run that would cut off the hotel's ski-in entrance.",
      claimedAlibi:
        "Was at Hotell Kutan Fjällgård from 18:55 and led the evening Easter dinner briefing with kitchen and front-desk staff between 19:05 and 19:35.",
      claims: {
        "astrid-hotell": "I was at Hotell Kutan Fjällgård all evening from 18:55 and led the staff meeting from 19:05 to 19:35.",
        "astrid-tvist": "Our dispute over Tottbacken was about a municipal consultation, nothing else.",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "Yes, Henrik and I raised our voices at Stjärntorget around four o'clock over his blueprint for Tottbacken, I don't deny that. But at eighteen fifty-five I was back at Hotell Kutan Fjällgård. Between nineteen oh-five and nineteen thirty-five I held an evening briefing with the head chef and front desk, and I rang up a coffee receipt at the lobby register at nineteen fifteen. You can ask the entire evening shift.",
        voiceDirection:
          "Brisk, confident American female hotel director. Direct and unapologetic.",
        englishAudioUrl: "/audio/en/are/testimony-astrid.mp3",
      },
    },
    viktor: {
      role: "Slope Safety Supervisor, Björnänge",
      profile:
        "Meticulous mountain technician who maintains the snowcats and carries service card #44 for the valley station workshop annex. Only noticed after dinner that his spare service card was missing from the break-room cabinet.",
      claimedAlibi:
        "Drove 5 km east to Björnänge Vinterservice at 18:55 and refueled snowcat #3 at 19:12.",
      claims: {
        "viktor-bjornange": "I was at Björnänge Vinterservice at 19:12 and haven't had my spare card #44 since lunch.",
        "viktor-nyckel": "The 46-millimeter wrench was in the workshop cart when I locked up at 18:45.",
      },
      testimonyAudio: {
        durationHint: "0:33",
        transcript:
          "I closed up the workshop cart in the annex at eighteen forty-five and left Stjärntorget right after. It's only five kilometers east to Björnänge Vinterservice, six minutes in the pickup. At nineteen twelve I refueled snowcat number three on the diesel card and stayed at the depot until nineteen thirty. My spare service card number forty-four was hanging on the hook in the break room at lunch — I assumed it was still there.",
        voiceDirection:
          "Earnest, practical young American male technician. Straightforward and grounded.",
        englishAudioUrl: "/audio/en/are/testimony-viktor.mp3",
      },
    },
    clara: {
      role: "Financial Analyst at Jämtlands Alpinfond AB",
      profile:
        "Sharp analyst representing the investor group behind next year's resort budget. Had a tense meeting with Henrik about cash flow and demanded full transparency into all subcontractors.",
      claimedAlibi:
        "Walked 600 m from Stjärntorget to Åre station at 18:58 and waited for her night-train ticket in the waiting hall from 19:08 to 19:28.",
      claims: {
        "clara-station": "I walked to Åre station at 18:58 and stayed in the waiting hall and on the platform from 19:08 to 19:28.",
        "clara-mapp": "Henrik promised to email a copy of the safety binder at 20:00 — I never needed to steal it.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Henrik called me around eighteen thirty and said he had found major discrepancies in a subcontractor's invoices that he was going to report at eight o'clock. I left Stjärntorget on foot at eighteen fifty-eight — it's about six hundred meters down to Åre station, an eight-minute walk. I bought coffee at the kiosk at nineteen oh-nine and sat in the waiting hall until nineteen twenty-eight. Both the ticket-machine camera and the receipt confirm it.",
        voiceDirection:
          "Crisp, analytical American female finance professional. Calm and precise.",
        englishAudioUrl: "/audio/en/are/testimony-clara.mp3",
      },
    },
    torsten: {
      role: "Retired Cable-Car Mechanic, Duved",
      profile:
        "Veteran technician who serviced the Kabinbanan for thirty years. Wrote critical op-eds against plans to automate the valley station workshop and had known Henrik since the 1990s.",
      claimedAlibi:
        "Took the regional bus from Åre square at 18:45 home to Duved and was home in his yard from 19:00.",
      claims: {
        "torsten-buss": "I took the 18:45 bus home to Duved and shoveled the driveway with my neighbor between 19:05 and 19:25.",
        "torsten-kritik": "My criticism of the new Kabinbanan is open and public — I have nothing against Henrik personally.",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "I was only up at Stjärntorget during the afternoon to have coffee with my old coworkers in the workshop. At eighteen forty-five I boarded the bus at Åre square heading home to Duved, and by nineteen hundred I was standing in my own driveway. Between nineteen oh-five and nineteen twenty-five I shoveled the snowdrift together with my neighbor before heading inside for the evening news.",
        voiceDirection:
          "Warm, weathered older American male voice. Steady and down-to-earth.",
        englishAudioUrl: "/audio/en/are/testimony-torsten.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · Valley Station Technical Annex",
      summary: "Henrik Lindström was found at 19:42 in the technical annex at Stjärntorget (421 m elevation); the safety binder is missing.",
      body: "At 19:42, the night watchman found Henrik Lindström deceased inside the locked technical annex at the Kabinbanan valley station by Stjärntorget. The final cable car down from the mountain station at 1,274 m elevation had closed at 18:40 due to fierce winds over Åreskutan (1,420 m). The main gate facing the square was locked from the inside, but the staff rear door facing the workshop alley showed fresh melted snow tracks with reddish-gray gravel on the concrete floor. On the workbench lay an empty binder sleeve labeled 'Inspection 2026' and a shattered GPS sports watch.",
      audioCaption: "Recorded crime scene report (forensic technician, Åre)",
      transcript:
        "Crime scene report, Case File 07. At nineteen forty-two, the night watchman found Henrik Lindström dead inside the locked technical annex at the Kabinbanan valley station by Stjärntorget. The last cable car down from the mountain station had closed at eighteen forty due to high winds over Åreskutan. The main gate toward the square was locked from the inside, while the staff rear door showed fresh melted snow tracks and gravel leading to the workbench. An empty binder sleeve labeled Inspection 2026 and a shattered GPS sports watch lay by the bench, and a heavy forty-six millimeter wrench was missing from the tool board.",
      englishAudioUrl: "/audio/en/are/report-brottsplats.mp3",
      stamp: "CASE FILE 07",
      source: "Jämtland Police · Forensics Unit",
      fragments: {
        "frag-annex-1": {
          label: "Door status in the annex",
          body: "The main gate facing Stjärntorget was secured with the night bar. The rear door has an RFID reader for service cards and a self-closing spring — wet boot prints (size 43) lead straight from the rear door to the workbench.",
        },
        "frag-annex-2": {
          label: "Tool cart against the wall",
          body: "On the tool board, a clear oil outline marks where the lift workshop's 3.1 kg forged-steel 46 mm wrench (yellow-marked handle) normally hangs.",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Report · Wound Pattern",
      summary: "A single heavy blow to the back of the head with a heavy elongated steel tool (approx. 3 kg) bearing traces of yellow paint.",
      body: "Cause of death: massive skull fracture caused by a single heavy blow from behind with a forged metal tool (estimated weight 3.0–3.3 kg, width approx. 45 mm). Microscopic flakes of yellow industrial lacquer and traces of fluorine-free glide wax were recovered from the wound edge. Estimated time of assault: between 19:05 and 19:25.",
      audioCaption: "Recorded medical examiner's report",
      transcript:
        "Medical examiner's report, Case File 07. Cause of death: massive skull fracture from a single heavy blow to the back of the head with a forged metal tool weighing roughly three to three point three kilograms and about forty-five millimeters wide. Microscopic flakes of yellow industrial lacquer and traces of fluorine-free ski glide wax were recovered from the wound edge. Estimated time of the assault is between nineteen oh-five and nineteen twenty-five.",
      englishAudioUrl: "/audio/en/are/report-rattslakare.mp3",
      stamp: "FORENSIC MEDICINE",
      source: "National Board of Forensic Medicine",
    },
    "photo-annex": {
      title: "Crime Scene Photo · Technical Annex at Stjärntorget",
      summary: "Overview photo of the annex workbench — examine the floor and tool board closely.",
      body: "The photograph was taken by police technicians at 19:55 before anything was moved. On the floor below the workbench lies Henrik's shattered GPS sports watch, and a dropped yellow metal tag sits near the tool board.",
      photo: {
        alt: "Forensic photograph of the workbench inside the Kabinbanan technical annex with a shattered watch and empty tool outline",
        hiddenClues: {
          "clue-klocka-1914": "Henrik's shattered GPS sports watch stopped at exactly 19:14",
          "clue-tom-bultnyckel": "Empty oil outline on the board: 46 mm yellow-marked wrench (3.1 kg) is missing",
        },
      },
    },
    "larmlogg-dalstation": {
      title: "Sensor & Weather Log · Kabinbanan Valley Station",
      summary: "Last cable car at 18:40 (7-min ride from 1,274 m); shock sensor in the annex triggered at 19:14.",
      body: "Automated operations log from Fjällbanan Drift AB's control system at Stjärntorget (421 m elevation). The log records the wind shutdown and the floor/workbench shock sensor inside the technical annex.",
      table: {
        headers: ["Time", "Unit", "Event"],
        rows: [
          ["18:33", "Cabin 2 (Mountain Station 1,274 m)", "Final descent started — 2.9 km, vertical drop 853 m"],
          ["18:40", "Valley Station (421 m elevation)", "Final cabin arrived (7 min); operations closed due to wind 18.4 m/s"],
          ["18:45", "Annex rear door", "Exit — Viktor Sundell (card #12, primary)"],
          ["19:09", "Annex rear door", "Entry — Spare card #44 (RFID)"],
          ["19:14", "Annex workbench", "Heavy impact/fall registered by workshop cabinet (4.2 G)"],
          ["19:18", "Annex rear door", "Exit — manual release from inside (spring latch)"],
        ],
      },
    },
    "karta-are": {
      title: "Distance Chart · Åre, Björnänge & Duved",
      summary: "Fact-checked distances and travel times around Stjärntorget, Åre station, Björnänge, and Duved.",
      body: "Summary of real road and walking distances around Åre village plus Kabinbanan elevation data, measured by investigators for alibi verification.",
      table: {
        headers: ["Route", "Distance", "Normal Travel Time"],
        rows: [
          ["Kabinbanan: Valley Station (421 m) ↔ Mountain Station (1,274 m)", "2.9 km (853 m vertical drop)", "approx. 7 min (closed 18:40)"],
          ["Stjärntorget ↔ Åre station (on foot)", "600 m", "approx. 8 min walk"],
          ["Stjärntorget ↔ Hotell Kutan Fjällgård (Tottbacken)", "450 m", "approx. 5 min walk"],
          ["Åre square ↔ Björnänge Vinterservice (E14 east)", "5 km", "approx. 6 min drive"],
          ["Åre square ↔ Duved / Värdshuset Duvedsbron (E14 west)", "9 km", "approx. 10 min drive"],
        ],
      },
    },
    "sms-henrik-clara": {
      title: "Text Thread · Henrik Lindström & Clara Holmberg",
      summary: "Henrik warns at 18:32 that he found fake inspection invoices and plans to report them to police at 20:00.",
      body: "Excerpt from Henrik Lindström's cell phone, found locked in his jacket pocket.",
      smsThread: [
        { sender: "Henrik Lindström", time: "18:32", text: "Clara, I'm staying in the annex after the last cable car. I have the whole stack of slope-anchor invoices in front of me — the numbers are completely fabricated." },
        { sender: "Clara Holmberg", time: "18:35", text: "Which supplier? Should I come back before my train?" },
        { sender: "Henrik Lindström", time: "18:38", text: "No, I'm confronting the person responsible myself right now. At 20:00 I'm emailing the report to the board and calling the police." },
      ],
    },
    "rfid-register": {
      title: "RFID Registry · Fjällbanan Drift AB",
      summary: "Spare card #44 is registered to Viktor Sundell but hung in the break room at Stjärntorget.",
      body: "Staff records show that each technician has a primary card and a spare card kept in the key cabinet in the valley station break room. Only the operations manager (Jonas Bergqvist) and the workshop foreman hold a key to that cabinet after 15:00.",
      table: {
        headers: ["Card Number", "Registered To", "Storage / Status"],
        rows: [
          ["#04", "Jonas Bergqvist", "Primary operations manager card — unused after 18:36"],
          ["#12", "Viktor Sundell", "Primary technician card — badged OUT 18:45"],
          ["#44", "Viktor Sundell (Spare)", "Stored in break-room cabinet — used IN 19:09"],
          ["#51", "Torsten Molin (Deactivated)", "Blocked upon retirement in 2024"],
        ],
      },
    },
    "kvitto-bjornange": {
      title: "Fuel Receipt & CCTV · Björnänge Vinterservice",
      summary: "Viktor Sundell refueled snowcat #3 in Björnänge (5 km east) at exactly 19:12.",
      body: "The diesel pump register log and depot yard CCTV clearly show Viktor Sundell in a red work jacket at pump 2 in Björnänge between 19:08 and 19:27. It is physically impossible to be 5 km away in Åre at 19:09–19:14.",
      source: "Björnänge Vinterservice AB",
    },
    "kvitto-kutan": {
      title: "Register Log & Staff Statements · Hotell Kutan Fjällgård",
      summary: "Astrid Nyström logged into the lobby register at 19:15 and is vouched for by 6 employees from 19:05 to 19:35.",
      body: "The head chef and two front-desk clerks at Hotell Kutan Fjällgård unanimously confirm that Astrid Nyström sat in the conference room by Tottbacken without interruption from 19:05 to 19:35. A staff receipt under her login was rung up at 19:15.",
      source: "Hotell Kutan Fjällgård",
    },
    "station-cctv-clara": {
      title: "Station Camera & Receipt · Åre Station",
      summary: "Clara Holmberg was filmed in the Åre station waiting hall from 19:08 to 19:28.",
      body: "The surveillance camera by the ticket machine at Åre station shows Clara Holmberg with her suitcase from 19:08 until the night-train connection was announced at 19:28. A kiosk receipt for coffee at 19:09 corroborates the timeline.",
      source: "Åre Station Security",
    },
    "busslogg-torsten": {
      title: "Bus Card & Neighbor Witness · Duved",
      summary: "Torsten Molin boarded the 18:45 bus toward Duved and shoveled snow with his neighbor from 19:05 to 19:25.",
      body: "Regional transit card logs show Torsten Molin's pass tapped on the scheduled bus leaving Åre square at 18:45 toward Duved. His next-door neighbor confirms they chatted while shoveling snow from 19:05 to 19:25.",
      source: "Jämtland Police · Interview Log",
    },
    "exhibit-nyckelbricka": {
      title: "Forensic Photo · Key Cabinet in Valley Station Break Room",
      summary: "Close-up of the hook for spare card #44 and a wax smudge on the cabinet door.",
      body: "The forensic technician photographed the unlocked key cabinet at 20:15. Hook #44 is empty, and on the inside of the door there is a fresh smear of glide wax along with a forgotten slip.",
      photo: {
        alt: "Close-up of workshop key cabinet with empty hook number 44 and traces of ski wax",
        hiddenClues: {
          "clue-krok-44": "Empty hook labeled #44 — spare card removed without signing the logbook",
          "clue-valla-skapa": "Fresh smudge of blue fluorine-free glide wax on the key cabinet handle",
        },
      },
    },
    "vittne-fikarum": {
      title: "Witness Statement · Cleaner at Stjärntorget",
      summary: "Saw Jonas Bergqvist enter the break room at 18:48 — two minutes before he claimed to have driven off.",
      body: "The evening cleaner reports she was mopping the valley station hallway at 18:48 when Jonas Bergqvist came back in a full ski jacket, unlocked the break-room key cabinet, and slipped something into his chest pocket. She did not see him head out toward the parking lot until much later.",
      source: "Jämtland Police · Witness Interview",
    },
    "exhibit-faktura": {
      title: "Document Photo · Invoice Binder from Fjällteknik Jämtland HB",
      summary: "Photograph of three invoices totaling 260,000 SEK approved by Jonas Bergqvist.",
      body: "From Henrik's cloud backup, investigators retrieved a scanned invoice summary for alleged slope anchors supplied by Fjällteknik Jämtland HB — a partnership with zero employees.",
      photo: {
        alt: "Invoice documents and notes with red markings over amounts and delivery numbers",
        hiddenClues: {
          "clue-belopp-260000": "Red-circled total across three invoices: 260,000 SEK with no actual delivery",
        },
      },
    },
    "bankutdrag-fjallteknik": {
      title: "Corporate & Bank Statement · Fjällteknik Jämtland HB",
      summary: "260,000 SEK paid out in three installments during February–March; Jonas Bergqvist is the hidden signatory.",
      body: "Financial crime records show that Fjällteknik Jämtland HB was registered to a P.O. box in Östersund. All three payouts — 85,000 SEK, 90,000 SEK, and 85,000 SEK (260,000 SEK total) — were forwarded within 24 hours to a private debt account tied to Jonas Bergqvist.",
      table: {
        headers: ["Date", "Invoice No.", "Amount", "Approver"],
        rows: [
          ["2026-02-11", "FJ-104 (Slope anchors sector B)", "85,000 SEK", "Jonas Bergqvist"],
          ["2026-02-27", "FJ-112 (Cabin bolt kits)", "90,000 SEK", "Jonas Bergqvist"],
          ["2026-03-14", "FJ-119 (Summit anemometer)", "85,000 SEK", "Jonas Bergqvist"],
          ["TOTAL", "3 fabricated invoices", "260,000 SEK", "Forwarded to JB's private debt account"],
        ],
      },
    },
    besiktningsmejl: {
      title: "Email Draft · Henrik Lindström at 18:52",
      summary: "Unsent draft to the Fjällbanan Drift AB board announcing an immediate police report against Jonas Bergqvist.",
      body: "On Henrik's tablet, investigators found a saved draft timestamped 18:52: 'To the Board. My inspection today proves no slope anchors from Fjällteknik Jämtland HB were ever installed. 260,000 SEK has been paid out on Jonas Bergqvist's sign-off. Unless he submits his resignation and repays the funds before 20:00, the file goes to the police.'",
      source: "Digital Forensics · Tablet",
    },
    "skuldkrav-jonas": {
      title: "Collection Notice · Private Debt Enforcement",
      summary: "Jonas Bergqvist owed 245,000 SEK in overdue debts from a failed mountain-cabin deal.",
      body: "Credit records show that in January 2026 Jonas Bergqvist received a final payment order for 245,000 SEK following a bankrupt condo deal. The payouts from Fjällteknik Jämtland HB covered the debt almost to the krona.",
      source: "Enforcement Authority / Bank Registry",
    },
    "valla-anteckning": {
      title: "Workshop Note · Glide Wax in Storage",
      summary: "Only Jonas Bergqvist uses the blue fluorine-free glide wax kept in his private service box.",
      body: "Viktor Sundell confirms that the workshop normally uses gray standard wax for rental skis. The specialty blue glide wax found on the key cabinet and in the wrench's paint residue belongs to Jonas Bergqvist's personal racing skis.",
    },
    "labb-jacka-request": {
      title: "Forensic Finding · Textile Fibers & Wax by Rear Door",
      summary: "Dark blue Gore-Tex fibers and blue glide wax recovered from the rear doorframe — ready for lab analysis.",
      body: "Technicians recovered two dark blue shell-jacket fibers and traces of blue glide wax from the spring-latch handle. Submit the sample to NFC for comparison against suspects' clothing and workshop gear.",
      lab: {
        pendingText: "NFC is analyzing shell-jacket fibers and wax composition (ready after 1 new clue)...",
      },
    },
    "labbsvar-valla-fibrer": {
      title: "NFC Lab Report · Fibers & Blue Glide Wax",
      summary: "100% match to Jonas Bergqvist's dark blue shell jacket and his private blue racing wax.",
      body: "NFC chemical spectral analysis confirms that the blue glide wax on the rear door handle, the key cabinet, and inside the wound edge shares the exact wax formulation as the wax in Jonas Bergqvist's private service box. The shell-jacket fibers match his dark blue operations-manager jacket.",
      stamp: "NFC MATCH",
      source: "National Forensic Center (NFC)",
    },
    "photo-torgsparet": {
      title: "Track Photo · Snow Path toward Åre Station",
      summary: "Fresh boot tracks in new snow from the valley station down toward Åre station and a dropped locker tag.",
      body: "At 20:30, police photographed a single set of boot tracks (size 43) along the footpath from Stjärntorget down to Åre station (600 m). Beside a snowbank lay a dropped red plastic tag from the station's ski storage.",
      photo: {
        alt: "Snowy footpath at dusk with clear boot tracks and a dropped red storage tag in the snow",
        hiddenClues: {
          "clue-bricka-17": "Dropped red locker tag from Åre station stamped with number #17",
        },
      },
    },
    "photo-e14-cctv": {
      title: "Traffic Camera · E14 at Såå (Between Åre & Duved)",
      summary: "Jonas Bergqvist's gray station wagon passes westbound toward Duved only at 19:26 — 36 minutes after his claimed departure.",
      body: "The Swedish Transport Administration's weather and traffic camera along E14 at Såå (halfway between Åre square and Duved) photographed all westbound vehicles during the evening.",
      photo: {
        alt: "Nighttime traffic camera image from a snowy highway showing a gray station wagon driving west in headlight beams",
        hiddenClues: {
          "clue-cctv-1926": "Jonas Bergqvist's gray station wagon passes Såå toward Duved at 19:26 — impossible to be in Duved at 19:02",
        },
      },
    },
    "mastlogg-are": {
      title: "Cell Tower Log · Åre Square, Station & Duved",
      summary: "Jonas's cell phone connects to Åre square at 19:08–19:21, never reaching Duved until 19:31.",
      body: "Carrier base-station logs for Jonas Bergqvist's work cell phone reveal his exact movements during the evening.",
      table: {
        headers: ["Time", "Cell Tower", "Notes"],
        rows: [
          ["18:42–19:19", "Åre Stjärntorget / Square", "Steady connection in Åre village (not heading toward Duved)"],
          ["19:21–19:23", "Åre Station South", "Brief stop by the station's ski storage"],
          ["19:26", "E14 Såå West", "Rapid movement westbound toward Duved"],
          ["19:31–19:50", "Duved Center", "Arrives at Värdshuset Duvedsbron only at 19:33"],
        ],
      },
    },
    "vittne-duved-servitor": {
      title: "Witness Statement · Server at Värdshuset Duvedsbron",
      summary: "Jonas Bergqvist walked in out of breath at 19:33 — not 19:02 — and asked for a receipt from an earlier table tab.",
      body: "The server at Värdshuset Duvedsbron confirms that Jonas Bergqvist did not walk in until 19:33 with snow on his shoulders and ordered a beer. The 19:02 receipt timestamp belonged to another open bar tab. He paid by card at 19:44.",
      source: "Jämtland Police · Witness Interview",
    },
    "beslag-skap-17": {
      title: "Seizure Report · Ski Locker #17, Åre Station",
      summary: "Inside ski locker #17 police found the bloodstained 46 mm wrench, spare card #44, and Henrik's safety binder.",
      body: "Using the dropped locker tag, police opened ski locker #17 in the basement corridor of Åre station at 21:10. Inside lay the lift workshop's 3.1 kg wrench with yellow paint and bloodstains, spare card #44 wrapped in a blue wax rag, and Henrik Lindström's missing 'Inspection 2026' safety binder.",
      stamp: "SEIZURE #17",
      source: "Jämtland Police · Seizure Report",
    },
    "labb-bultnyckel-request": {
      title: "Lab Request · Wrench from Ski Locker #17",
      summary: "Request DNA and fingerprint analysis on the 3.1 kg wrench.",
      body: "On the wrench handle there is a clear partial thumbprint in blue glide wax and blood spatter on the jaw. Submit the item for rush analysis.",
      lab: {
        pendingText: "NFC is analyzing blood traces and thumbprint on the wrench...",
      },
    },
    "labbsvar-bultnyckel": {
      title: "NFC Lab Report · 46 mm Wrench",
      summary: "Henrik Lindström's DNA on the wrench jaw; Jonas Bergqvist's thumbprint in blue glide wax on the handle.",
      body: "NFC confirms that the bloodstains on the wrench jaw match Henrik Lindström (probability > 99.99%) and that the yellow industrial lacquer matches the flakes in the wound edge. On the handle, Jonas Bergqvist's right thumbprint was lifted from blue glide wax.",
      stamp: "CONFIRMED MATCH",
      source: "National Forensic Center (NFC)",
    },
    "parkeringslogg-station": {
      title: "Parking App · Åre Station at 19:20",
      summary: "No 5-minute ticket was bought, but the station camera saw Jonas's gray wagon idling at 19:21.",
      body: "The exterior camera at Åre station's west entrance shows a gray station wagon stopping with hazard lights flashing at 19:21. A man in a dark blue shell jacket enters toward the ski lockers carrying a binder under his arm and emerges empty-handed at 19:23.",
      source: "Åre Station · CCTV",
    },
    "vader-rapport-are": {
      title: "SMHI Weather Log · Mountain Wind on Åreskutan",
      summary: "Severe westerly gusts of 18.4 m/s shut down the Kabinbanan at 18:40 and cleared Stjärntorget of people.",
      body: "The weather station on Åreskutan (1,274 m elevation) recorded 18.4 m/s at 18:35. The early closure left the area behind the valley station's rear door completely deserted around 19:00.",
      source: "SMHI / Alpine Weather Log",
    },
    "sammanfattning-tidslinje": {
      title: "Investigator's Reconstruction · 18:40–19:33",
      summary: "The complete 53-minute sequence from the last cable car to Jonas's late arrival in Duved.",
      body: "18:40 last cabin down · 18:48 Jonas takes card #44 in the break room · 19:09 enters through the annex rear door · 19:14 the assault · 19:18 exits the annex · 19:21 hides the wrench, card #44, and binder in ski locker #17 at Åre station · 19:26 passes E14 Såå · 19:33 arrives at Värdshuset Duvedsbron.",
      source: "Jämtland Police · Case Command",
    },
  },
  testimonies: {
    "test-viktor-alibi": {
      title: "Viktor Sundell cleared — Björnänge alibi confirmed",
      body: "Viktor produces his 19:12 diesel receipt and points out that only operations manager Jonas Bergqvist held a key to the break-room cabinet after 15:00 — where spare card #44 was kept.",
    },
    "test-astrid-alibi": {
      title: "Astrid Nyström cleared — staff meeting verified",
      body: "Astrid confirms the Tottbacken dispute was strictly formal and mentions Henrik said around 18:00 that he had uncovered 'invoice fraud in operations' own binder.'",
    },
    "test-clara-alibi": {
      title: "Clara Holmberg cleared — points to the invoices",
      body: "Clara hands over her copy of Henrik's warning text and confirms Henrik planned to report 260,000 SEK in fabricated invoices to Fjällteknik Jämtland HB at 20:00.",
    },
    "test-jonas-fakturor": {
      title: "Jonas Bergqvist pressed over 260,000 SEK",
      body: "Confronted with the Fjällteknik Jämtland HB bank statement and his 245,000 SEK debt notice, Jonas loses his composure and refuses to explain why the funds went to his personal debt account.",
    },
    "test-jonas-duved": {
      title: "Jonas Bergqvist's Duved alibi shattered",
      body: "Confronted with the E14 camera at Såå at 19:26, the Åre station cell log at 19:21, and the server's 19:33 arrival time, Jonas can no longer account for 36 crucial minutes.",
    },
  },
  interrogations: {
    "int-viktor": {
      success: "Viktor is cleared by the 19:12 diesel receipt and reveals who held the key to the cabinet storing spare card #44.",
    },
    "int-astrid": {
      success: "Astrid's alibi at Hotell Kutan Fjällgård is confirmed, and she points to invoice fraud in the operations binder.",
    },
    "int-clara": {
      success: "Clara's alibi at Åre station is verified, and Henrik's planned 20:00 police report comes into focus.",
    },
    "int-jonas-fakturor": {
      success: "Jonas cannot explain away the 260,000 SEK routed through Fjällteknik Jämtland HB — the motive is locked in!",
    },
    "int-jonas-duved": {
      success: "The Duved alibi collapses completely — the 19:26 E14 camera and cell log open the trail to ski locker #17 at Åre station!",
    },
  },
  timeline: {
    "tl-kabin-stangd": {
      title: "Last cable car reaches the valley station",
      detail: "Kabinbanan (421–1,274 m) shuts down in 18.4 m/s alpine winds.",
    },
    "tl-kort-44": {
      title: "Spare card #44 taken from break room",
      detail: "The cleaner sees Jonas Bergqvist unlock the key cabinet at Stjärntorget.",
    },
    "tl-mapp-hot": {
      title: "Henrik's email draft saved",
      detail: "Henrik prepares his board email and 20:00 police report.",
    },
    "tl-in-annex": {
      title: "Rear door unlocked with card #44",
      detail: "The RFID reader logs entry while Viktor is proven to be in Björnänge.",
    },
    "tl-overfall": {
      title: "Assault in the technical annex",
      detail: "Henrik's GPS watch shatters and the workbench sensor logs 4.2 G.",
    },
    "tl-motiv-260": {
      title: "260,000 SEK in fake invoices",
      detail: "Three payouts to Fjällteknik Jämtland HB cover Jonas's private debts.",
    },
    "tl-skap-17": {
      title: "Stop at Åre station (ski locker #17)",
      detail: "The wrench, card #44, and safety binder are hidden in locker #17.",
    },
    "tl-flykt-e14": {
      title: "E14 camera at Såå",
      detail: "Jonas's wagon drives west toward Duved 36 minutes later than claimed, arriving at 19:33.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Valley Station Annex",
      prompt: "At what exact time did the assault occur inside the technical annex? Enter the timestamp you can prove.",
      placeholder: "Time (e.g. 19:00)",
      answers: ["19:14", "1914", "19.14"],
      hints: [
        "Compare the valley station sensor log with the details in the annex crime scene photo.",
        "Zoom in at the bottom left of the crime scene photo — Henrik's shattered GPS sports watch shows an exact minute.",
        "Both the shattered GPS watch and the workbench shock sensor (4.2 G) point to exactly 19:14.",
      ],
      stageHints: [
        { focusLabel: "Crime scene & sensor log", text: "Compare the valley station sensor log with the items in the crime scene photo." },
        { focusLabel: "GPS sports watch", text: "Inspect the floor at the bottom left of the annex photo — Henrik's shattered sports watch lies there." },
        { focusLabel: "Exact timestamp", text: "The assault happened at 19:14, confirmed by both the sports watch and the workbench sensor." },
      ],
      introAudioTranscript:
        "Case File seven. Stage one. The valley station annex. After the Åre cable car shuts down in fierce mountain winds, alpine course architect Henrik Lindström is found dead at Stjärntorget and his safety binder is missing. Examine the crime scene, the sensor log, and the shattered sports watch on the floor to establish the exact minute of the assault.",
      englishIntroAudioUrl: "/audio/en/are/intro-etapp-1.mp3",
      success: "19:14 confirmed — now inspect the RFID log and the service card that unlocked the rear door five minutes earlier.",
    },
    "etapp-2": {
      title: "Stage 2 · The Service Card in the Storm",
      prompt: "What was the number of the spare service card that unlocked the annex rear door at 19:09?",
      placeholder: "Card number (e.g. 44)",
      answers: ["44", "#44", "card 44", "card #44", "service card 44", "spare card 44"],
      hints: [
        "Check Viktor Sundell's alibi in Björnänge and compare it with the RFID registry.",
        "Inspect the forensic photo of the break-room key cabinet — which hook is empty?",
        "The rear door was unlocked at 19:09 using spare card #44, stored in the break-room cabinet.",
      ],
      stageHints: [
        { focusLabel: "Alibi & RFID", text: "Question Viktor Sundell with the Björnänge diesel receipt and the RFID registry." },
        { focusLabel: "Key cabinet", text: "Zoom in on the forensic photo of the break-room key cabinet to see which spare card was taken." },
        { focusLabel: "Card number", text: "Spare card #44 was used at 19:09 — enter 44." },
      ],
      introAudioTranscript:
        "Stage two. The service card in the storm. At nineteen oh-nine, the annex rear door was unlocked electronically by someone who knew the break-room routine. Check the alibis from Björnänge, Tottbacken, Åre station, and Duved, and determine which service card was used.",
      englishIntroAudioUrl: "/audio/en/are/intro-etapp-2.mp3",
      success: "Spare card #44 confirmed — now uncover why Henrik planned to go to the police at 20:00.",
    },
    "etapp-3": {
      title: "Stage 3 · The Hidden Invoices",
      prompt: "What total amount (in SEK) was paid out on the three fake invoices to Fjällteknik Jämtland HB?",
      placeholder: "Amount in SEK (e.g. 100 000)",
      answers: ["260 000", "260000", "260,000", "260 000 sek", "260000 sek", "260,000 sek", "260 000 kr", "260000 kr"],
      hints: [
        "Add up the three invoices in the Fjällteknik Jämtland HB statement and press Jonas in questioning.",
        "Look at the red-circled total in the invoice photo (85,000 + 90,000 + 85,000 SEK).",
        "The three fabricated invoices total exactly 260,000 SEK.",
      ],
      stageHints: [
        { focusLabel: "Corporate statement", text: "Confront Jonas Bergqvist with the corporate bank statement and his private collection notice." },
        { focusLabel: "Invoice photo", text: "Mark the red-circled total on the document photo from the invoice binder." },
        { focusLabel: "Exact amount", text: "A total of 260,000 SEK was paid out to Fjällteknik Jämtland HB." },
      ],
      introAudioTranscript:
        "Stage three. The hidden invoices. Inside Henrik's safety binder was proof that fabricated invoices had been siphoned out of operations. Review the corporate bank statement, the invoice binder, and the forensic lab traces to establish the exact amount embezzled.",
      englishIntroAudioUrl: "/audio/en/are/intro-etapp-3.mp3",
      success: "260,000 SEK in fake invoices proven — now follow the getaway via Åre station and E14 toward Duved.",
    },
    "etapp-4": {
      title: "Stage 4 · The Trail to Åre Station & E14",
      prompt: "In which numbered ski locker at Åre station were the wrench, spare card #44, and Henrik's safety binder found?",
      placeholder: "Locker number (e.g. 17)",
      answers: ["17", "#17", "locker 17", "locker #17", "ski locker 17", "ski locker #17"],
      hints: [
        "Confront Jonas with the 19:26 E14 camera, the cell tower log, and the server in Duved.",
        "Inspect the dropped red tag on the track photo toward Åre station and await NFC's report on the wrench.",
        "Everything was seized from ski locker #17 at Åre station.",
      ],
      stageHints: [
        { focusLabel: "Duved alibi", text: "Question Jonas about his claimed 18:50 departure using the E14 camera, cell tower log, and server statement." },
        { focusLabel: "Dropped locker tag", text: "Zoom in on the red plastic tag in the snow on the track photo along the path to Åre station." },
        { focusLabel: "Locker number", text: "The murder weapon and safety binder were found in ski locker #17 — enter 17." },
      ],
      introAudioTranscript:
        "Stage four. The trail to Åre station and E14. At nineteen eighteen the annex rear door clicks shut, yet Jonas's car isn't caught on E14 toward Duved until eight minutes later. Follow the boot tracks in fresh snow, break the Duved alibi, and find where the weapon and binder were hidden.",
      englishIntroAudioUrl: "/audio/en/are/intro-etapp-4.mp3",
      success: "Ski locker #17 and the NFC match on the wrench lock the entire chain — time for the final accusation!",
    },
    "etapp-5": {
      title: "Stage 5 · The Accusation — The Last Ride in Åre",
      prompt: "Name the culprit, motive, murder weapon, crime scene, time window, and decisive evidence in your final accusation.",
      hints: [
        "Choose the suspect whose private debt account received 260,000 SEK and whose car passed Såå at 19:26.",
        "Combine spare card #44, the 46 mm wrench (3.1 kg), and the seizure in ski locker #17.",
        "Accuse Jonas Bergqvist for the 19:14 assault in the technical annex with the 46 mm wrench to cover up 260,000 SEK in fake invoices.",
      ],
      stageHints: [
        { focusLabel: "Culprit", text: "Who had access to the key cabinet, blue glide wax, and a shattered Duved alibi?" },
        { focusLabel: "Weapon & evidence", text: "Point to the 46 mm wrench, ski locker #17, the 19:26 E14 camera, and the 260,000 SEK." },
        { focusLabel: "Complete accusation", text: "Jonas Bergqvist · 260,000 SEK in fake invoices · 46 mm wrench · valley station annex · 19:14." },
      ],
      introAudioTranscript:
        "Stage five. Final accusation. You have the timestamp nineteen fourteen, the stolen spare card, the two hundred sixty thousand kronor motive, and the seizure in ski locker seventeen. Present your full case against the killer.",
      englishIntroAudioUrl: "/audio/en/are/intro-etapp-5.mp3",
      success: "The prosecution holds at every link — The Last Ride in Åre is solved!",
    },
  },
  solution: {
    brokenAlibi:
      "Claimed he drove from Åre at 18:50 and arrived in Duved at 19:02 — yet the E14 camera at Såå caught him only at 19:26 and the server saw him walk in at 19:33.",
    motive:
      "Cover up 260,000 SEK in fake invoices via Fjällteknik Jämtland HB that paid off his 245,000 SEK private debt before Henrik reported him to police at 20:00.",
    decisive:
      "Spare card #44 at 19:09, E14 camera at Såå at 19:26, Åre station cell log at 19:21, NFC match on blue glide wax, and the seizure in ski locker #17.",
    summary:
      "Jonas Bergqvist took Viktor's spare card #44 from the break room at 18:48, struck down Henrik Lindström in the valley station annex with a 3.1 kg wrench at 19:14, hid the weapon and safety binder in ski locker #17 at Åre station at 19:21, and drove west toward Duved only at 19:26.",
    reveal: [
      "Henrik Lindström uncovered that three invoices totaling 260,000 SEK to Fjällteknik Jämtland HB were fake bills approved by Jonas Bergqvist and planned to call police at 20:00.",
      "The funds had been routed straight to Jonas's private debt account to cover a 245,000 SEK overdue debt.",
      "Instead of driving to Duved at 18:50, Jonas took Viktor's spare card #44 from the break room at 18:48, unlocked the annex rear door at 19:09, and struck Henrik down at 19:14 with the workshop's 46 mm wrench.",
      "At 19:21 he hid the wrench, spare card #44, and the safety binder in ski locker #17 at Åre station, passed the E14 camera at Såå at 19:26, and arrived at Värdshuset Duvedsbron only at 19:33.",
      "The traffic camera, cell tower log, Duved witness, NFC match on the blue glide wax, and the ski locker #17 seizure bind him beyond doubt.",
    ],
    motives: {
      "motive-jonas-260000": "Cover up 260,000 SEK in fake slope-anchor invoices via Fjällteknik Jämtland HB before the 20:00 police report",
      "motive-astrid-tottbacken": "Stop Henrik's new ski-run layout that threatened Hotell Kutan Fjällgård's entrance at Tottbacken",
      "motive-clara-fond": "Take control of Jämtlands Alpinfond's resort budget",
      "motive-torsten-automat": "Protest the automation of the old Kabinbanan workshop",
    },
    decisiveOptions: {
      "decisive-are-tech": "Spare card #44 at 19:09, E14 Såå camera 19:26, Åre station cell log 19:21, blue glide wax & ski locker #17 seizure",
      "decisive-viktor-kort": "Spare card #44 was registered to Viktor Sundell",
      "decisive-astrid-brak": "Astrid Nyström raised her voice at Henrik at Stjärntorget in the afternoon",
      "decisive-torsten-kritik": "Torsten Molin had written critical op-eds against the remodel",
    },
    prosecution: {
      culprit: ["jonas", "jonas bergqvist", "bergqvist"],
      motive: ["260 000", "260000", "260,000", "invoice", "fake", "fjällteknik", "debt", "embezzl", "fraud"],
      weapon: ["wrench", "46 mm", "46mm", "bolt wrench", "steel tool", "spanner"],
      scene: ["annex", "valley station", "stjärntorget", "kabinbanan", "are", "åre", "cable car"],
      window: ["19:14", "1914", "19.14", "19:09", "19:18"],
    },
    resolution: {
      introText:
        "The mountain wind has died down over Åreskutan, and every piece of the investigation is now on the table. Your accusation is reviewed point by point.",
      culprit: {
        correctLabel: "Jonas Bergqvist",
        explanation:
          "The Fjällbanan Drift AB operations manager held the key to the break-room cabinet after 15:00, left traces of his private blue glide wax, and was exposed by the E14 traffic camera.",
      },
      motive: {
        correctLabel: "260,000 SEK in fake invoices (Fjällteknik Jämtland HB)",
        explanation:
          "Three fabricated invoices totaling 260,000 SEK had been routed to Jonas's personal debt account. Henrik Lindström had his board email drafted and planned to report him at 20:00.",
      },
      weapon: {
        correctLabel: "46 mm forged-steel wrench (3.1 kg)",
        explanation:
          "The lift workshop's yellow-marked wrench matches the wound pattern, the paint flakes in the wound edge, and carried both Henrik's DNA and Jonas's thumbprint in blue glide wax.",
      },
      scene: {
        correctLabel: "Kabinbanan Technical Annex at Stjärntorget",
        explanation:
          "The assault took place inside the locked annex at 421 m elevation after the killer unlocked the rear door with stolen spare card #44.",
      },
      window: {
        correctLabel: "19:14 (inside 19:09–19:18)",
        explanation:
          "The RFID reader logged entry at 19:09, Henrik's shattered GPS watch and the workbench sensor (4.2 G) locked the strike to exactly 19:14, and the door closed at 19:18.",
      },
      evidence: {
        correctLabel: "19:26 E14 camera, cell log, blue wax & ski locker #17",
        explanation:
          "The Såå traffic camera at 19:26 and the Duved server (19:33 arrival) shattered the alibi, while ski locker #17 at Åre station yielded the weapon, card #44, and the safety binder.",
      },
      epilogue:
        "When police confronted Jonas Bergqvist with NFC's thumbprint in blue glide wax and the seizure from ski locker #17, he broke his silence. The next morning, as Easter sunlight returned to Åreskutan's 1,420-meter summit, the Kabinbanan resumed service — this time with full transparency over its safety routines.",
      audioTranscript:
        "The investigation at the Åre Kabinbanan is closed. When the final cable car shut down in eighteen-meter-per-second winds at eighteen forty, Jonas Bergqvist believed the storm would give him an airtight cover. Henrik Lindström had just uncovered that Jonas approved three fake invoices totaling two hundred sixty thousand kronor to his own shell partnership, Fjällteknik Jämtland HB, to pay off private debts, and planned to call the police at eight o'clock. Instead of driving nine kilometers along E14 to Duved, Jonas took his colleague's spare card number forty-four from the break room at eighteen forty-eight, slipped in through the annex rear door at nineteen oh-nine, and struck Henrik down at nineteen fourteen with the workshop's forty-six-millimeter wrench. At nineteen twenty-one he hid the weapon, the card, and the safety binder in ski locker seventeen at Åre station, passed the traffic camera at Såå only at nineteen twenty-six, and walked into the inn in Duved at nineteen thirty-three. With the cell tower log, the E14 camera, the blue glide wax, and the seizure from ski locker seventeen, Jonas Bergqvist is tied to the crime beyond doubt.",
      englishAudioUrl: "/audio/en/are/are-upplosning.mp3",
    },
  },
  map: {
    regionLabel: "Åre, Åreskutan, Björnänge & Duved · Jämtland",
    waterLabels: ["ÅRESJÖN"],
    locations: {
      dalstationen: {
        label: "Valley Station · Technical Annex",
        sublabel: "Crime scene · 19:14 (421 m)",
      },
      bergstationen: {
        label: "Kabinbanan Mountain Station",
        sublabel: "1,274 m · closed 18:40",
      },
      "kutan-fjallgard": {
        label: "Hotell Kutan Fjällgård",
        sublabel: "Tottbacken · 450 m",
      },
      "are-station": {
        label: "Åre Station · Ski Locker #17",
        sublabel: "Camera & seizure at 19:21",
      },
      bjornange: {
        label: "Björnänge Vinterservice",
        sublabel: "E14 east · 5 km",
      },
      "saa-kamera": {
        label: "E14 Camera at Såå",
        sublabel: "Wagon westbound at 19:26",
      },
      "mast-are": {
        label: "Cell Towers · Åre Square & Duved",
        sublabel: "Cell log 19:14–19:33",
      },
      duved: {
        label: "Duved · Värdshuset Duvedsbron",
        sublabel: "Arrival 19:33 · 9 km",
      },
    },
    routes: {
      "r-kabinbanan": { distanceLabel: "2.9 km (+853 m)", timeLabel: "7 min cable car" },
      "r-dal-station": { distanceLabel: "600 m", timeLabel: "8 min walk" },
      "r-are-bjornange": { distanceLabel: "5 km E14", timeLabel: "6 min drive" },
      "r-are-saa": { distanceLabel: "E14 west", timeLabel: "5 min drive" },
      "r-saa-duved": { distanceLabel: "9 km total", timeLabel: "10 min drive" },
    },
  },
};
