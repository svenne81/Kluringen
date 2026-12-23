import assert from "node:assert/strict";
import test from "node:test";
import { act, createTestCode, join, resetForTests } from "../src/lib/store";

test("structured interrogation unlocks testimony and stages progress to a solved code", async () => {
  process.env.VF_DB_MEMORY = "1";
  const now = new Date("2026-12-04T19:00:00Z");
  await resetForTests(now);
  const created = await createTestCode(now);
  const host = await join({ code: created.code, name: "Anna", now });
  assert.ok(!("error" in host));
  if ("error" in host) return;
  await act({ code: created.code, token: host.token, action: { type: "start" }, now });

  const miss = await act({
    code: created.code,
    token: host.token,
    action: { type: "interrogate", suspectId: "lena", evidenceId: "tidtabell" },
    now,
  });
  assert.ok(!("error" in miss));
  if (!("error" in miss)) assert.equal(miss.view.lastInterrogation?.ok, false);

  const hit = await act({
    code: created.code,
    token: host.token,
    action: { type: "interrogate", suspectId: "mats", evidenceId: "kvitto" },
    now,
  });
  assert.ok(!("error" in hit));
  if ("error" in hit) return;
  assert.equal(hit.view.lastInterrogation?.ok, true);
  assert.ok(hit.view.testimonies.some((item) => item.id === "mats-kvitto"));
  assert.ok(hit.view.timeline.some((item) => item.id === "t-kvitto"));

  const stage1 = await act({
    code: created.code,
    token: host.token,
    action: { type: "solveStage", stageId: "etapp-1", answerId: "mats" },
    now,
  });
  assert.ok(!("error" in stage1));
  if ("error" in stage1) return;
  assert.ok(stage1.view.evidence.some((item) => item.id === "foto"));

  await act({
    code: created.code,
    token: host.token,
    action: { type: "interrogate", suspectId: "mats", evidenceId: "foto" },
    now,
  });
  const stage2 = await act({
    code: created.code,
    token: host.token,
    action: { type: "solveStage", stageId: "etapp-2", answerId: "smuggling" },
    now,
  });
  assert.ok(!("error" in stage2));
  if ("error" in stage2) return;
  assert.ok(stage2.view.evidence.some((item) => item.id === "bodlogg"));

  const stage3 = await act({
    code: created.code,
    token: host.token,
    action: { type: "solveStage", stageId: "etapp-3", answerId: "mats" },
    now,
  });
  assert.ok(!("error" in stage3));
  if ("error" in stage3) return;
  assert.equal(stage3.view.status, "solved");
  assert.equal(stage3.view.solution?.culpritName, "Mats Ek");
});
