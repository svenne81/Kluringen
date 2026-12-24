import assert from "node:assert/strict";
import test from "node:test";
import { applyAction, createLobbyRoom, hydrateRoom, joinRoom } from "../src/game/engine";

test("focusBoardCard zooms onto board cards, toggles back to overview, and hydrates older rooms", () => {
  const now = new Date("2026-12-23T22:00:00Z");
  const room0 = createLobbyRoom({ id: "r1", code: "TEST-BOARD", caseId: "grisslehamn-pilot", now });
  const joined = joinRoom(room0, { name: "Sven", now });
  assert.ok(!("error" in joined));
  const started = applyAction(joined.room, joined.slot.token, { type: "start" }, now);
  assert.ok(!("error" in started));

  // Older room without boardFocusId still hydrates cleanly
  const legacy: typeof started.room = { ...started.room, tv: { ...started.room.tv } };
  delete legacy.tv.boardFocusId;
  assert.equal(hydrateRoom(legacy).tv.boardFocusId, null);

  // Zoom onto Röd tråd
  const z1 = applyAction(started.room, joined.slot.token, { type: "focusBoardCard", cardId: "rod-trad" }, now);
  assert.ok(!("error" in z1));
  assert.equal(z1.room.tv.view, "tavla");
  assert.equal(z1.room.tv.boardFocusId, "rod-trad");

  // Zoom onto unlocked evidence
  const evId = started.room.unlockedEvidenceIds[0];
  const z2 = applyAction(z1.room, joined.slot.token, { type: "focusBoardCard", cardId: evId }, now);
  assert.ok(!("error" in z2));
  assert.equal(z2.room.tv.boardFocusId, evId);

  // Locked card rejected
  const bad = applyAction(z2.room, joined.slot.token, { type: "focusBoardCard", cardId: "lab-dna-krok" }, now);
  assert.ok("error" in bad);

  // Pressing TV: tavla returns to overview
  const back = applyAction(z2.room, joined.slot.token, { type: "setTvView", view: "tavla" }, now);
  assert.ok(!("error" in back));
  assert.equal(back.room.tv.boardFocusId, null);

  // Explicitly clearing focus also returns to overview
  const z3 = applyAction(back.room, joined.slot.token, { type: "focusBoardCard", cardId: "senaste-tidslinjen" }, now);
  assert.ok(!("error" in z3));
  const clear = applyAction(z3.room, joined.slot.token, { type: "focusBoardCard", cardId: null }, now);
  assert.ok(!("error" in clear));
  assert.equal(clear.room.tv.boardFocusId, null);
});
