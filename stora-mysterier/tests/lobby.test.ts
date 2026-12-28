import assert from "node:assert/strict";
import test from "node:test";
import { FULL_LOBBY_MESSAGE } from "../src/game/engine";
import { act, createTestCode, join, playerView, resetForTests } from "../src/lib/store";

test("lobby caps at 4 phones, reconnects a slot, and host can release fragments", async () => {
  process.env.VF_DB_MEMORY = "1";
  const now = new Date("2026-12-03T18:00:00Z");
  await resetForTests(now);
  const created = await createTestCode(now);
  const players = [];
  for (const name of ["Anna", "Bo", "Cia", "Dan"]) {
    const joined = await join({ code: created.code, name, now });
    assert.ok(!("error" in joined));
    if (!("error" in joined)) players.push(joined);
  }
  const fifth = await join({ code: created.code, name: "Eva", now });
  assert.ok("error" in fifth);
  if ("error" in fifth) assert.equal(fifth.error, FULL_LOBBY_MESSAGE);

  const back = await join({ code: created.code, name: "Anna", slot: 1, now });
  assert.ok(!("error" in back));
  if (!("error" in back)) {
    assert.equal(back.slot, 1);
    assert.equal(back.token, players[0].token);
  }

  const started = await act({
    code: created.code,
    token: players[0].token,
    action: { type: "start" },
    now,
  });
  assert.ok(!("error" in started));
  if ("error" in started) return;
  assert.equal(started.view.playerCount, 4);

  const anna = await playerView(created.code, players[0].token, now);
  const bo = await playerView(created.code, players[1].token, now);
  const annaReceipt = anna?.evidence.find((item) => item.id === "kvitto");
  const boReceipt = bo?.evidence.find((item) => item.id === "kvitto");
  assert.ok(annaReceipt?.fragmentBadge?.includes("Din del av beviset"));
  assert.notDeepEqual(
    annaReceipt?.fragments.map((fragment) => fragment.id),
    boReceipt?.fragments.map((fragment) => fragment.id),
  );

  const released = await act({
    code: created.code,
    token: players[0].token,
    action: { type: "releaseFragments" },
    now,
  });
  assert.ok(!("error" in released));
  const boAfter = await playerView(created.code, players[1].token, now);
  const receipt = boAfter?.evidence.find((item) => item.id === "kvitto");
  assert.equal(receipt?.fragments.length, 4);
  assert.equal(receipt?.assembled, true);
});
