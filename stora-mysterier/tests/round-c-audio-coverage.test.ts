import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { buildAllAudioJobs } from "../scripts/export-audio-jobs";
import { getCardAudioManifest } from "../src/game/card-audio";

const ALLOWED_FREE_VOICES = new Set([
  "sv-SE-SofieNeural",
  "sv-SE-MattiasNeural",
  "en-US-JennyNeural",
  "en-US-GuyNeural",
]);

test("all 13 cases in sv and en-US have complete, non-stale read-aloud audio for every text card", () => {
  const publicDir = path.resolve(process.cwd(), "public");
  const manifest = getCardAudioManifest();
  const jobs = buildAllAudioJobs(publicDir);

  assert.ok(jobs.length >= 1200, `expected >= 1200 audio entries across 13 cases x 2 locales, got ${jobs.length}`);

  const missingManifest: string[] = [];
  const staleHashes: string[] = [];
  const missingFiles: string[] = [];
  const badVoices: string[] = [];

  for (const job of jobs) {
    if (!ALLOWED_FREE_VOICES.has(job.voice)) {
      badVoices.push(`${job.key}: ${job.voice}`);
    }
    const entry = manifest[job.key];
    if (!entry) {
      missingManifest.push(job.key);
      continue;
    }
    if (!ALLOWED_FREE_VOICES.has(entry.voice)) {
      badVoices.push(`${job.key}: manifest voice ${entry.voice}`);
    }
    if (entry.hash !== job.hash) {
      staleHashes.push(`${job.key} (manifest=${entry.hash} current=${job.hash})`);
    }
    if (!fs.existsSync(job.outPath) || fs.statSync(job.outPath).size < 1000) {
      missingFiles.push(`${job.key} -> ${job.url}`);
    }
  }

  assert.deepEqual(badVoices, [], `Disallowed TTS voices: ${badVoices.slice(0, 10).join(", ")}`);
  assert.deepEqual(missingManifest, [], `Missing from audio manifest (${missingManifest.length}): ${missingManifest.slice(0, 10).join(", ")}`);
  assert.deepEqual(staleHashes, [], `Stale audio detected (${staleHashes.length}): ${staleHashes.slice(0, 10).join(", ")}`);
  assert.deepEqual(missingFiles, [], `Missing or empty audio files (${missingFiles.length}): ${missingFiles.slice(0, 10).join(", ")}`);
});
