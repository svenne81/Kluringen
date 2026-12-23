import assert from "node:assert/strict";
import test from "node:test";
import { grisslehamn } from "../src/cases/grisslehamn";
import { answersMatch } from "../src/game/normalize";

function caseText(): string {
  return JSON.stringify(grisslehamn);
}

test("Grisslehamn case uses real geography, fictional names and consistent travel times", () => {
  const text = caseText();
  assert.equal(grisslehamn.title, "Mysteriet vid Grisslehamns färjeläge");
  assert.equal(grisslehamn.suspects.length, 5);
  assert.ok(grisslehamn.evidence.length >= 18 && grisslehamn.evidence.length <= 22);
  assert.ok(grisslehamn.stages.length >= 4 && grisslehamn.stages.length <= 5);
  assert.match(text, /Grisslehamns färjeläge/);
  assert.match(text, /Grisslehamns marina/);
  assert.match(text, /södra pir/);
  assert.match(text, /M\/S Väddöfjord/);
  assert.match(text, /Roslagens Rederi AB/);
  assert.match(text, /Väddö Varv & Marina/);
  assert.match(text, /Roslagen Kustutveckling AB/);
  assert.match(text, /Galleri Norrtälje Kaj/);
  assert.match(text, /två timmar/);
  assert.match(text, /00:15/);
  assert.match(text, /23:15/);
  assert.match(text, /45 minuter/);
  assert.match(text, /15 minuter/);
  assert.match(text, /påhittade/);
  assert.doesNotMatch(text, /Grisslehamns brygga/);
  assert.doesNotMatch(text, /M\/S Roslagen/);
  assert.doesNotMatch(text, /Destination Gotland|Viking Line|Tallink|Silja/);

  const timetable = grisslehamn.evidence.find((item) => item.id === "tidtabell");
  assert.ok(timetable);
  assert.match(timetable.body, /21:15/);
  assert.match(timetable.body, /två timmar/);

  const receipt = grisslehamn.evidence.find((item) => item.id === "kvitto");
  assert.ok(receipt?.fragments?.some((fragment) => fragment.body.includes("21:36")));

  const sms = grisslehamn.evidence.find((item) => item.id === "sms");
  assert.ok(sms?.smsThread && sms.smsThread.length >= 4);

  assert.equal(grisslehamn.solution.culpritName, "Ingrid Holm");
  assert.match(grisslehamn.solution.summary, /21:42/);

  for (const suspect of grisslehamn.suspects) {
    assert.equal(suspect.testimonyAudio.url, `/audio/testimonies/${suspect.id}.mp3`);
    assert.ok(suspect.testimonyAudio.durationHint);
    assert.ok(suspect.testimonyAudio.transcript.length > 80);
    assert.ok(suspect.testimonyAudio.voiceDirection.length > 40);
  }
});

test("typed deduction answers accept forgiving Swedish spelling", () => {
  assert.equal(answersMatch("21.42", ["21:42"]), true);
  assert.equal(answersMatch("B 14", ["B-14"]), true);
  assert.equal(answersMatch("18 500 kr", ["18500"]), true);
  assert.equal(answersMatch("seo 418", ["SE-Ö 418"]), true);
});
