import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import { listCases } from "../src/cases/registry";
import { getCaseTranslation } from "../src/cases/localize";
import { buildTestimonySpeechText } from "../src/game/card-audio";
import {
  getTestimonyVoiceLine,
  getTestimonyVoiceLines,
  getTestimonyVoiceUrl,
  testimonyPlaybackQueue,
  testimonyVoiceKey,
} from "../src/game/testimony-voice";
import voicesJson from "../src/cases/testimony-voices.json";
import type { Locale } from "../src/i18n";

const LOCALES: Locale[] = ["sv", "en"];
const VOICES = (voicesJson as { voices: Record<string, { voiceId: string; voiceName: string }> }).voices;
const MAX_TOTAL_CHARS = 27000;

function expectedHash(model: string, voiceId: string, text: string): string {
  return crypto.createHash("sha256").update(`${model}|${voiceId}|${text}`, "utf8").digest("hex").slice(0, 16);
}

test("every testimony card in all 13 cases has a first-person line in sv and en-US", () => {
  const lines = getTestimonyVoiceLines();
  const expected = new Set<string>();
  for (const mystery of listCases()) {
    for (const testimony of mystery.testimonies) {
      for (const locale of LOCALES) {
        const key = testimonyVoiceKey(locale, mystery.id, testimony.id);
        expected.add(key);
        const line = getTestimonyVoiceLine(locale, mystery.id, testimony.id);
        assert.ok(line, `missing voice line ${key}`);
        assert.ok(line.text.trim().length > 0, `empty voice line ${key}`);
      }
    }
  }
  assert.equal(expected.size, 180, `expected 90 testimonies x 2 locales, got ${expected.size}`);
  const extra = Object.keys(lines).filter((key) => !expected.has(key));
  assert.deepEqual(extra, [], `voice lines without a testimony card: ${extra.join(", ")}`);
});

test("voice lines stay within length and character budget, and hashes match text + voice + model", () => {
  const lines = getTestimonyVoiceLines();
  let total = 0;
  for (const [key, line] of Object.entries(lines)) {
    assert.ok(line.chars === line.text.length, `${key}: chars field ${line.chars} != ${line.text.length}`);
    assert.ok(line.text.length >= 100 && line.text.length <= 175, `${key}: length ${line.text.length} outside 100-175`);
    assert.equal(line.model, "eleven_v3", `${key}: unexpected model ${line.model}`);
    assert.equal(line.hash, expectedHash(line.model, line.voiceId, line.text), `${key}: stale hash`);
    assert.ok(!/\d/.test(line.text), `${key}: line contains digits (times/amounts should not be added)`);
    total += line.text.length;
  }
  assert.ok(total <= MAX_TOTAL_CHARS, `total ${total} characters exceeds budget ${MAX_TOTAL_CHARS}`);
});

test("each person keeps one voice across all their testimonies and both languages", () => {
  const lines = getTestimonyVoiceLines();
  for (const mystery of listCases()) {
    const bySpeaker = new Map<string, Set<string>>();
    for (const testimony of mystery.testimonies) {
      const personKey = `${mystery.id}:${testimony.suspectId}`;
      const mapped = VOICES[personKey];
      assert.ok(mapped, `no voice mapped for ${personKey}`);
      for (const locale of LOCALES) {
        const line = lines[testimonyVoiceKey(locale, mystery.id, testimony.id)];
        assert.equal(line.speaker, testimony.suspectId, `${locale}:${mystery.id}:${testimony.id} speaker mismatch`);
        assert.equal(line.voiceId, mapped.voiceId, `${personKey} uses a voice other than the mapping`);
        const set = bySpeaker.get(testimony.suspectId) ?? new Set<string>();
        set.add(line.voiceId);
        bySpeaker.set(testimony.suspectId, set);
      }
    }
    for (const [speaker, set] of bySpeaker) {
      assert.equal(set.size, 1, `${mystery.id}:${speaker} has ${set.size} different voices`);
    }
    const used = [...bySpeaker.values()].map((set) => [...set][0]);
    assert.equal(new Set(used).size, used.length, `${mystery.id}: two people share a voice`);
  }
});

test("voice lines introduce no proper names that are missing from the card text", () => {
  // Namn = ord som står med stor bokstav någonstans mitt i en mening i fallens vittnesmål.
  const pronouns = new Set("Jag I Han Hon Den Det Vi Ni De He She They We You It Här Here Men But Och And Ja Yes Nej No".split(" "));
  const names = new Set<string>();
  const cardText = new Map<string, string>();
  for (const mystery of listCases()) {
    const tr = getCaseTranslation(mystery.id, "en");
    for (const testimony of mystery.testimonies) {
      const teTr = tr?.testimonies?.[testimony.id];
      cardText.set(`sv:${mystery.id}:testimony:${testimony.id}`, buildTestimonySpeechText(testimony.title, testimony.body));
      cardText.set(`en:${mystery.id}:testimony:${testimony.id}`, buildTestimonySpeechText(teTr?.title ?? testimony.title, teTr?.body ?? testimony.body));
    }
  }
  for (const text of cardText.values()) {
    for (const sentence of text.split(/(?<=[.!?"”])\s+/)) {
      const words = sentence.split(/\s+/).slice(1);
      for (const raw of words) {
        const w = raw.replace(/^[^\p{L}]+|[^\p{L}-]+$/gu, "");
        if (/^[A-ZÅÄÖ][\p{Ll}-]+$/u.test(w) && !pronouns.has(w)) names.add(w);
      }
    }
  }
  assert.ok(names.size > 50, `expected a name list, got ${names.size}`);
  for (const [key, line] of Object.entries(getTestimonyVoiceLines())) {
    const card = cardText.get(key) ?? "";
    const used = (line.text.match(/\p{L}[\p{L}-]*/gu) ?? []).filter((w) => names.has(w));
    const bad = used.filter((w) => !card.includes(w));
    assert.deepEqual(bad, [], `${key} has names not on the card: ${bad.join(", ")}`);
  }
});

test("playback queue puts the witness line before the card narration, and falls back when no line audio exists", () => {
  assert.deepEqual(testimonyPlaybackQueue("/voice.mp3", "/card.mp3"), ["/voice.mp3", "/card.mp3"]);
  assert.deepEqual(testimonyPlaybackQueue(null, "/card.mp3"), ["/card.mp3"]);
  assert.deepEqual(testimonyPlaybackQueue("/voice.mp3", null), ["/voice.mp3"]);
  // No generated line audio yet: every card plays exactly as before.
  for (const mystery of listCases()) {
    for (const testimony of mystery.testimonies) {
      for (const locale of LOCALES) {
        const url = getTestimonyVoiceUrl(locale, mystery.id, testimony.id);
        if (url) {
          const line = getTestimonyVoiceLine(locale, mystery.id, testimony.id);
          assert.equal(url, line?.url);
        }
      }
    }
  }
});
