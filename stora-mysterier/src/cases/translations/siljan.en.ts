import type { CaseTranslation } from "../localize";

export const siljanEn: CaseTranslation = {
  caseId: "siljan-langbryggan",
  locale: "en",
  title: "The Mystery at Rättvik's Long Pier",
  subtitle: "A case from the Lake Siljan dossier archive",
  location: "Långbryggan, Rättvik by Lake Siljan",
  duration: "90–150 minutes",
  victim: "Birger Nyström, 64, art appraiser and chair of Stiftelsen Siljans Kulturarv",
  disclaimer:
    "All people, companies, vessels, and events in this case are fictional. The places around Lake Siljan — Rättvik, Långbryggan (the Long Pier), Tällberg, Leksand, and Mora — are real.",
  intro:
    "On Friday evening, October 16, art appraiser Birger Nyström is found dead by the steamboat quay at the very tip of the 628-meter-long Långbryggan in Rättvik. Police initially assume a slip in the autumn fog. You have been handed sealed Dossier 02. Five people around Lake Siljan had reason to stop Birger — but the roads between Rättvik, Tällberg, Leksand, and Mora do not lie.",
  missFeedback:
    "That claim isn't shaken by this evidence. Pick the right statement and present the combination that truly contradicts it.",
  cooldownFeedback: "I won't answer any more speculation — speak to my lawyer.",
  catalog: {
    locationLabel: "Rättvik & Lake Siljan, Dalarna",
    durationLabel: "90–150 minutes",
    playersLabel: "1–4 phones + optional TV",
    teaser:
      "On a foggy October evening, art appraiser Birger Nyström is found dead at the far end of Rättvik's 628-meter Long Pier. Test five suspects' alibis against real driving times around Lake Siljan, CCTV frames, UV findings, and bank records.",
    highlights: [
      "One-time purchase €9 — no subscription",
      "1–4 phones play together in real time",
      "Optional big-screen investigation board on TV or laptop",
      "Game code valid for 7 days from start",
    ],
    badge: "Dossier 02",
    giftPlaceholder: "Enjoy the night! Gather your friends and solve the mystery at Rättvik's Long Pier.",
  },
  suspects: {
    astrid: {
      role: "Art Conservator, Dalabild Restaurering AB",
      profile:
        "Respected conservator in Rättvik who has restored historic Dalarna folk paintings for Stiftelsen Siljans Kulturarv for years. Methodical, soft-spoken, with access to the foundation's archive and lakeside boathouse.",
      claimedAlibi:
        "Says she armed her studio in Rättvik at 20:55, drove the 12 km to her cottage in Tällberg, and stayed there from 21:10 all evening.",
      claims: {
        "astrid-tallberg": "I drove to Tällberg at 20:55 and stayed there from 21:10 all evening.",
        "astrid-bryggan": "I never set foot on Långbryggan that evening.",
        "astrid-tavla":
          "K-42 is an authentic 18th-century work — I have never accepted private money for any painting.",
      },
      testimonyAudio: {
        durationHint: "0:36",
        transcript:
          "I locked the studio in Rättvik at twenty past, no, five to nine, 20:55. You'll see it in the alarm log. Then I drove straight down to the house in Tällberg and got there at ten past nine. I stayed there the rest of the evening. Birger and I worked together for years on the foundation's paintings, but no, I never set foot out on Långbryggan that night. And painting K-42 is authentic, of course. I have never taken private money for a painting.",
        voiceDirection:
          "Calm, measured conservator voice. Slight slip before correcting to 20:55. Flat denial on Långbryggan and K-42.",
        englishAudioUrl: "/audio/en/siljan/testimony-astrid.mp3",
      },
    },
    klas: {
      role: "Skipper of M/S Siljans Stjärna, Siljans Sjöfart AB",
      profile:
        "Runs charter cruises on Lake Siljan out of Rättvik pier. Blunt and practical, irritated by the foundation's new pier fees and strict cash audits.",
      claimedAlibi:
        "Says he docked at Rättvik pier at 20:30, locked the vessel at 20:45, and drove straight north to Mora (38 km) where he spent the rest of the evening at Mora Gästgiveri.",
      claims: {
        "klas-mora": "I left Rättvik at 20:45 and drove straight to Mora.",
        "klas-charter": "I have no score to settle with Birger and wasn't near the pier after 20:45.",
      },
      testimonyAudio: {
        durationHint: "0:29",
        transcript:
          "I docked at Rättvik pier at half past eight, secured the lines on Siljans Stjärna, and locked up at quarter to nine. After that I got in the car and drove straight north to Mora. It's nearly forty kilometers, so I stayed at Mora Gästgiveri the rest of the night. Birger? He liked meddling with pier fees, sure, but I wasn't anywhere near Långbryggan after quarter to nine.",
        voiceDirection:
          "Gruff, practical lake skipper. Dismissive about Birger, overly certain about 20:45.",
        englishAudioUrl: "/audio/en/siljan/testimony-klas.mp3",
      },
    },
    malin: {
      role: "Auction Specialist, Dala Auktionsverk AB (Birger's niece)",
      profile:
        "Birger's niece and a sharp auction specialist in Leksand. Locked in a bitter inheritance dispute after Birger proposed donating his private art collection to the foundation.",
      claimedAlibi:
        "Says she attended an evening preview at Leksands Kulturhus (21 km from Rättvik) from 20:30 until after 22:00.",
      claims: {
        "malin-leksand": "I was in Leksand at the cultural center from 20:30 until after 22:00.",
      },
      testimonyAudio: {
        durationHint: "0:27",
        transcript:
          "Yes, Birger and I had a row on the phone earlier Friday, I won't hide that. We strongly disagreed about what should happen to his private collection. But that evening I was in Leksand, at the cultural center preview from half past eight until past ten. There's a guest list and receipts to prove it. You don't drive back and forth to Rättvik in the middle of an evening preview.",
        voiceDirection:
          "Poised, sharp, candid about the argument, confident about her Leksand alibi.",
        englishAudioUrl: "/audio/en/siljan/testimony-malin.mp3",
      },
    },
    torsten: {
      role: "Former Caretaker & Pier Warden, Stiftelsen Siljans Kulturarv",
      profile:
        "Maintained the boathouse and pier for ten years until Birger dismissed him in September over a dispute about renovation invoices. Knows every plank of Långbryggan.",
      claimedAlibi:
        "Says he spent the entire evening in his woodworking shop in Tällberg and never went anywhere.",
      claims: {
        "torsten-tallberg": "I stayed in my workshop in Tällberg all evening and didn't go anywhere.",
        "torsten-brev": "I've had zero contact with Birger since I left.",
      },
      testimonyAudio: {
        durationHint: "0:23",
        transcript:
          "Of course I was furious when Birger fired me from the foundation in September. I'd looked after that pier and boathouse for ten years. But I haven't been in touch with him since I left, and Friday evening I spent in my workshop in Tällberg working on old window frames. I didn't go anywhere that night.",
        voiceDirection: "Weathered, bitter, defensive about the firing.",
        englishAudioUrl: "/audio/en/siljan/testimony-torsten.mp3",
      },
    },
    signe: {
      role: "Culture Journalist, Siljans Tidende (Mora)",
      profile:
        "Investigative culture reporter at the fictional local paper Siljans Tidende in Mora. Long interested in illicit trading of antique Dalarna folk art.",
      claimedAlibi:
        "Says she stayed at the newsroom in Mora (38 km away) all evening and filed a column at 21:40 without ever driving to Rättvik.",
      claims: {
        "signe-mora": "I stayed at the newsroom in Mora all evening and never drove to Rättvik.",
        "signe-mote": "I had no meeting scheduled with Birger that evening.",
      },
      testimonyAudio: {
        durationHint: "0:21",
        transcript:
          "I stayed at the Siljans Tidende newsroom in Mora all evening finishing a culture column that went in at twenty-one forty. I only knew Birger Nyström as an interviewee on heritage stories. No, I had no meeting scheduled with him Friday night, and I never drove down to Rättvik.",
        voiceDirection: "Quick, journalistic, slightly guarded when denying the meeting.",
        englishAudioUrl: "/audio/en/siljan/testimony-signe.mp3",
      },
    },
  },
  evidence: {
    brottsplatsrapport: {
      title: "Crime Scene Report, Långbryggan",
      stamp: "POLICE",
      source: "Rättvik Police · Oct 16",
      summary: "Birger Nyström was found at 22:45 by the steamboat quay, 628 m out on Lake Siljan.",
      body:
        "At 22:45 Birger Nyström was found lifeless beside the mooring bollard at the steamboat quay at the very tip of Långbryggan in Rättvik (628 meters from shore). Raw autumn fog and wet planks. Next to the body, officers recovered a cracked digital field voice recorder whose display froze at 21:38, a torn corner of a brown archive envelope marked K-42, and a circular scrape mark in the planks beside the bollard.",
      audioCaption: "Voiced crime scene report (0:36)",
      englishAudioUrl: "/audio/en/siljan/report-brottsplats.mp3",
      transcript:
        "Crime scene report, Långbryggan in Rättvik, October sixteenth. At 22:45 Birger Nyström is found lifeless by the steamboat quay at the far end of the 628-meter pier. Thin autumn fog and damp planks. Beside the black mooring bollard lie a cracked digital field recorder frozen at 21:38, and a torn corner of a brown archive envelope marked K-42. A circular scrape in the timber suggests a heavy metal object.",
    },
    obduktion: {
      title: "Autopsy Report, Birger Nyström",
      stamp: "FORENSICS",
      source: "Forensic Medicine · Preliminary",
      summary: "Heavy blunt-force trauma to the back of the head — not an accidental slip.",
      body:
        "Cause of death: severe skull fracture from a single heavy blow to the back of the head with a circular metal object (diameter approx. 13–15 cm, such as the base ring of an antique cast-iron lantern). The angle of impact rules out a fall onto flat pier planks. Time of death estimated at 21:35–21:45. Microscopic particles of iron oxide and an unusual white pigment were recovered from the wound edges.",
      audioCaption: "Voiced autopsy report (0:33)",
      englishAudioUrl: "/audio/en/siljan/report-obduktion.mp3",
      transcript:
        "Autopsy report regarding Birger Nyström. Cause of death: severe skull fracture from a single heavy blow to the back of the head with a heavy circular metal object, approximately thirteen to fifteen centimeters in diameter, such as the base ring of an antique cast-iron lantern. The angle of impact rules out a fall onto flat pier planks. Time of death is estimated between nine thirty-five and nine forty-five P.M. Microscopic particles of iron oxide and an unusual white pigment were recovered from the wound edges.",
    },
    rattslakare: {
      title: "Medical Examiner's Audio Note",
      stamp: "AUDIO",
      source: "Medical Examiner · Dictated Statement",
      summary: "Confirms a blow with a heavy cast-iron object and white pigment in the wound.",
      body:
        "The medical examiner rules out an accidental fall. The wound matches the circular base ring of a heavy cast-iron storm lantern, with the time window set to 21:35–21:45. Both iron oxide and traces of a white paint pigment were sent for lab analysis.",
      audioCaption: "Medical examiner's statement (0:29)",
      englishAudioUrl: "/audio/en/siljan/report-rattslakare.mp3",
      transcript:
        "Forensic statement regarding Birger Nyström. Cause of death is heavy blunt-force trauma to the back of the head, completely inconsistent with a fall onto flat pier planks. The wound matches the circular base ring of a heavy cast-iron object, such as an old storm lantern. Microscopic traces of iron oxide and an unusual white pigment blend were recovered from the wound edges. Time of death is estimated between 21:35 and 21:45.",
    },
    "photo-bryggan": {
      title: "Crime Scene Photo, Långbryggan Steamboat Quay",
      stamp: "PHOTO",
      source: "Forensics · 23:10",
      summary: "Nighttime photo from the steamboat quay on Långbryggan.",
      body:
        "Photograph taken at the far tip of Långbryggan (628 m from shore) in the autumn fog.",
      photo: {
        alt: "Nighttime crime scene photo from the steamboat quay on Långbryggan in Rättvik",
        hiddenClues: {
          "diktafon-2138": "A small device lies on the planks with its screen still lit",
          "lykta-avtryck": "A small dark lump sits beside the bollard's right mounting bolt",
          "kuvert-remsa": "The paper's edge is unevenly torn and the surface is buckled by damp",
        },
      },
    },
    "karta-siljan": {
      title: "Map & Real Driving Times around Lake Siljan",
      stamp: "REFERENCE",
      source: "Traffic Data · Route 70 & Långbryggan",
      summary: "Real road distances between Rättvik, Tällberg, Leksand, and Mora plus pier walking time.",
      body:
        "Långbryggan in Rättvik is 628 meters long (built in 1895, restored in 1992 with 2,938 planks). A brisk walk out to the steamboat quay takes approx. 7–8 minutes each way (15–16 min round trip). Always test suspects' alibis against the real driving times around Lake Siljan.",
      table: {
        headers: ["Route", "Distance", "Normal travel time", "Note"],
        rows: [
          ["Rättvik – Tällberg", "12 km", "approx. 13 min (car)", "Along Siljan's east shore"],
          ["Tällberg – Leksand", "11 km", "approx. 15 min (car)", "South toward Leksand"],
          ["Rättvik – Leksand", "21 km", "approx. 19 min (car)", "Via Route 70"],
          ["Rättvik – Mora", "38 km", "approx. 33 min (car)", "North via Route 70"],
          ["Leksand – Mora", "58 km", "approx. 49 min (car)", "Via Route 70"],
          ["Långbryggan (one way)", "628 m", "approx. 8 min (on foot)", "Shore to steamboat quay"],
        ],
        meta: ["Real road distances around Lake Siljan in Dalarna."],
      },
    },
    "sms-birger": {
      title: "SMS Thread, Birger Nyström & Astrid Falk",
      stamp: "CELL PHONE",
      source: "Birger's Phone · Oct 16",
      summary: "Birger confronted Astrid about a UV inspection report that same afternoon.",
      body: "Extract from Birger Nyström's cell phone from Friday afternoon, October 16.",
      smsThread: [
        {
          text: "Astrid, I got the UV inspection back on the archive piece today. We need to talk privately before the board gets the papers on Monday.",
        },
        {
          text: "There must be some misunderstanding with the lighting, Birger. I'm at the studio until late and then heading to Tällberg.",
        },
        {
          text: "I'm walking out to the pavilion on Långbryggan to read through my notes in peace. Come if you want to explain yourself before I meet the press at 22:00.",
        },
      ],
    },
    "vittne-strand": {
      title: "Witness Statement, Evening Walker on Strandpromenaden",
      stamp: "WITNESS",
      source: "Interview Protocol · Oct 16, 23:20",
      summary: "Found Birger at 22:45 and noticed the side door of Siljans Båthus standing ajar.",
      body:
        "\"I took my evening walk out onto Långbryggan despite the fog. At 22:45 I found a man lying by the steamboat quay at the far end and called 112 right away. When I ran back toward shore to meet the ambulance at 22:50, I noticed the side door of Siljans Båthus by the pier entrance was standing slightly ajar even though it was pitch dark inside.\"",
    },
    "lab-fibrer-pending": {
      title: "Lab Report, First Trace Batch (Pier Railing)",
      stamp: "LAB",
      source: "Pending Analysis",
      summary: "Fibers lifted from the pier railing have been sent for analysis.",
      body: "The first batch of trace fibers from Långbryggan's railing is being analyzed. Results will arrive as the investigation progresses.",
      lab: {
        pendingText: "Analysis in progress. The lab will report back once more clues are secured.",
      },
    },
    "lab-lykta-pending": {
      title: "Lab Report, Cast-Iron Lantern from the Reeds",
      stamp: "LAB",
      source: "Requestable Forensic Analysis",
      summary: "A heavy cast-iron lantern pulled from the reeds beside the boathouse can be sent for trace analysis.",
      body:
        "Divers recovered a 3.4 kg cast-iron storm lantern from the reeds just beside Siljans Båthus. The handle and base ring are still unexamined — send it to the lab for DNA and pigment analysis.",
      lab: {
        pendingText: "Lantern submitted to the forensic lab for blood and pigment analysis.",
      },
    },
    "photo-cctv": {
      title: "CCTV Camera, Strandpromenaden",
      stamp: "CCTV",
      source: "Camera 02 · Pier Entrance",
      summary: "A figure in a light raincoat walks onto Långbryggan at 21:29 and returns at 21:46.",
      body:
        "Still frame from Camera 02 at the shore entrance to Långbryggan. The same figure in a light raincoat carrying a shoulder bag was logged walking back ashore at 21:46:08 — exactly 17 minutes later (628 m out + 628 m back at a brisk pace).",
      photo: {
        alt: "Infrared CCTV image from Strandpromenaden at Långbryggan at 21:29",
        hiddenClues: {
          "cctv-tid-2129": "The camera shows the date 16 OCT and the time on the same line",
          "cctv-regnkappa": "The person walks close to the right railing and carries something dark at their side",
          "siljan-pensel-vit": "A brush with pale bristles lies among the leaves",
          "siljan-farg-racke": "A pale patch of paint marks the nearest railing",
        },
      },
    },
    "passerlogg-bathus": {
      title: "Access Log, Siljans Båthus",
      stamp: "LOG",
      source: "Electronic Keyfob System · Oct 16",
      summary: "Spare keyfob #04 (signed out to Astrid Falk) opened the boathouse at 21:26.",
      body:
        "Siljans Båthus at the base of Långbryggan uses an electronic keyfob lock. The log shows that keyfob #04 — the foundation's spare fob signed out to Astrid Falk for transporting art crates — was used both before and after the murder minute 21:38.",
      table: {
        headers: ["Time", "Door", "Keyfob", "Registered Holder"],
        rows: [
          ["16:12", "Boathouse side door", "Fob #01", "Birger Nyström (chair)"],
          ["16:40", "Boathouse side door", "Fob #01", "Birger Nyström (locked)"],
          ["21:26", "Boathouse side door", "Fob #04", "Astrid Falk (spare fob)"],
          ["21:49", "Boathouse side door", "Fob #04", "Astrid Falk (not fully latched)"],
        ],
        meta: ["Torsten Lindqvist's keyfob #02 was deactivated on September 18."],
      },
    },
    "kvitto-klas": {
      title: "Receipts, Klas Holmberg (Rättvik & Mora)",
      stamp: "RECEIPT",
      source: "Card Extract · Oct 16",
      summary: "Refueled in Rättvik at 21:08 — yet paid in Mora at 21:43 (38 km / 33 min away).",
      body:
        "Two card purchases on Klas Holmberg's debit card: 1) Rättviks Vägservice at 21:08 (diesel 680 SEK). 2) Mora Gästgiveri, Mora, at 21:43 (main course & light beer 245 SEK). Rättvik–Mora is 38 km (approx. 33 min drive). Klas left Rättvik 23 minutes later than he claimed — yet he could not possibly have been on Långbryggan at 21:38.",
    },
    "kvitto-malin": {
      title: "Guest List & Receipt, Leksands Kulturhus",
      stamp: "RECEIPT",
      source: "Leksands Kulturhus · Oct 16",
      summary: "Malin Sjöberg checked in at 20:28 and paid in Leksand at 21:44.",
      body:
        "Check-in sheet and card receipt from the evening preview at Leksands Kulturhus (21 km / approx. 19 min drive from Rättvik): Malin Sjöberg signed in at 20:28, gave an introduction on folk art at 21:30 per the host, and paid at the cloakroom at 21:44.",
    },
    "kvitto-torsten": {
      title: "Road Camera & Card Purchase, Torsten Lindqvist",
      stamp: "RECEIPT",
      source: "Tällberg & Leksand · Oct 16",
      summary: "Passed Tällberg at 21:18 and shopped in Leksand at 21:36.",
      body:
        "Torsten lied about staying in his workshop all evening: his van was caught by a traffic camera heading south through Tällberg at 21:18, and his card was used at the self-checkout of Leksands Kvällsbygg at 21:36 (21 km / approx. 19 min from Rättvik) — two minutes before the murder.",
    },
    "parkering-signe": {
      title: "Newsroom Log Mora & Parking Ticket Rättvik",
      stamp: "RECEIPT",
      source: "Siljans Tidende & Rättvik Parking Zone",
      summary: "Signe was in Mora at 21:19 and only reached Rättvik at 21:55.",
      body:
        "Signe Ekström's card paid for coffee at Mora Kafferosteri at 21:19 and she logged out of the Mora newsroom at 21:22 (38 km / approx. 33 min north of Rättvik). At 21:55 her car bought a parking ticket at Rättvik Strandpromenad — 17 minutes after Birger's recorder stopped at 21:38.",
    },
    "brev-torsten": {
      title: "Angry Letter from Torsten Lindqvist",
      stamp: "SEIZED",
      source: "Birger's Desk · Sept 24",
      summary: "Torsten wrote a furious letter after being fired in September.",
      body:
        "Handwritten letter dated September 24, found in Birger's desk drawer: \"You think you own all of Långbryggan, Birger. Ten years of hard work and you throw me out over an invoice you approved yourself last spring. We are not done with each other. / Torsten\".",
    },
    "charter-logg": {
      title: "Cashbook, M/S Siljans Stjärna",
      stamp: "SEIZED",
      source: "Cabin of M/S Siljans Stjärna",
      summary: "Unreported cash charters explain why Klas lingered until 21:08.",
      body:
        "A handwritten side ledger in the skipper's cabin reveals cash-paid autumn charters never reported toward the foundation's pier fee. Klas stayed aboard past 21:00 to hide the cashbook — hence his delayed departure for Mora.",
      table: {
        headers: ["Date", "Cruise", "Cash", "Reported to Foundation"],
        rows: [
          ["Oct 2", "Group of 18", "4,500 SEK", "Unreported"],
          ["Oct 9", "Group of 22", "5,500 SEK", "Unreported"],
          ["Oct 16", "Evening cruise Siljan", "3,800 SEK", "Unreported"],
        ],
      },
    },
    "atelje-larm": {
      title: "Alarm Log, Dalabild Restaurering AB",
      stamp: "LOG",
      source: "Alarm Center · Rättvik",
      summary: "Astrid armed her studio at 20:55 — but never drove to Tällberg.",
      body:
        "The studio alarm in central Rättvik (only 900 meters from the base of Långbryggan) was armed by Astrid Falk at 20:55. No further events overnight.",
      table: {
        headers: ["Time", "Event", "Code", "Location"],
        rows: [
          ["08:14", "Disarmed", "Code 01 (Astrid Falk)", "Dalabild Restaurering, Rättvik"],
          ["20:55", "Armed (night mode)", "Code 01 (Astrid Falk)", "Dalabild Restaurering, Rättvik"],
        ],
      },
    },
    "arkivblad-fragment": {
      title: "Torn Archive Sheets from Birger's Briefcase",
      stamp: "FRAGMENT",
      source: "Split among investigators",
      summary: "Four loose sheets from Birger's archive review of a swapped Dalarna folk painting.",
      body:
        "Birger's own inspection notes were scattered inside his shoulder bag. Combine every investigator's sheet to see the full picture.",
      fragments: {
        "frag-arkiv-1": {
          label: "Sheet 1 of 4",
          body: "Foundation inventory, Oct 14: Work catalog number K-42 (\"Winter Wedding at Siljan\", dated 1784) returned from conservation in August.",
        },
        "frag-arkiv-2": {
          label: "Sheet 2 of 4",
          body: "The old wax stamp on the reverse lacks craquelure and smells faintly of fresh linseed oil. The canvas is stretched with newer tacks than in the 2019 protocol.",
        },
        "frag-arkiv-3": {
          label: "Sheet 3 of 4",
          body: "365 nm UV test on Oct 15 produced bright white fluorescence in the kurbits flower — clear signature of titanium dioxide (TiO2), a pigment that did not exist before the 1920s.",
        },
        "frag-arkiv-4": {
          label: "Sheet 4 of 4",
          body: "Conservator: Dalabild Restaurering AB (Astrid Falk). Traced rumor of a sale through a broker in Uppsala — must verify with Signe Ekström Friday at 22:00.",
        },
      },
    },
    "exhibit-uv-rapport": {
      title: "Exhibit, UV Inspection of Catalog No. K-42",
      stamp: "SEIZED",
      source: "Birger's Briefcase · Oct 15",
      summary: "UV photo exposes modern white pigment (TiO2) in a supposed 18th-century painting.",
      body:
        "Birger Nyström's own UV inspection of painting K-42 shows stark white fluorescence in the kurbits motif — unmistakable proof that the work hanging in the foundation archive is a modern copy.",
      photo: {
        alt: "UV inspection sheet for catalog number K-42 beside an illuminated kurbits painting",
        hiddenClues: {
          "uv-titandioxid": "Only part of the flower lights up; the rest stays dark",
        },
      },
    },
    "urklipp-stiftelsen": {
      title: "Archive Clipping, Siljans Tidende",
      stamp: "ARCHIVE",
      source: "Siljans Tidende · Fictional Local Paper",
      summary: "Item noting Dalabild Restaurering received the commission to restore K-42.",
      body:
        "May news item: \"Stiftelsen Siljans Kulturarv is now entrusting its treasure 'Winter Wedding at Siljan' (cat. K-42) for gentle cleaning to conservator Astrid Falk at Dalabild Restaurering AB in Rättvik. The painting is scheduled to return in late summer.\"",
    },
    "katalog-register": {
      title: "Art Register, Stiftelsen Siljans Kulturarv",
      stamp: "REGISTER",
      source: "Foundation Archive · Rättvik",
      summary: "Only Astrid Falk had access to K-42 over the summer.",
      body: "Extract from the foundation's loan and conservation ledger.",
      table: {
        headers: ["Cat. No.", "Work", "Checked Out", "Returned", "Custodian"],
        rows: [
          ["K-39", "Dala Horse & Wreath (1812)", "Mar 12", "Apr 28", "Astrid Falk"],
          ["K-41", "Church Boat at Rättvik (1798)", "Not loaned", "In archive", "—"],
          ["K-42", "Winter Wedding at Siljan (1784)", "May 19", "Aug 11", "Astrid Falk"],
          ["K-44", "Wedding Procession, Leksand (1824)", "Not loaned", "In archive", "—"],
        ],
      },
    },
    "sms-signe": {
      title: "SMS Thread, Signe Ekström & Birger",
      stamp: "CELL PHONE",
      source: "Signe's Phone · Oct 16",
      summary: "Reveals Signe arranged a secret 22:00 meeting at Strandpromenaden.",
      body: "Text exchange between culture journalist Signe Ekström and Birger Nyström on Friday evening.",
      smsThread: [
        {
          text: "Signe, I have the proof now. One of our 18th-century works has been swapped. Can you come down to Rättvik at 22:00? Strandpromenaden.",
        },
        {
          text: "Leaving the Mora newsroom just after 21:20 so I'll be there just before 22:00. Keep the envelope safe.",
        },
        {
          text: "Birger? I'm at Strandpromenaden now, you're not answering. Is everything okay?",
        },
      ],
    },
    "testamente-utkast": {
      title: "Draft Will, Birger Nyström",
      stamp: "ARCHIVE",
      source: "Law Office · Copy",
      summary: "Explains the dispute between Birger and his niece Malin Sjöberg.",
      body:
        "Unsigned draft dated October 10 proposing that Birger's private collection of Dalarna folk paintings pass to Stiftelsen Siljans Kulturarv instead of his closest relative Malin Sjöberg. Explains Friday's heated call, yet does not dent Malin's Leksand alibi.",
    },
    "photo-bathus": {
      title: "Crime Scene Photo, Inside Siljans Båthus",
      stamp: "PHOTO",
      source: "Forensics · Oct 17, 00:15",
      summary: "An empty wall hook and wet footprints on the wooden floor.",
      body:
        "Photograph taken inside Siljans Båthus at the base of Långbryggan.",
      photo: {
        alt: "Interior of Siljans Båthus",
        hiddenClues: {
          "saknad-lykta": "The hook is still there, but what hung from it has left a lighter outline",
        },
      },
    },
    "mastlogg-siljan": {
      title: "Cell Tower Log, Masts around Lake Siljan",
      stamp: "TECH",
      source: "Telecom Operator · Court Order",
      summary: "Astrid's phone hits Rättvik Strand at 21:36 and 21:41 — not Tällberg!",
      body:
        "Cell tower connections for the five suspects' cell phones on Friday evening, October 16. The Rättvik Strand mast covers Strandpromenaden, the boathouse, and Långbryggan, but does not reach Tällberg (12 km south).",
      table: {
        headers: ["Person", "Time", "Cell Tower", "Distance to Långbryggan"],
        rows: [
          ["Astrid Falk", "21:36", "Rättvik Strand", "0 km (at the pier)"],
          ["Astrid Falk", "21:41", "Rättvik Strand", "0 km (at the pier)"],
          ["Torsten Lindqvist", "21:36", "Leksand Centrum", "21 km (approx. 19 min)"],
          ["Malin Sjöberg", "21:39", "Leksand Kulturhus", "21 km (approx. 19 min)"],
          ["Klas Holmberg", "21:42", "Mora Centrum", "38 km (approx. 33 min)"],
          ["Signe Ekström", "21:21 → 21:54", "Mora → Rättvik Strand", "Arrived 16 min after murder"],
        ],
      },
    },
    "bank-proveniens": {
      title: "Bank Statement & Brokerage Settlement, Nordisk Proveniens HB",
      stamp: "BANK",
      source: "Financial Crime Extract · Uppsala/Rättvik",
      summary: "Two installments to Astrid Falk total 64,000 SEK.",
      body:
        "Brokerage firm Nordisk Proveniens HB in Uppsala paid two installments into Astrid Falk's private account over the autumn with the reference \"K-42 brokerage\".",
      table: {
        headers: ["Date", "Sender", "Recipient", "Reference", "Amount"],
        rows: [
          ["Aug 14", "Nordisk Proveniens HB", "Astrid Falk (private)", "K-42 brokerage part 1", "38,000 SEK"],
          ["Oct 2", "Nordisk Proveniens HB", "Astrid Falk (private)", "K-42 brokerage part 2", "26,000 SEK"],
        ],
        meta: ["Combined payout: 38,000 + 26,000 = 64,000 SEK."],
      },
      fragments: {
        "frag-bank-1": {
          label: "Settlement Aug 14",
          body: "Nordisk Proveniens HB (Uppsala) pays 38,000 SEK to Astrid Falk's private account, reference: K-42 brokerage part 1.",
        },
        "frag-bank-2": {
          label: "Settlement Oct 2",
          body: "Final settlement from Nordisk Proveniens HB: 26,000 SEK to the same private account, reference: K-42 brokerage part 2.",
        },
      },
    },
    "exhibit-anteckning": {
      title: "Exhibit, Birger's Damp Pocket Notebook",
      stamp: "SEIZED",
      source: "Birger's Coat Pocket",
      summary: "Birger had circled the total sum from Nordisk Proveniens HB.",
      body:
        "Spread from Birger Nyström's pocket notebook dated October 15. The two payments and the combined total are circled in red.",
      photo: {
        alt: "Birger's damp notebook with circled sum 64,000 SEK",
        hiddenClues: {
          "summa-64000": "Above the total are two partial amounts, and a note at the bottom",
        },
      },
    },
    "inventering-bathus": {
      title: "Inventory List, Siljans Båthus",
      stamp: "INVENTORY",
      source: "Stiftelsen Siljans Kulturarv",
      summary: "Cast-iron lantern #2 (3.4 kg, 14 cm base ring) has been missing since October 16.",
      body: "Check of equipment on the wall hooks in Siljans Båthus the morning after the murder.",
      table: {
        headers: ["Hook", "Item", "Weight / Size", "Status Oct 17"],
        rows: [
          ["Hook 1", "Mooring hawser (hemp)", "4.2 kg", "Present"],
          ["Hook 2", "Cast-iron lantern #2 (storm lantern)", "3.4 kg · 14 cm base ring", "MISSING"],
          ["Hook 3", "Lifebuoy, classic white", "2.8 kg", "Present"],
        ],
      },
    },
    "fargprov-atelje": {
      title: "Pigment Seizure, Dalabild Restaurering AB",
      stamp: "SEIZED",
      source: "Search Warrant · Oct 17",
      summary: "Astrid's custom white blend (titanium dioxide + zinc white + linseed oil) is found in her studio.",
      body:
        "A search of Astrid Falk's studio yielded a custom-mixed white oil paint (titanium dioxide TiO2, zinc white, and cold-pressed linseed oil) along with a light raincoat still damp along the hem. The blend has a unique chemical signature matched against both painting K-42 and the murder weapon.",
    },
    "vittne-kiosk": {
      title: "Witness Statement, Dog Walker on Strandpromenaden",
      stamp: "WITNESS",
      source: "Follow-up Interview · Oct 17",
      summary: "Saw a woman in a light raincoat hurrying from Långbryggan toward the boathouse at 21:47.",
      body:
        "\"I was walking my dog along Strandpromenaden just before quarter to ten. It was 21:47 when a woman in a light hooded raincoat with a shoulder bag hurried in off Långbryggan. She turned straight down toward the dark boathouse and never looked my way.\"",
    },
    "tidtabell-batar": {
      title: "Pier Log & Boat Traffic, Rättvik",
      stamp: "LOGBOOK",
      source: "Rättvik Pier Watch · Oct 16",
      summary: "No vessels docked or departed after 20:30 on October 16.",
      body:
        "Autumn traffic on Lake Siljan is sparse. The final vessel at Långbryggan was the charter boat M/S Siljans Stjärna docking at 20:30. No other boat called at the steamboat quay that evening.",
      table: {
        headers: ["Time", "Vessel", "Event", "Quay"],
        rows: [
          ["17:00", "M/S Siljans Stjärna", "Evening charter departure", "Steamboat quay"],
          ["20:30", "M/S Siljans Stjärna", "Arrival & mooring", "Steamboat quay"],
          ["20:30–24:00", "Other traffic", "No boat traffic", "Closed"],
        ],
      },
    },
    "lab-fibrer-svar": {
      title: "Lab Report, Wool Fibers from Pier Railing",
      stamp: "LAB",
      source: "First Trace Batch",
      summary: "Cold trail — common dark wool fibers with no individual match.",
      body:
        "The wool fibers from Långbryggan's railing come from a mass-produced dark wool sweater. No DNA profile could be extracted and the fibers cannot be tied to any individual. The trail is cold.",
    },
    "lab-lykta-svar": {
      title: "Lab Report, Cast-Iron Lantern from the Reeds",
      stamp: "LAB",
      source: "Forensic Lab · Decisive",
      summary: "Birger's blood on the base ring and Astrid's unique TiO2 pigment on the handle.",
      body:
        "The 3.4 kg cast-iron storm lantern (#2 from Siljans Båthus) pulled from the reeds carries Birger Nyström's blood along its 14 cm base ring — an exact match to the autopsy trauma. On the handle, technicians also recovered microscopic residue of the exact same custom titanium-dioxide and linseed-oil paint found in Astrid Falk's studio and on the forged copy of K-42.",
    },
  },
  testimonies: {
    "astrid-tallberg-sprackt": {
      title: "Astrid was never in Tällberg at 21:38",
      body:
        "When the 20:55 alarm log is set beside the Rättvik Strand cell tower log (21:36 and 21:41), Astrid stiffens. \"Maybe the mast reaches across the lake...\" — yet Tällberg is 12 km south and served by a completely different tower.",
    },
    "astrid-bryggan-sprackt": {
      title: "Keyfob #04 and CCTV tie Astrid to the pier",
      body:
        "Confronted with the Siljans Båthus access log (21:26 and 21:49) and the 21:29 CCTV frame of the light raincoat, Astrid falls silent for a long moment. \"I only picked up a damp piece from the boathouse. I never walked all the way out to the steamboat quay.\"",
    },
    "astrid-tavla-sprackt": {
      title: "64,000 SEK and the UV report shatter her denial",
      body:
        "Faced with the UV report on K-42 (20th-century titanium dioxide) and the 64,000 SEK bank extract from Nordisk Proveniens HB, Astrid refuses to answer another word without her lawyer.",
    },
    "klas-mora-sprackt": {
      title: "Klas lied about 20:45 — but the Mora receipt clears him",
      body:
        "Klas grudgingly admits he refueled in Rättvik at 21:08 before driving the 38 km to Mora (approx. 33 min). The 21:43 card receipt from Mora Gästgiveri proves he could not have been out on Långbryggan at 21:38.",
    },
    "klas-charter-erkannande": {
      title: "Klas admits to the unreported charter cash",
      body:
        "Confronted with the cashbook, Klas admits skimming cash from autumn charters to dodge foundation fees. \"That's why I lied about the time. But I didn't kill Birger.\"",
    },
    "malin-leksand-haller": {
      title: "Malin's Leksand alibi holds up",
      body:
        "The guest list and 21:44 receipt from Leksands Kulturhus confirm Malin Sjöberg was 21 km (approx. 19 min) away at the murder minute 21:38. The inheritance dispute was real, but she is cleared.",
    },
    "torsten-tallberg-sprackt": {
      title: "Torsten drove to Leksand — cleared at 21:36",
      body:
        "Torsten sighs at the 21:18 Tällberg road camera and the 21:36 Leksand card purchase. \"I didn't want to get dragged into this. I went to buy lumber in Leksand.\" Two minutes before the murder he was 21 km from Rättvik.",
    },
    "torsten-brev-erkannande": {
      title: "Torsten admits writing the angry letter",
      body:
        "\"Yeah, I wrote that letter in anger back in September. But I never laid a hand on the old man, and my boathouse keyfob was deactivated a month ago.\"",
    },
    "signe-mora-sprackt": {
      title: "Signe left Mora at 21:22 and arrived at 21:55",
      body:
        "Signe admits she left Mora at 21:22 (38 km / approx. 33 min) and parked in Rättvik at 21:55 — 17 minutes after the recorder stopped. \"I got cold feet when I heard it was murder.\"",
    },
    "signe-mote-erkannande": {
      title: "Signe reveals Birger's forgery evidence",
      body:
        "Faced with the SMS thread, Signe tells the truth: Birger was going to hand over proof at 22:00 that one of the foundation's 18th-century works had been swapped for a copy. When he didn't answer at 21:56, she drove home.",
    },
  },
  interrogations: {
    "forhor-astrid-tallberg": {
      success: "The 20:55 studio alarm and Rättvik Strand cell tower at 21:36 & 21:41 shatter her Tällberg alibi.",
    },
    "forhor-astrid-bryggan": {
      success: "Keyfob #04 at the boathouse at 21:26 and the 21:29 CCTV frame place Astrid at Långbryggan.",
    },
    "forhor-astrid-tavla": {
      success: "The UV report (TiO2) and the 64,000 SEK from Nordisk Proveniens HB expose the K-42 forgery.",
    },
    "forhor-klas-mora": {
      success: "Klas refueled in Rättvik at 21:08 but paid in Mora at 21:43 (38 km / 33 min) — cleared for 21:38.",
    },
    "forhor-klas-charter": {
      success: "The cashbook explains why Klas lingered — unreported charter cash, not murder.",
    },
    "forhor-malin-leksand": {
      success: "The 21:44 Leksands Kulturhus receipt confirms Malin Sjöberg's alibi holds.",
    },
    "forhor-torsten-tallberg": {
      success: "Torsten passed Tällberg at 21:18 and paid in Leksand at 21:36 — 21 km from the crime scene.",
    },
    "forhor-torsten-brev": {
      success: "Torsten admits the September threat letter, but his fob was blocked and he was in Leksand at 21:36.",
    },
    "forhor-signe-mora": {
      success: "Signe left Mora at 21:22 and parked in Rättvik at 21:55 — 17 minutes after the murder.",
    },
    "forhor-signe-mote": {
      success: "The SMS thread reveals the secret 22:00 meeting about the swapped 18th-century painting.",
    },
  },
  timeline: {
    "t-bank-64000": {
      title: "64,000 SEK from Nordisk Proveniens HB",
      detail: "Two installments (38,000 + 26,000 SEK) go to Astrid Falk with reference K-42.",
    },
    "t-birger-sms": {
      title: "Birger texts Astrid from the shore",
      detail: "Birger writes that he is walking out onto Långbryggan before meeting the press at 22:00.",
    },
    "t-astrid-larm": {
      title: "Astrid arms her studio in Rättvik",
      detail: "Dalabild Restaurering AB is armed — just 900 meters from the base of Långbryggan.",
    },
    "t-klas-tankning": {
      title: "Klas refuels in Rättvik",
      detail: "Klas Holmberg buys diesel at Rättviks Vägservice and drives north toward Mora (38 km).",
    },
    "t-torsten-tallberg": {
      title: "Torsten's van passes Tällberg southbound",
      detail: "Heading toward Leksand (11 km from Tällberg).",
    },
    "t-astrid-bathus": {
      title: "Keyfob #04 unlocks Siljans Båthus",
      detail: "Astrid Falk's spare fob opens the boathouse where cast-iron lantern #2 hung.",
    },
    "t-astrid-cctv": {
      title: "Light raincoat walks out onto Långbryggan",
      detail: "Camera 02 catches the figure walking out along the 628-meter pier (~8 min walk).",
    },
    "t-torsten-leksand": {
      title: "Torsten shops in Leksand",
      detail: "Card purchase at Leksands Kvällsbygg (21 km / ~19 min from Rättvik).",
    },
    "t-astrid-mast": {
      title: "Astrid's phone on Rättvik Strand mast",
      detail: "Connected right by the pier — not in Tällberg 12 km away.",
    },
    "t-dodsminut": {
      title: "Birger's voice recorder stops at 21:38",
      detail: "The fatal blow with the cast-iron lantern happens out at the steamboat quay.",
    },
    "t-klas-mora": {
      title: "Klas pays in Mora",
      detail: "Mora Gästgiveri, 38 km (~33 min) north of Rättvik.",
    },
    "t-malin-leksand": {
      title: "Malin pays in Leksand",
      detail: "Leksands Kulturhus, 21 km (~19 min) from Rättvik.",
    },
    "t-astrid-retur": {
      title: "Return from the pier and boathouse",
      detail: "The figure passes CCTV at 21:46, is seen by the dog walker at 21:47, and shuts the boathouse at 21:49.",
    },
    "t-signe-rattvik": {
      title: "Signe parks in Rättvik",
      detail: "Arrives from Mora 17 minutes after the murder and gets no reply from Birger.",
    },
  },
  stages: {
    "etapp-1": {
      title: "Stage 1 · The Steamboat Quay Scene",
      prompt:
        "When was Birger Nyström's final recording cut short out on Långbryggan? Enter the exact timestamp you can prove.",
      placeholder: "Your conclusion (e.g. 21:00)",
      answers: ["21:38", "2138", "21.38", "9:38", "9:38 pm", "recorder stopped 21:38"],
      hints: [
        "Police initially called it a slip, but the autopsy and clues on the planks tell another story.",
        "Zoom in on the Långbryggan crime scene photo — a small electronic device lies in the foreground.",
        "The field voice recorder froze at 21:38.",
      ],
      stageHints: [
        {
          focusLabel: "Långbryggan crime scene photo",
          text: "Police first assumed a slip, but the crime scene photo from the steamboat quay hides three clear clues on the wet planks. Zoom in on the image.",
        },
        {
          focusLabel: "Autopsy & report",
          text: "Compare the crime scene report with the autopsy and medical examiner's note to pinpoint when the attack happened.",
        },
        {
          focusLabel: "Field voice recorder",
          text: "Look toward the bottom-left of the Långbryggan photo — Birger's cracked field recorder stopped the instant the blow fell.",
        },
        {
          focusLabel: "Field voice recorder",
          text: "Birger's digital voice recorder cut off in the exact minute of the attack — the timestamp appears in both the report and the photo.",
        },
        {
          focusLabel: "21:38",
          text: "Birger's field recorder stopped at 21:38 — enter 21:38 to open the next envelope.",
        },
      ],
      introAudioTranscript:
        "Dossier two. Stage one. The scene at the steamboat quay. On a raw October evening, art appraiser Birger Nyström is found dead at the very end of the 628-meter Long Pier in Rättvik. Police first suspected an accidental slip in the fog, but the traces on the wet planks tell a very different story. Examine the evidence and establish the exact minute Birger's evening ended.",
      englishIntroAudioUrl: "/audio/en/siljan/intro-etapp-1.mp3",
      success: "The minute of death is 21:38. Envelope 2 is now open.",
    },
    "etapp-2": {
      title: "Stage 2 · The Roads around Lake Siljan",
      prompt:
        "Which keyfob unlocked Siljans Båthus at the base of Långbryggan just before the murder? Enter the fob number.",
      placeholder: "Keyfob number",
      answers: ["04", "#04", "4", "fob 04", "keyfob 04", "fob 4", "keyfob 4", "no 04"],
      hints: [
        "Several suspects lie about their errands, yet receipts in Mora and Leksand clear them against real driving times.",
        "Inspect the electronic access log for Siljans Båthus at the pier entrance.",
        "Spare keyfob #04 unlocked the boathouse at 21:26.",
      ],
      stageHints: [
        {
          focusLabel: "CCTV camera",
          text: "Inspect the CCTV frame from Strandpromenaden and compare timestamps with the access log from Siljans Båthus.",
        },
        {
          focusLabel: "Driving times & boathouse log",
          text: "Klas, Malin, Torsten, and Signe all have receipts to check against real driving times around Lake Siljan — and check who unlocked the boathouse at the pier entrance.",
        },
        {
          focusLabel: "Siljans Båthus access log",
          text: "The Siljans Båthus access log shows a spare keyfob used at both 21:26 and 21:49 — right before and after 21:38.",
        },
        {
          focusLabel: "Keyfob #04",
          text: "The keyfob that unlocked Siljans Båthus at 21:26 is fob 04 (enter 04 or #04).",
        },
      ],
      introAudioTranscript:
        "Stage two. The roads around Lake Siljan. With the time window clear, the suspects' stories are tested against real distances between Rättvik, Tällberg, Leksand, and Mora. Several alibis hide half-truths, yet only one person moves along the shoreline and boathouse just before the blow. Check the logs, CCTV frame, and receipts.",
      englishIntroAudioUrl: "/audio/en/siljan/intro-etapp-2.mp3",
      success: "Spare keyfob #04 unlocked Siljans Båthus at 21:26. Envelope 3 is now open.",
    },
    "etapp-3": {
      title: "Stage 3 · The Painting in the Archive",
      prompt:
        "What catalog number belongs to the painting in the foundation archive that Birger exposed as swapped?",
      placeholder: "Catalog number",
      answers: ["K-42", "K42", "k 42", "catalog k-42", "cat k-42"],
      hints: [
        "Piece together the torn archive sheets and compare with the foundation's art register.",
        "Inspect the exhibit from Birger's UV test — a modern white pigment exposes the forgery.",
        "The catalog number is K-42.",
      ],
      stageHints: [
        {
          focusLabel: "UV inspection",
          text: "Assemble Birger's torn archive sheets and zoom into the UV inspection photo to see which Dalarna painting isn't from the 1700s.",
        },
        {
          focusLabel: "Archive sheets & register",
          text: "Compare Birger's notes on titanium dioxide with the foundation's art register and the newspaper clipping.",
        },
        {
          focusLabel: "Winter Wedding at Siljan",
          text: "The painting recently returned from Dalabild Restaurering AB that glowed with modern TiO2 pigment is 'Winter Wedding at Siljan' — check its catalog number.",
        },
        {
          focusLabel: "K-42",
          text: "The painting's catalog number is K-42 — enter K-42 to open the next envelope.",
        },
      ],
      introAudioTranscript:
        "Stage three. The painting in the archive. Why would someone silence the chair of Stiftelsen Siljans Kulturarv on this exact Friday night? Birger was carrying an explosive discovery about an antique folk painting recently back from conservation. Piece together the archive fragments, inspect the UV report, and identify the work at the center of it all.",
      englishIntroAudioUrl: "/audio/en/siljan/intro-etapp-3.mp3",
      success: "Catalog number K-42 was swapped for a forgery. Envelope 4 is now open.",
    },
    "etapp-4": {
      title: "Stage 4 · Follow the Money",
      prompt:
        "What is the combined payout from Nordisk Proveniens HB linking the deal to the culprit? Enter the sum in SEK.",
      placeholder: "Amount in SEK",
      answers: ["64000", "64 000", "64,000", "64.000", "64000 sek", "64,000 sek"],
      hints: [
        "The Uppsala broker paid the fee in two separate installments over the autumn.",
        "Add the two payouts on the bank extract and compare with the figure circled in Birger's pocket notebook.",
        "The combined total is 64,000 SEK.",
      ],
      stageHints: [
        {
          focusLabel: "Birger's notebook",
          text: "Follow the money from Nordisk Proveniens HB and zoom into the photo of Birger's pocket notebook.",
        },
        {
          focusLabel: "Bank extract",
          text: "Nordisk Proveniens HB made two partial payments referencing K-42. Add them together.",
        },
        {
          focusLabel: "38,000 + 26,000",
          text: "Add the August 14 installment (38,000 SEK) to the October 2 final payment (26,000 SEK).",
        },
        {
          focusLabel: "64,000 SEK",
          text: "The combined payout is 64,000 SEK — enter 64000 to advance to the prosecution.",
        },
      ],
      introAudioTranscript:
        "Stage four. The money trail. A swapped masterpiece rarely leaves only paint behind — it also leaves receipts and bank transfers. Birger had begun tracing payouts from a broker in Uppsala while a heavy item went missing from the boathouse. Follow the numbers, total the installments, and tie the motive to the murder weapon.",
      englishIntroAudioUrl: "/audio/en/siljan/intro-etapp-4.mp3",
      success: "64,000 SEK ties the forgery to Astrid Falk. Only the prosecution remains.",
    },
    "etapp-5": {
      title: "Stage 5 · The Prosecution",
      prompt:
        "You are ready to file the prosecution. Specify culprit, motive, murder weapon, crime scene, time window, and key exhibits.",
      hints: [
        "Test every alibi against real driving times (Mora 33 min, Leksand 19 min, Tällberg 13 min).",
        "Connect the Rättvik Strand cell tower, keyfob #04, the missing cast-iron lantern, and the 64,000 SEK.",
        "The culprit is Astrid Falk — the attack occurred at the steamboat quay on Långbryggan at 21:38 with the boathouse's cast-iron lantern.",
      ],
      stageHints: [
        {
          focusLabel: "Lantern lab report",
          text: "Don't forget to send the cast-iron lantern pulled from the reeds to the lab — traces on the handle and base ring tie everything together.",
        },
        {
          focusLabel: "Final pieces",
          text: "Verify all six prosecution elements: who, why (K-42 & the money), which weapon, where on the pier, when, and which technical exhibits break the alibi.",
        },
        {
          focusLabel: "Weapon & time window",
          text: "Cast-iron lantern #2 is missing from the boathouse opened by fob #04 at 21:26, and the recorder stopped at 21:38 while Astrid's phone hit Rättvik Strand.",
        },
        {
          focusLabel: "Full prosecution",
          text: "Prosecute Astrid Falk for hiding the K-42 forgery (64,000 SEK), using the cast-iron lantern at Långbryggan's steamboat quay around 21:38, backed by the cell tower log, access log, autopsy/medical examiner, and lantern lab report.",
        },
      ],
      introAudioTranscript:
        "Stage five. The prosecution. Every puzzle piece around Långbryggan is now on the table. Real travel times around Lake Siljan have cleared the innocent, while technical traces, cell towers, and pigment tests close the circle around a single culprit. Assemble your full prosecution and present the proof.",
      englishIntroAudioUrl: "/audio/en/siljan/intro-etapp-5.mp3",
      success: "Your prosecution is complete and is now being weighed against the evidence.",
    },
  },
  solution: {
    brokenAlibi:
      "Astrid armed her studio at 20:55 to look like she drove to Tällberg (12 km), but keyfob #04 opened Siljans Båthus at 21:26, CCTV caught her light raincoat walking onto Långbryggan at 21:29, and her phone hit Rättvik Strand at 21:36 and 21:41.",
    motive:
      "Astrid had swapped the 18th-century painting K-42 ('Winter Wedding at Siljan') for her own modern titanium-dioxide copy and collected 64,000 SEK (38,000 + 26,000 SEK) from Nordisk Proveniens HB. Birger was about to expose her.",
    decisive:
      "The Rättvik Strand cell tower at 21:36 & 21:41, keyfob #04 at the boathouse at 21:26, the recorder frozen at 21:38, and the lab report on the cast-iron lantern (Birger's blood + Astrid's unique TiO2 pigment).",
    summary:
      "Astrid Falk killed Birger Nyström with the boathouse's 3.4 kg cast-iron storm lantern out at the steamboat quay on Långbryggan at 21:38 to stop him from exposing the K-42 forgery and the 64,000 SEK payout.",
    reveal: [
      "Klas Holmberg refueled in Rättvik at 21:08 yet paid at Mora Gästgiveri at 21:43 — 38 km (approx. 33 min) away.",
      "Malin Sjöberg checked in and paid at Leksands Kulturhus at 21:44 (21 km / approx. 19 min away).",
      "Torsten Lindqvist passed Tällberg at 21:18 and paid in Leksand at 21:36 (21 km away).",
      "Signe Ekström left Mora at 21:22 and parked in Rättvik at 21:55 — 17 minutes after the murder.",
      "Astrid Falk unlocked the boathouse with fob #04 at 21:26, appeared on CCTV at 21:29, connected to Rättvik Strand at 21:36 & 21:41, and left her TiO2 pigment on the cast-iron lantern.",
    ],
    motives: {
      "astrid-k42": "Conceal the K-42 forgery and the 64,000 SEK from Nordisk Proveniens HB",
      "klas-charter": "Hide unreported cash income from M/S Siljans Stjärna",
      "malin-arv": "Block the will and secure Birger's private art collection",
      "torsten-hamnd": "Revenge for being dismissed as pier warden and caretaker",
      "signe-scoop": "Silence Birger over a journalistic source in Mora",
    },
    decisiveOptions: {
      "rattvik-strand-2138":
        "Astrid on Rättvik Strand mast at 21:36/21:41, fob #04 at 21:26 & lab report on the cast-iron lantern",
      "klas-2108": "Klas lied about 20:45 and refueled in Rättvik at 21:08, so he killed Birger",
      "torsten-brev": "Torsten wrote a threat letter in September and drove back from Tällberg",
      "signe-parkering": "Signe parked at Strandpromenaden at 21:55 after driving from Mora",
    },
    prosecution: {
      culprit: ["astrid", "astrid falk", "falk"],
      motive: ["k-42", "k42", "64000", "64,000", "forgery", "fake", "copy", "painting", "proveniens", "fraud"],
      weapon: ["cast-iron lantern", "cast iron lantern", "storm lantern", "iron lantern", "lantern"],
      scene: ["langbryggan", "long pier", "steamboat quay", "pier", "rattvik"],
      window: ["21:38", "2138", "21:35", "21:45", "9:38"],
    },
    resolution: {
      introText:
        "The investigation at Långbryggan in Rättvik is complete. Now your prosecution is weighed step by step against the evidence — from culprit and motive to murder weapon, scene, time window, and key exhibits.",
      culprit: {
        correctLabel: "Astrid Falk",
        explanation:
          "Astrid armed her studio at 20:55 to fabricate a Tällberg alibi, yet spare keyfob #04 at the boathouse at 21:26, CCTV at 21:29, and the Rättvik Strand cell tower at 21:36 & 21:41 place her directly at the scene.",
      },
      motive: {
        correctLabel: "Concealing the K-42 forgery and the 64,000 SEK from Nordisk Proveniens HB",
        explanation:
          "Through UV testing (titanium dioxide, post-1920), Birger proved Astrid had replaced the 18th-century painting K-42 with a copy and sold the original via Nordisk Proveniens HB for 64,000 SEK (38,000 + 26,000 SEK).",
      },
      weapon: {
        correctLabel: "Cast-iron storm lantern #2 from Siljans Båthus (3.4 kg)",
        explanation:
          "The autopsy and medical examiner established blunt trauma from a circular metal base (14 cm). Lantern #2 was missing from hook 2 in the boathouse and carried both Birger's blood and Astrid's unique TiO2 pigment.",
      },
      scene: {
        correctLabel: "The steamboat quay at the tip of Långbryggan (628 m out on Lake Siljan)",
        explanation:
          "The murder took place at the far end of the 628-meter pier in the fog, where the circular scrape beside the mooring bollard, the frozen recorder, and the torn envelope corner were recovered.",
      },
      window: {
        correctLabel: "Approx. 21:38 (21:35–21:45)",
        explanation:
          "Birger's field recorder cut off at 21:38, right in the middle of Astrid's 17-minute walk out and back along Långbryggan (CCTV 21:29–21:46) and between her cell pings at 21:36 and 21:41.",
      },
      evidence: {
        correctLabel:
          "Cell tower log (Rättvik Strand), access log (#04), autopsy/medical examiner & lantern lab report",
        explanation:
          "Technical evidence shatters Astrid's alibi while real driving times around Lake Siljan clear Klas (Mora 38 km), Malin and Torsten (Leksand 21 km), and Signe (arrived 21:55).",
      },
      epilogue:
        "Justice has been served at Långbryggan in Rättvik. Astrid Falk is tied to the murder of Birger Nyström at 21:38, and Dossier 02 can be closed.",
      audioTranscript:
        "The investigation at Rättvik's Long Pier is closed. That foggy October evening was no accidental slip. At 21:38 Birger Nyström's field voice recorder was cut short by a fatal blow from a heavy cast-iron storm lantern out at the steamboat quay, 628 meters out on Lake Siljan. Behind it stood conservator Astrid Falk. She had swapped the foundation's 18th-century painting catalog number K-42 for her own copy painted with modern titanium dioxide and collected 64,000 SEK from Nordisk Proveniens. To build an alibi she armed her studio at 20:55, yet spare keyfob number four opened Siljans Båthus at 21:26, CCTV caught her light raincoat heading onto the pier at 21:29, and the Rättvik Strand cell tower exposed her at 21:36 and 21:41. Klas Holmberg, Malin Sjöberg, Torsten Lindqvist, and Signe Ekström were all cleared by real driving times around Lake Siljan. Justice is done, and Dossier Two can be filed away.",
      englishAudioUrl: "/audio/en/siljan/siljan-upplosning.mp3",
    },
  },
  map: {
    regionLabel: "Rättvik & Lake Siljan · Dalarna",
    waterLabels: ["LAKE SILJAN"],
    locations: {
      langbryggan: { label: "Långbryggan Steamboat Quay", sublabel: "628 m out on Siljan · 21:38" },
      strandpromenaden: { label: "Strandpromenaden · Rättvik", sublabel: "CCTV camera 21:29" },
      "siljans-bathus": { label: "Siljans Båthus", sublabel: "Access log fob #04 · 21:26" },
      "ateljen-rattvik": { label: "Dalabild Restaurering", sublabel: "Alarm armed 20:55 · Rättvik" },
      "mast-rattvik": { label: "Mast Rättvik Strand", sublabel: "Connected 21:36 & 21:41" },
      mora: { label: "Mora", sublabel: "Card receipt 21:43" },
      tallberg: { label: "Tällberg", sublabel: "Road camera 21:18" },
      leksand: { label: "Leksand", sublabel: "Cultural center & receipts 21:36–21:44" },
    },
    routes: {
      "r-bryggan": { distanceLabel: "628 m", timeLabel: "7–8 min walk" },
      "r-rattvik-mora": { distanceLabel: "38 km", timeLabel: "approx. 33 min" },
      "r-rattvik-tallberg": { distanceLabel: "12 km", timeLabel: "approx. 13 min" },
      "r-tallberg-leksand": { distanceLabel: "11 km", timeLabel: "approx. 15 min" },
    },
  },
};
