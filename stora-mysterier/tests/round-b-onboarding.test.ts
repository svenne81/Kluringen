import assert from "node:assert/strict";
import test from "node:test";
import { requireCase } from "../src/cases/registry";
import { applyAction, createLobbyRoom, joinRoom } from "../src/game/engine";
import { buildView } from "../src/game/view";
import { testimonyClipId } from "../src/game/audio";

const now = () => new Date("2026-12-31T01:00:00Z");

for (const caseId of ["visby-ringmur", "smakprov-vaxholm", "grisslehamn-pilot"]) {
  test(`guided onboarding flow and stage evidence gating work for ${caseId}`, () => {
    const mystery = requireCase(caseId);
    let room = createLobbyRoom({ id: "r1", code: "FALL-ONB-TEST", caseId, now: now() });
    const joined = joinRoom(room, { name: "Sven", now: now() });
    assert.ok(!("error" in joined));
    room = joined.room;
    const token = joined.slot.token;

    const started = applyAction(room, token, { type: "start" }, now());
    assert.ok(!("error" in started));
    room = started.room;

    // Step 1: briefing not yet acknowledged
    let view = buildView(room, { kind: "player", token }, now());
    assert.equal(view.onboarding.briefingSeen, false);
    assert.equal(view.onboarding.unlockedTabs.forhor, false);
    assert.equal(view.onboarding.unlockedTabs.bevis, false);
    assert.equal(view.onboarding.unlockedTabs.tidslinje, false);
    assert.equal(view.onboarding.unlockedTabs.etapp, false);
    assert.equal(view.onboarding.unlockedTabs.ledtrad, true);

    // Step 2: ack briefing -> only suspects unlock
    const acked = applyAction(room, token, { type: "ackBriefing" }, now());
    assert.ok(!("error" in acked));
    room = acked.room;
    view = buildView(room, { kind: "player", token }, now());
    assert.equal(view.onboarding.briefingSeen, true);
    assert.equal(view.onboarding.unlockedTabs.forhor, true);
    assert.equal(view.onboarding.unlockedTvViews.misstankta, true);
    assert.equal(view.onboarding.unlockedTabs.bevis, false);
    assert.equal(view.onboarding.unlockedTabs.tidslinje, false);
    assert.equal(view.onboarding.unlockedTabs.etapp, false);

    // Step 3: review all suspects (mix of markSeen and audio)
    for (let i = 0; i < mystery.suspects.length; i++) {
      const s = mystery.suspects[i]!;
      const actRes =
        i === 0
          ? applyAction(room, token, { type: "audio", clipId: testimonyClipId(s.id), playing: true, offsetMs: 0 }, now())
          : applyAction(room, token, { type: "markSeen", kind: "suspect", id: s.id }, now());
      assert.ok(!("error" in actRes));
      room = actRes.room;
    }
    view = buildView(room, { kind: "player", token }, now());
    assert.equal(view.onboarding.allSuspectsSeen, true);
    assert.equal(view.onboarding.unlockedTabs.bevis, true);
    assert.equal(view.onboarding.unlockedTabs.tidslinje, true);
    assert.equal(view.onboarding.unlockedTabs.tavla, true);
    assert.equal(view.onboarding.unlockedTvViews.tavla, true);
    assert.equal(view.onboarding.unlockedTabs.etapp, false);

    // Stage 1 answer field is gated until all stage 1 evidence is seen
    const stage1 = view.stages.find((s) => s.number === 1)!;
    assert.equal(stage1.evidenceReady, false);
    assert.equal(stage1.evidenceSeen, 0);
    assert.ok(stage1.evidenceTotal > 0);

    // Step 4: review all stage 1 evidence (mix of focusEvidence and markSeen)
    const s1Items = view.evidence.filter((e) => e.stage === 1);
    for (let i = 0; i < s1Items.length; i++) {
      const item = s1Items[i]!;
      const actRes =
        i === 0
          ? applyAction(room, token, { type: "focusEvidence", evidenceId: item.id }, now())
          : applyAction(room, token, { type: "markSeen", kind: "evidence", id: item.id }, now());
      assert.ok(!("error" in actRes));
      room = actRes.room;
    }
    view = buildView(room, { kind: "player", token }, now());
    assert.equal(view.onboarding.allStage1EvidenceSeen, true);
    assert.equal(view.onboarding.unlockedTabs.etapp, true);
    const stage1Ready = view.stages.find((s) => s.number === 1)!;
    assert.equal(stage1Ready.evidenceReady, true);
    assert.equal(stage1Ready.evidenceSeen, stage1Ready.evidenceTotal);

    // Glow acknowledgement syncs
    const glowRes = applyAction(room, token, { type: "ackGlow", key: "tab:etapp" }, now());
    assert.ok(!("error" in glowRes));
    room = glowRes.room;
    view = buildView(room, { kind: "player", token }, now());
    assert.ok(view.onboarding.clickedGlowIds.includes("tab:etapp"));

    // Solving stage 1 opens stage 2, whose answer field is gated until stage 2 evidence is seen (if stage 2 is deduction)
    const s1Def = mystery.stages[0]!;
    if (s1Def.kind === "deduction") {
      const seenS1 = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: [...room.unlockedEvidenceIds] }, now());
      if (!("error" in seenS1)) room = seenS1.room;
      const solved = applyAction(room, token, { type: "solveCheckpoint", stageId: s1Def.id, answer: s1Def.answers[0]! }, now());
      assert.ok(!("error" in solved));
      room = solved.room;
      view = buildView(room, { kind: "player", token }, now());
      const stage2 = view.stages.find((s) => s.number === 2);
      if (stage2 && stage2.kind === "deduction" && stage2.evidenceTotal > 0) {
        assert.equal(stage2.evidenceReady, false);
        assert.equal(stage2.evidenceSeen, 0);
      }
    }
  });
}

test("already-live rooms without onboarding field are treated as fully unlocked", () => {
  let room = createLobbyRoom({ id: "r-old", code: "FALL-OLD-LIVE", caseId: "visby-ringmur", now: now() });
  const joined = joinRoom(room, { name: "Sven", now: now() });
  assert.ok(!("error" in joined));
  room = joined.room;
  const token = joined.slot.token;
  const started = applyAction(room, token, { type: "start" }, now());
  assert.ok(!("error" in started));
  // Simulate an older persisted active room that has no onboarding field
  const legacyRoom = { ...started.room, onboarding: undefined };
  const view = buildView(legacyRoom, { kind: "player", token }, now());
  assert.equal(view.onboarding.legacyUnlocked, true);
  assert.equal(view.onboarding.briefingSeen, true);
  assert.equal(view.onboarding.unlockedTabs.forhor, true);
  assert.equal(view.onboarding.unlockedTabs.bevis, true);
  assert.equal(view.onboarding.unlockedTabs.tidslinje, true);
  assert.equal(view.onboarding.unlockedTabs.etapp, true);
  assert.equal(view.stages[0]!.evidenceReady, false); // etappfrågan kräver granskade bevis även i äldre rum
});
