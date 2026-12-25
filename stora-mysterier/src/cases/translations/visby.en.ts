import type { CaseTranslation } from "../localize";

/**
 * Full American English (en-US) translation of Case File 03 — Visby (visby-ringmur).
 */
export const visbyEn: CaseTranslation = {
  caseId: "visby-ringmur",
  locale: "en",
  title: "The Shadow Inside the Ring Wall",
  subtitle: "A case from the Visby archive",
  location: "Stora Torget & Visby Old Town, Gotland",
  duration: "90–150 minutes",
  victim: "Henrik Sandström, 61, chief antiquarian and owner of Gotlands Auktionskammare AB",
  disclaimer:
    "All people, companies, vessels, and events in this case are fictional. The locations in Visby — Stora Torget, Almedalen, Österport, Norderport, Visby Guest Harbor, and the medieval ring wall — are real.",
  intro:
    "On the late-summer evening of Friday, September 4, chief antiquarian Henrik Sandström is found dead inside the bolted vault chamber at Gotlands Auktionskammare AB by Stora Torget in Visby — and the priceless 14th-century silver Hanseatic Seal (catalog number G-17) has vanished without a trace. The main door to the showroom was bolted from the inside, yet the cobblestone alleys inside the ring wall hide more passages and shorter walking distances than anyone first realized. You have been handed sealed Case File 03.",
  missFeedback:
    "That claim holds up against those documents. Choose the right statement and combine the evidence that actually disproves it.",
  cooldownFeedback: "I'm not saying another word without my attorney.",
  catalog: {
    locationLabel: "Visby Old Town, Gotland",
    durationLabel: "90–150 minutes",
    playersLabel: "1–4 phones + optional TV",
    teaser:
      "During a private preview by Stora Torget in Visby, the chief antiquarian is found dead inside a vault bolted from within — and a 14th-century silver Hanseatic Seal is gone. Test five alibis against Visby's real walking distances, cellar access logs, and UV findings.",
    highlights: [
      "One-time purchase — no subscription",
      "1–4 phones play together in real time",
      "Optional big-screen evidence board on TV or computer",
      "Your game code stays active for 7 days once started",
    ],
    badge: "Case File 03",
    giftPlaceholder: "Happy holidays! Gather your friends and solve the mystery inside Visby's ring wall.",
  },
  suspects: {
    clara: {
      role: "Appraiser & Co-owner, Gotlands Auktionskammare AB",
      profile:
        "Sharp, methodical medieval specialist who has worked alongside Henrik for eleven years. Handles cataloging, provenance cards, and private previews ahead of the autumn auction.",
      claimedAlibi:
        "Claims she left the auction house at 20:40, walked nine minutes to her guesthouse outside Norderport, and stayed in her room from 20:50 all evening.",
      claims: {
        "clara-norderport": "I walked back to the guesthouse by Norderport at 20:40 and stayed there from 20:50 all evening.",
        "clara-kallare": "I never used the cellar passage toward S:ta Karins gränd that evening.",
        "clara-sigill": "The provenance for G-17 is completely clean — I have never accepted any advance payment.",
      },
      testimonyAudio: {
        durationHint: "0:35",
        transcript:
          "I closed the preview list at twenty forty and said good night to Henrik in the showroom. Then I walked calmly up toward Norderport — it takes about nine minutes from Stora Torget — and I was in my room by ten to nine. I stayed there for the rest of the evening. We barely ever use the cellar passage toward S:ta Karins gränd, and no, I was definitely not down there that night. As for the Hanseatic Seal G-17, I verified the catalog card myself. I have never taken a single krona in advance from anyone outside.",
        voiceDirection:
          "Controlled, articulate American female voice. Slight pause before denying the cellar passage. Measured certainty on the catalog card.",
        englishAudioUrl: "/audio/en/visby/testimony-clara.mp3",
      },
    },
    oskar: {
      role: "Private Collector & Medieval Historian from the Mainland",
      profile:
        "Well-known collector of Hanseatic silver artifacts. Had a loud argument with Henrik over the reserve price on G-17 during the 20:20 preview.",
      claimedAlibi:
        "Claims he left Stora Torget in anger at 20:45, walked the 16 minutes down to Visby Ferry Terminal, and boarded the evening ferry M/S Gutavåg departing at 21:30.",
      claims: {
        "oskar-farja": "I walked down to the ferry terminal at 20:45 and boarded M/S Gutavåg before 21:10.",
        "oskar-brak": "We only argued about the reserve price — I had no other dealings with Henrik.",
        "oskar-sigill": "I never tried to buy G-17 outside the auction.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Yes, I lost my temper at the preview, I won't hide that. Henrik had jacked up the reserve price on the Hanseatic Seal to a ridiculous level. But I walked out at quarter to nine, trekked all the way down to the Visby Ferry Terminal — a good fifteen minutes on foot — and boarded M/S Gutavåg before ten past nine. I was sitting in the ship's lounge when this happened.",
        voiceDirection:
          "Brisk, irritated academic male voice. Defensive about the argument, firm about boarding the ferry.",
        englishAudioUrl: "/audio/en/visby/testimony-oskar.mp3",
      },
    },
    sanna: {
      role: "Alarm Technician, Visby Fastighetslarm AB",
      profile:
        "Maintains magnetic locks and keyfob readers across several medieval stone cellars inside the ring wall. Knew the service code for the cellar door.",
      claimedAlibi:
        "Claims she finished an alarm service job by Österport at 20:55 and then walked straight to Kafé Muren by Almedalen, where she ate dinner from 21:11 to 21:25.",
      claims: {
        "sanna-osterport": "I serviced a client's alarm panel by Österport until 20:55 and then walked to Almedalen.",
        "sanna-bricka": "I have never handed out an unregistered spare keyfob for the cellar door.",
        "sanna-kafe": "I sat at Kafé Muren by Almedalen the entire time between 21:11 and 21:25.",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "I was on a service call by Österport until five to nine — it's right there in my digital work order. Afterward I walked down toward Almedalen and sat at Kafé Muren for a late dinner. Both the receipt and the waitress confirm I was there from eleven past nine until twenty-five past. And no, I never hand out spare keyfobs without a signature, though the auction house did ask for an extra spare fob back in the spring.",
        voiceDirection:
          "Practical, steady American female voice. Candid and slightly frustrated at being suspected.",
        englishAudioUrl: "/audio/en/visby/testimony-sanna.mp3",
      },
    },
    folke: {
      role: "Retired Goldsmith & Silver Conservator in Visby",
      profile:
        "Ran a silversmith workshop inside the ring wall for forty years. Wrote Henrik a sharp letter in August after a dispute over a medieval processional cross.",
      claimedAlibi:
        "Claims he took an evening stroll past Stora Torget at 20:48, was back home by Norderport by 21:00, and chatted with his neighbor from 21:10 to 21:22.",
      claims: {
        "folke-norderport": "I only walked past Stora Torget at 20:48 and was home by Norderport before 21:00.",
        "folke-brev": "My letter in August was about professional pride — not a threat against Henrik.",
        "folke-press": "I haven't touched a seal press in that vault chamber in over a year.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Henrik and I had our clashes, sure, I wrote him a blunt letter in August when he brushed off my assessment. But I'm sixty-eight years old and I live up by Norderport. I took my usual evening walk across Stora Torget around ten to nine, got home just before nine, and then stood out in the stairwell talking to my neighbor from ten past nine until twenty-two past. That's all there is to it.",
        voiceDirection:
          "Warm, gravelly older American male voice. Proud, slightly indignant, grounded.",
        englishAudioUrl: "/audio/en/visby/testimony-folke.mp3",
      },
    },
    nadia: {
      role: "Freelance Culture Journalist",
      profile:
        "Writing an investigative series on gray-market trade in medieval cultural artifacts on Gotland. Photographed G-17 during the preview despite the photo ban.",
      claimedAlibi:
        "Claims she left the preview at 20:35, walked down through Almedalen to Visby Guest Harbor (6 min from Stora Torget), and sent photos to her editor from there between 21:13 and 21:20.",
      claims: {
        "nadia-hamn": "I was down at Visby Guest Harbor from 21:05 and uploaded photos between 21:13 and 21:20.",
        "nadia-foto": "I only took stealth photos for my article — I didn't steal any seal.",
        "nadia-tips": "I received an anonymous tip that G-17 was going to disappear before the auction.",
      },
      testimonyAudio: {
        durationHint: "0:33",
        transcript:
          "I admit I snapped two quick cell phone photos of the seal even though photography was banned. I'm investigating black-market trade in medieval silver on Gotland, and I'd gotten a tip that the provenance on G-17 didn't add up. But I left Stora Torget at twenty thirty-five, grabbed a coffee by Almedalen, and then sat on the pier at Visby Guest Harbor sending image files to my newsroom between twenty-one thirteen and twenty-one twenty. The GPS data is still in the files.",
        voiceDirection:
          "Alert, articulate American female journalist. Fast-paced, candid about breaking the photo ban.",
        englishAudioUrl: "/audio/en/visby/testimony-nadia.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · The Vault Chamber at Stora Torget",
      summary: "Henrik Sandström was found at 21:42 inside the bolted vault chamber; the Hanseatic Seal G-17 is missing.",
      body: "At 21:42 the night watchman raised the alarm after seeing lights still burning in the vault chamber of Gotlands Auktionskammare AB by Stora Torget. The main door leading to the auction showroom was bolted from the inside with a manual deadbolt. Inside the chamber, Henrik Sandström lay deceased beside the display table. The glass case for the Hanseatic Seal G-17 (1340s, silver) stood open and empty. On the limestone floor lay Henrik's shattered pocket watch, and by the heavy oak door leading to the cellar passage lay a folded catalog card.",
      audioCaption: "Recorded crime scene report (forensics technician, Visby)",
      transcript:
        "Crime scene report, Case File 03. At twenty-one forty-two, the night watchman raised the alarm after lights remained on in the vault chamber of Gotlands Auktionskammare at Stora Torget. The main door to the showroom was bolted from the inside. Inside, chief antiquarian Henrik Sandström was found deceased beside the display table. The glass case for the fourteenth-century silver Hanseatic Seal G-17 stood open and empty. Henrik's shattered pocket watch lay on the limestone floor, and a folded catalog card was found near the cellar door leading to S:ta Karins gränd.",
      englishAudioUrl: "/audio/en/visby/report-brottsplats.mp3",
      stamp: "CASE FILE 03",
      source: "Gotland Police · Forensics Unit",
      fragments: {
        "frag-valv-1": {
          label: "Door status upon arrival",
          body: "The main door to the showroom was bolted from inside with a manual deadbolt. The cellar door toward S:ta Karins gränd has an automatic spring and magnetic lock that latches behind anyone passing through — but scuff marks on the threshold indicate someone wedged the door open.",
        },
        "frag-valv-2": {
          label: "Items on the display table",
          body: "An empty velvet-lined case for G-17, a notepad with UV-inspection notes, and an empty wooden stand where the auction house's heavy bronze seal press normally sits.",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Report · Wound Pattern",
      summary: "A single heavy blow to the back of the head with a heavy circular metal object (11 cm diameter, approx. 3 kg).",
      body: "Cause of death: severe cranial trauma from blunt force delivered from behind. The impact left a sharp circular metal edge measuring 11 cm in diameter with traces of oxidized bronze. The wound was inflicted by a heavy object weighing roughly 2.8–3.2 kg. Estimated time of death: 21:05–21:25. No defensive wounds on the hands — the victim likely knew the person who walked into the room.",
      audioCaption: "Recorded medical examiner's report",
      transcript:
        "Medical examiner's report, Case File 03. Cause of death: severe blunt-force trauma to the back of the skull. The impact shows a sharp circular metal rim eleven centimeters in diameter with traces of oxidized bronze, consistent with a heavy object weighing around three kilograms. Time of death is estimated between twenty-one oh-five and twenty-one twenty-five. There are no defensive injuries on the victim's hands, suggesting Henrik Sandström recognized whoever entered the vault.",
      englishAudioUrl: "/audio/en/visby/report-rattslakare.mp3",
      stamp: "FORENSIC MEDICINE",
      source: "Forensic Medicine Unit",
    },
    "photo-valv": {
      title: "Crime Scene Photo · The Vault Chamber at Stora Torget",
      summary: "Overview photo of the medieval limestone vault. Zoom in — inspect the details closely.",
      body: "Forensic photograph taken at 21:58 before any items were moved. Inspect the floor on the left, the open display case in the center, the floor by the rear door, and the wooden stand on the far right.",
      photo: {
        alt: "Crime scene photograph inside the medieval limestone vault at Gotlands Auktionskammare in Visby",
        hiddenClues: {
          "fickur-2114": "Shattered silver pocket watch on the limestone floor — hands stopped at exactly 21:14",
          "tom-monter-g17": "Empty velvet case for the Hanseatic Seal G-17 — no pry marks on the lock",
          "arkivlapp-dorr": "Folded catalog card dropped right in front of the cellar door (initialed C.E.)",
          "sigillpress-stall": "Heavy bronze seal press (2.9 kg) — set back crookedly with fresh wipe marks",
        },
      },
    },
    "larm-huvudsal": {
      title: "Alarm & Motion Log · Auction House",
      summary: "The showroom motion detector recorded silence after 20:45, but the vault vibration sensor triggered at 21:14.",
      body: "Visby Fastighetslarm AB's log shows the private preview ended at 20:40. The main showroom was empty from 20:45 onward. Inside the vault chamber, an independent vibration sensor mounted on the display table (set to silent logging mode during internal work) registered a heavy impact at 21:14:08.",
      table: {
        headers: ["Time", "Zone", "Event"],
        rows: [
          ["20:35", "Stora Torget Entrance", "Nadia Källström exits"],
          ["20:40", "Stora Torget Entrance", "Clara Engström locks main entrance"],
          ["20:45", "Showroom", "Oskar Lind let out by Henrik; showroom empty"],
          ["21:14", "Vault Chamber · Table", "Heavy impact / vibration pulse (silent mode)"],
          ["21:42", "Stora Torget Entrance", "Night watchman calls police"],
        ],
      },
      source: "Visby Fastighetslarm AB",
    },
    "karta-visby": {
      title: "Map & Real Walking Distances Inside the Ring Wall",
      summary: "Actual walking distances in Visby Old Town between Stora Torget, Almedalen, Österport, Norderport, and the harbor.",
      body: "Visby Old Town inside the 3.4 km medieval ring wall has narrow cobblestone alleys and short walking distances. All times below are measured at a normal walking pace (approx. 4.5 km/h) between Stora Torget and key case locations.",
      table: {
        headers: ["Route in Visby", "Distance", "Normal walking time"],
        rows: [
          ["Stora Torget ↔ Almedalen", "approx. 380 m", "5 min"],
          ["Stora Torget ↔ Österport", "approx. 350 m", "5 min"],
          ["Stora Torget ↔ Visby Guest Harbor", "approx. 440 m", "6 min"],
          ["Stora Torget ↔ Norderport", "approx. 680 m", "9 min"],
          ["Almedalen ↔ Norderport", "approx. 925 m", "12 min"],
          ["Stora Torget ↔ Visby Ferry Terminal", "approx. 1,300 m", "16 min"],
        ],
      },
      source: "Visby City Plan · Gotland Police",
    },
    "gastlista-visning": {
      title: "Visitor Log · Private Preview",
      summary: "Only five people besides Henrik had access to the evening preview of G-17.",
      body: "The private preview ran from 19:30 to 20:40. Henrik allowed guests to inspect the medieval Hanseatic Seal G-17 under glass. According to the guard sheet, everyone except Henrik exited the main entrance before 20:46.",
      table: {
        headers: ["Name", "Role", "Arrival", "Left entrance"],
        rows: [
          ["Clara Engström", "Co-owner / appraiser", "18:50", "20:40"],
          ["Oskar Lind", "Collector (mainland)", "19:35", "20:45"],
          ["Sanna Bergqvist", "Alarm technician (service check)", "19:20", "19:55"],
          ["Folke Håkansson", "Silver conservator", "19:40", "20:25"],
          ["Nadia Källström", "Culture journalist", "19:45", "20:35"],
        ],
      },
    },
    "passerlogg-kallare": {
      title: "Access Log · Cellar Door to S:ta Karins gränd",
      summary: "An unregistered spare keyfob (#07) unlocked the alley cellar door at 21:08 — six minutes before the attack.",
      body: "The rear door in the narrow cobblestone alley behind the auction house leads up a short stone staircase straight to the vault chamber's inner door. The reader logged a single unexpected entry that evening: spare keyfob #07 at 21:08:22.",
      table: {
        headers: ["Time", "Keyfob", "Registered holder", "Door"],
        rows: [
          ["18:48", "#01", "Henrik Sandström", "Cellar · In"],
          ["19:22", "#03", "Sanna Bergqvist (service)", "Cellar · In"],
          ["19:54", "#03", "Sanna Bergqvist (service)", "Cellar · Out"],
          ["21:08", "#07", "Spare keyfob (issued in April)", "Cellar · In"],
        ],
      },
      stamp: "KEY LEAD",
      source: "Visby Fastighetslarm AB",
    },
    "photo-grand": {
      title: "Scene Photo · Cellar Door in S:ta Karins gränd",
      summary: "Nighttime photo of the cellar entrance behind Stora Torget. Inspect the doorway and cobblestones closely.",
      body: "Photograph taken at 22:15 in S:ta Karins gränd. Examine the reader on the wall, the cobblestones at the threshold, and the pale tracks leading out of the alley.",
      photo: {
        alt: "The cellar door in the narrow cobblestone alley S:ta Karins gränd in Visby at night",
        hiddenClues: {
          "bricklasare-07": "Keyfob reader for the cellar door — logged spare keyfob #07 at 21:08",
          "fjaderkil-massing": "Brass spring wedge on the cobblestones — used to keep the cellar door from latching during exit",
          "kalkdamm-spar": "Pale limestone dust tracks from the cellar stairs turning north toward Nordergatan",
        },
      },
    },
    "photo-cctv": {
      title: "Surveillance Still · Alley Camera on S:t Hansgatan (21:19)",
      summary: "The camera captures a figure in a dark wool coat and pale scarf carrying a leather bag at 21:19.",
      body: "A shop camera at the corner of S:t Hansgatan, 90 meters from S:ta Karins gränd, caught a lone figure hurrying north toward Norderport at 21:19:04 — five minutes after the impact in the vault chamber.",
      photo: {
        alt: "Surveillance camera image from a cobblestone alley in Visby at night at 21:19",
        hiddenClues: {
          "cctv-gestalt-2119": "Figure in a dark tailored wool coat, pale scarf, and small leather bag heading toward Norderport at 21:19",
        },
      },
    },
    "farjelogg-oskar": {
      title: "Boarding Log · M/S Gutavåg (Visby Ferry Terminal)",
      summary: "Oskar Lind's ticket was scanned at the ferry terminal at 21:06 — a 16-minute walk from Stora Torget.",
      body: "The ferry operator Gotlandslinjen AB (fictional) confirms that Oskar Lind passed the boarding gate for M/S Gutavåg at 21:06:19 and remained aboard until departure at 21:30. Because the walk from the ferry terminal to Stora Torget takes 16 minutes, it was physically impossible for Oskar to be in the vault chamber at 21:14.",
      table: {
        headers: ["Time", "Location", "Verification"],
        rows: [
          ["20:45", "Stora Torget", "Leaves the auction house"],
          ["21:06", "Visby Ferry Terminal (1.3 km)", "Ticket scanned boarding M/S Gutavåg"],
          ["21:15", "M/S Gutavåg · Cafeteria", "Card purchase: coffee & sandwich (68 SEK)"],
          ["21:30", "Visby Harbor", "Vessel departs for the mainland"],
        ],
      },
      source: "Gotlandslinjen AB",
    },
    "kvitto-sanna": {
      title: "Work Order & Receipt · Sanna Bergqvist",
      summary: "Sanna wrapped up service by Österport at 20:55 and paid for dinner at Kafé Muren by Almedalen at 21:24.",
      body: "Digital work order #4418 shows Sanna Bergqvist signed off on an alarm system near Österport at 20:55. The waitress at Kafé Muren (Almedalen, 5 min from Stora Torget) confirms Sanna sat at the window table without leaving from 21:11 until she paid the check at 21:24.",
      table: {
        headers: ["Time", "Location", "Verification"],
        rows: [
          ["20:55", "Österport (client panel)", "Digital work order #4418 signed"],
          ["21:11", "Kafé Muren, Almedalen", "Order: fish soup & sparkling water"],
          ["21:24", "Kafé Muren, Almedalen", "Card payment 185 SEK approved"],
        ],
      },
    },
    "vittne-folke": {
      title: "Witness Statement · Neighbor by Norderport (Folke)",
      summary: "Neighbor Astrid Sjöman confirms talking with Folke in the entryway by Norderport from 21:10 to 21:22.",
      body: "Folke's neighbor in the building just inside Norderport states she ran into Folke in the stairwell at 21:10 returning from her evening walk, and that they stood talking about roof repairs all the way until 21:22 when the TV news started. Norderport is a 9-minute walk (680 m) from Stora Torget.",
      source: "Interview Protocol · Gotland Police",
    },
    "gps-nadia": {
      title: "File Metadata & GPS Log · Nadia Källström",
      summary: "Nadia's cell phone uploaded three high-res image files from Visby Guest Harbor at 21:13, 21:16, and 21:19.",
      body: "The newsroom server log confirms Nadia Källström uploaded two photos and a two-minute voice memo from GPS coordinates at Visby Guest Harbor (440 m / 6 min from Stora Torget) between 21:13 and 21:19.",
      table: {
        headers: ["Time", "File", "GPS Position"],
        rows: [
          ["21:13:12", "visby-hamn-01.jpg", "Visby Guest Harbor, north pier"],
          ["21:16:04", "rostanteckning-g17.m4a", "Visby Guest Harbor, north pier"],
          ["21:19:41", "visby-hamn-02.jpg", "Visby Guest Harbor, north pier"],
        ],
      },
    },
    "pensionat-logg": {
      title: "Guest Ledger & Entry Log · Pensionat Norderport",
      summary: "Clara's room code was logged at the front door at 20:51 — and again at 21:29 after a 25-minute gap.",
      body: "The small guesthouse just outside Norderport uses an electronic keypad on the front door. Clara's code was entered at 20:51 — and then entered again coming back IN through the front door at 21:29 (exactly 10 minutes after the S:t Hansgatan CCTV still at 21:19). A ground-floor guest heard the front door quietly close around 21:00.",
      table: {
        headers: ["Time", "Code", "Direction"],
        rows: [
          ["20:51", "Room 4 (C. Engström)", "In through front door"],
          ["~21:00", "Manual thumb-turn inside", "Out (not keypad-logged, heard by guest)"],
          ["21:29", "Room 4 (C. Engström)", "In through front door"],
        ],
      },
    },
    "kvitto-bricka-07": {
      title: "Sign-Out Receipt · Spare Keyfob #07 (April)",
      summary: "Clara Engström personally signed out spare keyfob #07 for the cellar door on April 14.",
      body: "From Visby Fastighetslarm AB's archive: on April 14, Gotlands Auktionskammare AB ordered an extra spare keyfob (#07) citing summer deliveries. The receipt is signed by Clara Engström.",
      stamp: "SIGNED C.E.",
    },
    "sms-sanna-clara": {
      title: "Text Thread · Sanna Bergqvist & Clara Engström",
      summary: "In April, Clara specifically asked that spare keyfob #07 not be listed under her name.",
      body: "Excerpt from Sanna Bergqvist's work cell phone from April, when the spare fob was programmed for the cellar door facing S:ta Karins gränd.",
      smsThread: [
        { sender: "Clara", time: "Apr 14 11:12", text: "Hi Sanna, could you add an extra fob for the cellar door? We need a spare for summer." },
        { sender: "Sanna", time: "Apr 14 11:18", text: "Sure thing, I'll program fob #07. Should I put your name on the registry?" },
        { sender: "Clara", time: "Apr 14 11:20", text: "Just list it as 'Spare keyfob' so anyone at the office can grab it for deliveries." },
      ],
    },
    "labb-sigillpress-bestallning": {
      title: "Forensic Lab Request · The Bronze Seal Press",
      summary: "Order trace analysis on the heavy bronze press (2.9 kg) and the brass wedge from the alley.",
      body: "The seal press in the vault chamber sat crookedly on its wooden stand with fresh wipe marks. Submit it along with the spring wedge from S:ta Karins gränd to the forensics lab for blood, DNA, and trace analysis.",
      lab: {
        pendingText: "Submit the bronze press and brass wedge to the forensics lab for blood and trace analysis.",
      },
    },
    "labb-sigillpress-resultat": {
      title: "Lab Report · Bronze Seal Press & Brass Wedge",
      summary: "Microscopic traces of Henrik's blood and gray wool fibers from a dark coat were recovered beneath the press base.",
      body: "Analysis of the seal press's circular 11 cm bronze base (2.9 kg) revealed wiped-down but clear blood traces belonging to Henrik Sandström. Caught under the grooved rim were two dark-gray merino wool fibers along with fine silver polish residue. The brass wedge from the alley carried the same limestone dust found on the cellar stairs.",
      stamp: "LAB CONFIRMED",
      source: "NFC · National Forensics Center",
    },
    "exhibit-uv-rapport": {
      title: "UV Inspection · Presentation Box for G-17",
      summary: "Under UV light, the seal box's original inventory stamp was scraped off and rewritten.",
      body: "Photograph from Henrik's workbench under UV light. Henrik began inspecting the wooden box and catalog card for the Hanseatic Seal G-17 at 20:48 — UV light reveals a scraped-off older catalog number showing the original had been paper-swapped with a forged provenance.",
      photo: {
        alt: "UV light inspection of the wooden box and wax impression for Hanseatic Seal G-17",
      },
    },
    "mastlogg-visby": {
      title: "Cell Tower Log · Visby Innerstad Öst",
      summary: "Clara's cell phone connected to the tower covering Stora Torget at 21:12 and 21:18 — not Norderport.",
      body: "Carrier cell-tower data shows Clara Engström's phone left the Norderport sector at 21:03 and connected to sector tower 'Visby Innerstad Öst' (covering Stora Torget and S:ta Karins gränd) at 21:12 and 21:18, before returning to Norderport at 21:28.",
      table: {
        headers: ["Time", "Subscriber", "Cell Tower", "Coverage Area"],
        rows: [
          ["20:52", "Clara Engström", "Visby Norderport", "Pensionat Norderport"],
          ["21:12", "Clara Engström", "Visby Innerstad Öst", "Stora Torget / S:ta Karins gränd"],
          ["21:18", "Clara Engström", "Visby Innerstad Öst", "Stora Torget / S:ta Karins gränd"],
          ["21:28", "Clara Engström", "Visby Norderport", "Pensionat Norderport"],
        ],
      },
      stamp: "TELECOM DATA",
    },
    "teknisk-lasrapport": {
      title: "Locksmith Assessment · The 'Locked Room'",
      summary: "Henrik bolted the main door himself — the killer entered and exited via the cellar door using a spring wedge.",
      body: "The locksmith confirms Henrik routinely threw the deadbolt toward the empty showroom when working late on UV checks. The rear cellar door was unlocked with fob #07 at 21:08, secretly propped during the escape with a small brass wedge (which fell onto the cobblestones at 21:19), allowing the spring latch to snap shut quietly behind the killer — making the chamber appear completely sealed from inside.",
      source: "Gotlands Lås & Beslag (fictional specialist)",
    },
    "brev-folke": {
      title: "Letter from Folke Håkansson (August 18)",
      summary: "A sharp professional letter about a 15th-century cross — a red herring with no link to G-17.",
      body: "“Henrik, you cannot brush off forty years of craftsmanship with a shrug. That medieval cross in the summer catalog was repaired in the 1800s and you know it. If you keep cutting corners on provenance, I will raise it openly at the autumn meeting. / Folke”",
    },
    "labb-fiber-bestallning": {
      title: "Forensic Lab Request · Limestone Dust & Wool Fibers",
      summary: "Compare the limestone dust on Clara's boots and the wool fibers from the bronze press.",
      body: "Police seized a pair of damp leather boots and a dark-gray wool coat from Room 4 at Pensionat Norderport. Request comparative lab analysis against the traces in S:ta Karins gränd and on the seal press.",
      lab: {
        pendingText: "Submit Clara's wool coat and boots for comparative trace analysis against the crime scene.",
      },
    },
    "labb-fiber-resultat": {
      title: "Lab Report · Coat Fibers & Limestone Dust (Match)",
      summary: "Full match: the merino wool fibers on the bronze press and limestone dust on the boots tie Clara to the vault.",
      body: "The two dark-gray merino wool fibers from the base of the seal press match Clara Engström's coat chemically and microscopically. Fresh mortar and limestone dust identical to the cellar stairs toward S:ta Karins gränd was also found on her left boot sole.",
      stamp: "FULL MATCH",
    },
    "exhibit-anteckning": {
      title: "Henrik's Final Note & Catalog Card G-17",
      summary: "Henrik's handwritten note from 20:52 reveals he caught Clara's altered provenance card.",
      body: "Found beside the UV lamp in the vault chamber: at 20:52 Henrik noted that the catalog card for Hanseatic Seal G-17 had been altered by 'C.E.' three days before the auction, and that an off-the-books advance deal existed with an unknown front in the Baltics.",
      photo: {
        alt: "Antiquarian catalog card and handwritten note on an oak table beside a magnifying glass",
      },
    },
    "bankutdrag-clara": {
      title: "Bank Statement · Clara Engström's Side Account",
      summary: "Two deposits totaling 85,000 SEK (50,000 + 35,000 SEK) from Baltisk Antikvitetsförmedling KB.",
      body: "Financial crimes investigators traced two wire transfers to a separate savings account in Clara Engström's name. The sender is front company Baltisk Antikvitetsförmedling KB, with the reference 'Advance option item G-17'.",
      table: {
        headers: ["Date", "Sender", "Reference", "Amount"],
        rows: [
          ["Aug 22", "Baltisk Antikvitetsförmedling KB", "Advance option G-17 (part 1)", "+50,000 SEK"],
          ["Sep 1", "Baltisk Antikvitetsförmedling KB", "Final delivery G-17 (part 2)", "+35,000 SEK"],
          ["Total", "Advance received", "Item G-17", "85,000 SEK"],
        ],
      },
      stamp: "FINANCIAL CRIME",
    },
    "sms-clara-bulvan": {
      title: "Encrypted Message Log · Clara & 'B.A.F.'",
      summary: "The buyer demanded delivery of the Hanseatic Seal before Monday's auction — or they'd report the 85,000 SEK advance.",
      body: "Recovered message thread from a secondary cell phone found inside Clara's suitcase at Pensionat Norderport.",
      smsThread: [
        { sender: "B.A.F.", time: "Sep 3 18:10", text: "85,000 SEK is sitting in your account. We want G-17 before the auction opens Monday." },
        { sender: "Clara", time: "Sep 3 18:24", text: "Henrik wants to double-check the box under UV tomorrow evening. Give me until Saturday morning." },
        { sender: "B.A.F.", time: "Sep 4 19:05", text: "No excuses. If he pulls the lot, your board gets the receipts for the advance." },
      ],
    },
    "sms-henrik-clara": {
      title: "Text Message · Henrik to Clara at 20:54",
      summary: "Henrik texted Clara at 20:54 that the UV check exposed the forged card and he would call police at 21:30.",
      body: "The final message from Henrik Sandström's cell phone, sent at 20:54 — six minutes before the guesthouse witness heard the front door close at Norderport.",
      smsThread: [
        { sender: "Henrik", time: "Sep 4 20:54", text: "Clara, I'm in the vault with the UV lamp. The provenance card on G-17 has been rewritten. Come back or I call the police at 21:30." },
      ],
    },
    "skuldregister-clara": {
      title: "Debt Enforcement & Mortgage Extract · Clara Engström",
      summary: "Clara faced forced foreclosure on her summer cottage after a failed renovation.",
      body: "Financial review shows Clara had overdue contractor invoices and a called-in second mortgage exceeding 240,000 SEK. The 85,000 SEK advance was immediately used to pay off the most urgent debt on September 2.",
    },
    "tips-nadia": {
      title: "Nadia's Tip Email (September 2)",
      summary: "An anonymous tip warned Nadia that G-17 was already promised to a foreign buyer.",
      body: "Nadia turned over the anonymous email that led her to cover the preview: “Take a closer look at the catalog card for G-17 in Visby. The seal won't even reach the auction block Monday — it's already been paid for under the table.”",
    },
    "vittne-pensionat": {
      title: "Witness Statement · Guest at Pensionat Norderport",
      summary: "The guest in Room 1 saw Clara hurry out in a dark coat at 21:00 and return breathless with a leather bag at 21:29.",
      body: "A vacationer on the ground floor confirms seeing the woman from Room 4 walk out the front entrance in a dark wool coat and pale scarf at exactly 21:00 (holding a cell phone), and return flushed and out of breath at 21:29 carrying a small leather bag. The distance between Norderport and Stora Torget is 9 minutes each way.",
    },
    "husrannsakan-rum4": {
      title: "Seizure Report · Room 4, Pensionat Norderport",
      summary: "The Hanseatic Seal G-17 was found stitched into the lining of Clara's leather bag alongside spare keyfob #07.",
      body: "During the search of Room 4 at Pensionat Norderport, police recovered both the stolen 14th-century seal G-17 (wrapped in a pale silk scarf inside a leather bag) and spare keyfob #07. Every link in the timeline between 20:54 and 21:29 matches Visby's walking distances to the minute.",
      stamp: "SEIZED",
    },
  },
  testimonies: {
    "test-clara-norderport": {
      title: "Clara's Norderport alibi collapses",
      body: "Confronted with the 21:29 keypad entry and the Visby Innerstad Öst cell tower pings at 21:12/21:18, Clara admits walking back toward Stora Torget after 21:00, but denies violence.",
    },
    "test-clara-kallare": {
      title: "Clara admits to fob #07 and the cellar passage",
      body: "Faced with the April 14 sign-out receipt and the 21:08 access log, Clara admits opening the cellar door with spare keyfob #07.",
    },
    "test-clara-sigill": {
      title: "Clara breaks down over the 85,000 SEK trail",
      body: "Confronted with the 85,000 SEK bank statement from Baltisk Antikvitetsförmedling KB and Henrik's 20:54 text, Clara confesses to selling advance rights to G-17.",
    },
    "test-oskar-farja": {
      title: "Oskar cleared via M/S Gutavåg",
      body: "The 21:06 boarding scan at the ferry terminal (16 min from Stora Torget) and 21:15 cafeteria receipt clear Oskar completely.",
    },
    "test-sanna-osterport": {
      title: "Sanna's evening at Österport and Almedalen confirmed",
      body: "Work order #4418 at Österport (20:55) and the receipt from Kafé Muren (21:11–21:25) clear Sanna completely.",
    },
    "test-sanna-bricka": {
      title: "Sanna confirms Clara ordered keyfob #07",
      body: "Sanna produces the text thread where Clara asked for keyfob #07 to be logged anonymously as a spare fob.",
    },
    "test-folke-norderport": {
      title: "Folke cleared by his Norderport neighbor",
      body: "The neighbor's statement covering 21:10–21:22 by Norderport (9 min from Stora Torget) clears Folke completely.",
    },
    "test-nadia-hamn": {
      title: "Nadia cleared via harbor GPS uploads",
      body: "The server log showing GPS coordinates at Visby Guest Harbor from 21:13 to 21:19 (6 min away) proves Nadia wasn't in the vault at 21:14.",
    },
  },
  interrogations: {
    "int-clara-norderport": {
      success: "The color drains from Clara's face when the 21:12/21:18 Stora Torget cell-tower pings and 21:29 keypad entry hit the table.",
    },
    "int-clara-kallare": {
      success: "The April 14 sign-out sheet and 21:08 access log force Clara to admit she used spare keyfob #07.",
    },
    "int-clara-sigill": {
      success: "Faced with the 85,000 SEK bank statement and Henrik's 20:54 text, Clara's entire defense collapses.",
    },
    "int-oskar-farja": {
      success: "Oskar's M/S Gutavåg boarding at 21:06 holds solid against the 16-minute walk.",
    },
    "int-sanna-osterport": {
      success: "The Österport work order and dinner at Kafé Muren by Almedalen clear Sanna.",
    },
    "int-sanna-bricka": {
      success: "Sanna points straight to how Clara had keyfob #07 registered without a name.",
    },
    "int-folke-norderport": {
      success: "The neighbor's statement for 21:10–21:22 at Norderport rules Folke out.",
    },
    "int-nadia-hamn": {
      success: "GPS-stamped uploads from Visby Guest Harbor between 21:13 and 21:19 clear Nadia.",
    },
  },
  timeline: {
    "tl-visning-slut": {
      title: "Preview wraps up at Stora Torget",
      detail: "Clara locks the main door facing Stora Torget; Oskar leaves at 20:45.",
    },
    "tl-sms-2054": {
      title: "Henrik exposes the forged provenance card",
      detail: "Henrik texts Clara about the UV discovery on G-17 and threatens to call police at 21:30.",
    },
    "tl-oskar-ombord": {
      title: "Oskar Lind boards M/S Gutavåg",
      detail: "Ticket scanned at Visby Ferry Terminal (16 min from Stora Torget).",
    },
    "tl-bricka-07": {
      title: "Spare keyfob #07 unlocks the cellar door",
      detail: "The rear door facing S:ta Karins gränd opens six minutes before the attack.",
    },
    "tl-overfall-2114": {
      title: "The attack in the vault chamber",
      detail: "Henrik's pocket watch shatters at 21:14 and the vibration sensor logs a heavy impact.",
    },
    "tl-clara-retur": {
      title: "Figure in dark coat caught on CCTV",
      detail: "The S:t Hansgatan camera captures the flight north toward Norderport; Clara enters the guesthouse at 21:29.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Vault Chamber at Stora Torget",
      prompt: "At what exact time did the attack occur inside the vault chamber? Enter the timestamp you can prove.",
      placeholder: "Time (e.g. 21:00)",
      answers: ["21:14", "2114", "21.14", "21:14:08", "9:14", "9:14 pm"],
      hints: [
        "Compare the vibration sensor in the alarm log with the objects in the vault crime scene photo.",
        "Zoom in on the bottom left of the crime scene photo — Henrik's shattered pocket watch stopped in the exact same minute.",
        "The attack occurred at 21:14.",
      ],
      stageHints: [
        {
          focusLabel: "Crime Scene Photo · Vault Chamber",
          text: "Zoom in on the vault crime scene photo — a shattered object on the limestone floor reveals the exact time.",
        },
        {
          focusLabel: "Alarm log & crime scene",
          text: "Compare the vibration sensor in the alarm log with the crime scene report.",
        },
        {
          focusLabel: "Pocket watch & vibration sensor",
          text: "Both the pocket watch in the lower left of the photo and the display table vibration sensor point to the same minute shortly after nine.",
        },
        {
          focusLabel: "21:14",
          text: "The attack occurred at 21:14 — enter 21:14 to open Envelope 2.",
        },
      ],
      introAudioTranscript:
        "Case file three. Stage one. The vault chamber at Stora Torget. On a late-summer evening in Visby, chief antiquarian Henrik Sandström is found dead inside the locked vault at Gotlands Auktionskammare, and the medieval silver Hanseatic Seal is gone. Examine the crime scene, the alarm log, and the shattered watch to pin down the exact minute the evening ended in the vault.",
      englishIntroAudioUrl: "/audio/en/visby/intro-etapp-1.mp3",
      success: "Time of attack confirmed at 21:14. Envelope 2 is now open.",
    },
    "etapp-2": {
      title: "Stage 2 · The Alleys Inside the Ring Wall",
      prompt: "What is the number of the spare keyfob that unlocked the cellar door to S:ta Karins gränd at 21:08?",
      placeholder: "Keyfob number (e.g. 01)",
      answers: ["07", "#07", "7", "fob 07", "fob 7", "keyfob 07", "keyfob 7", "spare fob 07", "spare keyfob 07"],
      hints: [
        "Check the access log for the cellar door facing S:ta Karins gränd — only one keyfob was logged after nine.",
        "Cross-reference the log with the April 14 sign-out receipt and Sanna's text thread.",
        "It was spare keyfob #07 (enter 07).",
      ],
      stageHints: [
        {
          focusLabel: "Access log & alley photo",
          text: "Examine both the access log and the photo from S:ta Karins gränd to see which keyfob was used at 21:08.",
        },
        {
          focusLabel: "The April spare keyfob",
          text: "At 21:08, the log shows an unregistered spare keyfob that Clara signed out on April 14.",
        },
        {
          focusLabel: "#07",
          text: "Enter 07 for spare keyfob #07 to open the next envelope.",
        },
      ],
      introAudioTranscript:
        "Stage two. The alleys inside the ring wall. Now we test the five suspects' movements against Visby's real walking distances between Stora Torget, Almedalen, Österport, Norderport, and the ferry terminal. Behind the vault, a narrow cobblestone alley leads to a cellar door that opened six minutes before the attack. Find out which keyfob was used.",
      englishIntroAudioUrl: "/audio/en/visby/intro-etapp-2.mp3",
      success: "Spare keyfob #07 traces back to Clara Engström. Envelope 3 is now open.",
    },
    "etapp-3": {
      title: "Stage 3 · The Locked-Room Trick",
      prompt: "Which heavy object from inside the vault chamber was used as the murder weapon according to the medical examiner and lab report?",
      placeholder: "Object (e.g. candlestick)",
      answers: ["seal press", "bronze seal press", "the bronze seal press", "bronze press", "press"],
      hints: [
        "Send the trace request from the vault chamber to the forensics lab and compare it with the medical examiner's 11 cm circular metal imprint.",
        "Look at the wooden stand on the right side of the vault crime scene photo.",
        "The weapon was the heavy bronze seal press (2.9 kg).",
      ],
      stageHints: [
        {
          focusLabel: "Forensic lab",
          text: "Submit the lab request on the object from the vault chamber and wait for the result while reviewing the cell tower log.",
        },
        {
          focusLabel: "11 cm circular bronze base",
          text: "The medical examiner found oxidized bronze in the wound — the lab report links a 2.9 kg item from the vault bench.",
        },
        {
          focusLabel: "Seal press",
          text: "Enter seal press (or bronze seal press) to unlock Envelope 4.",
        },
      ],
      introAudioTranscript:
        "Stage three. The locked-room trick. The main door was bolted from inside, yet the cellar door and the brass spring wedge in the alley explain how the killer slipped in and out without leaving the door unlocked. Send your finds to the forensics lab and identify which object inside the vault chamber was used as the weapon.",
      englishIntroAudioUrl: "/audio/en/visby/intro-etapp-3.mp3",
      success: "The bronze seal press is confirmed as the murder weapon. Envelope 4 is now open.",
    },
    "etapp-4": {
      title: "Stage 4 · Trail of the Hanseatic Seal G-17",
      prompt: "How much in SEK did the culprit receive in advance payments from Baltisk Antikvitetsförmedling KB?",
      placeholder: "Amount in SEK (e.g. 50 000)",
      answers: ["85 000", "85000", "85,000", "85 000 sek", "85000 sek", "85,000 sek", "eighty-five thousand"],
      hints: [
        "Add up the two wire transfers on Clara's side account from Baltisk Antikvitetsförmedling KB.",
        "The total also appears in the encrypted message thread with 'B.A.F.' from September 3.",
        "The advance totaled 85,000 SEK (50,000 + 35,000 SEK).",
      ],
      stageHints: [
        {
          focusLabel: "Bank statement & messages",
          text: "Review Clara's bank statement and the recovered messages from her second phone.",
        },
        {
          focusLabel: "Two installments",
          text: "Add the August 22 transfer (50,000 SEK) and the September 1 transfer (35,000 SEK).",
        },
        {
          focusLabel: "85,000 SEK",
          text: "Enter 85,000 to advance to the final prosecution.",
        },
      ],
      introAudioTranscript:
        "Stage four. Trail of the Hanseatic Seal G-17. You now know when and how the murder happened — but why did someone risk everything to silence Henrik on this specific night? Follow the money trail, Henrik's UV note, and the final messages before you bring your prosecution.",
      englishIntroAudioUrl: "/audio/en/visby/intro-etapp-4.mp3",
      success: "The motive is locked in: 85,000 SEK in advance payments for Hanseatic Seal G-17. Time to prosecute.",
    },
    "etapp-5": {
      title: "Stage 5 · Bring Charges",
      prompt: "Compile your six-point prosecution: culprit, motive, weapon, crime scene, time window, and decisive evidence.",
      hints: [
        "Confront Clara with the bank statement and Henrik's 20:54 text if you haven't unlocked the Room 4 seizure yet.",
        "Connect Clara Engström to the 85,000 SEK advance, bronze seal press, Stora Torget vault chamber, and 21:14.",
        "Select the strongest technical evidence: cell tower log, keyfob #07, seal press lab report, and Room 4 seizure.",
      ],
      stageHints: [
        {
          focusLabel: "Final interrogation",
          text: "Confront Clara on her claim about G-17 using the bank statement and Henrik's 20:54 text.",
        },
        {
          focusLabel: "Six prosecution points",
          text: "Culprit: Clara Engström. Motive: hide forged provenance & 85,000 SEK advance. Weapon: bronze seal press. Scene: vault chamber at Stora Torget. Time: 21:14.",
        },
        {
          focusLabel: "Decisive evidence",
          text: "Cite the cell tower log (Visby Innerstad Öst), cellar access log (#07), seal press lab report, and Room 4 seizure.",
        },
      ],
      introAudioTranscript:
        "Stage five. The prosecution. Every piece of the puzzle inside Visby's ring wall is now on the table. Tie the culprit to the motive, the weapon, the crime scene, the time window, and the decisive evidence. Gather your team and present your case.",
      englishIntroAudioUrl: "/audio/en/visby/intro-etapp-5.mp3",
      success: "Your prosecution holds up in court. The case at Stora Torget in Visby is solved!",
    },
  },
  solution: {
    brokenAlibi:
      "Clara claimed she stayed at the Norderport guesthouse from 20:50, but the 21:12/21:18 cell tower pings, keyfob #07 at 21:08, and the 21:29 front-door entry shatter her alibi.",
    motive:
      "Hide the rewritten provenance card for Hanseatic Seal G-17 and the 85,000 SEK advance from Baltisk Antikvitetsförmedling KB.",
    decisive:
      "Cell tower Visby Innerstad Öst at 21:12/21:18, spare keyfob #07 at 21:08, the bronze press lab report, and recovering G-17 in Room 4.",
    summary:
      "Clara Engström had accepted 85,000 SEK in advance to smuggle out Hanseatic Seal G-17 before the auction. When Henrik Sandström uncovered the altered catalog card under UV light at 20:54, Clara walked back from Norderport, used spare keyfob #07 in S:ta Karins gränd at 21:08, struck Henrik down with the 2.9 kg bronze seal press at 21:14, and left the cellar door seemingly locked using a brass wedge.",
    reveal: [
      "At 20:54, Henrik Sandström discovered under UV light that Clara had rewritten the provenance card for G-17.",
      "Clara left Pensionat Norderport at 21:00, walked 9 minutes to Stora Torget, and unlocked the cellar door with spare keyfob #07 at 21:08.",
      "At 21:14 she struck Henrik with the vault's 2.9 kg bronze seal press and slipped G-17 into her leather bag.",
      "The cellar door's spring latch combined with Henrik's own deadbolt to the showroom created the illusion of a locked room.",
      "Cell tower Visby Innerstad Öst (21:12/21:18), CCTV at 21:19, wool fibers on the press, and the Room 4 seizure seal her guilt.",
    ],
    motives: {
      "motive-clara-85000": "Hide forged provenance on G-17 and the 85,000 SEK advance from Baltisk Antikvitetsförmedling KB",
      "motive-oskar-pris": "Revenge over the high reserve price on Hanseatic Seal G-17",
      "motive-folke-kors": "Old professional dispute over a repaired 15th-century cross from August",
      "motive-nadia-scoop": "Steal the seal to land a major journalistic scoop",
    },
    decisiveOptions: {
      "decisive-visby-tech": "Cell tower Visby Innerstad Öst (21:12/21:18), fob #07 (21:08), bronze press lab report & Room 4 seizure",
      "decisive-oskar-brak": "Oskar argued with Henrik at 20:20 and therefore must have turned back from the ferry",
      "decisive-sanna-kod": "Sanna knew the alarm system and passed by Österport at 20:55",
      "decisive-nadia-foto": "Nadia broke the photography ban during the preview",
    },
    prosecution: {
      culprit: ["clara", "clara engström", "clara engstrom", "engström", "engstrom"],
      motive: ["85 000", "85000", "85,000", "advance", "provenance", "forged", "baltisk", "g-17", "debt"],
      weapon: ["seal press", "bronze", "bronze press", "press"],
      scene: ["vault chamber", "vault", "auction house", "stora torget"],
      window: ["21:14", "2114", "21.14", "21:08", "21:10", "9:14"],
    },
    resolution: {
      introText: "The prosecutor weighs your charges point by point against the trail inside Visby's ring wall.",
      culprit: {
        correctLabel: "Clara Engström (appraiser and co-owner)",
        explanation:
          "Clara built a Norderport alibi at 20:51, but spare keyfob #07 at 21:08, cell tower Visby Innerstad Öst at 21:12/21:18, CCTV at 21:19, and the 21:29 keypad entry tie her straight to the vault chamber.",
      },
      motive: {
        correctLabel: "Hide rewritten provenance for G-17 and an 85,000 SEK advance",
        explanation:
          "Clara had received 85,000 SEK (50,000 + 35,000 SEK) from Baltisk Antikvitetsförmedling KB to smuggle out the Hanseatic Seal before the auction. When Henrik uncovered the tampering under UV light at 20:54, he threatened to call police at 21:30.",
      },
      weapon: {
        correctLabel: "Heavy bronze seal press (2.9 kg, 11 cm circular base)",
        explanation:
          "The medical examiner documented an 11 cm circular impact with bronze traces, and the forensics lab recovered both Henrik's blood and two merino wool fibers from Clara's coat beneath the seal press base.",
      },
      scene: {
        correctLabel: "The Vault Chamber at Gotlands Auktionskammare by Stora Torget",
        explanation:
          "Henrik had bolted the main door to the showroom himself. Clara entered and exited via the cellar door on S:ta Karins gränd using spare keyfob #07 and a brass wedge.",
      },
      window: {
        correctLabel: "21:14 (21:08–21:19)",
        explanation:
          "Henrik's pocket watch shattered and the display table vibration sensor triggered at exactly 21:14, right between the 21:08 cellar entry and the 21:19 S:t Hansgatan CCTV capture.",
      },
      evidence: {
        correctLabel: "Cell tower log (Visby Innerstad Öst), fob #07, bronze press lab report & Room 4 seizure",
        explanation:
          "The technical evidence shatters Clara's alibi while real Visby walking distances clear Oskar (ferry terminal 16 min), Sanna (Almedalen), Folke (Norderport), and Nadia (guest harbor).",
      },
      epilogue:
        "Hanseatic Seal G-17 is safely back in custody at Stora Torget. Clara Engström is tied to the murder of Henrik Sandström at 21:14, and Case File 03 is officially closed.",
      audioTranscript:
        "The investigation inside Visby's ring wall is closed. The late-summer evening of September fourth was never an impossible locked-room mystery. At twenty-one fourteen, chief antiquarian Henrik Sandström's pocket watch shattered under a fatal blow from a heavy bronze seal press inside the vault chamber at Stora Torget. Behind the killing stood his own co-owner, Clara Engström. She had rewritten the provenance card for the medieval Hanseatic Seal G-17 and pocketed eighty-five thousand kronor in advance from Baltisk Antikvitetsförmedling. When Henrik exposed the alteration under UV light at twenty fifty-four and threatened to call the police, Clara left her guesthouse by Norderport, walked the nine minutes back to Stora Torget, and unlocked the cellar door in S:ta Karins gränd with spare keyfob number seven at twenty-one oh-eight. After the attack, she slipped out through the cellar using a brass wedge that let the spring latch snap shut behind her, was caught on surveillance camera at twenty-one nineteen, and was unmasked by the Visby Innerstad Öst cell tower, the wool fibers on the bronze press, and the seizure in room four. Oskar Lind, Sanna Bergqvist, Folke Håkansson, and Nadia Källström were all cleared by Visby's real walking distances. Justice has been served, and Case File three is closed.",
      englishAudioUrl: "/audio/en/visby/visby-upplosning.mp3",
    },
  },
  map: {
    regionLabel: "Visby Old Town · Inside the Ring Wall, Gotland",
    waterLabels: ["BALTIC SEA"],
    locations: {
      "stora-torget": { label: "Vault Chamber · Stora Torget", sublabel: "Crime scene · 21:14" },
      "st-hansgatan-cctv": { label: "Alley Camera · S:t Hansgatan", sublabel: "Dark coat caught at 21:19" },
      almedalen: { label: "Almedalen & Guest Harbor", sublabel: "380–440 m from Stora Torget" },
      osterport: { label: "Österport", sublabel: "350 m east · 5 min" },
      norderport: { label: "Pensionat Norderport · Room 4", sublabel: "Seizure & guest log" },
      "mast-innerstad": { label: "Tower Visby Innerstad Öst", sublabel: "Cell tower log 21:08–21:22" },
      farjeterminal: { label: "Visby Ferry Terminal", sublabel: "M/S Gutavåg · boarded 21:06" },
    },
    routes: {
      "r-torg-almedalen": { distanceLabel: "approx. 380 m", timeLabel: "5 min" },
      "r-torg-osterport": { distanceLabel: "approx. 350 m", timeLabel: "5 min" },
      "r-torg-norderport": { distanceLabel: "approx. 680 m", timeLabel: "9 min" },
      "r-torg-farja": { distanceLabel: "approx. 1,300 m", timeLabel: "16 min" },
    },
  },
};
