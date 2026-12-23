import assert from "node:assert/strict";
import test from "node:test";
import { WebSocket } from "ws";
import { startWsServer } from "../server/ws-server";
import { createTestCode, createTvSession, join, pairTv, resetForTests, tvView } from "../src/lib/store";

function waitForMessage(socket: WebSocket): Promise<{ version: number }> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Ingen WebSocket-händelse")), 3000);
    socket.once("message", (data) => {
      clearTimeout(timer);
      resolve(JSON.parse(String(data)) as { version: number });
    });
  });
}

test("TV pairing joins the room and WebSocket broadcasts the new state", async () => {
  process.env.VF_DB_MEMORY = "1";
  const now = new Date("2026-12-05T20:00:00Z");
  await resetForTests(now);
  const created = await createTestCode(now);
  const host = await join({ code: created.code, name: "Anna", now });
  assert.ok(!("error" in host));
  if ("error" in host) return;

  const tv = await createTvSession(now);
  const server = await startWsServer(0);
  const phone = new WebSocket(`ws://127.0.0.1:${server.port}/ws?code=${created.code}`);
  const screen = new WebSocket(`ws://127.0.0.1:${server.port}/ws?code=${created.code}`);
  await Promise.all([
    new Promise((resolve) => phone.once("open", resolve)),
    new Promise((resolve) => screen.once("open", resolve)),
  ]);

  const phoneMsg = waitForMessage(phone);
  const screenMsg = waitForMessage(screen);
  const paired = await pairTv({
    roomCode: created.code,
    playerToken: host.token,
    pairingCode: tv.pairingCode,
    now,
  });
  assert.ok(!("error" in paired));
  const [a, b] = await Promise.all([phoneMsg, screenMsg]);
  assert.equal(a.version, b.version);
  assert.ok(a.version > host.view.version);

  const state = await tvView(tv.pairingCode, tv.token, now);
  assert.ok(!("error" in state));
  if (!("error" in state)) {
    assert.equal(state.paired, true);
    assert.equal(state.view?.code, created.code);
    assert.equal(state.view?.tv.pairingCode, tv.pairingCode);
  }

  phone.close();
  screen.close();
  await server.close();
});
