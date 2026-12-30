import test from "node:test";
import assert from "node:assert/strict";
import { getCasesMap } from "../src/cases/index";
import { getLocalizedCase } from "../src/cases/localize";
import { buildDebriefTimeline, introVideoCandidates, resolutionVideoCandidates } from "../src/game/resolution";

test("genomgångens tidslinje finns för alla 13 fall på svenska och engelska", () => {
  const cases = Object.values(getCasesMap());
  assert.equal(cases.length, 13);
  for (const c of cases) {
    const sv = buildDebriefTimeline(c.solution.reveal);
    const en = buildDebriefTimeline(getLocalizedCase(c.id, "en").solution.reveal);
    assert.equal(sv.length, c.solution.reveal.length, c.id);
    assert.equal(en.length, sv.length, c.id);
    assert.ok(sv.some((row) => row.time), c.id + " saknar klockslag");
    assert.ok(resolutionVideoCandidates(c).length >= 2, c.id);
    assert.ok(introVideoCandidates(c).some((u) => u.includes("/video/")), c.id);
  }
});

test("tidslinjen sorteras efter klockslag och lägger rader utan tid först", () => {
  const rows = buildDebriefTimeline(["Senare kl. 21:40 hände något.", "Bakgrund utan tid.", "Tidigare 20:55 hände något."]);
  assert.deepEqual(rows.map((r) => r.time), [null, "20:55", "21:40"]);
});
