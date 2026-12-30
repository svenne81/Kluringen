import assert from "node:assert/strict";
import { parseChallengeSearch } from "./challenge";
import { isoWeekLabel } from "./isoWeek";
import { weekLabel } from "./scoreboard";
import { WEEKS } from "./weeks";

assert.deepEqual(
  WEEKS.slice(0, 4).map((week) => [week.id, week.label, week.season]),
  [
    ["v1", "2026-V51", "2026-V51"],
    ["v2", "2026-V52", "2026-V52"],
    ["v3", "2026-V53", "2026-V53"],
    ["v4", "2027-V1", "2027-V1"],
  ],
);
assert.equal(isoWeekLabel("2027-01-04", "en"), "2027-W1");
assert.equal(isoWeekLabel("2027-01-03"), "2026-V53");
assert.equal(isoWeekLabel("2024-12-30"), "2025-V1");
assert.equal(isoWeekLabel("2021-01-03"), "2020-V53");
assert.equal(isoWeekLabel("2027-12-31"), "2027-V52");

for (const week of WEEKS) {
  const [year, month, day] = week.monday.split("-").map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  assert.equal(week.label, isoWeekLabel(d.toISOString().slice(0, 10)));
  assert.equal(weekLabel(week.id), week.season);
  assert.equal(parseChallengeSearch("?utmaning=" + week.id + "-mon&f=1")?.weekId, week.id);
}
assert.equal(WEEKS[16].season, "2027-V14 · Vårspecial");
console.log("ISO-veckor och äldre utmaningslänkar är OK.");
