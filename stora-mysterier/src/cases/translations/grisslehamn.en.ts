import type { CaseTranslation } from "../localize";

export const grisslehamnEn: CaseTranslation = {
  caseId: "grisslehamn-pilot",
  locale: "en",
  title: "The Mystery at Grisslehamn Ferry Terminal",
  subtitle: "A case from the Roslagen dossier archive",
  location: "Grisslehamn Ferry Terminal, Roslagen",
  duration: "90–150 minutes",
  victim: "Erik Sandell, 58, investigative local journalist and former harbor auditor",
  disclaimer:
    "All people, companies, vessels, and events in this case are fictional. The places in Roslagen — Grisslehamn, Väddö, Norrtälje, Singö, Älmsta, and the Sea of Åland — are real.",
  intro:
    "On Friday evening, September 18, Erik Sandell is found dead by Grisslehamn's South Pier, right beside the Grisslehamn ferry terminal. Police initially call it a drowning. You have been handed the sealed dossier. Five people had reason to want Erik silenced. The evening's timestamps, receipts, and harbor ledgers contradict one another — and someone has already started scrubbing the harbor paperwork.",
  missFeedback:
    "That claim isn't shaken by this combination of evidence. Choose the right statement and present the exhibits that actually contradict it.",
  cooldownFeedback: "I'm not answering any more guesses — talk to my lawyer.",
  catalog: {
    locationLabel: "Grisslehamn, Roslagen",
    durationLabel: "90–150 minutes",
    playersLabel: "1–4 phones + optional TV",
    teaser:
      "On a dark autumn evening a local journalist is found dead by the ferry terminal in Grisslehamn. Examine receipts, texts, CCTV frames, and witness interviews — each phone gets its own puzzle pieces while the TV becomes your shared investigation board.",
    highlights: [
      "One-time purchase €9 — no subscription",
      "1–4 phones play together in real time",
      "Optional big-screen investigation board on TV or laptop",
      "Game code valid for 7 days from start",
    ],
    badge: "Dossier 01",
    giftPlaceholder: "Enjoy the night! Gather the crew and solve the mystery at Grisslehamn Ferry Terminal.",
  },
  suspects: {
    ingrid: {
      role: "Harbor Master at Grisslehamn Guest Harbor",
      profile:
        "Has run the harbor for eleven years. Meticulous, terse, and careful that the ledger looks spotless for the municipality. Erik was a harbor auditor before becoming a journalist, and the two have clashed over berth fees before.",
      claimedAlibi:
        "Says she locked the harbor office at 21:24 and sat at home working on the annual accounts until 22:00.",
      claims: {
        "ingrid-hem": "I went home at 21:24 when the alarm was set.",
        "ingrid-bokslut": "I was at home doing the annual accounts until 22:00.",
        "ingrid-traff": "I never met Erik out on the South Pier.",
      },
      testimonyAudio: {
        durationHint: "0:33",
        transcript:
          "I locked the office. The alarm went on at twenty-four past, you can check the log. Then I went home. Closing the books takes time, I worked on it until ten. Erik texted, I replied, and then it went quiet. No. I didn't meet him at the pier. I heard nothing. The harbor was empty when I left.",
        voiceDirection:
          "Low, controlled harbor-master voice. Clear throat before 'twenty-four past', then rush the timestamp. Pause and flatten on 'No'. Defensive spike on 'I didn't meet him at the pier'. Do not sound theatrical.",
        englishAudioUrl: "/audio/en/grisslehamn/ingrid.mp3",
      },
    },
    mats: {
      role: "First Mate on M/S Väddöfjord",
      profile:
        "Works the evening crossing to Eckerö for Roslagens Rederi AB. Known for keeping to schedule — and for turning curt whenever anyone asks about cargo in the forward hold.",
      claimedAlibi:
        "Says he departed Grisslehamn Ferry Terminal on the 21:15 sailing. The crossing takes about two hours, so he couldn't have been back until after midnight.",
      claims: {
        "mats-tur": "We cast off at 21:15 per the timetable.",
        "mats-ombord": "I was aboard from 21:00 and never went ashore.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "The timetable says twenty-one fifteen. We cast off. The crossing takes two hours, so I wasn't back until after midnight. I was aboard. All evening. Coffee? That receipt... the pump was acting up. I stepped ashore for a minute. But I never touched him. Ask anyone who saw us leave.",
        voiceDirection:
          "Gruff, impatient first mate. Recite the timetable too cleanly, almost rehearsed. Stumble on 'Coffee?' and drop volume on 'the pump'. Sharp denial on 'I never touched him'.",
        englishAudioUrl: "/audio/en/grisslehamn/mats.mp3",
      },
    },
    lena: {
      role: "Gallery Owner in Norrtälje",
      profile:
        "Runs Galleri Norrtälje Kaj. Sold Erik a marine painting last spring. Erik had started asking awkward questions about its provenance, and Lena needs a spotless reputation ahead of the autumn sale.",
      claimedAlibi: "Says she was at an exhibition opening in Norrtälje from 19:00 to 23:00.",
      claims: {
        "lena-vernissage": "I never left Norrtälje during the exhibition opening.",
      },
      testimonyAudio: {
        durationHint: "0:27",
        transcript:
          "The opening started at seven. I stood in the gallery until eleven. People saw me. There are receipts, go look. Erik and I disagreed about the painting, I won't pretend otherwise. But I didn't drive out to Grisslehamn. Forty-five minutes each way — you don't slip out and back on a night like that.",
        voiceDirection:
          "Cool, precise gallerist. Slight dryness on 'disagreed about the painting'. No panic. Stress 'didn't drive out' and the forty-five minutes as a practical fact, not a plea.",
        englishAudioUrl: "/audio/en/grisslehamn/lena.mp3",
      },
    },
    oskar: {
      role: "Marine Mechanic at Väddö Varv & Marina",
      profile:
        "Works in Älmsta by Väddö Canal, about fifteen minutes from Grisslehamn. Erik wrote about shipyard runoff last spring. Oskar also owes Erik money for an old boat engine.",
      claimedAlibi:
        "Says he was in the workshop in Älmsta until 22:40 and only heard about the death on the radio.",
      claims: {
        "oskar-varv": "I never left Väddö Varv & Marina that evening.",
      },
      testimonyAudio: {
        durationHint: "0:28",
        transcript:
          "I clocked in at twenty forty in Älmsta. There's a camera on the ceiling, check it yourself. I was angry with Erik, sure. He wrote about the yard. But I stayed in the workshop. It's fifteen minutes to Grisslehamn, and I'm on camera at twenty-one forty-two. I only heard about it on the radio.",
        voiceDirection:
          "Young, tired mechanic. Honest irritation on 'angry with Erik'. Then slower, almost relieved, when pointing to the camera timestamp. No swagger.",
        englishAudioUrl: "/audio/en/grisslehamn/oskar.mp3",
      },
    },
    henrik: {
      role: "Municipal Commissioner & Co-owner of Roslagen Kustutveckling AB",
      profile:
        "Pushing to redevelop the South Pier into waterfront apartments. Erik had filed public-records requests on the company. Henrik speaks softly and likes to cite the municipal calendar.",
      claimedAlibi:
        "Says he attended a municipal official dinner in Norrtälje until 22:30.",
      claims: {
        "henrik-middag": "I never left the dinner in Norrtälje before 22:30.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "Dinner started at seven. I stayed put. The municipal calendar, the seating chart, the bill. Twenty-one forty-one I paid, it's right there. I wanted to stop the article, I admit that. Land development is sensitive. But I didn't want him dead. At twenty-one forty-two I was in Norrtälje. Forty-five minutes to Grisslehamn — you know that.",
        voiceDirection:
          "Soft-spoken municipal politician. Even pace, almost bored, until 'wanted to stop the article' where the voice tightens. Recover composure on the travel time. Never raise the volume.",
        englishAudioUrl: "/audio/en/grisslehamn/henrik.mp3",
      },
    },
  },
  evidence: {
    polisrapport: {
      title: "Police Report, Grisslehamn",
      stamp: "POLICE · NORRTÄLJE",
      source: "Response Sept 18, Grisslehamn South Pier",
      summary: "Crime scene, initial assessment, and a witness account of a brief argument.",
      body:
        "At 21:58 Erik Sandell is found in the water by Grisslehamn's South Pier, roughly fifty meters from Grisslehamn Ferry Terminal and Grisslehamn Marina. Initial assessment: drowning. A gash on the temple is noted but attributed to falling against the pier. A jogger heard a short argument just before 21:45. According to the witness, the ferry M/S Väddöfjord was still moored at the quay even though the evening timetable lists a 21:15 departure. The victim was an investigative local journalist and former harbor auditor. Five people in his orbit had reason to fear what he was about to publish.",
    },
    obduktion: {
      title: "Preliminary Autopsy Report",
      stamp: "FORENSIC MEDICINE",
      source: "Report No. 18-0918-GS",
      summary: "Cause of death, injuries, and time window.",
      body:
        "Cause of death: blunt-force trauma to the left temple, followed by drowning. The injury is inconsistent with a simple fall into the water. Traces of brass and tar are present in the wound. The victim's wristwatch stopped at 21:42 from the impact against the pier. Core temperature and water in the lungs place death between 21:35 and 21:50. Stomach contents show a late cup of coffee, no significant alcohol. The initial classification as an accidental drowning does not hold up.",
      table: {
        meta: ["Forensic Medicine · preliminary", "Case Erik Sandell"],
        headers: ["Item", "Finding"],
        rows: [
          ["Location", "South Pier, Grisslehamn"],
          ["Watch", "Stopped 21:42"],
          ["Time of death window", "21:35–21:50"],
          ["Primary injury", "Blunt-force trauma, left temple"],
          ["Secondary", "Drowning"],
          ["Trace residue", "Brass and tar"],
        ],
      },
      audioCaption: "Voiced autopsy report (0:37)",
      englishAudioUrl: "/audio/en/grisslehamn/obduktion.mp3",
      transcript:
        "Preliminary autopsy report, case Erik Sandell. Cause of death: blunt-force trauma to the left temple, followed by drowning. The injury is inconsistent with a simple fall into the water. Traces of brass and tar are present in the wound. The victim's wristwatch stopped at nine forty-two P.M. from the impact against the pier. Core temperature and water in the lungs place death between nine thirty-five and nine fifty P.M. Stomach contents show a late cup of coffee, and no significant alcohol. The initial classification as an accidental drowning does not hold up.",
    },
    karta: {
      title: "Sketch of the Ferry Terminal, Marina & South Pier",
      stamp: "HARBOR OFFICE",
      source: "Investigation Working Map",
      summary: "Harbor office, kiosk, ferry terminal, marina, South Pier, and inland roads.",
      body:
        "The body was found at Grisslehamn's South Pier, between the ferry terminal and the marina. From the harbor office you can see the kiosk, but not the outer pier head. Väddö Varv & Marina is in Älmsta by Väddö Canal, roughly a 15-minute drive. Singö is about the same distance. Norrtälje is roughly 45 minutes away via roads 283 and 76. Anyone sitting in Norrtälje at 21:41 could not have been standing on the pier at 21:42.",
    },
    sms: {
      title: "SMS Thread between Erik and Ingrid",
      stamp: "PHONE · SEIZED",
      source: "Extract from Erik Sandell's Cell Phone",
      summary: "A short exchange from that evening, reproduced exactly as found on the phone.",
      body:
        "21:08 Erik: I'm at the ferry terminal. Bring the ledger.\n21:11 Ingrid: I'll come down once I've locked up.\n21:19 Erik: The ferry hasn't left. Mats is still on the quay.\n21:24 Ingrid: Heading home now. Talk to him yourself.",
      smsThread: [
        { text: "I'm at the ferry terminal. Bring the ledger." },
        { text: "I'll come down once I've locked up." },
        { text: "The ferry hasn't left. Mats is still on the quay." },
        { text: "Heading home now. Talk to him yourself." },
      ],
    },
    tidtabell: {
      title: "Ferry Timetable, M/S Väddöfjord",
      stamp: "ROSLAGENS REDERI AB",
      source: "Printed Evening Timetable, Sept 18",
      summary: "The printed evening sailing that Mats Ek relies on.",
      body:
        "Friday, September 18. Grisslehamn Ferry Terminal–Eckerö. Scheduled departure 21:15. Crossing over the Sea of Åland takes approx. two hours. Arrival Eckerö 00:15 Åland time, which is 23:15 Swedish time. First Mate: Mats Ek. This is the timetable Mats points to. It says nothing about delays.",
      table: {
        meta: ["M/S Väddöfjord", "Roslagens Rederi AB"],
        headers: ["Event", "Time", "Location"],
        rows: [
          ["Scheduled departure", "21:15", "Grisslehamn Ferry Terminal"],
          ["Crossing", "approx. 2 hours", "Sea of Åland"],
          ["Arrival, Åland time", "00:15", "Eckerö"],
          ["Arrival, Swedish time", "23:15", "Eckerö"],
        ],
      },
    },
    hamnliggare: {
      title: "Harbor Ledger, Amended Page",
      stamp: "GUEST HARBOR",
      source: "Loose sheet from the harbor ledger",
      summary: "The handwritten actual departure missing from the printed timetable.",
      body:
        "M/S Väddöfjord. Scheduled departure 21:15. Actual departure 21:48. Cause: port-side pump fault. First Mate Ek ashore 21:32–21:38. Signature missing. The sheet was slipped loosely into the ledger. With a two-hour crossing, arrival in Eckerö would have been approx. 00:48 Åland time, 23:48 Swedish time.",
      table: {
        meta: ["Harbor Ledger · loose sheet", "Friday Sept 18"],
        headers: ["Vessel", "Scheduled", "Actual", "Cause"],
        rows: [["M/S Väddöfjord", "21:15", "21:48", "Port-side pump"]],
      },
    },
    kajplatser: {
      title: "Berth Register, Grisslehamn Marina",
      stamp: "MARINA",
      source: "Guest Berth Logbook",
      summary: "A berth entry that was crossed out and rewritten.",
      body:
        "Berth B-14 is listed as empty in the clean copy. Beneath the crossing-out, a boat appears: arrival 17:40, paid cash, no guest name. In the margin someone wrote RKAB. The berth is the closest one to the South Pier. The logbook is maintained by the harbor master.",
      table: {
        meta: ["Berth Register", "September 18"],
        headers: ["Berth", "Clean Copy", "Under Crossing-out"],
        rows: [
          ["B-12", "Guest, overnight", "—"],
          ["B-14", "Empty", "Arr. 17:40 · cash · RKAB"],
          ["B-15", "Empty", "—"],
        ],
      },
    },
    kvitto: {
      title: "Torn Cash Register Receipt",
      stamp: "HARBOR KIOSK",
      source: "Receipt No. 1842",
      summary: "Four strips from the harbor kiosk. Each phone receives its own piece.",
      body:
        "The receipt was torn into four pieces. Together they prove Mats Ek stood at the kiosk at 21:36 buying coffee because the ferry had not yet departed.",
      photo: { alt: "Four torn receipt strips in a wastebasket" },
      fragments: {
        "kvitto-1": { label: "Part 1", body: "KAJENS KIOSK\nGRISSLEHAMN HARBOR KIOSK\nReceipt No. 1842" },
        "kvitto-2": { label: "Part 2", body: "Date: Sept 18\nTime: 21:36\nTill: Grisslehamn Ferry Terminal" },
        "kvitto-3": { label: "Part 3", body: "Customer: Mats Ek\nItem: Coffee, black\nAmount: 28 SEK" },
        "kvitto-4": {
          label: "Part 4",
          body: "Note in margin:\n\"Vessel still moored. The pump. Not aboard.\"",
        },
      },
      table: {
        meta: ["Harbor Kiosk", "Receipt 1842"],
        headers: ["Time", "Customer", "Item", "Location"],
        rows: [["21:36", "Mats Ek", "Coffee, black", "Grisslehamn Ferry Terminal"]],
      },
    },
    "vittne-pir": {
      title: "Witness Statement, Jogger by the South Pier",
      stamp: "INTERVIEW",
      source: "Witness Siv Åkerlund",
      summary: "What was seen on the pier just after half past nine.",
      body:
        "Siv Åkerlund jogged past the South Pier. At 21:31 she saw a woman in a navy harbor jacket walking out toward the pier head alongside a man carrying a camera bag. At 21:44 she heard a short shout and a splash. She did not see the blow. The woman was gone when she turned around. A man in a captain's jacket was visible by the kiosk, not on the pier.",
    },
    vernissage: {
      title: "Exhibition Program & Card Receipts, Norrtälje",
      stamp: "GALLERI NORRTÄLJE KAJ",
      source: "Opening Night Sept 18",
      summary: "Lena Vinter's alibi can be tested against real driving time.",
      body:
        "Galleri Norrtälje Kaj. Opening night Sept 18, 19:00–23:00. Card purchases at 21:27 by Lena Vinter (186 SEK) and at 22:11 (94 SEK). Both transactions occurred in Norrtälje. The drive between Norrtälje and Grisslehamn takes approx. 45 minutes via roads 283 and 76. Lena could not have been on the South Pier at 21:42.",
      table: {
        meta: ["Galleri Norrtälje Kaj", "Card Terminal"],
        headers: ["Time", "Cardholder", "Amount", "Town"],
        rows: [
          ["21:27", "Lena Vinter", "186 SEK", "Norrtälje"],
          ["22:11", "Lena Vinter", "94 SEK", "Norrtälje"],
        ],
      },
    },
    larmlogg: {
      title: "Alarm Log, Harbor Office",
      stamp: "ALARM · GUEST HARBOR",
      source: "Harbor Office Access System",
      summary: "When the office was armed — and what the motion sensor recorded afterward.",
      body:
        "At 21:24 the harbor office alarm is armed. Ingrid Holm is right about that timestamp. At 21:33 the motion sensor on the walkway toward the South Pier registers someone leaving the office side. At 21:51 the office is opened from inside without disarming normally — the night code is used. Anyone who went home at 21:24 should not have triggered the pier walkway at 21:33.",
      table: {
        meta: ["Access System", "Harbor Office"],
        headers: ["Time", "Event", "Zone"],
        rows: [
          ["21:24", "Alarm armed", "Office"],
          ["21:33", "Motion", "Walkway toward South Pier"],
          ["21:51", "Night code, door entry", "Office"],
        ],
      },
    },
    telefonlista: {
      title: "Cell Tower Connections, Evening of Sept 18",
      stamp: "TELECOM OPERATOR",
      source: "Traffic Data Request",
      summary: "Which masts the suspects' phones connected to around the time of death.",
      body:
        "Erik's phone sends its last signal at 21:42 via the Grisslehamn Harbor mast. Ingrid Holm's phone connects to the exact same mast at 21:41 and 21:49 — not her home mast in the village. Mats Ek's phone is at the ferry terminal at 21:36. Lena Vinter and Henrik Lind stay on Norrtälje masts from 21:27–22:11. Oskar Berg stays on Älmsta at 21:42.",
      table: {
        meta: ["Traffic Data", "September 18"],
        headers: ["Time", "Subscriber", "Cell Tower"],
        rows: [
          ["21:36", "Mats Ek", "Grisslehamn Ferry Terminal"],
          ["21:41", "Ingrid Holm", "Grisslehamn Harbor"],
          ["21:42", "Erik Sandell", "Grisslehamn Harbor"],
          ["21:42", "Oskar Berg", "Älmsta"],
          ["21:27", "Lena Vinter", "Norrtälje"],
          ["21:41", "Henrik Lind", "Norrtälje"],
          ["21:49", "Ingrid Holm", "Grisslehamn Harbor"],
        ],
      },
    },
    bankoverforing: {
      title: "Torn Cash Ledger & Bank Statement",
      stamp: "FINANCES",
      source: "Harbor Cash Report & Bank Extract",
      summary: "Four strips. A sum goes missing between the developer and the harbor till.",
      body:
        "Roslagen Kustutveckling AB transferred 18,500 SEK to Ingrid Holm on September 12, labeled 'quay consulting'. The exact same sum is missing from the harbor's cash ledger for B-14. Erik had circled the figure.",
      fragments: {
        "bank-1": { label: "Part 1", body: "ROSLAGEN KUSTUTVECKLING AB\nTransfer Sept 12" },
        "bank-2": { label: "Part 2", body: "Recipient: Ingrid Holm\nReference: quay consulting" },
        "bank-3": { label: "Part 3", body: "Amount: 18,500 SEK\nNot recorded in harbor till" },
        "bank-4": { label: "Part 4", body: "Erik's note:\n\"B-14. Same sum. Ask her.\"" },
      },
      table: {
        meta: ["Bank Statement · Harbor Till", "September"],
        headers: ["Date", "From", "To", "Amount", "Reference"],
        rows: [["Sept 12", "Roslagen Kustutveckling AB", "Ingrid Holm", "18,500 SEK", "quay consulting"]],
      },
    },
    brev: {
      title: "Letter from Erik to the Newsroom",
      stamp: "UNPUBLISHED",
      source: "Draft found in Erik's jacket",
      summary: "What Erik planned to hand the newspaper on Monday.",
      body:
        "Heading down to the harbor tonight. Ingrid promised the ledger, though I no longer think she intends to show B-14. The company has been paying her. Henrik thinks I'm chasing him, and I am — but it's the harbor master who holds the key to the pier. If you don't hear from me by Monday, the copies are with you. / Erik",
    },
    varvstampling: {
      title: "Timecard & CCTV, Väddö Varv & Marina",
      stamp: "SHIPYARD · ÄLMSTA",
      source: "Attendance Sept 18",
      summary: "Oskar Berg's evening in Älmsta, fifteen minutes from Grisslehamn.",
      body:
        "Oskar Berg clocks in at 20:40 in Älmsta. Workshop CCTV shows him at 21:20, 21:42, and 21:51. He clocks out at 22:40. The drive between Älmsta and Grisslehamn takes approx. 15 minutes via Väddö Canal. The 21:42 camera frame rules out his presence on the South Pier.",
      table: {
        meta: ["Väddö Varv & Marina", "Älmsta"],
        headers: ["Time", "Event"],
        rows: [
          ["20:40", "Clocks in"],
          ["21:20", "Camera, workshop"],
          ["21:42", "Camera, workshop"],
          ["21:51", "Camera, workshop"],
          ["22:40", "Clocks out"],
        ],
      },
    },
    middagsnota: {
      title: "Dinner Bill & Seating Chart, Norrtälje",
      stamp: "MUNICIPALITY",
      source: "Official Dinner Sept 18",
      summary: "Henrik Lind's alibi, tested against the drive to Grisslehamn.",
      body:
        "Municipal official dinner in Norrtälje. Henrik Lind is on the seating chart. Card purchase at 21:41 (240 SEK, Norrtälje). Dinner ends at 22:30. With a 45-minute drive, the earliest he could have reached Grisslehamn is 23:15. He could not have been on the South Pier at 21:42. Still, he is a co-owner of Roslagen Kustutveckling AB, and Erik had requested the company's records.",
      table: {
        meta: ["Official Dinner", "Norrtälje"],
        headers: ["Time", "Guest", "Event"],
        rows: [
          ["19:00", "Henrik Lind", "Arrives"],
          ["21:41", "Henrik Lind", "Card purchase 240 SEK"],
          ["22:30", "Henrik Lind", "Dinner ends"],
        ],
      },
    },
    foto: {
      title: "Torn Photograph",
      stamp: "SEIZED · CAMERA",
      source: "Memory card from Erik Sandell's camera",
      summary: "Four corners of a photo Erik took that very evening.",
      body:
        "Pieced together, the corners reveal berth B-14 and a boat registered SE-Ö 418. Erik is reflected in the glass. The wall clock on the boathouse reads 20:10.",
      fragments: {
        "foto-1": { label: "Part 1", body: "Top-left corner: berth signposted B-14, South Pier in the background." },
        "foto-2": { label: "Part 2", body: "Top-right corner: stern of a motorboat. Registration SE-Ö 418." },
        "foto-3": { label: "Part 3", body: "Bottom-left corner: an SLR camera. The strap is embroidered E.S." },
        "foto-4": {
          label: "Part 4",
          body: "Bottom-right corner: boathouse wall clock reads 20:10. Erik Sandell is reflected in the glass.",
        },
      },
    },
    batregister: {
      title: "Boat Registry, SE-Ö 418",
      stamp: "REGISTRY",
      source: "Pleasure Craft Registry, extract",
      summary: "Who owns the boat moored at the erased berth.",
      body:
        "SE-Ö 418. Motorboat, dark blue hull. Owner: Roslagen Kustutveckling AB. Last serviced: Väddö Varv & Marina, afternoon of Sept 18, mechanic Oskar Berg. According to the logbook, the boat wasn't supposed to moor overnight in Grisslehamn. It was tied up at B-14.",
      table: {
        meta: ["Pleasure Craft Registry", "Extract"],
        headers: ["Reg. No.", "Owner", "Service"],
        rows: [["SE-Ö 418", "Roslagen Kustutveckling AB", "Väddö Varv & Marina, Sept 18"]],
      },
    },
    rostbrevlada: {
      title: "Voicemail from the Chief Engineer",
      stamp: "RADIO · VESSEL",
      source: "Recording from M/S Väddöfjord",
      summary: "A tone, a foghorn, and Morse-code knocks.",
      body:
        "The recording opens with two phone rings and a foghorn from Grisslehamn Ferry Terminal. Then knocks spell out KVAR 2148 ('STILL HERE 2148'). The engineer had no time to say more. The ferry was still at the terminal at 21:48 — six minutes after Erik's watch stopped.",
      audioCaption: "Synthesized voicemail from Grisslehamn Ferry Terminal. Morse: KVAR 2148.",
    },
    anteckningsbok: {
      title: "Erik's Notebook, Final Page",
      stamp: "SEIZED",
      source: "Waterlogged notebook from jacket pocket",
      summary: "Jotted keywords written that same evening.",
      body:
        "B-14 erased. SE-Ö 418. 18,500. Ingrid lying about alarm. Mats lying about 21:15 but stood at kiosk. Lena & Henrik in Norrtälje — 45 min. Oskar in Älmsta. Brass boat hook missing from office. If she comes out to the pier, I'm not walking out there with her.",
    },
    "foto-pir": {
      title: "Crime Scene Photo, South Pier",
      stamp: "CRIME SCENE",
      source: "Forensic Tech GS-0918",
      summary: "Night photograph from the scene.",
      body: "The pier planks are wet. Dark water laps against the pier head.",
      photo: {
        alt: "Crime scene photograph from Grisslehamn South Pier",
        hiddenClues: {
          klocka: "The watch lies face up with its strap undone beside it",
          "krok-i-vatten": "A curved metal object lies half under the water at the edge",
          "vat-bok": "Open pages have swollen and darkened from the water",
        },
      },
    },
    "foto-kontor": {
      title: "Crime Scene Photo, Harbor Office",
      stamp: "CRIME SCENE",
      source: "Forensic Tech GS-0918",
      summary: "The office after that evening.",
      body: "Desk, ledger, and wall rack. No one is in the room.",
      photo: {
        alt: "The Harbor Office in Grisslehamn",
        hiddenClues: {
          "tom-krok": "One hook on the rack is empty while the others are taken",
        },
      },
    },
    "cctv-kiosk": {
      title: "CCTV Still, Harbor Kiosk",
      stamp: "CCTV",
      source: "Kiosk Security Camera",
      summary: "A still frame from that evening.",
      body: "Mounted above the kiosk hatch. The image is grainy.",
      photo: {
        alt: "CCTV still from the harbor kiosk",
        hiddenClues: {
          "cctv-tid": "The digits in the upper corner can be read despite the grain",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Statement",
      stamp: "FORENSIC MEDICINE",
      source: "Statement GS-0918",
      summary: "Written statement following examination of the body, with voiced version.",
      body:
        "Erik Sandell, age 58. Cause of death: blunt-force trauma to the left temple, followed by drowning. The injury is not consistent with a simple fall into the water. Traces of brass and tar were found in the wound. The wristwatch stopped at 21:42. Time of death lies between 21:35 and 21:50. The initial drowning classification does not hold.",
      audioCaption: "Voiced medical examiner's statement.",
      englishAudioUrl: "/audio/en/grisslehamn/rattslakare.mp3",
      transcript:
        "Medical examiner's statement. Erik Sandell, fifty-eight years old. Cause of death: blunt-force trauma to the left temple, followed by drowning.",
    },
    brottsplatsrapport: {
      title: "Crime Scene Investigators' Report",
      stamp: "FORENSICS",
      source: "Report GS-0918",
      summary: "Technicians' initial sweep of the South Pier and the harbor office.",
      body:
        "Scene Grisslehamn South Pier, 21:58. Body located in the water at the pier head. No drag marks indicate the body was moved from elsewhere. A fresh scrape appears in the tar along the quay edge. A brass boat hook is missing from the harbor office wall. A torn cash receipt was recovered from the bin by the kiosk. Fibers, the boat hook, and cell tower logs are sent to the lab.",
      audioCaption: "Voiced crime scene report.",
      englishAudioUrl: "/audio/en/grisslehamn/brottsplats.mp3",
    },
    "fynd-krok": {
      title: "Exhibit, Brass Boat Hook",
      stamp: "SEIZED",
      source: "GS-0918",
      summary: "The hook missing from the harbor office, recovered by the pier.",
      body: "Brass boat hook with tar and a dark residue near the ferrule. Can be sent to the lab.",
      photo: {
        alt: "Seized brass boat hook",
        hiddenClues: {
          "krok-belaggning": "Something dark remains in the joint where the shaft meets the ferrule",
        },
      },
      lab: {
        pendingText: "DNA analysis of the brass hook has been requested.",
      },
    },
    "lab-dna-krok": {
      title: "Lab Report, DNA on Brass Boat Hook",
      stamp: "LAB",
      source: "Forensic Lab Unit (fictional)",
      summary: "Result of the requested forensic analysis.",
      body:
        "DNA on the hook's grip matches Ingrid Holm. Blood on the ferrule matches Erik Sandell. This is a decisive forensic lead, not a cold trail.",
      table: {
        meta: ["Lab Report", "GS-0918"],
        headers: ["Sample", "Result"],
        rows: [
          ["Grip", "Ingrid Holm"],
          ["Ferrule", "Erik Sandell"],
        ],
      },
    },
    "lab-dna-pending": {
      title: "Lab Report, First DNA Batch",
      stamp: "LAB",
      source: "Pending Analysis",
      summary: "Analysis is underway. Results arrive as the investigation progresses.",
      body: "First batch of swabs from the pier has been submitted. Results are not ready yet.",
      lab: {
        pendingText: "Analysis in progress. The lab will report back once more clues are secured.",
      },
    },
    "lab-dna-fiber": {
      title: "Lab Report, Fibers from the Pier",
      stamp: "LAB",
      source: "First DNA Batch",
      summary: "A cold trail from the initial sweep.",
      body:
        "The wool fibers from the quay edge match a standard harbor jacket worn by several people around the harbor. No individual can be linked to the fibers. The trail is cold.",
    },
    "foto-bok": {
      title: "Exhibit, Erik's Notebook",
      stamp: "SEIZED",
      source: "Jacket Pocket",
      summary: "The waterlogged notebook.",
      body: "Water-damaged page from Erik's notebook.",
      photo: {
        alt: "Erik's water-damaged notebook",
        hiddenClues: {
          "summa-18500": "The bottom row is circled in pencil, unlike the others",
        },
      },
    },
    urklipp: {
      title: "Archive Clipping, Harbor Fees",
      stamp: "ARCHIVE",
      source: "Local Press (fictional)",
      summary: "An older article about a dispute over berth fees.",
      body:
        "Two years ago Erik Sandell wrote about unexplained cash fees in the guest harbor. The harbor master called the claims inaccurate. The clipping is yellowed and creased.",
    },
  },
  testimonies: {
    "mats-tidtabell": {
      title: "Mats sticks to the timetable",
      body:
        "Mats Ek taps the printed departure time. \"21:15. We were scheduled to cast off. The crossing takes two hours.\" The timetable alone doesn't crack him, though he refuses to discuss the pump.",
    },
    "mats-kvitto": {
      title: "The receipt shatters 21:15",
      body:
        "Confronted with the 21:36 receipt and the amended ledger, Mats goes quiet. \"The pump played up. I stepped ashore for coffee. Erik was waving a camera around. I never touched him.\" His claim of already having left collapses — yet he was back aboard by 21:38.",
    },
    "lena-vernissage": {
      title: "Lena's receipts hold up",
      body:
        "Lena Vinter points to the same card purchases listed in the program. \"I was in Norrtälje. Erik and I argued over the painting, but I didn't drive out there. Forty-five minutes — you can't make it.\" The timestamps check out.",
    },
    "ingrid-larm": {
      title: "Alarm set at 21:24 — but she didn't go home",
      body:
        "Ingrid concedes the alarm time. Placed beside the SMS and the 21:33 motion log, she says: \"I went back for a binder.\" She still insists she never walked out to the pier.",
    },
    "ingrid-mast": {
      title: "The cell tower places Ingrid at the harbor at 21:41",
      body:
        "The phone records and alarm log leave no wiggle room. Ingrid Holm was not at home doing accounts. Her phone hit the harbor mast at 21:41 — one minute before Erik's watch stopped.",
    },
    "ingrid-pir": {
      title: "The witness saw the harbor jacket on the pier",
      body:
        "Faced with the jogger's statement and the mast log, Ingrid says: \"He wanted to go out to the pier head. I followed so he wouldn't fall.\" She has no explanation for the brass traces.",
    },
    "ingrid-pengar": {
      title: "The 18,500 SEK transfer",
      body:
        "The bank extract and Erik's letter make Ingrid lose her composure. \"It was consulting. Henrik wanted the quay. Erik was going to write that I sold out the harbor.\" The outline of a motive emerges, though she denies striking him.",
    },
    "oskar-varv": {
      title: "Oskar is on camera in Älmsta",
      body:
        "Oskar Berg points to the ceiling camera. \"I was mad at Erik, yeah. But I was in the workshop. Fifteen minutes to Grisslehamn, and I'm on video at 21:42.\" His alibi holds.",
    },
    "henrik-middag": {
      title: "Henrik stayed in Norrtälje",
      body:
        "Henrik Lind sets down the dinner bill. \"I wanted the article killed. I didn't want him dead. At 21:41 I was in Norrtälje.\" His alibi holds, though the company and B-14 leave him far from clean on the deal.",
    },
    "mats-foto": {
      title: "Mats recognized the boat",
      body:
        "Mats stares at SE-Ö 418. \"That boat wasn't supposed to be on B-14. I told Ingrid it looked bad. Erik was taking photos. I told him to wait till morning.\" A red herring: Mats knew about the boat, but he was at the kiosk when the watch stopped.",
    },
  },
  interrogations: {
    "forhor-mats-tidtabell": {
      success: "Mats repeats 21:15. The timetable alone isn't enough to break his alibi.",
    },
    "forhor-mats-kvitto": {
      success: "The receipt and ledger prove Mats stood at the kiosk at 21:36. The ferry sailed at 21:48.",
    },
    "forhor-lena-vernissage": {
      success: "Lena Vinter's alibi holds. She was in Norrtälje.",
    },
    "forhor-ingrid-larm": {
      success: "The SMS and alarm log prove Ingrid did not go home at 21:24.",
    },
    "forhor-ingrid-mast": {
      success: "The cell tower and alarm log place Ingrid at the harbor, not at home doing accounts.",
    },
    "forhor-ingrid-pir": {
      success: "The witness and cell tower place Ingrid heading out onto the South Pier.",
    },
    "forhor-ingrid-pengar": {
      success: "The bank transfer and letter give Ingrid a clear motive: Erik was going to expose B-14.",
    },
    "forhor-oskar-varv": {
      success: "Workshop CCTV in Älmsta shows Oskar at 21:42.",
    },
    "forhor-henrik-middag": {
      success: "The dinner bill places Henrik Lind in Norrtälje at 21:41.",
    },
    "forhor-mats-foto": {
      success: "The photo and registry show Mats knew about the boat on B-14 — but that doesn't make him the killer.",
    },
  },
  timeline: {
    "t-foto-taget": {
      title: "Photo snapped at B-14",
      detail: "Erik photographs SE-Ö 418 at the berth that is later erased.",
    },
    "t-oskar-in": {
      title: "Oskar clocks in at Älmsta",
      detail: "Väddö Varv & Marina lies approx. 15 minutes from Grisslehamn.",
    },
    "t-sms": {
      title: "Erik summons Ingrid",
      detail: "Erik texts that he is at the ferry terminal and wants to see the ledger.",
    },
    "t-tidtabell": {
      title: "Scheduled departure",
      detail: "M/S Väddöfjord is scheduled to leave Grisslehamn Ferry Terminal. Crossing takes ~2 hours.",
    },
    "t-mats-pastaende": {
      title: "Mats claims the ferry sailed",
      detail: "Under questioning Mats Ek initially points to the printed timetable.",
    },
    "t-ingrid-larm": {
      title: "Office alarm armed",
      detail: "Ingrid texts that she is heading home. The alarm log tells a different story.",
    },
    "t-lena": {
      title: "Lena pays in Norrtälje",
      detail: "Card purchase places Lena Vinter approx. 45 minutes from Grisslehamn.",
    },
    "t-vittne": {
      title: "Harbor jacket heads toward pier",
      detail: "Witness sees a woman in a navy harbor jacket walking out onto the South Pier with a man.",
    },
    "t-kvitto": {
      title: "Mats stands at the kiosk",
      detail: "The receipt proves Mats Ek was not aboard.",
    },
    "t-henrik": {
      title: "Henrik pays in Norrtälje",
      detail: "The dinner bill and mast log keep Henrik Lind far from the pier.",
    },
    "t-ingrid-mast": {
      title: "Ingrid's phone at the harbor",
      detail: "Grisslehamn Harbor mast — not her home mast.",
    },
    "t-dod": {
      title: "Erik's watch stops",
      detail: "The autopsy and phone records converge on the exact same minute.",
    },
    "t-oskar": {
      title: "Oskar on workshop CCTV",
      detail: "Camera in Älmsta.",
    },
    "t-fynd": {
      title: "Erik is found",
      detail: "Police report logs the discovery at Grisslehamn South Pier.",
    },
    "t-ljud": {
      title: "Ferry still moored",
      detail: "The engineer's Morse code reads KVAR 2148.",
    },
    "t-pengar": {
      title: "Transfer to Ingrid",
      detail: "18,500 SEK from Roslagen Kustutveckling AB.",
    },
    "t-losning": {
      title: "The blow on the South Pier",
      detail: "The investigation places Ingrid Holm with Erik the minute his watch stops.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Crime Scene",
      prompt:
        "When did Erik stop being able to act on his own that evening? Enter what you can prove — in your own words or an exact timestamp.",
      placeholder: "Your conclusion",
      answers: ["21:42", "2142", "21.42", "9:42", "9:42 pm", "watch stopped"],
      hints: [
        "Police first called it a drowning. Read the autopsy before trusting that label.",
        "The wristwatch took the impact against the pier.",
        "The watch stopped at 21:42.",
      ],
      stageHints: [
        {
          focusLabel: "Pier photo",
          text: "Police initially called it a drowning, but the crime scene photo from the pier and the autopsy tell another story. Zoom in on the scene photo.",
        },
        {
          focusLabel: "Autopsy",
          text: "Police initially called it a drowning. Compare the autopsy with the details at the scene before trusting that classification.",
        },
        {
          focusLabel: "Wristwatch",
          text: "Look closely near the edge of the pier crime scene photo — Erik's wristwatch took the blow and stopped on the exact minute.",
        },
        {
          focusLabel: "Wristwatch",
          text: "The wristwatch absorbed the impact against the pier and stands frozen in both the photo and the autopsy report.",
        },
        {
          focusLabel: "21:42",
          text: "Erik's wristwatch stopped at 21:42 — enter 21:42 to open the next envelope.",
        },
      ],
      introAudioTranscript:
        "Stage one. The crime scene. On Friday evening, September 18, local journalist Erik Sandell is found dead by Grisslehamn's South Pier. Police initially call it a drowning, but details along the quay don't add up. Open the first envelope and examine the scene before darkness settles over the harbor.",
      englishIntroAudioUrl: "/audio/en/grisslehamn/grisslehamn-etapp-1.mp3",
      success: "The minute of death is 21:42. The next envelope is now open.",
    },
    "etapp-2": {
      title: "Stage 2 · Alibis & the Quay",
      prompt:
        "Which spot in the harbor did someone try to hide in the harbor records?",
      placeholder: "Your conclusion",
      answers: ["B-14", "B14", "b 14", "berth b-14", "berth b14", "slip b-14", "slip b14", "dock b-14", "dock b14", "marina b-14", "marina b14", "grisslehamn marina b-14", "grisslehamn marina b14", "grisslehamn marina · b-14"],
      hints: [
        "Mats lied about the sailing, but he's not the only one scrubbing the paperwork.",
        "Compare the clean copy of the berth register with what shows beneath the crossing-out.",
        "The berth is B-14.",
      ],
      stageHints: [
        {
          focusLabel: "Harbor papers & alibis",
          text: "Mats Ek's sailing claim doesn't match the harbor ledger — and while checking that, inspect the harbor's own registers too. Someone has been cleaning them up.",
        },
        {
          focusLabel: "Berth register",
          text: "Mats lied about the departure, but he isn't the only one scrubbing paperwork. Compare the harbor ledger with the berth register.",
        },
        {
          focusLabel: "Erased berth",
          text: "Read the clean copy of the berth register against what shows under the crossing-out — one specific berth was wiped.",
        },
        {
          focusLabel: "B-14",
          text: "The erased spot someone tried to make look untouched is berth B-14.",
        },
      ],
      introAudioTranscript:
        "Stage two. Alibis and the quay. With the timeline sharpening, attention turns to the harbor itself. Several stories clash with the ferry sailings and the harbor ledgers. Someone has tried to erase traces in the paperwork. Test the alibis carefully and look for what's missing.",
      englishIntroAudioUrl: "/audio/en/grisslehamn/grisslehamn-etapp-2.mp3",
      success: "Berth B-14 is the erased line. The next envelope is now open.",
    },
    "etapp-3": {
      title: "Stage 3 · Follow the Money",
      prompt:
        "What sum links the harbor to the deal Erik was investigating? Enter the amount or how you found it.",
      placeholder: "Your conclusion",
      answers: ["18500", "18 500", "18,500", "18.500", "18500 sek"],
      hints: [
        "Erik circled a sum. It appears both on the transfer and in his margin notes.",
        "Piece together the strips of the bank extract.",
        "The amount is 18,500.",
      ],
      stageHints: [
        {
          focusLabel: "Erik's notebook",
          text: "Follow the money trail. Compare the bank transfer with Erik's notebook — zoom in on the photo of the waterlogged page.",
        },
        {
          focusLabel: "Bank transfer",
          text: "Erik circled a figure linking the harbor to the deal. It appears on both the bank transfer and his notebook margin.",
        },
        {
          focusLabel: "Roslagen Kustutveckling",
          text: "Assemble the strips from the Roslagen Kustutveckling AB transfer and match them against the circled figure in the notebook.",
        },
        {
          focusLabel: "18,500 SEK",
          text: "The sum linking the harbor to the deal is 18,500 SEK (enter 18500).",
        },
      ],
      introAudioTranscript:
        "Stage three. The money. An erased line in the harbor books is rarely an accident. Erik Sandell was following a money trail someone wanted kept out of the public eye at any cost. Trace the transfers, compare them with his own notes, and uncover the deal tying the harbor together.",
      englishIntroAudioUrl: "/audio/en/grisslehamn/grisslehamn-etapp-3.mp3",
      success: "18,500 SEK is unaccounted for. The next envelope is now open.",
    },
    "etapp-4": {
      title: "Stage 4 · The Boat at B-14",
      prompt:
        "Which boat belongs in the gap left in the harbor records? Enter its registration number or name.",
      placeholder: "Your conclusion",
      answers: ["SE-Ö 418", "SEÖ418", "SEO418", "SE-O 418", "seo 418"],
      hints: [
        "Four photo corners. One registry extract.",
        "The owner is a company, not a private local boater.",
        "The registration is SE-Ö 418.",
      ],
      stageHints: [
        {
          focusLabel: "Photo & boat registry",
          text: "Four photo corners and a boat registry extract belong together. Which vessel actually belongs in the gap at berth B-14?",
        },
        {
          focusLabel: "Company-owned boat",
          text: "Look for a boat in the registry owned not by a private person, but by a company from the money trail.",
        },
        {
          focusLabel: "SE-Ö 418",
          text: "The boat missing from the harbor records has registration number SE-Ö 418.",
        },
      ],
      introAudioTranscript:
        "Stage four. The boat at the quay. The trail now points straight to the water. A vessel that should have appeared in the harbor books has vanished from the logs, yet fragments of photographs and registry extracts remain. Piece the shards together and identify the craft that filled the gap.",
      englishIntroAudioUrl: "/audio/en/grisslehamn/grisslehamn-etapp-4.mp3",
      success: "The boat is SE-Ö 418. Now only the prosecution remains.",
    },
    "etapp-5": {
      title: "Stage 5 · The Prosecution",
      prompt:
        "File your prosecution. You must establish the culprit, motive, weapon or method, true crime scene, time window, and the key exhibits that hold up.",
      hints: [
        "Three alibis hold up against real driving times. One does not.",
        "The person who set the alarm at 21:24 hits the harbor cell tower at 21:41.",
        "Ingrid Holm. Motive: the 18,500 SEK and B-14. The watch stopped at 21:42.",
      ],
      stageHints: [
        {
          focusLabel: "Alibis & phone records",
          text: "Test every suspect's alibi against real travel times and confront the person who set the office alarm with the cell tower log.",
        },
        {
          focusLabel: "Travel times & alibis",
          text: "Three alibis hold up against driving times to Norrtälje and Älmsta, and the ferry stayed moored until 21:48. One alibi shatters completely.",
        },
        {
          focusLabel: "Harbor mast & hook",
          text: "The person who armed the office at 21:24 hits the harbor mast at 21:41. Also inspect the brass boat hook from the office and its lab report.",
        },
        {
          focusLabel: "Harbor mast 21:41",
          text: "The person who set the alarm at 21:24 hits the harbor mast at 21:41 — the same person paid 18,500 SEK with access to the office brass boat hook.",
        },
        {
          focusLabel: "Full prosecution",
          text: "Culprit: Ingrid Holm · Motive: hiding berth B-14 and the 18,500 SEK · Method: brass boat hook · Scene: South Pier · Time: 21:42 · Pick at least two key exhibits such as the phone records, alarm log, autopsy, or hook DNA lab report.",
        },
      ],
      introAudioTranscript:
        "Stage five. The prosecution. Every envelope is now open and darkness deepens over Grisslehamn. Three alibis hold up against real driving times, but one story breaks apart. Lay the pieces on the table, weigh the evidence, and prepare your final prosecution.",
      englishIntroAudioUrl: "/audio/en/grisslehamn/grisslehamn-etapp-5.mp3",
      success: "Case solved.",
    },
  },
  solution: {
    brokenAlibi:
      "Ingrid Holm armed the office alarm at 21:24 and claimed she went home to do accounts. The motion sensor, the jogger, and the harbor cell tower prove she stayed behind and walked onto the South Pier.",
    motive:
      "Erik Sandell had traced 18,500 SEK from Roslagen Kustutveckling AB to Ingrid and was about to publish how berth B-14 had been erased.",
    decisive:
      "At 21:42 Erik's watch stopped on the South Pier. Ingrid's phone hit the harbor mast at 21:41. Mats was at the kiosk at 21:36 and back aboard before the blow. Lena and Henrik were in Norrtälje, 45 minutes away. Oskar was on CCTV in Älmsta.",
    summary:
      "Ingrid Holm struck Erik Sandell on Grisslehamn's South Pier at 21:42 with the harbor office's brass boat hook and left him in the water. She had taken a payoff to conceal berth B-14 and the boat SE-Ö 418. Mats Ek lied about the ferry departure but was back aboard. Lena Vinter, Oskar Berg, and Henrik Lind all have alibis confirmed by real travel times.",
    reveal: [
      "The autopsy proves blunt-force trauma before drowning. The watch stopped at 21:42.",
      "Mats Ek stood at the kiosk at 21:36. M/S Väddöfjord stayed moored until 21:48. The crossing takes approx. two hours.",
      "Lena Vinter paid by card in Norrtälje at 21:27 and 22:11. Henrik Lind paid there at 21:41. Driving to Grisslehamn takes approx. 45 minutes.",
      "Oskar Berg appears on shipyard CCTV in Älmsta at 21:42, approx. 15 minutes from Grisslehamn.",
      "Ingrid armed the office at 21:24, triggered the pier walkway at 21:33, and hit the harbor cell tower at 21:41.",
      "18,500 SEK moved from Roslagen Kustutveckling AB to Ingrid. B-14 was erased. SE-Ö 418 is owned by the company.",
    ],
    motives: {
      "ingrid-b14": "Conceal berth B-14 and the 18,500 SEK payoff",
      "henrik-mark": "Stop the article about the South Pier land deal",
      "mats-last": "Silence Erik about cargo aboard M/S Väddöfjord",
      "lena-tavla": "Silence Erik about the marine painting's provenance",
      "oskar-skuld": "Avoid the debt and the shipyard runoff article",
    },
    decisiveOptions: {
      "pir-2142": "Ingrid on the harbor mast at 21:41; Erik's watch stops at 21:42 on the South Pier",
      "farja-2148": "The ferry stayed until 21:48, so Mats must be the killer",
      vernissage: "The exhibition was fake; Lena drove out from Norrtälje",
      varv: "The shipyard in Älmsta was empty; Oskar drove 15 minutes to the pier",
    },
    prosecution: {
      culprit: ["ingrid", "ingrid holm", "holm"],
      motive: ["18500", "18,500", "b-14", "b14", "berth", "kustutveckling", "payoff", "bribe", "money"],
      weapon: ["brass hook", "brass boat hook", "boat hook", "hook", "blunt force"],
      scene: ["south pier", "sodra piren", "pier", "grisslehamn pier"],
      window: ["21:42", "2142", "21:35", "21:50", "9:42"],
    },
    resolution: {
      introText:
        "The investigation at Grisslehamn Ferry Terminal is complete. Now your prosecution is tested step by step against the evidence — from culprit and motive to time window and key exhibits.",
      culprit: {
        correctLabel: "Ingrid Holm",
        explanation:
          "Ingrid armed the office alarm at 21:24 to manufacture an alibi, but the motion sensor, the witness on the pier walkway at 21:33, and the harbor mast at 21:41 tie her directly to the scene.",
      },
      motive: {
        correctLabel: "Concealing berth B-14 and the 18,500 SEK from Roslagen Kustutveckling AB",
        explanation:
          "Erik Sandell had traced the 18,500 SEK transfer to Ingrid and was about to publish how berth B-14 and the company's boat SE-Ö 418 had been erased from the harbor books.",
      },
      weapon: {
        correctLabel: "The harbor office's brass boat hook (blunt-force blow before the water)",
        explanation:
          "The autopsy and medical examiner prove Erik was knocked unconscious by blunt force before entering the water. The brass hook was missing from the harbor office and carried forensic traces.",
      },
      scene: {
        correctLabel: "The South Pier in Grisslehamn",
        explanation:
          "The assault took place out on the South Pier, where Erik's wristwatch absorbed the impact against the quay edge and the jogger saw a figure in the dark.",
      },
      window: {
        correctLabel: "Approx. 21:42 (21:35–21:50)",
        explanation:
          "Erik's wristwatch stopped at 21:42 on impact. Just one minute earlier, at 21:41, Ingrid's phone connected to the harbor cell tower while every other suspect has an airtight alibi.",
      },
      evidence: {
        correctLabel: "Cell tower records (harbor mast), alarm log, autopsy/medical examiner & DNA report on the brass hook",
        explanation:
          "Together the technical evidence shatters the alibi: Mats was back aboard the ferry, Lena and Henrik were in Norrtälje (45 min away), and Oskar was on shipyard CCTV in Älmsta at 21:42.",
      },
      epilogue:
        "Justice has been served at Grisslehamn Ferry Terminal. Ingrid Holm is tied to the assault on the South Pier at 21:42, and Dossier 01 can be closed.",
      audioTranscript:
        "The investigation at Grisslehamn Ferry Terminal is closed. That dark autumn evening was no accident. At 21:42 Erik Sandell's wristwatch stopped on the South Pier after a blow with the harbor office's brass boat hook. Behind it stood Ingrid Holm. Erik had traced 18,500 SEK from Roslagen Kustutveckling to Ingrid and uncovered how berth B-14 and the boat SE-Ö 418 were erased from the harbor ledgers. She armed the alarm at 21:24 to build an alibi, but the harbor cell tower at 21:41 and the motion sensor exposed her. Mats Ek, Lena Vinter, Henrik Lind, and Oskar Berg were all cleared by real travel times. Justice is done, and Dossier One can be filed away.",
      englishAudioUrl: "/audio/en/grisslehamn/grisslehamn-upplosning.mp3",
    },
  },
  map: {
    regionLabel: "Grisslehamn & Roslagen · Väddö",
    waterLabels: ["SEA OF ÅLAND", "Väddö Canal"],
    locations: {
      "sodra-piren": { label: "South Pier", sublabel: "Crime scene · 21:42" },
      farjelaget: { label: "Grisslehamn Ferry Terminal", sublabel: "M/S Väddöfjord · Eckerö line" },
      hamnkontoret: { label: "Harbor Office & Kiosk", sublabel: "Alarm on 21:24 · coffee 21:36" },
      "marinan-b14": { label: "Grisslehamn Marina · B-14", sublabel: "Erased berth · SE-Ö 418" },
      "mast-hamn": { label: "Cell Tower Grisslehamn Harbor", sublabel: "Connected 21:41–21:49" },
      "almsta-varv": { label: "Älmsta · Väddö Shipyard", sublabel: "Workshop CCTV 21:20–21:51" },
      norrtalje: { label: "Norrtälje Town Center", sublabel: "Gallery opening & dinner bill" },
    },
    routes: {
      "r-pir-farja": { distanceLabel: "approx. 50 m", timeLabel: "1 min" },
      "r-pir-kontor": { distanceLabel: "approx. 120 m", timeLabel: "2 min" },
      "r-pir-almsta": { distanceLabel: "Road 283", timeLabel: "approx. 15 min" },
      "r-almsta-norrtalje": {
        distanceLabel: "Road 76 / 283",
        timeLabel: "approx. 30 min (45 min to Grisslehamn)",
      },
    },
  },
};
