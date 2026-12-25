import type { CaseTranslation } from "../localize";

export const kalmarEn: CaseTranslation = {
  caseId: "kalmar-slottssund",
  locale: "en",
  title: "The Inheritance at Kalmarsund",
  subtitle: "A case from the Kalmar Archive",
  location: "Kalmar Castle, Kvarnholmen & Öland Bridge, Småland",
  duration: "90–150 minutes",
  victim: "Gustaf Ekman, 64, Attorney & Estate Executor, Kalmarsunds Bouppteckning AB",
  disclaimer:
    "All people, companies, hotels, boats, and events in this case are fictional. The locations in Kalmar and on Öland — Kalmar Castle, Slottsparken, Kvarnholmen, Kalmar Guest Harbor, Kalmar Central Station, the Öland Bridge, and Färjestaden — are real.",
  intro:
    "On a crisp April evening, the family gathers for a private estate appraisal at Kalmarsunds Bouppteckning & Konstvärdering AB on the edge of Slottsparken, a stone's throw from Kalmar Castle. At 21:38, estate executor Gustaf Ekman is found dead inside the archive room — the family's 16th-century gold Renaissance signet ring (catalog entry K-09) and the original will are gone, while a suspicious deed of gift lies stained with fresh ink on the desk. Across Kvarnholmen, the guest harbor, and the 6,072-meter Öland Bridge, a tight web of alibis takes shape. You have been handed the sealed Case File 06.",
  suspects: {
    fredrik: {
      role: "Real Estate Broker & Eldest Nephew, Kalmar",
      profile:
        "Articulate yet deeply indebted broker who has long counted on inheriting the family estate by Kalmarsund. Pushed hard during the evening for immediate validation of a deed of gift.",
      claimedAlibi:
        "Claims he left the office by Slottsparken at 20:35, drove across the Öland Bridge to Färjestaden (14 km), and sat at the harbor café there from 20:55 to 21:35.",
      claims: {
        "fredrik-oland": "I drove across the Öland Bridge at 20:35 and sat in Färjestaden from 20:55 to 21:35.",
        "fredrik-bricka": "I never touched keyfob #11 or opened the side door toward Slottsparken.",
        "fredrik-gavobrev": "The deed of gift for the family estate is completely genuine — I have no urgent debt with Östersjö Kapital KB.",
      },
      testimonyAudio: {
        durationHint: "0:34",
        transcript:
          "I left the appraisal by Slottsparken at twenty thirty-five to get away from all the family bickering. I took my car straight out toward Svinö and drove across the Öland Bridge to Färjestaden — it's about fourteen kilometers and takes just over fifteen minutes in the evening. I got to the harbor café at five to nine and stayed there until twenty-one thirty-five. I've never had keyfob number eleven, and the deed of gift for the family estate is completely legal.",
        voiceDirection:
          "Smooth, persuasive American male real estate broker. Slightly defensive edge on the last sentence.",
        englishAudioUrl: "/audio/en/kalmar/testimony-fredrik.mp3",
      },
    },
    birgitta: {
      role: "Art Dealer & Gustaf's Sister, Kvarnholmen",
      profile:
        "Resolute gallery owner on Kvarnholmen who has had a frosty relationship with her brother over dividing the family art collection. Previously owned an older keyfob to the office.",
      claimedAlibi:
        "Claims she walked the eleven minutes from Slottsparken over to Kvarnholmen at 20:35 and sat in the lounge at Hotell Kvarnholmen from 20:50 to 21:30 with a colleague.",
      claims: {
        "birgitta-hotell": "I walked to Kvarnholmen at 20:35 and sat at Hotell Kvarnholmen from 20:50 to 21:30.",
        "birgitta-bricka": "My old keyfob #11 is safely tucked away in my drawer back on Kvarnholmen.",
      },
      testimonyAudio: {
        durationHint: "0:33",
        transcript:
          "Gustaf and I disagreed about the appraisal, I won't deny that. But I walked out at twenty thirty-five and strolled the short kilometer over to Kvarnholmen — it's about an eleven-minute walk at an easy pace. From twenty fifty until nine-thirty I sat in the lounge at Hotell Kvarnholmen having tea with my colleague. I haven't used my old keyfob number eleven in a year; it should still be sitting in my binder.",
        voiceDirection:
          "Poised, articulate American female art dealer. Calm and slightly aristocratic.",
        englishAudioUrl: "/audio/en/kalmar/testimony-birgitta.mp3",
      },
    },
    johan: {
      role: "Appraiser, Kalmarsunds Bouppteckning AB",
      profile:
        "Gustaf's closest associate, who handled the cataloging of the Renaissance signet ring K-09. Had daytime access to the vault but clashed with Gustaf over his partner bonus.",
      claimedAlibi:
        "Claims he left the office at 20:40, walked 11 minutes down to Kalmar Guest Harbor at Ölandskajen to check on his sailboat S/Y Sundsvind, and spoke with the harbormaster from 21:00 to 21:18.",
      claims: {
        "johan-hamn": "I was down by S/Y Sundsvind at Kalmar Guest Harbor with the harbormaster from 21:00 to 21:18.",
        "johan-ring": "I locked signet ring K-09 inside the velvet case before I left at 20:40.",
      },
      testimonyAudio: {
        durationHint: "0:31",
        transcript:
          "I placed the Renaissance ring K-09 back in the red velvet case on Gustaf's desk and left at twenty forty. Then I walked the nine hundred meters down to Kalmar Guest Harbor at Ölandskajen to hook up shore power for my sailboat Sundsvind. I stood on the dock talking with the harbormaster from nine sharp until twenty-one eighteen, and the power pedestal logged my card back at twenty fifty-four.",
        voiceDirection:
          "Sincere, steady American male voice. Calm and practical.",
        englishAudioUrl: "/audio/en/kalmar/testimony-johan.mp3",
      },
    },
    karin: {
      role: "Document Conservator, brought in from Växjö",
      profile:
        "Specialist in historical manuscripts and ink analysis. Lent Gustaf her handheld UV lamp earlier that day for the evening review.",
      claimedAlibi:
        "Claims she walked the 750 meters from Slottsparken to Kalmar Central Station at 20:45 to retrieve her suitcase and had dinner at the station bistro from 20:58 to 21:25.",
      claims: {
        "karin-station": "I ate at the Kalmar Central Station bistro between 20:58 and 21:25.",
        "karin-uv": "I only showed Gustaf how to test the ink on the deed of gift with my UV lamp.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "Gustaf asked to borrow my portable UV lamp because he suspected the ink on one of the family's deeds of gift was newer than the date claimed. I left at twenty forty-five — it's only seven hundred fifty meters to Kalmar Central Station, about a nine-minute walk. I picked up my bag and sat in the station bistro from twenty fifty-eight until twenty-one twenty-five. Both my card receipts and the station camera can back that up.",
        voiceDirection:
          "Clear, methodical American female conservator. Helpful and matter-of-fact.",
        englishAudioUrl: "/audio/en/kalmar/testimony-karin.mp3",
      },
    },
    perarne: {
      role: "Local Historian & Family Friend, Färjestaden",
      profile:
        "Retired archivist from Färjestaden who assisted the Ekman family with genealogical research on the 16th-century signet ring. Published a critical article about the family's inheritance dispute two years ago.",
      claimedAlibi:
        "Claims he caught the 20:30 bus back across the Öland Bridge to Färjestaden and sat at home on his porch by the harbor from 20:50 all evening.",
      claims: {
        "perarne-farjestaden": "I took the 20:30 bus over the Öland Bridge and was home in Färjestaden from 20:50 onward.",
        "perarne-artikel": "My historical article on the Ekman family has nothing to do with what happened tonight.",
      },
      testimonyAudio: {
        durationHint: "0:32",
        transcript:
          "I only stayed for the first hour to verify the provenance of the Renaissance ring K-09. At twenty-thirty sharp I boarded the regional bus over the Öland Bridge back home to Färjestaden and walked through my front door at twenty fifty. Between twenty-one oh-two and twenty-one fourteen I stood out on the porch chatting with my neighbor while my landline logged a call from my daughter.",
        voiceDirection:
          "Warm, slightly gravelly older American male voice. Measured and scholarly.",
        englishAudioUrl: "/audio/en/kalmar/testimony-perarne.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report · Archive Room by Slottsparken",
      summary: "Gustaf Ekman was found at 21:38 in the locked archive room; Renaissance signet ring K-09 and the original will are missing.",
      body: "At 21:38, the building's evening security patrol raised the alarm after a desk lamp remained lit and an overturned chair was spotted through the leaded window at Kalmarsunds Bouppteckning AB (150 meters from Kalmar Castle). The front door to reception was locked, but the side door facing Slottsparken's chestnut lane had fresh damp park gravel inside the threshold. Inside the archive room, Gustaf Ekman lay deceased beside the oak table. The red velvet case for the 16th-century signet ring K-09 stood empty, the original will was missing, and an ink-stained deed of gift lay beneath a switched-on UV lamp.",
      audioCaption: "Recorded crime scene report (forensic technician, Kalmar)",
      transcript:
        "Crime scene report, Case File 06. At twenty-one thirty-eight, the evening security patrol raised the alarm after spotting a lit desk lamp and an overturned chair through the window at Kalmarsunds Bouppteckning, one hundred fifty meters from Kalmar Castle. The front door to reception was locked, but fresh damp park gravel lay inside the threshold of the side door facing Slottsparken's chestnut lane. Inside the archive room, attorney Gustaf Ekman was found dead beside the oak table. The red velvet case for the sixteenth-century gold signet ring K-09 stood empty, the original will was gone, and an ink-stained deed of gift lay under an illuminated UV lamp.",
      englishAudioUrl: "/audio/en/kalmar/report-brottsplats.mp3",
      stamp: "CASE FILE 06",
      source: "Kalmar Police · Forensics Unit",
      fragments: {
        "frag-arkiv-1": {
          label: "Door status upon arrival",
          body: "The main door to the hallway was locked with its night latch. The side door facing Slottsparken's chestnut lane has an electronic keyfob reader and an automatic spring lock — gravel specks on the oak floor prove fresh entry from outside.",
        },
        "frag-arkiv-2": {
          label: "Items on the desk",
          body: "Empty red velvet case for K-09 with no pry marks, an ink-stained deed of gift under a glowing UV lamp, and an empty dust outline on the bookshelf where Gustaf's 2.7 kg cast-iron paperweight normally sits.",
        },
      },
    },
    rattslakare: {
      title: "Medical Examiner's Report · Wound Pattern",
      summary: "A single heavy blow to the temple/back of the head with a heavy, angular cast-iron object (approx. 2.7 kg).",
      body: "Cause of death: severe cranial trauma from blunt force delivered by a solid, angular metal object with traces of black lacquer (weight approx. 2.5–2.9 kg). Estimated time of death: 20:55–21:20. No defensive wounds on the hands — the victim knew the person who walked into the archive room.",
      audioCaption: "Recorded medical examiner's report",
      transcript:
        "Medical examiner's report, Case File 06. Cause of death: severe blunt-force head trauma from a solid, angular metal object bearing traces of black lacquer, weighing roughly two point seven kilograms. Time of death is estimated between twenty fifty-five and twenty-one twenty. There are no defensive injuries on the victim's hands, indicating Gustaf Ekman recognized whoever entered the archive room.",
      englishAudioUrl: "/audio/en/kalmar/report-rattslakare.mp3",
      stamp: "FORENSIC MEDICINE",
      source: "Forensic Medicine Unit",
    },
    "photo-arkivrum": {
      title: "Crime Scene Photo · Archive Room by Slottsparken",
      summary: "Overview photo of the archive room. Zoom in — inspect the details closely.",
      body: "Forensic photograph taken at 21:54 before any items were moved. Inspect the floor on the left, the desk in the center, and the bookshelf on the right.",
      photo: {
        alt: "Crime scene photograph inside the archive room by Slottsparken in Kalmar",
        hiddenClues: {
          "bordsklocka-2106": "Shattered brass desk clock on the oak floor — hands stopped at exactly 21:06",
          "tomt-etui-k09": "Open red velvet case for Renaissance signet ring K-09 — no pry marks",
          "gavobrev-blacksuddigt": "Ink-stained deed of gift for the family estate placed directly under the UV lamp",
          "brevpress-hylla": "Empty dust outline on the bookshelf — the 2.7 kg cast-iron paperweight is gone",
        },
      },
      lab: {
        pendingText: "Send the deed of gift for ink and paper analysis — awaiting NFC lab report.",
      },
      stamp: "CRIME SCENE PHOTO",
      source: "Forensics Unit",
    },
    "larm-slottsgatan": {
      title: "Alarm & Vibration Log · Kalmarsunds Bouppteckning AB",
      summary: "The side door opened at 21:01, the desk vibration sensor triggered at 21:06, and the side door closed at 21:11.",
      body: "Electronic alarm and door log for the building bordering Slottsparken.",
      table: {
        headers: ["Time", "Sensor", "Event"],
        rows: [
          ["20:35", "Main Entrance", "Exit — F. Ekman & B. Ekman-Holm"],
          ["20:40", "Main Entrance", "Exit — J. Lindberg"],
          ["20:45", "Main Entrance", "Exit — K. Strand (Gustaf remains inside)"],
          ["21:01", "Side Door (Slottsparken)", "Keyfob unlocked — older fob (see access log)"],
          ["21:06", "Archive Room / Desk", "Heavy impact — desk clock shatters on floor"],
          ["21:11", "Side Door (Slottsparken)", "Door closed from inside / exit"],
        ],
      },
      stamp: "ALARM LOG",
      source: "Kalmarsunds Säkerhetslarm",
    },
    "karta-kalmar": {
      title: "Geographic Distance Table · Kalmar & the Öland Bridge",
      summary: "Real distances and travel times between Kalmar Castle, Kvarnholmen, the guest harbor, Central Station, and Färjestaden.",
      body: "Verified distance table for downtown Kalmar and the Öland Bridge (Route 137, total length 6,072 meters, toll-free four-lane bridge between Svinö in Kalmar and Färjestaden on Öland).",
      table: {
        headers: ["Route", "Distance", "Travel Time (Spring Evening)"],
        rows: [
          ["Archive Building (Slottsparken) ↔ Kalmar Castle", "150 m", "2 min walk"],
          ["Archive Building (Slottsparken) ↔ Kalmar Central Station", "750 m", "9 min walk"],
          ["Archive Building (Slottsparken) ↔ Kvarnholmen (Hotell Kvarnholmen)", "900 m", "11 min walk"],
          ["Archive Building (Slottsparken) ↔ Kalmar Guest Harbor (Ölandskajen)", "900 m", "11 min walk"],
          ["Downtown Kalmar ↔ Svinö Bridgehead (Öland Bridge)", "4.5 km", "7 min drive"],
          ["Öland Bridge (span Svinö ↔ Öland)", "6,072 m", "6 min drive (70–80 km/h)"],
          ["Kalmar (Slottsparken) ↔ Färjestaden (via Öland Bridge)", "14.1 km", "16–18 min drive"],
        ],
      },
      stamp: "GEOGRAPHY",
      source: "Kalmar Police · Mapping Support",
    },
    bouppteckningslista: {
      title: "Attendance Roster · Private Estate Appraisal, April 17",
      summary: "Five guests and staff attended between 18:30 and 20:45; Per-Arne left first at 20:30.",
      body: "Gustaf's own attendance sheet shows Per-Arne Nyqvist left at 20:30 for the bus to Färjestaden, Fredrik and Birgitta departed at 20:35, Johan at 20:40, and Karin Strand at 20:45. Gustaf stayed behind alone to inspect a deed of gift under Karin's UV lamp.",
      stamp: "ATTENDANCE",
      source: "Kalmarsunds Bouppteckning AB",
    },
    "passerlogg-sidodorr": {
      title: "Access Log · Side Door Facing Slottsparken",
      summary: "Keyfob #11 unlocked the side door toward the chestnut lane at 21:01:14 — five minutes before the attack.",
      body: "Excerpt from the electronic fob reader on the building's side door facing Slottsparken.",
      table: {
        headers: ["Time", "Fob", "Registered To", "Status"],
        rows: [
          ["18:10", "Fob #01", "Gustaf Ekman", "Unlocked"],
          ["18:22", "Fob #03", "Johan Lindberg", "Unlocked"],
          ["21:01:14", "Keyfob #11", "Birgitta Ekman-Holm (older family fob)", "Unlocked"],
          ["21:11:02", "Inside (handle)", "—", "Exit"],
        ],
      },
      stamp: "ACCESS LOG",
      source: "Kalmarsunds Säkerhetslarm",
    },
    "sms-birgitta-fredrik": {
      title: "Text Thread · Fredrik Ekman ↔ Birgitta Ekman-Holm",
      summary: "Two days before the appraisal, Fredrik borrowed the family binder from Birgitta — where her old keyfob #11 was kept.",
      body: "Extracted from Birgitta Ekman-Holm's phone with consent.",
      smsThread: [
        { sender: "Fredrik", time: "Apr 15 16:12", text: "Hi Aunt Birgitta! Can I borrow the brown family binder from the summer cottage before Friday's appraisal? Need to photocopy the map annex." },
        { sender: "Birgitta", time: "Apr 15 16:19", text: "Sure, it's in the gallery hallway. Note that my old keyfob #11 to Gustaf's office is in the front plastic sleeve, don't misplace it." },
        { sender: "Fredrik", time: "Apr 15 16:22", text: "No worries, I won't touch it!" },
      ],
      stamp: "PHONE DATA",
      source: "Kalmar Police · Digital Forensics",
    },
    "kvitto-hotell-kvarnholmen": {
      title: "Hotel Receipt & Witness · Birgitta Ekman-Holm (Kvarnholmen)",
      summary: "Birgitta paid in the Hotell Kvarnholmen lounge at 20:54 and 21:18; the receptionist confirms continuous presence from 20:50 to 21:30.",
      body: "Card purchases at Hotell Kvarnholmen at 20:54 (two pots of tea) and 21:18 (sparkling water). Both the receptionist and her colleague confirm Birgitta never left her table between 20:50 and 21:30 — an 11-minute walk from the crime scene.",
      stamp: "RECEIPT",
      source: "Hotell Kvarnholmen · Kalmar",
    },
    "hamnlogg-johan": {
      title: "Power Pedestal Log & Harbormaster · Johan Lindberg (Guest Harbor)",
      summary: "Johan's harbor card activated power pedestal B-12 at Ölandskajen at 20:54; the harbormaster spoke with him from 21:00 to 21:18.",
      body: "Kalmar Guest Harbor's shore-power pedestal at Ölandskajen logged Johan's card for S/Y Sundsvind at 20:54. The evening harbormaster confirms a dockside conversation at Pier B between 21:00 and 21:18 (900 m / 11-minute walk from Slottsparken).",
      stamp: "HARBOR LOG",
      source: "Kalmar Guest Harbor · Ölandskajen",
    },
    "bistro-karin-kalmarc": {
      title: "Card Receipts & Station Camera · Karin Strand (Kalmar C)",
      summary: "Karin paid at the Kalmar Central Station bistro at 21:04 and appears on the station camera at 21:06 — the exact minute of the murder.",
      body: "Card purchase at 21:04 (shrimp sandwich & coffee) plus an excerpt from Kalmar Central Station waiting-hall camera 2 showing Karin Strand seated at table 3 at 21:06 (750 m / 9 minutes from the crime scene).",
      stamp: "ALIBI CHECK",
      source: "Kalmar Central Station",
    },
    "buss-perarne-oland": {
      title: "Bus Log & Phone Record · Per-Arne Nyqvist (Färjestaden)",
      summary: "Per-Arne scanned onto the 20:30 bus over the Öland Bridge and took a landline call in Färjestaden from 21:02 to 21:14.",
      body: "His transit pass scanned at 20:31 on the regional bus to Färjestaden. Landline records and his neighbor's statement confirm Per-Arne was home in Färjestaden (14.1 km away) between 20:50 and 21:30.",
      stamp: "ALIBI CHECK",
      source: "Regional Transit & Witness Interviews",
    },
    "exhibit-blacksanalys": {
      title: "UV & Ink Comparison · The Suspicious Deed of Gift",
      summary: "Under UV light, the text on the deed of gift glows with modern ink — even though the document is dated 2018.",
      body: "Forensic UV photograph of the deed of gift granting Fredrik Ekman sole title to the Kalmarsund family estate. Both signature and body text fluoresce brightly in modern gel ink (manufactured after 2022), and a blank wax-seal field shows the forger needed the family's signet ring K-09 to finish the hoax.",
      photo: {
        alt: "UV and ink comparison of the forged deed of gift for the family estate",
      },
      stamp: "EXHIBIT A",
      source: "Kalmar Police · Document Examination",
    },
    "exhibit-anteckning": {
      title: "Handwritten Note · Attorney Gustaf Ekman",
      summary: "Gustaf's evening note: 'Deed of gift fake under UV – F.E. – police report 21:20'.",
      body: "Linen sheet from Gustaf's desk pad, dated April 17. Handwriting is confirmed as Gustaf's.",
      photo: {
        alt: "Attorney Gustaf Ekman's handwritten note from the estate appraisal",
      },
      stamp: "EXHIBIT B",
      source: "Scene Recovery · Archive Room",
    },
    "sms-gustaf-fredrik": {
      title: "Text Thread · Gustaf Ekman → Fredrik Ekman",
      summary: "At 20:48 Gustaf revealed the deed of gift was fake under UV light and threatened to call police at 21:20.",
      body: "Recovered from Gustaf Ekman's cell phone. Delivered and read on Fredrik's phone at 20:50.",
      smsThread: [
        { sender: "Gustaf", time: "20:48", text: "Fredrik, I just tested your deed of gift under Karin's UV lamp. The ink is brand new and the signature is forged." },
        { sender: "Gustaf", time: "20:49", text: "I'm calling the police at 21:20 and halting the entire transfer. You have half an hour to turn around and confess." },
      ],
      stamp: "PHONE DATA",
      source: "Digital Forensics · Kalmar",
    },
    "skuldkrav-140000": {
      title: "Final Demand · Östersjö Kapital KB (140,000 SEK)",
      summary: "On April 16, Fredrik Ekman received a final demand for 140,000 SEK threatening bankruptcy filing Monday morning.",
      body: "Seized demand letter and bank statement showing Fredrik Ekman's brokerage stood on the brink of bankruptcy after a botched escrow deal.",
      table: {
        headers: ["Date", "Creditor", "Matter", "Amount"],
        rows: [
          ["2026-03-28", "Östersjö Kapital KB", "Overdue escrow credit line", "140,000 SEK"],
          ["2026-04-16", "Östersjö Kapital KB", "Final deadline before bankruptcy petition (Apr 20)", "140,000 SEK"],
          ["2026-04-17", "Fredrik Ekman (account)", "Available balance", "4,180 SEK"],
        ],
      },
      stamp: "FINANCES",
      source: "Financial Crime Unit · Bank Seizure",
    },
    "vittne-farjestaden-kafe": {
      title: "Witness Statement · Staff at Färjestaden Harbor Café",
      summary: "Fredrik did not reach Färjestaden at 20:55 — staff first saw him walk in out of breath at 21:28.",
      body: "Cashier staff at the harbor café in Färjestaden confirm Fredrik Ekman didn't buy his cup of coffee until 21:28 (card receipt verified). Nobody saw him in the café before 21:30.",
      stamp: "WITNESS",
      source: "Kalmar Police · Interview",
    },
    "mastlogg-kalmar": {
      title: "Cell Tower Log · Sector Kalmar Slottsparken & Svinö",
      summary: "Fredrik's phone was at Slottsparken 21:02–21:09 and Kalmar C at 21:14 — he didn't pass Svinö until 21:19.",
      body: "Carrier base-station log destroys Fredrik's claim that he drove across the Öland Bridge at 20:35.",
      table: {
        headers: ["Time", "Subscriber", "Base Station / Sector", "Location"],
        rows: [
          ["20:50", "Fredrik Ekman", "Kalmar Castle South", "Reads Gustaf's text in car"],
          ["21:02", "Fredrik Ekman", "Kalmar Slottsparken", "At archive building side door"],
          ["21:09", "Fredrik Ekman", "Kalmar Slottsparken", "Leaves crime scene"],
          ["21:14", "Fredrik Ekman", "Kalmar Central Station", "Brief stop (750 m from castle)"],
          ["21:19", "Fredrik Ekman", "Svinö Bridgehead", "Enters Öland Bridge (6,072 m)"],
          ["21:27", "Fredrik Ekman", "Färjestaden Harbor", "Arrives on Öland"],
        ],
      },
      stamp: "CELL TOWER LOG",
      source: "Kalmar Police · Telecom Intercept",
    },
    "photo-slottsparken": {
      title: "Track Photo · Chestnut Lane in Slottsparken",
      summary: "Forensic photo along the path from the side door. Zoom in — inspect the gravel closely.",
      body: "Taken at 22:08 with oblique lighting along the damp gravel path in Slottsparken outside the side door.",
      photo: {
        alt: "Damp gravel path in Slottsparken in Kalmar with crisp shoeprints and a dropped yellow receipt slip",
        hiddenClues: {
          "boxkvitto-22": "Dropped yellow locker receipt at the gravel edge reading 'KALMAR C · BOX 22'",
          "skospar-grus": "Fresh leather dress-shoe prints (EU size 43) with a transverse crack in the left heel",
        },
      },
      stamp: "TRACK PHOTO",
      source: "Forensics Unit",
    },
    "photo-cctv": {
      title: "Traffic Camera · Svinö Bridgehead to Öland Bridge (21:19)",
      summary: "Camera shows Fredrik's dark station wagon entering the Öland Bridge at 21:19 — not 20:45.",
      body: "Still frame from traffic monitoring on Route 137 / Svinö bridgehead on the Kalmar side. Zoom in on the car and taillight.",
      photo: {
        alt: "Black-and-white traffic camera still of a dark station wagon with a cracked right taillight entering the Öland Bridge at 21:19",
        hiddenClues: {
          "cctv-brofaste-2119": "Dark station wagon crosses the bridgehead onto the 6,072-meter Öland Bridge at exactly 21:19",
          "cctv-regnummer": "Cracked right taillight and partial license plate match Fredrik Ekman's company car",
        },
      },
      stamp: "CCTV 21:19",
      source: "Traffic Monitoring · Route 137",
    },
    "fynd-brevpress": {
      title: "Recovered Item · Cast-Iron Paperweight in Slottsparken Hedge",
      summary: "The missing 2.7 kg black-lacquered cast-iron paperweight was found tossed into a lilac hedge 25 meters from the side door.",
      body: "A K-9 unit recovered the paperweight at 22:25 in the lilac hedge along the chestnut lane. Fresh blood smears appear on the corner and dark-blue textile fibers cling to the base — send to the lab.",
      lab: {
        pendingText: "Send the cast-iron paperweight for fiber and fingerprint analysis — awaiting NFC lab report.",
      },
      stamp: "SEIZURE",
      source: "Forensics Unit · K-9 Patrol",
    },
    "labbsvar-brevpress": {
      title: "Lab Report · Fibers & Thumbprint on Cast-Iron Paperweight",
      summary: "Dark-blue wool fibers and a partial thumbprint on the paperweight tie it directly to Fredrik Ekman.",
      body: "NFC analysis confirms dark-blue worsted wool fibers identical to Fredrik Ekman's blazer sleeve, a partial thumbprint matching Fredrik Ekman, and Gustaf Ekman's blood on the cast-iron corner.",
      stamp: "LAB REPORT",
      source: "National Forensic Center (NFC)",
    },
    "labbsvar-gavobrev": {
      title: "Lab Report · Ink & Impression Analysis on Deed of Gift",
      summary: "The ink was manufactured after 2022 and the paper bears faint desk impressions from Fredrik's brokerage office.",
      body: "Chromatography confirms modern pigment ink from a pen launched in 2023 — impossible on a document dated 2018. ESDA indentations in the paper reveal fragments of Fredrik Ekman's own real-estate letterhead.",
      stamp: "LAB REPORT",
      source: "National Forensic Center (NFC)",
    },
    "beslag-box-22": {
      title: "Opening Protocol · Storage Locker #22 at Kalmar Central Station",
      summary: "Inside storage locker #22 at Kalmar C, police recovered Renaissance signet ring K-09, the original will, and keyfob #11.",
      body: "Following the discovery of the yellow slip in Slottsparken, storage locker #22 at Kalmar Central Station was opened (rented by customer at 21:14 per terminal log). Inside a dark folder lay the 16th-century Renaissance signet ring K-09, Gustaf Ekman's original will, and Birgitta's missing keyfob #11.",
      stamp: "SEIZURE",
      source: "Kalmar Police · Seizure Protocol",
    },
    "kamera-kalmarc-2114": {
      title: "Surveillance Log · Kalmar Central Station Luggage Room",
      summary: "The station camera shows Fredrik Ekman placing a dark folder into storage locker #22 at 21:14.",
      body: "Camera 4 by the luggage lockers at Kalmar Central Station captured Fredrik Ekman in a dark-blue blazer at 21:14:08 — five minutes before his car drove onto the Öland Bridge at Svinö.",
      stamp: "CCTV 21:14",
      source: "Kalmar Central Station · Security",
    },
    "skoanalys-fredrik": {
      title: "Footwear Comparison · Fredrik Ekman's Brown Dress Shoes",
      summary: "The leather soles (EU size 43) with a crack across the left heel match the tracks on Slottsparken's gravel path.",
      body: "Comparison between the gravel prints outside the side door and Fredrik's shoes in his entryway gives a complete match, including the transverse crack in the left heel.",
      stamp: "FORENSICS",
      source: "Forensics Unit",
    },
    "utredningspromemoria-kalmar": {
      title: "Investigation Memo · Kalmar & Öland Alibi Summary",
      summary: "Four suspects are cleared by verified receipts and distances; only Fredrik Ekman's alibi across the Öland Bridge collapses.",
      body: "Summary ahead of final prosecution: Birgitta sat at Hotell Kvarnholmen (11 min away, receipts 20:54 & 21:18 + witnesses). Johan was at Kalmar Guest Harbor on Ölandskajen (11 min away, power pedestal 20:54 + harbormaster 21:00–21:18). Karin appeared on Kalmar C camera at exactly 21:06 (9 min away). Per-Arne was home in Färjestaden on Öland (14.1 km away, bus 20:31 + phone call 21:02–21:14). Fredrik lied about crossing at 20:35 — his car didn't enter the Öland Bridge until 21:19 after the 21:06 murder and the 21:14 drop at locker #22.",
      stamp: "SUMMARY",
      source: "Lead Investigator · Kalmar",
    },
    "testamente-utdrag": {
      title: "Excerpt · The Original Will (Recovered in Locker #22)",
      summary: "Gustaf's original will splits the family estate equally among all nieces and nephews and donates ring K-09 to a foundation.",
      body: "The original will confirms Fredrik was never meant to get sole ownership of the family estate — only with the forged deed of gift and signet ring K-09 could he have mortgaged the property to save himself from the 140,000 SEK bankruptcy demand.",
      stamp: "ORIGINAL",
      source: "Seizure · Storage Locker #22",
    },
    "bonusbrev-johan": {
      title: "Signed Agreement · Johan Lindberg's Partner Bonus",
      summary: "Gustaf had already signed Johan's new partner agreement that very morning — the dispute was completely resolved.",
      body: "A signed contract recovered from Gustaf's briefcase shows Johan had already received full approval for his requested bonus at 11:00 that morning.",
      stamp: "CLEARED",
      source: "Kalmarsunds Bouppteckning AB",
    },
    "bilbesiktning-fredrik": {
      title: "Vehicle Observation · Fredrik Ekman's Dark Station Wagon",
      summary: "Fredrik's company car has had a cracked right taillight since an April 9 parking scrape — identical to the 21:19 CCTV.",
      body: "Insurance claim records confirm the crack in the right taillight, uniquely identifying the vehicle caught by traffic monitoring at Svinö bridgehead at 21:19.",
      stamp: "VEHICLE",
      source: "Kalmar Police",
    },
    "karta-bron-notis": {
      title: "Traffic Data · Öland Bridge (Route 137), Evening of April 17",
      summary: "Free-flowing traffic across the entire 6,072-meter Öland Bridge all evening — no delays or closures.",
      body: "The Swedish Transport Administration confirms normal evening speeds (70–80 km/h) between Kalmar and Färjestaden all night. Had Fredrik left Slottsparken at 20:35, he would have passed Svinö bridgehead around 20:42 — not 21:19.",
      stamp: "TRAFFIC DATA",
      source: "Traffic Monitoring · Kalmar",
    },
  },
  testimonies: {
    "test-birgitta-bricka": {
      title: "Birgitta realizes Fredrik had her keyfob #11",
      body: "Good heavens — it was right in the front plastic sleeve of the brown family binder Fredrik borrowed from me on Wednesday! He promised not to touch it.",
    },
    "test-fredrik-oland": {
      title: "Fredrik's Öland Bridge alibi shatters",
      body: "Okay, I wasn't in Färjestaden at 20:55! I sat in my car near the park thinking things over before crossing the bridge... but I never went back inside!",
    },
    "test-fredrik-bricka": {
      title: "Fredrik is confronted with keyfob #11 and the binder",
      body: "The fob slipped out of the binder into my glove box, that doesn't prove I unlocked any side door!",
    },
    "test-fredrik-gavobrev": {
      title: "Fredrik cannot deny the 140,000 SEK debt demand",
      body: "Östersjö Kapital gave me until Monday morning on 140,000 kronor... Gustaf ruined everything the moment he put his UV lamp on that deed of gift!",
    },
    "test-johan-hamn": {
      title: "Johan is cleared at Kalmar Guest Harbor",
      body: "The power pedestal at Ölandskajen at 20:54 and the harbormaster from nine to twenty-one eighteen prove I was down by S/Y Sundsvind the whole time.",
    },
    "test-karin-station": {
      title: "Karin is cleared at Kalmar Central Station",
      body: "The station camera shows me in the bistro at exactly twenty-one oh-six — I was seven hundred fifty meters away.",
    },
    "test-perarne-farjestaden": {
      title: "Per-Arne is cleared in Färjestaden on Öland",
      body: "My 20:31 bus scan and my landline call at home in Färjestaden from 21:02 to 21:14 prove I was on the other side of the Öland Bridge when it happened.",
    },
  },
  interrogations: {
    "int-birgitta-bricka": {
      success: "Birgitta confirms keyfob #11 was inside the family binder Fredrik borrowed two days before the murder.",
    },
    "int-fredrik-oland": {
      success: "The harbor café staff and the cell tower log shatter Fredrik's Öland Bridge alibi.",
    },
    "int-fredrik-bricka": {
      success: "The 21:01 access log and the text thread tie Fredrik straight to keyfob #11.",
    },
    "int-fredrik-gavobrev": {
      success: "The UV analysis of the deed of gift and the 140,000 SEK demand expose Fredrik's urgent motive.",
    },
    "int-johan-hamn": {
      success: "The power pedestal log and the harbormaster at Kalmar Guest Harbor (11 min away) clear Johan.",
    },
    "int-karin-station": {
      success: "The card receipt and Kalmar Central Station camera at 21:06 clear Karin.",
    },
    "int-perarne-farjestaden": {
      success: "The bus log and landline call in Färjestaden (14.1 km away) clear Per-Arne.",
    },
  },
  timeline: {
    "tl-sms-2048": {
      title: "Gustaf exposes the forged deed of gift",
      detail: "Gustaf texts Fredrik about the UV finding and threatens to report him to police at 21:20.",
    },
    "tl-bricka-11": {
      title: "Keyfob #11 unlocks the side door facing Slottsparken",
      detail: "Birgitta's old fob (borrowed inside the family binder) unlocks the side door five minutes before the attack.",
    },
    "tl-overfall-2106": {
      title: "The attack inside the archive room",
      detail: "The brass desk clock shatters at exactly 21:06 and the vibration sensor triggers.",
    },
    "tl-box-2114": {
      title: "Storage locker #22 opened at Kalmar Central Station",
      detail: "Station camera catches Fredrik stashing K-09, the will, and fob #11 inside locker #22.",
    },
    "tl-fredrik-bro": {
      title: "Fredrik's station wagon passes Svinö onto the Öland Bridge",
      detail: "Traffic camera captures the car with a cracked right taillight heading across the 6,072 m bridge toward Öland.",
    },
    "tl-farjestaden-2128": {
      title: "Fredrik walks into Färjestaden Harbor Café",
      detail: "More than half an hour later than his claimed 20:55 alibi.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Archive Room by Slottsparken",
      prompt: "At what exact time did the attack inside the archive room occur? Enter the time you can prove.",
      placeholder: "Time (e.g. 21:00)",
      answers: ["21:06", "2106", "21.06", "9:06", "9:06 pm"],
      hints: [
        "Compare the desk vibration sensor in the alarm log with the items in the crime scene photo from the archive room.",
        "Zoom in on the bottom left of the crime scene photo — a shattered brass desk clock stopped in that exact minute.",
        "The attack happened at 21:06.",
      ],
      stageHints: [
        {
          focusLabel: "Crime Scene Photo · Archive Room",
          text: "Zoom in on the bottom left of the crime scene photo — a shattered object on the oak floor reveals the exact minute.",
        },
        {
          focusLabel: "Alarm Log & Crime Scene",
          text: "Compare the vibration sensor in the alarm log with the crime scene report.",
        },
        {
          focusLabel: "Desk Clock & Vibration Sensor",
          text: "Both the brass clock at the bottom left of the photo and the desk sensor point to the same minute shortly after nine.",
        },
        {
          focusLabel: "Exact Time",
          text: "Enter 21:06 — the exact minute the brass desk clock shattered on the floor.",
        },
      ],
      introAudioTranscript:
        "Case File six. Stage one. The Archive Room by Slottsparken. On a clear spring evening right beside Kalmar Castle, estate executor Gustaf Ekman is found dead after a private family appraisal — the gold Renaissance signet ring and the original will are gone. Examine the crime scene, the alarm log, and the shattered clock on the floor to pinpoint the exact time of the attack.",
      englishIntroAudioUrl: "/audio/en/kalmar/intro-etapp-1.mp3",
      success: "Attack time confirmed at 21:06 — now trace how the killer slipped in from Slottsparken.",
    },
    "etapp-2": {
      title: "Stage 2 · The Side Door on Chestnut Lane",
      prompt: "Which numbered keyfob unlocked the side door facing Slottsparken at 21:01?",
      placeholder: "Fob number (e.g. 11)",
      answers: ["11", "#11", "fob 11", "fob #11", "keyfob 11", "keyfob #11", "key fob 11", "key fob #11"],
      hints: [
        "Check the side door access log and confront Birgitta with the text thread about the family binder.",
        "An older family fob kept in the plastic sleeve of the family binder unlocked the door at 21:01:14.",
        "It was keyfob #11.",
      ],
      stageHints: [
        {
          focusLabel: "Question Birgitta Ekman-Holm",
          text: "Confront Birgitta about her old keyfob using the access log and the April 15 text thread.",
        },
        {
          focusLabel: "Access Log at 21:01",
          text: "Check the 21:01:14 entry in the side door access log.",
        },
        {
          focusLabel: "Correct Fob Number",
          text: "Enter 11 (or keyfob #11).",
        },
      ],
      introAudioTranscript:
        "Stage two. The side door on Chestnut Lane. The main entrance was locked, yet fresh park gravel on the oak floor proves someone slipped in from Slottsparken five minutes before the attack. Review the access log, the family text messages, and the evening alibis across Kvarnholmen and the guest harbor to uncover which keyfob opened the door.",
      englishIntroAudioUrl: "/audio/en/kalmar/intro-etapp-2.mp3",
      success: "Keyfob #11 traced — now examine the forged deed of gift and the finances behind the murder.",
    },
    "etapp-3": {
      title: "Stage 3 · The Forged Deed of Gift",
      prompt: "How much (in SEK) was the urgent debt demand from Östersjö Kapital KB?",
      placeholder: "Amount in SEK (e.g. 100000)",
      answers: ["140000", "140 000", "140,000", "140 000 sek", "140,000 sek", "140000 sek", "140 000 kr", "140000 kr"],
      hints: [
        "Examine the UV analysis of the deed of gift and the April 16 final demand, then question Fredrik.",
        "Östersjö Kapital KB threatened a bankruptcy petition Monday morning unless an overdue escrow credit was paid.",
        "The debt demand was 140,000 SEK.",
      ],
      stageHints: [
        {
          focusLabel: "Question Fredrik Ekman",
          text: "Confront Fredrik over his claim that the deed of gift is genuine using the UV analysis and the demand letter from Östersjö Kapital KB.",
        },
        {
          focusLabel: "Final Demand April 16",
          text: "Read the overdue balance demanded by Östersjö Kapital KB.",
        },
        {
          focusLabel: "Exact Amount",
          text: "Enter 140,000 (or 140000).",
        },
      ],
      introAudioTranscript:
        "Stage three. The forged deed of gift. Beneath the glowing UV lamp on Gustaf's desk, the ink on a deed of gift shines far too fresh for its date. Follow the trail between Gustaf's handwritten note, the text confrontation, and the bank demand to uncover the exact sum that pushed the killer over the edge.",
      englishIntroAudioUrl: "/audio/en/kalmar/intro-etapp-3.mp3",
      success: "140,000 SEK urgent debt demand uncovered — now follow the getaway through Slottsparken, Kalmar C, and the Öland Bridge.",
    },
    "etapp-4": {
      title: "Stage 4 · The Trail Across the Öland Bridge",
      prompt: "In which numbered storage locker at Kalmar Central Station were signet ring K-09 and the original will found?",
      placeholder: "Locker number (e.g. 22)",
      answers: ["22", "#22", "box 22", "box #22", "locker 22", "locker #22", "storage locker 22", "storage locker #22"],
      hints: [
        "Send the cast-iron paperweight to the lab, question Fredrik about Färjestaden, and inspect the dropped yellow slip in Slottsparken.",
        "The opening protocol from Kalmar Central Station names the exact luggage locker used at 21:14.",
        "Ring K-09 and the original will were hidden in storage locker #22.",
      ],
      stageHints: [
        {
          focusLabel: "Paperweight Lab Analysis",
          text: "Send the cast-iron paperweight from Slottsparken for lab analysis to secure the fibers and thumbprint.",
        },
        {
          focusLabel: "Question Fredrik About the Öland Bridge",
          text: "Disprove Fredrik's 20:55 Färjestaden claim using the harbor café witness and the cell tower log.",
        },
        {
          focusLabel: "Track Photo & Opening Protocol",
          text: "Check the yellow slip in Slottsparken's gravel and the opening protocol from Kalmar Central Station.",
        },
        {
          focusLabel: "Correct Locker Number",
          text: "Enter 22 (or locker 22).",
        },
      ],
      introAudioTranscript:
        "Stage four. The trail across the Öland Bridge. At twenty-one eleven, the side door facing Slottsparken swings shut and the killer vanishes toward Central Station before reaching the bridgehead at Svinö. Examine the track photo, the traffic camera, the lab reports, and the seizure protocol to pinpoint where the signet ring and will were hidden.",
      englishIntroAudioUrl: "/audio/en/kalmar/intro-etapp-4.mp3",
      success: "Storage locker #22 secured — every piece of evidence is now on the table for the final accusation.",
    },
    "etapp-5": {
      title: "Stage 5 · Final Accusation at Kalmarsund",
      prompt: "Who murdered Gustaf Ekman, what was the motive, and which chain of evidence proves the case?",
      hints: [
        "Test all five alibis against real distances to Kvarnholmen (11 min), the guest harbor (11 min), Kalmar C (9 min), and Färjestaden (14.1 km).",
        "Only one person had access to keyfob #11, an urgent 140,000 SEK bankruptcy threat, and was caught at locker #22 at 21:14 and Svinö bridgehead at 21:19.",
        "The killer is Fredrik Ekman — to cover up the forged deed of gift and escape the 140,000 SEK debt demand.",
      ],
      stageHints: [
        {
          focusLabel: "Alibi Summary",
          text: "Review the investigation memo — four suspects have airtight alibis in Kalmar or Färjestaden.",
        },
        {
          focusLabel: "Motive & Forensic Link",
          text: "Connect keyfob #11, the cell tower log, CCTV at Kalmar C (21:14) and Svinö (21:19), the paperweight lab report, and the locker #22 seizure.",
        },
        {
          focusLabel: "Final Accusation",
          text: "Select Fredrik Ekman, the motive involving the forged deed of gift and 140,000 SEK debt, and the forensic evidence chain.",
        },
      ],
      introAudioTranscript:
        "Stage five. Final accusation at Kalmarsund. Evening light shimmers across Kalmar Castle and the Öland Bridge, and the prosecutor is waiting for your final decision. Test every alibi against Kalmar's real distances, the Svinö traffic camera, and the lab results before you name the killer.",
      englishIntroAudioUrl: "/audio/en/kalmar/intro-etapp-5.mp3",
      success: "Case File 06 is solved!",
    },
  },
  solution: {
    brokenAlibi:
      "Fredrik claimed he drove across the Öland Bridge at 20:35 and sat in Färjestaden from 20:55, but the cell tower log (Slottsparken 21:02–21:09, Kalmar C 21:14), the 21:19 Svinö traffic camera, and the harbor café at 21:28 shatter his alibi.",
    motive:
      "Cover up the forged deed of gift for the family estate and escape an urgent 140,000 SEK bankruptcy demand from Östersjö Kapital KB.",
    decisive:
      "Keyfob #11 at 21:01, Slottsparken/Kalmar C cell tower log, CCTV at Kalmar C (21:14) & Svinö (21:19), the cast-iron paperweight lab report, and the seizure of K-09 in storage locker #22.",
    summary:
      "Fredrik Ekman faced a 140,000 SEK bankruptcy demand and forged a deed of gift for the family estate using modern ink. When Gustaf Ekman exposed the hoax under UV light at 20:48 and threatened to call police at 21:20, Fredrik unlocked the Slottsparken side door with Birgitta's old keyfob #11 at 21:01, struck Gustaf with a 2.7 kg cast-iron paperweight at 21:06, stashed signet ring K-09 and the original will in locker #22 at Kalmar C at 21:14, and didn't enter the Öland Bridge until 21:19.",
    reveal: [
      "At 20:48, Gustaf Ekman discovered under UV light that Fredrik's deed of gift for the family estate was forged with modern ink and threatened to call police at 21:20.",
      "Fredrik faced a 140,000 SEK bankruptcy demand from Östersjö Kapital KB and had already borrowed Birgitta's old keyfob #11 inside the family binder.",
      "He did not drive across the Öland Bridge at 20:35 — instead he unlocked the Slottsparken side door at 21:01, struck Gustaf with the 2.7 kg paperweight at 21:06, and stole signet ring K-09 and the original will.",
      "At 21:14 he hid the stolen items and fob #11 in storage locker #22 at Kalmar Central Station, crossed Svinö bridgehead onto the Öland Bridge at 21:19, and didn't reach Färjestaden until 21:28.",
      "The 21:19 traffic camera, 21:14 station camera, cell tower log, paperweight lab report, and locker #22 seizure seal his guilt.",
    ],
    motives: {
      "motive-fredrik-140000": "Hide the forged deed of gift for the family estate and escape the 140,000 SEK bankruptcy demand from Östersjö Kapital KB",
      "motive-birgitta-konst": "Seize control of the family's art collection on Kvarnholmen",
      "motive-johan-bonus": "Revenge over an unpaid partner bonus at the appraisal firm",
      "motive-perarne-ring": "Steal the 16th-century signet ring K-09 for a private historical collection",
    },
    decisiveOptions: {
      "decisive-kalmar-tech": "Keyfob #11 at 21:01, Slottsparken/Kalmar C cell tower, Svinö 21:19 CCTV, paperweight lab report & locker #22 seizure",
      "decisive-birgitta-brak": "Birgitta disagreed with Gustaf and was the registered owner of keyfob #11",
      "decisive-johan-nyckel": "Johan had daytime access to the vault and handled ring K-09",
      "decisive-karin-uv": "Karin lent Gustaf her portable UV lamp earlier in the day",
    },
    prosecution: {
      culprit: ["fredrik", "fredrik ekman", "ekman"],
      motive: ["140 000", "140000", "140,000", "debt", "bankruptcy", "deed", "forged", "forgery", "östersjö", "ostersjo"],
      weapon: ["paperweight", "cast iron", "cast-iron", "iron", "metal"],
      scene: ["archive room", "archive", "slottsparken", "kalmar"],
      window: ["21:06", "2106", "21.06", "21:01", "21:11", "9:06"],
    },
    resolution: {
      introText: "The prosecutor in Kalmar weighs your charges point by point against the trail across Slottsparken, Kalmar Central Station, and the Öland Bridge.",
      culprit: {
        correctLabel: "Fredrik Ekman (real estate broker & eldest nephew)",
        explanation:
          "Fredrik claimed he sat in Färjestaden from 20:55, but keyfob #11 at 21:01, the cell tower log, the Kalmar C station camera at 21:14, and the Svinö bridgehead traffic camera at 21:19 shatter his alibi.",
      },
      motive: {
        correctLabel: "Hide the forged deed of gift and the 140,000 SEK debt demand",
        explanation:
          "Fredrik faced a bankruptcy petition from Östersjö Kapital KB Monday morning. When Gustaf exposed the modern ink under UV light at 20:48 and threatened to call police at 21:20, everything unraveled.",
      },
      weapon: {
        correctLabel: "Heavy black-lacquered cast-iron paperweight (2.7 kg)",
        explanation:
          "The medical examiner tied the injury to an angular cast-iron object weighing roughly 2.7 kg, and NFC recovered Gustaf's blood, Fredrik's thumbprint, and dark-blue wool fibers from his blazer on the paperweight in the lilac hedge.",
      },
      scene: {
        correctLabel: "Archive Room at Kalmarsunds Bouppteckning AB by Slottsparken",
        explanation:
          "Fredrik slipped in through the side door on Chestnut Lane at 21:01 using Birgitta's old keyfob #11 (borrowed inside the family binder) and left at 21:11 carrying signet ring K-09 and the original will.",
      },
      window: {
        correctLabel: "21:06 (entry 21:01, locker #22 at 21:14, Öland Bridge 21:19)",
        explanation:
          "The shattered brass clock on the oak floor and the desk vibration sensor pin the exact time to 21:06 — thirteen minutes before Fredrik's car entered the Öland Bridge.",
      },
      evidence: {
        correctLabel: "Keyfob #11, cell tower log, CCTV Kalmar C 21:14 & Svinö 21:19, lab report & locker #22",
        explanation:
          "The forensic evidence seals Fredrik's guilt while Kalmar's real distances clear Birgitta (Hotell Kvarnholmen, 11 min), Johan (guest harbor, 11 min), Karin (Kalmar C at 21:06), and Per-Arne (Färjestaden, 14.1 km).",
      },
      epilogue:
        "Renaissance signet ring K-09 and the original will are safely back in custody. Fredrik Ekman is tied to the murder of Gustaf Ekman at 21:06, and Case File 06 is officially closed.",
      audioTranscript:
        "The investigation at Kalmarsund is closed. On the spring evening of April seventeenth beside Kalmar Castle, a tidy family alibi unraveled against the timestamps on the Öland Bridge. At twenty-one oh-six, attorney Gustaf Ekman was struck down with his own two-point-seven-kilogram cast-iron paperweight inside the archive room, stopping the brass desk clock on the floor in that exact minute. Behind the killing stood his eldest nephew, Fredrik Ekman. Facing an urgent one-hundred-forty-thousand-kronor bankruptcy demand from Östersjö Kapital, Fredrik had forged a deed of gift for the family estate using modern ink. When Gustaf uncovered the forgery under UV light at twenty forty-eight and threatened to call the police at twenty-one twenty, Fredrik did not drive across the bridge as he claimed. Instead, he used his aunt's old keyfob number eleven — borrowed inside the family binder two days earlier — to unlock the side door facing Slottsparken at twenty-one oh-one. After the attack, he tossed the paperweight into the hedge, hid Renaissance signet ring K-09, the original will, and fob eleven inside storage locker twenty-two at Kalmar Central Station at twenty-one fourteen, and was caught at twenty-one nineteen on the traffic camera at Svinö bridgehead driving out across the six-thousand-seventy-two-meter Öland Bridge. The paperweight lab report, the cell tower log, the station camera, and the locker twenty-two seizure leave no room for doubt, while Birgitta on Kvarnholmen, Johan at the guest harbor, Karin at Kalmar Central, and Per-Arne in Färjestaden are all cleared. Justice has been served, and Case File six is closed.",
      englishAudioUrl: "/audio/en/kalmar/kalmar-upplosning.mp3",
    },
  },
  missFeedback:
    "That claim doesn't fall on those specific documents. Pick the right statement and pair the evidence that actually disproves it.",
  cooldownFeedback: "I'm not saying another word without my attorney.",
  catalog: {
    locationLabel: "Kalmar & Öland Bridge, Småland",
    durationLabel: "90–150 minutes",
    playersLabel: "1–4 phones + optional TV",
    teaser:
      "During a private estate appraisal beside Kalmar Castle, the executor is found dead in the archive room — and the family's 16th-century gold signet ring is missing. Test five family alibis across Kvarnholmen, Kalmar Guest Harbor, and the Öland Bridge.",
    highlights: [
      "One-time purchase — no subscription",
      "1–4 phones play together in real time",
      "Optional big-screen evidence board on TV or computer",
      "Game code stays active for 7 days once you start",
    ],
    badge: "Case File 06",
    giftPlaceholder: "Happy holidays! Gather the family and solve the inheritance mystery by Kalmar Castle and the Öland Bridge.",
  },
  map: {
    regionLabel: "Kalmar, Kalmarsund & Öland Bridge · Småland / Öland",
    waterLabels: ["KALMARSUND"],
    locations: {
      arkivhuset: { label: "Archive Building · Slottsparken", sublabel: "Crime scene · 21:06" },
      "kalmar-slott": { label: "Kalmar Castle", sublabel: "150 m · 2 min walk" },
      "kalmar-c": { label: "Kalmar C · Locker #22", sublabel: "Camera 21:14 & seizure" },
      kvarnholmen: { label: "Kvarnholmen & Guest Harbor", sublabel: "900 m · 11 min walk" },
      "svino-kamera": { label: "Svinö Bridgehead · Öland Bridge", sublabel: "Traffic camera 21:19" },
      "mast-kalmar": { label: "Tower Slottsparken & Svinö", sublabel: "Cell tower log" },
      farjestaden: { label: "Färjestaden · Harbor Café", sublabel: "Öland · arrival 21:28" },
    },
    routes: {
      "r-arkiv-slott": { distanceLabel: "150 m", timeLabel: "2 min" },
      "r-arkiv-kalmarc": { distanceLabel: "750 m", timeLabel: "9 min" },
      "r-kalmar-svino": { distanceLabel: "4.5 km", timeLabel: "7 min drive" },
      "r-olandsbron": { distanceLabel: "6,072 m bridge", timeLabel: "6 min (16–18 min total)" },
    },
  },
};
