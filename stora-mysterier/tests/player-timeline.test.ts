import assert from "node:assert/strict";
import test from "node:test";
import { parseClockTime } from "../src/game/engine";
import { act, createTestCode, join, playerView, resetForTests } from "../src/lib/store";
import { buildView } from "../src/game/view";

test("clock times are normalized", () => {
  assert.equal(parseClockTime("21:42"), "21:42");
  assert.equal(parseClockTime("21.42"), "21:42");
  assert.equal(parseClockTime("kl 9:05"), "09:05");
  assert.equal(parseClockTime("905"), "09:05");
  assert.equal(parseClockTime("25:00"), null);
  assert.equal(parseClockTime("21:75"), null);
  assert.equal(parseClockTime("kväll"), null);
  assert.equal(parseClockTime(""), null);
});

test("players add unverified timeline entries from evidence and remove only those", async () => {
  process.env.VF_DB_MEMORY = "1";
  const now = new Date("2026-12-04T19:00:00Z");
  await resetForTests(now);
  const created = await createTestCode(now);
  const host = await join({ code: created.code, name: "Anna", now });
  assert.ok(!("error" in host));
  if ("error" in host) return;
  await act({ code: created.code, token: host.token, action: { type: "start" }, now });

  const bad = await act({
    code: created.code, token: host.token, now,
    action: { type: "addTimelineEntry", time: "kvart i tio", note: "x", sourceKind: "evidence", sourceId: "polisrapport" },
  });
  assert.ok("error" in bad);

  const locked = await act({
    code: created.code, token: host.token, now,
    action: { type: "addTimelineEntry", time: "2142", note: "x", sourceKind: "testimony", sourceId: "mats-tidtabell" },
  });
  assert.ok("error" in locked);

  const empty = await act({
    code: created.code, token: host.token, now,
    action: { type: "addTimelineEntry", time: "2142", note: "   ", sourceKind: "evidence", sourceId: "polisrapport" },
  });
  assert.ok("error" in empty);

  const added = await act({
    code: created.code, token: host.token, now,
    action: { type: "addTimelineEntry", time: "2142", note: "Någon hörde ett plask", sourceKind: "evidence", sourceId: "polisrapport" },
  });
  assert.ok(!("error" in added));
  if ("error" in added) return;
  const tl = added.view.timeline;
  const mine = tl.find((e) => e.unverified);
  assert.ok(mine);
  assert.equal(mine?.time, "21:42");
  assert.equal(mine?.sourceLabel, added.view.evidence.find((e) => e.id === "polisrapport")?.title);
  const idx = tl.findIndex((e) => e.unverified);
  const times = tl.map((e) => e.time);
  for (let i = 1; i < idx; i++) assert.ok(times[i - 1].localeCompare(times[i], "sv") <= 0);
  if (idx > 0) assert.ok(times[idx - 1].localeCompare("21:42", "sv") <= 0);
  if (idx < tl.length - 1) assert.ok("21:42".localeCompare(times[idx + 1], "sv") <= 0);

  const delCase = await act({
    code: created.code, token: host.token, now,
    action: { type: "removeTimelineEntry", entryId: "t-fynd" },
  });
  assert.ok("error" in delCase);

  const view = await playerView(created.code, host.token, now);
  assert.ok(view?.timeline.some((e) => e.id === "t-fynd"));

  const removed = await act({
    code: created.code, token: host.token, now,
    action: { type: "removeTimelineEntry", entryId: mine!.id },
  });
  assert.ok(!("error" in removed));
  if (!("error" in removed)) assert.equal(removed.view.timeline.filter((e) => e.unverified).length, 0);

  // Old rooms without the new field still load.
  const legacy = buildView(
    { ...(await import("../src/game/engine")).createLobbyRoom({ id: "r", code: "X", caseId: "grisslehamn-pilot", now }), playerTimeline: undefined },
    { kind: "public" },
    now,
  );
  assert.ok(legacy.timeline.every((e) => !e.unverified));
});
