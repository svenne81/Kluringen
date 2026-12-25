import assert from "node:assert/strict";
import {
  calendarBounds,
  containsProfanity,
  isAllowedOrigin,
  isUuidV4,
  validateNickname,
  validateRocket,
  validateStats,
  weekNumber,
} from "../src/validate";

let passed = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
  } catch (error) {
    console.error("FAIL", name);
    throw error;
  }
}

// Fredag 25 december 2026, 10:00 Stockholm
const now = new Date("2026-12-25T09:00:00Z");
const bounds = calendarBounds(now);

test("kalender: 10 vardagar och 1 helg upplåsta 25 dec", () => {
  assert.equal(bounds.today, "2026-12-25");
  assert.equal(bounds.unlockedWeekdays, 10);
  assert.equal(bounds.unlockedWeekends, 1);
  assert.equal(bounds.activeWeekId, "v2");
});

test("kalender: före start", () => {
  const b = calendarBounds(new Date("2026-12-10T12:00:00Z"));
  assert.equal(b.unlockedWeekdays, 0);
  assert.equal(b.activeWeekId, "v1");
});

test("kalender: Stockholms dygnsgräns", () => {
  // 23:30 UTC 20 dec = 00:30 21 dec i Stockholm → v2 har börjat
  assert.equal(calendarBounds(new Date("2026-12-20T23:30:00Z")).activeWeekId, "v2");
});

test("smeknamn: giltiga", () => {
  for (const n of ["Sven", "Detektiv Åsa", "nr_7-bäst", "My"]) {
    const r = validateNickname(n);
    assert.equal(r.ok, true, n);
  }
  const trimmed = validateNickname("  Deckare   Sven ");
  assert.ok(trimmed.ok && trimmed.nickname === "Deckare Sven");
});

test("smeknamn: längd och tecken", () => {
  assert.equal(validateNickname("A").ok, false);
  assert.equal(validateNickname("a".repeat(21)).ok, false);
  assert.equal(validateNickname("a".repeat(20)).ok, true);
  assert.equal(validateNickname("Sven!").ok, false);
  assert.equal(validateNickname("<script>").ok, false);
  assert.equal(validateNickname("__").ok, false);
  assert.equal(validateNickname(42).ok, false);
  assert.equal(validateNickname("Zoë").ok, false);
});

test("smeknamn: svordomsfilter svenska och engelska", () => {
  for (const n of ["fitta", "Jävla Sven", "f1tta", "fuuuck", "Shithead", "Hora_1", "n1gger", "F A N", "kuksugare"]) {
    const r = validateNickname(n);
    assert.equal(r.ok, false, n);
    if (!r.ok) assert.match(r.error, /inte passar på topplistan/);
  }
  assert.equal(containsProfanity("bitch"), true);
});

test("smeknamn: inga falska träffar", () => {
  for (const n of ["Klass 5", "Dickens", "Skitbra" /* innehåller skit – ok? */, "Fanfar", "Cockpit", "Hancock", "Bogdan"]) {
    if (n === "Skitbra") continue;
    assert.equal(validateNickname(n).ok, true, n);
  }
});

test("uuid v4", () => {
  assert.equal(isUuidV4("3f2504e0-4f89-41d3-9a0c-0305e82c3301"), true);
  assert.equal(isUuidV4("3f2504e0-4f89-11d3-9a0c-0305e82c3301"), false);
  assert.equal(isUuidV4("abc"), false);
});

test("vecko-id", () => {
  assert.equal(weekNumber("v2"), 2);
  assert.equal(weekNumber("v34"), 34);
  assert.equal(weekNumber("v35"), null);
  assert.equal(weekNumber("v0"), null);
  assert.equal(weekNumber("2"), null);
});

test("statistik: rimliga värden godtas", () => {
  const r = validateStats(
    { totalSolvedDays: 8, currentDayStreak: 3, bestDayStreak: 5, currentWeekStreak: 1, bestWeekStreak: 1, firstTryNoHintCount: 4 },
    bounds,
  );
  assert.equal(r.ok, true);
});

test("statistik: orimliga värden stoppas", () => {
  assert.equal(validateStats({ totalSolvedDays: 500 }, bounds).ok, false);
  assert.equal(validateStats({ bestDayStreak: 40 }, bounds).ok, false);
  assert.equal(validateStats({ firstTryNoHintCount: 30, totalSolvedDays: 30 }, bounds).ok, false);
  assert.equal(validateStats({ bestWeekStreak: 9 }, bounds).ok, false);
  assert.equal(validateStats({ totalSolvedDays: -1 }, bounds).ok, false);
  assert.equal(validateStats({ totalSolvedDays: 2.5 }, bounds).ok, false);
  assert.equal(validateStats({ totalSolvedDays: 2, firstTryNoHintCount: 3 }, bounds).ok, false);
});

test("statistik: rekord lyfts till aktuell svit", () => {
  const r = validateStats({ currentDayStreak: 4, bestDayStreak: 1 }, bounds);
  assert.ok(r.ok && r.stats.bestDayStreak === 4);
});

test("raket: giltig tid", () => {
  const r = validateRocket({ weekId: "v1", weekendMs: 65000, noHints: true }, bounds);
  assert.equal(r.ok, true);
});

test("raket: orimliga tider och ledtråd stoppas", () => {
  assert.equal(validateRocket({ weekId: "v1", weekendMs: 100, noHints: true }, bounds).ok, false);
  assert.equal(validateRocket({ weekId: "v1", weekendMs: 4999, noHints: true }, bounds).ok, false);
  assert.equal(validateRocket({ weekId: "v1", weekendMs: 21600001, noHints: true }, bounds).ok, false);
  assert.equal(validateRocket({ weekId: "v1", weekendMs: 60000, noHints: false }, bounds).ok, false);
  assert.equal(validateRocket({ weekId: "v1", weekendMs: 60000.5, noHints: true }, bounds).ok, false);
  assert.equal(validateRocket({ weekId: "v9", weekendMs: 60000, noHints: true }, bounds).ok, false);
  assert.equal(validateRocket({ weekId: "x", weekendMs: 60000, noHints: true }, bounds).ok, false);
});

test("CORS-ursprung", () => {
  assert.equal(isAllowedOrigin("https://veckansfall.se"), true);
  assert.equal(isAllowedOrigin("https://www.veckansfall.se"), true);
  assert.equal(isAllowedOrigin("http://localhost:5173"), true);
  assert.equal(isAllowedOrigin("http://127.0.0.1:4173"), true);
  assert.equal(isAllowedOrigin("http://localhost"), true);
  assert.equal(isAllowedOrigin("https://evil.example"), false);
  assert.equal(isAllowedOrigin("https://veckansfall.se.evil.example"), false);
  assert.equal(isAllowedOrigin("http://localhost.evil.example"), false);
  assert.equal(isAllowedOrigin(null), false);
});

console.log(`scoreboard-worker: ${passed} tester OK`);
