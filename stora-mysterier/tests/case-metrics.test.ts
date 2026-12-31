import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import metricsJson from "../src/cases/case-metrics-data.json";
import manifest from "../src/cases/card-audio-manifest.json";
import {
  DEMO_CASE_ID,
  caseToCatalogItem,
  getCaseMetrics,
  getPublishedPlayTimeRange,
  listCases,
  listPublishedCatalog,
} from "../src/cases/registry";
import {
  calculateCaseMetrics,
  caseAudioFingerprint,
  formatDifficulty,
  formatPlayTime,
  type StoredCaseMetrics,
} from "../src/cases/case-metrics";
import { getLocalizedCatalog } from "../src/cases/localize";
import { gradeProsecution } from "../src/game/prosecution-grading";
import { CaseMetricsInfo } from "../src/components/CaseMetricsInfo";
import { getCatalogResponse } from "../src/server/checkout";

const expectedIds = [
  "grisslehamn-pilot", "siljan-langbryggan", "visby-ringmur", "smakprov-vaxholm",
  "marstrand-fastning", "abisko-fjallstation", "kalmar-slottssund", "are-kabinbana",
  "ystad-sandskog", "hoga-kusten-bron", "orebro-slott", "karlskrona-orlogsstad",
  "sigtuna-malaren",
];
const stored = metricsJson as Record<string, StoredCaseMetrics>;

test("every case has difficulty and estimated play time calculated from its content", () => {
  const cases = listCases();
  for (const id of expectedIds) assert.ok(cases.some((c) => c.id === id), id);
  assert.deepEqual(Object.keys(stored).sort(), cases.map((c) => c.id).sort());

  for (const c of cases) {
    const m = stored[c.id];
    assert.ok(m, c.id);
    assert.ok(["easy", "medium", "hard"].includes(m.difficulty), c.id);
    assert.ok(Number.isInteger(m.playTimeMin) && m.playTimeMin > 0, c.id);
    assert.ok(Number.isInteger(m.playTimeMax) && m.playTimeMax > m.playTimeMin, c.id);
    assert.ok(m.audioSeconds.sv > 0 && m.audioSeconds.en > 0, c.id);
    assert.equal(
      m.audioFingerprint,
      caseAudioFingerprint(c.id, manifest),
      c.id + ": ljud ändrat, kör npx tsx scripts/generate-case-metrics.ts",
    );

    const grade = gradeProsecution(c, {
      culprit: "", motive: "", weapon: "", scene: "", window: "", evidenceIds: [],
    });
    const mandatory = grade.checks.filter((check) => check.mandatory).length;
    assert.equal(m.mandatoryProsecutionItems, mandatory, c.id);
    const calculated = calculateCaseMetrics(c, m.audioSeconds, mandatory);
    assert.deepEqual(getCaseMetrics(c.id), calculated, c.id + ": beräkna om värdena");

    const item = caseToCatalogItem(c);
    assert.deepEqual(item.metrics, calculated, c.id);
    assert.equal(item.durationLabel, formatPlayTime(calculated, "sv"), c.id);
  }
});

test("tasting case is easy and shorter than every full case", () => {
  const demo = getCaseMetrics(DEMO_CASE_ID)!;
  assert.equal(demo.difficulty, "easy");
  for (const item of listPublishedCatalog()) {
    assert.ok(item.metrics, item.id);
    assert.ok(demo.playTimeMax < item.metrics.playTimeMin, item.id);
  }
  const range = getPublishedPlayTimeRange()!;
  for (const item of listPublishedCatalog()) {
    assert.ok(item.metrics!.playTimeMin >= range.playTimeMin);
    assert.ok(item.metrics!.playTimeMax <= range.playTimeMax);
  }
});

test("difficulty and play time are available in Swedish and English catalog and UI", () => {
  const response = getCatalogResponse({} as Parameters<typeof getCatalogResponse>[0]);
  assert.deepEqual(
    response.cases.map((c) => [c.id, c.metrics]),
    listPublishedCatalog().map((c) => [c.id, c.metrics]),
  );
  for (const locale of ["sv", "en"] as const) {
    const catalog = getLocalizedCatalog(locale);
    assert.equal(catalog.length, listPublishedCatalog().length);
    const entries = [
      ...catalog.map((c) => ({ id: c.id, metrics: c.metrics })),
      { id: DEMO_CASE_ID, metrics: getCaseMetrics(DEMO_CASE_ID) },
    ];
    for (const c of catalog) {
      assert.equal(c.durationLabel, formatPlayTime(c.metrics!, locale), c.id);
    }
    for (const entry of entries) {
      assert.ok(entry.metrics, entry.id);
      const m = entry.metrics;
      for (const detailed of [false, true]) {
        const html = renderToStaticMarkup(createElement(CaseMetricsInfo, {
          metrics: m, locale, testId: "metrics", detailed,
        }));
        assert.ok(html.includes(formatDifficulty(m.difficulty, locale)), entry.id);
        assert.ok(html.includes(locale === "en" ? "approx." : "ca "), entry.id);
        assert.ok(html.includes(m.playTimeMin + "–" + m.playTimeMax + " min"), entry.id);
        assert.ok(html.includes(locale === "en" ? "Difficulty" : "Svårighet"), entry.id);
      }
    }
  }
  assert.equal(formatDifficulty("easy", "sv"), "Lätt");
  assert.equal(formatDifficulty("medium", "sv"), "Medel");
  assert.equal(formatDifficulty("hard", "sv"), "Svår");
  assert.equal(formatDifficulty("easy", "en"), "Easy");
  assert.equal(formatDifficulty("medium", "en"), "Medium");
  assert.equal(formatDifficulty("hard", "en"), "Hard");
});
