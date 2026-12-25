import type { CaseTranslation } from "../localize";

export const abiskoEn: CaseTranslation = {
  caseId: "abisko-fjallstation",
  locale: "en",
  title: "The Night Train to Abisko",
  subtitle: "A case from the Abisko Archive",
  location: "Abisko, Abiskojåkka & Torneträsk, Lappland",
  duration: "90–150 minutes",
  victim: "Dr. Sverker Lindholm, 58, Research Director at Nordiska Isarkivet",
  disclaimer:
    "All people, companies, train operators, research groups, and events in this case are fictional. The locations in Lappland — Abisko, Abisko Östra, Abiskojåkka, Nuolja, Torneträsk, Björkliden, E10, and Kiruna — are real.",
  intro:
    "On a bitterly cold January evening, the night train rolls into Abisko just before a sudden blizzard sweeps across Torneträsk and shuts down Highway E10 toward Kiruna. At 21:48, the night technician finds research director Dr. Sverker Lindholm dead inside the refrigerated glaciology annex at Nordkalottens Fjällstation — and the 12,000-year-old ice core T-44 along with his encrypted field logbook have vanished without a trace. In the middle of the blowing snow, every footprint, train time, and kilometer along the E10 counts. You have been handed the sealed Case File 05.",
  suspects: {
    astrid: {
      role: "Deputy Glaciologist, Nordiska Isarkivet",
      profile:
        "Meticulous and ambitious field researcher responsible for calibrating ice core T-44 from Torneträsk. Knows every door, ski locker, and temperature log in the annex.",
      claimedAlibi:
        "Claims she walked down toward the shore of Torneträsk at 20:50 to watch the northern lights, turned back when the blowing snow picked up, and sat in the main lodge's sauna lounge from 21:05 to 21:40.",
      claims: {
        "astrid-lounge": "I sat in the main lodge's sauna lounge from 21:05 to 21:40 all evening.",
        "astrid-kort": "I never touched spare keycard #04 and did not enter through the ski shed's rear door.",
        "astrid-data": "The calibration data for T-44 is completely accurate — I have nothing to do with Arktisk Resursanalys AB.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "I closed up the cold lab with Sverker just before eight-thirty and put on my winter parka to walk down toward Torneträsk and look for the northern lights. But the wind picked up so fast around twenty fifty-five that I turned back and went into the main lodge's sauna lounge by twenty-one oh-five. I sat there with a thermos of tea until twenty-one forty. I haven't even seen spare keycard number four today, and my calibration figures for T-44 can withstand any audit.",
        voiceDirection:
          "Composed, controlled American female scientist. Slightly guarded tone when mentioning the calibration data.",
        englishAudioUrl: "/audio/en/abisko/testimony-astrid.mp3",
      },
    },
    henrik: {
      role: "Mountain Guide & Snowmobile Operator, Abisko Östra",
      profile:
        "Seasoned mountain guide who hauled drilling gear onto the ice of Torneträsk for the research team. Had a loud argument with Sverker over an unpaid December snowmobile transport invoice.",
      claimedAlibi:
        "Claims he rode his snowmobile two kilometers east to Fjällkaféet Norrsken in Abisko Östra at 20:45 and sat at the counter from 20:55 to 21:35.",
      claims: {
        "henrik-kafe": "I rode to Abisko Östra at 20:45 and sat at Fjällkaféet Norrsken from 20:55 to 21:35.",
        "henrik-faktura": "My argument with Sverker was just about an overdue invoice for the ice transports.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Yeah, I gave Sverker a piece of my mind this afternoon because I want to be paid for three weeks of snowmobile hauls out on Torneträsk. But at twenty forty-five I took my sled the two kilometers east to Abisko Östra before the blowing snow wiped out visibility. I sat at Fjällkaféet Norrsken from five to nine until twenty-one thirty-five having coffee and chatting with the waitress. The GPS tracker on the snowmobile shows every single meter.",
        voiceDirection:
          "Gruff, straightforward American male guide. Blunt but cooperative.",
        englishAudioUrl: "/audio/en/abisko/testimony-henrik.mp3",
      },
    },
    maja: {
      role: "PhD Candidate in Climate Physics, arrived on the evening train",
      profile:
        "Newly arrived doctoral researcher who stepped off the Polartåget train from Kiruna at 20:32 to examine Sverker's ice cores. Handled the guest keys during evening check-in.",
      claimedAlibi:
        "Claims she walked up toward Nuolja's valley lift station at 21:00 to see if the chairlift was running, turned back at the wind closure at 21:12, and ate evening soup in the main lodge dining hall from 21:15 to 21:45.",
      claims: {
        "maja-matsal": "I turned back at Nuolja's valley station at 21:12 and sat in the dining hall from 21:15 to 21:45.",
        "maja-kort": "Spare keycard #04 stayed inside my reception binder all evening.",
      },
      testimonyAudio: {
        durationHint: "0:33",
        transcript:
          "I stepped off the Polartåget train at Abisko Turiststation at twenty thirty-two and dropped my bag in cabin nine. Around nine I walked up toward Nuolja's valley station to see if the lift up to the aurora lookout was open, but the attendant closed it for high winds at twenty-one twelve. So I headed straight into the main lodge dining hall and had reindeer soup from nine-fifteen to nine forty-five. And as for spare keycard number four, I honestly thought it was still in the binder.",
        voiceDirection:
          "Warm, slightly nervous American female PhD student. Honest and quick to clarify details.",
        englishAudioUrl: "/audio/en/abisko/testimony-maja.mp3",
      },
    },
    torbjorn: {
      role: "Technical Consultant, Arktisk Resursanalys AB",
      profile:
        "Polished industry consultant monitoring environmental data ahead of an upcoming mining prospecting application in the mountains. Tried earlier in the week to buy early access to T-44.",
      claimedAlibi:
        "Claims he left the station by rental car at 20:35 westbound along Highway E10 to Björkliden (10 km) and checked into Björklidens Vinterstugor at 20:48 before the blizzard killed visibility.",
      claims: {
        "torbjorn-bjorkliden": "I drove to Björkliden at 20:35 and was at Björklidens Vinterstugor from 20:48 all evening.",
        "torbjorn-arvode": "Arktisk Resursanalys AB has never paid any researcher at Nordiska Isarkivet.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "I understand why people are looking sideways at me since we wanted an early look at the Torneträsk raw data. But I left Abisko in my rental car at twenty thirty-five and drove the ten kilometers west along the E10 to Björkliden. That takes about ten minutes in normal road conditions. I checked into Björklidens Vinterstugor at twenty forty-eight and stayed in the lobby bar the rest of the evening while the blizzard shut the highway down. I know nothing about any payments to researchers at the station.",
        voiceDirection:
          "Smooth, polished American male corporate consultant. Calm and rehearsed, evasive about payments.",
        englishAudioUrl: "/audio/en/abisko/testimony-torbjorn.mp3",
      },
    },
    ylva: {
      role: "Freelance Science Journalist",
      profile:
        "Investigative environmental reporter following Nordiska Isarkivet's drilling on Torneträsk. Received an anonymous tip that the heavy-metal readings in T-44 didn't add up.",
      claimedAlibi:
        "Claims she walked the 500 meters down to the ice edge of Torneträsk at 20:55 to photograph the northern lights and uploaded image files from the lakeside cabin between 21:14 and 21:24.",
      claims: {
        "ylva-strand": "I was at the Torneträsk lakeside cabin uploading image files from 21:14 to 21:24.",
        "ylva-tips": "I didn't break into the annex — I only photographed the field sheet in the hallway.",
      },
      testimonyAudio: {
        durationHint: "0:33",
        transcript:
          "Okay, I admit I snapped a couple of phone photos of the open calibration binder in the hallway earlier this afternoon because I got a tip about doctored heavy-metal numbers. But at twenty fifty-five I walked the five hundred meters down to the lakeside cabin on Torneträsk to catch the northern lights before the storm hit. Between twenty-one fourteen and twenty-one twenty-four I was sitting by the hearth with two other guests uploading RAW photos to my newsroom.",
        voiceDirection:
          "Alert, articulate American female journalist. Candid and brisk.",
        englishAudioUrl: "/audio/en/abisko/testimony-ylva.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · Glaciology Annex Cold Lab",
      summary: "Dr. Sverker Lindholm was found at 21:48 in the cold lab; ice core T-44 and the encrypted field logbook are missing.",
      body: "At 21:48, the night technician at Nordkalottens Fjällstation raised the alarm after the temperature alert triggered in the glaciology annex. The main entrance facing the courtyard was locked with its night latch, but the rear door leading to the unheated ski shed showed a trail of melting snow inside the threshold. Inside the cold lab (-12 °C), Dr. Sverker Lindholm lay deceased beside the workbench. The insulated cryo-case for the 12,000-year-old core T-44 stood open and empty, and his encrypted field logbook was gone. On the concrete floor lay a cracked digital cold-alarm display, and by the rear door lay a dropped black glove.",
      audioCaption: "Recorded crime scene report (forensic technician, Kiruna)",
      transcript:
        "Crime scene report, Case File 05. At twenty-one forty-eight, the night technician at Nordkalottens Fjällstation raised the alarm after a temperature warning went off in the glaciology annex. The front entrance was locked from inside, but the rear door leading to the unheated ski shed showed melted snow across the threshold. Inside the minus-twelve-degree cold lab, Dr. Sverker Lindholm was found dead beside the workbench. The insulated cryo-case for the twelve-thousand-year-old ice core T-44 stood open and empty, and his encrypted field logbook was missing. A cracked digital cold-alarm display lay on the concrete floor, and a black glove had been dropped near the rear door.",
      englishAudioUrl: "/audio/en/abisko/report-brottsplats.mp3",
      stamp: "CASE FILE 05",
      source: "Norrbotten Police · Forensics Unit",
      fragments: {
        "frag-frys-1": {
          label: "Door status upon arrival",
          body: "The main entrance was locked from the inside. The rear door toward the ski shed has a keycard reader and an automatic closer — a streak of melted snow inside the threshold shows someone entered and exited through the back during the blizzard.",
        },
        "frag-frys-2": {
          label: "Items at the workbench",
          body: "Empty cryo-case for T-44 with no pry marks, a shattered glass vial of blue antifreeze, and an empty metal rack where a 2.4 kg stainless-steel drill sleeve is normally stored.",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Report · Wound Pattern",
      summary: "A single heavy blow to the back of the head with a heavy grooved metal cylinder (8 cm diameter, approx. 2.4 kg).",
      body: "Cause of death: severe cranial trauma from blunt force delivered from behind. The imprint shows a round, grooved stainless-steel rim 8 cm in diameter — consistent with a drill sleeve weighing roughly 2.3–2.6 kg. Estimated time of death: 21:10–21:28. No defensive wounds on the hands, indicating the victim knew the person who entered the lab.",
      audioCaption: "Recorded medical examiner's report",
      transcript:
        "Medical examiner's report, Case File 05. Cause of death: severe blunt-force trauma to the back of the skull. The impact imprint shows a circular, grooved stainless-steel rim eight centimeters in diameter, consistent with a drill sleeve weighing roughly two point four kilograms. Time of death is estimated between twenty-one ten and twenty-one twenty-eight. There are no defensive wounds on the hands, indicating Dr. Lindholm recognized the person who entered the laboratory.",
      englishAudioUrl: "/audio/en/abisko/report-rattslakare.mp3",
      stamp: "FORENSIC MEDICINE",
      source: "Forensic Medicine Unit",
    },
    "photo-frysrum": {
      title: "Crime Scene Photo · Glaciology Annex Cold Lab",
      summary: "Overview photo of the cold lab. Zoom in — inspect the details closely.",
      body: "Forensic photograph taken at 22:04 before any items were moved. Inspect the floor on the left, the cryo-case on the workbench in the center, the floor by the rear door, and the drill rack on the right.",
      photo: {
        alt: "Crime scene photograph inside the glaciology annex cold lab in Abisko",
        hiddenClues: {
          "termometer-2118": "Cracked cold-alarm display on the floor — timestamp frozen at exactly 21:18",
          "tom-kryocylinder": "Open cryo-case for ice core T-44 — no pry marks on the quick-release latch",
          "skoterhandske-dorr": "Dropped black fleece-lined glove (size M) by the rear door to the ski shed",
          "borrhylsa-stall": "Empty slot in the drill rack on the right — 2.4 kg stainless-steel drill sleeve missing",
        },
      },
      lab: {
        pendingText: "Send the dropped black glove for DNA and fluid analysis — awaiting NFC lab report.",
      },
      stamp: "CRIME SCENE PHOTO",
      source: "Forensics Unit",
    },
    "logg-kylrum": {
      title: "Cold Room & Vibration Log · Glaciology Annex",
      summary: "The rear door opened at 21:13, the workbench vibration sensor triggered at 21:18, and the rear door closed at 21:20.",
      body: "Automated facility operations log from Nordkalottens Fjällstation (synced to atomic time).",
      table: {
        headers: ["Time", "Sensor", "Event"],
        rows: [
          ["20:25", "Main Entrance", "Exit — Dr. S. Lindholm & A. Holmgren"],
          ["20:41", "Main Entrance", "Entry — Dr. S. Lindholm (alone, personal card)"],
          ["21:13", "Rear Door (Ski Shed)", "Card reader unlocked — not a primary card (see access log)"],
          ["21:18", "Workbench / Cold Alarm", "Heavy impact + cold-alarm display lost signal"],
          ["21:20", "Rear Door (Ski Shed)", "Door closed — +3.4 °C temperature spike logged"],
          ["21:48", "Main Entrance", "Night technician opens after temperature warning"],
        ],
      },
      stamp: "OPERATIONS LOG",
      source: "Nordkalottens Fjällstation · Operations",
    },
    "karta-abisko": {
      title: "Geographic Distance Table · Abisko, Björkliden & Kiruna",
      summary: "Actual distances and travel times around Abisko during the January 17 blizzard.",
      body: "Verified distance table for the Abisko area. Highway E10 toward Kiruna was closed to all vehicle traffic at 21:05 due to severe blowing snow.",
      table: {
        headers: ["Route", "Distance", "Travel Time (Winter Evening)"],
        rows: [
          ["Glaciology Annex ↔ Main Lodge / Ski Lockers", "120 m", "2 min walk"],
          ["Glaciology Annex ↔ Abiskojåkka Footbridge", "400 m", "5–6 min walk"],
          ["Glaciology Annex ↔ Torneträsk Lakeside Cabin", "500 m", "7 min walk"],
          ["Glaciology Annex ↔ Nuolja Valley Station (Chairlift)", "650 m", "9 min walk"],
          ["Abisko Turiststation ↔ Abisko Östra (Fjällkaféet)", "2.0 km", "22 min walk / 4 min snowmobile"],
          ["Abisko ↔ Björkliden (E10 West)", "10 km", "10 min drive (normal) / treacherous in whiteout"],
          ["Abisko ↔ Kiruna (E10 East / Malmbanan Rail)", "95 km", "1 hr 12 min drive (E10 closed 21:05) / 1 hr 15 min train"],
        ],
      },
      stamp: "GEOGRAPHY",
      source: "Norrbotten Police · Mapping Support",
    },
    "vaderrapport-abisko": {
      title: "Weather & Road Report · E10 & Nuolja",
      summary: "Sudden blizzard hit at 20:55; Nuolja chairlift closed at 21:12 and E10 eastbound closed at 21:05.",
      body: "Temperature -14 °C, wind gusts up to 21 m/s from the northwest starting at 20:55. The Nuolja chairlift (to the aurora sky station) closed for wind at 21:12. Highway E10 east toward Kiruna (95 km) was gated shut at 21:05, and snowplows heading west toward Björkliden reported near-zero visibility after 21:00.",
      stamp: "WEATHER LOG",
      source: "Mountain Weather Service · Abisko",
    },
    "passerlogg-skidbod": {
      title: "Access Log · Ski Shed Rear Door",
      summary: "Spare keycard #04 unlocked the rear door toward the ski shed at 21:13:22 — five minutes before the attack.",
      body: "Excerpt from the electronic card reader on the glaciology annex's rear door facing the unheated ski shed.",
      table: {
        headers: ["Time", "Card ID", "Registered Holder", "Status"],
        rows: [
          ["17:40", "Card #01", "Dr. Sverker Lindholm", "Unlocked"],
          ["18:15", "Card #02", "Astrid Holmgren", "Unlocked"],
          ["21:13:22", "Spare Card #04", "Unassigned (Guest/Spare)", "Unlocked"],
          ["21:20:09", "Inside (handle)", "—", "Exit"],
        ],
      },
      stamp: "ACCESS LOG",
      source: "Nordkalottens Fjällstation · Security",
    },
    "kvitto-kort-04": {
      title: "Key Roster · Check-In & Spare Cards",
      summary: "Maja Lindqvist signed out the guest binder containing spare keycard #04 at 20:36 upon check-in.",
      body: "The lodge front-desk log shows Maja Lindqvist picked up the Nordiska Isarkivet guest binder at 20:36 right after the Polartåget train arrived at 20:32. Inside the binder were two guest cards plus unmarked spare keycard #04 with access to the glaciology annex ski shed.",
      stamp: "FRONT DESK",
      source: "Nordkalottens Fjällstation",
    },
    "sms-maja-astrid": {
      title: "Text Thread · Astrid Holmgren ↔ Maja Lindqvist",
      summary: "At 20:43 Astrid asked to borrow spare keycard #04 claiming her own card had 'demagnetized'.",
      body: "Extracted from Maja Lindqvist's cell phone with consent.",
      smsThread: [
        { sender: "Astrid", time: "20:43", text: "Hi Maja! Welcome up to Abisko. My own card #02 won't read in this cold — can I borrow spare card #04 from the binder tonight to grab my skis?" },
        { sender: "Maja", time: "20:44", text: "Of course! Should I leave it on the bench in cabin 9 or meet you in the lobby?" },
        { sender: "Astrid", time: "20:45", text: "I'll swing by the lobby in a minute. Don't mention it to Sverker, he's so strict about the spare cards." },
      ],
      stamp: "PHONE DATA",
      source: "Norrbotten Police · Digital Forensics",
    },
    "tagbiljett-maja": {
      title: "Train Ticket & Dining Receipt · Maja Lindqvist",
      summary: "Polartåget arrived at Abisko Turiststation at 20:32; Maja paid for reindeer soup in the dining hall at 21:16.",
      body: "Card purchase in the main lodge dining hall at 21:16 (165 SEK) plus a coffee refill at 21:29. The dining hostess confirms Maja sat continuously at window table 4 from 21:15 to 21:40 — right when the assault took place at 21:18.",
      stamp: "RECEIPT",
      source: "Polartåget AB / Nordkalotten Dining Hall",
    },
    "skoterlogg-henrik": {
      title: "Snowmobile GPS & Café Receipt · Henrik Nyström (Abisko Östra)",
      summary: "Henrik's snowmobile left the station at 20:45 and remained parked outside Fjällkaféet Norrsken in Abisko Östra from 20:51 to 21:38.",
      body: "Rental GPS log tracks a 2.0 km ride east along the trail to Abisko Östra from 20:45 to 20:51. Receipts at Fjällkaféet Norrsken at 20:56 and 21:22 plus the waitress's statement confirm Henrik sat at the counter throughout 20:55–21:35.",
      stamp: "GPS & RECEIPT",
      source: "Fjällkaféet Norrsken · Abisko Östra",
    },
    "vittne-bastulounge": {
      title: "Witness Statement · Main Lodge Night Host",
      summary: "The sauna lounge stood completely empty between 21:05 and 21:26 — Astrid didn't appear until 21:28.",
      body: "The night host restocked towels and tea in the sauna lounge at 21:08 and 21:20. Both times the room was completely empty. Only at 21:28 did the night host see Astrid Holmgren walk in from the corridor out of breath with snow on her boots.",
      stamp: "WITNESS",
      source: "Norrbotten Police · Interview",
    },
    "exhibit-datakontroll": {
      title: "Raw Data Audit · Ice Core T-44 (Torneträsk)",
      summary: "Sverker's printed curve shows the heavy-metal readings in T-44 were manually lowered by 62% on January 14.",
      body: "Printout found on Sverker's desk beside the cryo-case. Red highlighter marks a sharp, unnatural drop in the heavy-metal curve. The login ID for the edit in the raw database on January 14 at 22:14 belongs to user account AH-42 (Astrid Holmgren).",
      photo: {
        alt: "Printed raw data audit for ice core T-44 with red-highlighted heavy-metal anomaly",
      },
      stamp: "EXHIBIT A",
      source: "Nordiska Isarkivet · Raw Database",
    },
    "exhibit-anteckning": {
      title: "Handwritten Field Note · Dr. Sverker Lindholm",
      summary: "Sverker's evening note: 'T-44 altered 1/14 – A.H. – report to ethics board & police 21:30'.",
      body: "Torn page from Sverker's field pad, found under a binder on the workbench. Handwriting is confirmed as Sverker's, written the evening of January 17.",
      photo: {
        alt: "Dr. Sverker Lindholm's handwritten field note from January 17",
      },
      stamp: "EXHIBIT B",
      source: "Scene Recovery · Cold Lab",
    },
    "sms-sverker-astrid": {
      title: "Text Thread · Dr. Sverker Lindholm → Astrid Holmgren",
      summary: "At 20:56 Sverker confronted Astrid over the altered heavy-metal readings and threatened to report her at 21:30.",
      body: "Recovered from Sverker's phone. Read on Astrid's phone at 20:58.",
      smsThread: [
        { sender: "Sverker", time: "20:56", text: "Astrid, I just reran the raw data audit on T-44. You lowered the heavy-metal curve on Jan 14. Don't try making excuses." },
        { sender: "Sverker", time: "20:57", text: "I'm freezing the entire publication and filing a report with the ethics board and police at 21:30. Meet me in the annex now if you have anything to say." },
      ],
      stamp: "PHONE DATA",
      source: "Digital Forensics · Kiruna",
    },
    "bank-arvode-95000": {
      title: "Bank Statement · Secret Consulting Fee (95,000 SEK)",
      summary: "On January 15 — the day after the data tampering — Astrid Holmgren received 95,000 SEK from Arktisk Resursanalys AB.",
      body: "Bank records obtained by prosecutor's subpoena. The payment of exactly 95,000 SEK was booked as 'Arctic methodology review' through a newly opened side account without approval from Nordiska Isarkivet.",
      table: {
        headers: ["Date", "Sender", "Recipient", "Amount"],
        rows: [
          ["2026-01-12", "Nordiska Isarkivet", "Astrid Holmgren (salary)", "36,400 SEK"],
          ["2026-01-15", "Arktisk Resursanalys AB", "Astrid Holmgren (side account)", "95,000 SEK"],
          ["2026-01-16", "Astrid Holmgren", "Skuldfinans Norr (debt payoff)", "-88,000 SEK"],
        ],
      },
      stamp: "FINANCES",
      source: "Financial Crime Unit · Bank Seizure",
    },
    "e10-torbjorn-bjorkliden": {
      title: "E10 Road Camera & Hotel Log · Torbjörn Ek (Björkliden)",
      summary: "Torbjörn's rental car passed the Nuolja Tunnel westbound at 20:41 and he checked into Björkliden (10 km away) at 20:48.",
      body: "The Swedish Transport Administration weather and traffic camera at the Nuolja Tunnel on Highway E10 logged Torbjörn's rental car heading toward Björkliden at 20:41. No return trip occurred before midnight. Check-in at Björklidens Vinterstugor at 20:48 plus bar tabs at 21:05 and 21:24 confirm he was 10 km away in the blizzard at the time of the murder.",
      stamp: "ALIBI CHECK",
      source: "Björklidens Vinterstugor / E10 Camera",
    },
    "exif-ylva-tornetrask": {
      title: "EXIF Metadata & Witnesses · Ylva Sjöberg (Torneträsk)",
      summary: "Ylva's RAW upload and two guests by the hearth place her at the Torneträsk lakeside cabin from 21:14 to 21:24.",
      body: "Her newsroom server log shows 14 RAW images uploaded from Ylva's camera/phone via the Torneträsk North sector between 21:14 and 21:24. Two guests from Umeå confirm Ylva stood by the lakeside cabin hearth (500 m / 7 min from the annex) throughout that ten-minute window.",
      stamp: "DIGITAL TRAIL",
      source: "Digital Forensics & Witness Interviews",
    },
    "photo-abiskojakka": {
      title: "Track Photo · Abiskojåkka Footbridge & Ski Shed",
      summary: "Forensic photo along the path between the ski shed and the main lodge. Zoom in — inspect the snow closely.",
      body: "Taken at 22:18 before drifting snow completely erased the tracks along the footpath toward the Abiskojåkka footbridge and the main lodge ski-locker hall.",
      photo: {
        alt: "Snow-covered footpath and footbridge at Abiskojåkka with boot prints and a dropped brass tag",
        hiddenClues: {
          "skidskapsnyckel-14": "Dropped brass tag in the snowbank stamped 'SKÅP 14' (Locker 14)",
          "snospar-annex": "Fresh boot prints (EU size 39, deep tread) leading from the ski shed toward the ski-locker hall",
        },
      },
      stamp: "TRACK PHOTO",
      source: "Forensics Unit",
    },
    "photo-cctv": {
      title: "Weather & Security Camera · Abiskojåkka Footbridge (21:23)",
      summary: "The camera caught a figure in a light-colored down parka carrying a thermal backpack at 21:23 — three minutes after the rear door closed.",
      body: "IR frame from the mountain station's outdoor camera covering the walkway by the Abiskojåkka footbridge. Zoom in on the figure and the sleeve.",
      photo: {
        alt: "Black-and-white IR surveillance still of a figure in a light down parka with a reflector on the left sleeve and a large backpack in blowing snow",
        hiddenClues: {
          "cctv-gestalt-2123": "Figure at 21:23 carrying an insulated thermal backpack heading toward the main lodge basement entrance",
          "cctv-reflexer": "Distinct reflective stripe on the left sleeve — identical to Astrid Holmgren's white field parka",
        },
      },
      stamp: "CCTV 21:23",
      source: "Nordkalottens Fjällstation · Camera 3",
    },
    "fynd-borrhylsa": {
      title: "Recovered Item · Drill Sleeve in Snowbank Outside Ski Shed",
      summary: "The missing 2.4 kg stainless-steel drill sleeve was found jammed into a snowbank 18 meters from the rear door.",
      body: "A metal-detector sweep hit 18 meters north of the ski shed's rear door. The drill sleeve measures 8 cm in diameter, has a grooved rim, and weighs exactly 2.42 kg — matching the medical examiner's report. Pale textile fibers cling to the grip and should be sent to the lab.",
      lab: {
        pendingText: "Send the drill sleeve for fiber and trace analysis — awaiting NFC lab report.",
      },
      stamp: "SEIZURE",
      source: "Forensics Unit · Search Team",
    },
    "labbsvar-borrhylsa": {
      title: "Lab Report · Fibers & Trace on the Drill Sleeve",
      summary: "White ripstop down-parka fibers and traces of scented cold cream on the drill sleeve match Astrid Holmgren's field jacket.",
      body: "NFC microscopy confirms white ripstop-nylon fibers from an expedition down parka (same batch as Astrid Holmgren's white parka) plus traces of Dr. Sverker Lindholm's blood on the grooved steel rim.",
      stamp: "LAB REPORT",
      source: "National Forensic Center (NFC)",
    },
    "labbsvar-handske": {
      title: "Lab Report · The Dropped Black Glove at the Rear Door",
      summary: "DNA inside the lining and splashes of blue antifreeze on the knuckles tie the glove directly to Astrid Holmgren in the cold lab.",
      body: "Skin cells inside the lining yield a full DNA match to Astrid Holmgren (size M). Fresh droplets across the knuckles match the exact blue ethylene-glycol solution from the shattered vial on the cold lab floor.",
      stamp: "LAB REPORT",
      source: "National Forensic Center (NFC)",
    },
    "mastlogg-abisko": {
      title: "Cell Tower Log · Sector Abisko Annex / Ski Shed",
      summary: "Astrid Holmgren's phone connected to the microcell at the glaciology annex at 21:14 and 21:19 — not the main lodge.",
      body: "Carrier base-station log for Nordkalottens Fjällstation (separate indoor repeater in the main lodge vs. outdoor cell covering the annex).",
      table: {
        headers: ["Time", "Subscriber", "Base Station / Cell", "Note"],
        rows: [
          ["21:05", "Astrid Holmgren", "Abisko Main Lodge", "Leaves lobby"],
          ["21:14", "Astrid Holmgren", "Abisko Annex South", "Passes ski shed"],
          ["21:19", "Astrid Holmgren", "Abisko Annex South", "Exiting annex"],
          ["21:28", "Astrid Holmgren", "Abisko Main Lodge", "Back in sauna lounge"],
        ],
      },
      stamp: "CELL TOWER LOG",
      source: "Norrbotten Police · Telecom Intercept",
    },
    "beslag-skap-14": {
      title: "Search Warrant · Ski Locker #14 in Main Lodge Basement",
      summary: "Inside Astrid Holmgren's locked ski locker #14, police recovered cryo-core T-44, the encrypted logbook, and spare keycard #04.",
      body: "After the brass tag 'SKÅP 14' was found by the footbridge, ski locker #14 (registered to Astrid Holmgren) was opened at 22:55. Inside an insulated black thermal backpack lay the missing ice core T-44 (still chilled), Sverker's encrypted field logbook, spare keycard #04, and an unmatched black fleece glove (right hand, size M).",
      stamp: "SEARCH WARRANT",
      source: "Norrbotten Police · Seizure Protocol",
    },
    "jamforelse-stovlar": {
      title: "Footwear Comparison · Astrid Holmgren's Winter Boots",
      summary: "The tread pattern (EU size 39) in the snow between the ski shed and basement entrance matches Astrid's wet boots in cabin 4.",
      body: "Comparison shows an identical lugged heel pattern and a distinctive nick in the left arch — an exact match to the tracks photographed along the Abiskojåkka footbridge.",
      stamp: "FORENSICS",
      source: "Forensics Unit",
    },
    utredningspromemoria: {
      title: "Investigation Memo · Abisko Alibi Summary",
      summary: "Four suspects are cleared by real distances and receipts; only Astrid Holmgren's alibi collapses completely.",
      body: "Summary ahead of final prosecution: Henrik Nyström was 2 km away in Abisko Östra (GPS + café receipt 20:55–21:35). Maja Lindqvist sat in the dining hall (receipt 21:16 + hostess 21:15–21:40). Torbjörn Ek was 10 km away in Björkliden (E10 camera 20:41 + hotel log 20:48–21:35). Ylva Sjöberg stood at the Torneträsk lakeside cabin 500 m away (RAW upload + two witnesses 21:14–21:24). Astrid Holmgren's claimed stay in the sauna lounge from 21:05 to 21:40 is completely refuted by the night host, cell tower log, 21:23 CCTV, lab reports, and the seizure in ski locker #14.",
      stamp: "SUMMARY",
      source: "Lead Investigator · Kiruna",
    },
    "forhorsnotis-torbjorn": {
      title: "Follow-Up Interview · Torbjörn Ek's Admission",
      summary: "Confronted with the bank statement, Torbjörn admits paying Astrid 95,000 SEK for 'softer' heavy-metal numbers.",
      body: "In a follow-up interview, Torbjörn Ek admits Arktisk Resursanalys AB paid Astrid Holmgren 95,000 SEK on January 15 to adjust the calibration curve on T-44. He maintains — backed by the E10 road camera and Björkliden hotel log — that he was never in Abisko after 20:35.",
      stamp: "FOLLOW-UP",
      source: "Norrbotten Police",
    },
    "utrustningslista-astrid": {
      title: "Gear Sign-Out Sheet · Nordiska Isarkivet",
      summary: "Astrid Holmgren signed out the white expedition down parka (with left-sleeve reflector) and ski locker #14 on January 3.",
      body: "The field station inventory confirms Astrid Holmgren was the only researcher issued the white expedition parka fitted with a safety reflector solely on the left sleeve — the exact detail visible on surveillance camera at 21:23.",
      stamp: "INVENTORY",
      source: "Nordiska Isarkivet",
    },
    "protokoll-skoter-henrik": {
      title: "Invoice Audit · Henrik Nyström's Transport Dispute",
      summary: "Henrik's 18,500 SEK invoice had already been approved by Sverker on January 16 — there was no motive for murder.",
      body: "Accounting records show Sverker signed off on Henrik's snowmobile invoice the day before the murder; the bank transfer was simply delayed. Henrik's anger that afternoon was a misunderstanding, and his alibi in Abisko Östra is airtight.",
      stamp: "CLEARED",
      source: "Nordiska Isarkivet · Accounting",
    },
    "tidtabell-polartaget": {
      title: "Timetable & Arrival Log · Polartåget AB (Malmbanan)",
      summary: "The evening train from Kiruna arrived at Abisko Turiststation at 20:32 and departed for Björkliden at 20:34.",
      body: "Train 9412 from Kiruna (95 km, 1 hr 15 min) arrived on schedule at 20:32. No further trains passed Abisko that evening due to a snow-drift switch failure at Kaisepakte.",
      stamp: "TIMETABLE",
      source: "Polartåget AB · Rail Control",
    },
  },
  testimonies: {
    "test-maja-kort": {
      title: "Maja remembers Astrid borrowing spare keycard #04",
      body: "Wait — now that I see the text! Astrid stopped by the lobby at 20:46 saying her own card had demagnetized in the cold. She's the one who got spare keycard #04 from me, and she asked me not to tell Sverker.",
    },
    "test-astrid-lounge": {
      title: "Astrid's sauna lounge alibi collapses",
      body: "I... okay, I wasn't sitting there from 21:05. I went down the hall to grab something from my ski locker, but I never set foot inside the cold lab!",
    },
    "test-astrid-kort": {
      title: "Astrid is confronted with spare keycard #04 and the glove",
      body: "I only took the spare card to get into the ski shed for my boots... I can't explain how my glove ended up inside the rear door.",
    },
    "test-astrid-data": {
      title: "Astrid cannot explain the 95,000 SEK payment",
      body: "That was a private methodology review for Arktisk Resursanalys... Sverker completely overreacted when he threatened to go to the ethics board and the police!",
    },
    "test-torbjorn-bjorkliden": {
      title: "Torbjörn is cleared from the crime scene (but admits the payment)",
      body: "The camera at the Nuolja Tunnel and the hotel log in Björkliden prove in black and white that I was ten kilometers away in the blizzard. But yes — we paid Astrid 95,000 kronor to tone down the heavy-metal numbers on T-44.",
    },
    "test-henrik-kafe": {
      title: "Henrik is cleared in Abisko Östra",
      body: "Just like I told you — the GPS tracker on the snowmobile and my receipt at Fjällkaféet Norrsken prove I was sitting two kilometers away in Abisko Östra when it happened.",
    },
    "test-ylva-strand": {
      title: "Ylva is cleared down by Torneträsk",
      body: "The RAW files and the two guests by the hearth at the lakeside cabin show I was down at Torneträsk from 21:14 to 21:24. I was chasing a story, not a murder scene.",
    },
  },
  interrogations: {
    "int-maja-kort": {
      success: "Maja confirms she handed spare keycard #04 to Astrid Holmgren at 20:46 — and that Astrid asked her to keep quiet about it.",
    },
    "int-astrid-lounge": {
      success: "The night host's testimony and the cell tower log shatter Astrid's sauna lounge claim.",
    },
    "int-astrid-kort": {
      success: "The 21:13 access log and the text thread with Maja tie Astrid straight to spare keycard #04.",
    },
    "int-astrid-data": {
      success: "The raw data audit and the 95,000 SEK payment expose Astrid's motive.",
    },
    "int-torbjorn-bjorkliden": {
      success: "Torbjörn is forced to admit the 95,000 SEK payment, but the E10 camera and Björkliden hotel log clear him of the murder itself.",
    },
    "int-henrik-kafe": {
      success: "Snowmobile GPS and the café receipt in Abisko Östra (2 km away) clear Henrik.",
    },
    "int-ylva-strand": {
      success: "The EXIF upload and witnesses at the Torneträsk lakeside cabin from 21:14 to 21:24 clear Ylva.",
    },
  },
  timeline: {
    "tl-torbjorn-e10": {
      title: "Torbjörn Ek passes the Nuolja Tunnel toward Björkliden",
      detail: "Highway E10 road camera shows westbound travel; check-in at Björkliden at 20:48.",
    },
    "tl-kort-04": {
      title: "Astrid borrows spare keycard #04 from Maja",
      detail: "Astrid claims her own card #02 demagnetized and asks Maja not to mention it to Sverker.",
    },
    "tl-sms-2056": {
      title: "Sverker uncovers the data tampering on T-44",
      detail: "Sverker texts Astrid about the heavy-metal discrepancy and threatens to report her at 21:30.",
    },
    "tl-skidbod-2113": {
      title: "Spare keycard #04 opens the ski shed rear door",
      detail: "The rear door into the glaciology annex opens five minutes before the attack.",
    },
    "tl-overfall-2118": {
      title: "The attack inside the cold lab",
      detail: "The cold-alarm display shatters at exactly 21:18 and the vibration sensor logs the impact.",
    },
    "tl-astrid-retur": {
      title: "Figure in white down parka caught at Abiskojåkka footbridge",
      detail: "Camera captures the escape with a thermal backpack toward the main lodge; Astrid enters the sauna lounge out of breath at 21:28.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Glaciology Annex in Abisko",
      prompt: "At what exact time did the attack inside the cold lab occur? Enter the time you can prove.",
      placeholder: "Time (e.g. 21:00)",
      answers: ["21:18", "2118", "21.18", "9:18", "9:18 pm"],
      hints: [
        "Compare the cold room's vibration log with the items visible in the crime scene photo from the cold lab.",
        "Zoom in on the bottom left of the crime scene photo — a cracked digital display froze in the exact minute of the impact.",
        "The attack happened at 21:18.",
      ],
      stageHints: [
        {
          focusLabel: "Crime Scene Photo · Cold Lab",
          text: "Zoom in on the crime scene photo from the cold lab — a cracked display on the concrete floor reveals the exact minute.",
        },
        {
          focusLabel: "Cold Room Log & Crime Scene",
          text: "Compare the vibration sensor in the cold room log with the crime scene report.",
        },
        {
          focusLabel: "Cold-Alarm Display & Operations Log",
          text: "Both the cracked display at the bottom left of the photo and the workbench vibration sensor point to the same minute shortly after 21:15.",
        },
        {
          focusLabel: "Exact Time",
          text: "Enter 21:18 — the exact minute the cold-alarm display shattered and the sensor triggered.",
        },
      ],
      introAudioTranscript:
        "Case File five. Stage one. The Glaciology Annex in Abisko. As the evening train pulls in and a sudden blizzard shuts down Highway E10 toward Kiruna, research director Sverker Lindholm is found dead inside the cold lab, and the twelve-thousand-year-old ice core T-44 is gone. Examine the crime scene, the cold room log, and the items on the floor to pinpoint the exact time of the attack.",
      englishIntroAudioUrl: "/audio/en/abisko/intro-etapp-1.mp3",
      success: "Attack time confirmed at 21:18 — now trace how the killer got inside the annex.",
    },
    "etapp-2": {
      title: "Stage 2 · The Ski Shed Rear Door",
      prompt: "Which numbered keycard was used to unlock the rear door toward the ski shed at 21:13?",
      placeholder: "Card number (e.g. 04)",
      answers: ["04", "#04", "4", "card 04", "card #04", "spare card 04", "spare card #04", "keycard 04", "keycard #04", "spare keycard 04", "spare keycard #04"],
      hints: [
        "Check the access log for the ski shed rear door and confront Maja with the key roster and text thread.",
        "An unmarked spare keycard unlocked the rear door at 21:13:22 after being borrowed at 20:46.",
        "It was spare keycard #04.",
      ],
      stageHints: [
        {
          focusLabel: "Question Maja Lindqvist",
          text: "Confront Maja Lindqvist about her claim that the spare keycard stayed in the binder using the key roster and text thread.",
        },
        {
          focusLabel: "Access Log at 21:13",
          text: "Look at the 21:13:22 entry in the ski shed access log — the card is listed as an unmarked spare card.",
        },
        {
          focusLabel: "Correct Card Number",
          text: "Enter 04 (or spare keycard #04).",
        },
      ],
      introAudioTranscript:
        "Stage two. The ski shed rear door. The annex's main entrance was locked from inside, yet a streak of melted snow inside the rear threshold reveals someone slipped in the back five minutes before the murder. Review the access log, the front-desk key roster, and the witness statements to find out which keycard opened the door.",
      englishIntroAudioUrl: "/audio/en/abisko/intro-etapp-2.mp3",
      success: "Spare keycard #04 unlocked the rear door at 21:13 — now dig into why ice core T-44 had to vanish.",
    },
    "etapp-3": {
      title: "Stage 3 · The Anomaly in the Ice Archive",
      prompt: "How much money (in SEK) was paid out as a secret consulting fee tied to ice core T-44?",
      placeholder: "Amount in SEK (e.g. 50000)",
      answers: ["95000", "95 000", "95,000", "95 000 sek", "95,000 sek", "95000 sek", "95 000 kr", "95000 kr"],
      hints: [
        "Compare the January 14 raw data audit with the January 15 bank statement and question Astrid.",
        "Arktisk Resursanalys AB wired a round-thousand sum the very day after the data tampering.",
        "The secret consulting fee was 95,000 SEK.",
      ],
      stageHints: [
        {
          focusLabel: "Question Astrid Holmgren",
          text: "Confront Astrid over her claim about the calibration data using the raw data audit and the bank statement.",
        },
        {
          focusLabel: "Bank Statement Jan 15",
          text: "Read the amount wired from Arktisk Resursanalys AB to Astrid's side account.",
        },
        {
          focusLabel: "Exact Amount",
          text: "Enter 95,000 (or 95000).",
        },
      ],
      introAudioTranscript:
        "Stage three. The anomaly in the ice archive. Shortly before his death, Sverker Lindholm discovered a discrepancy in the calibration data for Torneträsk ice core T-44. Follow the paper trail between the raw database, Sverker's field note, and the subpoenaed bank records to see what was at stake.",
      englishIntroAudioUrl: "/audio/en/abisko/intro-etapp-3.mp3",
      success: "95,000 SEK secret consulting fee exposed — now follow the escape tracks through the blowing snow by Abiskojåkka.",
    },
    "etapp-4": {
      title: "Stage 4 · Tracks in the Blizzard",
      prompt: "In which numbered locker in the main lodge basement were ice core T-44 and the encrypted field logbook recovered?",
      placeholder: "Locker number (e.g. 14)",
      answers: ["14", "#14", "locker 14", "locker #14", "ski locker 14", "ski locker #14"],
      hints: [
        "Send the drill sleeve to the lab, question Astrid about the sauna lounge, and examine the brass tag in the Abiskojåkka track photo.",
        "The basement search warrant targeted the locker whose brass tag was dropped by the footbridge.",
        "Ice core T-44 and the logbook were hidden in ski locker #14.",
      ],
      stageHints: [
        {
          focusLabel: "Lab Analysis & Questioning",
          text: "Send the recovered drill sleeve for lab analysis to tie the murder weapon forensically.",
        },
        {
          focusLabel: "Question Astrid About the Sauna Lounge",
          text: "Break Astrid's sauna lounge alibi using the night host's testimony and the cell tower log.",
        },
        {
          focusLabel: "Track Photo & Search Warrant",
          text: "Check the brass tag by the Abiskojåkka footbridge and the seizure protocol from the main lodge basement.",
        },
        {
          focusLabel: "Correct Locker Number",
          text: "Enter 14 (or ski locker 14).",
        },
      ],
      introAudioTranscript:
        "Stage four. Tracks in the blizzard. At twenty-one twenty, the rear door swings shut and a lone figure disappears into the driving snow toward the Abiskojåkka footbridge. Examine the camera still, the track photo, the lab results, and the cell tower log to pinpoint where the stolen ice core and logbook were hidden.",
      englishIntroAudioUrl: "/audio/en/abisko/intro-etapp-4.mp3",
      success: "Ski locker #14 secured — all the pieces are now on the table for the final accusation.",
    },
    "etapp-5": {
      title: "Stage 5 · Final Accusation in Abisko",
      prompt: "Who murdered Dr. Sverker Lindholm, what was the motive, and which chain of evidence proves the case?",
      hints: [
        "Test all five alibis against the real distances to Abisko Östra (2 km), Björkliden (10 km), and Torneträsk's shore (500 m).",
        "Only one person had spare keycard #04, a secret 95,000 SEK fee, and their belongings tied to ski locker #14.",
        "The killer is Astrid Holmgren — to cover up the T-44 data tampering and the 95,000 SEK consulting fee.",
      ],
      stageHints: [
        {
          focusLabel: "Alibi Summary",
          text: "Review the investigation memo — four suspects have tech- and witness-backed alibis elsewhere.",
        },
        {
          focusLabel: "Motive & Forensic Link",
          text: "Connect spare keycard #04, the cell tower log, 21:23 CCTV, lab reports, and the seizure in ski locker #14.",
        },
        {
          focusLabel: "Final Accusation",
          text: "Select Astrid Holmgren, the motive involving the 95,000 SEK fee and T-44, and the forensic evidence chain.",
        },
      ],
      introAudioTranscript:
        "Stage five. Final accusation in Abisko. The blowing snow is easing over Torneträsk, and the prosecutor in Kiruna is waiting for your final verdict. Weigh every distance, alibi, motive, and forensic match before you name the killer.",
      englishIntroAudioUrl: "/audio/en/abisko/intro-etapp-5.mp3",
      success: "Case File 05 is solved!",
    },
  },
  solution: {
    brokenAlibi:
      "Astrid claimed she sat in the sauna lounge from 21:05 to 21:40, but the night host saw the room empty at 21:08 and 21:20 while the cell tower log (Abisko Annex South 21:14/21:19), 21:23 CCTV, and the seizure in ski locker #14 shatter her alibi.",
    motive:
      "Cover up manually lowering the heavy-metal curve for ice core T-44 in exchange for a secret 95,000 SEK consulting fee from Arktisk Resursanalys AB.",
    decisive:
      "Spare keycard #04 at 21:13, cell tower log Abisko Annex South (21:14/21:19), Abiskojåkka footbridge CCTV at 21:23, lab reports on the drill sleeve and glove, and the seizure of T-44 in ski locker #14.",
    summary:
      "Astrid Holmgren took 95,000 SEK from Arktisk Resursanalys AB to falsify heavy-metal data on the 12,000-year-old ice core T-44. When Dr. Sverker Lindholm exposed the edit at 20:56 and threatened to report her at 21:30, Astrid unlocked the ski shed rear door with spare keycard #04 at 21:13, struck him down with a 2.4 kg drill sleeve at 21:18, and hid T-44 and the logbook inside her locked ski locker #14.",
    reveal: [
      "At 20:56, Dr. Sverker Lindholm discovered that Astrid Holmgren had lowered the heavy-metal curve for ice core T-44 on January 14.",
      "Astrid had already borrowed spare keycard #04 from Maja Lindqvist at 20:46, claiming her own card had demagnetized.",
      "At 21:13 she unlocked the ski shed rear door, struck Sverker with a 2.4 kg drill sleeve at 21:18, and packed T-44 and the logbook into a thermal backpack.",
      "At 21:23 she was caught in her white field parka at the Abiskojåkka footbridge and stashed the items in her locked ski locker #14 before slipping into the sauna lounge at 21:28.",
      "The cell tower log (Abisko Annex South), lab reports on the drill sleeve and glove, and the ski locker #14 seizure seal her guilt.",
    ],
    motives: {
      "motive-astrid-95000": "Hide falsified heavy-metal data on ice core T-44 and the 95,000 SEK consulting fee from Arktisk Resursanalys AB",
      "motive-henrik-faktura": "Revenge over an overdue 18,500 SEK snowmobile invoice from December",
      "motive-torbjorn-prospektering": "Steal T-44 directly from the annex ahead of a prospecting application",
      "motive-ylva-scoop": "Steal the field logbook to publish a major exposé",
    },
    decisiveOptions: {
      "decisive-abisko-tech": "Spare keycard #04 at 21:13, cell tower Abisko Annex South, 21:23 CCTV, drill sleeve/glove lab reports & ski locker #14 seizure",
      "decisive-henrik-brak": "Henrik argued with Sverker that afternoon and rode a snowmobile in the area",
      "decisive-maja-tag": "Maja arrived on the 20:32 evening train and signed out the guest binder",
      "decisive-ylva-foto": "Ylva photographed an open calibration binder in the hallway",
    },
    prosecution: {
      culprit: ["astrid", "astrid holmgren", "holmgren"],
      motive: ["95 000", "95000", "95,000", "fee", "consulting", "heavy metal", "t-44", "arktisk", "falsif", "tamper"],
      weapon: ["drill sleeve", "metal cylinder", "drill", "sleeve", "stainless steel", "steel"],
      scene: ["cold lab", "glaciology annex", "annex", "freezer", "abisko"],
      window: ["21:18", "2118", "21.18", "21:13", "21:20", "9:18"],
    },
    resolution: {
      introText: "The prosecutor in Kiruna weighs your charges point by point against the trail in the blowing snow around Abisko and Torneträsk.",
      culprit: {
        correctLabel: "Astrid Holmgren (deputy glaciologist)",
        explanation:
          "Astrid claimed she sat in the sauna lounge from 21:05 to 21:40, but the night host saw the room empty at 21:08 and 21:20 while spare keycard #04, the Abisko Annex South cell tower at 21:14/21:19, and 21:23 CCTV tie her straight to the crime.",
      },
      motive: {
        correctLabel: "Hide falsified heavy-metal data on T-44 and a 95,000 SEK consulting fee",
        explanation:
          "Astrid lowered the heavy-metal curve on January 14 for 95,000 SEK from Arktisk Resursanalys AB. When Sverker uncovered the tampering at 20:56 and threatened to report her at 21:30, her entire career was on the line.",
      },
      weapon: {
        correctLabel: "Heavy stainless-steel drill sleeve (2.4 kg, 8 cm diameter)",
        explanation:
          "The medical examiner documented an 8 cm circular grooved metal rim, and NFC found both Sverker's blood and white ripstop down-parka fibers from Astrid's field jacket on the drill sleeve in the snowbank.",
      },
      scene: {
        correctLabel: "Glaciology Annex Cold Lab, Nordkalottens Fjällstation",
        explanation:
          "Astrid slipped in through the ski shed rear door with spare keycard #04 at 21:13 and exited the same way at 21:20 carrying ice core T-44 and the encrypted logbook in a thermal backpack.",
      },
      window: {
        correctLabel: "21:18 (entry 21:13, escape 21:20, CCTV 21:23)",
        explanation:
          "The cracked cold-alarm display on the concrete floor froze at exactly 21:18 — the very same minute the workbench vibration sensor triggered.",
      },
      evidence: {
        correctLabel: "Spare keycard #04, cell tower Abisko Annex South, 21:23 CCTV, lab reports & ski locker #14 seizure",
        explanation:
          "The forensic evidence shatters Astrid's alibi while real distances clear Henrik (Abisko Östra, 2 km), Torbjörn (Björkliden, 10 km), Maja (dining hall), and Ylva (Torneträsk shore, 500 m).",
      },
      epilogue:
        "Ice core T-44 and the encrypted field logbook are safely back in custody. Astrid Holmgren is tied to the murder of Dr. Sverker Lindholm at 21:18, and Case File 05 is officially closed.",
      audioTranscript:
        "The investigation at Nordkalottens Fjällstation in Abisko is closed. On the January evening of the seventeenth, the blizzard sweeping across Torneträsk offered no shelter to someone who knew the annex's back doors. At twenty-one eighteen, research director Sverker Lindholm fell to a fatal blow from a two-point-four-kilogram drill sleeve inside the cold lab, shattering the digital cold-alarm display in that exact minute. Behind the killing stood his own deputy glaciologist, Astrid Holmgren. Three days earlier, she had manually lowered the heavy-metal curve on the twelve-thousand-year-old ice core T-44 in exchange for a secret ninety-five-thousand-kronor consulting fee from Arktisk Resursanalys AB. When Sverker caught the alteration at twenty fifty-six and threatened to report her to the ethics board and police at nine-thirty, Astrid used the unmarked spare keycard number four she had talked Maja Lindqvist into lending her. At twenty-one thirteen she unlocked the ski shed rear door, struck at twenty-one eighteen, and was caught at twenty-one twenty-three on the weather camera at the Abiskojåkka footbridge in her white expedition parka with the thermal backpack on her back. The night host's testimony, the cell tower log at Abisko Annex South, the lab reports on the drill sleeve and dropped glove, and the seizure of T-44 and the logbook inside ski locker fourteen leave no room for doubt. Henrik Nyström in Abisko Östra, Torbjörn Ek in Björkliden, Maja Lindqvist in the dining hall, and Ylva Sjöberg down by Torneträsk were all cleared by real distances. Justice has been served, and Case File five is closed.",
      englishAudioUrl: "/audio/en/abisko/abisko-upplosning.mp3",
    },
  },
  missFeedback:
    "That claim doesn't fall on those specific documents. Pick the right statement and pair the evidence that actually disproves it.",
  cooldownFeedback: "I'm not saying another word without my attorney.",
  catalog: {
    locationLabel: "Abisko & Torneträsk, Lappland",
    durationLabel: "90–150 minutes",
    playersLabel: "1–4 phones + optional TV",
    teaser:
      "As the night train rolls into Abisko and a blizzard closes Highway E10 to Kiruna, the research director is found dead in the cold lab — and a 12,000-year-old ice core is missing. Test five alibis against real distances across Abisko, Torneträsk, and Björkliden.",
    highlights: [
      "One-time purchase — no subscription",
      "1–4 phones play together in real time",
      "Optional big-screen evidence board on TV or computer",
      "Game code stays active for 7 days once you start",
    ],
    badge: "Case File 05",
    giftPlaceholder: "Happy holidays! Gather the crew and solve the winter mystery on the night train to Abisko.",
  },
  map: {
    regionLabel: "Abisko, Abiskojåkka & Torneträsk · Lappland",
    waterLabels: ["TORNETRÄSK", "Abiskojåkka"],
    locations: {
      glaciologiannexet: { label: "Glaciology Annex · Cold Lab", sublabel: "Crime scene · Abisko Turiststation" },
      "skidskap-14": { label: "Main Lodge · Ski Locker #14", sublabel: "120 m · seizure & access log" },
      strandstugan: { label: "Torneträsk Lakeside Cabin", sublabel: "500 m north · 7 min walk" },
      "nuolja-dalstation": { label: "Nuolja Valley Station", sublabel: "Chairlift · 650 m west" },
      "abisko-ostra": { label: "Abisko Östra · Mountain Café", sublabel: "2.0 km · 4 min snowmobile" },
      "mast-abisko": { label: "Cell Tower Abisko", sublabel: "Mountain station base log" },
      bjorkliden: { label: "Björkliden (E10 West)", sublabel: "10 km · blizzard" },
    },
    routes: {
      "r-annex-huvud": { distanceLabel: "120 m", timeLabel: "2 min walk" },
      "r-annex-strand": { distanceLabel: "500 m", timeLabel: "7 min walk" },
      "r-annex-nuolja": { distanceLabel: "650 m", timeLabel: "9 min walk" },
      "r-annex-ostra": { distanceLabel: "2.0 km", timeLabel: "4 min snowmobile / 22 min walk" },
      "r-abisko-bjorkliden": { distanceLabel: "10 km E10", timeLabel: "10 min drive" },
    },
  },
};
