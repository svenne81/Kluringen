import type { CaseTranslation } from "../localize";

export const hogakustenEn: CaseTranslation = {
  caseId: "hoga-kusten-bron",
  locale: "en",
  title: "Silence Along the High Coast",
  subtitle: "A shoreline deed, an overvalued wooden cruiser, and a late crossing over the High Coast Bridge",
  location: "Rödbergets Träbåtsvarv, Nordingrå · Ångermanland",
  duration: "75–105 min",
  intro:
    "On a still late-summer evening in Nordingrå, veteran wooden boatbuilder and maritime heritage surveyor Stig-Arne Holmqvist (68) is found dead beside his workbench inside Rödbergets Träbåtsvarv. His inspection binder and a disputed 1974 shoreline easement deed are missing. Five people with ties to Rödbergsviken visited the boatyard that evening — and every one of them claims to have already been on the road toward Ullånger, Docksta, Kramfors, or south across Högakustenbron (the High Coast Bridge) toward Härnösand.",
  victim: "Stig-Arne Holmqvist (68), wooden boatbuilder & maritime heritage surveyor",
  disclaimer:
    "All people, boatyards, inns, hotels, insurance companies, boats, and businesses in this case are entirely fictional. Only the geography around the High Coast, Högakustenbron (E4), Nordingrå, Bönhamn, Ullånger, Docksta, Skuleberget, Kramfors, and Härnösand is real.",
  suspects: {
    henrik: {
      role: "Real estate developer & insurance broker, Ådalen Sjö & Fastighet AB",
      profile:
        "Runs the fictional company Ådalen Sjö & Fastighet AB and owns the renovation-heavy wooden cruiser Nordstjärnan II along with coastal land beside Rödbergsviken. Has planned an exclusive waterfront development and is in open conflict with Stig-Arne over both the shoreline boundary and the boat's insured value.",
      claimedAlibi:
        "Left Rödbergets Träbåtsvarv at 21:10 and drove straight down the 54 kilometers south on the E4 across Högakustenbron to Hotell Brånan in Härnösand.",
      claims: {
        "henrik-gransbrev": "The 1974 shoreline easement and the valuation of Nordstjärnan II are completely legitimate",
        "henrik-harnosand": "Left Rödbergets boatyard at 21:10 and drove straight across Högakustenbron to Härnösand",
        "henrik-sjobod": "Never touched key tag #04 and never visited any boathouse in Bönhamn that evening",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Stig-Arne and I disagreed on how to interpret the shoreline boundary at Rödbergsviken, that's no secret. But everything involving Nordstjärnan II and the old easement from nineteen seventy-four is completely legal. I left the boatyard at twenty-one ten, drove straight down the fifty-four kilometers south across Högakustenbron to Härnösand, and I haven't set foot in any boathouse in Bönhamn.",
        voiceDirection:
          "Polished, controlled American male voice with a cool executive tone and subtle defensiveness.",
        englishAudioUrl: "/audio/en/hogakusten/testimony-henrik.mp3",
      },
    },
    astrid: {
      role: "Cultural heritage officer & archivist, Kramfors",
      profile:
        "Works with cultural heritage preservation in Ådalen and had a tense conversation with Stig-Arne regarding national heritage protection around the old boathouses in Nordingrå. She knows the county archive's older land survey records inside and out.",
      claimedAlibi:
        "Drove the 58 kilometers back to Kramfors at 20:30 and refueled outside Lunde at 21:42.",
      claims: {
        "astrid-kramfors": "Left Nordingrå at 20:30 and refueled in Kramfors/Lunde at 21:42",
      },
      testimonyAudio: {
        durationHint: "0:30",
        transcript:
          "Stig-Arne and I had a serious meeting about protecting the shoreline at Rödbergsviken, but we parted on good terms at eight-thirty. The drive to Kramfors is fifty-eight kilometers and takes just over an hour. I refueled at the gas station in Lunde at twenty-one forty-two before heading home. The only strange thing was that Stig-Arne mentioned an easement from nineteen seventy-four that I've never seen in any archive.",
        voiceDirection:
          "Composed, articulate American female voice with an academic, factual cadence.",
        englishAudioUrl: "/audio/en/hogakusten/testimony-astrid.mp3",
      },
    },
    goran: {
      role: "Owner of Viken Marin & Båtplats, Docksta",
      profile:
        "Runs a rival boat storage hall in Docksta below Skuleberget and wanted to take over winter storage for several wooden boats from Rödbergets boatyard. Has a quick temper, but knows the coastal roads well.",
      claimedAlibi:
        "Drove the 29 kilometers north to Docksta at 20:55 and paid for dinner at Skuleviks Krog at 21:35.",
      claims: {
        "goran-docksta": "Drove north to Docksta at 20:55 and was sitting at Skuleviks Krog at 21:35",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "Sure, Stig-Arne and I clashed over winter storage spots — he refused to let a single wooden boat go to Docksta. But I left there at five to nine, because the twenty-nine kilometers north to Docksta take half an hour at dusk. At twenty-one thirty-five I paid my tab at Skuleviks Krog. I can tell you one thing, though: when I drove past the turnoff, a dark blue station wagon was still parked down on the boatyard gravel lot.",
        voiceDirection:
          "Gruff, straightforward older American male voice with a calm northern coastal rhythm.",
        englishAudioUrl: "/audio/en/hogakusten/testimony-goran.mp3",
      },
    },
    camilla: {
      role: "Insurance investigator, Nordkustens Sjöförsäkring",
      profile:
        "Was sent up to Nordingrå to review claims history and insured values on several older wooden boats. Had scheduled a follow-up meeting with Stig-Arne for the next morning.",
      claimedAlibi:
        "Ate a late dinner at Nordingrå Värdshus in Nordingrå Vallen between 21:10 and 22:15.",
      claims: {
        "camilla-vardshus": "Sat at Nordingrå Värdshus in Nordingrå Vallen the entire evening from 21:10 to 22:15",
      },
      testimonyAudio: {
        durationHint: "0:29",
        transcript:
          "I stopped by Rödbergets boatyard early in the evening to photograph the hull of Nordstjärnan II, but by twenty-one ten I was already seated at Nordingrå Värdshus in Vallen. I paid my dinner bill at twenty-one fifty-four and stayed over coffee until quarter past ten. Stig-Arne was upset about an insurance valuation of four hundred eighty thousand kronor that he called a complete fraud.",
        voiceDirection:
          "Clear, professional American female voice, observant and steady.",
        englishAudioUrl: "/audio/en/hogakusten/testimony-camilla.mp3",
      },
    },
    nils: {
      role: "Boatbuilder apprentice, Rödbergets Träbåtsvarv",
      profile:
        "Has apprenticed under Stig-Arne for three years and manages the boatyard's tools and key cabinet. Deeply loyal to his mentor and visibly shaken by what happened in the hall.",
      claimedAlibi:
        "Drove the 19 kilometers northwest to Ullånger at 21:13 to pick up marine glue and refueled there at 21:39.",
      claims: {
        "nils-ullanger": "Left the guesthouse at 21:13 and refueled at the unmanned gas station in Ullånger at 21:39",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "Stig-Arne was like a grandfather to me — I'd never hurt him. At twenty-one twelve I set key tag number four down on the bench in the guesthouse at Bönhamn while grabbing my jacket, and then I drove the nineteen kilometers to Ullånger. That winding road takes twenty-five minutes, and I refueled at the unmanned gas station in Ullånger at twenty-one thirty-nine. Henrik Norlander was standing alone in the guesthouse when I walked out.",
        voiceDirection:
          "Young, earnest American male voice, slightly anxious but sincere.",
        englishAudioUrl: "/audio/en/hogakusten/testimony-nils.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · Rödbergets Träbåtsvarv, Nordingrå",
      summary: "Stig-Arne Holmqvist was found at 22:32 beside the workbench in the boatyard hall; his inspection binder and a shoreline deed are missing.",
      body: "At 22:32, a night watchman from the neighboring property called police after noticing the work lamp inside Rödbergets Träbåtsvarv (in a cove near Bönhamn, about 8 km east of Nordingrå Vallen) still shining out toward the water. The main gate facing the gravel lot was bolted from the inside, but the sea door facing the wooden slipway had been opened electronically during the evening. Stig-Arne Holmqvist lay lifeless beside the workbench next to the hull of Nordstjärnan II. Missing from the bench were both his blue inspection binder and a disputed shoreline easement deed from 1974.",
      audioCaption: "Recorded crime scene report (forensic technician, Kramfors)",
      transcript:
        "Crime scene report, Case File 09, Rödbergets Träbåtsvarv, Nordingrå. At twenty-two thirty-two, a neighboring night watchman alerted police after seeing the work lamp in the boatyard hall still burning toward the cove. The main gate facing the gravel lot was bolted from the inside, but the sea door facing the wooden slipway had been unlocked electronically during the evening. Stig-Arne Holmqvist, sixty-eight, was found deceased beside the workbench next to the hull of Nordstjärnan II. Missing from the bench were his blue inspection binder and a disputed shoreline easement deed from nineteen seventy-four, and a heavy oak-handled bronze caulking mallet was missing from the wall rack.",
      englishAudioUrl: "/audio/en/hogakusten/report-brottsplats.mp3",
      stamp: "CASE FILE 09",
      source: "Västernorrland Police · Forensics Unit",
      fragments: {
        "frag-varv-1": {
          label: "Sea door facing the slipway",
          body: "Heavy plank door with electronic key-tag reader. Fresh brass scratch by the lock cylinder and faint red-granite grit inside the threshold.",
        },
        "frag-varv-2": {
          label: "The workbench",
          body: "The toolbox is untouched except that a heavy oak-handled bronze caulking mallet is missing from the wall rack.",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Preliminary Report",
      summary: "A single heavy blunt blow to the back of the head between 21:25 and 21:55; traces of bronze metal and red pine tar.",
      body: "The autopsy shows fatal blunt-force trauma to the back of the head from a heavy, cylindrical metal or bronze object with a rounded edge — completely consistent with a traditional boatbuilder's caulking mallet. Time of death is estimated between 21:25 and 21:55. Microscopic traces of dark red pine tar and dark blue cotton fibers were recovered from the victim's scalp and shirt collar.",
      audioCaption: "Recorded forensic medical report (National Board of Forensic Medicine)",
      transcript:
        "Preliminary forensic medical report regarding Stig-Arne Holmqvist, sixty-eight. The cause of death is a single heavy blunt-force blow to the back of the head caused by a cylindrical metal or bronze object with a rounded edge, fully consistent with a traditional boatbuilder's caulking mallet. Time of death is estimated between twenty-one twenty-five and twenty-one fifty-five. Microscopic traces of dark red pine tar and dark blue cotton fibers were secured from the scalp and shirt collar.",
      englishAudioUrl: "/audio/en/hogakusten/report-rattslakare.mp3",
      stamp: "RMV · CONFIDENTIAL",
      source: "National Board of Forensic Medicine · Umeå",
    },
    "photo-varvshall": {
      title: "Crime Scene Photo · Boatyard Hall at Rödbergsviken",
      summary: "Overview photo of the workbench and wooden hull at dusk. Contains 3 hidden clues.",
      body: "Inspect the plank floor below the workbench, the bench leg in the center, and the shadow beneath the tool bench on the right. Forensics noted three details that tie down both the exact time and the perpetrator.",
      stamp: "PHOTO A · 3 CLUES",
      source: "Forensic Photo Archive",
      photo: {
        alt: "Crime scene photograph of Rödbergets wooden boatyard hall with mahogany hull, workbench, and work lamp",
        hiddenClues: {
          "clue-klocka-2138": "Shattered brass pocket watch on the floor — hands stopped at exactly 21:38",
          "clue-tjarflack-golv": "Fresh smear of red pine tar and a dark blue fabric thread by the bench leg",
          "clue-mapp-flik": "Torn blue archive tab from Stig-Arne's inspection binder under the bench",
        },
      },
    },
    "portlogg-varv": {
      title: "Electronic Door & Vibration Log · Boatyard Hall",
      summary: "The sea door was opened at 21:33 and the floor sensor by the workbench registered a heavy impact at 21:38.",
      body: "The boatyard's perimeter alarm records entries through the sea door as well as vibrations in the heavy timber floor when armed in perimeter mode.",
      stamp: "ALARM LOG",
      source: "Kustlarm Ådalen · Log Export",
      table: {
        headers: ["Time", "Sensor", "Event", "Note"],
        rows: [
          ["20:28", "Main gate", "Exit", "Astrid Bergström leaves the boatyard"],
          ["20:54", "Main gate", "Exit", "Göran Viklund leaves toward Docksta"],
          ["21:08", "Main gate", "Bolted from inside", "Stig-Arne locks up for the night"],
          ["21:33", "Sea door (slipway)", "Unlocked · Tag #04", "Door open for 14 seconds"],
          ["21:38", "Floor sensor B", "Heavy impact / fall", "By the workbench"],
          ["21:43", "Sea door (slipway)", "Exit", "Door pulled shut from outside"],
        ],
        meta: ["Synchronized to NTP time (CEST)"],
      },
    },
    "karta-hoga-kusten": {
      title: "Driving Time Table · High Coast & Nordingrå Roads",
      summary: "Fact-checked road distances and normal driving times from Nordingrå to Bönhamn, Ullånger, Docksta, Kramfors, and Härnösand.",
      body: "The narrow, hilly coastal roads of Nordingrå lead out to the E4 at Ullånger or south toward Högakustenbron (a 1,867-meter suspension bridge across the Ångermanälven River with 180-meter pylons). Use this table to test every suspect's alibi.",
      stamp: "GEOGRAPHY",
      source: "Police Investigation Support · High Coast",
      table: {
        headers: ["Route", "Distance", "Normal drive time", "Road type"],
        rows: [
          ["Rödbergets boatyard ↔ Bönhamn", "approx. 3 km", "4–5 min", "Narrow gravel and coastal road"],
          ["Nordingrå ↔ Ullånger (E4)", "19 km", "approx. 25 min", "Winding coastal & inland road"],
          ["Nordingrå ↔ Docksta (Skuleberget)", "29 km", "approx. 30 min", "Coastal road + E4 north"],
          ["Nordingrå ↔ Härnösand (via Högakustenbron)", "54 km", "approx. 60 min", "Coastal road + E4 south"],
          ["Nordingrå ↔ Kramfors", "58 km", "approx. 70 min", "Coastal road + E4 / Route 90"],
        ],
        meta: ["Högakustenbron (E4): 1,867 m total length, 1,210 m main span, 180 m pylons"],
      },
    },
    "sms-stig-arne": {
      title: "Text Messages · Stig-Arne Holmqvist & Unknown Party",
      summary: "At 20:42 Stig-Arne wrote that he had found both the ink flaw in the 1974 deed and the inflated 480,000 SEK valuation.",
      body: "Extracted from Stig-Arne's cell phone prior to his final phone call at 21:05.",
      stamp: "PHONE EXTRACTION",
      source: "Digital Forensics · Västernorrland Police",
      smsThread: [
        {
          sender: "Stig-Arne",
          time: "20:42",
          text: "I've gone through both the 1974 easement and the hull inspection now. It doesn't hold up. Tomorrow morning both binders go to the County Administrative Board and the insurance company.",
        },
        {
          sender: "Henrik Norlander",
          time: "20:47",
          text: "Stig-Arne, calm down. We'll sort this out quietly before you send anything rash.",
        },
        {
          sender: "Stig-Arne",
          time: "20:51",
          text: "There's nothing left to sort out. Don't call me again about this.",
        },
      ],
    },
    "nyckelregister-varv": {
      title: "Key Registry · Rödbergets Träbåtsvarv",
      summary: "The boatyard has five numbered brass key tags for the sea door; tag #04 was issued to apprentice Nils Söderberg.",
      body: "Each electronic key tag carries a heavy round brass disc stamped with a number. Tag #04 was missing during the police inventory at 23:00.",
      stamp: "KEY REGISTRY",
      source: "Rödbergets Träbåtsvarv · Logbook",
      table: {
        headers: ["Tag", "Holder", "Status at 23:00", "Last logged entry"],
        rows: [
          ["#01", "Stig-Arne Holmqvist", "In victim's trouser pocket", "18:10 Main gate"],
          ["#02", "Spare in safe", "Present in safe", "None in August"],
          ["#03", "Boatyard night watchman", "With watchman", "22:34 Main gate"],
          ["#04", "Nils Söderberg (apprentice)", "MISSING", "21:33 Sea door (slipway)"],
          ["#05", "Cleaning & electrical service", "With electrical firm in Ullånger", "14:05 Main gate"],
        ],
      },
    },
    "photo-bryggan": {
      title: "Crime Scene Photo · Sea Door, Slipway & Gravel Lot",
      summary: "Dusk photo of the sea door facing the water, wet red-granite gravel, and the bollard by the slipway. Contains 3 hidden clues.",
      body: "Inspect the lock cylinder on the left, the tire tracks in the reddish gravel in the foreground, and the wooden bollard on the right by the dock edge.",
      stamp: "PHOTO B · 3 CLUES",
      source: "Forensic Photo Archive",
      photo: {
        alt: "Crime scene photo of the wooden boatyard sea door, red-granite gravel with tire tracks, and dock bollard at dusk",
        hiddenClues: {
          "clue-repa-sjoport": "Fresh bright brass scratch by the lock cylinder from a heavy key tag (#04)",
          "clue-dackspar-grus": "Fresh tire tracks in wet red-granite gravel turning out toward the coastal road to Bönhamn",
          "clue-handsktrad-brygga": "Torn dark blue sailing-glove thread snagged on the wooden bollard by the slipway",
        },
      },
    },
    "kvitto-ullanger": {
      title: "Fuel Receipt · Unmanned Gas Station, Ullånger (E4)",
      summary: "Nils Söderberg pumped 34 liters of diesel in Ullånger (19 km away, 25 min drive) at 21:39.",
      body: "Card purchase verified with chip and PIN plus station CCTV showing Nils Söderberg's white van at pump 2 in Ullånger at 21:39 — exactly one minute after the assault in Nordingrå.",
      stamp: "VERIFIED",
      source: "Card Processor · Ullånger",
      table: {
        headers: ["Location", "Time", "Cardholder", "Amount"],
        rows: [["Ullånger Fuel Station (E4)", "21:39:12", "Nils Söderberg", "642.00 SEK"]],
      },
    },
    "kvitto-docksta": {
      title: "Restaurant Receipt · Skuleviks Krog, Docksta",
      summary: "Göran Viklund paid for dinner in Docksta (29 km north, 30 min drive) at 21:35.",
      body: "Receipt from the fictional Skuleviks Krog by Dockstafjärden. Kitchen staff and the harbor security camera confirm that Göran Viklund arrived at 21:26 and paid his tab at 21:35.",
      stamp: "VERIFIED",
      source: "Skuleviks Krog · POS System",
      table: {
        headers: ["Location", "Arrival", "Payment", "Guest"],
        rows: [["Skuleviks Krog, Docksta", "21:26", "21:35", "Göran Viklund"]],
      },
    },
    "batplats-avtal-goran": {
      title: "Correspondence · Viken Marin & Båtplats (Docksta)",
      summary: "Göran's business dispute with Stig-Arne concerned only winter storage for four pine boats — no motive tied to the shoreline deed.",
      body: "Email excerpts from August show that Göran Viklund and Stig-Arne held a loud but open negotiation over winter boat-storage rates in Docksta.",
      stamp: "BACKGROUND",
      source: "Stig-Arne's Email Archive",
    },
    "vittne-gaststuga": {
      title: "Witness Statement · Innkeeper at Bönhamn Guesthouse",
      summary: "Saw Henrik Norlander pick up a brass-tagged keyring (#04) from the coffee-room bench at 21:14.",
      body: "Following Nils Söderberg's interview, police contacted the host at the fictional Bönhamns Gäststuga. She states that Nils laid down a heavy keyring with a brass tag at 21:12 and drove off at 21:13. Barely a minute later, at 21:14, she saw Henrik Norlander lift the keyring from the bench and slip it into his coat pocket.",
      stamp: "UNLOCKED WITNESS",
      source: "Interview Protocol · Kramfors Police",
    },
    "vittne-grusplan": {
      title: "Witness Statement · Evening Walker at Rödbergsviken",
      summary: "Confirms Göran's sighting: a dark blue station wagon with silver roof rails was still parked at the boatyard at 21:20.",
      body: "A resident walking along the gravel road below Rödbergets Träbåtsvarv passed by at 21:20. She noticed a dark blue station wagon with silver roof rails parked in the shadow behind the drying barn — despite Henrik Norlander claiming he drove away at 21:10.",
      stamp: "UNLOCKED WITNESS",
      source: "Interview Protocol · Kramfors Police",
    },
    "kvitto-vardshus": {
      title: "Dinner Receipt · Nordingrå Värdshus, Nordingrå Vallen",
      summary: "Camilla Lindqvist paid for dinner in Nordingrå Vallen at 21:54; her server confirms she remained seated from 21:10 to 22:15.",
      body: "Two staff members at the fictional Nordingrå Värdshus confirm that Camilla Lindqvist never left the dining room between 21:10 and 22:15. She also had her laptop open reviewing insurance files.",
      stamp: "VERIFIED",
      source: "Nordingrå Värdshus · Register Log",
      table: {
        headers: ["Location", "Table", "Payment time", "Cardholder"],
        rows: [["Nordingrå Värdshus", "Table 4", "21:54:08", "Camilla Lindqvist"]],
      },
    },
    "kvitto-kramfors": {
      title: "Fuel Receipt · Gas Station at Lunde / Kramfors",
      summary: "Astrid Bergström refueled in Lunde/Kramfors (58 km from Nordingrå) at 21:42 — physically impossible to be in the boatyard hall at 21:38.",
      body: "Payment receipt and CCTV footage from the gas station at Lunde (the approach into Kramfors) at 21:42 corroborate Astrid Bergström's alibi one hundred percent.",
      stamp: "VERIFIED",
      source: "Card Processor · Kramfors",
      table: {
        headers: ["Location", "Time", "Cardholder", "Amount"],
        rows: [["Lunde Station, Kramfors", "21:42:19", "Astrid Bergström", "715.00 SEK"]],
      },
    },
    "arkivutdrag-1974": {
      title: "Archive Extract · Land Survey Records, Rödbergsviken",
      summary: "The county archive's registry of Nordingrå shoreline parcels contains no trace of the 1974 easement cited by Henrik Norlander.",
      body: "Astrid Bergström's compilation from the property register shows that the public dock lot at Rödbergsviken was never subdivided or transferred in 1974. The document Henrik submitted to the municipality has no docket number in the original archive.",
      stamp: "ARCHIVE CHECK",
      source: "Cultural Heritage Archive · Ådalen",
    },
    "exhibit-besiktning": {
      title: "Surveyor Tools & Hull Drawing · Nordstjärnan II",
      summary: "Stig-Arne's calipers and hull drawing document severe rot in the keel plank — the boat's real value is under 110,000 SEK.",
      body: "On Stig-Arne's worktable lay his brass calipers, magnifying glass, and rolled-out hull blueprint for the wooden cruiser Nordstjärnan II. His pencil annotations record deep rot in the ribs and keel timber — contradicting the inflated insurance valuation.",
      stamp: "EXHIBIT",
      source: "Forensics Unit · Rödbergets Boatyard",
      photo: {
        alt: "Brass surveying calipers, wooden boat hull blueprint, and aged sealed document on an oak table",
      },
    },
    "forsakringsbrev-480": {
      title: "Insurance Valuation · Nordstjärnan II (480,000 SEK)",
      summary: "Henrik Norlander's company took out a 480,000 SEK comprehensive policy based on a forged survey certificate.",
      body: "After her interview, Camilla Lindqvist handed over the policy copy from Nordkustens Sjöförsäkring. Ådalen Sjö & Fastighet AB insured Nordstjärnan II for 480,000 SEK — more than four times its market value — using a certificate supposedly signed by Stig-Arne Holmqvist. Stig-Arne discovered the forgery that very afternoon.",
      stamp: "UNLOCKED EVIDENCE",
      source: "Nordkustens Sjöförsäkring · Investigation File",
      table: {
        headers: ["Vessel", "Policyholder", "Insured amount", "Stig-Arne's true valuation"],
        rows: [
          ["Nordstjärnan II", "Ådalen Sjö & Fastighet AB", "480,000 SEK", "95,000–110,000 SEK (keel rot)"],
        ],
      },
    },
    "exhibit-gransbrev-kopia": {
      title: "Copy of Disputed Shoreline Deed ('1974')",
      summary: "Stig-Arne's photographic copy of the easement reveals modern laser-printer toner and an inaccurate stamp.",
      body: "Astrid Bergström handed over the copy Stig-Arne emailed her at 20:15 for verification. The paper purports to transfer the community boat dock to Henrik's waterfront parcel, but inspection shows modern laser-printer toner on artificially yellowed linen paper. Without dock rights, Henrik's planned cabin lots lose over two million kronor in value.",
      stamp: "FORGERY",
      source: "Astrid Bergström · Email Attachment",
    },
    "anteckning-stig-arne": {
      title: "Stig-Arne's Workshop Note · 'Two Lies, Same Man'",
      summary: "Short pencil note in his pocket calendar about reporting both the 480,000 SEK insurance policy and the 1974 deed at 08:00.",
      body: "Found folded in Stig-Arne's breast pocket: 'H.N. used my name on the 480,000 certificate AND cooked up the 1974 easement. Calling the County Board and Camilla at 08:00 tomorrow.'",
      stamp: "POCKET CALENDAR",
      source: "Forensics Unit · Victim's Clothing",
    },
    "labb-tjara-request": {
      title: "Lab Request · Pine Tar & Dark Blue Textile Fibers",
      summary: "Send the red pine tar and dark blue cotton fiber samples from the boatyard hall and bollard to NFC.",
      body: "Trace samples from the workbench, the victim's shirt collar, and the wooden bollard by the slipway have been sealed in evidence cassettes. Request NFC analysis to establish the exact brand of tar and fabric.",
      stamp: "NFC · REQUEST",
      source: "Västernorrland Police · Trace Forensics",
      lab: {
        pendingText: "NFC is analyzing the resin profile of the pine tar and weave structure of the dark blue fibers...",
      },
    },
    "labb-tjara-result": {
      title: "NFC Report · Pine Tar & Sailing-Glove Fibers",
      summary: "Fibers from the boatyard hall and dock bollard come from a heavy dark blue sailing glove stained with the exact red tar oil used on Nordstjärnan II.",
      body: "NFC's chemical and microscopic analysis confirms that all dark blue cotton fibers (on the victim's collar, by the workbench, and on the bollard) originate from the same type of reinforced dark blue sailing glove. The red pine tar contains a distinctive linseed-oil additive used exclusively when priming Nordstjärnan II.",
      stamp: "NFC · COMPLETE",
      source: "National Forensic Center (NFC)",
    },
    "photo-e4-kamera": {
      title: "Traffic Camera · E4 Högakustenbron (North Abutment)",
      summary: "Automated highway camera at the north bridge abutment captures a dark blue station wagon heading south at 22:18. Contains 2 hidden clues.",
      body: "The Swedish Transport Administration camera at the north end of Högakustenbron (E4) records vehicles in the southbound lane toward Härnösand. Inspect the vehicle's silhouette, roof rails, wheel wells, and the logged timestamp.",
      stamp: "PHOTO C · 2 CLUES",
      source: "E4 Traffic Monitoring · High Coast",
      photo: {
        alt: "Nighttime traffic camera image of an illuminated suspension bridge over a dark river with a dark blue station wagon heading south",
        hiddenClues: {
          "clue-e4-tid-2218": "Camera timestamp for southbound crossing over Högakustenbron: exactly 22:18",
          "clue-takbox-kombi": "Dark blue station wagon with silver roof rails and fresh red coastal gravel in the wheel wells",
        },
      },
    },
    "e4-logg-bron": {
      title: "Traffic Log · E4 Högakustenbron, Southbound Lane",
      summary: "Only one dark blue station wagon registered to Ådalen Sjö & Fastighet AB crosses the bridge between 21:00 and 23:00 — at exactly 22:18.",
      body: "Cross-referencing the traffic counter with the camera image at Högakustenbron proves that Henrik's company car did not cross at 21:35–21:40 as his 21:10 alibi requires, but only at 22:18.",
      stamp: "E4 LOG",
      source: "E4 Traffic Monitoring · Investigation Extract",
      table: {
        headers: ["Time", "Location", "Direction", "Vehicle"],
        rows: [
          ["21:36", "Högakustenbron, north abutment", "Southbound (E4)", "No dark blue station wagons"],
          ["22:18", "Högakustenbron, north abutment", "Southbound (E4)", "Dark blue station wagon (silver roof rails)"],
        ],
      },
    },
    "mastlogg-nordingra": {
      title: "Cell Tower Log · Henrik Norlander's Phone",
      summary: "Henrik's phone connected to the Nordingrå/Bönhamn tower at both 21:05 and 21:49 — reaching Högakustenbron's tower only at 22:18.",
      body: "Carrier records for Henrik Norlander's cell phone number completely shatter his claim of leaving Nordingrå at 21:10. Between 21:15 and 21:47 the phone was in airplane mode, but the moment it switched back on at 21:49 it connected to the tower at Bönhamn.",
      stamp: "TELECOM DATA",
      source: "Carrier Extract · Prosecutor's Order",
      table: {
        headers: ["Time", "Base Station / Tower", "Activity"],
        rows: [
          ["21:05", "Nordingrå East (Rödbergsviken)", "Incoming call from Stig-Arne (1 min 42 s)"],
          ["21:15–21:47", "No connection", "Phone powered off / airplane mode"],
          ["21:49", "Bönhamn Harbor", "Reconnect on power-up (data)"],
          ["22:18", "Hornöberget / Högakustenbron E4", "Handover southbound toward Härnösand"],
          ["22:46", "Härnösand North", "Card purchase & phone payment"],
        ],
      },
    },
    "samtalslista-stig-arne": {
      title: "Call Log · Stig-Arne's Final Phone Call",
      summary: "At 21:05 Stig-Arne called Henrik Norlander for 1 minute and 42 seconds.",
      body: "Stig-Arne's final outgoing call went to Henrik Norlander at 21:05 — right before Stig-Arne bolted the main gate from the inside at 21:08.",
      stamp: "CALL LOG",
      source: "Carrier Extract · Victim's Phone",
    },
    "kvitto-harnosand-mack": {
      title: "Receipt & Hotel Log · Härnösand",
      summary: "Henrik stopped at a gas station in Härnösand at 22:46 and checked into Hotell Brånan only at 22:53 — not 22:15.",
      body: "The reception keycard log at the fictional Hotell Brånan in Härnösand shows Henrik Norlander picked up his room key at 22:53, seven minutes after buying coffee and windshield washer fluid at a 24-hour gas station on the northern approach to Härnösand at 22:46.",
      stamp: "HOTEL LOG",
      source: "Hotell Brånan & Härnösand Gas Station",
      table: {
        headers: ["Time", "Location in Härnösand", "Event"],
        rows: [
          ["22:46", "North Approach Gas Station, Härnösand", "Card purchase (washer fluid & coffee)"],
          ["22:53", "Hotell Brånan, Härnösand", "Electronic check-in, room 304"],
        ],
      },
    },
    "hyresavtal-sjobod-11": {
      title: "Lease Agreement · Boathouse #11 at Bönhamn Harbor",
      summary: "Ådalen Sjö & Fastighet AB leases boathouse #11 in Bönhamn under a discreet corporate listing — right where the tower logged Henrik at 21:49.",
      body: "The Bönhamn harbor association register shows that boathouse #11 (at the outer end of the pier) has been leased since spring by Henrik Norlander's company Ådalen Sjö & Fastighet AB as 'material storage.' According to a neighbor, a man in a dark coat unlocked its padlock shortly before 21:50.",
      stamp: "UNLOCKED EVIDENCE",
      source: "Bönhamn Harbor Association (fictional register)",
    },
    "beslag-sjobod-11": {
      title: "Seizure Report · Search of Boathouse #11, Bönhamn",
      summary: "Beneath the floorboards police found the boatyard's bronze caulking mallet, tar-stained dark blue sailing gloves, tag #04, and the forged 1974 deed.",
      body: "During a police search at 23:45 in boathouse #11 in Bönhamn, a loose floorboard was pried up beneath the fishing nets. Inside lay a waterproof drybag containing: (1) the missing oak-handled bronze caulking mallet from Rödbergets boatyard with dark spatter, (2) a pair of dark blue sailing gloves stained with red pine tar and missing a thread on the right index finger, (3) brass key tag #04, and (4) Stig-Arne's blue inspection binder along with the original forged 1974 shoreline easement deed.",
      stamp: "SEIZURE · DECISIVE",
      source: "Västernorrland Police · Search Warrant",
    },
    "exhibit-malklubba": {
      title: "Seizure Photo · Oak-Handled Bronze Caulking Mallet & Sailing Gloves",
      summary: "Forensic lab photo of the seized caulking mallet and tar-stained dark blue sailing gloves from boathouse #11.",
      body: "The heavy cast-bronze boatbuilder's mallet with an oak handle matches the injury pattern in the medical examiner's report down to the millimeter. Beside it lie the dark blue sailing gloves flecked with fresh red pine tar.",
      stamp: "SEIZURE PHOTO",
      source: "Forensic Lab · Kramfors",
      photo: {
        alt: "Forensic photograph of an oak-handled bronze caulking mallet and dark blue sailing gloves with red tar on a steel tray",
      },
    },
    "labb-drevklubba-request": {
      title: "Lab Request · DNA & Fingerprints on the Caulking Mallet",
      summary: "Request immediate NFC analysis of the bloodstains on the bronze head and the oak handle of the caulking mallet from boathouse #11.",
      body: "The caulking mallet recovered from the drybag in boathouse #11 is submitted for DNA swabbing along the bronze edge and latent fingerprint development on the lower oak handle.",
      stamp: "NFC · REQUEST",
      source: "Västernorrland Police · Trace Forensics",
      lab: {
        pendingText: "NFC is extracting DNA from the bronze edge and developing latent prints on the oak handle...",
      },
    },
    "labb-drevklubba-result": {
      title: "NFC Report · Caulking Mallet Ties Henrik Norlander to the Murder",
      summary: "DNA on the bronze head belongs to Stig-Arne Holmqvist; a partial thumbprint fixed in pine tar on the oak handle matches Henrik Norlander.",
      body: "NFC confirms with full certainty that blood traces in the groove of the bronze mallet belong to Stig-Arne Holmqvist. On the lower oak handle, a partial thumbprint set in red pine tar uniquely matches Henrik Norlander. The glove thread from the dock bollard mechanically matches the tear on the right index finger of the seized gloves.",
      stamp: "NFC · FULL MATCH",
      source: "National Forensic Center (NFC)",
    },
  },
  testimonies: {
    "test-nils-alibi": {
      title: "Nils Söderberg cleared — refueled in Ullånger at 21:39",
      body: "Nils's fuel receipt 19 km away in Ullånger at 21:39 clears him completely. He explains that he set key tag #04 on the bench in Bönhamn Guesthouse at 21:12 — moments before Henrik Norlander was left alone in the room.",
    },
    "test-goran-alibi": {
      title: "Göran Viklund cleared — dinner at Skuleviks Krog in Docksta at 21:35",
      body: "Göran's receipt and harbor camera in Docksta (29 km north) at 21:35 clear him. He confirms that a dark blue station wagon remained parked at Rödbergets boatyard well past 21:10.",
    },
    "test-camilla-alibi": {
      title: "Camilla Lindqvist cleared — hands over the 480,000 SEK policy",
      body: "Camilla's dinner receipt at Nordingrå Värdshus at 21:54 clears her. She hands over the 480,000 SEK insurance policy on Nordstjärnan II that Stig-Arne had exposed as fraud.",
    },
    "test-astrid-alibi": {
      title: "Astrid Bergström cleared — exposes the forged 1974 easement",
      body: "Astrid's fuel receipt in Lunde/Kramfors at 21:42 (58 km away) clears her. She hands over the copy of the 1974 shoreline deed that is absent from the county archive and printed with modern laser toner.",
    },
    "test-henrik-motiv": {
      title: "Henrik Norlander pressed on 480,000 SEK & the 1974 deed",
      body: "Confronted with the forged 480,000 SEK insurance certificate and the laser-printed copy of the 1974 easement, Henrik loses his composure and refuses to answer without a lawyer.",
    },
    "test-henrik-alibi": {
      title: "Henrik Norlander's Härnösand alibi shattered at Högakustenbron",
      body: "The E4 camera at Högakustenbron at 22:18, the cell tower log in Bönhamn at 21:49, and the gas station receipt in Härnösand at 22:46 demolish his claim of leaving at 21:10.",
    },
    "test-henrik-sjobod": {
      title: "Henrik tied to key tag #04 and boathouse #11 in Bönhamn",
      body: "The innkeeper's statement about tag #04 and the lease for boathouse #11 prompt the prosecutor to authorize an immediate search warrant in Bönhamn.",
    },
  },
  interrogations: {
    "int-nils": {
      success: "Nils is cleared by the Ullånger fuel receipt at 21:39 — and the innkeeper at Bönhamn Guesthouse steps forward!",
    },
    "int-goran": {
      success: "Göran is cleared by the Docksta restaurant receipt at 21:35 — and the evening walker confirms the dark blue station wagon at 21:20.",
    },
    "int-camilla": {
      success: "Camilla's alibi at Nordingrå Värdshus holds up — and she hands over the 480,000 SEK insurance policy!",
    },
    "int-astrid": {
      success: "Astrid is cleared by refueling in Kramfors at 21:42 — and she turns over the copy of the forged 1974 easement!",
    },
    "int-henrik-motiv": {
      success: "Henrik cannot explain away the 480,000 SEK valuation or the fake 1974 deed — you can now order NFC analysis on the tar and fiber samples!",
    },
    "int-henrik-alibi": {
      success: "The Härnösand alibi collapses completely — the E4 camera at 22:18 and the Bönhamn tower at 21:49 lead straight to the lease for boathouse #11!",
    },
    "int-henrik-sjobod": {
      success: "Confronting him over boathouse #11 and tag #04 secures an immediate search warrant — the murder weapon and documents are recovered in Bönhamn!",
    },
  },
  timeline: {
    "tl-samtal-2105": {
      title: "Stig-Arne calls Henrik about the double fraud",
      detail: "The call connects via Nordingrå's tower — Henrik is still at Rödbergsviken.",
    },
    "tl-nyckel-2114": {
      title: "Key tag #04 taken at Bönhamn Guesthouse",
      detail: "The innkeeper sees Henrik slip Nils's brass-tagged keyring into his coat pocket.",
    },
    "tl-overfall-2138": {
      title: "Assault in the boatyard hall (sea door 21:33)",
      detail: "The sea door is unlocked with tag #04 at 21:33; the pocket watch shatters and the floor sensor triggers at 21:38.",
    },
    "tl-sjobod-2149": {
      title: "Stop at boathouse #11 in Bönhamn",
      detail: "Henrik's phone powers on at Bönhamn Harbor as the mallet, gloves, and 1974 deed are hidden beneath the floorboards.",
    },
    "tl-bron-2218": {
      title: "Traffic camera on E4 at Högakustenbron",
      detail: "Henrik's dark blue station wagon crosses the bridge southbound only at 22:18, reaching Härnösand at 22:46.",
    },
    "tl-beslag-2345": {
      title: "Search warrant at boathouse #11",
      detail: "Police seize the bronze caulking mallet, sailing gloves, tag #04, and the original forged 1974 deed.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Boatyard Hall at Rödbergsviken",
      prompt: "At what exact time did the assault inside the boatyard hall take place? Enter the time you can prove.",
      placeholder: "Time (e.g. 21:30)",
      answers: ["21:38", "2138", "21.38", "9:38", "9:38 pm"],
      hints: [
        "Compare the electronic door and floor-sensor log with the crime scene photo from the boatyard hall.",
        "Zoom in on the lower left of the boatyard hall photo — a shattered brass pocket watch lies on the plank floor.",
        "Both the shattered brass watch and floor sensor B by the workbench confirm exactly 21:38.",
      ],
      stageHints: [
        {
          focusLabel: "Door log & photo",
          text: "Compare the boatyard's floor sensor in the door log with the crime scene photo from the boatyard hall.",
        },
        {
          focusLabel: "Shattered pocket watch",
          text: "Inspect the plank floor on the lower left of the boatyard hall photo — a shattered brass pocket watch is lying there.",
        },
        {
          focusLabel: "Exact time",
          text: "The assault took place at 21:38.",
        },
      ],
      introAudioTranscript:
        "Case File Nine. Stage One. The boatyard hall at Rödbergsviken. On a still late-summer evening in Nordingrå, wooden boatbuilder Stig-Arne Holmqvist is found lifeless beside the workbench in Rödbergets Träbåtsvarv. His inspection binder and a disputed shoreline deed are missing. Examine the crime scene report, the door log, and the photograph of the boatyard hall to establish the exact time of the assault.",
      englishIntroAudioUrl: "/audio/en/hogakusten/intro-etapp-1.mp3",
      success: "21:38 confirmed — now determine which key tag unlocked the sea door facing the wooden slipway five minutes earlier.",
    },
    "etapp-2": {
      title: "Stage 2 · The Sea Door's Brass Key",
      prompt: "What number was on the key tag that unlocked the boatyard hall's sea door at 21:33?",
      placeholder: "Tag number (e.g. 04)",
      answers: ["4", "04", "#4", "#04", "tag 4", "tag 04", "key tag 4", "key tag 04", "bricka 4", "bricka 04"],
      hints: [
        "Check the sea door entry log for 21:33 and compare it with the boatyard's key registry.",
        "Confront Nils Söderberg with his Ullånger fuel receipt from 21:39 to learn who got hold of his key tag.",
        "It was key tag #04, taken from the bench at Bönhamn Guesthouse at 21:14.",
      ],
      stageHints: [
        {
          focusLabel: "Key registry",
          text: "Read the 21:33 entry in the access log and match it against the boatyard's key registry.",
        },
        {
          focusLabel: "Interview Nils",
          text: "Confront Nils Söderberg with the Ullånger fuel receipt and the key registry to uncover how the tag went missing.",
        },
        {
          focusLabel: "Tag number",
          text: "The key tag that unlocked the sea door was number 04.",
        },
      ],
      introAudioTranscript:
        "Stage Two. The sea door's brass key. Five minutes before the assault, the boatyard hall's sea door was unlocked electronically from the dock side. Test the alibis from Ullånger and Docksta, inspect the dock photo, and determine which key tag was used to enter the hall.",
      englishIntroAudioUrl: "/audio/en/hogakusten/intro-etapp-2.mp3",
      success: "Key tag #04 confirmed — now turn to the motive: the overvalued wooden cruiser and the disputed shoreline deed.",
    },
    "etapp-3": {
      title: "Stage 3 · The Shoreline Deed and 480,000 Kronor",
      prompt: "What insured amount (in kronor / SEK) was on the overvalued Nordstjärnan II survey that Stig-Arne planned to expose?",
      placeholder: "Amount in SEK (e.g. 480,000)",
      answers: ["480000", "480 000", "480,000", "480000 sek", "480 000 sek", "480,000 sek", "480000 kr", "480 000 kr"],
      hints: [
        "Verify Camilla Lindqvist's and Astrid Bergström's alibis using their receipts from Nordingrå Värdshus and Kramfors.",
        "Read the insurance policy Camilla turns over after her interview and compare it with Stig-Arne's pocket note.",
        "Nordstjärnan II was over-insured for exactly 480,000 SEK despite severe keel rot.",
      ],
      stageHints: [
        {
          focusLabel: "Interview Camilla & Astrid",
          text: "Clear Camilla (Nordingrå Värdshus) and Astrid (Lunde/Kramfors) in interviews to unlock both the insurance policy and the 1974 deed copy.",
        },
        {
          focusLabel: "Insurance policy",
          text: "Review the table in the Nordstjärnan II insurance policy and compare it with Stig-Arne's true valuation.",
        },
        {
          focusLabel: "Exact amount",
          text: "The insured amount was 480,000 SEK.",
        },
      ],
      introAudioTranscript:
        "Stage Three. The shoreline deed and the insurance valuation. Stig-Arne had just uncovered both a forged shoreline deed from nineteen seventy-four and a grossly inflated boat valuation. Check the alibis from Nordingrå Vallen and Kramfors, and establish the exact insured sum Stig-Arne intended to report the next morning.",
      englishIntroAudioUrl: "/audio/en/hogakusten/intro-etapp-3.mp3",
      success: "The 480,000 SEK motive and the forged 1974 easement are locked in — now inspect the E4 bridge camera at Högakustenbron and the cell tower logs.",
    },
    "etapp-4": {
      title: "Stage 4 · Crossing the High Coast Bridge",
      prompt: "At what exact time did the E4 camera at Högakustenbron capture the dark blue station wagon heading south toward Härnösand?",
      placeholder: "Time (e.g. 22:18)",
      answers: ["22:18", "2218", "22.18", "10:18", "10:18 pm"],
      hints: [
        "Examine the traffic camera photo from Högakustenbron alongside the E4 log and the cell tower log.",
        "Confront Henrik Norlander about his Härnösand alibi using the E4 camera, the cell tower log, and the Härnösand gas station receipt.",
        "The dark blue station wagon crossed Högakustenbron southbound at exactly 22:18 — over an hour after his claimed departure.",
      ],
      stageHints: [
        {
          focusLabel: "E4 camera & cell tower log",
          text: "Inspect the traffic camera photo from Högakustenbron and compare it with the Hornöberget row in the cell tower log.",
        },
        {
          focusLabel: "Break the alibi",
          text: "Confront Henrik Norlander with the E4 camera, the cell tower log, and the Härnösand receipt to shatter his alibi.",
        },
        {
          focusLabel: "Crossing time",
          text: "The traffic camera at Högakustenbron logged the car at 22:18.",
        },
      ],
      introAudioTranscript:
        "Stage Four. Crossing the High Coast Bridge. One suspect claims he left Rödbergets boatyard at twenty-one ten and drove straight south toward Härnösand. Compare driving times along the E4 with the cell tower log, the hotel receipt, and the traffic camera at Högakustenbron to establish the true crossing time.",
      englishIntroAudioUrl: "/audio/en/hogakusten/intro-etapp-4.mp3",
      success: "22:18 at Högakustenbron proven — all that remains is boathouse #11 in Bönhamn, the NFC lab results, and your final prosecution!",
    },
    "etapp-5": {
      title: "Stage 5 · Prosecution on the High Coast",
      prompt: "Present your final prosecution: culprit, motive, murder weapon, crime scene, time window, and decisive evidence.",
      hints: [
        "Confront Henrik Norlander about boathouse #11 using the lease agreement and the innkeeper's witness statement to obtain a search warrant.",
        "Submit both lab requests to NFC (the pine tar and the caulking mallet) so the DNA and fingerprint matches come through.",
        "Prosecute Henrik Norlander for the 21:38 assault with the oak-handled bronze caulking mallet in Rödbergets boatyard hall, motivated by the 480,000 SEK fraud and the forged 1974 easement.",
      ],
      stageHints: [
        {
          focusLabel: "Boathouse #11",
          text: "Confront Henrik about boathouse #11 using the lease agreement and the witness statement from Bönhamn Guesthouse.",
        },
        {
          focusLabel: "NFC results",
          text: "Submit the lab request for the caulking mallet from boathouse #11 so DNA and fingerprints tie the killer to the weapon.",
        },
        {
          focusLabel: "Final prosecution",
          text: "Culprit: Henrik Norlander. Weapon: oak-handled bronze caulking mallet. Scene: boatyard hall at Rödbergets Träbåtsvarv. Time: 21:33–21:49 (21:38).",
        },
      ],
      introAudioTranscript:
        "Stage Five. Prosecution on the High Coast. The alibi across Högakustenbron has collapsed, and the trail leads straight to a discreetly leased boathouse in Bönhamn. Secure the search warrant, wait for the final NFC results, and present a complete prosecution to the district attorney.",
      englishIntroAudioUrl: "/audio/en/hogakusten/intro-etapp-5.mp3",
      success: "The prosecution holds up on every count — the prosecutor moves to detain Henrik Norlander on probable cause for murder!",
    },
  },
  solution: {
    brokenAlibi:
      "Henrik claimed he drove away from the boatyard at 21:10 toward Härnösand, but the cell tower log shows he remained in Nordingrå/Bönhamn until 21:49, crossed Högakustenbron only at 22:18, and reached Härnösand at 22:46.",
    motive:
      "The next morning, Stig-Arne planned to expose both Henrik's 480,000 SEK insurance fraud on Nordstjärnan II and the forged 1974 shoreline easement deed.",
    decisive:
      "The seizure in boathouse #11 (the bronze caulking mallet bearing Stig-Arne's DNA and Henrik's thumbprint in pine tar, the sailing gloves, tag #04, and the 1974 deed) together with the E4 camera at Högakustenbron at 22:18.",
    summary:
      "Real estate developer Henrik Norlander stole key tag #04 at Bönhamn Guesthouse at 21:14, unlocked the sea door to Rödbergets Träbåtsvarv at 21:33, and killed Stig-Arne Holmqvist at 21:38 with an oak-handled bronze caulking mallet to stop the exposure of his 480,000 SEK fraud and forged shoreline deed. After hiding the evidence in boathouse #11 in Bönhamn at 21:49, he crossed Högakustenbron only at 22:18.",
    reveal: [
      "At 21:05 Stig-Arne called to inform Henrik that both the 480,000 SEK fraud and the forged 1974 easement would be reported the next morning.",
      "At 21:14 Henrik stole apprentice Nils's key tag #04 at Bönhamn Guesthouse while his dark blue station wagon remained parked at the boatyard.",
      "At 21:33 Henrik unlocked the boatyard hall's sea door, and at 21:38 he struck Stig-Arne down with an oak-handled bronze caulking mallet.",
      "At 21:49 he hid the mallet, his tar-stained sailing gloves, tag #04, and the original deed beneath the floorboards of boathouse #11 in Bönhamn.",
      "At 22:18 the E4 camera at Högakustenbron captured his car heading south — an hour too late for his claimed alibi.",
    ],
    motives: {
      "motive-bedrageri": "Conceal insurance fraud (480,000 SEK) and a forged 1974 shoreline easement deed",
      "motive-vinterplats": "Dispute over winter storage rates for wooden boats in Docksta",
      "motive-riksintresse": "Disagreement over cultural heritage protection in Ådalen",
      "motive-larling": "Personal dispute over apprentice wages and workshop keys",
    },
    decisiveOptions: {
      "decisive-sjobod-bron": "Seizure in boathouse #11 (caulking mallet & 1974 deed) + E4 camera at Högakustenbron at 22:18",
      "decisive-docksta": "Restaurant receipt from Skuleviks Krog in Docksta at 21:35",
      "decisive-ullanger": "Fuel receipt from the unmanned gas station in Ullånger at 21:39",
      "decisive-vardshus": "Dinner receipt from Nordingrå Värdshus at 21:54",
    },
    prosecution: {
      culprit: ["henrik", "henrik norlander", "norlander"],
      motive: [
        "fraud",
        "insurance fraud",
        "480 000",
        "480,000",
        "480000",
        "shoreline",
        "easement",
        "deed",
        "1974",
        "forgery",
        "forged",
      ],
      weapon: ["caulking mallet", "bronze mallet", "boatbuilder mallet", "mallet", "bronze", "oak-handled"],
      scene: ["boatyard hall", "rödbergets", "boatyard", "workbench", "hall"],
      window: ["21:38", "21:33", "21:33-21:49", "21:33–21:49", "21:33-21:43", "21:33–21:43", "2138"],
    },
    resolution: {
      introText:
        "The investigation at Rödbergsviken in Nordingrå has connected the sea door logs, the cell towers, and the E4 camera at Högakustenbron. Now your prosecution is reviewed count by count.",
      culprit: {
        correctLabel: "Henrik Norlander",
        explanation:
          "Real estate developer and insurance broker Henrik Norlander was the only suspect with both the double motive and no alibi at 21:38.",
      },
      motive: {
        correctLabel: "Insurance fraud (480,000 SEK) & forged shoreline deed (1974)",
        explanation:
          "The next morning, Stig-Arne planned to report both the overvalued policy on Nordstjärnan II and the laser-printed 1974 easement meant to secure the dock for Henrik's waterfront project.",
      },
      weapon: {
        correctLabel: "Oak-handled bronze caulking mallet",
        explanation:
          "The heavy boatbuilder's mallet from the boatyard tool rack was found in boathouse #11 with Stig-Arne's DNA on the bronze head and Henrik's thumbprint set in red pine tar on the handle.",
      },
      scene: {
        correctLabel: "Boatyard hall at Rödbergets Träbåtsvarv, Nordingrå",
        explanation:
          "Henrik entered through the sea door facing the wooden slipway using stolen key tag #04 and struck Stig-Arne down beside the workbench.",
      },
      window: {
        correctLabel: "21:33–21:49 (assault at 21:38)",
        explanation:
          "The sea door opened at 21:33, the brass pocket watch and floor sensor stopped at 21:38, and at 21:49 Henrik's phone powered on in Bönhamn before he crossed Högakustenbron at 22:18.",
      },
      evidence: {
        correctLabel: "Seizure in boathouse #11, NFC lab results & E4 camera at 22:18",
        explanation:
          "The combination of the Bönhamn search, NFC's DNA and tar trace matches, and the fact-checked drive time across Högakustenbron leaves no defense standing.",
      },
      epilogue:
        "Faced with NFC's match on the caulking mallet and the camera footage from Högakustenbron at 22:18, Henrik Norlander's defense collapsed. Later that autumn, apprentice Nils Söderberg took over Rödbergets Träbåtsvarv with support from the local heritage society — and the public dock at Rödbergsviken remained open to all of Nordingrå, just as Stig-Arne Holmqvist had fought for.",
      audioTranscript:
        "The High Coast investigation is closed. When dusk fell over Rödbergsviken, real estate developer Henrik Norlander believed the fifty-four-kilometer drive south to Härnösand would give him a watertight alibi. But wooden boatbuilder Stig-Arne Holmqvist had just uncovered Henrik's double fraud: a forged shoreline easement deed from nineteen seventy-four and a fake four-hundred-eighty-thousand-kronor survey for the rot-ridden wooden cruiser Nordstjärnan II. At twenty-one oh five, Stig-Arne called to say everything would be reported the next morning. Nine minutes later, at twenty-one fourteen, Henrik stole apprentice Nils's key tag number four at Bönhamn Guesthouse. With his phone in airplane mode, he unlocked the boatyard hall's sea door at twenty-one thirty-three and struck Stig-Arne down at the workbench at exactly twenty-one thirty-eight with a heavy oak-handled bronze caulking mallet. At twenty-one forty-nine he stopped at boathouse eleven in Bönhamn and hid the mallet, his tar-stained sailing gloves, and the original documents beneath the floorboards. Only at twenty-two eighteen did the E4 camera at Högakustenbron capture his dark blue station wagon heading south toward Härnösand. With the Bönhamn seizure, NFC's DNA and fingerprint matches, and the impossible drive time across the bridge, Henrik Norlander is conclusively tied to the crime.",
      englishAudioUrl: "/audio/en/hogakusten/hogakusten-upplosning.mp3",
    },
  },
  missFeedback:
    "That lead doesn't quite line up — compare the timestamps in the logs with the actual driving times between Nordingrå, Bönhamn, Ullånger, Docksta, Högakustenbron, and Härnösand.",
  cooldownFeedback: "Take a brief pause and review the evidence before trying again.",
  catalog: {
    locationLabel: "Nordingrå · High Coast",
    durationLabel: "75–105 min",
    playersLabel: "1–6 players",
    teaser:
      "On a late-summer evening in Nordingrå, a legendary wooden boatbuilder is found lifeless in the boatyard hall at Rödbergsviken. A forged shoreline deed, 480,000 SEK in boat insurance, and a late crossing over the High Coast Bridge shatter a carefully planned alibi.",
    highlights: [
      "5 suspects with voiced interviews and fact-checked alibis in Nordingrå, Ullånger, Docksta, Kramfors & Härnösand",
      "NFC analysis of pine tar & caulking mallet, E4 bridge camera, cell tower logs & 8 hidden photo clues",
      "8-step TV resolution with narrated epilogue",
    ],
    badge: "Upcoming · Case File 09",
    giftPlaceholder: "Have a great mystery night on the High Coast! Can you solve Silence Along the High Coast?",
  },
  map: {
    regionLabel: "Nordingrå, Bönhamn & Högakustenbron · Ångermanland",
    waterLabels: ["BOTHNIAN SEA", "Ångermanälven River"],
    locations: {
      "rodbergets-varv": { label: "Rödbergets Boatyard · Nordingrå", sublabel: "Crime scene · boatyard hall" },
      bonhamn: { label: "Bönhamn · Boathouse #11", sublabel: "3 km coastal road · seizure" },
      ullanger: { label: "Ullånger (E4)", sublabel: "19 km · 25 min drive" },
      docksta: { label: "Docksta · Skuleberget", sublabel: "29 km north · 30 min" },
      hogakustenbron: { label: "Högakustenbron · E4 Camera", sublabel: "Traffic log & camera image" },
      kramfors: { label: "Kramfors", sublabel: "58 km · approx. 70 min drive" },
      "mast-nordingra": { label: "Nordingrå Cell Tower", sublabel: "Cell tower log" },
    },
    routes: {
      "r-varv-bonhamn": { distanceLabel: "approx. 3 km", timeLabel: "4–5 min drive" },
      "r-varv-ullanger": { distanceLabel: "19 km", timeLabel: "25 min drive" },
      "r-ullanger-bron": { distanceLabel: "E4 south", timeLabel: "approx. 35 min (60 min to Härnösand)" },
      "r-ullanger-kramfors": { distanceLabel: "58 km total", timeLabel: "approx. 70 min drive" },
    },
  },
};
