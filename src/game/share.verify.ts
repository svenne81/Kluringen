import assert from "node:assert/strict";
import { SITE_NAME, SITE_URL } from "../config/site";
import { buildShare, compactWeekLabel, shareProgress } from "./share";
import { emptySave } from "./storage";
import type { DaySave, WeekPack } from "./types";
import { WEEKDAY_IDS } from "./types";
import { week01 } from "./weeks";

const CATCHPHRASE =
  "Veckansfall.se – för dig som gillar små klurigheter till vardagens kafferast eller ett mysterium till helgfrukosten!";

function solvedDay(attempts = 1, onTime = true, usedHint = false): DaySave {
  return { solved: true, attempts, hintUsed: usedHint, usedHint, onTime, failed: false };
}

function failedDay(): DaySave {
  return { solved: false, attempts: 3, hintUsed: false, usedHint: false, onTime: false, failed: true };
}

function shareLines(save: ReturnType<typeof emptySave>, week: WeekPack, streak: number): string[] {
  return buildShare(save, week, streak).split("\n");
}

function assertSpoilerFree(text: string) {
  assert.equal(text.includes("Helgmysteriet:"), false);
  assert.equal(text.includes("Vardagar:"), false);
  assert.equal(text.includes("Olöst"), false);
  assert.equal(text.includes(week01.weekend.culprit), false);
  assert.equal(text.includes(week01.days[0].reveal), false);
  assert.match(text, /👉 https:\/\/veckansfall\.se$/);
  assert.equal(text.includes(CATCHPHRASE), true);
}

assert.equal(compactWeekLabel("Vecka 52"), "v.52");
assert.equal(compactWeekLabel("v.1"), "v.1");
assert.equal(compactWeekLabel("Special"), "Special");

{
  const save = emptySave();
  const text = buildShare(save, week01, 0);
  assert.deepEqual(shareLines(save, week01, 0), [
    "🔎 VECKANS FALL · 2026-V51",
    "⬜⬜⬜⬜⬜ (0/5 ledtrådar)",
    "Samlar ledtrådar till helgens mysterium – hänger du på?",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  save.weeks.v1.days.mon = solvedDay(1, true);
  const text = buildShare(save, week01, 1);
  assert.deepEqual(shareLines(save, week01, 1), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟩⬜⬜⬜⬜ (1/5 ledtråd) · 🔥 1 i rad",
    "Spikad på första försöket – ännu en ledtråd till helgens mysterium!",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assert.equal(text.includes("Helgmysteriet:"), false);
  assert.equal(text.includes("Olöst"), false);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  save.weeks.v1.days.mon = solvedDay(2, true);
  const text = buildShare(save, week01, 0);
  assert.deepEqual(shareLines(save, week01, 0), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟩⬜⬜⬜⬜ (1/5 ledtråd)",
    "Ännu en ledtråd till helgens mysterium! Spåren tätnar.",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  save.weeks.v1.days.mon = solvedDay(1, true, true);
  const text = buildShare(save, week01, 0);
  assert.equal(
    text.includes("Ännu en ledtråd till helgens mysterium! Spåren tätnar."),
    true,
  );
  assert.equal(text.includes("Spikad på första försöket"), false);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  save.weeks.v1.days.mon = solvedDay(1, true);
  save.weeks.v1.days.tue = failedDay();
  const text = buildShare(save, week01, 0);
  assert.deepEqual(shareLines(save, week01, 0), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟩🟥⬜⬜⬜ (1/5 ledtråd)",
    "Fick ge mig på dagens kluring… men spåren lever inför helgens mysterium. Klarar du den?",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  for (const id of WEEKDAY_IDS) save.weeks.v1.days[id] = solvedDay(1, true);
  const text = buildShare(save, week01, 5);
  assert.deepEqual(shareLines(save, week01, 5), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟩🟩🟩🟩🟩 (5/5 ledtrådar) · 🔥 5 i rad · ⭐ Bonusledtråd",
    "Full pott på första försöket – alla fem ledtrådar och bonusledtråden i hamn inför helgens mysterium!",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assert.equal(text.includes("Helgmysteriet:"), false);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  for (const id of WEEKDAY_IDS) save.weeks.v1.days[id] = solvedDay(1, true);
  save.weeks.v1.days.fri = solvedDay(2, true);
  const text = buildShare(save, week01, 0);
  assert.deepEqual(shareLines(save, week01, 0), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟩🟩🟩🟩🟩 (5/5 ledtrådar)",
    "Alla fem ledtrådar i hamn inför helgens mysterium! Spåren tätnar.",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assert.equal(text.includes("Bonusledtråd"), false);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  for (const id of WEEKDAY_IDS) save.weeks.v1.days[id] = solvedDay(1, true);
  save.weeks.v1.weekend.solved = true;
  save.weeks.v1.weekend.attempts = 1;
  const text = buildShare(save, week01, 5);
  assert.deepEqual(shareLines(save, week01, 5), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟩🟩🟩🟩🟩 → ✅ Fallet uppklarat på 1 försök! · 🔥 5 i rad · ⭐ Bonusledtråd",
    "Knäckt på första försöket! Klarar du veckans mysterium?",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  for (const id of WEEKDAY_IDS) save.weeks.v1.days[id] = solvedDay(1, false);
  save.weeks.v1.weekend.solved = true;
  save.weeks.v1.weekend.attempts = 2;
  const text = buildShare(save, week01, 0);
  assert.deepEqual(shareLines(save, week01, 0), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟨🟨🟨🟨🟨 → ✅ Fallet uppklarat på 2 försök!",
    "Mysteriet är uppklarat! Klarar du veckans fall?",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assertSpoilerFree(text);
}

{
  const save = emptySave();
  save.weeks.v1.weekend.attempts = 5;
  save.weeks.v1.weekend.failed = true;
  const text = buildShare(save, week01, 0);
  assert.deepEqual(shareLines(save, week01, 0), [
    "🔎 VECKANS FALL · 2026-V51",
    "⬜⬜⬜⬜⬜ → ❌ Fallet förblev olöst (5 försök)",
    "Veckans fall gick mig förbi… klarar du det?",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assert.equal(text.includes("Fallet förblev olöst"), true);
  assert.equal(text.includes("Helgmysteriet:"), false);
}

{
  const save = emptySave();
  save.weeks.v1.days.mon = solvedDay(1, true);
  save.weeks.v1.weekend.attempts = 2;
  const text = buildShare(save, week01, 3);
  assert.deepEqual(shareLines(save, week01, 3), [
    "🔎 VECKANS FALL · 2026-V51",
    "🟩⬜⬜⬜⬜ → 🔎 Jobbar på helgmysteriet (2 försök) · 🔥 3 i rad",
    "Spåren tätnar – klarar du helgens mysterium?",
    "",
    CATCHPHRASE,
    `👉 ${SITE_URL}`,
  ]);
  assertSpoilerFree(text);
}

{
  const labeled: WeekPack = { ...week01, monday: "2027-01-04" };
  const text = buildShare(emptySave(), labeled, 0);
  assert.equal(text.startsWith("🔎 VECKANS FALL · 2027-V1\n"), true);
}

async function checkShareProgressOmitsUrl() {
  const calls: ShareData[] = [];
  const originalShare = navigator.share;
  Object.defineProperty(navigator, "share", {
    configurable: true,
    writable: true,
    value: async (data: ShareData) => {
      calls.push(data);
    },
  });
  try {
    const text = buildShare(emptySave(), week01, 0);
    const result = await shareProgress(text);
    assert.equal(result, "shared");
    assert.equal(calls.length, 1);
    assert.equal(calls[0]?.title, SITE_NAME);
    assert.equal(calls[0]?.text, text);
    assert.equal("url" in (calls[0] ?? {}), false);
    assert.equal(calls[0]?.url, undefined);
    assert.equal(text.includes(SITE_URL), true);
  } finally {
    Object.defineProperty(navigator, "share", {
      configurable: true,
      writable: true,
      value: originalShare,
    });
  }
}

await checkShareProgressOmitsUrl();
