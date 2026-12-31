import assert from "node:assert/strict";
import test from "node:test";
import { applyAction, createLobbyRoom, hydrateRoom, joinRoom } from "../src/game/engine";

test("photoView stores normalized zoom/pan per photo, latest wins, resets, and hydrates older rooms", () => {
  const now = new Date("2026-12-23T22:00:00Z");
  const room0 = createLobbyRoom({ id: "r1", code: "TEST-PHOTO", caseId: "grisslehamn-pilot", now });
  const joined = joinRoom(room0, { name: "Sven", now });
  assert.ok(!("error" in joined));
  const started = applyAction(joined.room, joined.slot.token, { type: "start" }, now);
  assert.ok(!("error" in started));
  const token = joined.slot.token;

  const legacy: typeof started.room = { ...started.room, tv: { ...started.room.tv } };
  delete legacy.tv.photoViews;
  assert.deepEqual(hydrateRoom(legacy).tv.photoViews, {});

  // Unlock everything so the surveillance photo is available.
  let room = started.room;
  for (const [stageId, answer] of [["etapp-1", "21:42"], ["etapp-2", "B-14"], ["etapp-3", "18500"], ["etapp-4", "SE-Ö 418"]]) {
    const seen = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: [...room.unlockedEvidenceIds] }, now);
    if (!("error" in seen)) room = seen.room;
    const res = applyAction(room, token, { type: "solveCheckpoint", stageId, answer }, now);
    if (!("error" in res)) room = res.room;
  }
  const photoId = room.unlockedEvidenceIds.find((id) => id.includes("cctv")) ?? room.unlockedEvidenceIds[0];
  const before = room.tv.view;

  const z = applyAction(room, token, { type: "photoView", evidenceId: photoId, scale: 2, x: 0.123456, y: -0.2 }, now);
  assert.ok(!("error" in z));
  assert.deepEqual(z.room.tv.photoViews?.[photoId], { scale: 2, x: 0.1235, y: -0.2 });
  assert.equal(z.room.tv.view, before, "photo zoom must not switch the TV view");

  const z2 = applyAction(z.room, token, { type: "photoView", evidenceId: photoId, scale: 1.5, x: 0, y: 0.1 }, now);
  assert.ok(!("error" in z2));
  assert.deepEqual(z2.room.tv.photoViews?.[photoId], { scale: 1.5, x: 0, y: 0.1 });

  const reset = applyAction(z2.room, token, { type: "photoView", evidenceId: photoId, scale: 1, x: 0.3, y: 0.3 }, now);
  assert.ok(!("error" in reset));
  assert.equal(reset.room.tv.photoViews?.[photoId], undefined);

  const locked = applyAction(room, token, { type: "photoView", evidenceId: "finns-inte", scale: 2, x: 0, y: 0 }, now);
  assert.ok("error" in locked);
});

test("photoView from two phones: latest change wins per photo, photos are independent, board focus is kept", () => {
  const now = new Date("2026-12-23T22:00:00Z");
  const room0 = createLobbyRoom({ id: "r2", code: "TEST-PHOTO2", caseId: "grisslehamn-pilot", now });
  const a = joinRoom(room0, { name: "Sven", now });
  assert.ok(!("error" in a));
  const b = joinRoom(a.room, { name: "My", now });
  assert.ok(!("error" in b));
  const started = applyAction(b.room, a.slot.token, { type: "start" }, now);
  assert.ok(!("error" in started));
  let room = started.room;
  const seenAll = applyAction(room, a.slot.token, { type: "markSeen", kind: "evidence", ids: [...room.unlockedEvidenceIds] }, now);
  if (!("error" in seenAll)) room = seenAll.room;
  const solved = applyAction(room, a.slot.token, { type: "solveCheckpoint", stageId: "etapp-1", answer: "21:42" }, now);
  assert.ok(!("error" in solved));
  room = solved.room;
  const cctv = "cctv-kiosk";
  const pir = "foto-pir";
  assert.ok(room.unlockedEvidenceIds.includes(cctv) && room.unlockedEvidenceIds.includes(pir));

  const focus = applyAction(room, a.slot.token, { type: "focusBoardCard", cardId: cctv }, now);
  assert.ok(!("error" in focus));
  room = focus.room;

  const step = (token: string, action: Parameters<typeof applyAction>[2]) => {
    const res = applyAction(room, token, action, now);
    assert.ok(!("error" in res), JSON.stringify(res));
    room = res.room;
  };
  step(a.slot.token, { type: "photoView", evidenceId: cctv, scale: 2, x: 0, y: 0 });
  step(b.slot.token, { type: "photoView", evidenceId: cctv, scale: 1.5, x: -0.18, y: 0.21 });
  assert.deepEqual(room.tv.photoViews?.[cctv], { scale: 1.5, x: -0.18, y: 0.21 }, "latest phone wins");
  step(b.slot.token, { type: "photoView", evidenceId: pir, scale: 1.75, x: 0, y: 0 });
  assert.deepEqual(room.tv.photoViews?.[cctv], { scale: 1.5, x: -0.18, y: 0.21 }, "other photo does not affect cctv");
  assert.deepEqual(room.tv.photoViews?.[pir], { scale: 1.75, x: 0, y: 0 });
  step(b.slot.token, { type: "photoView", evidenceId: pir, scale: 1, x: 0, y: 0 });
  assert.equal(room.tv.photoViews?.[pir], undefined);
  assert.deepEqual(room.tv.photoViews?.[cctv], { scale: 1.5, x: -0.18, y: 0.21 });
  assert.equal(room.tv.boardFocusId, cctv, "photo zoom keeps the zoomed board card");
  assert.equal(room.tv.view, "tavla");

  // Samma värden igen ändrar inte versionen (inga onödiga utskick).
  const version = room.version;
  step(a.slot.token, { type: "photoView", evidenceId: cctv, scale: 1.5, x: -0.18, y: 0.21 });
  assert.equal(room.version, version);
});
