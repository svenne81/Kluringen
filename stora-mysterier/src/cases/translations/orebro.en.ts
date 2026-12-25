import type { CaseTranslation } from "../localize";

export const orebroEn: CaseTranslation = {
  caseId: "orebro-slott",
  locale: "en",
  title: "The Hour Strikes by Svartån",
  subtitle: "A swapped 18th-century pocket watch, a rainy chamber recital, and a late crossing over Kanslibron",
  location: "Svartåns Antikvariat & Kammargalleri, central Örebro · Närke",
  duration: "75–105 min",
  intro:
    "On a rainy October evening in central Örebro, during a private antiques exhibition and chamber recital beside Örebro Castle, renowned master watchmaker and estate conservator Edvard Lindholm (69) is found dead inside the appraisal vault at Svartåns Antikvariat & Kammargalleri. Inside the velvet box lies a modern replica movement instead of the priceless 18th-century pocket watch Hjälmar-kronometern 1784. Five people connected to the exhibition were in the building — and every one of them claims to have already been at Järntorget, Stortorget, on the train to Kumla, or aboard the 21:14 train from Örebro Central Station to Arboga.",
  victim: "Edvard Lindholm (69), master watchmaker & antiquarian estate conservator",
  disclaimer:
    "All people, galleries, auction houses, hotels, ensembles, cafés, timepieces, and businesses in this case are entirely fictional. Only the geography around Örebro Castle, Svartån, Kanslibron, Storbron, Järntorget, Stortorget, Stadsparken, Wadköping, Örebro Central Station, Hjälmaren, Kumla, and Arboga is real.",
  suspects: {
    martin: {
      role: "Auctioneer & partner, Närke Antik & Auktionshus",
      profile:
        "Runs the fictional firm Närke Antik & Auktionshus and co-hosts the evening's horology exhibition by Svartån. Was responsible for the provenance certificate and 380,000 SEK insurance appraisal for the rare 18th-century pocket watch Hjälmar-kronometern 1784.",
      claimedAlibi:
        "Left the gallery at 20:55, walked the kilometer north to Örebro Central Station, and boarded the 21:14 regional train east to Arboga.",
      claims: {
        "martin-proveniens": "The provenance certificate and the submitted movement in Hjälmar-kronometern 1784 are completely genuine",
        "martin-arboga": "Left the gallery at 20:55 and took the 21:14 train from Örebro Central Station to Arboga",
        "martin-forrad": "Never touched keycard #03 and never visited any storage shed along Svartån toward Wadköping",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Edvard was a skilled specialist, though sometimes unnecessarily pedantic about older movements. The provenance certificate for Hjälmar-kronometern seventeen eighty-four and the three-hundred-eighty-thousand-kronor appraisal were prepared strictly by the book. I left the gallery at twenty fifty-five, walked the kilometer north to Örebro Central Station, and boarded the train to Arboga at twenty-one fourteen. I've never touched keycard number three, and I had no business walking out toward Stadsparken or Wadköping in pouring rain.",
        voiceDirection:
          "Polished, controlled American male voice with a cool executive tone and subtle defensiveness.",
        englishAudioUrl: "/audio/en/orebro/testimony-martin.mp3",
      },
    },
    birgitta: {
      role: "Cellist & artistic director, Slottsholmens Kammarensemble",
      profile:
        "Leads the chamber ensemble that performed in the gallery's upper salon during the evening. Earlier in the day she had a loud argument with Edvard over acoustics and moving an antique grandfather clock out of the concert room.",
      claimedAlibi:
        "Finished the concert just before 21:00 and had evening tea at Kafé Svartåbrinken by Järntorget between 21:10 and 22:00.",
      claims: {
        "birgitta-kafe": "Sat at Kafé Svartåbrinken by Järntorget for the entire hour from 21:10 to 22:00",
      },
      testimonyAudio: {
        durationHint: "0:29",
        transcript:
          "Yes, I got annoyed when Edvard refused to move the grandfather clock during our rehearsal, but we shook hands before intermission. Right after the final piece, I packed my cello and walked the two hundred meters up to Kafé Svartåbrinken at Järntorget. By twenty-one ten I was seated with my tea, and I paid the check at twenty-one forty-eight. Edvard mentioned during intermission that he'd found something incriminating inside the pocket watch, though he never got to say who it involved.",
        voiceDirection:
          "Composed, cultured American female voice with a warm but direct cadence.",
        englishAudioUrl: "/audio/en/orebro/testimony-birgitta.mp3",
      },
    },
    klas: {
      role: "Estate administrator & attorney, Vesterlunds Juridik (Kumla)",
      profile:
        "Represents the estate heirs who own Hjälmar-kronometern 1784. Has been pressing Edvard for a quick final sign-off so the auction can proceed before the autumn estate settlement.",
      claimedAlibi:
        "Left the gallery at 20:40, walked to Örebro Central Station, and took the 21:02 train south to Kumla (a 12-minute ride).",
      claims: {
        "klas-kumla": "Left the gallery at 20:40 and took the 21:02 train to Kumla, where he made a purchase at 21:22",
      },
      testimonyAudio: {
        durationHint: "0:30",
        transcript:
          "The estate wanted the watch at auction this fall, so of course I grew impatient when Edvard insisted on a full disassembly of the movement. Still, I headed out at twenty forty to catch the twenty-one oh two regional train from Örebro Central Station. The train to Kumla takes only twelve minutes, and I bought the evening paper at the Kumla station kiosk at twenty-one twenty-two. As I walked out of the gallery, Martin was still standing by the coatroom studying the key cabinet.",
        voiceDirection:
          "Measured, authoritative older American male voice with a crisp legal rhythm.",
        englishAudioUrl: "/audio/en/orebro/testimony-klas.mp3",
      },
    },
    sanna: {
      role: "Watchmaker & conservation assistant, Svartåns Antikvariat & Kammargalleri",
      profile:
        "Has worked side by side with Edvard for four years and maintains the gallery's key and keycard registry. Was stressed by long hours leading up to the exhibition, but admired Edvard's craftsmanship.",
      claimedAlibi:
        "Locked the exhibition hall at 20:58 and ate a late dinner at Bistro Stortorget (350 m south of the castle) between 21:10 and 22:00.",
      claims: {
        "sanna-stortorget": "Locked the exhibition hall at 20:58 and ate dinner at Bistro Stortorget from 21:10 to 22:00",
      },
      testimonyAudio: {
        durationHint: "0:30",
        transcript:
          "Edvard asked me to close the exhibition hall at twenty fifty-eight because he wanted to inspect the pocket watch undisturbed in the appraisal vault. I placed my spare keycard number three in the coatroom cabinet, walked across Storbron to Bistro Stortorget, and sat down at twenty-one ten. I paid my dinner check at twenty-one fifty-two and only came back after the night watchman raised the alarm past ten. The strange thing was that card number three was no longer in the cabinet when police arrived.",
        voiceDirection:
          "Earnest, slightly shaken American female voice, articulate and conscientious.",
        englishAudioUrl: "/audio/en/orebro/testimony-sanna.mp3",
      },
    },
    olof: {
      role: "Private watch-collector agent, Strandberg Samlarobjekt",
      profile:
        "Acquires rare Swedish 18th-century timepieces for anonymous collectors. Earlier in the week he tried to buy Hjälmar-kronometern directly from the estate ahead of the auction and sent sharp texts to Edvard.",
      claimedAlibi:
        "Walked across Storbron at 20:50, checked into Hotell Kvarnbacken by Stortorget at 21:08, and remained in the hotel bar until 22:05.",
      claims: {
        "olof-hotell": "Checked into Hotell Kvarnbacken by Stortorget at 21:08 and sat in the hotel bar until 22:05",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "Yes, I wanted to buy the watch outside the auction — I'm not hiding that. But once Edvard said something was off with the movement's serial number, I backed away immediately. I left the gallery at ten to nine, walked across Storbron, and checked into Hotell Kvarnbacken by Stortorget at twenty-one oh eight. I stayed in the hotel bar all evening until five past ten. If someone swapped out the movement, it was whoever had access to the watch before the exhibition opened.",
        voiceDirection:
          "Dry, observant American male voice with a calm, slightly guarded cadence.",
        englishAudioUrl: "/audio/en/orebro/testimony-olof.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · Svartåns Antikvariat & Kammargalleri",
      summary: "Scene in the appraisal vault facing Svartån, missing 18th-century pocket watch movement, and a stopped grandfather clock.",
      body: "At 22:08 the gallery's night watchman called emergency services after finding Edvard Lindholm (69) dead beside his workbench in the rear appraisal vault facing Svartån. The vault door shows no signs of forced entry. On the bench rests an open velvet box containing a modern replica movement inside the case; the genuine 18th-century movement and Edvard's appraisal binder are missing. Against the adjacent wall stands an antique grandfather clock whose right brass weight (approx. 1.8 kg) has been wrenched off its chain.",
      audioCaption: "Recorded crime scene report · Örebro Forensic Technician",
      transcript:
        "Crime scene report, Svartåns Antikvariat and Kammargalleri, central Örebro. At twenty-two oh eight, master watchmaker Edvard Lindholm, sixty-nine, was found deceased at the workbench inside the rear appraisal vault overlooking Svartån and Örebro Castle. The vault door shows no signs of forced entry and operates via electronic keycard. On the workbench sits an open velvet box holding a gold pocket watch whose movement shows modern machining marks, while the genuine eighteenth-century movement and Edvard's appraisal records are missing. Against the wall beside the bench stands an antique grandfather clock with its case door ajar — the right brass weight is missing from its chain, and the clock has stopped. Dark green felt fibers and traces of watchmaker's oil were observed around the victim's collar.",
      englishAudioUrl: "/audio/en/orebro/report-brottsplats.mp3",
      stamp: "ÖREBRO POLICE · K-2026-1019",
      source: "Forensics Unit, Örebro Local Police District",
    },
    rattslakare: {
      title: "Medical Examiner's Preliminary Report",
      summary: "Time of death 21:15–21:40, blunt-force trauma from a heavy cylindrical brass object, and dark green felt fibers.",
      body: "Cause of death: A single heavy blow to the back of the head with a dense, cylindrical brass object (~1.8 kg), consistent with the missing grandfather-clock weight. The victim was leaning forward over the workbench with no defensive wounds. Death window: 21:15–21:40. Microscopic dark green felt fibers and watchmaker's oil were recovered from the jacket collar.",
      audioCaption: "Recorded medical report · Medical Examiner",
      transcript:
        "Preliminary forensic medical report regarding Edvard Lindholm, sixty-nine. The cause of death is a heavy blow to the back of the head inflicted with a dense, cylindrical metal object weighing roughly one point eight kilograms, consistent with a large brass weight from a grandfather clock. There are no defensive wounds — the victim was struck from behind while leaning over the workbench. Time of death is established from body temperature and gastric contents as between twenty-one fifteen and twenty-one forty. Along the wound margin and on the jacket collar, microscopic dark green cloth fibers matching green workbench felt along with traces of synthetic watchmaker's oil were secured.",
      englishAudioUrl: "/audio/en/orebro/report-rattslakare.mp3",
      stamp: "NATIONAL BOARD OF FORENSIC MEDICINE",
      source: "Department of Forensic Medicine",
    },
    "photo-valvet": {
      title: "Crime Scene Photo · Appraisal Vault Facing Svartån",
      summary: "Overview photo of the appraisal vault: the workbench, velvet box, and open grandfather clock.",
      body: "Forensic photograph taken at 22:32 inside the appraisal vault. Closely inspect the grandfather clock on the left, the workbench in the center, and the overturned watchmaker's loupe.",
      photo: {
        alt: "Appraisal vault with green-felt workbench, open velvet box, and antique grandfather clock",
        hiddenClues: {
          "clue-golvur-2124": "Stopped grandfather clock at 21:24 — right brass weight missing",
          "clue-filtfiber": "Torn strip of dark green bench felt & watchmaker's oil",
          "clue-lupp-stamplad": "Overturned brass loupe beside the opened 1784 watch case",
        },
      },
    },
    "valvlogg-galleri": {
      title: "Electronic Keycard & Vibration Log · Appraisal Vault",
      summary: "Keycard entries to the appraisal vault and the grandfather clock's vibration sensor throughout the evening.",
      body: "The vault door's electronic card reader and the vibration sensor in the grandfather clock's wall bracket log every event to the second.",
      stamp: "GALLERY ALARM EXPORT",
      source: "Svartåns Antikvariat & Kammargalleri · Alarm Center",
      table: {
        headers: ["Time", "Sensor / Door", "Card ID", "Event"],
        rows: [
          ["20:58:14", "Exhibition hall", "Card #02", "Exit — locked from inside (S. Lindgren)"],
          ["21:01:08", "Appraisal vault", "Card #01", "Entry — E. Lindholm"],
          ["21:18:42", "Appraisal vault", "Card #03", "Entry — rear corridor"],
          ["21:24:09", "Wall sensor · Grandfather clock", "—", "Sharp yank / chain snap (clock stopped)"],
          ["21:27:51", "Appraisal vault", "Card #03", "Exit — rear side door facing Svartån"],
          ["22:08:03", "Appraisal vault", "Card #05", "Entry — night watchman (calls 112)"],
        ],
        meta: ["Clock synced to NTP (Swedish standard time)."],
      },
    },
    "karta-orebro": {
      title: "Distance & Travel Time Table · Central Örebro, Svartån & Regional Trains",
      summary: "Real walking distances around Örebro Castle, Svartån, Wadköping, and train departures from Örebro C.",
      body: "The gallery sits along the north bank of Svartån beside Kanslibron and Örebro Castle. Note that Örebro Central Station lies 1 km straight north, whereas Stadsparken and Wadköping lie 1.4 km in the opposite direction — east along Svartån.",
      stamp: "GEOGRAPHIC REFERENCE",
      source: "Fact-checked walking & train timetable · Örebro County",
      table: {
        headers: ["Route", "Distance", "Normal time", "Notes"],
        rows: [
          ["Gallery → Järntorget (Kafé Svartåbrinken)", "approx. 200 m", "2–3 min on foot", "Directly north of Örebro Castle"],
          ["Gallery → Stortorget (via Storbron)", "approx. 350 m", "4–5 min on foot", "Bistro Stortorget & Hotell Kvarnbacken"],
          ["Gallery → Örebro Central Station (Örebro C)", "approx. 1.0 km", "12–15 min on foot", "North along Slottsgatan / Drottninggatan"],
          ["Gallery → Wadköping (via Kanslibron & Stadsparken)", "approx. 1.4 km", "15–18 min on foot", "East along Svartån toward Hjälmaren"],
          ["Örebro C → Kumla (regional train)", "approx. 18 km", "11–16 min", "Departures 21:02 (arrives 21:14) etc."],
          ["Örebro C → Arboga (regional train)", "approx. 45 km", "19–21 min", "Departures 21:14 (arr. 21:34) & 22:14 (arr. 22:34)"],
        ],
      },
    },
    "sms-edvard": {
      title: "Text Messages · Edvard Lindholm (Evening of Oct 19)",
      summary: "Edvard's last two messages before the assault — one to Olof Strandberg and one unsent draft.",
      body: "Extracted from Edvard Lindholm's work cell phone. The second message was never sent before the attack.",
      smsThread: [
        {
          sender: "Olof Strandberg",
          time: "19:42",
          text: "Edvard, my 340,000 SEK offer for Hjälmar-kronometern stands until tonight if the estate skips the auction.",
        },
        {
          sender: "Edvard Lindholm",
          time: "19:56",
          text: "Hold off, Olof. I just opened the case with my loupe — the movement's serial number doesn't match 1784. This is serious.",
        },
        {
          sender: "Edvard Lindholm (draft to estate)",
          time: "21:12",
          text: "Klas — halt the auction immediately. The movement inside the 1784 case is a modern replica and the provenance certificate is forged. Reporting to police first thing tomorrow.",
        },
      ],
    },
    "passerkort-register": {
      title: "Keycard Registry · Svartåns Antikvariat & Kammargalleri",
      summary: "Complete list of all 5 active keycards to the appraisal vault.",
      body: "Only five keycards grant access to the rear appraisal vault. Card #03 is the exhibition guest and spare card kept in the coatroom cabinet.",
      stamp: "KEY RECEIPT",
      source: "Gallery Security Binder",
      table: {
        headers: ["Card ID", "Holder", "Storage / Status"],
        rows: [
          ["Card #01", "Edvard Lindholm", "Found in victim's jacket pocket"],
          ["Card #02", "Sanna Lindgren", "Handed to police at 22:25"],
          ["Card #03", "Guest & spare card (exhibition)", "MISSING from coatroom cabinet at 22:25"],
          ["Card #04", "Gallery archive safe", "Sealed, untouched"],
          ["Card #05", "Night watchman (Närke Bevakning)", "Used at 22:08 upon discovery"],
        ],
      },
    },
    "photo-kanslibron": {
      title: "Surveillance Photo · Kanslibron Facing Örebro Castle & Svartån",
      summary: "Rainy night image from Kanslibron at 21:33 shows a man in a dark overcoat heading east along Svartån.",
      body: "Still frame from the footpath camera at the north abutment of Kanslibron at 21:33, six minutes after card #03 exited the gallery's rear side door. Inspect the figure, the bag, and the direction of travel closely.",
      stamp: "CAMERA K-04 · 21:33",
      source: "Municipal Footpath Camera at Kanslibron",
      photo: {
        alt: "Rainy nighttime image over Kanslibron and Svartån with illuminated Örebro Castle and a man in a dark overcoat",
        hiddenClues: {
          "clue-rock-vaska": "Man in a dark belted overcoat carrying a brown leather watchmaker's satchel",
          "clue-riktning-oster": "Walking east toward Stadsparken & Wadköping (away from Örebro C)",
          "clue-paraply-slottet": "Timestamp 21:33 — 6 min after exiting onto Svartån",
        },
      },
    },
    "kvitto-kumla-tag": {
      title: "Ticket Log & Kiosk Receipt · Klas Vesterlund (Kumla)",
      summary: "Ticket scanned on the 21:02 train to Kumla plus a card purchase in Kumla at 21:22.",
      body: "Klas Vesterlund's digital train ticket was scanned by the conductor at 21:07 shortly after leaving Örebro C (21:02). At 21:22 he paid with his personal bank card at the Kumla station kiosk, 18 km south of Örebro — two minutes before the assault in the vault.",
      stamp: "VERIFIED ALIBI",
      source: "Regional Rail & Kumla Station Kiosk",
    },
    "kvitto-stortorget-bistro": {
      title: "Dinner Receipt & Staff Statement · Bistro Stortorget (Sanna Lindgren)",
      summary: "Card receipt at 21:52 and maître d' confirming Sanna at table 6 from 21:10 to 22:00.",
      body: "Bistro Stortorget (350 m south of Örebro Castle) confirms via table booking, register log, and maître d' that Sanna Lindgren sat alone at window table 6 from 21:10 to 22:00 without leaving the restaurant. Check paid at 21:52.",
      stamp: "VERIFIED ALIBI",
      source: "Bistro Stortorget, Örebro",
    },
    "avtal-dodsbo-klas": {
      title: "Engagement Letter · Estate Administration (Kumla)",
      summary: "Klas Vesterlund's formal request for a prompt appraisal ahead of the autumn auction.",
      body: "Dated three days before the murder. Klas writes that the estate has already received a verbal assurance from Närke Antik & Auktionshus (Martin Ekblad) that Hjälmar-kronometern 1784 can fetch at least 380,000 SEK, and asks why Edvard is delaying his final signature.",
      source: "Vesterlunds Juridik, Kumla",
    },
    "vittne-garderob": {
      title: "Witness Statement · Coatroom Attendant at the Recital",
      summary: "Saw Martin Ekblad open the coatroom cabinet at 20:59 — four minutes after he claims to have left.",
      body: "The coatroom attendant reports: 'Sanna placed spare card #03 in the coatroom cabinet just before nine. Barely a minute later, at 20:59, Martin Ekblad came back in his dark gray belted overcoat, pretended to look for his scarf, and quickly slipped a white keycard from the cabinet into his inside pocket before disappearing down the back stairs toward the vault.'",
      stamp: "UNLOCKED VIA INTERVIEW",
      source: "Police Interview with Event Coatroom Staff",
    },
    "vittne-slottsgatan": {
      title: "Witness Statement · Evening Walker on Slottsgatan",
      summary: "Klas Vesterlund walked north toward Örebro C at 20:42 — but Martin Ekblad was never seen heading for the station at 20:55.",
      body: "A resident walking his dog along Slottsgatan between 20:40 and 21:05 confirms greeting attorney Klas Vesterlund at 20:42 on his way to the station, while no one in a dark belted overcoat walked north from the gallery around 20:55.",
      stamp: "UNLOCKED VIA INTERVIEW",
      source: "Police Interview with Järntorget Resident",
    },
    "kvitto-jarntorget-kafe": {
      title: "Register Receipt & Staff Statement · Kafé Svartåbrinken (Birgitta Holmén)",
      summary: "Birgitta Holmén ordered tea at 21:11, paid at 21:48, and stayed with her cello case until 22:00.",
      body: "Staff at Kafé Svartåbrinken by Järntorget confirm that Birgitta Holmén walked in with her cello at 21:10, ordered a pot of tea at 21:11, paid by card at 21:48, and remained in the reading armchair until 22:00.",
      stamp: "VERIFIED ALIBI",
      source: "Kafé Svartåbrinken by Järntorget",
    },
    "hotellogg-kvarnbacken": {
      title: "Hotel & Bar Log · Hotell Kvarnbacken (Olof Strandberg)",
      summary: "Check-in at 21:08, keycard log, and bar tabs between 21:15 and 22:05.",
      body: "Reception and bar staff at Hotell Kvarnbacken (Stortorget) confirm that Olof Strandberg checked in at 21:08, entered room 304 at 21:11, and sat in the camera-monitored lobby bar from 21:15 to 22:05.",
      stamp: "VERIFIED ALIBI",
      source: "Hotell Kvarnbacken, Stortorget",
      table: {
        headers: ["Time", "Location", "Log entry"],
        rows: [
          ["21:08", "Reception", "Check-in & ID verification (O. Strandberg)"],
          ["21:11", "Room 304", "Keycard in & out (2 min)"],
          ["21:15–22:05", "Lobby bar", "Two bar tabs (21:17 & 21:46) + CCTV"],
        ],
      },
    },
    "arkiv-auktionsbok": {
      title: "Consignment Ledger · Närke Antik & Auktionshus",
      summary: "Shows Martin Ekblad had sole custody of Hjälmar-kronometern for three weeks and faced an urgent 380,000 SEK debt.",
      body: "The audit extract reveals that Martin Ekblad signed out Hjälmar-kronometern 1784 for 'photography and cataloging' three weeks before the exhibition. That same month, Närke Antik & Auktionshus received a collection demand for exactly 380,000 SEK following a failed estate sale.",
      stamp: "AUDIT EXTRACT",
      source: "Auction House Accounts Ledger",
      table: {
        headers: ["Date", "Entry", "Amount / Note"],
        rows: [
          ["Sep 28", "Sign-out: Hjälmar-kronometern 1784", "Signed solely by M. Ekblad"],
          ["Oct 04", "Collection demand · Creditor", "380,000 SEK (due Oct 25)"],
          ["Oct 15", "Insurance & appraisal certificate filed", "Signed M. Ekblad (380,000 SEK)"],
        ],
      },
    },
    "exhibit-kronometer": {
      title: "Seizure Photo · Opened Case of Hjälmar-kronometern",
      summary: "Close-up of the gold pocket watch from the appraisal vault — genuine 1784 case, but modern CNC-milled movement.",
      body: "Forensic close-up of the watch inside the velvet box. The gold case itself is authentic from 1784, but inside the lid sits a modern brass movement with machine-milled gears and fresh synthetic watchmaker's oil.",
      photo: {
        alt: "Opened gold pocket watch showing a modern brass movement on green workbench felt beside a brass loupe",
      },
    },
    "varderingsintyg-380": {
      title: "Appraisal & Insurance Certificate · 380,000 SEK",
      summary: "The exhibition's official 380,000 SEK appraisal certificate, signed solely by Martin Ekblad.",
      body: "The signed exhibition certificate appraises Hjälmar-kronometern 1784 at exactly 380,000 SEK and warrants that 'all internal components have been verified against original drawings.' Edvard wrote a red question mark in the margin: 'Replica in 1784 case — value max 12,000 SEK!'",
      stamp: "UNLOCKED VIA INTERVIEW",
      source: "Provided via Birgitta Holmén (exhibition catalog)",
      table: {
        headers: ["Item", "Certified value (M. Ekblad)", "Edvard's margin note"],
        rows: [
          ["Hjälmar-kronometern 1784 (complete)", "380,000 SEK", "Genuine movement swapped for modern replica"],
          ["Case with replica movement", "—", "Scrap/case value approx. 12,000 SEK"],
          ["Discrepancy / fraud amount", "380,000 SEK", "Report to police at 09:00"],
        ],
      },
    },
    "exhibit-proveniens-kopia": {
      title: "Copy of Disputed Provenance Certificate ('1784 Stamp')",
      summary: "Provenance certificate Martin sent Olof ahead of the auction — bears a modern ink stamp and bogus movement number.",
      body: "Olof Strandberg turns over his copy of the provenance certificate Martin sent the week before the exhibition. The document lists movement number #1784-S, but paper analysis shows modern archival stock and the serial number does not exist in surviving watchmakers' guild records.",
      stamp: "UNLOCKED VIA INTERVIEW",
      source: "Provided by Olof Strandberg",
    },
    "anteckning-edvard": {
      title: "Edvard's Pocket Note · 'Two Watches, One Debt'",
      summary: "Handwritten pencil note from 21:05 about the swapped movement and the 380,000 SEK debt.",
      body: "On the back of a business card, Edvard wrote in shaky but legible pencil: 'Case genuine, movement milled in 2024. Provenance faked to cover the 380,000 debt. Martin took the watch home for three weeks. Calling him now — if he doesn't produce the original before nine tomorrow, I go to the police.'",
      source: "Found in Edvard Lindholm's breast pocket",
    },
    "labb-filt-request": {
      title: "Lab Request · Dark Green Felt Fibers & Synthetic Watchmaker's Oil",
      summary: "Send the recovered green felt fibers and oil traces from the crime scene to NFC for comparison.",
      body: "Request chemical and microscopic comparison between the torn strip of dark green workbench felt in the vault, the fibers on Edvard's collar, and the oil traces inside the fake movement.",
      stamp: "NFC · READY TO ORDER",
      source: "Örebro Forensics Unit",
      lab: {
        pendingText: "NFC is analyzing the felt fibers and synthetic watchmaker's oil...",
      },
    },
    "labb-filt-result": {
      title: "NFC Report · Felt Fibers & Watchmaker's Oil Link Killer to the Swap",
      summary: "The strip of green bench felt was torn off to wrap the brass weight — and carries the same synthetic watchmaker's oil found in the replica.",
      body: "NFC determines that the dark green wool-felt fibers on Edvard's collar come from the torn strip of the vault's workbench felt — the assailant wrapped the grandfather-clock weight in felt to muffle sound and blood spatter. Furthermore, the felt edge bears traces of the same rare Swiss synthetic oil used to assemble the replica movement.",
      stamp: "NFC REPORT · 26-8841",
      source: "National Forensic Center (NFC)",
    },
    "photo-kajen": {
      title: "Surveillance Photo · Storage Sheds Along Svartån Toward Wadköping",
      summary: "Red wooden sheds along the gravel path by Svartån near Stadsparken and Wadköping.",
      body: "Photograph along the rain-soaked gravel promenade by Svartån, 1.4 km east of the gallery. Inspect the padlock on shed #07 and the tracks in the wet gravel.",
      stamp: "SURVEILLANCE PHOTO · NEXT MORNING",
      source: "Örebro Police Surveillance Team",
      photo: {
        alt: "Dark autumn evening showing red wooden sheds, a padlock, and footprints in wet gravel along Svartån",
        hiddenClues: {
          "clue-hanglas-bod07": "Freshly scratched brass padlock with a green felt fiber on storage shed #07",
          "clue-fotspar-grus": "Fresh muddy men's dress-shoe prints leading from the Svartån path straight to shed #07",
        },
      },
    },
    "taglogg-orebro-c": {
      title: "Train & Ticket Log · Örebro Central Station Toward Arboga",
      summary: "Martin Ekblad's 21:14 ticket was never scanned — instead, he boarded the 22:14 train to Arboga!",
      body: "Extract from the ticketing and platform CCTV system at Örebro Central Station. Martin bought a digital ticket at 20:50 for the 21:14 train, yet never boarded. Instead, he bought a new one-way ticket at 22:09 from a kiosk machine and boarded the 22:14 train to Arboga (arriving 22:34).",
      stamp: "RAIL OPERATOR LOG",
      source: "Regional Rail · Örebro C ↔ Arboga",
      table: {
        headers: ["Departure", "Route", "Ticket status (M. Ekblad)", "Platform CCTV"],
        rows: [
          ["21:02", "Örebro C → Kumla", "K. Vesterlund scanned 21:07", "Confirmed aboard"],
          ["21:14", "Örebro C → Arboga", "M. Ekblad — NOT SCANNED (unused)", "No passage"],
          ["22:14", "Örebro C → Arboga", "M. Ekblad — bought 22:09, scanned 22:19", "Dark belted coat, muddy shoes"],
        ],
      },
    },
    "mastlogg-svartan": {
      title: "Cell Tower Log · Martin Ekblad's Phone",
      summary: "His phone was switched off from 21:12 to 21:46, then connected to the Stadsparken / Wadköping tower at 21:48!",
      body: "Base-station logs shatter the claim of taking the 21:14 train to Arboga. At 21:48 — when the 21:14 train had already arrived in Arboga 45 km east — Martin's phone powered on at the Stadsparken / Wadköping tower (1.4 km east of the gallery along Svartån).",
      stamp: "CARRIER EXTRACT",
      source: "Base-Station Log, Central Örebro",
      table: {
        headers: ["Time", "Base Station / Sector", "Event"],
        rows: [
          ["20:55", "Örebro Center · Castle", "Phone remains in the gallery block"],
          ["21:12", "Örebro Center · Castle", "Phone manually powered off"],
          ["21:48", "Stadsparken / Wadköping (Svartån)", "Phone powered on (1.4 km east of gallery)"],
          ["22:07", "Örebro Central Station", "Arrives at platform, buys new Arboga ticket"],
          ["22:34", "Arboga Station", "Arrives via 22:14 train (20 min ride)"],
        ],
      },
    },
    "samtalslista-edvard": {
      title: "Call Log · Edvard Lindholm's Final Call",
      summary: "Edvard called Martin Ekblad at 21:08 (1 min 45 sec) — both phones connected to the tower by Örebro Castle.",
      body: "At 21:08 Edvard placed a direct call to Martin Ekblad. The call lasted one minute and forty-five seconds, and both phones were connected to the exact same base station by Örebro Castle — even though Martin claims he was nearly at Örebro Central Station by then.",
      source: "Telecom Carrier · Edvard Lindholm",
    },
    "kvitto-arboga-tag": {
      title: "Card Receipt · Ticket Machine Örebro C at 22:09",
      summary: "Martin Ekblad's personal bank card was used at 22:09 for a one-way ticket Örebro C → Arboga.",
      body: "Receipt from ticket machine #2 in the Örebro Central Station concourse at 22:09: 1 adult single ticket Örebro C–Arboga (22:14 departure), paid with Martin Ekblad's own bank card.",
      source: "Örebro Central Station · Machine #2",
    },
    "hyresavtal-bod-07": {
      title: "Lease Agreement · Storage Shed #07 by Svartån (Wadköping)",
      summary: "Storage shed #07 along the Svartån path toward Wadköping has been leased since spring by Närke Antik & Auktionshus (Martin Ekblad).",
      body: "Short-term lease for red wooden shed #07 along Svartån's south quay beside Stadsparken and Wadköping, signed in May by Martin Ekblad for 'temporary auction-goods storage.' Walking time from Kanslibron: exactly 15 minutes at a brisk pace (21:33 → 21:48).",
      stamp: "UNLOCKED VIA INTERVIEW",
      source: "Property Register · Svartån Storage Association",
    },
    "beslag-bod-07": {
      title: "Seizure Report · Search of Storage Shed #07, Wadköping",
      summary: "The grandfather-clock weight wrapped in green felt, the genuine 1784 movement, Edvard's appraisal binder, and keycard #03 recovered!",
      body: "During an immediate search of storage shed #07, police find a brown leather watchmaker's satchel beneath a floor hatch. Inside lie: (1) the gallery's missing 1.8 kg brass grandfather-clock weight wrapped in the torn dark green workbench felt, (2) the genuine 1784 movement of Hjälmar-kronometern, (3) Edvard's missing appraisal binder, and (4) the gallery's missing keycard #03.",
      stamp: "SEIZURE · UNLOCKED VIA INTERVIEW",
      source: "Örebro Police · Search Warrant at 00:15",
    },
    "exhibit-lod": {
      title: "Seizure Photo · Brass Grandfather-Clock Weight & Green Bench Felt",
      summary: "The 1.8 kg cylindrical brass weight from the vault's grandfather clock, partially wrapped in green workbench felt.",
      body: "Forensic seizure photo from storage shed #07. The lower edge of the brass weight bears bloodstains and fibers that precisely match the crime scene's torn felt and the wounds on the back of Edvard Lindholm's head.",
      photo: {
        alt: "Heavy cylindrical brass grandfather-clock weight wrapped in dark green workbench felt on a forensic tray",
      },
    },
    "labb-lod-request": {
      title: "Lab Request · DNA & Fingerprints on the Brass Weight",
      summary: "Submit the brass weight and keycard #03 from shed #07 for rush DNA and fingerprint analysis.",
      body: "Expedited request to NFC for DNA matching of the bloodstains on the brass weight plus latent prints on the weight's suspension hook and stolen keycard #03.",
      stamp: "NFC · PRIORITY ANALYSIS",
      source: "Örebro Forensics Unit",
      lab: {
        pendingText: "NFC is running DNA and fingerprint matching on the brass weight...",
      },
    },
    "labb-lod-result": {
      title: "NFC Report · Brass Weight Ties Martin Ekblad to the Murder",
      summary: "Edvard's blood on the rim of the brass weight, plus Martin Ekblad's thumbprints and DNA on both the hook and keycard #03.",
      body: "NFC confirms a full DNA match to Edvard Lindholm in the blood traces on the brass weight. Clear thumbprints and epithelial DNA from Martin Ekblad were recovered on the weight's suspension hook and on seized keycard #03. The evidence is conclusive.",
      stamp: "NFC FINAL REPORT · 26-8894",
      source: "National Forensic Center (NFC)",
    },
  },
  testimonies: {
    "test-klas-alibi": {
      title: "Klas Vesterlund cleared via the 21:02 train to Kumla",
      body: "His train ticket scanned at 21:07 and the Kumla kiosk receipt at 21:22 prove Klas was 18 km south of Örebro at the time of the murder.",
    },
    "test-sanna-alibi": {
      title: "Sanna Lindgren cleared via Bistro Stortorget — and the coatroom attendant steps forward",
      body: "Bistro Stortorget's receipt and maître d' corroborate Sanna's alibi from 21:10 to 22:00. Meanwhile, the coatroom attendant reveals that Martin Ekblad took spare card #03 at 20:59.",
    },
    "test-birgitta-alibi": {
      title: "Birgitta Holmén cleared via Kafé Svartåbrinken at Järntorget",
      body: "Receipt and staff corroborate Birgitta's alibi from 21:10 to 22:00, and she hands over the exhibition's signed 380,000 SEK appraisal certificate.",
    },
    "test-olof-alibi": {
      title: "Olof Strandberg cleared via Hotell Kvarnbacken at Stortorget",
      body: "Check-in at 21:08 and lobby-bar cameras from 21:15 to 22:05 clear Olof, who hands over his copy of Martin's forged provenance certificate.",
    },
    "test-martin-motiv": {
      title: "Martin pressed on the 380,000 SEK fraud and replica movement",
      body: "Confronted with the 380,000 SEK appraisal certificate and forged provenance document, Martin loses his composure yet denies wrongdoing — NFC analysis of the felt fibers can now be ordered.",
    },
    "test-martin-alibi": {
      title: "Arboga alibi shattered by Kanslibron 21:33, cell tower 21:48 & the 22:14 train",
      body: "Martin cannot explain why his 21:14 ticket was never scanned, why he was filmed on Kanslibron at 21:33 heading toward Wadköping, or why his phone pinged Stadsparken at 21:48.",
    },
    "test-martin-forrad": {
      title: "Martin tied to keycard #03 and storage shed #07 by Svartån",
      body: "The coatroom attendant's sighting of card #03 and the lease for storage shed #07 near Wadköping trigger an immediate search warrant and seizure of the murder weapon.",
    },
  },
  interrogations: {
    "int-klas": {
      success: "Klas is cleared via the 21:02 train and Kumla kiosk receipt at 21:22 — and the Slottsgatan witness steps forward!",
    },
    "int-sanna": {
      success: "Sanna is cleared via Bistro Stortorget — and the coatroom attendant reveals who took keycard #03 from the cabinet at 20:59!",
    },
    "int-birgitta": {
      success: "Birgitta's alibi at Kafé Svartåbrinken holds up — and she hands over the 380,000 SEK appraisal certificate!",
    },
    "int-olof": {
      success: "Olof is cleared via Hotell Kvarnbacken — and he turns over his copy of the forged provenance certificate!",
    },
    "int-martin-motiv": {
      success: "Martin cannot explain away the appraisal certificate or the faked provenance — you can now order NFC analysis on the felt fibers!",
    },
    "int-martin-alibi": {
      success: "The Arboga alibi collapses completely — Kanslibron at 21:33, the Wadköping tower at 21:48, and the 22:14 train lead straight to the lease for storage shed #07!",
    },
    "int-martin-forrad": {
      success: "Confronting him over storage shed #07 and keycard #03 secures an immediate search warrant — the brass weight and 1784 movement are recovered by Svartån!",
    },
  },
  timeline: {
    "tl-kort-2059": {
      title: "Keycard #03 taken from coatroom cabinet",
      detail: "The coatroom attendant sees Martin Ekblad grab the gallery's spare card #03 and head for the back stairs.",
    },
    "tl-samtal-2108": {
      title: "Edvard calls Martin about the swapped movement",
      detail: "Both phones connect to the base station by Örebro Castle — Martin is still inside the building.",
    },
    "tl-overfall-2124": {
      title: "Assault in the appraisal vault (card #03 at 21:18)",
      detail: "Card #03 unlocks the vault at 21:18; the grandfather clock's right brass weight is wrenched off and the clock stops at exactly 21:24.",
    },
    "tl-kanslibron-2133": {
      title: "Kanslibron camera captures flight eastward",
      detail: "A man in a dark belted overcoat carrying a brown leather watchmaker's satchel walks east along Svartån toward Stadsparken and Wadköping.",
    },
    "tl-bod-2148": {
      title: "Hideout at storage shed #07 (Wadköping)",
      detail: "Martin's phone powers on at the Stadsparken/Wadköping tower after an exact 15-minute walk from Kanslibron; at 22:14 he catches the late train to Arboga.",
    },
    "tl-beslag-0015": {
      title: "Search warrant at storage shed #07",
      detail: "Police seize the brass weight wrapped in green felt, the genuine 1784 movement, Edvard's binder, and keycard #03.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Appraisal Vault by Svartån",
      prompt: "At what exact time did the assault inside the appraisal vault take place? Enter the time you can prove.",
      placeholder: "Time (e.g. 21:00)",
      answers: ["21:24", "2124", "21.24", "9:24", "9:24 pm"],
      hints: [
        "Compare the electronic vibration sensor in the vault log with the crime scene photo from the appraisal vault.",
        "Inspect the open grandfather clock on the left side of the crime scene photo — one chain hangs empty and the hands have stopped.",
        "Both the grandfather clock and the wall sensor in the vault log confirm exactly 21:24.",
      ],
      stageHints: [
        {
          focusLabel: "Vault log & photo",
          text: "Compare the wall sensor in the vault alarm export with the crime scene photo from the appraisal vault.",
        },
        {
          focusLabel: "Stopped grandfather clock",
          text: "Inspect the grandfather clock on the left side of the vault photo — when the right weight was wrenched free, the clock stopped.",
        },
        {
          focusLabel: "Exact time",
          text: "The assault took place at 21:24.",
        },
      ],
      introAudioTranscript:
        "Case File Ten. Stage One. The appraisal vault by Svartån. On a rainy October evening in central Örebro, master watchmaker Edvard Lindholm is found lifeless in the rear appraisal vault beside Örebro Castle. His appraisal binder and a rare eighteenth-century watch movement are missing. Examine the crime scene report, the vault log, and the photograph of the vault to establish the exact time of the assault.",
      englishIntroAudioUrl: "/audio/en/orebro/intro-etapp-1.mp3",
      success: "21:24 confirmed — now determine which keycard unlocked the appraisal vault six minutes earlier.",
    },
    "etapp-2": {
      title: "Stage 2 · The Missing Keycard",
      prompt: "What number was on the keycard that unlocked the appraisal vault at 21:18?",
      placeholder: "Card number (e.g. 05)",
      answers: ["3", "03", "#3", "#03", "card 3", "card 03", "keycard 3", "keycard 03", "kort 3", "kort 03"],
      hints: [
        "Check the 21:18 entry in the vault log and match the card number against the gallery's keycard registry.",
        "Confront Sanna Lindgren with her Bistro Stortorget dinner receipt and the keycard registry to bring out the coatroom attendant's statement.",
        "It was spare/guest card #03, taken from the coatroom cabinet at 20:59.",
      ],
      stageHints: [
        {
          focusLabel: "Keycard registry",
          text: "Read the 21:18 row in the vault log and compare it with the gallery's keycard registry.",
        },
        {
          focusLabel: "Interview Sanna",
          text: "Confront Sanna Lindgren with the Bistro Stortorget receipt and the keycard registry so the coatroom attendant steps forward.",
        },
        {
          focusLabel: "Card number",
          text: "The keycard that opened the vault was number 03.",
        },
      ],
      introAudioTranscript:
        "Stage Two. The missing keycard. Six minutes before the assault, the appraisal vault was unlocked electronically with no sign of forced entry. Test the alibis from Kumla and Stortorget, inspect the surveillance photo from Kanslibron, and establish which card number was used to enter the vault.",
      englishIntroAudioUrl: "/audio/en/orebro/intro-etapp-2.mp3",
      success: "Keycard #03 confirmed — now investigate the motive behind the swapped 18th-century movement and forged certificate.",
    },
    "etapp-3": {
      title: "Stage 3 · Provenance and Appraisal",
      prompt: "What appraisal amount (in kronor / SEK) was on the official certificate for Hjälmar-kronometern 1784 that Edvard planned to report?",
      placeholder: "Amount in SEK (e.g. 250,000)",
      answers: ["380000", "380 000", "380,000", "380000 sek", "380 000 sek", "380,000 sek", "380000 kr", "380 000 kr"],
      hints: [
        "Verify Birgitta Holmén's and Olof Strandberg's alibis using the records from Järntorget and Hotell Kvarnbacken.",
        "Read the appraisal certificate Birgitta hands over and compare it with the auction house audit extract and Edvard's pocket note.",
        "Both the appraisal certificate and the auction house's urgent debt came to exactly 380,000 SEK.",
      ],
      stageHints: [
        {
          focusLabel: "Interview Birgitta & Olof",
          text: "Clear Birgitta (Kafé Svartåbrinken) and Olof (Hotell Kvarnbacken) in interviews to unlock both the appraisal certificate and the provenance copy.",
        },
        {
          focusLabel: "Appraisal certificate",
          text: "Review the table in the exhibition appraisal certificate and match the figure to the collection demand in the audit extract.",
        },
        {
          focusLabel: "Exact amount",
          text: "The appraisal amount was 380,000 SEK.",
        },
      ],
      introAudioTranscript:
        "Stage Three. Provenance and appraisal. Edvard had just discovered that the movement inside Hjälmar-kronometern seventeen eighty-four had been swapped for a modern replica and that its provenance certificate was forged. Check the alibis from Järntorget and Hotell Kvarnbacken, and determine the exact insured appraisal sum at stake.",
      englishIntroAudioUrl: "/audio/en/orebro/intro-etapp-3.mp3",
      success: "The 380,000 SEK motive is established — now examine the Örebro C train logs, the Kanslibron camera, and the cell tower log along Svartån.",
    },
    "etapp-4": {
      title: "Stage 4 · The Shattered Train Alibi",
      prompt: "What number is on the storage shed along Svartån toward Wadköping where the killer hid the genuine movement and murder weapon?",
      placeholder: "Shed number (e.g. 04)",
      answers: ["7", "07", "#7", "#07", "shed 7", "shed 07", "storage shed 7", "storage shed 07", "storage shed #07", "bod 7", "bod 07"],
      hints: [
        "Confront Martin Ekblad about his 21:14 train to Arboga using the Kanslibron photo, the Örebro C train log, and the cell tower log.",
        "Inspect the unlocked lease agreement and the surveillance photo of the red wooden sheds along the Svartån path toward Wadköping.",
        "The hideout is storage shed #07 along Svartån, a 15-minute walk east of Kanslibron.",
      ],
      stageHints: [
        {
          focusLabel: "Break the Arboga alibi",
          text: "Confront Martin Ekblad about the Arboga train using the Kanslibron photo, the Örebro C train log, and the cell tower log.",
        },
        {
          focusLabel: "Lease & surveillance photo",
          text: "Read the lease agreement and inspect the padlock and shoe prints on the surveillance photo of the sheds toward Wadköping.",
        },
        {
          focusLabel: "Shed number",
          text: "The hideout was storage shed #07.",
        },
      ],
      introAudioTranscript:
        "Stage Four. The shattered train alibi. While one suspect insists he was already aboard the regional train to Arboga, the footpath camera at Kanslibron, the rail logs from Örebro Central Station, and the base station at Stadsparken reveal an entirely different path. Break the alibi and identify the storage shed number along Svartån where the hideout is located.",
      englishIntroAudioUrl: "/audio/en/orebro/intro-etapp-4.mp3",
      success: "Storage shed #07 exposed — confront Martin about the shed and keycard #03, order NFC analysis on the brass weight, and file your final prosecution!",
    },
    "etapp-5": {
      title: "Stage 5 · Final Prosecution",
      prompt: "Compile the prosecution in The Hour Strikes by Svartån: culprit, motive, murder weapon, crime scene, time window, and decisive evidence.",
      hints: [
        "Confront Martin Ekblad with the lease for storage shed #07 and the coatroom attendant's statement about keycard #03.",
        "Send the brass weight from the search to NFC so the DNA and fingerprint report unlocks.",
        "Tie Martin Ekblad to the murder in the appraisal vault at 21:24 (window 21:15–21:40) with the grandfather clock's brass weight, the shed #07 seizure, and the NFC report.",
      ],
      stageHints: [
        {
          focusLabel: "Search of shed #07",
          text: "Confront Martin Ekblad about storage shed #07 using the lease agreement and the coatroom attendant's statement.",
        },
        {
          focusLabel: "NFC report on brass weight",
          text: "Order NFC analysis on the brass weight from storage shed #07 and wait for the final report.",
        },
        {
          focusLabel: "Final prosecution",
          text: "Prosecute Martin Ekblad for the murder in the appraisal vault at 21:24 (21:15–21:40) using the grandfather clock's brass weight to conceal the swapped 1784 movement and 380,000 SEK fraud.",
        },
      ],
      introAudioTranscript:
        "Stage Five. Final prosecution. With the search of storage shed seven by Wadköping and the forensic analysis of the brass weight, the entire chain of events along Svartån lies open. Present your full prosecution to the district attorney — culprit, motive, murder weapon, crime scene, time window, and the two most decisive pieces of evidence.",
      englishIntroAudioUrl: "/audio/en/orebro/intro-etapp-5.mp3",
      success: "Prosecution filed — playing the TV resolution!",
    },
  },
  solution: {
    brokenAlibi:
      "Martin claimed he left the gallery at 20:55 and caught the 21:14 train from Örebro C to Arboga, but his 21:14 ticket was never scanned. Instead, he was filmed on Kanslibron at 21:33 walking east along Svartån, his phone pinged Stadsparken/Wadköping at 21:48, and he only boarded the 22:14 train to Arboga.",
    motive:
      "To cover an urgent 380,000 SEK debt, Martin swapped the genuine 1784 movement in Hjälmar-kronometern for a modern replica and forged its provenance certificate. When Edvard uncovered the fraud and threatened to go to the police the next morning, Martin silenced him in the vault.",
    decisive:
      "The search of storage shed #07 by Svartån (Wadköping) recovered the grandfather clock's brass weight wrapped in green bench felt, the genuine 1784 movement, Edvard's binder, and keycard #03 — with Edvard's blood and Martin's DNA/thumbprints on the weight.",
    summary:
      "Martin Ekblad stole spare card #03 from the coatroom cabinet at 20:59, entered the appraisal vault at 21:18, and struck down Edvard Lindholm at 21:24 with the 1.8 kg brass weight from the vault's grandfather clock wrapped in green bench felt. At 21:33 he was caught on Kanslibron walking east along Svartån to his leased storage shed #07 near Wadköping, where he hid the murder weapon and 1784 movement before hurrying to Örebro C to catch the 22:14 train to Arboga.",
    reveal: [
      "At 20:59 Martin Ekblad took spare card #03 from the coatroom cabinet — four minutes after he claimed to have walked toward Örebro Central Station.",
      "At 21:08 Edvard called Martin about the swapped 1784 movement; both phones were connected to the same base station by Örebro Castle.",
      "At 21:18 the appraisal vault was unlocked with card #03, and at 21:24 the grandfather clock's right brass weight was wrenched off and wrapped in green bench felt.",
      "At 21:33 Martin was filmed on Kanslibron heading east along Svartån — the exact opposite direction of Örebro C — and 15 minutes later (21:48) his phone pinged Stadsparken/Wadköping beside storage shed #07.",
      "At 22:09 he bought a new ticket from a machine at Örebro C and boarded the 22:14 train to Arboga. The search of shed #07 recovered the brass weight (with Edvard's blood and Martin's DNA), keycard #03, and the genuine 1784 movement.",
    ],
    motives: {
      "motive-urverk-380": "Conceal the swapped 1784 movement and the forged 380,000 SEK appraisal certificate",
      "motive-akustik": "Dispute over acoustics and placement of the grandfather clock during the chamber recital",
      "motive-overtid": "Pay dispute and unpaid overtime ahead of the horology exhibition",
      "motive-privatkop": "Revenge for being denied a private purchase of Hjälmar-kronometern before auction",
    },
    decisiveOptions: {
      "decisive-lod-bod07": "Seizure in storage shed #07 (brass weight, 1784 movement & card #03) + NFC DNA",
      "decisive-kanslibron": "Kanslibron camera at 21:33 + unused 21:14 ticket to Arboga",
      "decisive-sms": "Edvard's unsent text draft to the estate administrator at 21:12",
    },
    prosecution: {
      culprit: ["martin", "martin ekblad", "ekblad"],
      motive: [
        "motive-urverk-380",
        "380 000",
        "380,000",
        "380000",
        "swapped movement",
        "replica",
        "provenance",
        "fraud",
        "debt",
        "hjälmar-kronometern",
      ],
      weapon: [
        "brass weight",
        "clock weight",
        "grandfather clock weight",
        "weight",
        "pendulum weight",
      ],
      scene: [
        "appraisal vault",
        "vault",
        "svartåns antikvariat",
        "gallery",
        "rear appraisal vault",
      ],
      window: ["21:24", "21:15–21:40", "21:15-21:40", "21.24", "21:18–21:27"],
    },
    resolution: {
      introText:
        "Rain falls quietly over Svartån and Örebro Castle as the prosecutor reviews your case count by count.",
      culprit: {
        correctLabel: "Martin Ekblad (auctioneer)",
        explanation:
          "Martin Ekblad was the only suspect with custody of Hjälmar-kronometern before the exhibition, the one who grabbed spare card #03 from the coatroom cabinet at 20:59, and the one whose train alibi to Arboga fell apart completely.",
      },
      motive: {
        correctLabel: "Swapped 1784 movement & forged 380,000 SEK appraisal certificate",
        explanation:
          "To cover an urgent 380,000 SEK collection demand, Martin swapped the genuine 1784 movement for a modern replica and forged the provenance certificate. When Edvard uncovered the fraud, he threatened to report it to police the next morning.",
      },
      weapon: {
        correctLabel: "Brass grandfather-clock weight (1.8 kg) wrapped in green bench felt",
        explanation:
          "Martin wrenched off the 1.8 kg right brass weight from the vault's antique grandfather clock (stopping it at exactly 21:24) and wrapped it in a torn strip of green workbench felt.",
      },
      scene: {
        correctLabel: "Appraisal vault at Svartåns Antikvariat & Kammargalleri",
        explanation:
          "The assault occurred inside the rear appraisal vault overlooking Svartån, which Martin entered unnoticed using stolen spare card #03 at 21:18.",
      },
      window: {
        correctLabel: "21:24 (forensic window 21:15–21:40)",
        explanation:
          "Card #03 unlocked the vault at 21:18, the grandfather clock's wall sensor and hands stopped at 21:24, and the exit toward Svartån was logged at 21:27.",
      },
      evidence: {
        correctLabel: "Seizure in storage shed #07 + NFC DNA on the brass weight (plus Kanslibron 21:33 & 22:14 train)",
        explanation:
          "The Kanslibron camera at 21:33, the Stadsparken/Wadköping cell tower at 21:48, and the unused 21:14 ticket led straight to storage shed #07, where the brass weight bearing Edvard's blood and Martin's DNA was seized.",
      },
      epilogue:
        "As dawn breaks over Örebro Castle and the dark waters of Svartån, Martin Ekblad sits in custody on probable cause for murder and aggravated fraud. The genuine 1784 movement is returned to the estate — and inside the appraisal vault, the grandfather clock stands frozen at 21:24 as a silent witness to the night time caught up with the forger.",
      audioTranscript:
        "The rain has eased over Örebro Castle and Svartån, and mist is slowly lifting off Kanslibron. Now the entire sequence of events is clear. For three weeks before the exhibition, auctioneer Martin Ekblad had sole custody of the rare eighteenth-century pocket watch Hjälmar-kronometern seventeen eighty-four. Cornered by an urgent collection demand of three hundred eighty thousand kronor, he swapped out the genuine movement for a modern replica and forged the provenance certificate. But on exhibition night, master watchmaker Edvard Lindholm opened the case with his loupe and saw right through the deception. At twenty fifty-eight, assistant Sanna Lindgren closed the exhibition hall and placed spare keycard number three in the coatroom cabinet. Just one minute later, Martin grabbed the card instead of walking to Örebro Central Station. At twenty-one eighteen he unlocked the appraisal vault, and at exactly twenty-one twenty-four he wrenched the heavy brass weight from the vault's grandfather clock, wrapped it in green workbench felt, and struck Edvard from behind. Six minutes after slipping out the side door, he was caught on the footpath camera at Kanslibron, walking east along Svartån in the exact opposite direction of the station. After a fifteen-minute walk he reached his leased storage shed number seven beside Stadsparken and Wadköping, hid the murder weapon, the keycard, and the genuine movement, and then hurried back to Örebro Central Station to catch the late train to Arboga at twenty-two fourteen. With the seizure in storage shed seven and the forensic analysis of the brass weight, the case of The Hour Strikes by Svartån is completely solved.",
      englishAudioUrl: "/audio/en/orebro/orebro-upplosning.mp3",
    },
  },
  missFeedback:
    "That lead doesn't quite line up — compare the timestamps in the vault log, the Kanslibron camera, and the Örebro C train logs with the actual walking and rail times in Örebro.",
  cooldownFeedback: "Take a brief pause and review the evidence before trying again.",
  catalog: {
    locationLabel: "Örebro Castle & Svartån · Närke",
    durationLabel: "75–105 min",
    playersLabel: "1–6 players",
    teaser:
      "On a rainy October evening beside Örebro Castle, a renowned master watchmaker is found lifeless in the appraisal vault by Svartån. A swapped 18th-century pocket watch, a forged 380,000 SEK provenance certificate, and a late crossing over Kanslibron shatter a carefully planned train alibi.",
    highlights: [
      "5 suspects with voiced interviews and fact-checked alibis around Örebro Castle, Järntorget, Stortorget, Kumla & Arboga",
      "NFC analysis of bench felt & brass clock weight, Kanslibron camera, Örebro C train logs & 8 hidden photo clues",
      "8-step TV resolution with narrated epilogue",
    ],
    badge: "Upcoming · Case File 10",
    giftPlaceholder: "Have a great mystery night in Örebro! Can you solve The Hour Strikes by Svartån?",
  },
  map: {
    regionLabel: "Örebro Castle, Svartån & Wadköping · Närke",
    waterLabels: ["SVARTÅN"],
    locations: {
      galleriet: { label: "The Gallery · Örebro Castle", sublabel: "Crime scene · vault by Svartån" },
      jarntorget: { label: "Järntorget · Kafé Svartåbrinken", sublabel: "200 m north · 2–3 min" },
      "stortorget-orebro": { label: "Stortorget · Hotell Kvarnbacken", sublabel: "350 m via Storbron · 4–5 min" },
      "kanslibron-cctv": { label: "Camera · Kanslibron", sublabel: "Surveillance photo over Svartån" },
      "orebro-c": { label: "Örebro Central Station", sublabel: "1.0 km · trains to Arboga 21:14 / 22:14" },
      "mast-svartan": { label: "Svartån / Castle Cell Tower", sublabel: "Cell tower log" },
      "wadkoping-bod07": { label: "Wadköping · Storage Shed #07", sublabel: "1.4 km along Svartån · seizure" },
    },
    routes: {
      "r-gal-jarntorget": { distanceLabel: "approx. 200 m", timeLabel: "2–3 min" },
      "r-gal-stortorget": { distanceLabel: "approx. 350 m", timeLabel: "4–5 min" },
      "r-gal-orebroc": { distanceLabel: "approx. 1.0 km", timeLabel: "12–15 min walk" },
      "r-gal-wadkoping": { distanceLabel: "approx. 1.4 km", timeLabel: "15–18 min walk" },
    },
  },
};
