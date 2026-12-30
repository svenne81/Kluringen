import test from "node:test";
import assert from "node:assert/strict";
import { CASE_MOTIVE_SYNONYMS, CASE_TIME_WINDOWS, extractClockTimes, motiveMatches, timeWindowMatches } from "../src/game/prosecution-grading";
import { listCases } from "../src/cases/index";

const ids = (listCases() as { id: string }[]).map((c) => c.id);

test("alla 13 fall har tidsfönster och motivsynonymer", () => {
  assert.equal(ids.length, 13);
  for (const id of ids) {
    assert.ok(CASE_TIME_WINDOWS[id], id);
    assert.ok((CASE_MOTIVE_SYNONYMS[id] ?? []).length >= 5, id);
  }
});

test("klockslag tolkas ur fri text", () => {
  assert.ok(extractClockTimes("21:38").includes(21 * 60 + 38));
  assert.ok(extractClockTimes("21.38").includes(21 * 60 + 38));
  assert.ok(extractClockTimes("2138").includes(21 * 60 + 38));
  assert.ok(extractClockTimes("9:38 pm").includes(21 * 60 + 38));
  assert.ok(extractClockTimes("runt halv tio").includes(21 * 60 + 30));
});

test("tidsfönster: tid inom fönstret, intervall som överlappar och tolerans", () => {
  assert.equal(timeWindowMatches("siljan-langbryggan", "21:40"), true);
  assert.equal(timeWindowMatches("siljan-langbryggan", "ca 21.38"), true);
  assert.equal(timeWindowMatches("siljan-langbryggan", "9:38 pm"), true);
  assert.equal(timeWindowMatches("siljan-langbryggan", "21:32"), true); // 3 min tolerans
  assert.equal(timeWindowMatches("siljan-langbryggan", "21:30–21:50"), true);
  assert.equal(timeWindowMatches("siljan-langbryggan", "mellan 21:36 och 21:44"), true);
  assert.equal(timeWindowMatches("siljan-langbryggan", "22:30"), false);
  assert.equal(timeWindowMatches("siljan-langbryggan", "20:00-20:30"), false);
  assert.equal(timeWindowMatches("siljan-langbryggan", "på kvällen"), null);
});

test("tidsfönster fungerar för varje fall med fönstrets mitt", () => {
  for (const id of ids) {
    const spec = CASE_TIME_WINDOWS[id];
    const mid = Math.round((spec.start + spec.end) / 2);
    const text = String(Math.floor(mid / 60)).padStart(2, "0") + ":" + String(mid % 60).padStart(2, "0");
    assert.equal(timeWindowMatches(id, text), true, id + " " + text);
    const far = spec.end + 60;
    const farText = String(Math.floor(far / 60) % 24).padStart(2, "0") + ":" + String(far % 60).padStart(2, "0");
    assert.equal(timeWindowMatches(id, farText), false, id + " " + farText);
  }
});

test("motiv: synonymer och böjningar godkänns, orelaterade svar underkänns", () => {
  assert.equal(motiveMatches("siljan-langbryggan", "Hon hade bytt ut målningen mot en förfalskad kopia", ["k-42", "förfalskning"]), true);
  assert.equal(motiveMatches("siljan-langbryggan", "to hide the forgery of the painting", ["forgery"]), true);
  assert.equal(motiveMatches("ystad-sandskog", "han förskingrade klientmedel", ["förskingr"]), true);
  assert.equal(motiveMatches("grisslehamn-pilot", "mutor för kajplatsen", ["18500"]), true);
  assert.equal(motiveMatches("siljan-langbryggan", "svartsjuka", ["k-42", "förfalskning"]), false);
  assert.equal(motiveMatches("siljan-langbryggan", "", ["k-42"]), false);
});
