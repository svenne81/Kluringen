import assert from "node:assert/strict";
import test from "node:test";
import { grisslehamn as grisslehamnCase } from "../src/cases/grisslehamn";
import { RESOLUTION_CLIP_ID, resolveClip } from "../src/game/audio";
import { applyAction, assignToken, createLobbyRoom, joinRoom } from "../src/game/engine";
import { buildView } from "../src/game/view";

function setupTwoPlayerRoom(now = new Date("2026-12-24T17:00:00Z")) {
  let room = createLobbyRoom({
    id: "room-res-test",
    code: "TEST-RES1",
    caseId: grisslehamnCase.id,
    now,
  });
  const j1 = joinRoom(room, { name: "Sven", now });
  assert.ok(!("error" in j1));
  room = assignToken(j1.room, j1.slot.slot, "tok-1");
  const j2 = joinRoom(room, { name: "Anna", now });
  assert.ok(!("error" in j2));
  room = assignToken(j2.room, j2.slot.slot, "tok-2");
  const started = applyAction(room, "tok-1", { type: "start" }, now);
  assert.ok(!("error" in started));
  return { room: started.room, tok1: "tok-1", tok2: "tok-2", now };
}

function solveUpToStage5(room: ReturnType<typeof createLobbyRoom>, token: string, start: Date) {
  let t = start.getTime();
  const next = () => new Date((t += 15_000));
  let cur = room;

  // Etapp 1 -> 2 -> 3 -> 4
  for (const [stageId, answer] of [
    ["etapp-1", "21:42"],
    ["etapp-2", "B-14"],
    ["etapp-3", "18500"],
    ["etapp-4", "SE-Ö 418"],
  ] as const) {
    const seen = applyAction(cur, token, { type: "markSeen", kind: "evidence", ids: [...cur.unlockedEvidenceIds] }, next());
    if (!("error" in seen)) cur = seen.room;
    const res = applyAction(cur, token, { type: "solveCheckpoint", stageId, answer }, next());
    assert.ok(!("error" in res), `Kunde inte lösa ${stageId}: ${"error" in res ? res.error.message : ""}`);
    cur = res.room;
  }
  return { room: cur, now: next() };
}

test("3-nivås ledtrådssystem: sekventiell upplåsning, smart villkor, synk mellan 2 mobiler och etappbyte", () => {
  const { room: initial, tok1, tok2, now } = setupTwoPlayerRoom();
  let room = initial;

  // Hoppa direkt till nivå 2 eller 3 ska stoppas
  const skip2 = applyAction(room, tok1, { type: "hint", stageId: "etapp-1", level: 2 }, now);
  assert.ok("error" in skip2);
  assert.equal(skip2.error.code, "hint_order");

  const skip3 = applyAction(room, tok1, { type: "hint", stageId: "etapp-1", level: 3 }, now);
  assert.ok("error" in skip3);
  assert.equal(skip3.error.code, "hint_order");

  // Nivå 1: utan hittad dold ledtråd "klocka" ska villkorsledtråden för fotot väljas
  const h1 = applyAction(room, tok1, { type: "hint", stageId: "etapp-1", level: 1 }, now);
  assert.ok(!("error" in h1));
  room = h1.room;
  assert.equal(room.hintsUsed["etapp-1"], 1);
  assert.equal(room.revealedHints?.["etapp-1"]?.[0]?.focusLabel, "Foto från piren");

  // Båda mobilerna ser samma synkade ledtråd & räknare
  const v1 = buildView(room, { kind: "player", slot: 1, token: tok1 }, now);
  const v2 = buildView(room, { kind: "player", slot: 2, token: tok2 }, now);
  assert.equal(v1.totalHintsUsed, 1);
  assert.equal(v2.totalHintsUsed, 1);
  assert.equal(v2.stages[0].hintLevels[0].unlocked, true);
  assert.equal(v2.stages[0].hintLevels[0].text, v1.stages[0].hintLevels[0].text);
  assert.equal(v2.stages[0].nextHintLevel, 2);
  assert.equal(v2.stages[0].hintLevels[2].locked, true);

  // Spelare 2 låser upp nivå 2 och nivå 3
  const h2 = applyAction(room, tok2, { type: "hint", stageId: "etapp-1", level: 2 }, now);
  assert.ok(!("error" in h2));
  room = h2.room;
  const h3 = applyAction(room, tok1, { type: "hint", stageId: "etapp-1", level: 3 }, now);
  assert.ok(!("error" in h3));
  room = h3.room;
  assert.equal(room.hintsUsed["etapp-1"], 3);

  // Etappbyte till etapp 2: etapp 2 börjar på nivå 0 men totalHintsUsed behåller 3
  const seen1 = applyAction(room, tok1, { type: "markSeen", kind: "evidence", ids: [...room.unlockedEvidenceIds] }, now);
  if (!("error" in seen1)) room = seen1.room;
  const solved1 = applyAction(room, tok1, { type: "solveCheckpoint", stageId: "etapp-1", answer: "21:42" }, now);
  assert.ok(!("error" in solved1));
  room = solved1.room;
  const viewStage2 = buildView(room, { kind: "player", slot: 1, token: tok1 }, now);
  assert.equal(viewStage2.stages[1].open, true);
  assert.equal(viewStage2.stages[1].hintsUsed, 0);
  assert.equal(viewStage2.stages[1].nextHintLevel, 1);
  assert.equal(viewStage2.totalHintsUsed, 3);

  // Smart villkor: om "klocka" redan är hittad i ett nytt rum väljs den ovillkorliga nivå 1-ledtråden
  const fresh = setupTwoPlayerRoom(now);
  const foundClue = applyAction(
    fresh.room,
    fresh.tok1,
    { type: "markHiddenClue", evidenceId: "foto-pir", clueId: "klocka" },
    now,
  );
  assert.ok(!("error" in foundClue));
  const freshH1 = applyAction(foundClue.room, fresh.tok1, { type: "hint", stageId: "etapp-1", level: 1 }, now);
  assert.ok(!("error" in freshH1));
  assert.equal(freshH1.room.revealedHints?.["etapp-1"]?.[0]?.focusLabel, "Obduktionen");
});

test("Åtal -> TV-upplösning steg 0..7, synkat upplösningsljud, utredarbetyg & spoilerfri delningstext", () => {
  const start = new Date("2026-12-24T17:00:00Z");
  const { room: initial, tok1 } = setupTwoPlayerRoom(start);
  const { room: atStage5 } = solveUpToStage5(initial, tok1, start);
  const solveTime = new Date(start.getTime() + 48 * 60_000);

  // 6/6 åtal med 0 ledtrådar => Kommissarie
  const prosecuted = applyAction(
    atStage5,
    tok1,
    {
      type: "prosecute",
      culprit: "Ingrid Holm",
      motive: "Dölja kajplats B-14 och 18500 kr",
      weapon: "Mässingskrok",
      scene: "Södra piren",
      window: "21:42",
      evidenceIds: ["telefonlista", "larmlogg", "obduktion"],
    },
    solveTime,
  );
  assert.ok(!("error" in prosecuted));
  let room = prosecuted.room;
  assert.equal(room.status, "solved");
  assert.equal(room.resolutionStep, 0);

  // Navigera steg framåt, bakåt, hoppa till sammanfattning och klampa gränser
  const toStep2 = applyAction(room, tok1, { type: "setResolutionStep", step: 2 }, solveTime);
  assert.ok(!("error" in toStep2));
  room = toStep2.room;
  assert.equal(room.resolutionStep, 2);

  const backTo1 = applyAction(room, tok1, { type: "setResolutionStep", step: 1 }, solveTime);
  assert.ok(!("error" in backTo1));
  room = backTo1.room;
  assert.equal(room.resolutionStep, 1);

  const jumpEnd = applyAction(room, tok1, { type: "setResolutionStep", step: 99 }, solveTime);
  assert.ok(!("error" in jumpEnd));
  room = jumpEnd.room;
  assert.equal(room.resolutionStep, 8);

  const clampZero = applyAction(room, tok1, { type: "setResolutionStep", step: -5 }, solveTime);
  assert.ok(!("error" in clampZero));
  room = clampZero.room;
  assert.equal(room.resolutionStep, 0);

  // Uppläst epilog-ljud funkar via audio-action efter solved
  const resolvedClip = resolveClip(grisslehamnCase, RESOLUTION_CLIP_ID);
  assert.ok(resolvedClip);
  assert.equal(resolvedClip.url, "/audio/grisslehamn-upplosning.mp3");
  const playRes = applyAction(
    room,
    tok1,
    { type: "audio", clipId: RESOLUTION_CLIP_ID, playing: true, offsetMs: 0 },
    solveTime,
  );
  assert.ok(!("error" in playRes));
  room = playRes.room;
  assert.equal(room.tv.audio.clipId, RESOLUTION_CLIP_ID);
  assert.equal(room.tv.audio.playing, true);

  // Kontrollera view & betyg & spoilerfri text
  const tvView = buildView(room, { kind: "tv", token: "tv-tok" }, solveTime);
  assert.ok(tvView.resolution);
  assert.equal(tvView.resolution.steps.length, 9);
  assert.equal(tvView.resolution.steps[7].id, "debrief");
  assert.ok(tvView.resolution.debrief.timeline.length > 0);
  assert.equal(tvView.resolution.grade.rank, "Kommissarie");
  assert.equal(tvView.resolution.grade.score, 6);
  assert.equal(tvView.resolution.grade.elapsedLabel, "48 min");
  assert.equal(tvView.resolution.grade.totalHintsUsed, 0);

  const share = tvView.resolution.grade.shareText;
  assert.ok(share.includes("Kommissarie"));
  assert.ok(share.includes("6/6"));
  assert.ok(share.includes("veckansfall.se"));

  // Verifiera att INGA spoilers läcker i delningstexten
  const forbiddenSpoilers = [
    "ingrid",
    "holm",
    "18500",
    "18 500",
    "b-14",
    "mässingskrok",
    "se-ö",
    "21:42",
    "södra piren",
    "roslagen kustutveckling",
  ];
  const lowerShare = share.toLowerCase();
  for (const spoiler of forbiddenSpoilers) {
    assert.equal(
      lowerShare.includes(spoiler),
      false,
      `Delningstexten får inte läcka spoilern "${spoiler}": ${share}`,
    );
  }
});

test("Utredargrad kalibreras korrekt för Kriminalinspektör, Utredare och Aspirant (facit)", () => {
  const start = new Date("2026-12-24T17:00:00Z");

  // 5/6 med 1 ledtråd => Kriminalinspektör
  const r1 = setupTwoPlayerRoom(start);
  let room1 = r1.room;
  const h1 = applyAction(room1, r1.tok1, { type: "hint", stageId: "etapp-1", level: 1 }, start);
  assert.ok(!("error" in h1));
  room1 = solveUpToStage5(h1.room, r1.tok1, start).room;
  const p1 = applyAction(
    room1,
    r1.tok1,
    {
      type: "prosecute",
      culprit: "Ingrid Holm",
      motive: "18500 kr och B-14",
      weapon: "Mässingskrok",
      scene: "Södra piren",
      window: "04:00", // miss på icke-obligatoriskt fält (5/6)
      evidenceIds: ["telefonlista", "larmlogg"],
    },
    new Date(start.getTime() + 65 * 60_000),
  );
  assert.ok(!("error" in p1));
  const v1 = buildView(p1.room, { kind: "player", slot: 1, token: r1.tok1 }, new Date(start.getTime() + 65 * 60_000));
  assert.equal(v1.resolution?.grade.rank, "Kriminalinspektör");
  assert.equal(v1.resolution?.grade.score, 5);
  assert.equal(v1.resolution?.grade.elapsedLabel, "1 tim 5 min");

  // 5/6 med 5 ledtrådar => Utredare
  const r2 = setupTwoPlayerRoom(start);
  let room2 = r2.room;
  for (const lvl of [1, 2, 3] as const) {
    const hr = applyAction(room2, r2.tok1, { type: "hint", stageId: "etapp-1", level: lvl }, start);
    assert.ok(!("error" in hr));
    room2 = hr.room;
  }
  room2 = solveUpToStage5(room2, r2.tok1, start).room;
  for (const lvl of [1, 2] as const) {
    const hr = applyAction(room2, r2.tok1, { type: "hint", stageId: "etapp-5", level: lvl }, start);
    assert.ok(!("error" in hr));
    room2 = hr.room;
  }
  const p2 = applyAction(
    room2,
    r2.tok1,
    {
      type: "prosecute",
      culprit: "Ingrid Holm",
      motive: "18500 kr och B-14",
      weapon: "Mässingskrok",
      scene: "Södra piren",
      window: "04:00", // 5/6
      evidenceIds: ["telefonlista", "larmlogg"],
    },
    new Date(start.getTime() + 90 * 60_000),
  );
  assert.ok(!("error" in p2));
  const v2 = buildView(p2.room, { kind: "player", slot: 1, token: r2.tok1 }, new Date(start.getTime() + 90 * 60_000));
  assert.equal(v2.resolution?.grade.rank, "Utredare");

  // Facit öppnat utan åtal => Aspirant
  const r3 = setupTwoPlayerRoom(start);
  const rev = applyAction(r3.room, r3.tok1, { type: "reveal" }, new Date(start.getTime() + 20 * 60_000));
  assert.ok(!("error" in rev));
  const v3 = buildView(rev.room, { kind: "player", slot: 1, token: r3.tok1 }, new Date(start.getTime() + 20 * 60_000));
  assert.equal(v3.resolution?.grade.rank, "Aspirant");
  assert.equal(v3.resolution?.grade.solvedByProsecution, false);
});
