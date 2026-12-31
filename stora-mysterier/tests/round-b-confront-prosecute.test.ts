import assert from "node:assert/strict";
import test from "node:test";
import { listCases } from "../src/cases/registry";
const CASES = listCases();
import { CASE_PROSECUTION_OPTIONS, getCaseProsecutionOptionsView } from "../src/cases/prosecution-options";
import { applyAction, createLobbyRoom, joinRoom } from "../src/game/engine";
import { gradeProsecution } from "../src/game/prosecution-grading";
import { evaluateProsecution } from "../src/game/resolution";
import { fuzzyAnswerMatch, phoneticFold } from "../src/game/normalize";
import type { MysteryCase } from "../src/cases/types";

const now = () => new Date("2026-12-31T01:00:00Z");

function activeRoomFor(mystery: MysteryCase) {
  let room = createLobbyRoom({
    id: "rb2-" + mystery.id,
    code: "FALL-RB2-TEST",
    caseId: mystery.id,
    now: now(),
  });
  const joined = joinRoom(room, { name: "Sven", now: now() });
  assert.ok(!("error" in joined));
  room = joined.room;
  const token = joined.slot.token;
  const started = applyAction(room, token, { type: "start" }, now());
  assert.ok(!("error" in started));
  room = {
    ...started.room,
    completedStageIds: mystery.stages.filter((s) => s.kind !== "accusation").map((s) => s.id),
    unlockedEvidenceIds: mystery.evidence.map((e) => e.id),
    unlockedTestimonyIds: mystery.testimonies.map((t) => t.id),
  };
  return { room, token };
}

for (const mystery of CASES) {
  test(`confrontation: ${mystery.id} has valid reachable rules, 1-pick succeeds, wrong pick gives clear feedback`, () => {
    assert.ok(mystery.interrogations.length >= 1, `${mystery.id} must have >=1 interrogation rule`);
    const evidenceIds = new Set(mystery.evidence.map((e) => e.id));
    const suspectMap = new Map(mystery.suspects.map((s) => [s.id, s]));

    for (const rule of mystery.interrogations) {
      const sp = suspectMap.get(rule.suspectId);
      assert.ok(sp, `missing suspect ${rule.suspectId} in ${mystery.id}`);
      assert.ok(
        sp.claims.some((c) => c.id === rule.claimId),
        `missing claim ${rule.claimId} on ${rule.suspectId} in ${mystery.id}`,
      );
      assert.ok(rule.evidenceIds.length >= 1);
      for (const eid of rule.evidenceIds) {
        assert.ok(evidenceIds.has(eid), `missing evidence ${eid} in ${mystery.id}`);
      }
    }

    // Simplified 1-pick confrontation (no claimId, single contradicting evidence item)
    const { room, token } = activeRoomFor(mystery);
    const firstRule = mystery.interrogations[0];
    const res = applyAction(
      room,
      token,
      {
        type: "confront",
        suspectId: firstRule.suspectId,
        evidenceIds: [firstRule.evidenceIds[0]],
      },
      new Date("2026-12-31T01:05:00Z"),
    );
    assert.ok(!("error" in res), `expected confrontation to succeed in ${mystery.id}`);
    assert.equal(res.room.lastInterrogation?.ok, true);
    if (firstRule.unlocksTestimonyId) {
      assert.ok(res.room.unlockedTestimonyIds.includes(firstRule.unlocksTestimonyId));
    }

    // Wrong pick gives clear feedback
    const wrongEvidence = mystery.evidence.find(
      (e) => !mystery.interrogations.some((r) => r.suspectId === firstRule.suspectId && r.evidenceIds.includes(e.id)),
    );
    if (wrongEvidence) {
      const { room: room2, token: token2 } = activeRoomFor(mystery);
      const bad = applyAction(
        room2,
        token2,
        {
          type: "confront",
          suspectId: firstRule.suspectId,
          evidenceIds: [wrongEvidence.id],
        },
        new Date("2026-12-31T01:06:00Z"),
      );
      assert.ok(!("error" in bad));
      assert.equal(bad.room.lastInterrogation?.ok, false);
      assert.ok(
        bad.room.lastInterrogation?.message.includes("viftar bort"),
        `expected clear wrong-pick feedback, got: ${bad.room.lastInterrogation?.message}`,
      );
    }
  });
}

test("fuzzyAnswerMatch handles Swedish phonetics, diacritics, and typos", () => {
  assert.equal(phoneticFold("Clara Carlsson"), phoneticFold("Klara Karlson"));
  assert.equal(fuzzyAnswerMatch("Klara Engstrom", ["Clara Engström"]), true);
  assert.equal(fuzzyAnswerMatch("sigilpres", ["Sigillpress"]), true);
  assert.equal(fuzzyAnswerMatch("valvkamaren", ["Valvkammaren"]), true);
  assert.equal(fuzzyAnswerMatch("Carlsson", ["Karlson"]), true);
  assert.equal(fuzzyAnswerMatch("Helt fel namn", ["Clara Engström"]), false);
});

test("Visby 21.00-21.30 passes identically in engine prosecute() and resolution evaluateProsecution()", () => {
  const visby = CASES.find((c) => c.id === "visby-ringmur")!;
  const opts = CASE_PROSECUTION_OPTIONS[visby.id];
  const culpritId = Object.keys(opts.motivesBySuspect).find((sid) =>
    opts.motivesBySuspect[sid].some((m) => m.correct),
  )!;
  const correctMotive = opts.motivesBySuspect[culpritId].find((m) => m.correct)!;
  const correctWeapon = opts.weapons.find((w) => w.correct)!;
  const correctScene = opts.scenes.find((s) => s.correct)!;

  const { room, token } = activeRoomFor(visby);
  const res = applyAction(
    room,
    token,
    {
      type: "prosecute",
      culprit: culpritId,
      motive: correctMotive.id,
      weapon: correctWeapon.id,
      scene: correctScene.id,
      window: "21.00-21.30",
      evidenceIds: visby.solution.prosecution.evidenceIds.slice(0, 2),
    },
    new Date("2026-12-31T01:10:00Z"),
  );
  assert.ok(!("error" in res));
  assert.equal(res.room.status, "solved");
  const evalRes = evaluateProsecution(visby, res.room);
  assert.equal(evalRes.score, 6);
  assert.equal(evalRes.parts.find((p) => p.id === "window")?.hit, true);
  assert.deepEqual(
    evalRes.parts.filter((p) => p.mandatory).map((p) => p.id).sort(),
    ["culprit", "scene", "weapon"],
  );
});

for (const mystery of CASES) {
  test(`prosecution: ${mystery.id} unified grading, mandatory rules, pick-lists & misspellings`, () => {
    const opts = CASE_PROSECUTION_OPTIONS[mystery.id];
    assert.ok(opts, `missing prosecution options for ${mystery.id}`);

    let trueCulpritId: string | null = null;
    for (const sp of mystery.suspects) {
      const list = opts.motivesBySuspect[sp.id];
      assert.ok((list?.length ?? 0) >= 4, `${mystery.id} suspect ${sp.id} needs >=4 motives`);
      for (const m of list) {
        assert.ok(m.sv.trim().length > 10);
        assert.ok(m.en.trim().length > 10);
      }
      const correctOnes = list.filter((m) => m.correct);
      if (correctOnes.length > 0) {
        assert.equal(correctOnes.length, 1);
        trueCulpritId = sp.id;
      }
    }
    assert.ok(trueCulpritId, `${mystery.id} must have a culprit with a correct motive`);
    const wrongSuspect = mystery.suspects.find((s) => s.id !== trueCulpritId)!;

    assert.ok(opts.weapons.length >= 4 && opts.weapons.some((w) => w.correct));
    assert.ok(opts.scenes.length >= 4 && opts.scenes.some((s) => s.correct));

    const viewSv = getCaseProsecutionOptionsView(mystery.id, "sv")!;
    const viewEn = getCaseProsecutionOptionsView(mystery.id, "en")!;
    assert.equal(viewSv.weapons.length, opts.weapons.length);
    assert.equal(viewEn.weapons.length, opts.weapons.length);

    const correctMotive = opts.motivesBySuspect[trueCulpritId].find((m) => m.correct)!;
    const correctWeapon = opts.weapons.find((w) => w.correct)!;
    const wrongWeapon = opts.weapons.find((w) => !w.correct)!;
    const correctScene = opts.scenes.find((s) => s.correct)!;
    const wrongScene = opts.scenes.find((s) => !s.correct)!;
    const keyEv = mystery.solution.prosecution.evidenceIds.slice(0, 2);
    const goodWindow = mystery.solution.prosecution.window[0];

    // 1. All 6 correct -> passes identically in engine and resolution
    const { room: room1, token: token1 } = activeRoomFor(mystery);
    const pass6 = applyAction(
      room1,
      token1,
      {
        type: "prosecute",
        culprit: trueCulpritId,
        motive: correctMotive.id,
        weapon: correctWeapon.id,
        scene: correctScene.id,
        window: goodWindow,
        evidenceIds: keyEv,
      },
      new Date("2026-12-31T01:15:00Z"),
    );
    assert.ok(!("error" in pass6));
    assert.equal(pass6.room.status, "solved");
    assert.equal(evaluateProsecution(mystery, pass6.room).score, 6);

    // 2. 5/6 with wrong non-mandatory (window) -> STILL passes
    const grade5 = gradeProsecution(mystery, {
      culprit: trueCulpritId,
      motive: correctMotive.id,
      weapon: correctWeapon.id,
      scene: correctScene.id,
      window: "04:00-04:10",
      evidenceIds: keyEv,
    });
    assert.equal(grade5.score, 5);
    assert.equal(grade5.passed, true);

    // 3. Wrong culprit with 5 other points right -> FAILS (mandatory)
    const wrongCulpritGrade = gradeProsecution(mystery, {
      culprit: wrongSuspect.id,
      motive: correctMotive.id,
      weapon: correctWeapon.id,
      scene: correctScene.id,
      window: goodWindow,
      evidenceIds: keyEv,
    });
    assert.equal(wrongCulpritGrade.score, 5);
    assert.equal(wrongCulpritGrade.passed, false);
    assert.ok(wrongCulpritGrade.missingMandatory.includes("culprit"));

    // 4. Wrong weapon with 5 other points right -> FAILS (mandatory)
    const wrongWeaponGrade = gradeProsecution(mystery, {
      culprit: trueCulpritId,
      motive: correctMotive.id,
      weapon: wrongWeapon.id,
      scene: correctScene.id,
      window: goodWindow,
      evidenceIds: keyEv,
    });
    assert.equal(wrongWeaponGrade.score, 5);
    assert.equal(wrongWeaponGrade.passed, false);
    assert.ok(wrongWeaponGrade.missingMandatory.includes("weapon"));

    // 5. Wrong scene with 5 other points right -> FAILS (mandatory)
    const wrongSceneGrade = gradeProsecution(mystery, {
      culprit: trueCulpritId,
      motive: correctMotive.id,
      weapon: correctWeapon.id,
      scene: wrongScene.id,
      window: goodWindow,
      evidenceIds: keyEv,
    });
    assert.equal(wrongSceneGrade.score, 5);
    assert.equal(wrongSceneGrade.passed, false);
    assert.ok(wrongSceneGrade.missingMandatory.includes("scene"));

    // 6. Common misspellings (åäö -> aao, dots in time window) pass
    const stripDiacritics = (s: string) =>
      s.replace(/[åä]/g, "a").replace(/[ÅÄ]/g, "A").replace(/ö/g, "o").replace(/Ö/g, "O");
    const fuzzyGrade = gradeProsecution(mystery, {
      culprit: stripDiacritics(mystery.solution.prosecution.culprit[0]),
      motive: stripDiacritics(mystery.solution.prosecution.motive[0]),
      weapon: stripDiacritics(mystery.solution.prosecution.weapon[0]),
      scene: stripDiacritics(mystery.solution.prosecution.scene[0]),
      window: goodWindow.replace(/:/g, ".").replace(/–/g, "-"),
      evidenceIds: keyEv,
    });
    assert.equal(fuzzyGrade.score, 6);
    assert.equal(fuzzyGrade.passed, true);
  });
}
