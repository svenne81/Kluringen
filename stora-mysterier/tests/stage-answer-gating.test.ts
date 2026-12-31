import assert from "node:assert/strict";
import test from "node:test";
import { listCases, requireCase } from "../src/cases/registry";
import { applyAction, createLobbyRoom, joinRoom } from "../src/game/engine";
import { buildView } from "../src/game/view";

const now = () => new Date("2026-12-31T01:00:00Z");

function start(caseId: string) {
  let room = createLobbyRoom({ id: "r-" + caseId, code: "FALL-GATE", caseId, now: now() });
  const joined = joinRoom(room, { name: "Sven", now: now() });
  assert.ok(!("error" in joined));
  room = joined.room;
  const token = joined.slot.token;
  const started = applyAction(room, token, { type: "start" }, now());
  assert.ok(!("error" in started));
  return { room: started.room, token };
}

const caseIds = listCases().map((c) => c.id);

test("regression: etappfrågan kan inte besvaras innan etappens alla bevis är granskade (alla fall, även senare etapper)", () => {
  assert.ok(caseIds.length >= 13, "alla 13 fall");
  for (const caseId of caseIds) {
    const mystery = requireCase(caseId);
    let { room, token } = start(caseId);
    for (const stageDef of mystery.stages) {
      if (stageDef.kind !== "deduction") break;
      let view = buildView(room, { kind: "player", token }, now());
      const sv = view.stages.find((s) => s.id === stageDef.id)!;
      assert.equal(sv.open, true, `${caseId} ${stageDef.id} öppen`);
      if (sv.evidenceTotal > 0) {
        assert.equal(sv.evidenceReady, false, `${caseId} ${stageDef.id} ska vara låst innan bevisen granskats`);
        const early = applyAction(room, token, { type: "solveCheckpoint", stageId: stageDef.id, answer: stageDef.answers[0]! }, now());
        assert.ok("error" in early, `${caseId} ${stageDef.id}: rätt svar godtogs innan bevisen granskats`);
        // alla utom ett bevis granskat räcker inte heller
        const items = view.evidence.filter((e) => e.stage === stageDef.number);
        const partial = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: items.slice(0, -1).map((e) => e.id) }, now());
        assert.ok(!("error" in partial));
        room = partial.room;
        if (items.length > 1) {
          const almost = applyAction(room, token, { type: "solveCheckpoint", stageId: stageDef.id, answer: stageDef.answers[0]! }, now());
          assert.ok("error" in almost, `${caseId} ${stageDef.id}: godtogs med ett bevis kvar`);
        }
        const rest = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: items.map((e) => e.id) }, now());
        assert.ok(!("error" in rest));
        room = rest.room;
        view = buildView(room, { kind: "player", token }, now());
        assert.equal(view.stages.find((s) => s.id === stageDef.id)!.evidenceReady, true, `${caseId} ${stageDef.id} öppnas när allt är granskat`);
      }
      let solved = applyAction(room, token, { type: "solveCheckpoint", stageId: stageDef.id, answer: stageDef.answers[0]! }, now());
      if ("error" in solved) {
        // Etappen kan också kräva förhör: gör alla lyckade konfrontationer och försök igen.
        for (const rule of mystery.interrogations) {
          const c = applyAction(room, token, { type: "confront", suspectId: rule.suspectId, claimId: rule.claimId, evidenceIds: rule.evidenceIds }, now());
          if (!("error" in c)) room = c.room;
        }
        solved = applyAction(room, token, { type: "solveCheckpoint", stageId: stageDef.id, answer: stageDef.answers[0]! }, now());
      }
      assert.ok(!("error" in solved), `${caseId} ${stageDef.id}: rätt svar efter granskning ska godtas ${JSON.stringify(solved)}`);
      room = solved.room;
    }
  }
});

test("regression: äldre rum (legacyUnlocked) får inte heller svara innan etappens bevis är granskade", () => {
  for (const caseId of caseIds) {
    const mystery = requireCase(caseId);
    let { room, token } = start(caseId);
    room = { ...room, onboarding: undefined };
    let view = buildView(room, { kind: "player", token }, now());
    assert.equal(view.onboarding.legacyUnlocked, true);
    const stage1 = mystery.stages[0]!;
    const sv = view.stages.find((s) => s.id === stage1.id)!;
    if (sv.evidenceTotal === 0) continue;
    assert.equal(sv.evidenceReady, false, `${caseId}: legacy ska inte visa frågan direkt`);
    const early = applyAction(room, token, { type: "solveCheckpoint", stageId: stage1.id, answer: stage1.answers[0]! }, now());
    assert.ok("error" in early, `${caseId}: legacy-rum godtog svar innan granskning`);
  }
});

test("regression: fel etappsvar sparas som återkoppling för mobil och TV, rätt svar rensar den", () => {
  for (const caseId of caseIds) {
    const mystery = requireCase(caseId);
    let { room, token } = start(caseId);
    const stage1 = mystery.stages[0]!;
    const view0 = buildView(room, { kind: "player", token }, now());
    const seen = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: view0.evidence.map((e) => e.id) }, now());
    assert.ok(!("error" in seen));
    room = seen.room;
    const wrong = applyAction(room, token, { type: "solveCheckpoint", stageId: stage1.id, answer: "helt fel svar xyz" }, now());
    assert.ok(!("error" in wrong));
    room = wrong.room;
    let view = buildView(room, { kind: "player", token }, now());
    assert.deepEqual({ stageId: view.lastCheckpoint?.stageId, ok: view.lastCheckpoint?.ok }, { stageId: stage1.id, ok: false }, caseId);
    const right = applyAction(room, token, { type: "solveCheckpoint", stageId: stage1.id, answer: stage1.answers[0]! }, now());
    assert.ok(!("error" in right));
    view = buildView(right.room, { kind: "player", token }, now());
    assert.equal(view.lastCheckpoint?.ok, true, caseId);
  }
});
