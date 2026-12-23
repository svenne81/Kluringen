import assert from "node:assert/strict";
import test from "node:test";
import { grisslehamn } from "../src/cases/grisslehamn";

function caseText(): string {
  return JSON.stringify(grisslehamn);
}

test("Grisslehamn pilot uses färjeläge, marina and a two-hour crossing", () => {
  const text = caseText();
  assert.equal(grisslehamn.title, "Mysteriet vid Grisslehamns färjeläge");
  assert.match(text, /Grisslehamns färjeläge/);
  assert.match(text, /Grisslehamns marina/);
  assert.doesNotMatch(text, /Grisslehamns brygga/);
  assert.doesNotMatch(text, /22:05/);
  assert.match(text, /två timmar/);
  assert.match(text, /00:15/);
  assert.match(text, /23:15/);

  const timetable = grisslehamn.evidence.find((item) => item.id === "tidtabell");
  assert.ok(timetable);
  assert.match(timetable.body, /21:15/);
  assert.match(timetable.body, /två timmar/);
  assert.match(timetable.body, /00:15/);

  const receipt = grisslehamn.evidence.find((item) => item.id === "kvitto");
  assert.ok(receipt?.fragments?.some((fragment) => fragment.body.includes("21:36")));
  assert.ok(receipt?.fragments?.some((fragment) => fragment.body.includes("Grisslehamns färjeläge")));

  assert.match(grisslehamn.solution.brokenAlibi, /21:48/);
  assert.match(grisslehamn.solution.brokenAlibi, /två timmar/);
});
