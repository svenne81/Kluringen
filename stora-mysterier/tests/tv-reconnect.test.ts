import assert from "node:assert/strict";
import test from "node:test";
import {
  act,
  createTestCode,
  createTvSession,
  join,
  pairTv,
  playerView,
  resetForTests,
  tvView,
  unpairTv,
} from "../src/lib/store";

test("host can reconnect or replace a TV mid-game without losing focus", async () => {
  process.env.VF_DB_MEMORY = "1";
  const now = new Date("2026-12-06T20:00:00Z");
  await resetForTests(now);
  const created = await createTestCode(now);
  const host = await join({ code: created.code, name: "Anna", now });
  const guest = await join({ code: created.code, name: "Bo", now });
  assert.ok(!("error" in host) && !("error" in guest));
  if ("error" in host || "error" in guest) return;

  await act({ code: created.code, token: host.token, action: { type: "start" }, now });

  const firstTv = await createTvSession(now);
  const paired = await pairTv({
    roomCode: created.code,
    playerToken: host.token,
    pairingCode: firstTv.pairingCode,
    now,
  });
  assert.ok(!("error" in paired));
  if ("error" in paired) return;
  assert.equal(paired.view.tv.paired, true);
  assert.equal(paired.view.tv.connected, true);

  const focused = await act({
    code: created.code,
    token: host.token,
    action: { type: "focusEvidence", evidenceId: "tidtabell" },
    now,
  });
  assert.ok(!("error" in focused));
  if ("error" in focused) return;
  assert.equal(focused.view.tv.focusEvidenceId, "tidtabell");
  assert.equal(focused.view.tv.view, "bevis");

  const guestPair = await pairTv({
    roomCode: created.code,
    playerToken: guest.token,
    pairingCode: firstTv.pairingCode,
    now,
  });
  assert.ok("error" in guestPair);

  const droppedAt = new Date(now.getTime() + 20_000);
  const hostAfterDrop = await playerView(created.code, host.token, droppedAt);
  assert.equal(hostAfterDrop?.tv.paired, true);
  assert.equal(hostAfterDrop?.tv.connected, false);

  const resumed = await tvView(firstTv.pairingCode, firstTv.token, droppedAt);
  assert.ok(!("error" in resumed));
  if ("error" in resumed) return;
  assert.equal(resumed.paired, true);
  assert.equal(resumed.view?.caseTitle, "Mysteriet vid Grisslehamns färjeläge");
  assert.equal(resumed.view?.tv.focusEvidenceId, "tidtabell");
  assert.equal(resumed.view?.tv.view, "bevis");

  const hostAfterResume = await playerView(created.code, host.token, droppedAt);
  assert.equal(hostAfterResume?.tv.connected, true);

  const secondTv = await createTvSession(now);
  const replaced = await pairTv({
    roomCode: created.code,
    playerToken: host.token,
    pairingCode: secondTv.pairingCode,
    now: droppedAt,
  });
  assert.ok(!("error" in replaced));
  if ("error" in replaced) return;
  assert.equal(replaced.view.tv.pairingCode, secondTv.pairingCode);
  assert.equal(replaced.view.tv.focusEvidenceId, "tidtabell");
  assert.equal(replaced.view.status, "active");

  const oldScreen = await tvView(firstTv.pairingCode, firstTv.token, droppedAt);
  assert.ok(!("error" in oldScreen));
  if (!("error" in oldScreen)) {
    assert.equal(oldScreen.paired, false);
    assert.equal(oldScreen.view, null);
  }

  const newScreen = await tvView(secondTv.pairingCode, secondTv.token, droppedAt);
  assert.ok(!("error" in newScreen));
  if ("error" in newScreen) return;
  assert.equal(newScreen.paired, true);
  assert.equal(newScreen.view?.code, created.code);
  assert.equal(newScreen.view?.tv.focusEvidenceId, "tidtabell");
  assert.equal(newScreen.view?.tv.view, "bevis");

  const unpaired = await unpairTv({
    roomCode: created.code,
    playerToken: host.token,
    now: droppedAt,
  });
  assert.ok(!("error" in unpaired));
  if ("error" in unpaired) return;
  assert.equal(unpaired.view.tv.paired, false);
  assert.equal(unpaired.view.status, "active");

  const repaired = await pairTv({
    roomCode: created.code,
    playerToken: host.token,
    pairingCode: firstTv.pairingCode,
    now: droppedAt,
  });
  assert.ok(!("error" in repaired));
  if ("error" in repaired) return;
  assert.equal(repaired.view.tv.pairingCode, firstTv.pairingCode);
  assert.equal(repaired.view.tv.focusEvidenceId, "tidtabell");

  const firstAgain = await tvView(firstTv.pairingCode, firstTv.token, droppedAt);
  assert.ok(!("error" in firstAgain));
  if (!("error" in firstAgain)) {
    assert.equal(firstAgain.paired, true);
    assert.equal(firstAgain.view?.tv.focusEvidenceId, "tidtabell");
  }
});
