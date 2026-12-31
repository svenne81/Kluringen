import assert from "node:assert/strict";
import test from "node:test";
import { applyAction, createLobbyRoom, joinRoom } from "../src/game/engine";
import { buildView } from "../src/game/view";

const now = () => new Date("2026-12-31T03:00:00Z");

test("tv remote state syncs zoom, pan, scroll, highlight and back through the room", () => {
  let room = createLobbyRoom({ id: "rc", code: "FALL-RC-TEST", caseId: "visby-ringmur", now: now() });
  const joined = joinRoom(room, { name: "Sven", now: now() });
  assert.ok(!("error" in joined));
  room = joined.room;
  const token = joined.slot.token;
  const started = applyAction(room, token, { type: "start" }, now());
  assert.ok(!("error" in started));
  room = started.room;

  const run = (action: Parameters<typeof applyAction>[2]) => {
    const res = applyAction(room, token, action, now());
    assert.ok(!("error" in res), "action failed: " + JSON.stringify(action));
    room = res.room;
  };

  run({ type: "setTvView", view: "karta" });
  run({ type: "tvRemote", target: "map", scale: 2, x: 0.3, y: -0.2 });
  run({ type: "tvRemote", target: "clock", scale: 1.5, x: 0.1, y: 0 });
  run({ type: "tvRemote", target: "highlight", kind: "location", id: "plats-1" });
  let view = buildView(room, { kind: "player", token }, now());
  assert.equal(view.tv.remote?.map.scale, 2);
  assert.equal(view.tv.remote?.map.x, 0.3);
  assert.equal(view.tv.remote?.clock.scale, 1.5);
  assert.equal(view.tv.remote?.highlightLocationId, "plats-1");

  run({ type: "setTvView", view: "misstankta" });
  run({ type: "tvRemote", target: "scroll", surface: "misstankta", position: 0.5 });
  run({ type: "tvRemote", target: "highlight", kind: "suspect", id: "clara" });
  view = buildView(room, { kind: "player", token }, now());
  assert.equal(view.tv.remote?.scroll.misstankta, 0.5);
  assert.equal(view.tv.remote?.highlightSuspectId, "clara");

  run({ type: "tvRemote", target: "back" });
  view = buildView(room, { kind: "player", token }, now());
  assert.equal(view.tv.view, "karta");
  assert.equal(view.tv.remote?.highlightSuspectId, null);
  assert.equal(view.tv.remote?.map.scale, 1);

  // Older rooms without remote hydrate cleanly.
  const legacy = buildView({ ...room, tv: { ...room.tv, remote: undefined } }, { kind: "player", token }, now());
  assert.equal(legacy.tv.remote?.map.scale, 1);
});
