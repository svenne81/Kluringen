
import assert from "node:assert/strict";
import test from "node:test";
import { listCases, requireCase } from "../src/cases/registry";
import { applyAction, createLobbyRoom, joinRoom, openStageNumber } from "../src/game/engine";
import { buildView, sortTimelineChronologically, timelineClockMinutes } from "../src/game/view";

const now = () => new Date("2026-12-31T00:00:00Z");

test("evidence cards never appear before their stage, and lab requests are automatic in all cases", () => {
  const cases = listCases();
  assert.ok(cases.length >= 13, "alla fall kontrolleras");
  for (const c of cases) {
    const m = requireCase(c.id);
    let room: any = createLobbyRoom({ id: "r", code: "FALL-TEST-TEST", caseId: c.id, now: now() });
    const joined: any = joinRoom(room, { name: "A", now: now() });
    room = joined.room ?? joined;
    const token = joined.slot?.token ?? joined.token ?? room.slots?.[0]?.token;
    const started: any = applyAction(room, token, { type: "start" }, now());
    assert.ok(!started.error, c.id + " start");
    room = started.room;

    const assertVisible = (tag: string) => {
      const open = openStageNumber(m, room);
      const view: any = buildView(room, { kind: "player", token }, now());
      for (const item of view.evidence) {
        if (item.stage >= 9) continue;
        assert.ok(item.stage <= open, `${c.id} ${tag}: ${item.id} (etapp ${item.stage}) syns i etapp ${open}`);
        assert.equal(item.requestableFindingId ?? null, null, `${c.id}: ${item.id} visar begär-knapp`);
      }
    };
    assertVisible("start");

    for (let round = 0; round < 40; round++) {
      let progressed = false;
      for (const ev of m.evidence) {
        if (!room.unlockedEvidenceIds.includes(ev.id) || !ev.photo) continue;
        for (const clue of ev.photo.hiddenClues) {
          if (room.foundHiddenClueIds.includes(clue.id)) continue;
          const r: any = applyAction(room, token, { type: "markHiddenClue", evidenceId: ev.id, clueId: clue.id }, now());
          if (!r.error) {
            room = r.room;
            progressed = true;
            assertVisible("ledtråd " + clue.id);
          }
        }
      }
      for (const rule of m.interrogations) {
        if (room.unlockedTestimonyIds.includes(rule.testimonyId)) continue;
        if (!rule.evidenceIds.every((id: string) => room.unlockedEvidenceIds.includes(id))) continue;
        const r: any = applyAction(room, token, { type: "confront", suspectId: rule.suspectId, claimId: rule.claimId, evidenceIds: rule.evidenceIds }, now());
        if (!r.error && r.room.unlockedTestimonyIds.length > room.unlockedTestimonyIds.length) {
          room = r.room;
          progressed = true;
          assertVisible("förhör " + rule.testimonyId);
        }
      }
      const beat: any = applyAction(room, token, { type: "heartbeat" }, now());
      if (!beat.error) room = beat.room;
      assertVisible("heartbeat");

      const stage: any = m.stages.find((s: any) => !room.completedStageIds.includes(s.id));
      if (!stage || stage.kind !== "deduction") break;
      const before = room.completedStageIds.length;
      const seenNow: any = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: [...room.unlockedEvidenceIds] }, now());
      if (!seenNow.error) room = seenNow.room;
      const solved: any = applyAction(room, token, { type: "solveCheckpoint", stageId: stage.id, answer: stage.answers[0] }, now());
      if (!solved.error && solved.room.completedStageIds.length > before) {
        room = solved.room;
        progressed = true;
        assertVisible("löst " + stage.id);
      }
      if (!progressed) break;
    }

    for (const source of m.evidence) {
      if (!source.lab) continue;
      assert.ok(
        room.unlockedEvidenceIds.includes(source.lab.resultEvidenceId),
        `${c.id}: labbsvaret ${source.lab.resultEvidenceId} kom aldrig trots automatisk begäran`,
      );
    }
  }
});

test("Visby stage 1 does not show the stage 3 lab cards", () => {
  const m = requireCase("visby-ringmur");
  let room: any = createLobbyRoom({ id: "r", code: "FALL-TEST-TEST", caseId: m.id, now: now() });
  const joined: any = joinRoom(room, { name: "A", now: now() });
  room = joined.room ?? joined;
  const token = joined.slot?.token ?? joined.token ?? room.slots?.[0]?.token;
  room = (applyAction(room, token, { type: "start" }, now()) as any).room;
  for (const ev of m.evidence) {
    if (!room.unlockedEvidenceIds.includes(ev.id) || !ev.photo) continue;
    for (const clue of ev.photo.hiddenClues) {
      const r: any = applyAction(room, token, { type: "markHiddenClue", evidenceId: ev.id, clueId: clue.id }, now());
      if (!r.error) room = r.room;
    }
  }
  const view: any = buildView(room, { kind: "player", token }, now());
  const ids = view.evidence.map((e: any) => e.id);
  for (const id of ["labb-sigillpress-bestallning", "labb-sigillpress-resultat", "labb-fiber-bestallning", "labb-fiber-resultat"]) {
    assert.ok(!ids.includes(id), id + " ska inte synas i etapp 1");
  }
});

test("timeline sorts unverified player entries chronologically, including before the first fixed entry and after midnight", () => {
  const rows = [
    { id: "date", time: "14 aug", order: 0 },
    { id: "a", time: "19:02–19:05", order: 1 },
    { id: "b", time: "21:36 & 21:41", order: 2 },
    { id: "c", time: "23:10", order: 3 },
    { id: "d", time: "00:35", order: 4 },
    { id: "early", time: "18:40", order: 1000 },
    { id: "mid", time: "21:14", order: 1001 },
    { id: "late", time: "00:15", order: 1002 },
    { id: "later", time: "01:15", order: 1003 },
  ];
  assert.deepEqual(
    sortTimelineChronologically(rows).map((r) => r.id),
    ["date", "early", "a", "mid", "b", "c", "late", "d", "later"],
  );
  assert.equal(timelineClockMinutes("Feb–Mar"), null);
  assert.equal(timelineClockMinutes("21.14"), 21 * 60 + 14);
});
