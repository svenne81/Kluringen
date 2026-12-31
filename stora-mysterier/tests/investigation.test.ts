import assert from "node:assert/strict";
import test from "node:test";
import { act, createTestCode, join, resetForTests } from "../src/lib/store";
import { requireCase } from "../src/cases/registry";

// Etappfrågan godtas först när etappens bevis är granskade.
async function reviewAll(code: string, token: string, now: Date) {
  const ids = requireCase("grisslehamn-pilot").evidence.map((e) => e.id);
  await act({ code, token, action: { type: "markSeen", kind: "evidence", ids }, now });
}

test("targeted confrontations, typed checkpoints and accusation solve the case", async () => {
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
    action: { type: "confront", suspectId: "lena", claimId: "lena-vernissage", evidenceIds: ["tidtabell"] },
    now,
  });
  assert.ok(!("error" in miss));
  if (!("error" in miss)) {
    assert.equal(miss.view.lastInterrogation?.ok, false);
    assert.equal(miss.view.credibility, 90);
  }

  const cooldown = await act({
    code: created.code,
    token: host.token,
    action: { type: "confront", suspectId: "lena", claimId: "lena-vernissage", evidenceIds: ["tidtabell"] },
    now,
  });
  assert.ok("error" in cooldown);

  const later = new Date(now.getTime() + 41_000);
  await reviewAll(created.code, host.token, later);
  const stage1 = await act({
    code: created.code,
    token: host.token,
    action: { type: "solveCheckpoint", stageId: "etapp-1", answer: "21.42" },
    now: later,
  });
  assert.ok(!("error" in stage1));
  if ("error" in stage1) return;
  assert.ok(stage1.view.evidence.some((item) => item.id === "hamnliggare"));

  const mats = await act({
    code: created.code,
    token: host.token,
    action: {
      type: "confront",
      suspectId: "mats",
      claimId: "mats-ombord",
      evidenceIds: ["hamnliggare", "kvitto"],
    },
    now: later,
  });
  assert.ok(!("error" in mats));
  if ("error" in mats) return;
  assert.equal(mats.view.lastInterrogation?.ok, true);
  assert.ok(mats.view.testimonies.some((item) => item.id === "mats-kvitto"));

  await reviewAll(created.code, host.token, later);

  const stage2 = await act({
    code: created.code,
    token: host.token,
    action: { type: "solveCheckpoint", stageId: "etapp-2", answer: "b14" },
    now: later,
  });
  assert.ok(!("error" in stage2));
  if ("error" in stage2) return;
  assert.ok(stage2.view.evidence.some((item) => item.id === "larmlogg"));

  const ingridHome = await act({
    code: created.code,
    token: host.token,
    action: { type: "confront", suspectId: "ingrid", claimId: "ingrid-hem", evidenceIds: ["sms", "larmlogg"] },
    now: later,
  });
  assert.ok(!("error" in ingridHome));

  await reviewAll(created.code, host.token, later);

  const stage3 = await act({
    code: created.code,
    token: host.token,
    action: { type: "solveCheckpoint", stageId: "etapp-3", answer: "18 500 kr" },
    now: later,
  });
  assert.ok(!("error" in stage3));
  if ("error" in stage3) return;
  assert.ok(stage3.view.evidence.some((item) => item.id === "foto"));

  const mast = await act({
    code: created.code,
    token: host.token,
    action: {
      type: "confront",
      suspectId: "ingrid",
      claimId: "ingrid-bokslut",
      evidenceIds: ["telefonlista", "larmlogg"],
    },
    now: later,
  });
  assert.ok(!("error" in mast));

  await reviewAll(created.code, host.token, later);

  const stage4 = await act({
    code: created.code,
    token: host.token,
    action: { type: "solveCheckpoint", stageId: "etapp-4", answer: "SE-Ö 418" },
    now: later,
  });
  assert.ok(!("error" in stage4));

  const money = await act({
    code: created.code,
    token: host.token,
    action: {
      type: "confront",
      suspectId: "ingrid",
      claimId: "ingrid-bokslut",
      evidenceIds: ["brev", "bankoverforing"],
    },
    now: later,
  });
  assert.ok(!("error" in money));

  const solved = await act({
    code: created.code,
    token: host.token,
    action: {
      type: "prosecute",
      culprit: "Ingrid Holm",
      motive: "18500 och B-14",
      weapon: "mässingskrok",
      scene: "södra piren",
      window: "21:42",
      evidenceIds: ["telefonlista", "larmlogg", "rattslakare"],
    },
    now: later,
  });
  assert.ok(!("error" in solved));
  if ("error" in solved) return;
  assert.equal(solved.view.status, "solved");
  assert.equal(solved.view.solution?.culpritName, "Ingrid Holm");
  assert.ok((solved.view.prosecutionReport?.score ?? 0) >= 5);
});

test("suspect notes persist on the room view", async () => {
  process.env.VF_DB_MEMORY = "1";
  const now = new Date("2026-12-04T19:00:00Z");
  await resetForTests(now);
  const created = await createTestCode(now);
  const host = await join({ code: created.code, name: "Anna", now });
  assert.ok(!("error" in host));
  if ("error" in host) return;
  await act({ code: created.code, token: host.token, action: { type: "start" }, now });
  const played = await act({
    code: created.code,
    token: host.token,
    action: { type: "audio", clipId: "testimony:ingrid", playing: true, offsetMs: 0 },
    now,
  });
  assert.ok(!("error" in played));
  if (!("error" in played)) {
    assert.equal(played.view.tv.audio.clipId, "testimony:ingrid");
    assert.equal(played.view.tv.view, "misstankta");
  }
  const noted = await act({
    code: created.code,
    token: host.token,
    action: { type: "note", suspectId: "ingrid", text: "Ljög om 21:15!" },
    now,
  });
  assert.ok(!("error" in noted));
  if ("error" in noted) return;
  const ingrid = noted.view.suspects.find((suspect) => suspect.id === "ingrid");
  assert.equal(ingrid?.note?.text, "Ljög om 21:15!");
});
