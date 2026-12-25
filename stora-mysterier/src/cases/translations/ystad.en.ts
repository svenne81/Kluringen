import type { CaseTranslation } from "../localize";

export const ystadEn: CaseTranslation = {
  caseId: "ystad-sandskog",
  locale: "en",
  title: "The Secret of Ystad Sandskog",
  subtitle: "Case File 08 · Ystad Sandskog & Österlen, Skåne",
  location: "Sandskogens Konstpaviljong, Ystad Marina & Coastal Road toward Kåseberga",
  duration: "75–105 min · 1–6 players",
  intro:
    "A warm summer evening in Ystads Sandskog — the 140-hectare pine forest reserve three kilometers east of Ystad Stortorget. After a private summer preview at Sandskogens Konstpaviljong, curator Margareta Sjöholm is found brutally struck and lifeless in the conservation studio at 22:28. The disputed 19th-century painting 'Dusk at Kåseberga' has been swapped for a fresh forgery, the original canvas is gone — and Coastal Road Highway 9 toward Ales stenar, Sandhammaren, and Simrishamn exposes an impossible timeline.",
  victim: "Margareta Sjöholm (59), curator & provenance expert at Sandskogens Konstpaviljong",
  disclaimer:
    "All characters, galleries, seaside hotels, auction houses, and companies in this case are entirely fictional. Only the geography around Ystads Sandskog, Ystad Stortorget, Ystad marina, Kåseberga, Ales stenar, Sandhammaren, and Simrishamn is real.",
  missFeedback:
    "That lead does not quite line up — compare the timestamps in the logs with the driving times between Ystad Sandskog, Ystad marina, Kåseberga, and Simrishamn.",
  cooldownFeedback: "Take a brief pause and review the evidence before trying again.",
  catalog: {
    locationLabel: "Ystad Sandskog · Skåne",
    durationLabel: "75–105 min",
    playersLabel: "1–6 players",
    teaser:
      "On a warm summer evening in Ystads Sandskog, a prized 19th-century painting is swapped for a forgery and the curator is found lifeless in the studio. The coastal road toward Kåseberga and Simrishamn reveals an impossible timeline.",
    highlights: [
      "5 suspects with voiced testimonies and fact-checked alibis in Ystad, Kåseberga & Simrishamn",
      "Pigment analysis, coastal highway camera, cell tower logs & 7 hidden image clues",
      "8-step TV resolution with narrated epilogue",
    ],
    badge: "Upcoming · Case File 08",
    giftPlaceholder: "Enjoy a murder-mystery evening on Österlen! Can you solve The Secret of Ystad Sandskog?",
  },
  suspects: {
    martin: {
      role: "Partner & Art Dealer, Österlen Konst & Proveniens AB",
      profile:
        "Eloquent art dealer who brokered the auction of the 19th-century work 'Dusk at Kåseberga.' Known for guarding his client accounts closely and holding a heavy financial stake in tomorrow's sale.",
      claimedAlibi:
        "Left Ystad Sandskog at 21:20 and drove Coastal Road 18 km to Kåseberga and on 40 km to Simrishamn, arriving at 22:02.",
      claims: {
        "martin-kustvagen": "I drove from Ystad Sandskog at 21:20 and arrived in Simrishamn by 22:02.",
        "martin-klientmedel": "All client funds at Österlen Konst & Proveniens AB are completely intact, and the painting is authentic.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "I left the preview at Ystad Sandskog at twenty-one twenty because I wanted to get back to Simrishamn before nightfall. It's forty kilometers along Highway nine past Kåseberga and takes just over forty minutes in summer traffic — I unlocked my front door at twenty-two oh-two. Key fob number six is Oskar's, not mine, and our client accounts are completely in order.",
        voiceDirection:
          "Polished, urbane American male art dealer. Smooth delivery with a subtle defensive edge at the end.",
        englishAudioUrl: "/audio/en/ystad/testimony-martin.mp3",
      },
    },
    louise: {
      role: "Pavilion Director, Sandskogens Konstpaviljong",
      profile:
        "Charismatic director of the art pavilion who had a sharp argument with Margareta over the insurance valuation for the summer's centerpiece. Stays during the season at Badhotellet Tallbacken, 400 meters west.",
      claimedAlibi:
        "Walked 400 m to Badhotellet Tallbacken at 21:30 and sat in the hotel bar with two exhibiting artists from 21:35 to 22:15.",
      claims: {
        "louise-tallbacken": "I sat at Badhotellet Tallbacken from 21:35 to 22:15 with tonight's exhibiting artists.",
        "louise-forsakring": "Our argument was strictly about the pavilion's insurance premium, never the painting's authenticity.",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "Margareta and I disagreed over the insurance valuation for the summer exhibition, several guests overheard us. But at twenty-one thirty I walked the four hundred meters over to Badhotellet Tallbacken. Between twenty-one thirty-five and twenty-two fifteen I sat on the hotel veranda with two invited sculptors and settled the tab at twenty-one fifty-two.",
        voiceDirection:
          "Warm, articulate American female cultural director. Composed and open.",
        englishAudioUrl: "/audio/en/ystad/testimony-louise.mp3",
      },
    },
    oskar: {
      role: "Art Conservator, Simrishamn",
      profile:
        "Skilled young conservator who assisted Margareta with the pigment analysis and carries key fob #06 for the studio side door. Left his fob on the sideboard in the preview gallery during the intermission.",
      claimedAlibi:
        "Drove east along Highway 9 at 21:25 and refueled at the gas station in Ingelstorp at 21:48 on his way to Simrishamn.",
      claims: {
        "oskar-tankning": "I was already on Highway 9 at Ingelstorp at 21:48 and haven't seen key fob #06 since 21:15.",
        "oskar-pigment": "I helped Margareta take the pigment sample that revealed modern titanium white in the canvas.",
      },
      testimonyAudio: {
        durationHint: "0:33",
        transcript:
          "I helped Margareta take a micro-sample from the painting's sky just before nine, and we immediately saw it contained modern titanium white — meaning it's a forgery. At twenty-one twenty-five I drove east toward Simrishamn, and at twenty-one forty-eight I stopped for gas at Ingelstorp on Highway nine. My key fob number six must have vanished from the sideboard while I was packing my case.",
        voiceDirection:
          "Sincere, thoughtful American male art restorer. Slightly flustered by the missing key fob.",
        englishAudioUrl: "/audio/en/ystad/testimony-oskar.mp3",
      },
    },
    sofia: {
      role: "Gallery Owner, Galleri Södra Kusten (Simrishamn)",
      profile:
        "Ambitious gallery owner who placed the highest advance bid on 'Dusk at Kåseberga' and openly questioned why the auction was being delayed.",
      claimedAlibi:
        "Drove 3 km into Ystad Stortorget at 21:32 and had a late dinner on the square from 21:38 to 22:18.",
      claims: {
        "sofia-stortorget": "I was at the restaurant on Ystad Stortorget between 21:38 and 22:18.",
        "sofia-bud": "I wanted to buy the original legally at auction — why would I sabotage the sale?",
      },
      testimonyAudio: {
        durationHint: "0:30",
        transcript:
          "I placed a serious advance bid on the painting, yes, and it was completely above board. At twenty-one thirty-two I drove the three kilometers into Ystad Stortorget — five minutes from Sandskogen. I sat on the outdoor patio on the square from twenty-one thirty-eight to twenty-two eighteen and paid with my company card.",
        voiceDirection:
          "Crisp, self-assured American female gallery owner. Clear and businesslike.",
        englishAudioUrl: "/audio/en/ystad/testimony-sofia.mp3",
      },
    },
    bengt: {
      role: "Retired Harbormaster & Art Collector, Ystad Marina",
      profile:
        "Local collector who owns the boathouse row at Ystad marina (3.5 km west of Sandskogen) and previously owned the painting's companion piece. Rents out boathouse #08 as summer storage.",
      claimedAlibi:
        "Went home to his apartment at Ystad marina at 21:15 and spoke with his sister on the landline from 21:35 to 22:00.",
      claims: {
        "bengt-marina": "I was home at Ystad marina from 21:25 and spoke on my landline from 21:35 to 22:00.",
        "bengt-sjobod": "Boathouse #08 has been rented out since May — I don't use it myself.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "I stopped by the preview around eight, but I drove the three and a half kilometers back to Ystad marina by twenty-one fifteen. From twenty-one thirty-five until ten o'clock I sat at home talking to my sister on my landline, and the harbor watchman greeted me at the gate at twenty-one twenty-five. Boathouse number eight is rented out this summer to an art dealer.",
        voiceDirection:
          "Calm, resonant older American male voice. Relaxed and steady.",
        englishAudioUrl: "/audio/en/ystad/testimony-bengt.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · Conservation Studio, Ystad Sandskog",
      summary: "Margareta Sjöholm was found at 22:28 in the studio; 'Dusk at Kåseberga' was swapped for a copy and the original is missing.",
      body: "At 22:28, the night clerk raised the alarm after the studio's light strip remained illuminated facing the pine forest in Ystads Sandskog (3 km east of Ystad Stortorget). The main door toward the exhibition hall was locked, but the side door toward the pine trail had fresh yellow sand and pine needles inside the threshold. Margareta Sjöholm lay lifeless by the easel. On the wall hung a forged version of 'Dusk at Kåseberga' — the original canvas (65×90 cm) was missing along with the pigment report.",
      audioCaption: "Recorded crime scene report (forensic technician, Ystad)",
      transcript:
        "Crime scene report, Case File 08. At twenty-two twenty-eight, the night clerk raised the alarm after noticing the conservation studio lights still burning in Ystads Sandskog. The main hall door was locked, while the side door facing the pine trail had fresh yellow sand and pine needles just inside the threshold. Margareta Sjöholm lay lifeless beside the easel. On the wall hung a forged copy of Dusk at Kåseberga — the original canvas and the pigment analysis report were gone, along with a heavy bronze statuette from the worktable.",
      englishAudioUrl: "/audio/en/ystad/report-brottsplats.mp3",
      stamp: "CASE FILE 08",
      source: "Skåne Police · Ystad Forensics Unit",
      fragments: {
        "frag-atelje-1": {
          label: "Side door toward the pine trail",
          body: "Electronic key-fob reader with automatic closer. Fresh traces of fine light Sandskogen sand and pine needles lead straight from the side door to the conservation table.",
        },
        "frag-atelje-2": {
          label: "Worktable & easel",
          body: "On the table stand a lit examination lamp and a shattered pocket watch. A 2.4 kg bronze statuette (cast base) normally used as a paperweight on the studio table is missing — only a dust outline and cobalt-blue paint splatters remain.",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Report · Wound Pattern",
      summary: "A heavy blow to the temple/back of the head with a heavy bronze object (approx. 2.4 kg) bearing traces of cobalt-blue oil paint.",
      body: "Cause of death: severe concussion and skull fracture caused by a single heavy blow with a cast metal object (estimated weight 2.3–2.6 kg). Traces of cobalt-blue oil paint and microscopic light-beige linen fibers were recovered from the hair and wound edge. Time of assault: 21:35–22:00.",
      audioCaption: "Recorded medical examiner's report",
      transcript:
        "Medical examiner's report, Case File 08. Cause of death: severe skull fracture caused by a single heavy blow with a cast metal object weighing roughly two point three to two point six kilograms. Traces of cobalt-blue oil paint and microscopic light-beige linen fibers were recovered from the victim's hair and wound edge. Estimated time of the assault is between twenty-one thirty-five and twenty-two hundred.",
      englishAudioUrl: "/audio/en/ystad/report-rattslakare.mp3",
      stamp: "FORENSIC MEDICINE",
      source: "National Board of Forensic Medicine, Lund",
    },
    "photo-atelje": {
      title: "Crime Scene Photo · Conservation Studio in Sandskogen",
      summary: "Overview photo of the worktable and floor — inspect the shattered pocket watch and the empty outline on the bench.",
      body: "The photo was taken by technicians at 22:45. At the bottom left of the easel lies Margareta's shattered brass pocket watch, and on the worktable a crisp dust outline marks where the 2.4 kg bronze statuette used to stand.",
      photo: {
        alt: "Forensic photograph of an art conservator's worktable with a shattered pocket watch and an empty base outline",
        hiddenClues: {
          "clue-fickur-2146": "Margareta's shattered brass pocket watch stopped at exactly 21:46",
          "clue-tom-brons": "Empty outline on the bench: 2.4 kg bronze statuette missing, cobalt-blue paint splatters left behind",
        },
      },
    },
    "larmlogg-paviljong": {
      title: "Alarm & Climate Log · Sandskogens Konstpaviljong",
      summary: "The side door opened at 21:41 with key fob #06; vibration and glass-break sensors triggered at 21:46.",
      body: "The pavilion's climate and alarm log records both badge entries and floor/tabletop vibrations inside the studio.",
      table: {
        headers: ["Time", "Sensor", "Event"],
        rows: [
          ["21:12", "Studio main door", "Exit — Oskar Malmqvist (fob #06)"],
          ["21:18", "Exhibition hall", "Preview concluded — outer entrance armed"],
          ["21:41", "Studio side door (pine trail)", "Entry — Key fob #06"],
          ["21:46", "Studio worktable", "Heavy vibration & glass break (examination lamp knocked over)"],
          ["21:51", "Studio side door (pine trail)", "Exit — manual release from inside"],
        ],
      },
    },
    "karta-osterlen": {
      title: "Distance Chart · Ystad Sandskog, Marina & Österlen",
      summary: "Fact-checked distances and driving times along Coastal Road (Highway 9) toward Kåseberga, Sandhammaren, and Simrishamn.",
      body: "Investigators' measured road distances across southeastern Skåne used to verify all suspects' movements.",
      table: {
        headers: ["Route", "Distance", "Normal Travel Time"],
        rows: [
          ["Sandskogens Konstpaviljong ↔ Badhotellet Tallbacken", "400 m", "approx. 5 min walk"],
          ["Ystad Sandskog ↔ Ystad Stortorget", "3 km", "approx. 5 min drive / 35 min walk"],
          ["Ystad Sandskog ↔ Ystad marina (boathouses)", "3.5 km", "approx. 6 min drive"],
          ["Ystad ↔ Kåseberga / Ales stenar (Highway 9)", "18 km", "approx. 21 min drive"],
          ["Ystad ↔ Sandhammaren", "25 km", "approx. 26 min drive"],
          ["Ystad ↔ Simrishamn (Highway 9)", "40 km", "approx. 42–45 min drive"],
        ],
      },
    },
    "sms-margareta-oskar": {
      title: "Text Thread · Margareta Sjöholm & Oskar Malmqvist",
      summary: "Margareta confirms at 21:24 that the copy contains titanium white (post-1920) and plans to halt the auction.",
      body: "Excerpt from Margareta Sjöholm's cell phone inside the studio.",
      smsThread: [
        { sender: "Margareta Sjöholm", time: "21:24", text: "Oskar, the spectral test is done: titanium white in the sky. The painting in the hall is a modern copy! Someone already swapped out the original." },
        { sender: "Oskar Malmqvist", time: "21:27", text: "Unbelievable. I'm already on Highway 9 toward Simrishamn — should I turn around?" },
        { sender: "Margareta Sjöholm", time: "21:29", text: "No, drive home. I'm calling Martin now to cancel tomorrow's auction. Police get the report first thing in the morning." },
      ],
    },
    "brickregister-paviljong": {
      title: "Key-Fob Registry · Sandskogens Konstpaviljong",
      summary: "Key fob #06 belongs to Oskar Malmqvist but was left unattended on the sideboard at 21:15.",
      body: "The pavilion's access-fob roster lists all active fobs for the conservation studio.",
      table: {
        headers: ["Fob Number", "Holder", "Status Evening of July 14"],
        rows: [
          ["#01", "Margareta Sjöholm", "Found inside her handbag in the office"],
          ["#02", "Louise Ekstrand", "Unused after 21:18"],
          ["#06", "Oskar Malmqvist", "Used at side door at 21:41 (reported missing)"],
          ["#09", "Martin Engström (Guest fob)", "Exhibition hall access only, not studio"],
        ],
      },
    },
    "kvitto-ingelstorp": {
      title: "Fuel Receipt & CCTV · Highway 9 Ingelstorp",
      summary: "Oskar Malmqvist refueled 22 km east of Ystad at exactly 21:48 — 2 minutes after the assault.",
      body: "The gas station register and CCTV on Highway 9 at Ingelstorp show Oskar Malmqvist's blue hatchback at pump 1 from 21:47 to 21:51. It is physically impossible to be in Ystad Sandskog at 21:46 and 22 km away at 21:48.",
      source: "Highway 9 Service Ingelstorp",
    },
    "kvitto-tallbacken": {
      title: "Bar Receipt & Guest Statements · Badhotellet Tallbacken",
      summary: "Louise Ekstrand sat on the hotel veranda from 21:35 to 22:15 and paid the tab at 21:52.",
      body: "Two invited sculptors and the bartender at Badhotellet Tallbacken (400 m west of the pavilion) confirm Louise Ekstrand remained there continuously from 21:35 to 22:15.",
      source: "Badhotellet Tallbacken",
    },
    "kvitto-stortorget": {
      title: "Restaurant Receipt · Ystad Stortorget",
      summary: "Sofia Lundgren had dinner on Ystad Stortorget (3 km away) from 21:38 to 22:18.",
      body: "A corporate card receipt at 22:16 and the server's statement confirm Sofia Lundgren sat on the outdoor patio at Ystad Stortorget without interruption from 21:38 to 22:18.",
      source: "Skåne Police · Alibi Check",
    },
    "telefonlogg-bengt": {
      title: "Call Log & Harbor Watchman · Ystad Marina",
      summary: "Bengt-Olof Ahlgren was home at Ystad marina from 21:25 and spoke on his landline from 21:35 to 22:00.",
      body: "Carrier call records for Bengt-Olof's landline confirm a 25-minute call with his sister from 21:35 to 22:00, and the harbor watchman saw him walk inside at 21:25.",
      source: "Skåne Police · Call Records",
    },
    "exhibit-pigment": {
      title: "Forensic Photo · Pigment Analysis & Preview Sideboard",
      summary: "Close-up of the forged paint sample and the spot on the sideboard where key fob #06 lay.",
      body: "The forensic technician documented the microscope slide from the studio and noted that key fob #06 was removed from the serving sideboard between 21:15 and 21:20.",
      photo: {
        alt: "Close-up of conservator analysis table with pigment sample, magnifying glass, and blue marker tag",
        hiddenClues: {
          "clue-bricka-06": "Dust imprint on the sideboard shows where key fob #06 lay before it was taken at 21:19",
          "clue-titanvitt": "UV reaction on the paint flake confirms modern titanium white (post-1920) in the hall painting",
        },
      },
    },
    "vittne-servering": {
      title: "Witness Statement · Catering Staff at the Pavilion",
      summary: "Saw Martin Engström pick up a blue key fob from the sideboard at 21:19 before walking out.",
      body: "A catering server clearing wine glasses at 21:19 saw Martin Engström pause by the sideboard in his beige linen jacket, slip a blue key fob into his inner pocket, and head out toward the Sandskogen parking lot.",
      source: "Skåne Police · Witness Interview",
    },
    "exhibit-klientnota": {
      title: "Document Photo · Balance Sheet from Österlen Konst & Proveniens AB",
      summary: "Handwritten margin notes from Margareta's audit of the client escrow account.",
      body: "Inside Margareta's office binder, investigators found a copy of the auction house's client escrow statement where she had circled an unexplained shortfall.",
      photo: {
        alt: "Accounting ledger and notebook on a desk with a red circle around a large shortfall",
        hiddenClues: {
          "clue-belopp-320000": "Red-circled shortfall in the client escrow account: 320,000 SEK missing",
        },
      },
    },
    "bankutdrag-klientmedel": {
      title: "Bank Statement · Österlen Konst & Proveniens AB",
      summary: "320,000 SEK in advance client escrow funds for 'Dusk at Kåseberga' were wired to Martin's private debt account.",
      body: "Bank records show an overseas buyer wired 320,000 SEK as a May deposit toward a share in the painting. Martin Engström transferred the entire sum in two installments (180,000 SEK and 140,000 SEK) to cover urgent personal stock losses — and commissioned a copy so he could sell the piece twice.",
      table: {
        headers: ["Date", "Entry", "Amount", "Recipient"],
        rows: [
          ["2026-05-14", "Client deposit Kåseberga", "+320,000 SEK", "Österlen Konst Escrow Account"],
          ["2026-05-19", "Transfer I (private debt)", "−180,000 SEK", "Martin Engström personal"],
          ["2026-06-08", "Transfer II (private debt)", "−140,000 SEK", "Martin Engström personal"],
          ["BALANCE", "Embezzled client funds", "320,000 SEK", "Entire deposit gone"],
        ],
      },
    },
    "hyresavtal-sjobod": {
      title: "Lease Agreement · Boathouse #08 at Ystad Marina",
      summary: "Bengt-Olof Ahlgren leased boathouse #08 starting May 1 to Martin Engström as 'temporary art storage.'",
      body: "Signed seasonal lease between Bengt-Olof Ahlgren and Martin Engström for boathouse #08 in the west row at Ystad marina (3.5 km west of Sandskogen). Only Martin has the key and padlock code for the summer.",
      source: "Ystad Marina · Lease Registry",
    },
    "samtalslista-margareta": {
      title: "Call Log · Margareta's Final Call at 21:31",
      summary: "Margareta called Martin Engström at 21:31 (2 min 14 sec) — right after discovering the forgery.",
      body: "Carrier records show Margareta called Martin at 21:31. His phone connected to the Ystad Sandskog cell tower — proving Martin had never left Sandskogen at 21:20!",
      source: "Carrier Log · Skåne Police",
    },
    "kvitto-kopia": {
      title: "Delivery Slip · Custom Canvas from Malmö Studio",
      summary: "Martin Engström picked up a 65×90 cm oil painting ('coastal study copy') in June.",
      body: "A pickup receipt inside Martin's briefcase confirms he commissioned an exact 65×90 cm copy containing modern titanium white in the sky five weeks before the preview.",
    },
    "labb-linne-request": {
      title: "Forensic Finding · Light-Beige Linen Fibers & Cobalt-Blue Paint",
      summary: "Linen fibers recovered from the wound edge and studio doorframe — ready for lab analysis.",
      body: "Technicians recovered light-beige linen fibers and smudges of cobalt-blue oil paint by the worktable. Submit to NFC for comparison against suspects' preview attire.",
      lab: {
        pendingText: "NFC is analyzing linen fibers and oil paint (ready after 1 new clue)...",
      },
    },
    "labbsvar-linne": {
      title: "NFC Lab Report · Linen Fibers & Cobalt-Blue Oil Paint",
      summary: "Complete match to Martin Engström's light-beige linen jacket and the oil paint on the studio table.",
      body: "NFC confirms that the linen fibers recovered by Margareta's body match the exact weave and color tone of Martin Engström's light-beige jacket from the preview.",
      stamp: "NFC MATCH",
      source: "National Forensic Center (NFC)",
    },
    "photo-tallstigen": {
      title: "Track Photo · Pine Trail from Studio to Parking Lot",
      summary: "Fresh shoe prints in the sand and a dropped brass key tag by the pine roots.",
      body: "Along the pine trail between the studio side door and the gravel lot in Ystad Sandskog, investigators found a clear trail of dress-shoe prints and a dropped brass key tag stamped with a number.",
      photo: {
        alt: "Sandy forest trail through pine woods at dusk with fresh footprints and a dropped brass tag on the ground",
        hiddenClues: {
          "clue-sjobod-08": "Dropped brass tag from Ystad marina stamped with number #08",
        },
      },
    },
    "photo-kustvagen-cctv": {
      title: "Traffic Camera · Highway 9 at Nybroån (East of Sandskogen)",
      summary: "Martin Engström's dark green sedan drives east toward Kåseberga only at 22:03 — 43 minutes after his claimed departure.",
      body: "The Swedish Transport Administration camera at Nybroån bridge along Highway 9 (just east of Ystads Sandskog) captured all vehicles heading east toward Kåseberga, Sandhammaren, and Simrishamn.",
      photo: {
        alt: "Dusk traffic camera image on a coastal highway showing a dark green sedan driving east",
        hiddenClues: {
          "clue-cctv-2203": "Martin's dark green car passes Nybroån eastbound at 22:03 — impossible to be in Simrishamn at 22:02",
        },
      },
    },
    "mastlogg-ystad": {
      title: "Cell Tower Log · Sandskogen, Ystad Marina & Kåseberga",
      summary: "Martin's phone is in Ystad Sandskog from 21:20 to 21:52, at Ystad marina at 21:57, and reaches Kåseberga only at 22:24.",
      body: "Carrier cell tower logs for Martin Engström's phone shatter his entire timeline along Österlen.",
      table: {
        headers: ["Time", "Cell Tower", "Notes"],
        rows: [
          ["21:18–21:52", "Ystad Sandskog East", "Remains by the art pavilion throughout the assault"],
          ["21:57–21:59", "Ystad Marina / Harbor", "Brief stop at the west boathouse row (3.5 km west)"],
          ["22:03", "Nybroån / Highway 9 East", "Passes eastbound toward Kåseberga"],
          ["22:24", "Kåseberga / Ales stenar", "18 km east of Ystad — 21 min after Nybroån"],
          ["22:45", "Simrishamn Center", "Arrives in Simrishamn 43 minutes later than claimed"],
        ],
      },
    },
    "vittne-kaseberga": {
      title: "Witness Statement · Night Baker at Kåseberga Kustkafé",
      summary: "Saw Martin Engström's dark green car slow briefly at Kåseberga harbor hill at 22:24.",
      body: "While unloading flour sacks at Kåseberga Kustkafé at 22:24, the night baker saw Martin Engström's familiar dark green sedan speed east toward Sandhammaren and Simrishamn — 22 minutes after Martin claimed to be home.",
      source: "Skåne Police · Witness Interview",
    },
    "beslag-sjobod-08": {
      title: "Seizure Report · Boathouse #08, Ystad Marina",
      summary: "Inside boathouse #08 police recovered the original 'Dusk at Kåseberga,' the bronze statuette, key fob #06, and the linen jacket.",
      body: "During a search of boathouse #08 at 23:40, police recovered the original canvas 'Dusk at Kåseberga' rolled inside a cardboard tube, the studio's 2.4 kg bronze statuette with cobalt-blue paint and bloodstains, Oskar's missing key fob #06, and Martin Engström's light-beige linen jacket.",
      stamp: "SEIZURE #08",
      source: "Skåne Police · Seizure Report",
    },
    "labb-brons-request": {
      title: "Lab Request · Bronze Statuette from Boathouse #08",
      summary: "Request DNA and fingerprint analysis on the 2.4 kg bronze statuette.",
      body: "The statuette's cast base shows blood traces, cobalt-blue oil paint, and a partial thumbprint. Submit the item for rush analysis.",
      lab: {
        pendingText: "NFC is analyzing blood traces and thumbprint on the bronze statuette...",
      },
    },
    "labbsvar-brons": {
      title: "NFC Lab Report · Bronze Statuette",
      summary: "Margareta Sjöholm's DNA on the base; Martin Engström's thumbprint in cobalt-blue oil paint on the stem.",
      body: "NFC confirms the bloodstains belong to Margareta Sjöholm (> 99.99%) and that the cobalt-blue oil paint on the statuette and on the linen jacket cuff came from the same jar in the studio. The thumbprint belongs to Martin Engström.",
      stamp: "CONFIRMED MATCH",
      source: "National Forensic Center (NFC)",
    },
    "hamnkamera-marina": {
      title: "Harbor Camera · Ystad Marina at 21:57",
      summary: "A dark green sedan stops at the west boathouse row at 21:57; the driver carries a cardboard tube into boathouse #08.",
      body: "Ystad marina's barrier camera recorded a dark green sedan at 21:57. The driver unlocks boathouse #08 with a key, carries inside a 90 cm cardboard tube and a tote bag, and speeds back out toward Highway 9 at 21:59.",
      source: "Ystad Marina · CCTV",
    },
    "tidtabell-vag9": {
      title: "Drive-Time Analysis · Coastal Road (Highway 9)",
      summary: "Driving time from Ystad marina via Nybroån (22:03) and Kåseberga (22:24) to Simrishamn (22:45) matches to the minute.",
      body: "Ystad marina → Nybroån: 4 min · Nybroån → Kåseberga (18 km): 21 min · Kåseberga → Simrishamn (22 km): 21 min. Total 42 minutes from Sandskogen — completely incompatible with Martin's claimed 22:02 arrival.",
      source: "Skåne Police · Traffic Analysis",
    },
    "sammanfattning-tidslinje-ystad": {
      title: "Investigator's Reconstruction · 21:19–22:45",
      summary: "The complete sequence from the key-fob theft to the arrival in Simrishamn.",
      body: "21:19 Martin takes fob #06 from the sideboard · 21:31 Margareta calls him about the forgery · 21:41 Martin enters through the side door · 21:46 the assault · 21:51 leaves the studio with the original canvas · 21:57 hides the canvas, bronze statuette, and jacket in boathouse #08 at Ystad marina · 22:03 passes Nybroån · 22:24 spotted at Kåseberga · 22:45 reaches Simrishamn.",
      source: "Skåne Police · Case Command",
    },
  },
  testimonies: {
    "test-oskar-alibi": {
      title: "Oskar Malmqvist cleared — refueled at Ingelstorp at 21:48",
      body: "Oskar's 21:48 fuel receipt 22 km east clears him completely. He recalls leaving key fob #06 on the serving sideboard at 21:15 — right where Martin Engström stood minutes later.",
    },
    "test-louise-alibi": {
      title: "Louise Ekstrand cleared — verified at Badhotellet Tallbacken",
      body: "Louise is cleared by the 21:52 hotel tab and two witnesses. She remembers Margareta asking earlier in the evening about client escrow funds at Österlen Konst & Proveniens AB.",
    },
    "test-bengt-sjobod": {
      title: "Bengt-Olof Ahlgren cleared — identifies tenant of boathouse #08",
      body: "Bengt-Olof's 21:35–22:00 phone call confirms his alibi. He hands over the lease showing Martin Engström rents boathouse #08 at Ystad marina as private art storage.",
    },
    "test-martin-klientmedel": {
      title: "Martin Engström pressed over 320,000 SEK in client funds",
      body: "Confronted with the 320,000 SEK bank statement and the delivery slip for the Malmö study copy, Martin falls silent and denies everything without explaining where the deposit went.",
    },
    "test-martin-kustvagen": {
      title: "Martin Engström's Simrishamn alibi shattered",
      body: "The 22:03 Nybroån traffic camera, the 21:57 Ystad marina cell log, and the 22:24 Kåseberga witness demolish Martin's claim that he left Sandskogen at 21:20.",
    },
  },
  interrogations: {
    "int-oskar": {
      success: "Oskar is cleared by the 21:48 Ingelstorp fuel receipt — and the witness by the sideboard steps forward!",
    },
    "int-louise": {
      success: "Louise's alibi at Badhotellet Tallbacken is confirmed, and she points toward the client-funds audit.",
    },
    "int-bengt": {
      success: "Bengt-Olof is cleared, and the lease ties Martin Engström directly to boathouse #08 at Ystad marina.",
    },
    "int-martin-klient": {
      success: "Martin cannot explain away the 320,000 SEK in missing client funds or the commissioned copy — the motive is locked in!",
    },
    "int-martin-kust": {
      success: "The Coastal Road alibi collapses — Nybroån at 22:03 and the cell log open the way for a search of boathouse #08!",
    },
  },
  timeline: {
    "tl-bricka-06": {
      title: "Key fob #06 taken from sideboard",
      detail: "Catering staff see Martin Engström slip a blue fob into his inner pocket.",
    },
    "tl-samtal-2131": {
      title: "Margareta calls Martin about the forgery",
      detail: "The call connects via Sandskogen's tower — Martin never left for Simrishamn.",
    },
    "tl-in-atelje": {
      title: "Side door opened with fob #06",
      detail: "The studio alarm logs entry from the pine trail.",
    },
    "tl-overfall": {
      title: "Assault in the conservation studio",
      detail: "The pocket watch shatters and the table sensor registers a heavy impact.",
    },
    "tl-motiv-320": {
      title: "320,000 SEK in embezzled client funds",
      detail: "Martin wires the deposit to personal debts and commissions a copy in Malmö.",
    },
    "tl-hyra-bod": {
      title: "Stop at boathouse #08, Ystad marina",
      detail: "The original painting, bronze statuette, and linen jacket are hidden in boathouse #08.",
    },
    "tl-flykt-vag9": {
      title: "Traffic camera at Nybroån (Highway 9)",
      detail: "Martin's car drives east past Kåseberga (22:24) and reaches Simrishamn only at 22:45.",
    },
    "tl-beslag": {
      title: "Search of boathouse #08",
      detail: "Police recover the original canvas 'Dusk at Kåseberga' and the murder weapon.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Studio in Sandskogen",
      prompt: "At what exact time did the assault occur inside the conservation studio? Enter the timestamp you can prove.",
      placeholder: "Time (e.g. 21:30)",
      answers: ["21:46", "2146", "21.46"],
      hints: [
        "Compare the alarm log's vibration alert with the studio crime scene photo.",
        "Zoom in at the bottom left of the studio photo — Margareta's shattered brass pocket watch shows the exact minute.",
        "Both the shattered pocket watch and the tabletop sensor confirm exactly 21:46.",
      ],
      stageHints: [
        { focusLabel: "Crime scene & alarm log", text: "Compare the pavilion alarm log with the crime scene photo from the conservation studio." },
        { focusLabel: "Shattered pocket watch", text: "Inspect the floor at the bottom left of the studio photo — Margareta's shattered pocket watch lies there." },
        { focusLabel: "Exact timestamp", text: "The assault happened at 21:46." },
      ],
      introAudioTranscript:
        "Case File eight. Stage one. The studio in Sandskogen. On a warm summer night in Ystads Sandskog, curator Margareta Sjöholm is found lifeless after the preview — the nineteenth-century painting Dusk at Kåseberga has been swapped for a fresh forgery. Examine the crime scene photo, the alarm log, and the pocket watch on the floor to determine the exact minute of the assault.",
      englishIntroAudioUrl: "/audio/en/ystad/intro-etapp-1.mp3",
      success: "21:46 confirmed — now examine the key fob that unlocked the side door from the pine trail five minutes earlier.",
    },
    "etapp-2": {
      title: "Stage 2 · The Conservator's Key Fob",
      prompt: "What was the number of the key fob that unlocked the studio side door from the pine trail at 21:41?",
      placeholder: "Fob number (e.g. 06)",
      answers: ["6", "06", "#6", "#06", "fob 6", "fob 06", "key fob 6", "key fob 06"],
      hints: [
        "Check Oskar Malmqvist's fuel receipt at Ingelstorp at 21:48 and compare it with the key-fob registry.",
        "Inspect the forensic photo from the analysis table and sideboard to mark the missing key fob and titanium white.",
        "The side door was unlocked at 21:41 with key fob #06.",
      ],
      stageHints: [
        { focusLabel: "Oskar's alibi", text: "Question Oskar Malmqvist using the Ingelstorp fuel receipt and the key-fob registry." },
        { focusLabel: "Forensic pigment photo", text: "Mark the dust trace left by the stolen key fob on the forensic photo." },
        { focusLabel: "Fob number", text: "Key fob #06 was used at 21:41 — enter 06." },
      ],
      introAudioTranscript:
        "Stage two. The conservator's key fob. At twenty-one forty-one, the side door facing the pine trail was unlocked electronically. Verify the alibis from Badhotellet Tallbacken, Ystad Stortorget, Ystad marina, and Highway nine toward Simrishamn, and determine which key fob was used.",
      englishIntroAudioUrl: "/audio/en/ystad/intro-etapp-2.mp3",
      success: "Key fob #06 confirmed — now investigate why Margareta intended to cancel tomorrow's auction.",
    },
    "etapp-3": {
      title: "Stage 3 · The Missing Client Funds",
      prompt: "How much in client escrow funds (in SEK) was missing from Österlen Konst & Proveniens AB?",
      placeholder: "Amount in SEK (e.g. 100 000)",
      answers: ["320 000", "320000", "320,000", "320 000 sek", "320000 sek", "320,000 sek", "320 000 kr", "320000 kr"],
      hints: [
        "Compare the bank statement with the commissioned copy from Malmö and confront Martin in questioning.",
        "Look at the red-circled figure on the balance sheet (180,000 + 140,000 SEK).",
        "In total, exactly 320,000 SEK in client escrow funds had been embezzled.",
      ],
      stageHints: [
        { focusLabel: "Client funds", text: "Confront Martin Engström with the bank statement and the Malmö delivery slip." },
        { focusLabel: "Balance sheet", text: "Mark the red-circled shortfall on the document photo of the balance sheet." },
        { focusLabel: "Exact amount", text: "A total of 320,000 SEK in client funds was embezzled." },
      ],
      introAudioTranscript:
        "Stage three. The missing client funds. Behind the forged painting lies an urgent financial hole at the auction house. Review the balance sheet, the bank statement, and the Malmö delivery slip to establish exactly how much was embezzled.",
      englishIntroAudioUrl: "/audio/en/ystad/intro-etapp-3.mp3",
      success: "320,000 SEK in embezzled client funds proven — now follow the getaway toward Ystad marina and Coastal Road.",
    },
    "etapp-4": {
      title: "Stage 4 · The Trail to Ystad Marina & Coastal Road",
      prompt: "In which numbered boathouse at Ystad marina were the original painting 'Dusk at Kåseberga' and the murder weapon found?",
      placeholder: "Boathouse number (e.g. 08)",
      answers: ["8", "08", "#8", "#08", "boathouse 8", "boathouse 08", "boathouse #08", "shed 8", "shed 08"],
      hints: [
        "Confront Martin with the 22:03 Nybroån traffic camera, the cell log, and the 22:24 Kåseberga witness.",
        "Inspect the dropped brass tag on the pine-trail photo and await NFC's report on the bronze statuette.",
        "The original canvas, bronze statuette, and linen jacket were seized in boathouse #08 at Ystad marina.",
      ],
      stageHints: [
        { focusLabel: "Coastal Road alibi", text: "Question Martin about his Simrishamn alibi using the Nybroån camera, cell log, and Kåseberga witness." },
        { focusLabel: "Brass key tag", text: "Zoom in on the dropped brass tag along the pine trail to read the boathouse number." },
        { focusLabel: "Boathouse number", text: "The original painting was found in boathouse #08 — enter 08." },
      ],
      introAudioTranscript:
        "Stage four. The trail to Ystad marina and Coastal Road. At twenty-one fifty-one the killer slips out onto the pine trail with the original canvas rolled under one arm, yet the traffic camera at Nybroån doesn't catch the car until twenty-two oh-three. Follow the footprints in the sand, break the Simrishamn alibi, and find where the painting was hidden.",
      englishIntroAudioUrl: "/audio/en/ystad/intro-etapp-4.mp3",
      success: "Boathouse #08 and the NFC report on the bronze statuette lock the entire chain — time for the final accusation!",
    },
    "etapp-5": {
      title: "Stage 5 · The Accusation — The Secret of Ystad Sandskog",
      prompt: "Name the culprit, motive, murder weapon, crime scene, time window, and decisive evidence in your final accusation.",
      hints: [
        "Choose the art dealer missing 320,000 SEK in client funds who was caught at Nybroån at 22:03.",
        "Combine key fob #06, the bronze statuette (2.4 kg), and the seizure in boathouse #08.",
        "Accuse Martin Engström for the 21:46 assault in the conservation studio with the bronze statuette to cover up the forgery and 320,000 SEK in embezzled client funds.",
      ],
      stageHints: [
        { focusLabel: "Culprit", text: "Who rented boathouse #08, wore a light-beige linen jacket, and passed Nybroån at 22:03?" },
        { focusLabel: "Weapon & evidence", text: "Point to the bronze statuette, boathouse #08, Nybroån at 22:03, and the 320,000 SEK." },
        { focusLabel: "Complete accusation", text: "Martin Engström · 320,000 SEK in client funds & forged painting · bronze statuette · studio in Ystad Sandskog · 21:46." },
      ],
      introAudioTranscript:
        "Stage five. Final accusation. The timestamp twenty-one forty-six, key fob six, the three hundred twenty thousand kronor motive, and the seizure in boathouse eight at Ystad marina all point the same way. Present your full case against the killer.",
      englishIntroAudioUrl: "/audio/en/ystad/intro-etapp-5.mp3",
      success: "The prosecution holds at every link — The Secret of Ystad Sandskog is solved!",
    },
  },
  solution: {
    brokenAlibi:
      "Claimed he drove from Sandskogen at 21:20 and reached Simrishamn at 22:02 — yet the Nybroån camera caught him only at 22:03 and the night baker in Kåseberga saw him at 22:24.",
    motive:
      "Cover up embezzling 320,000 SEK in client funds and swapping 'Dusk at Kåseberga' for a copy painted with modern titanium white before Margareta halted the auction.",
    decisive:
      "Key fob #06 at 21:41, Nybroån camera at 22:03, Ystad marina cell log at 21:57, NFC match on the linen jacket & bronze statuette, and the seizure in boathouse #08.",
    summary:
      "Martin Engström stole Oskar's key fob #06 at 21:19, struck down Margareta Sjöholm with the studio's 2.4 kg bronze statuette at 21:46, hid the original painting and weapon in boathouse #08 at Ystad marina at 21:57, and drove east along Highway 9 toward Kåseberga only at 22:03.",
    reveal: [
      "Martin Engström had embezzled 320,000 SEK in client funds from Österlen Konst & Proveniens AB and commissioned a copy of 'Dusk at Kåseberga' in Malmö so he could sell the piece twice.",
      "At 21:24 Margareta detected modern titanium white in the copy and called Martin at 21:31 — a call that proved he was still in Ystad Sandskog.",
      "Using Oskar's key fob #06, stolen from the sideboard at 21:19, he unlocked the studio side door at 21:41 and struck Margareta down with the 2.4 kg bronze statuette at 21:46.",
      "At 21:57 he hid the original canvas, bronze statuette, key fob, and his paint-smudged linen jacket in his rented boathouse #08 at Ystad marina, passed Nybroån at 22:03, Kåseberga at 22:24, and reached Simrishamn only at 22:45.",
      "The traffic camera, harbor camera, cell tower log, NFC match, and the boathouse #08 seizure bind him completely.",
    ],
    motives: {
      "motive-martin-320000": "Cover up 320,000 SEK in embezzled client funds and the forged painting before the auction was canceled",
      "motive-louise-forsakring": "Avoid higher insurance premiums at Sandskogens Konstpaviljong",
      "motive-sofia-bud": "Force a lower price on the painting for Galleri Södra Kusten",
      "motive-bengt-samling": "Reunite the painting with its companion piece in a private collection",
    },
    decisiveOptions: {
      "decisive-ystad-tech": "Key fob #06 at 21:41, Nybroån camera 22:03, marina cell log 21:57, linen fibers/bronze statuette & boathouse #08 seizure",
      "decisive-oskar-bricka": "Key fob #06 was registered to conservator Oskar Malmqvist",
      "decisive-louise-gral": "Louise Ekstrand had argued with Margareta over the insurance valuation",
      "decisive-sofia-bud": "Sofia Lundgren had placed the highest advance bid",
    },
    prosecution: {
      culprit: ["martin", "martin engström", "engström", "engstrom"],
      motive: ["320 000", "320000", "320,000", "client", "escrow", "embezzl", "forgery", "copy", "titanium"],
      weapon: ["bronze statuette", "statuette", "bronze", "cast base", "sculpture"],
      scene: ["studio", "conservation studio", "sandskog", "konstpaviljong", "pavilion", "ystad"],
      window: ["21:46", "2146", "21.46", "21:41", "21:51"],
    },
    resolution: {
      introText:
        "Summer night over Ystads Sandskog fades toward dawn, and every link along Coastal Road from Ystad marina to Simrishamn is now clear. Your accusation is reviewed point by point.",
      culprit: {
        correctLabel: "Martin Engström",
        explanation:
          "The art dealer was spotted by catering staff at the sideboard at 21:19, leased boathouse #08 at Ystad marina, and had his alibi along Highway 9 completely demolished.",
      },
      motive: {
        correctLabel: "320,000 SEK in embezzled client funds & forged painting",
        explanation:
          "Martin wired 320,000 SEK from the client escrow account to cover personal debts and commissioned a copy using modern titanium white — a fraud Margareta had just exposed.",
      },
      weapon: {
        correctLabel: "Bronze statuette / cast base (2.4 kg)",
        explanation:
          "The studio's 2.4 kg bronze statuette carried Margareta's DNA, cobalt-blue oil paint from the worktable, and Martin Engström's thumbprint.",
      },
      scene: {
        correctLabel: "Conservation Studio at Sandskogens Konstpaviljong",
        explanation:
          "The assault took place inside the locked studio off the pine trail in Ystads Sandskog after the side door was opened with Oskar's stolen key fob #06.",
      },
      window: {
        correctLabel: "21:46 (inside 21:41–21:51)",
        explanation:
          "The side door logged entry at 21:41, Margareta's shattered pocket watch and the tabletop sensor locked the strike to exactly 21:46, and the door closed at 21:51.",
      },
      evidence: {
        correctLabel: "22:03 Nybroån camera, cell log, Kåseberga 22:24 & boathouse #08",
        explanation:
          "The 22:03 Nybroån traffic camera and the 22:24 Kåseberga witness shattered the Simrishamn alibi, while boathouse #08 at Ystad marina held the original canvas, the weapon, and the linen jacket.",
      },
      epilogue:
        "Faced with NFC's match on the bronze statuette and the rolled original canvas in boathouse #08, Martin Engström confessed to the entire scheme. Later that summer, the authentic 19th-century work 'Dusk at Kåseberga' was hung once more at Sandskogens Konstpaviljong — in memory of Margareta Sjöholm's sharp eye.",
      audioTranscript:
        "The investigation in Ystads Sandskog is closed. When the summer preview ended, art dealer Martin Engström believed the forty-kilometer coastal highway to Simrishamn would give him a flawless alibi. Yet Margareta Sjöholm had just uncovered modern titanium white in the canvas hanging in the hall — a copy Martin commissioned to hide that he had embezzled three hundred twenty thousand kronor in client funds. At twenty-one thirty-one Margareta called to cancel the auction, proving Martin was still right there in Sandskogen. Using the conservator's key fob number six, which he had taken from the sideboard at twenty-one nineteen, he unlocked the side door off the pine trail at twenty-one forty-one and struck Margareta down at twenty-one forty-six with the studio's bronze statuette. At twenty-one fifty-seven he hid the original painting Dusk at Kåseberga, the bronze statuette, and his paint-stained linen jacket in boathouse eight at Ystad marina, passed the Nybroån traffic camera only at twenty-two oh-three, and was spotted in Kåseberga at twenty-two twenty-four. With the cell tower log, the coastal highway camera, NFC's lab matches, and the seizure in boathouse eight, Martin Engström is tied to the crime beyond doubt.",
      englishAudioUrl: "/audio/en/ystad/ystad-upplosning.mp3",
    },
  },
  map: {
    regionLabel: "Ystad Sandskog & Österlen · Skåne",
    waterLabels: ["BALTIC SEA · SOUTH COAST"],
    locations: {
      konstpaviljongen: {
        label: "Sandskogens Konstpaviljong",
        sublabel: "Crime scene · Ystad Sandskog",
      },
      tallbacken: {
        label: "Badhotellet Tallbacken",
        sublabel: "400 m · 5 min walk",
      },
      "ystad-stortorget": {
        label: "Ystad Stortorget",
        sublabel: "3 km west · 5 min drive",
      },
      "ystad-marina": {
        label: "Ystad Marina · Boathouse #08",
        sublabel: "3.5 km · police search",
      },
      "kustvagen-cctv": {
        label: "Traffic Camera · Coastal Road (Hwy 9)",
        sublabel: "Vehicle passing at dusk",
      },
      "mast-ystad": {
        label: "Cell Tower · Ystad Sandskog",
        sublabel: "Base-station log",
      },
      kaseberga: {
        label: "Kåseberga / Ales stenar",
        sublabel: "18 km · 21 min drive",
      },
      simrishamn: {
        label: "Simrishamn (Highway 9)",
        sublabel: "40 km · 42–45 min drive",
      },
    },
    routes: {
      "r-pav-hotell": { distanceLabel: "400 m", timeLabel: "5 min walk" },
      "r-pav-ystad": { distanceLabel: "3 km", timeLabel: "5 min drive" },
      "r-pav-marina": { distanceLabel: "3.5 km", timeLabel: "6 min drive" },
      "r-ystad-kaseberga": { distanceLabel: "18 km Hwy 9", timeLabel: "21 min drive" },
      "r-kaseberga-simris": { distanceLabel: "40 km total", timeLabel: "42–45 min drive" },
    },
  },
};
