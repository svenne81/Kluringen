import type { CaseTranslation } from "../localize";

export const vaxholmDemoEn: CaseTranslation = {
  caseId: "smakprov-vaxholm",
  locale: "en",
  title: "The Key at Vaxholm Quay",
  subtitle:
    "A stolen 18th-century sea chart, a brass key with red wax, and an impossible ferry crossing over Vaxholmsleden",
  location: "Söderhamnen & Kajmagasin 4 · Vaxholm, Stockholm Archipelago",
  duration: "10–15 min (free taster)",
  intro:
    "On a crisp September evening in Vaxholm, retired cartographer Folke Bergman (71) is found unconscious inside the door of the fictional Kajmagasin 4 in Söderhamnen at 19:35 (mild concussion, out of danger). Inside the warehouse, the safe stands empty: the hand-drawn 18th-century volume Kastellatlasen (valued at 450,000 SEK) is gone — even though the door was unlocked with no sign of forced entry using the unique brass key with red wax tag #4. Three people visited Folke during the afternoon, and all three have seemingly airtight alibis: on the 18:40 car ferry over Vaxholmsleden to Rindö, on the shuttle boat out to Vaxholm Fortress (Kastellet), or at a café on Rådhustorget.",
  victim:
    "Folke Bergman (71), retired marine cartographer & founder of Skärgårdens Kartsamling (injured, non-life-threatening)",
  disclaimer:
    "All people, companies, associations, boats, documents, and events in this taster case are entirely fictional. Only the geography around Vaxholm, Söderhamnen, Hamngatan, Rådhustorget, Vaxholm Fortress, and the car ferry across Vaxholmsleden to Rindö is real.",
  missFeedback:
    "Not quite yet — double-check the ferry log, the witness interviews, and the exhibits in the dossier.",
  cooldownFeedback: "The suspect asks for a brief pause before answering your next question.",
  catalog: {
    locationLabel: "Vaxholm, Stockholm Archipelago",
    durationLabel: "10–15 min",
    playersLabel: "1–4 phones",
    teaser:
      "A free 10-minute taster case with no game code needed — test phone + TV sync, the corkboard, voiced interrogations, and the dramatic resolution right away.",
    highlights: [
      "Completely free — no game code and no payment",
      "3 suspects, 10 exhibits & 2 stages with voiced interviews",
      "Full phone + TV sync with corkboard and finale",
    ],
    badge: "Free taster",
  },
  suspects: {
    henrik: {
      role: "Antiquarian appraiser, Skärgårdsantikvariatet Nord AB",
      profile:
        "Runs the fictional firm Skärgårdsantikvariatet Nord AB. Appraised Kastellatlasen for Folke two weeks earlier and was the only visitor who handled Folke's catalog binders and key receipts that afternoon.",
      claimedAlibi:
        "Left Kajmagasin 4 at 18:30, picked up his gray station wagon, and drove onto the 18:40 ferry across Vaxholmsleden to Rindö (a 6-minute crossing) without returning to Vaxholm.",
      claims: {
        "henrik-farja":
          "Left Vaxholm on the 18:40 ferry across Vaxholmsleden to Rindö and was never in town after 18:40",
        "henrik-nyckel":
          "Never touched the brass key with red wax tag #4 and had no financial stake in Kastellatlasen",
      },
      testimonyAudio: {
        durationHint: "0:28",
        voiceDirection: "Composed, matter-of-fact antiquarian voice hurrying past the timestamps.",
        englishAudioUrl: "/audio/en/vaxholm/testimony-henrik.mp3",
        transcript:
          "I said goodbye at half past six, 18:30, after going through the appraisal binder with Folke. Then I drove straight down to the ferry slip and just caught the 18:40 ferry across Vaxholmsleden to Rindö — the crossing only takes six minutes, after all. Hearing someone unlocked Kajmagasin 4 an hour later is terrible, but by then I was far away on Rindö.",
      },
    },
    astrid: {
      role: "Boatbuilder & key holder, Vaxholms Båthusgille",
      profile:
        "Manages maintenance and the key cabinet for the fictional Vaxholms Båthusgille in Söderhamnen. Had a loud argument with Folke during the afternoon over the rent increase for Kajmagasin 4.",
      claimedAlibi:
        "Took the shuttle boat from Berth 7 in Söderhamnen across to Vaxholm Fortress (4-minute crossing) at 18:50 to inspect a loose dock boom and returned at 19:50.",
      claims: {
        "astrid-kastellet":
          "Crossed to Vaxholm Fortress on the 18:50 shuttle boat and stayed there until 19:50",
      },
      testimonyAudio: {
        durationHint: "0:26",
        voiceDirection: "Blunt, down-to-earth, slightly irritated archipelago voice.",
        englishAudioUrl: "/audio/en/vaxholm/testimony-astrid.mp3",
        transcript:
          "Sure, Folke and I argued about the quay rent this afternoon, I won't hide that. But at 18:50 I stepped onto the shuttle boat from Berth 7 out to the Fortress — it's barely four minutes across the sound — and the skipper can vouch that I didn't come back until ten to eight. Why on earth would I rob my own tenant?",
      },
    },
    jonas: {
      role: "Photographer, Digitala Skärgårdskartor project",
      profile:
        "Hired by Folke to capture high-resolution photographs of Kastellatlasen. Sent a sharp text at 17:40 about an unpaid invoice, but left the warehouse before dusk.",
      claimedAlibi:
        "Left Kajmagasin 4 at 18:45, walked 4 minutes up Hamngatan to Rådhustorget, and sat at a café there until 19:45 while uploading the image files.",
      claims: {
        "jonas-torget":
          "Left Söderhamnen at 18:45 and remained at Rådhustorget all the way until 19:45",
      },
      testimonyAudio: {
        durationHint: "0:26",
        voiceDirection: "Quick, slightly defensive but sincere young man's voice.",
        englishAudioUrl: "/audio/en/vaxholm/testimony-jonas.mp3",
        transcript:
          "Yeah, I was annoyed about the invoice, but that doesn't mean I knock out a seventy-one-year-old. I packed my camera bag at quarter to seven, walked four minutes up Hamngatan to Rådhustorget, and sat there with my laptop until quarter to eight. I uploaded the files on the café Wi-Fi and even texted Folke at quarter past seven.",
      },
    },
  },
  evidence: {
    "ev-01": {
      title: "Police Report — Assault at Kajmagasin 4",
      stamp: "INITIAL REPORT",
      source: "Vaxholm Duty Patrol",
      summary:
        "Folke Bergman was knocked unconscious between 19:20 and 19:35; Kastellatlasen vanished with no forced entry.",
      body:
        "At 19:35 a passer-by called in after finding Folke Bergman (71) unconscious inside the doorway of Kajmagasin 4 in Söderhamnen. Paramedics noted a mild concussion from a blow to the back of the head with a heavy cylindrical brass paperweight from the desk. The door's cylinder lock shows no pry marks and must have been opened with the spare key — brass key with red wax tag #4 — kept in the guild's hallway key cabinet. Missing from the unlocked safe is the 18th-century volume Kastellatlasen (valued at 450,000 SEK).",
      audioCaption: "Voiced police report (0:40)",
      englishAudioUrl: "/audio/en/vaxholm/report-polisrapport.mp3",
      transcript:
        "Police report. The assault at Kajmagasin 4 in Vaxholm. At seven thirty-five P.M., a passer-by called in after finding Folke Bergman, seventy-one, unconscious inside the doorway of Kajmagasin 4 in Söderhamnen. Paramedics noted a mild concussion from a blow to the back of the head with a heavy cylindrical brass paperweight from the desk. The door's cylinder lock shows no pry marks and must have been opened with the spare key, a brass key with a red wax tag number four, kept in the guild's hallway key cabinet. Missing from the unlocked safe is the eighteenth-century volume Kastellatlasen, valued at four hundred fifty thousand kronor.",
    },
    "ev-02": {
      title: "Crime Scene Photo — Kajmagasin 4 at Dusk",
      source: "Forensic Documentation, Söderhamnen",
      summary:
        "Close-up of the Kajmagasin 4 doorway and the gravel path outside. Two hidden clues can be marked in the photo.",
      body:
        "Taken immediately after the alarm at 19:45. Inspect both the strike plate on the dark red wooden door and the wet gravel down by the quay edge for traces of the perpetrator.",
      photo: {
        alt: "Dark red wooden door to Kajmagasin 4 in Söderhamnen at dusk with an iron lock and gravel path.",
        hiddenClues: {
          "clue-vaxholm-vax": "Red droplet of bookbinder's wax on the door strike plate",
          "clue-vaxholm-tub": "Curved scrape mark from a round document tube in the wet gravel",
        },
      },
    },
    "ev-03": {
      title: "Vaxholmsleden — Car Ferry Log 18:20–20:00",
      stamp: "TRAFFIC LOG",
      source: "ANPR Camera at Vaxholm–Rindö Ferry Slip",
      summary:
        "6-minute crossing (970 m). Reveals which departure Henrik Solberg's car (KAX 418) actually boarded.",
      body:
        "The Vaxholmsleden car ferry between Vaxholm and Rindö takes 6 minutes and uses automatic license plate recognition on the Vaxholm ramp. Check whether Henrik Solberg's gray station wagon (plate KAX 418) was truly aboard the 18:40 ferry.",
      table: {
        headers: ["Departure Vaxholm", "Arrival Rindö", "Vaxholm Ramp Note"],
        rows: [
          ["18:20", "18:26", "14 vehicles · KAX 418 not recorded"],
          ["18:40", "18:46", "19 vehicles · KAX 418 not recorded"],
          ["19:00", "19:06", "11 vehicles · KAX 418 not recorded"],
          ["19:20", "19:26", "9 vehicles · KAX 418 not recorded"],
          ["19:40", "19:46", "7 vehicles · Gray station wagon KAX 418 boards at high speed at 19:39"],
          ["20:00", "20:06", "6 vehicles · No anomalies"],
        ],
        meta: ["Route: Vaxholm–Rindö (970 m, 6 min)", "Henrik Solberg's vehicle: KAX 418"],
      },
    },
    "ev-04": {
      title: "Harbor View — Söderhamnen toward Ferry Slip & Fortress",
      source: "Quay Sweep after the Alarm, Vaxholm",
      summary:
        "View along the stone quay toward the ferry slip and Vaxholm Fortress. A decisive object glints in the foreground.",
      body:
        "Between Kajmagasin 4 and the car ferry slip (approx. 200 meters along the quay), something was dropped in haste just before the 19:40 ferry. Zoom in around the cast-iron bollard.",
      photo: {
        alt: "Dusk view across Söderhamnen toward Vaxholm Fortress with a cast-iron bollard in the foreground.",
        hiddenClues: {
          "clue-vaxholm-nyckel":
            "Glinting brass key with red wax tag tucked beneath the cast-iron bollard",
        },
      },
    },
    "ev-05": {
      title: "Exhibits: Brass Key #4, Brass Weight & Bakery Receipt",
      source: "Recovered by the Bollard & Desk in Kajmagasin 4",
      summary:
        "The brass key carries red wax traces — and beside it lay a receipt from Rådhustorget stamped 19:02.",
      body:
        "Beneath the bollard toward the ferry slip lay the missing brass key with red wax tag #4, crumpled together with a receipt from the fictional Torgets Bageri at Rådhustorget (a 4-minute walk from Söderhamnen). The receipt is stamped 19:02 and paid with corporate card ending in 8841 — registered to Skärgårdsantikvariatet Nord AB (Henrik Solberg). Both the key and the heavy brass paperweight from the desk carry tiny flakes of red bookbinder's wax. Request a lab analysis to link the wax to the culprit.",
      photo: {
        alt: "Antique brass key with red wax seal tag, brass weight, and folded receipt on dark slate.",
      },
      lab: {
        pendingText:
          "Chemical comparison of red bookbinder's wax on brass key #4 and the brass paperweight in progress…",
      },
    },
    "ev-06": {
      title: "SMS Thread between Jonas Ekdahl and Folke Bergman",
      source: "Folke Bergman's Cell Phone",
      summary:
        "Confirms the invoice dispute at 17:40 — and also confirms Jonas was at Rådhustorget at 19:15.",
      body: "Review of text messages exchanged between photographer Jonas Ekdahl and Folke Bergman that evening.",
      smsThread: [
        {
          text: "Folke, the scanning invoice is 14 days overdue now. I want an answer before I hand over the RAW files.",
        },
        {
          text: "You'll get paid tomorrow morning Jonas, I promise. I have another fight to settle with Henrik first.",
        },
        {
          text: "Alright, good. Sitting at the café on Rådhustorget uploading the last folder now. Saw Henrik hurrying past the square just now by the way — thought he took the 18:40 ferry?",
        },
      ],
    },
    "ev-07": {
      title: "Quay Log — Shuttle Boat Berth 7 ↔ Vaxholm Fortress",
      source: "Skipper's Passenger Note, Söderhamnen",
      summary: "Confirms Astrid Källman was on Vaxholm Fortress between 18:50 and 19:50.",
      body:
        "The crossing between Berth 7 in Söderhamnen and Vaxholm Fortress takes about 4 minutes. The skipper kept a manual log for the evening's late runs.",
      table: {
        headers: ["Time", "Crossing", "Note"],
        rows: [
          ["18:50", "Söderhamnen (Berth 7) → Fortress", "Astrid Källman aboard with toolbox"],
          ["19:15", "Fortress → Söderhamnen", "2 tourists · Astrid stays by east dock boom"],
          ["19:46", "Fortress → Söderhamnen", "Astrid Källman returns (arrival Berth 7 at 19:50)"],
        ],
      },
    },
    "ev-08": {
      title: "Canceled Brokerage Agreement & Tax Demand",
      stamp: "MOTIVE EXHIBIT",
      source: "Folke Bergman's Desk Folder, Kajmagasin 4",
      summary:
        "Skärgårdsantikvariatet Nord AB owes 380,000 SEK in overdue taxes — and Henrik had already promised Kastellatlasen to a buyer.",
      body:
        "Inside Folke's desk folder lay a draft brokerage contract signed by Henrik Solberg with a buyer in Copenhagen promising delivery of Kastellatlasen by tomorrow morning for a 420,000 SEK commission — alongside a fresh demand letter warning that Skärgårdsantikvariatet Nord AB faces bankruptcy over 380,000 SEK in unpaid taxes. Across the contract, Folke wrote in ink at 18:10 that afternoon: 'Canceling the deal immediately. Falsified provenance stamp in Henrik's papers — calling my lawyer tomorrow.'",
    },
    "ev-09": {
      title: "Forensic Lab Report — Red Bookbinder's Wax",
      stamp: "LAB MATCH",
      source: "NFC · Forensic Chemistry",
      summary:
        "The wax flakes on the strike plate, brass key #4, and the brass weight match Henrik's seal stamp.",
      body:
        "Spectroscopic analysis confirms that the red wax droplet on the Kajmagasin 4 strike plate, the residue on brass key #4, and the traces on the brass paperweight (the weapon) consist of the exact same rare shellac-and-vermilion blend used in Skärgårdsantikvariatet Nord AB's own bookbinding seal. No one else in the guild or project uses this wax.",
    },
    "ev-10": {
      title: "Vehicle Search — Recovery in Gray Station Wagon KAX 418 on Rindö",
      stamp: "SEIZURE",
      source: "Police Intercept at Rindö Ferry Slip",
      summary:
        "Kastellatlasen recovered inside a gray document tube beneath the trunk mat of Henrik Solberg's car.",
      body:
        "After Henrik Solberg was confronted with the 19:40 ferry log and the Rådhustorget receipt, his gray station wagon (KAX 418) was stopped on Rindö. Beneath the trunk mat lay a gray cylindrical document tube — matching the scrape mark in the gravel outside Kajmagasin 4 — containing the undamaged 18th-century volume Kastellatlasen.",
    },
  },
  testimonies: {
    "test-astrid": {
      title: "Astrid confirms the Fortress — and reveals the open key cabinet",
      body:
        "Astrid's alibi on Vaxholm Fortress holds up completely according to the quay log. Cleared of suspicion, she recalls something crucial: at 18:45, just before walking down to the shuttle boat, she noticed the hallway key cabinet standing ajar — and Henrik Solberg had lingered right there after saying goodbye to Folke at 18:30.",
    },
    "test-jonas": {
      title: "Jonas's alibi holds — he saw Henrik at Rådhustorget at 19:05",
      body:
        "Jonas's SMS and café log confirm he sat at Rådhustorget from 18:50 to 19:45. Under questioning he sharpens his sighting: at 19:05 he saw Henrik Solberg walking briskly from Rådhustorget down Hamngatan toward Söderhamnen with a gray document tube under his arm — twenty-five minutes after Henrik claimed to have taken the 18:40 ferry!",
    },
    "test-henrik": {
      title: "Henrik's ferry alibi collapses completely",
      body:
        "Confronted with the ferry log (KAX 418 only boarded at 19:39 for the 19:40 ferry) and the corporate-card bakery receipt from Rådhustorget at 19:02, Henrik loses his composure. He admits he never took the 18:40 ferry and waited for dusk in Vaxholm, though he refuses to explain how key #4 ended up under the bollard. His admission gives the patrol probable cause to search his car on Rindö immediately.",
    },
  },
  interrogations: {
    "int-astrid": {
      success:
        "The quay log clears Astrid — and she reveals the key cabinet was standing ajar at 18:45!",
    },
    "int-jonas": {
      success:
        "Jonas's alibi holds — and he saw Henrik heading toward Söderhamnen with a document tube at 19:05!",
    },
    "int-henrik-farja": {
      success:
        "Alibi shattered! The 19:40 ferry and 19:02 receipt expose Henrik — unlocking the vehicle search on Rindö.",
    },
  },
  timeline: {
    "tl-01": {
      title: "Key cabinet found ajar in Söderhamnen",
      detail:
        "Astrid Källman sees the key cabinet open before the 18:50 boat to the Fortress — right after Henrik lingered in the hallway.",
    },
    "tl-02": {
      title: "Henrik spotted at Rådhustorget (despite 18:40 alibi)",
      detail:
        "Corporate card 8841 pays at Torgets Bageri at 19:02 and Jonas sees Henrik hurrying toward Söderhamnen with a document tube at 19:05.",
    },
    "tl-03": {
      title: "Assault at Kajmagasin 4 & escape on 19:40 ferry",
      detail:
        "The door is unlocked with key #4, Folke is struck with the brass weight, and KAX 418 speeds onto the 19:40 ferry to Rindö.",
    },
  },
  stages: {
    "stage-1": {
      title: "Stage 1 · The Broken Ferry Alibi",
      prompt:
        "Which departure time on the Vaxholmsleden car ferry proves that one of the suspects is lying about when they left Vaxholm?",
      placeholder: "E.g. 19:40",
      answers: [
        "19:40",
        "1940",
        "19.40",
        "7:40",
        "7:40 pm",
        "19:40 ferry",
        "19:40 car ferry",
        "henrik 19:40",
        "henrik solberg 19:40",
      ],
      hints: [
        "Compare Henrik Solberg's claimed departure (18:40) with the actual ANPR camera log on Vaxholmsleden.",
        "Confront Henrik in interrogation using both the Vaxholmsleden ferry log (ev-03) and the Rådhustorget bakery receipt (ev-05).",
        "The right departure time is 19:40 — car KAX 418 only boarded at 19:39, minutes after the assault.",
      ],
      stageHints: [
        {
          focusLabel: "Vaxholmsleden",
          text: "Examine the Vaxholmsleden car ferry log carefully and compare it with what the suspects claim in their testimonies.",
        },
        {
          focusLabel: "Alibi check",
          text: "One of the three suspects claims to have left Vaxholm on the 18:40 car ferry — does the ferry log back that up?",
        },
        {
          focusLabel: "Question Henrik",
          text: "Confront Henrik Solberg on his ferry alibi by combining the car ferry log with the bollard recovery (the 19:02 bakery receipt).",
        },
        {
          focusLabel: "KAX 418",
          text: "Check which departure Henrik's gray station wagon (KAX 418) actually boarded in the ferry log.",
        },
        {
          focusLabel: "Exact answer",
          text: "Confront Henrik with the ferry log + bakery receipt if you haven't already, then enter the departure time 19:40.",
        },
      ],
      introAudioTranscript:
        "Welcome to Vaxholm and the taster case The Key at Vaxholm Quay. Folke Bergman has been knocked unconscious inside Kajmagasin 4 and the valuable Kastellatlasen is missing — without a single pry mark on the door. Review the exhibits in the dossier, zoom into the photos for hidden clues, listen to the three suspects, and test their alibis in interrogation. Start by uncovering which ferry departure exposes the lie.",
      englishIntroAudioUrl: "/audio/en/vaxholm/intro-etapp-1.mp3",
      success:
        "Bullseye! KAX 418 boarded the 19:40 ferry to Rindö — not 18:40. New motive evidence and the lab results are now unlocked for your final prosecution!",
    },
    "stage-2": {
      title: "Stage 2 · Final Prosecution",
      prompt:
        "Connect motive, method, crime scene, time window, and at least two key exhibits — and file your prosecution against the culprit.",
      hints: [
        "Request a lab analysis on brass key #4 (in the exhibits item) and read the canceled brokerage agreement.",
        "Keep track of every part: who, why (tax debt/contract), how (stolen key #4 + brass weight), where (Kajmagasin 4), and when (19:20–19:35).",
        "Culprit: Henrik Solberg. Motive: tax debt and canceled brokerage deal. Weapon/method: brass weight & stolen key #4. Scene: Kajmagasin 4. Window: 19:20–19:35.",
      ],
      stageHints: [
        {
          focusLabel: "Lab & motive",
          text: "Don't forget to request a lab analysis on the wax traces in the exhibits item (brass key #4) so forensics ties the scene together.",
        },
        {
          focusLabel: "Full picture",
          text: "Combine the motive exhibit (brokerage contract), the ferry log, and the vehicle search on Rindö before filing the prosecution.",
        },
        {
          focusLabel: "Six elements",
          text: "Check the police report for the exact crime scene (Kajmagasin 4 in Söderhamnen), time window (19:20–19:35), and weapon (brass weight).",
        },
        {
          focusLabel: "Complete checklist",
          text: "Prosecute Henrik Solberg for assaulting Folke with a brass weight (and stolen key #4) at Kajmagasin 4 between 19:20–19:35, motivated by tax debt/canceled brokerage deal, selecting e.g. the ferry log, brokerage contract, lab report, or vehicle search as key evidence.",
        },
      ],
      introAudioTranscript:
        "Great work — the ferry alibi has shattered and the motive is coming into focus. Examine the canceled brokerage agreement, make sure the wax lab report is complete, and piece together the timeline. When you're confident, file your prosecution and watch the dramatic resolution unfold on screen.",
      englishIntroAudioUrl: "/audio/en/vaxholm/intro-etapp-2.mp3",
      success: "Your prosecution is airtight and holds up in court — watch the resolution step by step!",
    },
  },
  solution: {
    brokenAlibi:
      "Claimed to have taken the 18:40 ferry to Rindö, but was logged boarding the 19:40 ferry and spotted at Rådhustorget at 19:02–19:05.",
    motive:
      "Skärgårdsantikvariatet Nord AB faced bankruptcy (380,000 SEK tax debt) and Folke canceled the sale of Kastellatlasen that very afternoon.",
    decisive:
      "The Vaxholmsleden ferry log (19:40), the corporate-card receipt (19:02), matching red bookbinder's wax, and Kastellatlasen recovered in his car on Rindö.",
    summary:
      "Henrik Solberg stole spare key #4 from the hallway cabinet at 18:45, waited out dusk at Rådhustorget, slipped back into Kajmagasin 4 at 19:20, struck Folke with a brass paperweight when surprised, and fled with Kastellatlasen in a gray document tube on the 19:40 ferry across Vaxholmsleden to Rindö.",
    reveal: [
      "18:10: Folke cancels Henrik's secret brokerage deal for Kastellatlasen after spotting a falsified provenance stamp.",
      "18:45: Henrik slips brass key #4 out of the hallway key cabinet — instead of catching the 18:40 ferry as he claimed.",
      "19:02–19:05: Henrik buys coffee at Rådhustorget on his corporate card and is seen by Jonas hurrying back toward Söderhamnen with a document tube.",
      "19:20–19:35: Henrik unlocks Kajmagasin 4 with no forced entry, takes Kastellatlasen, and strikes Folke with the brass paperweight.",
      "19:39–19:40: Henrik drops key #4 and the bakery receipt by the bollard and speeds onto the 19:40 ferry to Rindö, where the atlas is later recovered.",
    ],
    motives: {
      "motive-debt": "Imminent tax debt & canceled brokerage deal for Kastellatlasen",
      "motive-rent": "Dispute over the quay rent for Kajmagasin 4",
      "motive-invoice": "Unpaid photography invoice for scanning the atlas",
    },
    decisiveOptions: {
      "dec-ferry-wax": "The 19:40 ferry log, 19:02 receipt, wax match, and vehicle seizure on Rindö",
      "dec-kastellet": "The shuttle boat quay log to Vaxholm Fortress",
      "dec-sms": "The SMS argument over the photography invoice at 17:40",
    },
    prosecution: {
      culprit: ["henrik", "henrik solberg", "solberg"],
      motive: [
        "tax debt",
        "debt",
        "bankruptcy",
        "brokerage",
        "contract",
        "deal",
        "copenhagen",
        "commission",
        "sale",
        "money",
        "finances",
      ],
      weapon: [
        "brass weight",
        "brass paperweight",
        "paperweight",
        "weight",
        "brass key",
        "key",
        "key 4",
        "key #4",
        "stolen key",
        "blow",
      ],
      scene: ["kajmagasin 4", "kajmagasin", "soderhamnen", "warehouse", "quay", "vaxholm"],
      window: ["19:20", "19:35", "19:20-19:35", "19:20–19:35", "7:20", "7:35", "19:25", "19:30"],
    },
    resolution: {
      introText:
        "The investigation at Söderhamnen in Vaxholm is complete. In just fifteen minutes you exposed the lie behind the 18:40 ferry and traced the stolen Kastellatlasen all the way across Vaxholmsleden to Rindö.",
      culprit: {
        correctLabel: "Henrik Solberg (Skärgårdsantikvariatet Nord AB)",
        explanation:
          "Henrik abused his trusted role as appraiser to steal spare key #4 from the hallway cabinet and slip back at dusk.",
      },
      motive: {
        correctLabel: "380,000 SEK in overdue taxes & a canceled deal",
        explanation:
          "When Folke canceled the sale of Kastellatlasen at 18:10, Henrik's last lifeline against bankruptcy collapsed — so he decided to take the atlas himself ahead of the morning delivery.",
      },
      weapon: {
        correctLabel: "Stolen brass key #4 & heavy brass paperweight from the desk",
        explanation:
          "The door was unlocked silently with spare key #4 (leaving red bookbinder's wax on the strike plate), and when Folke returned Henrik struck him with the desk's brass paperweight.",
      },
      scene: {
        correctLabel: "Kajmagasin 4, Söderhamnen in Vaxholm",
        explanation:
          "The assault happened just inside the door of Kajmagasin 4 — with the curved scrape mark from the gray document tube left behind in the gravel outside.",
      },
      window: {
        correctLabel: "19:20–19:35 (just before the 19:40 ferry to Rindö)",
        explanation:
          "After buying coffee at Rådhustorget at 19:02 and being spotted by Jonas at 19:05, Henrik struck between 19:20 and 19:35 and raced onto the 19:40 ferry at the last second.",
      },
      evidence: {
        correctLabel: "The 19:40 ferry log, 19:02 receipt, wax lab match & Rindö vehicle seizure",
        explanation:
          "Together, the Vaxholmsleden ANPR log, corporate-card bakery receipt, spectroscopic wax match, and Kastellatlasen hidden in the document tube beneath the trunk mat leave zero reasonable doubt.",
      },
      epilogue:
        "Folke Bergman is already recovering at the hospital and Kastellatlasen is safely back at Söderhamnen. And this was only a ten-minute taster — Dossier 01 awaits with a full 2-hour Nordic Noir mystery night at Grisslehamn Ferry Terminal!",
      audioTranscript:
        "Brilliantly solved — the case at Vaxholm Quay is closed! Henrik Solberg claimed he took the 18:40 ferry across Vaxholmsleden to Rindö, but in reality he stayed behind in Vaxholm after Folke canceled the sale of Kastellatlasen. Facing 380,000 SEK in tax debt, Henrik stole spare key #4 from the key cabinet, bought coffee at Rådhustorget at 19:02, and returned to Kajmagasin 4 at dusk. Surprised by Folke, Henrik struck him with a brass paperweight, hid the sea chart in a gray document tube, and fled aboard the 19:40 ferry — only to be exposed by red bookbinder's wax and the dropped key by the bollard. Folke is safe and Kastellatlasen has been recovered. Enjoyed the taster? A full mystery night awaits in Dossier 01: The Mystery at Grisslehamn Ferry Terminal!",
      englishAudioUrl: "/audio/en/vaxholm/resolution.mp3",
    },
  },
  map: {
    regionLabel: "Söderhamnen & Vaxholmsleden · Stockholm Archipelago",
    waterLabels: ["KODJUPET · VAXHOLMSLEDEN"],
    locations: {
      "kajmagasin-4": {
        label: "Kajmagasin 4 · Söderhamnen",
        sublabel: "Crime scene · 19:20–19:35",
      },
      radhustorget: {
        label: "Rådhustorget & Bakery",
        sublabel: "Receipt 19:02 · 3 min to quay",
      },
      "farjelaget-vaxholm": {
        label: "Vaxholmsleden · Ferry Slip",
        sublabel: "Car ferry 19:40 to Rindö",
      },
      kastellet: {
        label: "Vaxholm Fortress (Kastellet)",
        sublabel: "Shuttle boat Berth 7",
      },
      "rindo-hamn": {
        label: "Rindö Ferry Slip · Car KAX 418",
        sublabel: "Vehicle search & wax traces",
      },
    },
    routes: {
      "r-magasin-torget": { distanceLabel: "approx. 240 m", timeLabel: "3 min walk" },
      "r-magasin-farja": { distanceLabel: "approx. 350 m", timeLabel: "4 min walk" },
      "r-vaxholm-rindo": { distanceLabel: "Vaxholmsleden", timeLabel: "approx. 12 min ferry" },
      "r-magasin-kastellet": { distanceLabel: "Berth 7", timeLabel: "approx. 5 min boat" },
    },
  },
};
