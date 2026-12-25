import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { en } from "../src/i18n/en";
import { sv, type TranslationKey } from "../src/i18n/sv";
import {
  AUDIO_SAMPLES,
  HOW_IT_WORKS_PATHS,
  isHowItWorksPath,
  resolveAppRoute,
} from "../src/lib/how-it-works";

const PUBLIC_DIR = path.resolve(import.meta.dirname, "../public");

describe("How It Works (/sa-funkar-det) routing, i18n & audio samples", () => {
  it("routes /sa-funkar-det and /how-it-works (with or without trailing slash or query)", () => {
    for (const p of HOW_IT_WORKS_PATHS) {
      assert.equal(isHowItWorksPath(p), true);
      assert.equal(isHowItWorksPath(`${p}/`), true);
      assert.equal(isHowItWorksPath(`${p}?utm=test`), true);
      assert.equal(resolveAppRoute(p), "how-it-works");
      assert.equal(resolveAppRoute(`${p}/`), "how-it-works");
    }
    assert.equal(resolveAppRoute("/"), "phone");
    assert.equal(resolveAppRoute("/admin"), "admin");
    assert.equal(resolveAppRoute("/tack"), "tack");
    assert.equal(resolveAppRoute("/presentkort"), "presentkort");
  });

  it("has 100% i18n key parity between sv and en including all how.* keys", () => {
    const svKeys = Object.keys(sv).sort();
    const enKeys = Object.keys(en).sort();
    assert.deepEqual(enKeys, svKeys);

    const howKeys = svKeys.filter((k) => k.startsWith("how.")) as TranslationKey[];
    assert.ok(howKeys.length >= 30, `Expected at least 30 how.* keys, got ${howKeys.length}`);
    for (const key of howKeys) {
      assert.ok(sv[key].trim().length > 0, `Empty sv translation for ${key}`);
      assert.ok(en[key].trim().length > 0, `Empty en translation for ${key}`);
    }
  });

  it("references existing audio MP3s and photos on disk for every audio sample", () => {
    assert.ok(AUDIO_SAMPLES.length >= 2);
    for (const sample of AUDIO_SAMPLES) {
      const audioAbs = path.join(PUBLIC_DIR, sample.audioSrc.replace(/^\//, ""));
      const photoAbs = path.join(PUBLIC_DIR, sample.photoSrc.replace(/^\//, ""));
      assert.ok(fs.existsSync(audioAbs), `Missing audio sample on disk: ${sample.audioSrc}`);
      assert.ok(fs.statSync(audioAbs).size > 10_000, `Audio sample too small: ${sample.audioSrc}`);
      assert.ok(fs.existsSync(photoAbs), `Missing sample photo on disk: ${sample.photoSrc}`);
      assert.ok(sv[sample.titleKey], `Missing sv title key: ${sample.titleKey}`);
      assert.ok(en[sample.titleKey], `Missing en title key: ${sample.titleKey}`);
    }
  });
});
