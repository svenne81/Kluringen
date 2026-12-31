import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { grisslehamn } from "../src/cases/grisslehamn";
import {
  getCase,
  getCatalogCase,
  listPublishedCatalog,
  registerCase,
  requireCase,
} from "../src/cases/registry";
import type { MysteryCase } from "../src/cases/types";
import { validateCase } from "../src/cases/validate-case";
import {
  applyAction,
  assignToken,
  createLobbyRoom,
  joinRoom,
} from "../src/game/engine";
import { buildView } from "../src/game/view";

const PUBLIC_DIR = path.resolve(import.meta.dirname, "..", "public");
const fileExists = (publicPath: string) =>
  fs.existsSync(path.join(PUBLIC_DIR, publicPath.replace(/^\/+/, "")));

/**
 * Litet syntetiskt testfall som BARA existerar i den här testfilen
 * (aldrig registrerat i produktionskatalogen).
 */
function makeSyntheticCase(overrides: Partial<MysteryCase> = {}): MysteryCase {
  return {
    id: "synth-fyr-test",
    title: "Testfallet vid Fyren",
    subtitle: "Syntetisk testakt",
    location: "Testudden",
    duration: "30 minuter",
    intro: "Ett syntetiskt testfall som bevisar att fallmotorn är helt falloberoende.",
    victim: "Kalle Test",
    disclaimer: "Helt påhittat syntetiskt testfall.",
    suspects: [
      {
        id: "alva",
        name: "Alva Lind",
        age: 38,
        role: "Fyrvaktare",
        monogram: "AL",
        accent: "#2b4c7e",
        portrait: "/portraits/test-alva.jpg",
        profile: "Sköter fyren på Testudden.",
        claimedAlibi: "Säger att hon lämnade fyren 20:00.",
        claims: [{ id: "alva-tid", label: "Jag lämnade fyren klockan 20:00." }],
        testimonyAudio: {
          url: "/audio/testimonies/test-alva.mp3",
          durationHint: "0:15",
          transcript: "Jag låste fyren prick åtta och gick hem.",
          voiceDirection: "Lugn röst.",
        },
      },
      {
        id: "bengt",
        name: "Bengt Ek",
        age: 49,
        role: "Båtmekaniker",
        monogram: "BE",
        accent: "#5a3e2b",
        portrait: "/portraits/test-bengt.jpg",
        profile: "Driver verkstaden vid piren.",
        claimedAlibi: "Säger att han var i verkstaden hela kvällen.",
        claims: [{ id: "bengt-verkstad", label: "Jag lämnade aldrig verkstaden." }],
        testimonyAudio: {
          url: "/audio/testimonies/test-bengt.mp3",
          durationHint: "0:12",
          transcript: "Jag skruvade på en motor till midnatt.",
          voiceDirection: "Saklig röst.",
        },
      },
    ],
    evidence: [
      {
        id: "nyckellogg",
        title: "Nyckellogg från fyren",
        kind: "logg",
        stage: 1,
        summary: "Alvas nyckelbricka användes 20:45.",
        body: "Elektronisk logg visar att nyckelbricka #02 (Alva Lind) öppnade fyrdörren 20:45.",
      },
      {
        id: "fyrfoto",
        title: "Foto från fyrtrappan",
        kind: "foto",
        stage: 1,
        summary: "En tappad skiftnyckel syns vid trappsteget.",
        body: "Fotografi taget på platsen.",
        photo: {
          src: "/photos/test-fyr.jpg",
          alt: "Fyrtrappan på kvällen",
          hiddenClues: [
            { id: "clue-nyckel", label: "Tappad nyckelbricka", x: 42, y: 65, radius: 12 },
          ],
        },
      },
      {
        id: "brev-skuld",
        title: "Skuldebrev",
        kind: "brev",
        stage: 2,
        summary: "Alva var skyldig Kalle 50 000 kr.",
        body: "Handskrivet skuldebrev på 50 000 kr som förföll samma dag.",
      },
    ],
    testimonies: [
      {
        id: "vit-alva",
        suspectId: "alva",
        title: "Alva erkänner att hon var kvar 20:45",
        body: "Hon medger att hon gick tillbaka upp i fyren 20:45 för att hämta skuldebrevet.",
        timelineEventId: "tl-2045",
      },
    ],
    interrogations: [
      {
        id: "forhor-alva-tid",
        suspectId: "alva",
        claimId: "alva-tid",
        evidenceIds: ["nyckellogg"],
        testimonyId: "vit-alva",
        success: "Nyckelloggen slår hål på Alvas alibi.",
      },
    ],
    timeline: [
      {
        id: "tl-2045",
        time: "20:45",
        title: "Fyrdörren öppnas",
        detail: "Nyckelbricka #02 registreras i fyren.",
        unlockedBy: { type: "testimony", id: "vit-alva" },
      },
      {
        id: "tl-dom",
        time: "20:50",
        title: "Fallet löst",
        detail: "Alva åtalas för dådet i fyren.",
        unlockedBy: { type: "stage", id: "etapp-atal" },
      },
    ],
    stages: [
      {
        id: "etapp-tid",
        number: 1,
        kind: "deduction",
        title: "När öppnades fyren?",
        prompt: "Vilket klockslag registrerades Alvas nyckelbricka?",
        placeholder: "TT:MM",
        answers: ["20:45", "2045"],
        requiresTestimonyIds: ["vit-alva"],
        requiresEvidenceIds: ["nyckellogg"],
        hints: ["Kolla nyckelloggen efter att ni förhört Alva."],
        success: "Rätt tidpunkt — 20:45.",
      },
      {
        id: "etapp-atal",
        number: 2,
        kind: "accusation",
        title: "Lägg fram åtalet",
        prompt: "Sammanfatta gärningsperson, motiv, metod, plats och tid.",
        requiresTestimonyIds: ["vit-alva"],
        requiresEvidenceIds: ["nyckellogg", "brev-skuld"],
        hints: ["Bind samman nyckelloggen med skuldebrevet."],
        success: "Åtalet håller hela vägen!",
      },
    ],
    solution: {
      culpritId: "alva",
      culpritName: "Alva Lind",
      motiveId: "skuld",
      decisiveId: "logg-2045",
      brokenAlibi: "Alva sade 20:00 men nyckelloggen visar 20:45.",
      motive: "En obetald skuld på 50 000 kr.",
      decisive: "Nyckelloggen 20:45 tillsammans med skuldebrevet.",
      summary: "Alva Lind återvände till fyren 20:45 och knuffade Kalle i trappan.",
      reveal: ["Alva återvände 20:45.", "Skuldebrevet gav motivet."],
      motives: [{ id: "skuld", label: "Skulden på 50 000 kr" }],
      decisiveOptions: [{ id: "logg-2045", label: "Nyckelloggen 20:45" }],
      prosecution: {
        culprit: ["alva", "alva lind"],
        motive: ["skuld", "50 000", "skuldebrev"],
        weapon: ["knuff", "trappan", "fall"],
        scene: ["fyren", "fyrtrappan"],
        window: ["20:45", "2045"],
        evidenceIds: ["nyckellogg", "brev-skuld"],
      },
    },
    missFeedback: "Det påståendet rubbas inte av de bevisen.",
    cooldownFeedback: "Inga fler frågor just nu.",
    catalog: {
      status: "published",
      locationLabel: "Testudden",
      durationLabel: "30 minuter",
      playersLabel: "1–4 mobiler + valfri TV",
      priceOre: 7900,
      currency: "sek",
      teaser: "Ett syntetiskt testmysterium.",
      highlights: ["Testpunkt 1"],
    },
    ...overrides,
  };
}

test("engine, buildView and catalog run two different cases side by side without leaking Grisslehamn", () => {
  const baselineCount = listPublishedCatalog().length;
  const synth = makeSyntheticCase();
  const unregister = registerCase(synth);

  try {
    // Katalogen visar nu alla registrerade fall + syntetfallet dynamiskt
    const catalog = listPublishedCatalog();
    assert.equal(catalog.length, baselineCount + 1);
    assert.ok(getCatalogCase("grisslehamn-pilot"));
    assert.ok(getCatalogCase("siljan-langbryggan"));
    assert.ok(getCatalogCase("synth-fyr-test"));

    const now = new Date("2026-12-24T14:00:00.000Z");

    // Skapa två rum sida vid sida: ett Grisslehamn och ett syntetiskt
    let roomGriss = createLobbyRoom({ id: "r-g", code: "GRISS-1", caseId: "grisslehamn-pilot", now });
    let roomSynth = createLobbyRoom({ id: "r-s", code: "SYNTH-1", caseId: "synth-fyr-test", now });

    const joinG = joinRoom(roomGriss, { name: "Anna", now });
    const joinS = joinRoom(roomSynth, { name: "Erik", now });
    assert.ok(!("error" in joinG));
    assert.ok(!("error" in joinS));
    roomGriss = assignToken(joinG.room, joinG.slot.slot, "tok-g");
    roomSynth = assignToken(joinS.room, joinS.slot.slot, "tok-s");

    const startG = applyAction(roomGriss, "tok-g", { type: "start" }, now);
    const startS = applyAction(roomSynth, "tok-s", { type: "start" }, now);
    assert.ok(!("error" in startG));
    assert.ok(!("error" in startS));
    roomGriss = startG.room;
    roomSynth = startS.room;

    // Kontrollera att vyerna är helt isolerade och inget från Grisslehamn läcker in
    const viewS = buildView(roomSynth, { kind: "player", slot: 1, token: "tok-s" }, now);
    assert.equal(viewS.caseId, "synth-fyr-test");
    assert.equal(viewS.caseTitle, "Testfallet vid Fyren");
    assert.doesNotMatch(JSON.stringify(viewS), /grisslehamn|roslagen|ingrid holm/i);

    const viewG = buildView(roomGriss, { kind: "player", slot: 1, token: "tok-g" }, now);
    assert.equal(viewG.caseId, "grisslehamn-pilot");
    assert.equal(viewG.caseTitle, "Mysteriet vid Grisslehamns färjeläge");

    // Spela igenom det syntetiska fallet hela vägen: dold ledtråd -> förhör -> checkpoint -> åtal
    const clueRes = applyAction(
      roomSynth,
      "tok-s",
      { type: "markHiddenClue", evidenceId: "fyrfoto", clueId: "clue-nyckel" },
      now,
    );
    assert.ok(!("error" in clueRes));
    roomSynth = clueRes.room;

    const confrontRes = applyAction(
      roomSynth,
      "tok-s",
      { type: "confront", suspectId: "alva", claimId: "alva-tid", evidenceIds: ["nyckellogg"] },
      now,
    );
    assert.ok(!("error" in confrontRes));
    roomSynth = confrontRes.room;
    assert.ok(roomSynth.unlockedTestimonyIds.includes("vit-alva"));

    const cpSeen = applyAction(roomSynth, "tok-s", { type: "markSeen", kind: "evidence", ids: [...roomSynth.unlockedEvidenceIds] }, now);
    if (!("error" in cpSeen)) roomSynth = cpSeen.room;
    const cpRes = applyAction(
      roomSynth,
      "tok-s",
      { type: "solveCheckpoint", stageId: "etapp-tid", answer: "20:45" },
      now,
    );
    assert.ok(!("error" in cpRes));
    roomSynth = cpRes.room;
    assert.ok(roomSynth.unlockedEvidenceIds.includes("brev-skuld"));

    const prosRes = applyAction(
      roomSynth,
      "tok-s",
      {
        type: "prosecute",
        culprit: "Alva Lind",
        motive: "Skuldebrev på 50 000 kr",
        weapon: "Knuff i trappan",
        scene: "Fyrtrappan",
        window: "20:45",
        evidenceIds: ["nyckellogg", "brev-skuld"],
      },
      now,
    );
    assert.ok(!("error" in prosRes));
    roomSynth = prosRes.room;
    assert.equal(roomSynth.status, "solved");
    // Inget hårdkodat "t-losning" får läcka in i det syntetiska fallet
    assert.ok(!roomSynth.timelineEventIds.includes("t-losning"));
    assert.ok(roomSynth.timelineEventIds.includes("tl-dom"));
  } finally {
    unregister();
  }

  // Efter avregistrering är produktionskatalogen tillbaka till enbart Grisslehamn
  assert.equal(listPublishedCatalog().length, baselineCount);
  assert.equal(getCase("synth-fyr-test"), null);
});

test("validateCase passes grisslehamn-pilot with real public/ assets and full playthrough", () => {
  const result = validateCase(grisslehamn, { fileExists, runPlaythrough: true });
  assert.equal(result.ok, true, `Valideringsfel: ${result.errors.map((e) => e.message).join("; ")}`);
  assert.equal(result.stats.playthroughSolved, true);
  assert.ok(result.stats.checkedAssets >= 15);
});

test("validateCase catches broken asset, invalid suspectId, out-of-range clue coordinate and unsolvable prosecution", () => {
  // 1. Trasig bildlänk
  const brokenAsset = makeSyntheticCase();
  brokenAsset.suspects[0].portrait = "/portraits/finns-inte.jpg";
  const rAsset = validateCase(brokenAsset, {
    fileExists: (p) => p !== "/portraits/finns-inte.jpg",
    runPlaythrough: false,
  });
  assert.equal(rAsset.ok, false);
  assert.ok(rAsset.errors.some((e) => e.code === "missing_asset"));

  // 2. Ogiltigt suspectId i förhör
  const badSuspect = makeSyntheticCase();
  badSuspect.interrogations[0].suspectId = "spoket-laban";
  const rSuspect = validateCase(badSuspect, { runPlaythrough: false });
  assert.equal(rSuspect.ok, false);
  assert.ok(rSuspect.errors.some((e) => e.code === "invalid_suspect_ref"));

  // 3. Felaktig koordinat utanför [0, 100]
  const badCoord = makeSyntheticCase();
  badCoord.evidence[1].photo!.hiddenClues[0].x = 145;
  const rCoord = validateCase(badCoord, { runPlaythrough: false });
  assert.equal(rCoord.ok, false);
  assert.ok(rCoord.errors.some((e) => e.code === "invalid_clue_coords"));

  // 4. Olösbart åtal (kräver vittnesmål som inget förhör kan låsa upp)
  const unsolvable = makeSyntheticCase();
  unsolvable.interrogations = [];
  const rUnsolvable = validateCase(unsolvable, { runPlaythrough: true });
  assert.equal(rUnsolvable.ok, false);
  assert.equal(rUnsolvable.stats.playthroughSolved, false);
  assert.ok(rUnsolvable.errors.some((e) => e.code.startsWith("playthrough_")));
});

test("unknown caseId is handled safely with clear Swedish error message", () => {
  assert.equal(getCase("finns-inte-999"), null);
  assert.throws(
    () => requireCase("finns-inte-999"),
    /Okänt fall: "finns-inte-999"/,
  );

  // Ett rum med ogiltigt caseId kraschar inte applyAction utan ger svenskt felmeddelande
  const now = new Date("2026-12-24T14:00:00.000Z");
  const room = createLobbyRoom({ id: "r-ok", code: "OK-1", caseId: "grisslehamn-pilot", now });
  const joined = joinRoom(room, { name: "Bo", now });
  assert.ok(!("error" in joined));
  const withToken = assignToken(joined.room, joined.slot.slot, "tok-1");
  const corrupted = { ...withToken, caseId: "borttaget-fall" };

  const res = applyAction(corrupted, "tok-1", { type: "start" }, now);
  assert.ok("error" in res);
  assert.equal(res.error.code, "unknown_case");
  assert.match(res.error.message, /Okänt fall: "borttaget-fall"/);
});

test("publicationStatus: public catalog exposes only published cases while listCases includes upcoming", async () => {
  const { listCases, listPublishedCatalog, getCatalogCase } = await import("../src/cases/registry");
  const all = listCases();
  const pub = listPublishedCatalog();
  assert.equal(pub.length, 3);
  assert.deepEqual(pub.map((c) => c.id), ["grisslehamn-pilot", "siljan-langbryggan", "visby-ringmur"]);
  assert.ok(all.length >= 4);
  assert.ok(getCatalogCase("visby-ringmur"));
  assert.equal(getCatalogCase("marstrand-fastning"), null);
  assert.ok(getCatalogCase("grisslehamn-pilot"));
  assert.ok(getCatalogCase("siljan-langbryggan"));
});
