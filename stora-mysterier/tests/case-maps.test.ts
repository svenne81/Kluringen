import assert from "node:assert/strict";
import test from "node:test";
import { listCases } from "../src/cases/index";
import { buildVisibleCaseMap, CASE_MAPS, getCaseMap } from "../src/cases/maps";
import { analyzeClockTimeline, parseClockMinutes } from "../src/components/CaseMapTimeline";
import { applyAction, createLobbyRoom, joinRoom } from "../src/game/engine";
import { buildView } from "../src/game/view";
import { en } from "../src/i18n/en";
import { sv } from "../src/i18n/sv";

test("all 13 cases have valid, well-bounded, reference-checked CaseMapSpec entries", () => {
  const cases = listCases();
  assert.equal(cases.length, 13, "Expected all 13 cases in registry");

  for (const mystery of cases) {
    const spec = mystery.map ?? getCaseMap(mystery.id);
    assert.ok(spec, `Missing CaseMapSpec for case "${mystery.id}"`);
    assert.ok(spec.regionLabel.trim().length > 0, `Empty regionLabel in "${mystery.id}"`);
    assert.ok(spec.waterPaths.length > 0, `Missing waterPaths in "${mystery.id}"`);
    assert.ok(spec.locations.length >= 4, `Too few map locations in "${mystery.id}"`);

    const evidenceIds = new Set(mystery.evidence.map((e) => e.id));
    const locationIds = new Set<string>();
    let hasCrimePin = false;

    for (const loc of spec.locations) {
      assert.ok(!locationIds.has(loc.id), `Duplicate location id "${loc.id}" in "${mystery.id}"`);
      locationIds.add(loc.id);
      assert.ok(loc.x >= 0 && loc.x <= 1000, `x out of bounds for "${loc.id}" in "${mystery.id}": ${loc.x}`);
      assert.ok(loc.y >= 0 && loc.y <= 560, `y out of bounds for "${loc.id}" in "${mystery.id}": ${loc.y}`);
      if (loc.kind === "crime") hasCrimePin = true;

      for (const evId of loc.unlockEvidenceIds ?? []) {
        assert.ok(
          evidenceIds.has(evId),
          `Broken unlockEvidenceId "${evId}" on location "${loc.id}" in "${mystery.id}"`,
        );
      }
    }
    assert.ok(hasCrimePin, `No crime pin in "${mystery.id}"`);

    const routeIds = new Set<string>();
    for (const route of spec.routes) {
      assert.ok(!routeIds.has(route.id), `Duplicate route id "${route.id}" in "${mystery.id}"`);
      routeIds.add(route.id);
      assert.ok(locationIds.has(route.from), `Route "${route.id}" from="${route.from}" not found in "${mystery.id}"`);
      assert.ok(locationIds.has(route.to), `Route "${route.id}" to="${route.to}" not found in "${mystery.id}"`);
      assert.notEqual(route.from, route.to, `Self-loop route "${route.id}" in "${mystery.id}"`);
      assert.ok(route.distanceLabel.trim().length > 0);
      assert.ok(route.timeLabel.trim().length > 0);

      for (const evId of route.unlockEvidenceIds ?? []) {
        assert.ok(
          evidenceIds.has(evId),
          `Broken unlockEvidenceId "${evId}" on route "${route.id}" in "${mystery.id}"`,
        );
      }
    }
  }

  // Ensure no orphan keys in CASE_MAPS
  const caseIdSet = new Set(cases.map((c) => c.id));
  for (const mapKey of Object.keys(CASE_MAPS)) {
    assert.ok(caseIdSet.has(mapKey), `Orphan map key "${mapKey}" in CASE_MAPS`);
  }
});

test("buildVisibleCaseMap hides locked pins and routes until evidence is unlocked (zero spoilers)", () => {
  const spec = getCaseMap("grisslehamn-pilot");
  assert.ok(spec);

  const initial = buildVisibleCaseMap(spec, [], false);
  assert.ok(initial.locations.some((l) => l.id === "sodra-piren"));
  assert.ok(!initial.locations.some((l) => l.id === "mast-hamn"), "Mast pin must stay hidden before telefonlista");
  assert.ok(!initial.locations.some((l) => l.id === "marinan-b14"), "Hideout pin must stay hidden before kajplatser/foto");
  assert.ok(initial.hiddenLocationsCount > 0);

  const afterMast = buildVisibleCaseMap(spec, ["telefonlista"], false);
  assert.ok(afterMast.locations.some((l) => l.id === "mast-hamn"), "Mast pin should light up after telefonlista");

  const revealed = buildVisibleCaseMap(spec, [], true);
  assert.equal(revealed.locations.length, spec.locations.length);
  assert.equal(revealed.routes.length, spec.routes.length);
  assert.equal(revealed.hiddenLocationsCount, 0);
});

test("engine supports setTvView('karta') and buildView includes spoiler-safe map", () => {
  const now = new Date("2026-12-25T18:00:00.000Z");
  const room0 = createLobbyRoom({ id: "r-map", code: "MAP-TEST", caseId: "grisslehamn-pilot", now });
  const joined = joinRoom(room0, { name: "Sven", now });
  assert.ok(!("error" in joined));
  const started = applyAction(joined.room, joined.slot.token, { type: "start" }, now);
  assert.ok(!("error" in started));
  const switched = applyAction(started.room, joined.slot.token, { type: "setTvView", view: "karta" }, now);
  assert.ok(!("error" in switched));
  const room = switched.room;
  assert.equal(room.tv.view, "karta");

  const tvView = buildView(room, { kind: "tv", token: "tv-tok" }, now);
  assert.equal(tvView.tv.view, "karta");
  assert.ok(tvView.map, "RoomView must include map");
  assert.ok(tvView.map.locations.some((l) => l.kind === "crime"));
  assert.ok(!tvView.map.locations.some((l) => l.id === "mast-hamn"), "Stage 3 mast must not leak in stage 1");
});

test("analyzeClockTimeline parses HH:MM, handles midnight wraparound, and flags alibi overlaps", () => {
  assert.equal(parseClockMinutes("21:42"), 21 * 60 + 42);
  assert.equal(parseClockMinutes("12 sep"), null);

  const analysis = analyzeClockTimeline([
    { id: "p1", time: "12 sep", title: "Överföring", detail: "18 500 kr", unverified: false, sourceLabel: null, addedBy: null },
    { id: "e1", time: "21:41", title: "Ingrids mobil vid hamnen", detail: "Mastlogg", unverified: false, sourceLabel: null, addedBy: null },
    { id: "e2", time: "21:42", title: "Eriks klocka stannar", detail: "Obduktion", unverified: false, sourceLabel: null, addedBy: null },
    { id: "e3", time: "23:01", title: "Hamnkamera", detail: "Sigtuna hamn", unverified: false, sourceLabel: null, addedBy: null },
    { id: "e4", time: "01:15", title: "Husrannsakan", detail: "Båtskjul #09", unverified: false, sourceLabel: null, addedBy: null },
  ]);

  assert.equal(analysis.priorEvents.length, 1);
  assert.equal(analysis.clockPoints.length, 4);
  assert.equal(analysis.conflictClusterCount, 1, "21:41 and 21:42 should form one conflict cluster");
  assert.equal(analysis.clockPoints[0]!.hasConflict, true);
  assert.equal(analysis.clockPoints[1]!.hasConflict, true);
  assert.equal(analysis.clockPoints[2]!.hasConflict, false);
  // Post-midnight 01:15 must sort AFTER 23:01
  assert.equal(analysis.clockPoints[3]!.id, "e4");
  assert.ok(analysis.clockPoints[3]!.minutes > analysis.clockPoints[2]!.minutes);
});

test("i18n sv and en dictionaries contain all new map.* and tv.* keys", () => {
  const svKeys = Object.keys(sv).filter((k) => k.startsWith("map.") || k.startsWith("tv."));
  assert.ok(svKeys.length >= 25);
  for (const key of svKeys) {
    const svVal = sv[key as keyof typeof sv];
    const enVal = en[key as keyof typeof en];
    assert.ok(typeof svVal === "string" && svVal.trim().length > 0, `Missing sv key ${key}`);
    assert.ok(typeof enVal === "string" && enVal.trim().length > 0, `Missing en key ${key}`);
  }
});
