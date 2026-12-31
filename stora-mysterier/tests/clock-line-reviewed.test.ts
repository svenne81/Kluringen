import assert from "node:assert/strict";
import test from "node:test";
import { listCases, requireCase } from "../src/cases/registry";
import { applyAction, createLobbyRoom, joinRoom } from "../src/game/engine";
import { buildView } from "../src/game/view";

const now = () => new Date("2026-12-31T01:00:00Z");
const hasClock = (time: string) => /\b([01]?\d|2[0-3])[:.]([0-5]\d)\b/.test(time);

test("regression: klockslagslinjen visar alla tider när allt material är granskat (alla 13 fall)", () => {
  const cases = listCases();
  assert.ok(cases.length >= 13);
  for (const c of cases) {
    const mystery = requireCase(c.id);
    let room = createLobbyRoom({ id: "r-clock-" + c.id, code: "FALL-CLOCK", caseId: c.id, now: now() });
    const joined = joinRoom(room, { name: "Sven", now: now() });
    assert.ok(!("error" in joined));
    room = joined.room;
    const token = joined.slot.token;
    const started = applyAction(room, token, { type: "start" }, now());
    assert.ok(!("error" in started));
    room = started.room;
    let view = buildView(room, { kind: "player", token }, now());
    const seen = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: view.evidence.map((e) => e.id) }, now());
    assert.ok(!("error" in seen));
    room = seen.room;
    // vittnesmål som redan låsts upp räknas också som granskade
    if (room.unlockedTestimonyIds.length) {
      const st = applyAction(room, token, { type: "markSeen", kind: "testimony", ids: room.unlockedTestimonyIds }, now());
      if (!("error" in st)) room = st.room;
    }
    view = buildView(room, { kind: "player", token }, now());
    const shown = new Set(view.timeline.map((e) => e.id));
    const visibleEvidence = new Set(view.evidence.map((e) => e.id));
    for (const event of mystery.timeline) {
      if (!hasClock(event.time)) continue;
      let expected = false;
      if (event.unlockedBy.type === "evidence") expected = visibleEvidence.has(event.unlockedBy.id) || room.timelineEventIds.includes(event.id);
      else if (event.unlockedBy.type === "testimony") {
        const rules = mystery.interrogations.filter((r) => r.testimonyId === event.unlockedBy.id);
        expected =
          room.timelineEventIds.includes(event.id) ||
          rules.some((r) => r.evidenceIds.some((id) => visibleEvidence.has(id)) && r.evidenceIds.filter((id) => room.unlockedEvidenceIds.includes(id)).every((id) => visibleEvidence.has(id)));
      } else expected = room.timelineEventIds.includes(event.id);
      if (expected) assert.ok(shown.has(event.id), `${c.id}: ${event.id} (${event.time}) saknas på klockslagslinjen trots granskat material`);
    }
    const clockTimes = view.timeline.filter((e) => hasClock(e.time));
    if (c.id === "smakprov-vaxholm") assert.equal(clockTimes.length, 3, "Vaxholm ska visa tre klockslag");
    void clockTimes;
  }
});
