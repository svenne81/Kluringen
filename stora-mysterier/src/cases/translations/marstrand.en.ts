import type { CaseTranslation } from "../localize";

/**
 * Full American English (en-US) translation of Case File 04 — Marstrand (marstrand-fastning).
 */
export const marstrandEn: CaseTranslation = {
  caseId: "marstrand-fastning",
  locale: "en",
  title: "The Fog Over Marstrand Fjord",
  subtitle: "A case from the Marstrand archive",
  location: "Marstrandsön & Koön, Bohuslän",
  duration: "90–150 minutes",
  victim: "Göran Sjöstrand, 59, regatta commissioner and archivist at Marstrands Segelsällskap 1898",
  disclaimer:
    "All people, companies, yacht clubs, vessels, and events in this case are fictional. The locations — Marstrandsön, Koön, Marstrandsfjorden, Carlsten Fortress, Societetshuset, and Arvidsvik — are real.",
  intro:
    "A thick October fog blankets Marstrandsfjorden on the Saturday evening of the autumn regatta, October 10. At 21:52, regatta commissioner Göran Sjöstrand is found dead inside the measurement station's quayside shed on car-free Marstrandsön — and the historic 1912 silver Skagerak Cup along with the original logbook have been stolen. Only the pedestrian ferry crosses the 150-meter strait between Marstrandsön and Koön, and its timetable doesn't lie. You have been handed sealed Case File 04.",
  missFeedback:
    "That claim isn't shaken by that combination. Pick the right statement and present the documents that actually disprove it.",
  cooldownFeedback: "No further comments — everything else goes through my attorney.",
  catalog: {
    locationLabel: "Marstrandsön & Koön, Bohuslän",
    durationLabel: "90–150 minutes",
    playersLabel: "1–4 phones + optional TV",
    teaser:
      "In thick October fog on car-free Marstrandsön, the regatta commissioner is found dead in the measurement shed — and the 1912 Skagerak Cup is gone. Test five alibis against the 15-minute ferry schedule across Marstrandsfjorden, harbor cameras, and forensic traces.",
    highlights: [
      "One-time purchase — no subscription",
      "1–4 phones play together in real time",
      "Optional big-screen evidence board on TV or computer",
      "Your game code stays active for 7 days once started",
    ],
    badge: "Case File 04",
    giftPlaceholder: "Happy holidays! Gather your friends and solve the mystery in the fog over Marstrand Fjord.",
  },
  suspects: {
    viktor: {
      role: "Boatyard Manager, Skagerak Båtvarv AB (Koön)",
      profile:
        "Runs the boatyard on Koön directly across from Marstrandsön. Handles keel weigh-ins and repairs ahead of the autumn regatta, though the yard has struggled with cash flow all year.",
      claimedAlibi:
        "Claims he took the 21:15 pedestrian ferry back to Koön, locked himself into the boatyard on Koön from 21:20 onward, and never set foot in the quayside shed after dinner.",
      claims: {
        "viktor-farja": "I took the 21:15 ferry to Koön and stayed at the boatyard all evening from 21:20.",
        "viktor-kajbod": "I never entered the quayside shed that night — I don't even have a keycard for it.",
        "viktor-pokal": "I have never altered any measurement certificates or offered the Skagerak Cup for sale.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "I left the regatta dinner at Societetshuset just after nine and caught the nine-fifteen ferry back across the strait to Koön. The crossing takes two minutes, so I was at the boatyard by twenty past nine and stayed there the rest of the evening. No, I wasn't anywhere near the measurement shed, and I don't even have my own keycard for it. And all this talk about altered keel weights or the Skagerak Cup is nonsense — I've never dealt with any marine auction house.",
        voiceDirection:
          "Guarded, slightly gruff American boatyard manager. Quick defensive denial on the ferry and the trophy.",
        englishAudioUrl: "/audio/en/marstrand/testimony-viktor.mp3",
      },
    },
    helena: {
      role: "Skipper & Regatta Sponsor Coordinator",
      profile:
        "Seasoned racing sailor who had a sharp exchange with Göran over handicap rules during the regatta dinner at Societetshuset at 20:50.",
      claimedAlibi:
        "Claims she had coffee at Kajkanten Mat & Kaffe at 21:26, caught the 21:30 ferry across to Koön, and drove out of the Arvidsvik parking lot at 21:35.",
      claims: {
        "helena-kafe": "I paid at Kajkanten at 21:26 and boarded the 21:30 ferry to Koön.",
        "helena-brak": "Our argument at Societetshuset was strictly about the regatta handicap rules.",
        "helena-båt": "My boat passed the keel weigh-in without a single remark.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Yes, Göran and I clashed over the handicap rule at Societetshuset — half the room heard it. But I cooled off, walked over to Kajkanten Mat and Kaffe on the harbor promenade, paid my tab at twenty-one twenty-six, and walked straight onto the nine-thirty ferry to Koön. At twenty-one thirty-five my car rolled out past the parking gate at Arvidsvik.",
        voiceDirection:
          "Confident, brisk American female voice. Direct, unfazed, precise about timestamps.",
        englishAudioUrl: "/audio/en/marstrand/testimony-helena.mp3",
      },
    },
    marten: {
      role: "Ferry Deckhand & Night Watchman on Marstrandsfjorden",
      profile:
        "Works aboard the fictional pedestrian ferry M/S Fjordpendeln between Koön and Marstrandsön. Knows every pier and boathouse in the harbor.",
      claimedAlibi:
        "Claims he was on duty aboard the pedestrian ferry for the 21:15, 21:30, and 21:45 crossings between Koön and Marstrandsön.",
      claims: {
        "marten-tjanst": "I worked the 21:15, 21:30, and 21:45 crossings without ever leaving the ferry.",
        "marten-oljerock": "I saw a man in a yellow oilskin coat sprinting toward the 21:45 ferry with a heavy duffel bag.",
        "marten-nyckel": "I have never lent out any key to the quayside shed.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "I was on deck aboard M/S Fjordpendeln all evening. We ran every fifteen minutes — twenty-one fifteen, twenty-one thirty, and twenty-one forty-five — across the hundred-fifty-meter strait, with full passenger logs on every run. One thing did catch my eye, though: right before twenty-one forty-five, a guy in a yellow oilskin coat came half-running out of the fog hauling a heavy duffel bag and jumped aboard at the very last second.",
        voiceDirection:
          "Calm, steady American male voice. Observant and helpful.",
        englishAudioUrl: "/audio/en/marstrand/testimony-marten.mp3",
      },
    },
    lina: {
      role: "Maritime Historian & Guest Lecturer at Carlsten Fortress",
      profile:
        "Researches Bohuslän regatta history and had asked to digitize the yacht club's 1912 logbook. Spent the evening up at Carlsten Fortress.",
      claimedAlibi:
        "Claims she hosted an evening tour up at Carlsten Fortress (a 9-minute steep uphill walk from the quay) and didn't exit the fortress gate until 21:31.",
      claims: {
        "lina-fastning": "I was up at Carlsten Fortress until 21:31 — a nine-minute steep climb from the quay.",
        "lina-loggbok": "I only wanted to photograph the 1912 logbook for my book, never steal it.",
        "lina-goran": "Göran had promised me archive access on Sunday morning.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Yes, I've been pestering Göran to let me study the original logbook from nineteen twelve, but he had already promised me time in the archive Sunday morning. All evening from eight-thirty until twenty-one thirty-one I was up at Carlsten Fortress wrapping up our autumn tour. It's a nine-minute steep stone hill down to the harbor, so there's no way I could have been in the quayside shed at twenty-one twenty-nine.",
        voiceDirection:
          "Clear, thoughtful American female academic voice. Honest and composed.",
        englishAudioUrl: "/audio/en/marstrand/testimony-lina.mp3",
      },
    },
    svenolof: {
      role: "Treasurer, Marstrands Segelsällskap 1898",
      profile:
        "Manages the yacht club's accounts and safe. Sent Göran a blunt email in September over the cost of new starting buoys.",
      claimedAlibi:
        "Claims he took the 21:00 ferry to Koön, boarded Bus 302 from the Arvidsvik stop at 21:08 toward Kungälv, and refueled his car in Kungälv at 21:34.",
      claims: {
        "svenolof-buss": "I took the 21:00 ferry to Koön and caught Bus 302 from Arvidsvik at 21:08.",
        "svenolof-mejl": "My email was about budget discipline, not a personal feud.",
        "svenolof-skuld": "The club's books balance to the krona — not a cent is missing.",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "I like order in the ledgers, so yes, I sent Göran a blunt email about the buoy expenses. But I left dinner early, caught the nine o'clock ferry across to Koön, and stepped onto Bus three-oh-two from Arvidsvik, thirty meters from the ferry landing, at twenty-one oh-eight. At twenty-one thirty-four I got gas in Kungälv. It's easy to verify.",
        voiceDirection:
          "Formal, measured older American male voice. Crisp and slightly stern.",
        englishAudioUrl: "/audio/en/marstrand/testimony-svenolof.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · Measurement Station Quayside Shed (Marstrandsön)",
      summary: "Göran Sjöstrand was found dead in the quayside shed at 21:52; the 1912 Skagerak Cup and logbook are missing.",
      body: "At 21:52 a night watchman raised the alarm after noticing the door to Marstrands Segelsällskap 1898's quayside shed (along the harbor promenade below Carlsten Fortress's south slope) standing ajar in the fog. Inside the shed, regatta commissioner Göran Sjöstrand lay deceased beside the measurement table. The mahogany pedestal for the 1912 Skagerak Cup stood empty and the original logbook was missing. On the damp wooden floor lay Göran's shattered regatta watch, and near the threshold lay a torn ferry ticket.",
      audioCaption: "Recorded crime scene report (Marstrandsön)",
      transcript:
        "Crime scene report, Case File 04. At twenty-one fifty-two, a night watchman alerted police after finding the door to Marstrands Segelsällskap's quayside shed standing ajar in the fog. Inside, regatta commissioner Göran Sjöstrand lay deceased beside the measurement table. The mahogany pedestal for the nineteen-twelve silver Skagerak Cup stood empty, and the original logbook was gone. Göran's shattered regatta watch lay on the damp floorboards, bronze winch handle number two was missing from the tool board, and a torn evening ferry ticket lay by the threshold.",
      englishAudioUrl: "/audio/en/marstrand/report-brottsplats.mp3",
      stamp: "CASE FILE 04",
      source: "Västra Götaland Police · Forensics Unit",
      fragments: {
        "frag-kajbod-1": {
          label: "Measurement gear & tool board",
          body: "The starting-buoy transmitter had been smashed to delay Sunday's check weigh-in. Missing from the tool board was bronze winch handle #2 (25 cm, 2.6 kg).",
        },
        "frag-kajbod-2": {
          label: "Floor findings",
          body: "Göran's waterproof regatta watch shattered against the table edge as he fell, and a damp paper stub from an evening ticket for M/S Fjordpendeln lay by the doorway.",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Report · Wound Pattern",
      summary: "A heavy blow to the back of the head with a straight 3.8 cm wide bronze object (approx. 2.5–2.8 kg).",
      body: "Cause of death: severe cranial trauma from blunt force from behind. The wound shows a straight 3.8 cm wide metallic impression containing microscopic particles of oxidized bronze and dark-blue marine antifouling paint. Estimated time of death: 21:20–21:40. The victim was leaning forward over the measurement sheets when struck.",
      audioCaption: "Recorded medical examiner's report",
      transcript:
        "Medical examiner's report, Case File 04. Cause of death: severe blunt-force trauma to the back of the skull. The injury leaves a straight metallic impression measuring three point eight centimeters wide, with microscopic traces of oxidized bronze and dark-blue marine hull paint. The weight of the weapon is estimated at two point five to two point eight kilograms, and time of death falls between twenty-one twenty and twenty-one forty. The victim was leaning over the desk when struck from behind.",
      englishAudioUrl: "/audio/en/marstrand/report-rattslakare.mp3",
      stamp: "FORENSIC MEDICINE",
      source: "Forensic Medicine Unit Gothenburg",
    },
    "photo-kajbod": {
      title: "Crime Scene Photo · Quayside Shed on Marstrandsön",
      summary: "Overview photo of the measurement station shed. Zoom in and inspect every detail.",
      body: "Forensic photograph of the quayside shed taken at 22:08. Inspect the lower-left floorboards, the center pedestal, the tool board on the right, and the doorway threshold at bottom right.",
      photo: {
        alt: "Crime scene photo inside the quayside shed on Marstrandsön with a shattered watch, empty pedestal, and empty tool hook",
        hiddenClues: {
          "klocka-2129": "Shattered waterproof regatta watch on the floor — stopped at exactly 21:29",
          "tom-piedestal-1912": "Empty mahogany pedestal — the 1912 Skagerak Cup was stolen",
          "tom-vinsch-krok": "Tool board: bronze winch handle #2 (2.6 kg) is missing from its hook",
          "farjebiljett-2145": "Torn ferry ticket for M/S Fjordpendeln (21:45 departure) by the threshold",
        },
      },
    },
    "karta-marstrand": {
      title: "Map & Actual Travel Times · Marstrandsön and Koön",
      summary: "Car-free island, 100–150 m strait (2-min ferry), and exact walking times between the pier, Societetshuset, and Carlsten Fortress.",
      body: "Marstrandsön is completely car-free. Anyone traveling to or from the mainland side (Koön) must take the pedestrian ferry across the 100–150 meter Marstrandsfjorden strait (crossing takes approx. 2 minutes; departures every 15 minutes until 22:00, then every 30 minutes on demand).",
      table: {
        headers: ["Route in Marstrand", "Distance", "Actual time"],
        rows: [
          ["Koön ↔ Marstrandsön (pedestrian ferry)", "100–150 m", "2 min crossing (every 15 min)"],
          ["Ferry landing ↔ Quayside shed (south promenade)", "approx. 220 m", "3 min walk"],
          ["Ferry landing ↔ Societetshuset (north quay)", "approx. 280 m", "3–4 min walk"],
          ["Ferry landing ↔ Carlsten Fortress (steep hill)", "approx. 650 m", "9 min uphill / 7 min downhill"],
          ["Koön ferry landing ↔ Arvidsvik bus stop", "approx. 30 m", "1 min walk"],
        ],
      },
      source: "Marstrand Harbor Plan · Västra Götaland Police",
    },
    regattaschema: {
      title: "Evening Log · Regatta Dinner at Societetshuset",
      summary: "Departure times for the five suspects leaving Societetshuset that evening.",
      body: "The autumn regatta dinner was held at Societetshuset on Marstrandsön's north harbor promenade. The hostess logged when guests said their goodbyes.",
      table: {
        headers: ["Name", "Left Societetshuset", "Stated destination"],
        rows: [
          ["Sven-Olof Rydberg", "20:54", "21:00 ferry to Koön & Bus 302"],
          ["Viktor Nyman", "21:07", "21:15 ferry to Koön (Skagerak Båtvarv)"],
          ["Helena Fors", "21:14", "Kajkanten Mat & Kaffe, then 21:30 ferry"],
          ["Lina Holm", "20:25", "Evening tour at Carlsten Fortress"],
          ["Mårten Ek", "Not at dinner", "On duty aboard M/S Fjordpendeln"],
        ],
      },
    },
    "mätlogg-boj": {
      title: "Digital Log · Measurement Station Alarm & Power Cut",
      summary: "The starting-buoy charging dock in the shed lost connection at exactly 21:29:12.",
      body: "The regatta's digital measurement server logged that the starting-buoy radio receiver inside the quayside shed went offline with a sudden power cut at 21:29:12 — the exact minute Göran's regatta watch shattered.",
      table: {
        headers: ["Time", "Unit", "Status"],
        rows: [
          ["20:42", "Measurement Station · Shed", "Göran Sjöstrand logs in"],
          ["21:24", "Quayside Shed · Entry Door", "Keycard #11 scanned"],
          ["21:29", "Starting buoy / bench", "Sudden outage (physical damage)"],
          ["21:52", "Harbor Office", "Night watchman calls police"],
        ],
      },
    },
    "passerlogg-kajbod": {
      title: "Access Log · Quayside Shed Card Reader",
      summary: "Regatta keycard #11 (signed out by Skagerak Båtvarv AB) opened the shed at 21:24 — nine minutes after the 21:15 ferry.",
      body: "The shed's card reader logged only two entries all evening: Göran's own card (#01) at 20:42 and boatyard card #11 at 21:24:05.",
      table: {
        headers: ["Time", "Card", "Registered holder", "Event"],
        rows: [
          ["20:42", "#01", "Göran Sjöstrand", "Quayside Shed · In"],
          ["21:24", "#11", "Skagerak Båtvarv AB (guest/measurement card)", "Quayside Shed · In"],
        ],
      },
      stamp: "KEY LEAD",
    },
    "farjelogg-marstrand": {
      title: "Ticket & Boarding Log · M/S Fjordpendeln",
      summary: "Viktor Nyman did NOT board the 21:15 ferry — his annual pass scanned at 21:44 for the 21:45 crossing!",
      body: "Pedestrian ferry M/S Fjordpendeln logs every annual pass and mobile ticket upon boarding. Viktor Nyman's annual pass is completely absent from the 21:15 run, but scanned at 21:44:18 on the 21:45 departure from Marstrandsön to Koön.",
      table: {
        headers: ["Departure", "Direction", "Notable passengers in investigation"],
        rows: [
          ["21:00", "Marstrandsön → Koön", "Sven-Olof Rydberg (20:58) · Deckhand: Mårten Ek"],
          ["21:15", "Marstrandsön → Koön", "11 passengers (NOT Viktor Nyman) · Deckhand: Mårten Ek"],
          ["21:30", "Marstrandsön → Koön", "Helena Fors (21:29) · Deckhand: Mårten Ek"],
          ["21:45", "Marstrandsön → Koön", "Viktor Nyman (scan 21:44) · Deckhand: Mårten Ek"],
        ],
      },
      stamp: "FERRY LOG",
      source: "Marstrandsfärjan (fictional operations log)",
    },
    "photo-farjelage": {
      title: "Scene Photo · Marstrandsön Ferry Landing in the Fog",
      summary: "Night photo of the ferry landing on Marstrandsön. Inspect the card post and mooring bollard closely.",
      body: "Photograph taken at 22:25 at the ferry landing. Examine the card-reader post on the left and the mooring bollard at bottom right.",
      photo: {
        alt: "Ferry landing on Marstrandsön in autumn fog with card reader and yellow oilskin fiber snagged on a bollard",
        hiddenClues: {
          "kortlasare-kaj": "Card-reader post at the ferry landing — logged Viktor's annual pass at 21:44",
          "gul-oljerock-fiber": "Torn yellow PVC oilskin fabric snagged on the mooring bollard",
        },
      },
    },
    "photo-cctv": {
      title: "Surveillance Still · South Harbor Promenade (21:38)",
      summary: "The harbor camera catches a figure in a yellow oilskin coat hauling a heavy duffel toward the ferry at 21:38.",
      body: "CAM-03 on the south harbor promenade (between the quayside shed and the ferry landing) caught a lone man in a yellow oilskin coat hurrying toward the ferry landing at 21:38:14 carrying a stuffed duffel bag.",
      photo: {
        alt: "Surveillance camera image from the harbor promenade on Marstrandsön at 21:38 showing a man in a yellow oilskin coat and duffel bag",
        hiddenClues: {
          "cctv-oljerock-2138": "Man in a yellow oilskin coat hurrying toward the ferry landing in the fog at 21:38",
          "cctv-sjosack-2138": "Heavy canvas duffel bag large enough to hold the 1912 Skagerak Cup and logbook",
        },
      },
    },
    "kvitto-helena": {
      title: "Card Receipt & Parking Log · Helena Fors",
      summary: "Helena paid at Kajkanten at 21:26, boarded the 21:30 ferry, and exited the Koön parking lot at 21:35.",
      body: "Register receipt from Kajkanten Mat & Kaffe (21:26:40), statements from two neighboring diners, ferry scan at 21:29, and barrier exit at Arvidsvik parking on Koön at 21:35 verify Helena's alibi to the second.",
      table: {
        headers: ["Time", "Location", "Verification"],
        rows: [
          ["21:26", "Kajkanten Mat & Kaffe", "Card payment 94 SEK + two witnesses"],
          ["21:29", "Marstrandsön ferry landing", "Boarding scan for 21:30 ferry"],
          ["21:35", "Arvidsvik parking, Koön", "Vehicle exit barrier"],
        ],
      },
    },
    "logg-lina-fastning": {
      title: "Visitor & Gate Log · Carlsten Fortress (Lina Holm)",
      summary: "Lina Holm clocked out through the Carlsten Fortress gate at 21:31 — a 9-minute steep hill from the shed.",
      body: "Carlsten Fortress's evening host and electronic gate log confirm Lina Holm wrapped up her tour in the courtyard at 21:25 and exited the fortress gate at 21:31. With a 7–9 minute steep stone descent to the harbor, she could not possibly have been in the quayside shed at 21:29.",
    },
    "kvitto-svenolof": {
      title: "Bus Ticket & Gas Receipt · Sven-Olof Rydberg",
      summary: "Sven-Olof boarded Bus 302 at Arvidsvik at 21:08 and bought gas in Kungälv (25 km away) at 21:34.",
      body: "Västtrafik's ticket log confirms boarding on Bus 302 at Arvidsvik (Koön, 30 m from the ferry landing) at 21:08, and the gas station receipt in Kungälv at 21:34 rules Sven-Olof out completely.",
    },
    "tjanstelogg-marten": {
      title: "Duty Roster · M/S Fjordpendeln (Mårten Ek)",
      summary: "Mårten Ek worked the 21:00, 21:15, 21:30, and 21:45 runs — confirmed by the captain and 14 passengers.",
      body: "The ferry captain confirms Mårten Ek never left the vessel between 20:45 and 22:15. Mårten was the one who saw the man in the yellow oilskin coat dash aboard the 21:45 ferry.",
    },
    "kvittens-kort-11": {
      title: "Sign-Out Receipt · Guest & Measurement Card #11 (Skagerak Båtvarv AB)",
      summary: "Viktor Nyman signed out measurement card #11 ahead of the autumn regatta keel weigh-ins on October 6.",
      body: "Inside Marstrands Segelsällskap 1898's key binder is the sign-out sheet for quayside shed keycard #11, issued October 6 for keel weigh-ins and signed 'V. Nyman, Skagerak Båtvarv AB'.",
      stamp: "SIGNED V.N.",
    },
    "sms-viktor-varv": {
      title: "Text Thread · Viktor Nyman & Boatyard Mechanic (Koön)",
      summary: "The mechanic on Koön asked where Viktor was at 21:35 because the boatyard gate was still locked and armed.",
      body: "Excerpt from boatyard mechanic Jonas Lindh's cell phone on Koön from Saturday evening.",
      smsThread: [
        { sender: "Jonas", time: "Oct 10 21:22", text: "Viktor, are you at the yard? You said you were catching the 21:15 ferry." },
        { sender: "Jonas", time: "Oct 10 21:35", text: "Hello? Gate's still alarmed and dark. Heading home now." },
        { sender: "Viktor", time: "Oct 10 21:51", text: "Got held up on the island longer than planned. Forget it, I'll handle boat #22 tomorrow morning." },
      ],
    },
    "labb-vinschvev-bestallning": {
      title: "Forensic Lab Request · The Bronze Winch Handle",
      summary: "Order trace analysis on the 2.6 kg bronze winch handle found in a toolbox at Skagerak Båtvarv AB.",
      body: "Police recovered a rinsed but scuffed bronze winch handle (#2, 25 cm, 2.6 kg) at Skagerak Båtvarv AB on Koön. Submit it to the forensics lab for blood, paint, and fiber testing.",
      lab: {
        pendingText: "Submit the bronze winch handle from Skagerak Båtvarv to the forensics lab.",
      },
    },
    "labb-vinschvev-resultat": {
      title: "Lab Report · Bronze Winch Handle #2 (Full Match)",
      summary: "Göran's blood, marine hull paint from Skagerak Båtvarv, and yellow oilskin fiber were found on the winch handle.",
      body: "Forensics report B-404 identified microscopic traces of Göran Sjöstrand's blood on the unedged grip end, the exact dark-blue epoxy antifouling paint used on Skagerak Båtvarv's slipway on Koön, and yellow PVC fibers matching the scrap on the mooring bollard. Its 3.8 cm straight profile matches the autopsy wound to the millimeter.",
      stamp: "LAB CONFIRMED",
      photo: {
        alt: "Forensic trace analysis of bronze winch handle #2 with blood, hull paint, and oilskin fibers",
      },
    },
    "mastlogg-marstrand": {
      title: "Cell Tower Log · Marstrandsön Quay vs. Koön",
      summary: "Viktor's phone pinged Marstrandsön Quay at 21:27 and 21:39 — switching to Koön only at 21:48.",
      body: "Carrier telecom records crush Viktor's 21:15 alibi: his cell phone stayed connected to sector tower 'Marstrandsön Kaj' (covering the quayside shed and promenade) at 21:27 and 21:39, and only switched to 'Koön Varv' at 21:48 right after the 21:45 ferry.",
      table: {
        headers: ["Time", "Subscriber", "Cell Tower", "Location"],
        rows: [
          ["21:05", "Viktor Nyman", "Marstrandsön Norr", "Societetshuset"],
          ["21:27", "Viktor Nyman", "Marstrandsön Kaj", "Quayside shed / south promenade"],
          ["21:39", "Viktor Nyman", "Marstrandsön Kaj", "Marstrandsön ferry landing"],
          ["21:48", "Viktor Nyman", "Koön Varv", "Skagerak Båtvarv AB, Koön"],
        ],
      },
      stamp: "TELECOM DATA",
    },
    "varvslarm-koon": {
      title: "Alarm Log · Skagerak Båtvarv AB (Koön)",
      summary: "The boatyard on Koön wasn't disarmed until 21:50 — 30 minutes after Viktor's claimed arrival.",
      body: "Skagerak Båtvarv AB's own alarm system on Koön remained armed all evening until 21:50:11, when Viktor Nyman's personal PIN disarmed it — three minutes after the 21:45 ferry docked on Koön.",
    },
    "mejl-svenolof": {
      title: "Email from Sven-Olof Rydberg (September 19)",
      summary: "A dry budget email about new starting buoys — a red herring with no connection to the murder.",
      body: "“Göran, we cannot purchase three new GPS buoys without a board vote. Bring a quote before the annual meeting and we'll see what the treasury can handle. / Sven-Olof”",
    },
    "labb-oljerock-bestallning": {
      title: "Forensic Lab Request · Yellow Oilskin Coat",
      summary: "Compare Viktor's yellow oilskin coat from the boatyard against the torn fiber on the mooring bollard.",
      body: "A damp yellow PVC oilskin coat hung at Skagerak Båtvarv AB with a fresh tear near the right pocket. Request fiber and physical-fit analysis against the fabric scrap from Marstrandsön's ferry landing.",
      lab: {
        pendingText: "Submit Viktor's yellow oilskin coat for physical-fit comparison against the bollard fiber.",
      },
    },
    "labb-oljerock-resultat": {
      title: "Lab Report · Yellow Oilskin Coat (Exact Fit)",
      summary: "The fabric scrap from the ferry-landing bollard matches edge-to-edge with the tear in Viktor's yellow oilskin.",
      body: "Microscopic edge-match analysis proves the yellow PVC scrap from the mooring bollard at Marstrandsön's ferry landing fits edge-to-edge into the tear on Viktor Nyman's oilskin coat.",
      stamp: "FULL MATCH",
    },
    "exhibit-loggbok": {
      title: "Measurement Sheet, Göran's Note & Draft Contract",
      summary: "Göran caught boat #22's altered keel weight (1,490 → 1,310 kg) and a 72,000 SEK deal for the 1912 logbook & cup.",
      body: "Two pages that tie the entire motive together: Göran's 19:40 note documenting that boat #22 (Skagerak VII) had been re-stamped at Skagerak Båtvarv AB and demanding a 21:20 meeting in the shed — alongside a seized draft contract from Västkustens Marinauktion HB for 72,000 SEK covering the 1912 Skagerak Cup and original logbook.",
      photo: {
        alt: "Measurement certificate with altered keel weight and a 72,000 SEK draft contract from Västkustens Marinauktion HB",
      },
    },
    "bankutdrag-viktor": {
      title: "Bank Statement · Skagerak Båtvarv AB (Koön)",
      summary: "Two deposits totaling 72,000 SEK (40,000 + 32,000 SEK) from Västkustens Marinauktion HB.",
      body: "Review of the boatyard's business account shows imminent bankruptcy in September — staved off by two transfers from Västkustens Marinauktion HB labeled 'Maritime collectibles 1912'.",
      table: {
        headers: ["Date", "Sender", "Reference", "Amount"],
        rows: [
          ["Sep 28", "Västkustens Marinauktion HB", "Advance 1912 items (part 1)", "+40,000 SEK"],
          ["Oct 7", "Västkustens Marinauktion HB", "Final payment pre-delivery (part 2)", "+32,000 SEK"],
          ["Total", "Amount received", "1912 Cup & logbook", "72,000 SEK"],
        ],
      },
      stamp: "FINANCIAL CRIME",
    },
    "sms-goran-viktor": {
      title: "Text Message · Göran Sjöstrand to Viktor Nyman at 21:04",
      summary: "Göran summoned Viktor to the quayside shed at 21:20 over both the keel fraud and the 1912 cup.",
      body: "The final text message from Göran Sjöstrand's cell phone, sent three minutes before Viktor walked out of Societetshuset.",
      smsThread: [
        { sender: "Göran", time: "Oct 10 21:04", text: "Viktor, I know boat #22's keel weight was altered at your yard and that you've been asking about the 1912 cup. Meet me at the quayside shed at 21:20 before I call the board." },
      ],
    },
    "sms-viktor-auktion": {
      title: "Message Log · Viktor & Västkustens Marinauktion HB",
      summary: "The buyer demanded delivery of the silver cup and logbook Sunday morning after wiring 72,000 SEK.",
      body: "Recovered messages from Viktor Nyman's office computer on Koön.",
      smsThread: [
        { sender: "Marinauktion", time: "Oct 8 16:40", text: "72,000 SEK has been wired. We're picking up the cup and 1912 logbook on Koön Sunday at 08:00." },
        { sender: "Viktor", time: "Oct 8 17:02", text: "Done. Regatta night in the fog is the best window — nobody watches the shed then." },
      ],
    },
    "skuldregister-varv": {
      title: "Corporate Debt Extract · Skagerak Båtvarv AB",
      summary: "The boatyard faced a 195,000 SEK payment enforcement order due Monday, October 12.",
      body: "Corporate credit records show Skagerak Båtvarv AB faced immediate insolvency on Monday, October 12 unless overdue supplier debts were cleared.",
    },
    "vittne-marten": {
      title: "Follow-Up Statement · Mårten Ek (21:45 Ferry)",
      summary: "Mårten identifies Viktor as the man in the yellow oilskin who jumped aboard at 21:44 with a clinking duffel.",
      body: "Shown the 21:38 CCTV still and the 21:44 pass scan, Mårten Ek confirms it was Viktor Nyman who sprinted onto the 21:45 ferry at the last second clutching a heavy canvas duffel that clinked like silver.",
    },
    "husrannsakan-varv": {
      title: "Seizure Report · Skagerak Båtvarv AB (Koön)",
      summary: "The 1912 Skagerak Cup, original logbook, and keycard #11 were found in a duffel under a tarp on Koön.",
      body: "During a search of the boat hall at Skagerak Båtvarv AB on Koön, police recovered the stolen 1912 silver Skagerak Cup, the original logbook, and regatta card #11 stuffed inside the wet canvas duffel beneath a tarpaulin. Every timestamp between 21:24 and 21:50 matches the Marstrand ferry schedule to the minute.",
      stamp: "SEIZED",
    },
  },
  testimonies: {
    "test-viktor-farja": {
      title: "Viktor's 21:15 ferry alibi collapses",
      body: "Confronted with the 21:44 ferry scan and the Marstrandsön Quay cell tower pings at 21:27/21:39, Viktor admits missing the 21:15 ferry and staying on Marstrandsön until 21:45.",
    },
    "test-viktor-kajbod": {
      title: "Viktor forced to admit using keycard #11 at the shed",
      body: "Faced with the October 6 sign-out receipt and the 21:24 access log, Viktor admits entering the quayside shed to meet Göran.",
    },
    "test-viktor-pokal": {
      title: "Viktor breaks down over the 72,000 SEK trail",
      body: "Confronted with the 72,000 SEK bank statement from Västkustens Marinauktion HB and Göran's 21:04 text, Viktor confesses to the theft and attack.",
    },
    "test-helena-kafe": {
      title: "Helena cleared via Kajkanten and the 21:30 ferry",
      body: "The 21:26 café receipt, 21:29 ferry scan, and 21:35 Koön parking exit clear Helena completely.",
    },
    "test-marten-tjanst": {
      title: "Mårten cleared and points out the man in yellow oilskin",
      body: "The duty roster confirms Mårten stayed on the ferry all evening, and he identifies the man on the 21:45 run.",
    },
    "test-lina-fastning": {
      title: "Lina cleared via Carlsten Fortress gate at 21:31",
      body: "Her 21:31 gate exit up at the fortress (9 min steep hill away) makes it impossible for Lina to be in the shed at 21:29.",
    },
    "test-svenolof-buss": {
      title: "Sven-Olof cleared via Bus 302 and Kungälv",
      body: "The 21:08 Arvidsvik bus ticket and 21:34 Kungälv gas receipt clear Sven-Olof completely.",
    },
  },
  interrogations: {
    "int-viktor-farja": {
      success: "The 21:44 ferry log and Marstrandsön Quay cell tower completely shatter Viktor's 21:15 alibi.",
    },
    "int-viktor-kajbod": {
      success: "The keycard #11 receipt and 21:24 access log force Viktor to admit entering the quayside shed.",
    },
    "int-viktor-pokal": {
      success: "Faced with the 72,000 SEK from Västkustens Marinauktion HB and Göran's 21:04 text, Viktor's defense crumbles.",
    },
    "int-helena-kafe": {
      success: "Helena's 21:26 receipt, 21:30 ferry boarding, and 21:35 Koön parking exit clear her.",
    },
    "int-marten-tjanst": {
      success: "Mårten stayed aboard the ferry all evening, and his sighting of the yellow oilskin coat proves decisive.",
    },
    "int-lina-fastning": {
      success: "The 21:31 gate log at Carlsten Fortress and the steep 9-minute hill clear Lina.",
    },
    "int-svenolof-buss": {
      success: "Bus 302 from Arvidsvik at 21:08 and refueling in Kungälv at 21:34 rule Sven-Olof out.",
    },
  },
  timeline: {
    "tl-sms-2104": {
      title: "Göran summons Viktor to the quayside shed",
      detail: "Göran texts Viktor about the keel fraud on boat #22 and the missing 1912 logbook.",
    },
    "tl-kort-11": {
      title: "Keycard #11 unlocks the quayside shed",
      detail: "Skagerak Båtvarv's measurement card #11 scans at the shed door reader.",
    },
    "tl-overfall-2129": {
      title: "The attack in the quayside shed",
      detail: "Göran's regatta watch shatters at 21:29 and the starting-buoy transmitter goes dead.",
    },
    "tl-viktor-farja-2145": {
      title: "Viktor sprints onto the 21:45 ferry",
      detail: "After the 21:38 CCTV sighting, Viktor scans aboard at 21:44 and disarms the Koön boatyard at 21:50.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Quayside Shed in Autumn Fog",
      prompt: "At what exact time did the attack occur inside the measurement station's quayside shed? Enter the timestamp.",
      placeholder: "Time (e.g. 21:00)",
      answers: ["21:29", "2129", "21.29", "21:29:12", "9:29", "9:29 pm"],
      hints: [
        "Compare the measurement station's digital power outage with the items in the quayside shed crime scene photo.",
        "Zoom in on the bottom left of the crime scene photo — Göran's shattered regatta watch shows the exact minute.",
        "The attack occurred at 21:29.",
      ],
      stageHints: [
        {
          focusLabel: "Crime Scene Photo · Quayside Shed",
          text: "Zoom in on the quayside shed crime scene photo — Göran's shattered watch lies on the lower-left floorboards.",
        },
        {
          focusLabel: "Regatta watch & digital log",
          text: "Both the watch on the floor and the starting-buoy outage in the digital log point to the exact same minute just before nine-thirty.",
        },
        {
          focusLabel: "21:29",
          text: "Enter 21:29 to open Envelope 2.",
        },
      ],
      introAudioTranscript:
        "Case file four. Stage one. The quayside shed in autumn fog. During the autumn regatta on car-free Marstrandsön, regatta commissioner Göran Sjöstrand is found dead inside the measurement station's quayside shed, and the historic nineteen-twelve Skagerak Cup has vanished. Inspect the crime scene, the shattered watch, and the digital log to pin down the exact minute of the attack.",
      englishIntroAudioUrl: "/audio/en/marstrand/intro-etapp-1.mp3",
      success: "Time of attack confirmed at 21:29. Envelope 2 is now open.",
    },
    "etapp-2": {
      title: "Stage 2 · The Ferry Across Marstrand Fjord",
      prompt: "What is the number of the keycard that unlocked the quayside shed at 21:24?",
      placeholder: "Card number (e.g. 01)",
      answers: ["11", "#11", "card 11", "keycard 11", "measurement card 11", "fob 11"],
      hints: [
        "Check the access log for the quayside shed's card reader — only one card besides Göran's own was used that evening.",
        "Cross-reference the log with the October 6 sign-out receipt signed by Skagerak Båtvarv AB.",
        "It was keycard #11 (enter 11).",
      ],
      stageHints: [
        {
          focusLabel: "Access log",
          text: "Open the quayside shed access log and compare it with the sign-out sheet from Skagerak Båtvarv AB.",
        },
        {
          focusLabel: "The boatyard's measurement card",
          text: "At 21:24, the door was unlocked using Skagerak Båtvarv AB's guest and measurement card.",
        },
        {
          focusLabel: "#11",
          text: "Enter 11 for keycard #11 to open Envelope 3.",
        },
      ],
      introAudioTranscript:
        "Stage two. The ferry across Marstrand Fjord. On car-free Marstrandsön, the fifteen-minute pedestrian ferry schedule and the steep climb up to Carlsten Fortress separate truth from lies. Review the ferry log, harbor camera still, and shed card reader to find out which keycard unlocked the door five minutes before the killing.",
      englishIntroAudioUrl: "/audio/en/marstrand/intro-etapp-2.mp3",
      success: "Keycard #11 ties Skagerak Båtvarv AB to the quayside shed at 21:24. Envelope 3 is now open.",
    },
    "etapp-3": {
      title: "Stage 3 · Sabotage at the Boatyard",
      prompt: "Which heavy boatyard tool was used as the murder weapon according to the forensics lab report?",
      placeholder: "Tool (e.g. wrench)",
      answers: ["winch handle", "bronze winch handle", "the bronze winch handle", "winch handle #2", "bronze winch handle #2", "winch crank"],
      hints: [
        "Submit the lab request for the tool recovered at Skagerak Båtvarv AB.",
        "Compare it with the empty hook (#2) on the tool board in the quayside shed crime scene photo.",
        "The weapon was a bronze winch handle (2.6 kg).",
      ],
      stageHints: [
        {
          focusLabel: "Lab request",
          text: "Send the tool from Skagerak Båtvarv to the forensics lab while reviewing the cell tower log.",
        },
        {
          focusLabel: "3.8 cm bronze impression",
          text: "The medical examiner found bronze and blue hull paint — lab report B-404 identifies a 25 cm bronze boating tool.",
        },
        {
          focusLabel: "Bronze winch handle",
          text: "Enter winch handle (or bronze winch handle) to open Envelope 4.",
        },
      ],
      introAudioTranscript:
        "Stage three. Sabotage at the boatyard. Telecom data from Marstrandsön and the alarm log on Koön prove someone lied about their ferry crossing in the fog. Submit the recovered tool and yellow oilskin coat to the forensics lab and identify which piece of boatyard gear served as the murder weapon.",
      englishIntroAudioUrl: "/audio/en/marstrand/intro-etapp-3.mp3",
      success: "Bronze winch handle #2 is confirmed with blood, hull paint, and oilskin fibers. Envelope 4 is now open.",
    },
    "etapp-4": {
      title: "Stage 4 · The Skagerak Cup and the Debts",
      prompt: "How much in SEK was paid out by Västkustens Marinauktion HB for the cup and the 1912 logbook?",
      placeholder: "Amount in SEK (e.g. 50 000)",
      answers: ["72 000", "72000", "72,000", "72 000 sek", "72000 sek", "72,000 sek", "seventy-two thousand"],
      hints: [
        "Add up the two transfers from Västkustens Marinauktion HB on Skagerak Båtvarv's bank statement.",
        "The total also appears on the seized draft contract and in the October 8 message thread.",
        "The sum was 72,000 SEK (40,000 + 32,000 SEK).",
      ],
      stageHints: [
        {
          focusLabel: "Bank statement & draft contract",
          text: "Review Skagerak Båtvarv's bank statement and the exhibit with the draft contract.",
        },
        {
          focusLabel: "Two installments",
          text: "Add 40,000 SEK (Sep 28) and 32,000 SEK (Oct 7) from Västkustens Marinauktion HB.",
        },
        {
          focusLabel: "72,000 SEK",
          text: "Enter 72,000 to advance to the prosecution.",
        },
      ],
      introAudioTranscript:
        "Stage four. The Skagerak Cup and the debts. Beneath the foggy regatta evening lie both tampered keel weights and a desperate deal to save a debt-ridden boatyard on Koön. Examine the bank statement, the measurement records, and the final messages before you present your prosecution.",
      englishIntroAudioUrl: "/audio/en/marstrand/intro-etapp-4.mp3",
      success: "The motive is crystal clear: 72,000 SEK for the 1912 cup & logbook plus covered-up keel fraud. Time to prosecute.",
    },
    "etapp-5": {
      title: "Stage 5 · Bring Charges",
      prompt: "Compile your six-point prosecution: culprit, motive, weapon, crime scene, time window, and decisive evidence.",
      hints: [
        "Confront Viktor about the cup using the bank statement and Göran's 21:04 text if you haven't unlocked the Koön seizure yet.",
        "Connect Viktor Nyman to 72,000 SEK + keel fraud, the bronze winch handle, the quayside shed on Marstrandsön, and 21:29.",
        "Cite the strongest technical evidence: the 21:44 ferry log, keycard #11, cell tower log, winch handle lab report, and Koön seizure.",
      ],
      stageHints: [
        {
          focusLabel: "Final interrogation",
          text: "Confront Viktor Nyman with the bank statement (72,000 SEK) and Göran's 21:04 text.",
        },
        {
          focusLabel: "Six prosecution points",
          text: "Culprit: Viktor Nyman. Motive: hide keel fraud and 72,000 SEK sale of the 1912 cup. Weapon: bronze winch handle. Scene: quayside shed on Marstrandsön. Time: 21:29.",
        },
        {
          focusLabel: "Decisive evidence",
          text: "Select the ferry log (21:44), cell tower log (Marstrandsön Quay), keycard #11, winch handle lab report, and Koön seizure.",
        },
      ],
      introAudioTranscript:
        "Stage five. The prosecution. The fog over Marstrand Fjord has lifted. Now summarize your charges across six points — culprit, motive, weapon, crime scene, time window, and decisive evidence. Gather your team and deliver your closing case.",
      englishIntroAudioUrl: "/audio/en/marstrand/intro-etapp-5.mp3",
      success: "Your prosecution holds up in court. The mystery over Marstrand Fjord is solved!",
    },
  },
  solution: {
    brokenAlibi:
      "Viktor claimed he caught the 21:15 ferry to Koön, but the 21:44 ferry scan, Marstrandsön Quay cell tower pings (21:27/21:39), and the 21:50 boatyard alarm shatter his alibi.",
    motive:
      "Cover up the tampered keel weight on boat #22 and deliver the stolen 1912 Skagerak Cup & logbook for 72,000 SEK to Västkustens Marinauktion HB.",
    decisive:
      "Ferry log (21:44 scan), Marstrandsön Quay cell tower log, keycard #11 at 21:24, bronze winch handle lab report, and the boat-hall seizure on Koön.",
    summary:
      "Facing bankruptcy at Skagerak Båtvarv AB, Viktor Nyman took 72,000 SEK from Västkustens Marinauktion HB for the 1912 cup and original logbook while also rigging the keel weight on boat #22. When Göran Sjöstrand summoned him to the shed at 21:20, Viktor used measurement card #11 at 21:24, struck Göran down with bronze winch handle #2 at 21:29, stuffed the trophy into a duffel, and sprinted for the 21:45 ferry to Koön.",
    reveal: [
      "At 21:04, Göran Sjöstrand texted Viktor confronting him over boat #22's keel fraud and the 1912 logbook.",
      "Viktor skipped the 21:15 ferry and unlocked the quayside shed with his signed-out card #11 at 21:24.",
      "At 21:29 he struck Göran with bronze winch handle #2 (2.6 kg), shattering his regatta watch, and stole the cup & logbook.",
      "At 21:38 he was caught on harbor CCTV in a yellow oilskin coat, snagged his coat on a bollard, and scanned onto the 21:45 ferry at 21:44.",
      "The 21:50 Koön boatyard alarm, lab report B-404, and the seizure beneath the tarp seal his guilt.",
    ],
    motives: {
      "motive-viktor-72000": "Hide keel fraud on boat #22 and deliver the 1912 cup & logbook for 72,000 SEK to save the boatyard",
      "motive-helena-regel": "Anger over the handicap rule during the regatta dinner",
      "motive-lina-forskning": "Steal the original logbook for a book on Bohuslän sailing",
      "motive-svenolof-budget": "Dispute over the budget for new GPS starting buoys",
    },
    decisiveOptions: {
      "decisive-marstrand-tech": "21:44 ferry log, Marstrandsön Quay cell tower, card #11, winch handle lab report & Koön seizure",
      "decisive-helena-brak": "Helena argued with Göran at Societetshuset at 20:50",
      "decisive-lina-intresse": "Lina wanted to read the 1912 logbook and was on the island that night",
      "decisive-marten-nyckel": "Mårten worked on the ferry and knew the harbor well",
    },
    prosecution: {
      culprit: ["viktor", "viktor nyman", "nyman"],
      motive: ["72 000", "72000", "72,000", "bankruptcy", "keel", "keel weight", "cup", "trophy", "auction", "debt"],
      weapon: ["winch handle", "bronze winch handle", "bronze", "winch", "handle"],
      scene: ["quayside shed", "shed", "measurement station", "marstrandsön", "harbor promenade"],
      window: ["21:29", "2129", "21.29", "21:24", "21:30", "9:29"],
    },
    resolution: {
      introText: "The prosecutor tests your charges point by point against the ferry timetable and forensic trail across Marstrand Fjord.",
      culprit: {
        correctLabel: "Viktor Nyman (boatyard manager, Skagerak Båtvarv AB)",
        explanation:
          "Viktor claimed he took the 21:15 ferry to Koön, but card #11 at the shed at 21:24, the Marstrandsön Quay cell tower at 21:27/21:39, the 21:44 ferry scan, and the 21:50 Koön alarm demolish his alibi.",
      },
      motive: {
        correctLabel: "Save his debt-ridden boatyard via a 72,000 SEK sale of the 1912 cup & cover up keel fraud",
        explanation:
          "Skagerak Båtvarv AB was days from bankruptcy, and Viktor had already taken 72,000 SEK (40,000 + 32,000 SEK) from Västkustens Marinauktion HB. When Göran exposed both boat #22's keel fraud and the missing logbook at 21:04, Viktor struck.",
      },
      weapon: {
        correctLabel: "Bronze winch handle #2 (2.6 kg, 25 cm)",
        explanation:
          "Lab report B-404 matched Göran's blood, dark-blue epoxy hull paint from Skagerak Båtvarv's slipway, and yellow oilskin fiber on the winch handle — matching the 3.8 cm autopsy impression.",
      },
      scene: {
        correctLabel: "The Measurement Station Quayside Shed on Marstrandsön",
        explanation:
          "The killing took place inside the quayside shed on the south harbor promenade, where Göran's regatta watch shattered and the buoy receiver was smashed.",
      },
      window: {
        correctLabel: "21:29 (21:24–21:38)",
        explanation:
          "The regatta watch stopped and the digital station went dark at exactly 21:29, between keycard #11 at 21:24 and harbor camera CAM-03 at 21:38.",
      },
      evidence: {
        correctLabel: "Ferry log (21:44), cell tower log (Marstrandsön Quay), card #11, winch handle lab report & Koön seizure",
        explanation:
          "The timetable across the 150-meter strait and forensic matches convict Viktor while clearing Helena (21:30 ferry), Lina (Carlsten Fortress 21:31), Mårten (on duty), and Sven-Olof (Bus 302 at 21:08).",
      },
      epilogue:
        "The 1912 Skagerak Cup and original logbook are safely back on Marstrandsön. Viktor Nyman is bound to the murder of Göran Sjöstrand at 21:29, and Case File 04 is officially closed.",
      audioTranscript:
        "The investigation over Marstrand Fjord is closed. The autumn fog of Saturday, October tenth could not hide the trail on car-free Marstrandsön. At twenty-one twenty-nine, regatta commissioner Göran Sjöstrand's waterproof watch shattered under a fatal blow from a heavy bronze winch handle inside the measurement station's quayside shed. Behind the murder stood boatyard manager Viktor Nyman of Skagerak Båtvarv on Koön. Desperate to save his failing boatyard from bankruptcy, he had accepted seventy-two thousand kronor from Västkustens Marinauktion to smuggle out the historic nineteen-twelve Skagerak Cup and original logbook, while also rigging the keel weight on boat number twenty-two. When Göran confronted him by text at twenty-one oh-four, Viktor skipped the nine-fifteen ferry, unlocked the shed with his measurement card number eleven at twenty-one twenty-four, and struck five minutes later. At twenty-one thirty-eight his yellow oilskin coat was caught on harbor surveillance with the duffel bag, a fabric scrap tore loose on the bollard, and he didn't scan aboard the nine forty-five ferry to Koön until twenty-one forty-four — followed closely by the boatyard alarm at twenty-one fifty. Helena Fors, Mårten Ek, Lina Holm, and Sven-Olof Rydberg were all cleared by the ferry timetable and island distances. Justice has been served, and Case File four is closed.",
      englishAudioUrl: "/audio/en/marstrand/marstrand-upplosning.mp3",
    },
  },
  map: {
    regionLabel: "Marstrandsön & Koön · Bohuslän",
    waterLabels: ["MARSTRAND FJORD"],
    locations: {
      kajboden: { label: "Measurement Quayside Shed", sublabel: "Crime scene · 21:29" },
      "farjelage-on": { label: "Marstrandsön Ferry Landing", sublabel: "21:45 ferry · car-free island" },
      societetshuset: { label: "Societetshuset · North Quay", sublabel: "Regatta dinner · 280 m" },
      "carlstens-fastning": { label: "Carlsten Fortress", sublabel: "Steep hill · 650 m" },
      "hamnpromenaden-cctv": { label: "Camera · South Promenade", sublabel: "Yellow oilskin caught at 21:38" },
      "farjelage-koon": { label: "Koön Ferry Landing & Arvidsvik", sublabel: "Mainland & bus stop" },
      "mast-marstrand": { label: "Marstrand Cell Tower", sublabel: "Sector Marstrandsön / Koön" },
      "varvet-koon": { label: "Boatyard Hall · Koön", sublabel: "Alarm & seizure" },
    },
    routes: {
      "r-sundet": { distanceLabel: "100–150 m", timeLabel: "2 min ferry" },
      "r-farja-kajbod": { distanceLabel: "approx. 220 m", timeLabel: "3 min" },
      "r-farja-societet": { distanceLabel: "approx. 280 m", timeLabel: "3–4 min" },
      "r-farja-fastning": { distanceLabel: "approx. 650 m", timeLabel: "9 min up / 7 min down" },
    },
  },
};
