import assert from "node:assert/strict";
import test from "node:test";
import { CODE_TTL_MS } from "../src/game/engine";
import { act, createTestCode, getCode, join, resetForTests } from "../src/lib/store";

test("case code lifecycle: create, activate, expire, consume", async () => {
  process.env.VF_DB_MEMORY = "1";
  await resetForTests(new Date("2026-12-01T12:00:00Z"));
  const created = await createTestCode(new Date("2026-12-01T12:00:00Z"));
  const unused = await getCode(created.code, new Date("2026-12-01T12:00:00Z"));
  assert.equal(unused?.status, "unused");
  assert.equal(unused?.activatedAt, null);

  const joined = await join({
    code: created.code,
    name: "Anna",
    now: new Date("2026-12-01T12:00:00Z"),
  });
  assert.ok(!("error" in joined));
  const active = await getCode(created.code, new Date("2026-12-01T12:05:00Z"));
  assert.equal(active?.status, "lobby");
  assert.ok(active?.activatedAt);

  const expired = await getCode(created.code, new Date(new Date("2026-12-01T12:00:00Z").getTime() + CODE_TTL_MS + 1000));
  assert.equal(expired?.status, "expired");

  await resetForTests(new Date("2026-12-02T12:00:00Z"));
  const seeded = await getCode("ROSLAGEN-TEST", new Date("2026-12-02T12:00:00Z"));
  assert.equal(seeded?.status, "unused");
  const host = await join({ code: "ROSLAGEN-TEST", name: "Bo", now: new Date("2026-12-02T12:00:00Z") });
  assert.ok(!("error" in host));
  if ("error" in host) return;
  await act({ code: "ROSLAGEN-TEST", token: host.token, action: { type: "start" }, now: new Date("2026-12-02T12:01:00Z") });
  const revealed = await act({
    code: "ROSLAGEN-TEST",
    token: host.token,
    action: { type: "reveal" },
    now: new Date("2026-12-02T12:02:00Z"),
  });
  assert.ok(!("error" in revealed));
  const consumed = await getCode("ROSLAGEN-TEST", new Date("2026-12-02T12:03:00Z"));
  assert.equal(consumed?.status, "revealed");
  const again = await join({
    code: "ROSLAGEN-TEST",
    name: "Ny",
    now: new Date("2026-12-02T12:04:00Z"),
  });
  assert.ok("error" in again);
});
