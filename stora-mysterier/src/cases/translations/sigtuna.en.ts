import type { CaseTranslation } from "../localize";

export const sigtunaEn: CaseTranslation = {
  caseId: "sigtuna-malaren",
  locale: "en",
  title: "Midsummer Night in Sigtuna",
  subtitle: "A forged land parcel, a silenced ship's bell, and an impossible drive toward Arlanda",
  location: "Strandudden Manor, Sigtunafjärden · Sigtuna, Uppland",
  duration: "75–105 min",
  intro:
    "On a bright Midsummer night along Sigtunafjärden on Lake Mälaren, five guests gather for a private dinner and management handover at Strandudden Manor, a stone's throw west of Sigtuna Harbor. At 23:20, heritage philanthropist and estate executor Birgitta Ekström (69) is found dead inside the locked Boathouse Pavilion at the end of the dock. The heavy cast-brass ship's bell is missing from the pavilion's entry beam, and inside the manor safe, the Mälarkronan Foundation's historic silver replica Sigtunakronan has been swapped for a pewter copy. All five guests claim they had already left the point — on foot down Stora gatan toward St. Mary's Church, by car toward Märsta and Arlanda, on the road to Knivsta, inside the manor kitchen, or heading north toward Uppsala.",
  victim: "Birgitta Ekström (69), heritage philanthropist & executor for the Mälarkronan Foundation",
  disclaimer:
    "All people, foundations, manors, law and construction firms, boats, boathouses, and artifacts in this case are entirely fictional. Only the geography around Sigtuna, Stora gatan, Strandpromenaden, Sigtuna Harbor, Sigtunafjärden, Lake Mälaren, St. Olof's Ruin, St. Mary's Church (Mariakyrkan), Märsta, Arlanda, Knivsta, and Uppsala is real.",
  suspects: {
    martin: {
      role: "Real estate attorney & trustee, Uppland Egendom & Juridik AB",
      profile:
        "Runs the fictional firm Uppland Egendom & Juridik AB and has spent two years managing the finances, legal filings, land parcels, and renovation fund for the Mälarkronan Foundation's properties around Strandudden.",
      claimedAlibi:
        "Left Strandudden Manor at 22:25 by car, driving east along Route 263 past Märsta (9 km, 10 min) to Arlanda Airport (16 km, 15 min) to pick up a foreign client arriving on the 22:45 flight.",
      claims: {
        "martin-forvaltning": "The foundation's renovation fund, Parcel 4:18, and the silver replica Sigtunakronan are completely in order",
        "martin-arlanda": "Left Strandudden at 22:25 by car and drove straight to Arlanda for the 22:45 arrival",
        "martin-batskjul": "Neither took spare key tag #07 nor hid anything in any boathouse at Sigtuna Harbor",
      },
      testimonyAudio: {
        durationHint: "0:34",
        voiceDirection: "Composed, articulate, matter-of-fact American male lawyer's voice — slightly taut whenever timestamps come up.",
        transcript:
          "I excused myself from dinner at twenty-two twenty-five so I could pick up a client at Arlanda whose flight landed at twenty-two forty-five. It's sixteen kilometers away, roughly a fifteen-minute drive past Märsta, so I headed straight east. Birgitta seemed tired, sure, but calm when I said good night. The idea that money is missing from the renovation fund or that something's wrong with Parcel four eighteen makes no sense at all — I always hand over complete binders.",
        englishAudioUrl: "/audio/en/sigtuna/testimony-martin.mp3",
      },
    },
    cecilia: {
      role: "Cultural historian & board member, Mälarkronan Foundation",
      profile:
        "Close friend and fellow board member of Birgitta Ekström. Had recently proposed opening Strandudden for summer exhibitions rather than selling off waterfront lots.",
      claimedAlibi:
        "Left dinner at 22:30 and walked east along Stora gatan (approx. 700 meters, 9 minutes) home to her townhouse next to Mariakyrkan, arriving at 22:41.",
      claims: {
        "cecilia-promenad": "Walked straight along Stora gatan home to Mariakyrkan between 22:30 and 22:41",
      },
      testimonyAudio: {
        durationHint: "0:30",
        voiceDirection: "Warm, thoughtful, noticeably shaken American female voice.",
        transcript:
          "I left at ten-thirty, twenty-two thirty, in that bright Midsummer twilight. It's only seven hundred meters along Stora gatan back to my house by Mariakyrkan, and my neighbor waved to me as I unlocked my front door at twenty-two forty-one. During dessert, Birgitta whispered that she'd received new papers from the land registry and wanted to talk first thing tomorrow — I never dreamed she was in danger.",
        englishAudioUrl: "/audio/en/sigtuna/testimony-cecilia.mp3",
      },
    },
    viktor: {
      role: "Contractor & developer, Mälardalen Trä & Brygga AB",
      profile:
        "Runs the fictional construction firm Mälardalen Trä & Brygga AB and submitted a spring bid to develop waterfront Parcel 4:18 after Martin Lindholm told him the subdivision had been approved.",
      claimedAlibi:
        "Left Strandudden at 22:20 in his van and drove 16 km north to Knivsta (approx. 17 min) to refuel and meet his lumber supplier.",
      claims: {
        "viktor-knivsta": "Drove to Knivsta at 22:20 and refueled there as early as 22:44",
      },
      testimonyAudio: {
        durationHint: "0:31",
        voiceDirection: "Blunt, slightly irritated, yet candid American male voice.",
        transcript:
          "Yeah, I was ticked off during the appetizer because Birgitta suddenly pulled the plug on our dock project on Parcel four eighteen. Still, I walked out at twenty-two twenty and drove sixteen kilometers straight up to Knivsta. I've got the gas station receipt from there at twenty-two forty-four. If the papers Martin showed me this spring were forged, then I got played just as hard as Birgitta.",
        englishAudioUrl: "/audio/en/sigtuna/testimony-viktor.mp3",
      },
    },
    hanna: {
      role: "Archivist & exhibition assistant, Strandudden Manor",
      profile:
        "Handles tours, archive binders, and key protocols at Strandudden Manor. Helped Birgitta Ekström pull older property files the week before Midsummer.",
      claimedAlibi:
        "Locked the archive wing at 22:25 and took a brief walk toward St. Olof's Ruin before re-entering through the manor's kitchen entrance at 22:45.",
      claims: {
        "hanna-nyckelskap": "Always locked the main hall key cabinet properly and has no idea who took spare key tag #07",
      },
      testimonyAudio: {
        durationHint: "0:29",
        voiceDirection: "Young, nervous, cooperative American female voice with a slight hesitation on the key routine.",
        transcript:
          "I locked up the archive wing around twenty-two twenty-five and stepped out for a quick breath of air up toward Saint Olof's Ruin — it's only three hundred meters up from the street. At twenty-two forty-five I went back in through the kitchen door and armed the night alarm in the kitchen hallway. I never touched the key cabinet in the main hall after dinner — well, at least I'm pretty sure I turned the key.",
        englishAudioUrl: "/audio/en/sigtuna/testimony-hanna.mp3",
      },
    },
    goran: {
      role: "Retired sea captain & volunteer dock steward at Strandudden",
      profile:
        "Retired merchant captain who tends docks, buoys, and moorings for the Mälarkronan Foundation. Knows every boathouse along Strandpromenaden and Sigtuna Harbor.",
      claimedAlibi:
        "Left the manor at 22:15 and drove the 32 kilometers north to Uppsala (approx. 33 min) to stay overnight at his sister's place.",
      claims: {
        "goran-uppsala": "Drove north toward Uppsala as early as 22:15 and saw nothing at Sigtuna Harbor that evening",
      },
      testimonyAudio: {
        durationHint: "0:30",
        voiceDirection: "Steady, weathered, terse older American male voice with a hint of hesitation.",
        transcript:
          "I thanked them for the herring and turned in early, twenty-two fifteen, figuring I'd make the thirty-two-kilometer drive up to Uppsala while the sky was still light. Usually takes just over half an hour. That ship's bell on the boathouse beam was hanging solid when I walked past before dinner — two kilos of cast brass doesn't just fall down on its own.",
        englishAudioUrl: "/audio/en/sigtuna/testimony-goran.mp3",
      },
    },
  },
  evidence: {
    "brottsplats-bathus": {
      title: "Crime Scene Report · The Boathouse Pavilion, Strandudden",
      stamp: "UPPLAND POLICE",
      source: "Crime Scene Investigator · Sigtuna · Midsummer Eve 23:35",
      summary:
        "Birgitta Ekström found dead inside the locked Boathouse Pavilion at 23:20. The ship's bell (2.0 kg brass) is missing from its beam hook, the desk clock is knocked over, and a strip of green canvas lies on the floor.",
      body:
        "At 23:20, the manor's evening steward discovers Birgitta Ekström lifeless beside the oak table inside the Boathouse Pavilion at the far end of Strandudden's wooden dock. The door was locked with no pry marks. On the oak table lie an overturned antique brass desk clock and a half-finished extract on Parcel 4:18. High on the entry beam hangs an empty wrought-iron hook where the pavilion's 2.0 kg cast-brass ship's bell normally hangs. On the plank floor to the right lies a torn triangular strip of dark-green waxed boat canvas.",
      audioCaption: "Narrated crime scene report · Boathouse Pavilion (0:36)",
      transcript:
        "Crime scene report, the Boathouse Pavilion, Strandudden Manor, Sigtuna. At twenty-three twenty on Midsummer Eve, Birgitta Ekström was found lifeless beside the oak table. The entry door facing the dock was locked on the electronic keypad with no sign of forced entry. The two-kilogram cast-brass ship's bell is missing from its wrought-iron hook on the entry beam. A heavy desk clock was knocked over during the assault, and a torn strip of dark-green waxed boat canvas was recovered from the plank floor.",
      englishAudioUrl: "/audio/en/sigtuna/report-brottsplats.mp3",
    },
    "rattslakare-birgitta": {
      title: "Medical Examiner Report · Birgitta Ekström",
      stamp: "FORENSIC MEDICINE",
      source: "National Board of Forensic Medicine · Uppsala",
      summary:
        "Cause of death: a single heavy blow to the back of the head with a curved brass object (~2 kg). Window of death: 22:35–23:05.",
      body:
        "Preliminary autopsy shows a single massive blunt-force impact to the left rear skull. The wound pattern displays a distinctive curved rim impression matching the lip of a roughly 2.0 kg cast-brass ship's bell. Microscopic specks of waxed green textile pigment were recovered from the wound margin, indicating the weapon was wrapped prior to the strike. Estimated window of death: 22:35–23:05.",
      audioCaption: "Narrated forensic medical report (0:31)",
      transcript:
        "Preliminary forensic medical report regarding Birgitta Ekström, age sixty-nine. Cause of death is a single severe blow to the back of the head with a heavy, circular metal object weighing roughly two kilograms — fully consistent with the rim of a cast ship's bell. Microscopic traces of dark-green waxed fabric were recovered in the wound margin, indicating the object had been wrapped. Time of death is placed between twenty-two thirty-five and twenty-three oh five.",
      englishAudioUrl: "/audio/en/sigtuna/report-rattslakare.mp3",
    },
    "photo-bathus": {
      title: "Crime Scene Photo · Boathouse Pavilion in Midsummer Twilight",
      source: "Forensics · Uppland Police",
      summary:
        "Examine three details inside the Boathouse Pavilion: the overturned desk clock, the empty wrought-iron hook on the beam, and the torn green canvas.",
      body:
        "Overview photo taken immediately after police opened the Boathouse Pavilion overlooking Sigtunafjärden. Inspect the photo carefully to locate the exact timestamp, the missing weapon, and the fabric clue on the floor.",
      photo: {
        alt: "Crime scene photo inside the Boathouse Pavilion on Sigtunafjärden showing an overturned desk clock on the oak table, an empty hook on the ceiling beam, and a torn strip of dark-green boat canvas on the plank floor",
        hiddenClues: {
          "clue-bordsur-2247": "Overturned brass desk clock on the oak table — the hands stopped at exactly 22:47",
          "clue-tom-klockkrok": "Empty wrought-iron hook on the entry beam — the 2.0 kg cast-brass ship's bell is missing",
          "clue-kapellvav": "Torn triangular strip of dark-green waxed boat canvas on the plank floor",
        },
      },
    },
    "karta-sigtuna": {
      title: "Geography & Travel-Time Overview · Sigtuna & Uppland",
      source: "Investigation Map · Fact-Checked Walking & Driving Times",
      summary:
        "Exact walking and driving times around Strandudden, Stora gatan (700 m), Sigtuna Harbor (450 m), Märsta (9 km), Arlanda (16 km), Knivsta (16 km), and Uppsala (32 km).",
      body:
        "All guest alibis are tested against real-world distances and travel times from central Sigtuna and Sigtunafjärden.",
      table: {
        headers: ["Route", "Distance", "Typical Travel Time", "Notes"],
        rows: [
          ["Strandudden → Sigtuna Harbor (Strandpromenaden)", "450 m", "6–8 min walk", "Row of boathouses directly east of the harbor pier"],
          ["Strandudden → Mariakyrkan (via Stora gatan)", "700 m", "8–10 min walk", "Sweden's oldest pedestrian street through town"],
          ["Strandudden → St. Olof's Ruin / guest parking", "300 m", "3–5 min walk", "North of Stora gatan"],
          ["Sigtuna → Märsta (via Route 263)", "9 km", "10 min drive", "Toward E4 and the commuter rail station"],
          ["Sigtuna → Arlanda Airport", "16 km", "15 min drive", "Direct highway drive via Routes 263 / 273"],
          ["Sigtuna → Knivsta", "16 km", "17 min drive", "North along the county road"],
          ["Sigtuna → Central Uppsala", "32 km", "33 min drive", "North toward Uppsala"],
        ],
      },
    },
    "gastlista-midsommar": {
      title: "Guest List & Evening Schedule · Midsummer Dinner at Strandudden",
      source: "Mälarkronan Foundation · Strandudden Manor",
      summary:
        "Five guests attended dinner. Birgitta Ekström walked out toward the Boathouse Pavilion at 22:30 carrying a blue case binder under her arm.",
      body:
        "19:00 Welcome toast on the terrace overlooking Sigtunafjärden. 20:00 Midsummer dinner in the dining room (Birgitta, Martin, Cecilia, Viktor, Hanna, Göran). 22:15 Göran says good night. 22:20 Viktor leaves after a tense exchange over Parcel 4:18. 22:25 Martin and Hanna leave the parlor. 22:30 Cecilia walks home down Stora gatan; Birgitta takes her blue binder and walks alone out to the Boathouse Pavilion.",
    },
    "exhibit-sigtunakronan": {
      title: "Evidence Photo · Silver Replica Sigtunakronan (Swapped in the Safe)",
      source: "Forensics · Manor Safe, Strandudden",
      summary:
        "The ornate 19th-century silver replica inside the safe turned out to be a lighter pewter copy — the original is missing.",
      body:
        "The Mälarkronan Foundation's emblem, the Viking-inspired silver medallion Sigtunakronan (crafted in 1884, 580 grams sterling silver), was found in its velvet box inside the manor safe. A quick weighing on site revealed the piece in the box weighs only 412 grams.",
      photo: {
        alt: "Close-up of an ornate silver medallion resting in a dark-blue velvet box on an evidence table",
      },
    },
    "sms-birgitta-utkast": {
      title: "Unsent Text Draft · Birgitta Ekström's Cell Phone at 22:36",
      source: "Birgitta Ekström's phone · Saved draft",
      summary:
        "At 22:36 Birgitta drafted a text to Cecilia warning that Parcel 4:18 is forged and 680,000 SEK is missing — but never got to send it.",
      body:
        "The cell phone was found in Birgitta's jacket pocket inside the Boathouse Pavilion with a saved, unsent message addressed to fellow board member Cecilia Nordin.",
      smsThread: [
        {
          sender: "Birgitta Ekström (draft to Cecilia)",
          time: "22:36",
          text: "Cecilia, the land registry originals arrived today. Parcel 4:18 is forged and 680,000 SEK was siphoned out of the renovation fund. On top of that, the silver crown was swapped! He's coming down to the boathouse now — we have to go to the police first thing tomorrow.",
        },
      ],
    },
    "passerlogg-bryggport": {
      title: "Electronic Keypad Log · Dock Gate & Boathouse Pavilion",
      stamp: "SECURITY LOG",
      source: "Strandudden Manor · Access Control",
      summary:
        "Birgitta entered at 22:31. Spare key tag #07 unlocked the Boathouse Pavilion at 22:41 and exited at 22:50 — bracketing the 22:47 attack!",
      body:
        "The electronic lock on the Boathouse Pavilion's dock door records every swipe to the second. There are no pry marks on the door; the perpetrator used the manor's own spare tag #07.",
      table: {
        headers: ["Time", "Door", "Tag / User", "Direction"],
        rows: [
          ["22:31:08", "Boathouse Pavilion", "#01 · Birgitta Ekström", "Entry"],
          ["22:41:14", "Boathouse Pavilion", "#07 · Spare Tag (Hall Cabinet)", "Entry"],
          ["22:47:02", "Boathouse Pavilion", "Vibration sensor (oak table)", "Heavy impact"],
          ["22:50:19", "Boathouse Pavilion", "#07 · Spare Tag (Hall Cabinet)", "Exit"],
          ["23:20:04", "Boathouse Pavilion", "#02 · Evening Steward", "Entry (discovery)"],
        ],
      },
    },
    "photo-hall": {
      title: "Crime Scene Photo · Main Hall, Strandudden Manor",
      source: "Forensics · Uppland Police",
      summary:
        "Examine the open key cabinet on the left wall and the damp shoe print on the limestone floor.",
      body:
        "Photo from the main hall just inside the manor's lakeside entrance. The key cabinet stood ajar when police arrived, and a fresh track from the shoreline is visible on the pale limestone floor.",
      photo: {
        alt: "Manor hall in Midsummer twilight with an open dark key cabinet on the left wall and a damp shoe print with pine needles on the limestone floor",
        hiddenClues: {
          "clue-nyckelskap-07": "Open key cabinet — hook #07 (the Boathouse Pavilion's spare tag) hangs empty",
          "clue-skospar-barr": "Damp shoe print on the limestone floor carrying crushed pine needles and gravel from Strandpromenaden",
        },
      },
    },
    "vittne-granne-stora-gatan": {
      title: "Witness Statement · Neighbor by Mariakyrkan / Stora gatan",
      source: "Police Interview · Eastern Stora gatan, Sigtuna",
      summary:
        "The neighbor spoke with Cecilia Nordin at her front door by Mariakyrkan at 22:41 — and saw her in the kitchen window at 22:50.",
      body:
        "A retired neighbor sitting out on his porch along Stora gatan confirms that Cecilia Nordin walked up from the east at exactly 22:41 after the 700-meter walk from Strandudden. She waved, unlocked her door, and turned on the kitchen light, where the neighbor saw her making tea at 22:50.",
    },
    "kokslarm-herrgard": {
      title: "Alarm Log · Manor Kitchen Entrance",
      source: "Strandudden Manor · Perimeter Security",
      summary:
        "Hanna Berglund entered through the kitchen door at 22:45 and armed the kitchen corridor night alarm at 22:48.",
      body:
        "At 22:45:12, Hanna Berglund entered her personal code at the kitchen entrance (north side of the main house) and armed the kitchen hallway's night alarm at 22:48:05 — right as the attack took place down in the Boathouse Pavilion at 22:47.",
    },
    "labb-kapell-request": {
      title: "NFC Lab Request · Analysis of Green Waxed Canvas & Floor Trace",
      summary:
        "Send the torn green boat-canvas strip from the Boathouse Pavilion and the pine-needle/tar sample from the hall floor to NFC.",
      body:
        "The triangular strip of dark-green waxed boat canvas on the boathouse floor may tie directly to a specific boat or shed. Request rush lab analysis from NFC.",
      lab: {
        pendingText: "NFC is analyzing the wax blend, textile weave, and traces of linseed-oil pine tar...",
      },
    },
    "labb-kapell-result": {
      title: "NFC Lab Result · Green Canvas Matches Boat Cover & Linseed Tar at Sigtuna Harbor",
      stamp: "NFC REPORT READY",
      source: "National Forensic Center (NFC) · Linköping",
      summary:
        "The canvas is custom-proofed with dark-green beeswax + pine tar — identical to the canvas and tar residue along the boathouse row at Sigtuna Harbor.",
      body:
        "NFC determines that the torn triangle comes from a worn dark-green canvas duffel or boat cover treated with beeswax and traditional linseed-oil pine tar. The exact same wax pigment was found inside Birgitta Ekström's wound margin — proving the ship's bell was wrapped in the fabric during the blow. The pine needles and tar in the hall shoe print match the footpath beside the boathouses at Sigtuna Harbor.",
    },
    "vittne-hushallerska": {
      title: "Witness Statement · Manor Housekeeper on the Hall Cabinet at 22:28",
      stamp: "UNLOCKED VIA INTERROGATION",
      source: "Follow-Up Police Interview · Strandudden",
      summary:
        "The housekeeper saw Martin Lindholm standing alone at the unlocked hall key cabinet at 22:28 — three minutes after he claimed to have driven away!",
      body:
        "After Hanna admitted forgetting to lock the hall cabinet, police interviewed the manor housekeeper. She reports that at 22:28 she crossed the upstairs gallery and saw Martin Lindholm standing alone before the open key cabinet in his dark linen blazer, slipping something small into his breast pocket and hurrying out toward the lake.",
    },
    "kvitto-knivsta-bensin": {
      title: "Card Receipt · Gas Station in Knivsta at 22:44",
      source: "Automated Pump · Knivsta (16 km from Sigtuna)",
      summary:
        "Viktor Holm refueled his van in Knivsta at 22:44 (confirmed by station camera) — 16 km and a 17-minute drive from Sigtuna.",
      body:
        "Card purchase of 642 SEK diesel at 22:44 in central Knivsta, corroborated by forecourt CCTV showing Viktor Holm at the pump. It is physically impossible for him to have been inside the Boathouse Pavilion in Sigtuna three minutes later at 22:47.",
    },
    "lantmateri-skifte-418": {
      title: "Land Registry Extract · Strandudden Parcel 4:18",
      stamp: "ORIGINAL RECORD",
      source: "Real Property Registry · Sigtuna Municipality",
      summary:
        "No subdivision of Parcel 4:18 was ever approved — the document Martin Lindholm showed Viktor Holm and the board is a forgery.",
      body:
        "Official registry extract printed for Birgitta Ekström the day before Midsummer. Strandudden's southern waterfront lot (Parcel 4:18) is protected by shoreline covenants and donor restrictions. The stamped subdivision order Martin Lindholm handed the contractor does not exist anywhere in the public record.",
    },
    "ekonomi-malarkronan": {
      title: "Audit Extract · Mälarkronan Foundation Renovation Fund",
      stamp: "UNLOCKED VIA INTERROGATION",
      source: "Certified Auditor · Emergency Review",
      summary:
        "Exactly 680,000 SEK was siphoned out via three fake construction invoices to an account controlled by Uppland Egendom & Juridik AB (Martin Lindholm).",
      body:
        "Emergency account review shows Martin Lindholm approved three bogus advance invoices during the spring for 'Parcel 4:18 engineering' (240,000 SEK + 210,000 SEK + 230,000 SEK = 680,000 SEK) paid to a client escrow account that was immediately drained into his own debt-ridden firm, Uppland Egendom & Juridik AB.",
      table: {
        headers: ["Date", "Invoice Reference", "Recipient", "Amount"],
        rows: [
          ["March 14", "Project Parcel 4:18 — Phase A", "UEJ Escrow Account (M. Lindholm)", "240,000 SEK"],
          ["April 29", "Project Parcel 4:18 — Phase B", "UEJ Escrow Account (M. Lindholm)", "210,000 SEK"],
          ["June 08", "Project Parcel 4:18 — Final Draw", "UEJ Escrow Account (M. Lindholm)", "230,000 SEK"],
          ["TOTAL", "Missing from renovation fund", "Embezzled amount", "680,000 SEK"],
        ],
      },
    },
    "metallanalys-kronan": {
      title: "Brief Note · Weighing of Sigtunakronan",
      source: "Birgitta Ekström's Case Binder · Strandudden",
      summary:
        "The Sigtunakronan in the safe weighs only 412 g (pewter alloy) versus the inventory sheet's 580 g sterling silver.",
      body:
        "Birgitta had the silver replica check-weighed ahead of the summer handover. The 1884 original weighs 580 grams of sterling silver; the object sitting in the safe weighs 412 grams and lacks hallmarks. Only Birgitta and Martin knew the safe combination.",
    },
    "mejl-borgen-uppsala": {
      title: "Demand Email · Private Lender on 680,000 SEK Loan Guarantee",
      stamp: "UNLOCKED VIA INTERROGATION",
      source: "Martin Lindholm's Work Email · Printout",
      summary:
        "A private lender demanded 680,000 SEK from Martin Lindholm before Midsummer weekend — the exact sum missing from the fund.",
      body:
        "Email dated June 18 to Martin Lindholm: 'Unless the full 680,000 SEK personal guarantee plus accrued interest is settled before Midsummer Eve, this matter goes to the Enforcement Authority and the Swedish Bar Association on Monday.'",
    },
    "anteckning-birgitta": {
      title: "Handwritten Note · Birgitta's Blue Binder in the Boathouse Pavilion",
      source: "Secured on the Oak Table · Boathouse Pavilion",
      summary:
        "Birgitta jotted down '680,000 SEK gone + fake 4:18 + pewter crown — police report tomorrow 09:00' moments before she was attacked.",
      body:
        "On the top sheet of the blue binder resting on the oak table, Birgitta's crisp handwriting reads: 'Parcel 4:18 forged. 680,000 SEK funneled to M.L. Silver crown swapped for pewter copy. Confronting M. now at 22:40 — police report tomorrow at 09:00.'",
    },
    "photo-sigtunahamn": {
      title: "Harbor Camera · Strandpromenaden & Sigtuna Harbor at 23:01",
      stamp: "SURVEILLANCE CAMERA",
      source: "Sigtuna Harbor · East Pier Mast Camera · 23:01",
      summary:
        "At 23:01, the harbor camera captures a man in a dark linen blazer carrying a heavy dark-green canvas bag heading toward the boathouse row at Sigtuna Harbor!",
      body:
        "Still frame from the harbor camera at Sigtuna Harbor, 450 meters east of Strandudden along Strandpromenaden. At 23:01 — exactly 11 minutes after the 22:50 exit from the Boathouse Pavilion — a man in a dark linen blazer hurries east toward the boathouses. Inspect the three details in the image.",
      photo: {
        alt: "Surveillance still in bright Midsummer twilight from Sigtuna Harbor showing a hurrying man in a dark linen blazer carrying a heavy dark-green canvas bag past the boathouses",
        hiddenClues: {
          "clue-linnekavaj": "Hurrying man in a dark navy linen blazer — the exact jacket Martin wore at dinner",
          "clue-kapellvaska": "Heavy dark-green waxed canvas bag in his right hand — matching the torn fabric in the Boathouse Pavilion",
          "clue-batskjul": "Row of boathouses along Sigtunafjärden — the figure turns straight toward boathouse #09",
        },
      },
    },
    "anpr-ruinparkering": {
      title: "Parking Camera (ANPR) · Guest Lot at St. Olof's Ruin",
      stamp: "CAMERA LOG",
      source: "Central Sigtuna · Entry Camera at St. Olof's Ruin",
      summary:
        "Martin Lindholm's car sat parked at St. Olof's Ruin all the way until 23:18 — he never drove toward Arlanda at 22:25!",
      body:
        "License-plate cameras at the guest lot behind St. Olof's Ruin (300 meters from Strandudden) show Martin Lindholm's sedan remained parked there from 18:48 until 23:18. In addition, the camera reveals Göran Sjöberg's car never left Sigtuna until 23:14.",
      table: {
        headers: ["Time", "Registered Vehicle", "Direction", "Notes"],
        rows: [
          ["22:21", "Viktor Holm (van)", "Exit north", "Matches Knivsta gas receipt at 22:44"],
          ["23:14", "Göran Sjöberg (wagon)", "Exit north", "Left Sigtuna 59 min later than claimed"],
          ["23:18", "Martin Lindholm (sedan)", "Exit Route 263", "Remained in Sigtuna throughout the murder!"],
        ],
      },
    },
    "arlanda-ankomstlogg": {
      title: "Verification · Arlanda Airport 22:45 Arrivals & Short-Term Parking",
      source: "Police Check · Arlanda Terminal 5",
      summary:
        "No vehicle registered to Martin Lindholm entered Arlanda between 22:00 and 23:30 — and the client he named had already landed at 16:10.",
      body:
        "Cross-checks against Arlanda's entry cameras and flight manifests prove Martin Lindholm's car never entered Arlanda (16 km from Sigtuna) on Midsummer Eve. Moreover, the foreign client he cited landed earlier that afternoon at 16:10 and took the Arlanda Express train to Stockholm.",
    },
    "mastlogg-sigtuna": {
      title: "Cell Tower Log · Martin Lindholm's Phone",
      stamp: "CARRIER EXTRACT",
      source: "Cell Site Records · Sigtuna & Märsta",
      summary:
        "At 22:34 Martin answered Birgitta's call on the Sigtuna Strand tower, powered off from 22:37–23:06, and turned back on at Sigtuna Harbor at 23:07!",
      body:
        "The cell site log shatters the Arlanda alibi completely. His cell phone never left Sigtuna until 23:18.",
      table: {
        headers: ["Time", "Cell Tower / Sector", "Event"],
        rows: [
          ["22:34", "Sigtuna Strand / Sigtunafjärden", "Incoming call from Birgitta Ekström (1 min 22 sec)"],
          ["22:37", "Sigtuna Strand / Sigtunafjärden", "Phone switched to airplane mode / powered off"],
          ["23:07", "Sigtuna Harbor / Eastern Stora gatan", "Phone powered on beside the boathouse row"],
          ["23:18", "Central Sigtuna / St. Olof's Ruin", "Departs by car eastbound on Route 263"],
          ["23:28", "Märsta / Route 263 (9 km)", "Passes Märsta 10 minutes after departure"],
        ],
      },
    },
    "samtalslista-birgitta": {
      title: "Call Log · Birgitta Ekström's Final Call at 22:34",
      source: "Telecom Carrier · Birgitta Ekström",
      summary:
        "At 22:34 Birgitta called Martin Lindholm — and both phones were on the exact same cell tower at Sigtuna Strand!",
      body:
        "Nine minutes after Martin claimed he was already on the road to Arlanda, Birgitta called him at 22:34. The call lasted 1 minute and 22 seconds and routed through the exact same cell tower at Sigtuna Strand.",
    },
    "vittne-goran-hamn": {
      title: "Witness Statement · Göran Sjöberg's Sighting at Sigtuna Harbor at 23:01",
      stamp: "UNLOCKED VIA INTERROGATION",
      source: "Follow-Up Police Interview · Sigtuna",
      summary:
        "Göran admits he stayed at Sigtuna Harbor repairing his dinghy — and saw Martin Lindholm hurry into boathouse #09 at 23:01 with a green canvas bag!",
      body:
        "Confronted with his car not leaving Sigtuna until 23:14, Göran comes clean: he had scraped a neighbor's dock piling with his dinghy earlier in the day and stayed down at Sigtuna Harbor patching it quietly. At exactly 23:01 he saw Martin Lindholm striding rapidly along Strandpromenaden in his dark linen blazer carrying a heavy dark-green canvas bag and unlocking boathouse #09.",
    },
    "hyresavtal-batskjul-09": {
      title: "Lease Agreement · Boathouse #09 at Sigtuna Harbor",
      stamp: "UNLOCKED VIA INTERROGATION",
      source: "Sigtunafjärden Boathouse Association (fictional)",
      summary:
        "Boathouse #09 on the eastern side of Sigtuna Harbor has been leased since February by Martin Lindholm / Uppland Egendom & Juridik AB.",
      body:
        "Lease for storage and boathouse #09 along the boathouse row at Sigtuna Harbor, 450 meters east of Strandudden (a 6–8 minute walk). The contract is signed by Martin Lindholm for 'storage of boat covers and archive materials.'",
    },
    "beslag-batskjul-09": {
      title: "Seizure Report · Warrant Search of Boathouse #09, Sigtuna Harbor",
      stamp: "SEIZURE · UNLOCKED VIA INTERROGATION",
      source: "Uppland Police · Search Warrant at 01:15",
      summary:
        "The 2.0 kg cast-brass ship's bell wrapped in green canvas, spare tag #07, the genuine silver Sigtunakronan (580 g), and the Parcel 4:18 file are seized!",
      body:
        "During an immediate warrant search of boathouse #09 at Sigtuna Harbor, police recover a dark-green waxed canvas bag hidden beneath the floorboards. Inside lie: (1) the Boathouse Pavilion's missing cast-brass ship's bell (2.0 kg) with its rim wrapped in the torn green canvas and visible bloodstains, (2) the manor's stolen spare key tag #07, (3) the authentic silver replica Sigtunakronan (580 g sterling silver), and (4) a copy of the forged subdivision order for Parcel 4:18.",
    },
    "exhibit-skeppsklocka": {
      title: "Evidence Photo · Cast-Brass Ship's Bell & Green Canvas",
      summary:
        "Forensic photo of the 2.0 kg ship's bell with torn green canvas and blood traces along the brass rim.",
      body:
        "Close-up from the boathouse #09 seizure. The curved brass rim matches the medical examiner's wound pattern exactly, and the tear in the dark-green waxed canvas matches edge-to-edge with the triangle recovered from the Boathouse Pavilion floor.",
      photo: {
        alt: "Heavy cast-brass ship's bell partially wrapped in dark-green waxed canvas with faint bloodstains along the rim",
      },
    },
    "labb-klocka-request": {
      title: "NFC Lab Request · DNA & Fingerprints on the Ship's Bell",
      summary:
        "Request rush NFC analysis on the seized brass ship's bell and green boat canvas.",
      body:
        "Forensics secured blood swabs along the bell rim and latent prints inside the clapper and waxed canvas. Send straight to NFC for conclusive evidence ahead of indictment.",
      lab: {
        pendingText: "NFC is running DNA and fingerprint analysis on the brass ship's bell...",
      },
    },
    "labb-klocka-result": {
      title: "NFC Final Report · Birgitta's Blood & Martin Lindholm's Thumbprint/DNA on the Ship's Bell",
      stamp: "DECISIVE EVIDENCE",
      source: "National Forensic Center (NFC) · Linköping",
      summary:
        "The blood on the brass rim is Birgitta Ekström's; inside the green canvas and on the bell bracket are Martin Lindholm's thumbprint and DNA!",
      body:
        "1. Blood traces along the lower rim of the ship's bell belong to Birgitta Ekström with >99.999% probability.\n2. On the bell's upper mounting bracket and the inner surface of the dark-green waxed canvas, NFC lifted a complete right thumbprint and touch DNA belonging to Martin Lindholm.\n3. The tear edge in the canvas matches 100% physically with the triangular scrap from the Boathouse Pavilion floor.",
    },
    "skeppsklocka-inventarie": {
      title: "Inventory Sheet · Boathouse Pavilion Ship's Bell (1912)",
      source: "Mälarkronan Foundation · Asset Registry",
      summary:
        "Confirms the cast-brass ship's bell (2.0 kg, 19 cm diameter) hung on the Boathouse Pavilion's entry beam.",
      body:
        "Inventory item #14: Cast-brass ship's bell from 1912, weight 2.0 kg, mounted on a wrought-iron hook above the entry door inside the Boathouse Pavilion. Missing immediately after the 22:47 assault.",
    },
  },
  testimonies: {
    "test-cecilia-stora-gatan": {
      title: "Cecilia cleared — and confirms Birgitta's alarm over 680,000 SEK",
      body:
        "Her neighbor's sightings at 22:41 and 22:50 fully corroborate Cecilia's walk down Stora gatan. She breaks down upon seeing Birgitta's unsent text and says Birgitta had asked Martin to hand over the original binders for Parcel 4:18 and the renovation fund that very evening.",
    },
    "test-hanna-nyckel": {
      title: "Hanna admits leaving the key cabinet unlocked — and the housekeeper saw everything",
      body:
        "Faced with the access log and hall photo, Hanna tearfully admits she forgot to lock the key cabinet before dinner because the caretaker needed a storage key. The 22:45–22:48 kitchen alarm log clears her of the 22:47 attack, and her admission leads police straight to the housekeeper's 22:28 sighting in the hall.",
    },
    "test-viktor-skifte": {
      title: "Viktor cleared by Knivsta receipt — and exposes Martin's forged 4:18 filing",
      body:
        "The Knivsta gas receipt and camera at 22:44 clear Viktor completely. Seeing the genuine land registry extract infuriates him, and he turns over emails and copies proving Martin Lindholm fabricated the subdivision and requested payouts from the renovation fund — triggering an emergency audit of the foundation's accounts.",
    },
    "test-martin-ekonomi": {
      title: "Martin pressed on the 680,000 SEK and personal loan guarantee",
      body:
        "Confronted with the 680,000 SEK audit extract, Birgitta's handwritten note, and NFC's green-canvas report, Martin briefly loses his composure. He claims the three transfers were merely 'temporary client loans' to cover an urgent private guarantee — prompting police to immediately uncover the demand email for exactly 680,000 SEK.",
    },
    "test-goran-uppsala": {
      title: "Göran admits his white lie — and places Martin at boathouse #09 at 23:01",
      body:
        "Confronted with the St. Olof's Ruin parking camera (exit 23:14), Göran sheepishly admits he stayed down at Sigtuna Harbor repairing a scraped dock piling. In return, he reveals he saw Martin Lindholm hurrying past the boathouse row at 23:01 with a heavy dark-green canvas bag and unlocking boathouse #09.",
    },
    "test-martin-alibi": {
      title: "Arlanda alibi demolished — boathouse #09 tied to Martin",
      body:
        "When the 23:01 Sigtuna Harbor camera, Arlanda's empty entry logs, and the cell tower pings at Sigtuna Strand (22:34) and Sigtuna Harbor (23:07) are laid out before him, Martin goes silent. He refuses to explain what he was doing by the boathouses, but registry records show he personally leases boathouse #09.",
    },
    "test-martin-batskjul": {
      title: "Search warrant for boathouse #09 ordered immediately",
      body:
        "Confronted with the boathouse #09 lease, the housekeeper's 22:28 sighting, and Göran's 23:01 harbor statement, Martin immediately demands counsel. The on-call prosecutor signs an immediate search warrant for boathouse #09.",
    },
  },
  interrogations: {
    "int-cecilia-stora-gatan": {
      success:
        "Cecilia's walk down Stora gatan is confirmed — and she corroborates Birgitta's confrontation over the renovation fund!",
    },
    "int-hanna-nyckel": {
      success:
        "Hanna admits leaving the key cabinet unlocked — unlocking the housekeeper's statement about Martin at 22:28!",
    },
    "int-viktor-skifte": {
      success:
        "Viktor is cleared by the Knivsta receipt — and his evidence on Parcel 4:18 unlocks the 680,000 SEK audit extract!",
    },
    "int-martin-ekonomi": {
      success:
        "Martin falters over the 680,000 SEK and NFC report — unlocking the lender's demand email!",
    },
    "int-goran-uppsala": {
      success:
        "Göran admits staying at Sigtuna Harbor — unlocking his statement placing Martin at boathouse #09 at 23:01!",
    },
    "int-martin-alibi": {
      success:
        "The Arlanda alibi collapses completely — unlocking the lease for boathouse #09 at Sigtuna Harbor!",
    },
    "int-martin-batskjul": {
      success:
        "The prosecutor signs off — the seizure report from the search of boathouse #09 is now unlocked!",
    },
  },
  timeline: {
    "tl-nyckelskap": {
      title: "Spare tag #07 taken from the unlocked hall cabinet",
      detail: "The housekeeper sees Martin Lindholm alone at the hall key cabinet, three minutes after he claimed he drove toward Arlanda.",
    },
    "tl-mote-bathus": {
      title: "Birgitta calls Martin — both on the Sigtuna Strand cell tower",
      detail: "Birgitta confronts Martin over Parcel 4:18 and the 680,000 SEK; at 22:37 Martin powers off his phone.",
    },
    "tl-inpassage": {
      title: "Spare tag #07 unlocks the Boathouse Pavilion",
      detail: "The access log shows entry with stolen spare tag #07 six minutes before the attack.",
    },
    "tl-overfall": {
      title: "Assault in the Boathouse Pavilion",
      detail: "The desk clock stops at 22:47 and the vibration sensor trips as Birgitta is struck with the 2.0 kg cast-brass ship's bell.",
    },
    "tl-sigtuna-hamn": {
      title: "Martin caught at Sigtuna Harbor with green canvas bag",
      detail: "Both the harbor camera and Göran Sjöberg spot Martin hurrying down Strandpromenaden into boathouse #09; his phone powers on at 23:07.",
    },
    "tl-beslag": {
      title: "Search of boathouse #09 recovers ship's bell & Sigtunakronan",
      detail: "Police seize the ship's bell with blood and DNA, spare tag #07, and the genuine 580-gram silver replica Sigtunakronan.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Boathouse Pavilion on Sigtunafjärden",
      prompt: "At what exact time did the assault inside the Boathouse Pavilion occur?",
      placeholder: "Time (e.g., 22:30)",
      answers: ["22:47", "2247", "22.47", "10:47 pm", "10:47", "at 22:47"],
      hints: [
        "Read the medical examiner's window of death (22:35–23:05) and look for an object in the crime scene photo that stopped during the blow.",
        "Look on the left side of the oak table in the Boathouse Pavilion photo — an antique brass desk clock has been knocked over.",
        "The desk clock stopped at exactly 22:47.",
      ],
      stageHints: [
        {
          focusLabel: "Window of death",
          text: "Start with the crime scene report and medical examiner report to narrow down the time of death.",
        },
        {
          focusLabel: "Crime scene photo",
          text: "Inspect the overturned brass desk clock on the left side of the oak table in the Boathouse Pavilion photo.",
        },
        {
          focusLabel: "Exact time",
          text: "The assault took place at 22:47.",
        },
      ],
      introAudioTranscript:
        "Stage one. The Boathouse Pavilion on Sigtunafjärden. On a bright Midsummer night at Strandudden Manor, Birgitta Ekström has been found lifeless behind a locked door with no sign of forced entry. Listen to the crime scene report and the medical examiner's findings, review the guest list, and inspect the details in the Boathouse Pavilion photo to determine the exact time of the attack.",
      englishIntroAudioUrl: "/audio/en/sigtuna/intro-etapp-1.mp3",
      success: "22:47 established — now identify which key tag unlocked the Boathouse Pavilion six minutes earlier.",
    },
    "etapp-2": {
      title: "Stage 2 · The Missing Spare Tag",
      prompt: "What is the number of the spare key tag that unlocked the Boathouse Pavilion at 22:41?",
      placeholder: "Tag number (e.g., #01)",
      answers: ["07", "7", "#07", "#7", "tag 07", "tag #07", "key tag 07", "key tag #07", "spare tag 07", "spare tag #07"],
      hints: [
        "Examine the open key cabinet on the left wall in the main hall photo and compare it with the dock gate keypad log.",
        "Confront Hanna Berglund with the keypad log, the hall photo, and the kitchen alarm log to unlock the housekeeper's statement.",
        "It was spare key tag #07 that was taken from the hall cabinet at 22:28 and unlocked the Boathouse Pavilion at 22:41.",
      ],
      stageHints: [
        {
          focusLabel: "Main hall",
          text: "Inspect the open key cabinet on the left wall in the main hall photo.",
        },
        {
          focusLabel: "Question Hanna",
          text: "Confront Hanna Berglund with the keypad log, the hall photo, and the kitchen entrance alarm log.",
        },
        {
          focusLabel: "Tag number",
          text: "The perpetrator used spare key tag #07.",
        },
      ],
      introAudioTranscript:
        "Stage two. The missing spare tag. Six minutes before the assault, the Boathouse Pavilion was unlocked with the manor's own electronic tag without a single pry mark. Examine the main hall photo, verify the guests' movements along Stora gatan and in the kitchen hallway, and send the torn green boat canvas to NFC to find out which tag was used.",
      englishIntroAudioUrl: "/audio/en/sigtuna/intro-etapp-2.mp3",
      success: "Spare key tag #07 confirmed — and the housekeeper saw Martin Lindholm alone at the key cabinet at 22:28!",
    },
    "etapp-3": {
      title: "Stage 3 · Parcel 4:18 and the Renovation Fund",
      prompt: "How much money in SEK was embezzled from the Mälarkronan Foundation's renovation fund?",
      placeholder: "Amount in SEK (e.g., 250,000)",
      answers: ["680000", "680,000", "680 000", "680,000 sek", "680 000 sek", "680000 sek", "680,000 kronor"],
      hints: [
        "Question Viktor Holm with the Knivsta gas receipt and land registry extract to unlock the renovation fund audit.",
        "Make sure NFC's canvas analysis is complete, then confront Martin Lindholm with the audit extract, Birgitta's note, and the NFC report.",
        "Exactly 680,000 SEK was embezzled through three fake invoices from the renovation fund.",
      ],
      stageHints: [
        {
          focusLabel: "Viktor & Parcel 4:18",
          text: "Question Viktor Holm with the Knivsta receipt and land registry extract to unlock the foundation audit.",
        },
        {
          focusLabel: "Press Martin",
          text: "Finish the NFC green-canvas analysis and confront Martin Lindholm with the audit extract, Birgitta's note, and the NFC report.",
        },
        {
          focusLabel: "Embezzled sum",
          text: "The embezzled amount is 680,000 SEK.",
        },
      ],
      introAudioTranscript:
        "Stage three. Parcel four eighteen. Inside Birgitta's binder, everything points to a sweeping forgery involving Strandudden's southern waterfront lot and a swapped silver crown. Check the contractor's drive to Knivsta, wait for NFC's analysis of the green canvas, and follow the money trail in the foundation's renovation fund.",
      englishIntroAudioUrl: "/audio/en/sigtuna/intro-etapp-3.mp3",
      success: "680,000 SEK established — now shatter Martin Lindholm's alibi about driving to Arlanda!",
    },
    "etapp-4": {
      title: "Stage 4 · The Impossible Drive to Arlanda",
      prompt: "At what exact time was Martin Lindholm captured by the harbor camera at Sigtuna Harbor?",
      placeholder: "Time (e.g., 23:00)",
      answers: ["23:01", "2301", "23.01", "11:01 pm", "11:01", "at 23:01"],
      hints: [
        "Inspect all three hidden clues in the Sigtuna Harbor camera image and compare with the Arlanda arrivals check and cell tower log.",
        "Confront Martin Lindholm about his Arlanda alibi using the harbor camera, the Arlanda check, and the cell tower log.",
        "The harbor camera at Sigtuna Harbor captured Martin Lindholm at exactly 23:01.",
      ],
      stageHints: [
        {
          focusLabel: "Sigtuna Harbor",
          text: "Examine all three hidden details in the harbor camera photo from Sigtuna Harbor.",
        },
        {
          focusLabel: "Break the Arlanda alibi",
          text: "Confront Martin Lindholm about the Arlanda drive using the harbor camera, the Arlanda check, and the cell tower log.",
        },
        {
          focusLabel: "Exact time",
          text: "Martin was caught on the Sigtuna Harbor camera at 23:01.",
        },
      ],
      introAudioTranscript:
        "Stage four. The impossible drive to Arlanda. Martin Lindholm claims he drove east toward Märsta and Arlanda as early as twenty-two twenty-five. Yet the cameras at Saint Olof's Ruin, Arlanda's entry logs, the cell towers, and the harbor camera down at Sigtuna Harbor tell a very different story. Establish the exact time he was caught along Strandpromenaden.",
      englishIntroAudioUrl: "/audio/en/sigtuna/intro-etapp-4.mp3",
      success: "23:01 at Sigtuna Harbor confirmed — and the lease proves boathouse #09 is registered to Martin Lindholm!",
    },
    "etapp-5": {
      title: "Stage 5 · Final Indictment in Sigtuna",
      prompt:
        "Assemble the indictment: who murdered Birgitta Ekström, with what motive, weapon, crime scene, and time window — and which decisive evidence ties the killer to the crime?",
      hints: [
        "Make sure you questioned Göran Sjöberg about his Uppsala trip so his harbor sighting unlocks, then confront Martin Lindholm about boathouse #09.",
        "Send the cast-brass ship's bell from the search warrant to NFC so the DNA and fingerprint report unlocks.",
        "Indict Martin Lindholm for the murder in the Boathouse Pavilion at 22:47 (22:35–23:05) with the cast-brass ship's bell.",
      ],
      stageHints: [
        {
          focusLabel: "Warrant for boathouse #09",
          text: "Confront Martin Lindholm about boathouse #09 with the lease, the housekeeper's statement, and Göran's harbor sighting.",
        },
        {
          focusLabel: "NFC result on the ship's bell",
          text: "Request NFC analysis on the ship's bell from boathouse #09 and wait for the final report.",
        },
        {
          focusLabel: "Final indictment",
          text: "Indict Martin Lindholm for the murder in the Boathouse Pavilion at 22:47 (22:35–23:05) with the brass ship's bell to cover up the 680,000 SEK embezzlement and forged Parcel 4:18.",
        },
      ],
      introAudioTranscript:
        "Stage five. Final evidence at boathouse nine. Every piece of the puzzle around Strandudden and Sigtuna Harbor is now within reach. Check the sea captain's sighting at the harbor, press Martin on boathouse nine to secure a search warrant, and wait for the final NFC report before filing your indictment.",
      englishIntroAudioUrl: "/audio/en/sigtuna/intro-etapp-5.mp3",
      success: "Indictment filed — playing the TV resolution!",
    },
  },
  solution: {
    brokenAlibi:
      "Martin claimed he drove to Arlanda (16 km, 15 min) at 22:25, yet his car remained parked at St. Olof's Ruin until 23:18. At 22:34 his phone was still on the Sigtuna Strand tower, and after the 22:47 murder (exit 22:50) he was caught on foot at Sigtuna Harbor at 23:01 before turning his phone back on beside the boathouses at 23:07.",
    motive:
      "To pay off an urgent 680,000 SEK personal loan guarantee, Martin forged the subdivision of Parcel 4:18, siphoned 680,000 SEK from the Mälarkronan Foundation's renovation fund, and swapped the silver replica Sigtunakronan for a pewter copy. When Birgitta uncovered it all on Midsummer Eve, he silenced her.",
    decisive:
      "The warrant search of boathouse #09 at Sigtuna Harbor recovered the 2.0 kg cast-brass ship's bell wrapped in green canvas (bearing Birgitta's blood and Martin's thumbprint/DNA), spare tag #07, and the genuine silver replica Sigtunakronan.",
    summary:
      "Martin Lindholm lifted spare tag #07 from the hall cabinet at 22:28, unlocked the Boathouse Pavilion at 22:41, and struck Birgitta Ekström down at 22:47 with the 2.0 kg cast-brass ship's bell wrapped in dark-green waxed canvas. He hurried 450 meters along Strandpromenaden to Sigtuna Harbor (camera at 23:01), hid the evidence in boathouse #09, and finally drove away at 23:18.",
    reveal: [
      "Ahead of Midsummer Eve, Birgitta Ekström received the land registry originals proving Parcel 4:18 was forged, 680,000 SEK was missing from the renovation fund, and the silver crown had been swapped.",
      "At 22:28 — three minutes after Martin claimed he drove toward Arlanda — the housekeeper saw him slip spare tag #07 out of the unlocked hall cabinet.",
      "After Birgitta's 22:34 call, Martin switched off his phone, unlocked the Boathouse Pavilion with tag #07 at 22:41, took down the 2.0 kg cast-brass ship's bell, wrapped it in green canvas, and struck Birgitta down at exactly 22:47.",
      "After exiting at 22:50, he walked 450 meters along Strandpromenaden to Sigtuna Harbor, where both the harbor camera and Göran Sjöberg saw him at 23:01 carrying the green canvas bag into boathouse #09.",
      "During the search of boathouse #09, police recovered the ship's bell bearing Birgitta's blood and Martin's thumbprint/DNA, spare tag #07, and the authentic silver replica Sigtunakronan.",
    ],
    motives: {
      "motive-forskingring-680": "680,000 SEK embezzlement, forged Parcel 4:18 & swapped silver crown (urgent loan guarantee)",
      "motive-utstallning": "Board dispute over summer exhibitions at Strandudden Manor",
      "motive-brygga": "Disagreement over boat slips and winter storage at Strandudden's dock",
    },
    decisiveOptions: {
      "decisive-klocka-batskjul09": "Seizure at boathouse #09 (ship's bell, genuine Sigtunakronan & tag #07) + NFC DNA",
      "decisive-hamnkamera": "Sigtuna Harbor camera at 23:01 + St. Olof's Ruin parking camera",
      "decisive-sms": "Birgitta's unsent text draft to Cecilia at 22:36",
    },
    prosecution: {
      culprit: ["martin", "martin lindholm", "lindholm"],
      motive: [
        "motive-forskingring-680",
        "680,000",
        "680 000",
        "680000",
        "embezzlement",
        "parcel 4:18",
        "4:18",
        "forged",
        "loan guarantee",
        "silver crown",
        "sigtunakronan",
      ],
      weapon: [
        "ship's bell",
        "ships bell",
        "brass bell",
        "brass ship's bell",
        "cast-brass ship's bell",
        "cast brass ship's bell",
        "bell",
      ],
      scene: [
        "boathouse pavilion",
        "the boathouse pavilion",
        "strandudden",
        "strandudden manor",
        "pavilion",
        "boathouse",
      ],
      window: ["22:47", "22:35–23:05", "22:35-23:05", "22.47", "22:41–22:50"],
    },
    resolution: {
      introText:
        "The pale dawn of Midsummer morning spreads over Sigtunafjärden as the prosecutor weighs your indictment point by point.",
      culprit: {
        correctLabel: "Martin Lindholm (real estate attorney & trustee)",
        explanation:
          "Martin Lindholm stood at the unlocked key cabinet at 22:28, held sole access to both the renovation fund payouts and the safe, and had his Arlanda alibi demolished by cameras and cell towers.",
      },
      motive: {
        correctLabel: "680,000 SEK embezzlement, forged Parcel 4:18 & swapped silver crown",
        explanation:
          "Cornered by a 680,000 SEK private loan guarantee, Martin forged the subdivision of Parcel 4:18, siphoned 680,000 SEK out of the renovation fund, and replaced the authentic silver replica Sigtunakronan with a pewter copy.",
      },
      weapon: {
        correctLabel: "Cast-brass ship's bell (2.0 kg) wrapped in dark-green waxed canvas",
        explanation:
          "Martin lifted down the Boathouse Pavilion's 2.0 kg ship's bell from its wrought-iron hook and wrapped the rim in dark-green waxed boat canvas to muffle sound and blood spatter.",
      },
      scene: {
        correctLabel: "The Boathouse Pavilion at Strandudden Manor, Sigtunafjärden",
        explanation:
          "The assault occurred inside the locked Boathouse Pavilion at the end of the dock, where Martin let himself in using stolen spare tag #07 at 22:41.",
      },
      window: {
        correctLabel: "22:47 (forensic window 22:35–23:05)",
        explanation:
          "Tag #07 opened the door at 22:41, the brass desk clock and vibration sensor recorded the blow at exactly 22:47, and the exit occurred at 22:50.",
      },
      evidence: {
        correctLabel: "Boathouse #09 seizure + NFC DNA on the ship's bell (plus Sigtuna Harbor 23:01 & ANPR 23:18)",
        explanation:
          "The 23:01 harbor camera, the St. Olof's Ruin parking camera (exit 23:18), and the Sigtuna Harbor tower ping at 23:07 led directly to boathouse #09, where the ship's bell carrying Birgitta's blood and Martin's DNA was recovered.",
      },
      epilogue:
        "As Midsummer Day's morning sun shimmers across Sigtunafjärden and church bells ring out from Mariakyrkan, Martin Lindholm sits under arrest for murder, aggravated embezzlement, and forgery. The authentic silver replica Sigtunakronan and the shoreline of Strandudden are preserved for the future — and peace returns to Sweden's oldest town.",
      audioTranscript:
        "The first morning light of Midsummer Day glides gently over Sigtunafjärden, Stora gatan, and the medieval ruins of Sweden's oldest town. Now the full truth behind the murder of Birgitta Ekström stands in plain sight. For two years, real estate attorney Martin Lindholm managed the finances of the Mälarkronan Foundation — while quietly falling under an urgent six-hundred-eighty-thousand-kronor personal loan guarantee. To save himself, he forged the subdivision papers for Strandudden's southern waterfront lot, Parcel four eighteen, siphoned out exactly six hundred eighty thousand kronor in three fake invoices from the renovation fund, and swapped the foundation's historic silver replica Sigtunakronan for a lighter pewter copy. The day before Midsummer, however, Birgitta received the original land registry extract and saw through the entire scheme. At twenty-two twenty-eight — three minutes after Martin claimed he drove east toward Märsta and Arlanda — the housekeeper watched him lift spare key tag number seven from the unlocked cabinet in the main hall. At twenty-two thirty-four, Birgitta called him while both phones were still connected to the Sigtuna Strand cell tower. Martin powered off his phone, unlocked the Boathouse Pavilion with tag number seven at twenty-two forty-one, lifted down the two-kilogram cast-brass ship's bell from its entry beam, wrapped the rim in dark-green waxed canvas, and struck Birgitta down at exactly twenty-two forty-seven — the very second the brass desk clock on the oak table stopped. After exiting at twenty-two fifty, he hurried four hundred fifty meters along Strandpromenaden to Sigtuna Harbor. At twenty-three oh one, both the harbor camera and retired captain Göran Sjöberg caught him carrying the heavy green canvas bag into his leased boathouse number nine, before his sedan finally left the parking lot at Saint Olof's Ruin at twenty-three eighteen. During the search of boathouse nine, police recovered the ship's bell bearing Birgitta's blood and Martin's thumbprint and DNA, spare tag number seven, and the genuine silver replica Sigtunakronan. Midsummer Night in Sigtuna is closed.",
      englishAudioUrl: "/audio/en/sigtuna/sigtuna-upplosning.mp3",
    },
  },
  missFeedback:
    "That lead doesn't quite line up — compare the timestamps in the keypad log, the Sigtuna Harbor camera, the St. Olof's Ruin parking camera, and the cell towers with the actual travel times in Sigtuna.",
  cooldownFeedback: "Take a brief pause and review the evidence before trying again.",
  catalog: {
    locationLabel: "Sigtunafjärden & Stora gatan · Sigtuna, Uppland",
    durationLabel: "75–105 min",
    playersLabel: "1–6 players",
    teaser:
      "On a bright Midsummer night along Sigtunafjärden, the Mälarkronan Foundation's executor is found lifeless inside the locked Boathouse Pavilion. A forged land parcel, 680,000 SEK missing, a silenced ship's bell, and an impossible drive toward Arlanda shatter a carefully planned alibi.",
    highlights: [
      "5 suspects with voiced interviews and fact-checked alibis around Stora gatan, Sigtuna Harbor, Märsta, Arlanda, Knivsta & Uppsala",
      "NFC analysis of waxed boat canvas & ship's bell, ANPR log at St. Olof's Ruin, harbor camera & 8 hidden photo clues",
      "8-step TV resolution with narrated epilogue",
    ],
    badge: "Upcoming · Case File 12",
    giftPlaceholder: "Have a great mystery night by Lake Mälaren! Can you solve Midsummer Night in Sigtuna?",
  },
  map: {
    regionLabel: "Sigtuna, Strandudden & Lake Mälaren · Uppland",
    waterLabels: ["SIGTUNAFJÄRDEN · LAKE MÄLAREN"],
    locations: {
      bathuspaviljongen: { label: "Boathouse Pavilion · Strandudden", sublabel: "Crime scene · 22:47" },
      "st-olof-parkering": { label: "St. Olof's Ruin · Guest Parking", sublabel: "ANPR camera · 300 m" },
      mariakyrkan: { label: "Mariakyrkan & Stora gatan", sublabel: "700 m · 8–10 min walk" },
      "sigtuna-hamn": { label: "Sigtuna Harbor · Boathouse #09", sublabel: "Camera 23:01 & seizure" },
      "mast-sigtuna": { label: "Sigtuna Strand Cell Tower", sublabel: "Call 22:34 & tower log" },
      knivsta: { label: "Knivsta · Gas Station", sublabel: "16 km · card receipt 22:44" },
      arlanda: { label: "Arlanda Airport", sublabel: "16 km · 15 min drive (Rte 263/273)" },
    },
    routes: {
      "r-strand-hamn": { distanceLabel: "450 m", timeLabel: "6–8 min walk" },
      "r-strand-olof": { distanceLabel: "300 m", timeLabel: "3–5 min walk" },
      "r-strand-maria": { distanceLabel: "700 m", timeLabel: "8–10 min walk" },
      "r-sigtuna-knivsta": { distanceLabel: "16 km", timeLabel: "17 min drive" },
      "r-sigtuna-arlanda": { distanceLabel: "16 km", timeLabel: "15 min drive" },
    },
  },
};
