import { execFile } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { listCases } from "../src/cases/registry";
import { calculateCaseMetrics, caseAudioFingerprint, type StoredCaseMetrics } from "../src/cases/case-metrics";
import { gradeProsecution } from "../src/game/prosecution-grading";

const run = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(readFileSync(root + "src/cases/card-audio-manifest.json", "utf8")) as
  Record<string, { url: string; hash: string }>;

const urls = [...new Set(Object.values(manifest).map((e) => e.url))];
const durations = new Map<string, number>();
let next = 0;
await Promise.all(Array.from({ length: 12 }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    const { stdout } = await run("ffprobe", [
      "-v", "error", "-show_entries", "format=duration",
      "-of", "default=nw=1:nk=1", root + "public" + url.split("?")[0],
    ]);
    const seconds = Number(stdout.trim());
    if (!Number.isFinite(seconds) || seconds <= 0) throw new Error("Ogiltig ljudlängd: " + url);
    durations.set(url, seconds);
  }
}));

const result: Record<string, StoredCaseMetrics> = {};
for (const c of listCases()) {
  const audioSeconds = { sv: 0, en: 0 };
  for (const [key, entry] of Object.entries(manifest)) {
    const [locale, caseId] = key.split(":");
    if (caseId === c.id && (locale === "sv" || locale === "en")) {
      audioSeconds[locale] += durations.get(entry.url)!;
    }
  }
  if (!audioSeconds.sv || !audioSeconds.en) throw new Error("Uppläsning saknas för " + c.id);
  audioSeconds.sv = Math.round(audioSeconds.sv);
  audioSeconds.en = Math.round(audioSeconds.en);
  const grade = gradeProsecution(c, { culprit: "", motive: "", weapon: "", scene: "", window: "", evidenceIds: [] });
  const mandatoryProsecutionItems = grade.checks.filter((check) => check.mandatory).length;
  result[c.id] = {
    ...calculateCaseMetrics(c, audioSeconds, mandatoryProsecutionItems),
    audioSeconds,
    audioFingerprint: caseAudioFingerprint(c.id, manifest),
    mandatoryProsecutionItems,
  };
}

const target = root + "src/cases/case-metrics-data.json";
writeFileSync(target, JSON.stringify(result, null, 2) + "\n");
for (const [id, m] of Object.entries(result)) {
  console.log(id, m.difficulty, m.difficultyScore, `${m.playTimeMin}–${m.playTimeMax}`);
}
