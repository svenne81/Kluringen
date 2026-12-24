import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { getCase, listCases } from "../src/cases/registry";
import { parseStageIntroClipId, resolveClip, stageIntroClipId } from "../src/game/audio";
import {
  applyAction,
  applySoundscapePatch,
  createLobbyRoom,
  DEFAULT_SOUNDSCAPE,
  hydrateRoom,
  joinRoom,
  normalizeSoundscape,
} from "../src/game/engine";
import { buildView } from "../src/game/view";
import type { RoomState } from "../src/game/types";

function startGenericRoom(now: Date) {
  const mystery = listCases()[0];
  assert.ok(mystery, "Minst ett fall måste vara registrerat");
  const room0 = createLobbyRoom({ id: "r-sc", code: "TEST-SC", caseId: mystery.id, now });
  const joined = joinRoom(room0, { name: "Utredare A", now });
  assert.ok(!("error" in joined));
  const started = applyAction(joined.room, joined.slot.token, { type: "start" }, now);
  assert.ok(!("error" in started));
  return { mystery, room: started.room, token: joined.slot.token };
}

test("setSoundscape: togglar ambient/cues, klampar volym 0..1 och hydrerar äldre rum bakåtkompatibelt", () => {
  const now = new Date("2026-12-24T20:00:00Z");
  const { room: startRoom, token } = startGenericRoom(now);

  // Bakåtkompatibel hydrering av äldre rum som saknar soundscape-fält
  const legacyRoom: RoomState = { ...startRoom };
  delete legacyRoom.soundscape;
  const hydrated = hydrateRoom(legacyRoom);
  assert.deepEqual(hydrated.soundscape, DEFAULT_SOUNDSCAPE);

  // Toggla bakgrundsatmosfär av och ljudsignaler av
  const res1 = applyAction(startRoom, token, { type: "setSoundscape", ambientEnabled: false }, now);
  assert.ok(!("error" in res1));
  assert.equal(res1.room.soundscape?.ambientEnabled, false);
  assert.equal(res1.room.soundscape?.cuesEnabled, true);

  const res2 = applyAction(res1.room, token, { type: "setSoundscape", cuesEnabled: false, ambientVolume: 1.75 }, now);
  assert.ok(!("error" in res2));
  assert.equal(res2.room.soundscape?.cuesEnabled, false);
  assert.equal(res2.room.soundscape?.ambientVolume, 1);

  // Negativ volym och NaN hanteras säkert
  const res3 = applyAction(res2.room, token, { type: "setSoundscape", ambientVolume: -0.4 }, now);
  assert.ok(!("error" in res3));
  assert.equal(res3.room.soundscape?.ambientVolume, 0);

  const normalizedNaN = normalizeSoundscape({ ambientVolume: Number.NaN });
  assert.equal(normalizedNaN.ambientVolume, DEFAULT_SOUNDSCAPE.ambientVolume);

  // Direkt patch (används av TV-endpointen /api/tv/soundscape)
  const patched = applySoundscapePatch(res3.room, { ambientEnabled: true, ambientVolume: 0.35 });
  assert.equal(patched.soundscape?.ambientEnabled, true);
  assert.equal(patched.soundscape?.ambientVolume, 0.35);
  assert.equal(patched.version, res3.room.version + 1);

  // Oförändrad patch bumpar inte version
  const same = applySoundscapePatch(patched, { ambientEnabled: true, ambientVolume: 0.35 });
  assert.equal(same.version, patched.version);

  // Synkas till buildView
  const view = buildView(patched, { kind: "tv", token: "tv-tok" }, now);
  assert.deepEqual(view.soundscape, {
    ambientEnabled: true,
    cuesEnabled: false,
    ambientVolume: 0.35,
  });
});

test("playStageIntro & stage-intro:<n>: spelar upplåst kapitel-intro synkat på TV utan att byta bort tavlan och nekar låst/ogiltig etapp", () => {
  const now = new Date("2026-12-24T20:05:00Z");
  const { mystery, room: startRoom, token } = startGenericRoom(now);

  assert.equal(stageIntroClipId(1), "stage-intro:1");
  assert.equal(parseStageIntroClipId("stage-intro:3"), 3);
  assert.equal(parseStageIntroClipId("stage-intro:0"), null);
  assert.equal(parseStageIntroClipId("testimony:ingrid"), null);

  // Etapp 1 är upplåst från start och spelas utan att tvinga bort TV:n från korktavlan
  const play1 = applyAction(startRoom, token, { type: "playStageIntro", stageNumber: 1 }, now);
  assert.ok(!("error" in play1));
  assert.equal(play1.room.tv.audio.clipId, "stage-intro:1");
  assert.equal(play1.room.tv.audio.playing, true);
  assert.equal(play1.room.tv.audio.offsetMs, 0);
  assert.equal(play1.room.tv.view, "tavla");

  // Pausa via audio-action
  const pause1 = applyAction(
    play1.room,
    token,
    { type: "audio", clipId: "stage-intro:1", playing: false, offsetMs: 0 },
    now,
  );
  assert.ok(!("error" in pause1));
  assert.equal(pause1.room.tv.audio.playing, false);

  // Låst etapp (etapp 2 innan etapp 1 är klar) nekas säkert
  const locked2 = applyAction(pause1.room, token, { type: "playStageIntro", stageNumber: 2 }, now);
  assert.ok("error" in locked2);
  assert.equal(locked2.error.code, "stage_locked");

  // Även via rå audio-action nekas låst etapp när playing=true
  const lockedRaw = applyAction(
    pause1.room,
    token,
    { type: "audio", clipId: "stage-intro:2", playing: true, offsetMs: 0 },
    now,
  );
  assert.ok("error" in lockedRaw);
  assert.equal(lockedRaw.error.code, "stage_locked");

  // Ogiltig etapp (t.ex. 99 eller 0) nekas säkert
  const invalid99 = applyAction(pause1.room, token, { type: "playStageIntro", stageNumber: 99 }, now);
  assert.ok("error" in invalid99);
  assert.equal(invalid99.error.code, "stage_intro");

  const invalid0 = applyAction(pause1.room, token, { type: "playStageIntro", stageNumber: 0 }, now);
  assert.ok("error" in invalid0);
  assert.equal(invalid0.error.code, "stage_intro");

  // När etapp 1 är avklarad blir etapp 2 spelbar
  const withStage1Done: RoomState = {
    ...pause1.room,
    completedStageIds: [mystery.stages[0].id],
  };
  const play2 = applyAction(withStage1Done, token, { type: "playStageIntro", stageNumber: 2 }, now);
  assert.ok(!("error" in play2));
  assert.equal(play2.room.tv.audio.clipId, "stage-intro:2");
  assert.equal(play2.room.tv.audio.playing, true);
});

test("grisslehamn-pilot: alla 5 etapp-intron har transcript, resolveClip och giltiga MP3-filer på disk", () => {
  const mystery = getCase("grisslehamn-pilot");
  assert.ok(mystery, "grisslehamn-pilot ska finnas i registret");
  assert.equal(mystery.stages.length, 5);

  const publicDir = path.resolve(process.cwd(), "public");
  for (const stage of mystery.stages) {
    assert.ok(stage.introAudioUrl, `Etapp ${stage.number} ska ha introAudioUrl`);
    assert.ok(stage.introAudioTranscript && stage.introAudioTranscript.trim().length > 20, `Etapp ${stage.number} ska ha transcript`);

    const resolved = resolveClip(mystery, stageIntroClipId(stage.number));
    assert.ok(resolved, `resolveClip ska hitta stage-intro:${stage.number}`);
    assert.equal(resolved.kind, "stage-intro");
    assert.equal(resolved.url, stage.introAudioUrl);

    const diskPath = path.join(publicDir, stage.introAudioUrl.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `MP3-fil ska finnas på disk: ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 20_000, `MP3-filen för etapp ${stage.number} ska ha rimlig storlek (${stat.size} B)`);
  }
});
