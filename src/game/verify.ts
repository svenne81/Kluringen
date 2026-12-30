import assert from "node:assert/strict";
import { checkAnswer, decodePositionShift, encodePositionShift, sameLetters } from "./answers";
import {
  canResetWeek,
  currentWeekPack,
  isOnTimeSolve,
  isPlayable,
  isPreviewQuery,
  isWeekUnlocked,
  stockholmWeekdayIndex,
  stockholmYmd,
  weekdayDate,
  weekSunday,
} from "./calendar";
import { expectedAlibi, personIn, solutions } from "./mystery";
import {
  allFlawlessOnTime,
  bonusStillPossible,
  isDayFailed,
  isWeekendFailed,
} from "./attempts";
import { applyDayGuess, applyWeekendGuess } from "./play";
import { allOnTime, allOnTimeFirstTry, buildShare, computeStreak } from "./share";
import { emptySave, normalizeSave } from "./storage";
import type { Block, DaySave, WeekPack } from "./types";
import { WEEKDAY_IDS } from "./types";
import { WEEKS, week01, week02, week03, week04 } from "./weeks";

function day(week: WeekPack, id: string) {
  const found = week.days.find((item) => item.id === id);
  assert.ok(found, `${week.id} ${id}`);
  return found;
}

function checkTuesdayWeek1() {
  const guests = ["freja", "gustaf", "hedvig"] as const;
  const cups = ["kaffe", "te", "choklad"] as const;
  const hits: string[] = [];
  for (const drinker of guests) {
    for (const cup of cups) {
      const frejaTrue = !(drinker === "freja" && cup === "kaffe");
      const statement = {
        freja: frejaTrue,
        gustaf: cup !== "choklad",
        hedvig: frejaTrue,
      };
      const ok = guests.every((guest) => statement[guest] === (guest !== drinker));
      if (ok) hits.push(`${drinker}:${cup}`);
    }
  }
  assert.deepEqual(hits, ["gustaf:choklad"]);
}

function checkThursdayWeek1() {
  const names = ["agnes", "berit", "carl", "disa", "einar"] as const;
  type Name = (typeof names)[number];
  const perms: Name[][] = [];
  const walk = (rest: Name[], acc: Name[]) => {
    if (rest.length === 0) {
      perms.push(acc);
      return;
    }
    rest.forEach((name, index) => {
      walk([...rest.slice(0, index), ...rest.slice(index + 1)], [...acc, name]);
    });
  };
  walk([...names], []);

  const fits = (order: Name[], drop?: number) => {
    const at = (name: Name) => order.indexOf(name) + 1;
    const clues = [
      () => at("carl") === 3,
      () => at("berit") === at("carl") + 1,
      () => at("einar") === 5,
      () => at("agnes") === at("carl") - 1,
    ];
    return clues.every((clue, index) => (drop === index ? true : clue()));
  };

  const solved = perms.filter((order) => fits(order));
  assert.deepEqual(solved, [["disa", "agnes", "carl", "berit", "einar"]]);
  for (let drop = 0; drop < 4; drop += 1) {
    assert.ok(perms.filter((order) => fits(order, drop)).length > 1, `torsdag ledtråd ${drop + 1} behövs`);
  }
}

function checkAnagrams(week: WeekPack, id: string, expected: string) {
  const block = day(week, id).blocks.find((item) => item.type === "anagrams");
  assert.ok(block && block.type === "anagrams");
  const index = block.letterIndex ?? 2;
  const letters = block.rows.map((row) => {
    assert.equal(Array.from(row.answer).length, 5);
    assert.ok(sameLetters(row.scramble, row.answer), `${row.scramble} / ${row.answer}`);
    for (const near of row.near) assert.ok(sameLetters(row.scramble, near.word));
    return row.answer[index];
  });
  assert.equal(letters.join(""), expected);
}

function checkWeek1Answers() {
  const mon = day(week01, "mon");
  const tue = day(week01, "tue");
  const wed = day(week01, "wed");
  const thu = day(week01, "thu");
  const fri = day(week01, "fri");

  assert.equal(checkAnswer(mon, "  Sagan. ").ok, true);
  assert.equal(checkAnswer(mon, "s-a-g-a-n").ok, true);
  assert.equal(checkAnswer(mon, "s a g a n").ok, true);
  const saga = checkAnswer(mon, "saga");
  assert.equal(saga.ok, false);
  if (!saga.ok) assert.match(saga.message, /fem/i);
  assert.equal(checkAnswer(mon, "rosor, skata, segel, glada och senap").ok, false);

  assert.equal(checkAnswer(tue, "Gustaf").ok, true);
  assert.equal(checkAnswer(tue, "Det var Gustaf.").ok, true);
  assert.equal(checkAnswer(tue, "Gustaf drack upp chokladen").ok, true);
  assert.equal(checkAnswer(tue, "Freja").ok, false);
  assert.equal(checkAnswer(tue, "Gustaf och Freja").ok, false);
  const gustav = checkAnswer(tue, "Gustav");
  assert.equal(gustav.ok, false);
  if (!gustav.ok) assert.match(gustav.message, /f/);

  assert.equal(checkAnswer(wed, "Skog").ok, true);
  assert.equal(checkAnswer(wed, "skogen").ok, true);
  assert.equal(checkAnswer(wed, "en skog").ok, true);
  assert.equal(checkAnswer(wed, "regnskog").ok, false);

  assert.equal(checkAnswer(thu, "Disa, Agnes, Carl, Berit och Einar.").ok, true);
  assert.equal(checkAnswer(thu, "disa   agnes carl berit einar").ok, true);
  const swapped = checkAnswer(thu, "Einar, Disa, Agnes, Carl, Berit");
  assert.equal(swapped.ok, false);
  if (!swapped.ok) assert.match(swapped.message, /ordningen/);

  assert.equal(checkAnswer(fri, "HEMLIG!").ok, true);
  assert.equal(checkAnswer(fri, "hemligt").ok, false);
  assert.equal(checkAnswer(fri, "sol").ok, false);

  assert.deepEqual(encodePositionShift("SOL"), [20, 17, 15]);
  assert.deepEqual(encodePositionShift("HEMLIG"), [9, 7, 16, 16, 14, 13]);
  assert.equal(decodePositionShift([9, 7, 16, 16, 14, 13]), "HEMLIG");

  const cipher = fri.blocks.find((item): item is Extract<Block, { type: "cipher" }> => item.type === "cipher");
  assert.ok(cipher);
  assert.equal(decodePositionShift(cipher.numbers), "HEMLIG");
}

function checkLaterAnswers() {
  assert.equal(checkAnswer(day(week02, "mon"), "79").ok, true);
  assert.equal(checkAnswer(day(week02, "tue"), "Fyren").ok, true);
  assert.equal(checkAnswer(day(week02, "wed"), "Cia").ok, true);
  assert.equal(checkAnswer(day(week02, "wed"), "Bo").ok, false);
  assert.equal(checkAnswer(day(week02, "thu"), "sken").ok, true);
  assert.equal(checkAnswer(day(week02, "fri"), "loggbok").ok, true);

  assert.equal(checkAnswer(day(week03, "mon"), "krans").ok, true);
  assert.equal(checkAnswer(day(week03, "tue"), "Hugo").ok, true);
  assert.equal(checkAnswer(day(week03, "wed"), "48").ok, true);
  assert.equal(checkAnswer(day(week03, "thu"), "bord").ok, true);
  assert.equal(checkAnswer(day(week03, "fri"), "recept").ok, true);

  assert.equal(checkAnswer(day(week04, "mon"), "kikaren").ok, true);
  assert.equal(checkAnswer(day(week04, "tue"), "Pia, Rune, Signe, Tove och Uno").ok, true);
  assert.equal(checkAnswer(day(week04, "wed"), "45").ok, true);
  assert.equal(checkAnswer(day(week04, "thu"), "stjärna").ok, true);
  assert.equal(checkAnswer(day(week04, "fri"), "kometen").ok, true);
  assert.deepEqual(encodePositionShift("NATT"), [15, 3, 23, 24]);
  assert.deepEqual(encodePositionShift("KOMETEN"), [12, 17, 16, 9, 25, 11, 21]);
  const cipher = day(week04, "fri").blocks.find(
    (item): item is Extract<Block, { type: "cipher" }> => item.type === "cipher",
  );
  assert.ok(cipher);
  assert.equal(decodePositionShift(cipher.numbers), "KOMETEN");
}

function checkMystery(week: WeekPack) {
  assert.equal(week.days.length, 5, `${week.id} ska ha fem vardagar`);
  assert.equal(week.weekend.suspects.length, 4, `${week.id} ska ha fyra misstänkta`);
  assert.deepEqual(
    week.days.map((item) => item.id),
    [...WEEKDAY_IDS],
  );

  const solved = solutions(week);
  assert.equal(solved.length, 1, `${week.id}: helgmysteriet ska ha exakt en lösning`);
  const assignment = solved[0];
  const thief = personIn(week, assignment, week.crimeRoom);
  assert.equal(week.weekend.culprit, thief, `${week.id}: gärningspersonen ska sitta i brottsrummet`);
  assert.equal(week.weekend.alibi, expectedAlibi(week, assignment));
  assert.ok(week.bonus.holds(assignment), `${week.id}: bonusledtråden ska stämma med den unika lösningen`);

  const option = week.weekend.alibis.find((item) => item.id === week.weekend.alibi);
  assert.ok(option, `${week.id}: alibivalet saknas`);
  assert.ok(week.weekend.solution.join("\n").length > 40);

  const culprit = week.weekend.suspects.find((suspect) => suspect.id === thief);
  assert.ok(culprit);
  assert.notEqual(assignment.room[thief], culprit.claimRoom, `${week.id}: tjuvens alibi ska spricka`);

  for (const skipped of week.days) {
    const rest = solutions(week, [skipped.id]);
    const thieves = new Set(rest.map((item) => personIn(week, item, week.crimeRoom)));
    assert.ok(rest.length > 1, `${week.id} ${skipped.weekday} behövs för en entydig lösning`);
    assert.ok(thieves.size > 1, `${week.id} ${skipped.weekday} behövs för att peka ut tjuven`);
  }

  const open = solutions(
    week,
    week.days.map((item) => item.id),
  );
  assert.equal(open.length, 24 * 24);
}

function checkWeek1Solution() {
  const assignment = solutions(week01)[0];
  assert.deepEqual(assignment.room, {
    elin: "musik",
    nils: "bibliotek",
    maja: "veranda",
    oskar: "matsal",
  });
  assert.deepEqual(assignment.item, {
    elin: "graddvit",
    nils: "marinbla",
    maja: "svart",
    oskar: "rostbrun",
  });
  assert.equal(week01.weekend.culprit, "nils");
  assert.equal(week01.weekend.alibi, "fel-matsal");
  assert.match(week01.weekend.solution.join("\n"), /Nils Berg/);
}

function solvedDay(attempts = 1, onTime = true): DaySave {
  return { solved: true, attempts, hintUsed: false, usedHint: false, onTime, failed: false };
}

function checkAttemptsAndBonus() {
  const monday = new Date("2026-12-14T12:00:00Z");
  const sunday = new Date("2026-12-20T12:00:00Z");

  let save = emptySave();
  let result = applyDayGuess(save, "v1", "mon", "saga", monday);
  save = result.save;
  assert.equal(result.result.ok, false);
  assert.equal(save.weeks.v1.days.mon.attempts, 1);
  assert.equal(save.weeks.v1.days.mon.failed, false);
  assert.equal(bonusStillPossible(save.weeks.v1), false);

  result = applyDayGuess(save, "v1", "mon", "felord", monday);
  save = result.save;
  result = applyDayGuess(save, "v1", "mon", "ocksåfel", monday);
  save = result.save;
  assert.equal(result.result.ok, false);
  assert.equal(save.weeks.v1.days.mon.attempts, 3);
  assert.equal(save.weeks.v1.days.mon.solved, false);
  assert.equal(isDayFailed(save.weeks.v1.days.mon), true);
  assert.match(result.result.message, /Alla 3 försöken/);
  const blocked = applyDayGuess(save, "v1", "mon", "sagan", monday);
  assert.equal(blocked.save.weeks.v1.days.mon.solved, false);
  assert.equal(blocked.result.ok, false);

  save = emptySave();
  save = applyDayGuess(save, "v1", "mon", "saga", monday).save;
  result = applyDayGuess(save, "v1", "mon", "sagan", monday);
  save = result.save;
  assert.equal(result.result.ok, true);
  assert.equal(save.weeks.v1.days.mon.solved, true);
  assert.equal(save.weeks.v1.days.mon.attempts, 2);
  assert.equal(save.weeks.v1.days.mon.onTime, true);
  assert.equal(allOnTimeFirstTry(save.weeks.v1), false);

  save = emptySave();
  for (const id of ["mon", "tue", "wed", "thu", "fri"] as const) {
    const answer = { mon: "sagan", tue: "Gustaf", wed: "skog", thu: "Disa, Agnes, Carl, Berit och Einar", fri: "hemlig" }[id];
    const dayDate = {
      mon: monday,
      tue: new Date("2026-12-15T12:00:00Z"),
      wed: new Date("2026-12-16T12:00:00Z"),
      thu: new Date("2026-12-17T12:00:00Z"),
      fri: new Date("2026-12-18T12:00:00Z"),
    }[id];
    save = applyDayGuess(save, "v1", id, answer, dayDate).save;
    assert.equal(save.weeks.v1.days[id].solved, true);
    assert.equal(save.weeks.v1.days[id].attempts, 1);
    assert.equal(save.weeks.v1.days[id].onTime, true);
  }
  assert.equal(allFlawlessOnTime(save.weeks.v1), true);
  assert.equal(allOnTimeFirstTry(save.weeks.v1), true);

  const hinted = emptySave();
  for (const id of WEEKDAY_IDS) hinted.weeks.v1.days[id] = solvedDay(1, true);
  hinted.weeks.v1.days.wed = { ...solvedDay(1, true), hintUsed: true, usedHint: true };
  assert.equal(hinted.weeks.v1.days.mon.solved, true);
  assert.equal(hinted.weeks.v1.days.wed.solved, true);
  assert.equal(allOnTime(hinted.weeks.v1), true);
  assert.equal(allOnTimeFirstTry(hinted.weeks.v1), false);
  assert.equal(allFlawlessOnTime(hinted.weeks.v1), false);
  assert.equal(bonusStillPossible(hinted.weeks.v1), false);

  const hintOpened = emptySave();
  hintOpened.weeks.v1.days.mon.hintUsed = true;
  hintOpened.weeks.v1.days.mon.usedHint = true;
  assert.equal(bonusStillPossible(hintOpened.weeks.v1), false);

  save = emptySave();
  save = applyDayGuess(save, "v1", "mon", "sagan", sunday).save;
  assert.equal(save.weeks.v1.days.mon.solved, true);
  assert.equal(save.weeks.v1.days.mon.onTime, false);
  assert.equal(bonusStillPossible(save.weeks.v1), false);

  save = emptySave();
  for (let i = 0; i < 5; i += 1) {
    const weekend = applyWeekendGuess(save, "v1", "elin", "fel-musik");
    save = weekend.save;
    assert.equal(weekend.result.ok, false);
  }
  assert.equal(save.weeks.v1.weekend.attempts, 5);
  assert.equal(isWeekendFailed(save.weeks.v1.weekend), true);
  const weekendBlocked = applyWeekendGuess(save, "v1", "nils", "fel-matsal");
  assert.equal(weekendBlocked.save.weeks.v1.weekend.solved, false);
  assert.match(weekendBlocked.result.message, /förblev olöst/);

  const failedShare = emptySave();
  failedShare.weeks.v1.days.mon = {
    solved: false,
    attempts: 3,
    hintUsed: false,
    usedHint: false,
    onTime: false,
    failed: true,
  };
  failedShare.weeks.v1.days.tue = solvedDay(1, true);
  assert.equal(
    buildShare(failedShare, week01, 0),
    [
      "🔎 VECKANS FALL · 2026-V51",
      "🟥🟩⬜⬜⬜ (1/5 ledtråd)",
      "Spikad på första försöket – ännu en ledtråd till helgens mysterium!",
      "",
      "Veckansfall.se – för dig som gillar små klurigheter till vardagens kafferast eller ett mysterium till helgfrukosten!",
      "👉 https://veckansfall.se",
    ].join("\n"),
  );

  const restoredFailed = normalizeSave({
    weeks: {
      v1: {
        days: {
          mon: { solved: false, attempts: 4, hintUsed: true, onTime: false },
          tue: { solved: true, attempts: 2, hintUsed: false, onTime: true },
        },
        weekend: { solved: false, attempts: 7 },
      },
    },
  });
  assert.equal(restoredFailed.weeks.v1.days.mon.failed, true);
  assert.equal(restoredFailed.weeks.v1.days.mon.attempts, 4);
  assert.equal(restoredFailed.weeks.v1.days.tue.solved, true);
  assert.equal(restoredFailed.weeks.v1.days.tue.failed, false);
  assert.equal(restoredFailed.weeks.v1.weekend.failed, true);
  assert.equal(restoredFailed.weeks.v1.weekend.attempts, 7);

  const restoredPartial = normalizeSave({
    weeks: {
      v1: {
        days: { wed: { solved: false, attempts: 2, hintUsed: false } },
        weekend: { solved: false, attempts: 3 },
      },
    },
  });
  assert.equal(restoredPartial.weeks.v1.days.wed.failed, false);
  assert.equal(restoredPartial.weeks.v1.days.wed.attempts, 2);
  assert.equal(restoredPartial.weeks.v1.weekend.failed, false);
  assert.equal(restoredPartial.weeks.v1.weekend.attempts, 3);

  const restoredHint = normalizeSave({
    weeks: {
      v1: {
        days: {
          mon: { solved: true, attempts: 1, hintUsed: true, onTime: true },
          tue: { solved: true, attempts: 1, usedHint: true, onTime: true },
          wed: { solved: true, attempts: 1, onTime: true },
        },
      },
    },
  });
  assert.equal(restoredHint.weeks.v1.days.mon.usedHint, true);
  assert.equal(restoredHint.weeks.v1.days.mon.hintUsed, true);
  assert.equal(restoredHint.weeks.v1.days.tue.usedHint, true);
  assert.equal(restoredHint.weeks.v1.days.wed.usedHint, false);
  assert.equal(restoredHint.weeks.v1.days.wed.hintUsed, false);
}

function checkCalendarAndShare() {
  const fridayNoon = new Date("2026-12-18T12:00:00Z");
  const fridayLate = new Date("2026-12-18T22:30:00Z");
  const saturdayEarly = new Date("2026-12-18T23:30:00Z");
  const monday = new Date("2026-12-14T12:00:00Z");
  const wednesday = new Date("2026-12-16T12:00:00Z");
  const sunday = new Date("2026-12-20T12:00:00Z");
  const week2monday = new Date("2026-12-21T12:00:00Z");
  const week3monday = new Date("2026-12-28T12:00:00Z");
  const week4monday = new Date("2027-01-04T12:00:00Z");

  assert.equal(stockholmWeekdayIndex(fridayNoon), 4);
  assert.equal(stockholmWeekdayIndex(fridayLate), 4);
  assert.equal(stockholmWeekdayIndex(saturdayEarly), 5);
  assert.equal(stockholmWeekdayIndex(monday), 0);
  assert.equal(stockholmWeekdayIndex(wednesday), 2);
  assert.equal(stockholmWeekdayIndex(sunday), 6);

  assert.equal(stockholmYmd(sunday), "2026-12-20");
  assert.equal(week01.monday, "2026-12-14");
  assert.equal(weekSunday(week01), "2026-12-20");
  assert.equal(week02.monday, "2026-12-21");
  assert.equal(weekSunday(week02), "2026-12-27");
  assert.equal(week03.monday, "2026-12-28");
  assert.equal(weekSunday(week03), "2027-01-03");
  assert.equal(week04.monday, "2027-01-04");
  assert.equal(weekSunday(week04), "2027-01-10");
  assert.equal(weekdayDate(week01, "fri"), "2026-12-18");
  assert.equal(isOnTimeSolve(week01, "mon", monday), true);
  assert.equal(isOnTimeSolve(week01, "mon", sunday), false);

  assert.equal(currentWeekPack(WEEKS, sunday).id, "v1");
  assert.equal(currentWeekPack(WEEKS, week2monday).id, "v2");
  assert.equal(currentWeekPack(WEEKS, week3monday).id, "v3");
  assert.equal(currentWeekPack(WEEKS, week4monday).id, "v4");
  assert.equal(isWeekUnlocked(week02, false, sunday), false);
  assert.equal(isWeekUnlocked(week02, true, sunday), true);
  assert.equal(isWeekUnlocked(week01, false, sunday), true);

  assert.equal(isPreviewQuery(""), false);
  assert.equal(isPreviewQuery("?week=1"), false);
  assert.equal(isPreviewQuery("?test=0"), false);
  assert.equal(isPreviewQuery("?test=false"), false);
  assert.equal(isPreviewQuery("?test=1"), true);
  assert.equal(isPreviewQuery("test=1"), true);
  assert.equal(isPreviewQuery("?test=true"), true);
  assert.equal(isPreviewQuery("?test=TRUE"), true);
  assert.equal(isPreviewQuery("?foo=1&test=1"), true);
  assert.equal(canResetWeek(false), false);
  assert.equal(canResetWeek(true), true);
  assert.equal(canResetWeek(isPreviewQuery("")), false);
  assert.equal(canResetWeek(isPreviewQuery("?test=1")), true);
  assert.equal(canResetWeek(isPreviewQuery("?test=true")), true);

  assert.equal(isPlayable(week01, "fri", false, fridayNoon), true);
  assert.equal(isPlayable(week01, "mon", false, fridayNoon), true);
  assert.equal(isPlayable(week01, "weekend", false, fridayNoon), false);
  assert.equal(isPlayable(week01, "weekend", true, fridayNoon), true);
  assert.equal(isPlayable(week01, "weekend", false, saturdayEarly), true);
  assert.equal(isPlayable(week01, "tue", false, monday), false);
  assert.equal(isPlayable(week01, "mon", false, monday), true);
  assert.equal(isPlayable(week01, "wed", false, wednesday), true);
  assert.equal(isPlayable(week01, "thu", false, wednesday), false);
  assert.equal(isPlayable(week01, "mon", false, sunday), true);
  assert.equal(isPlayable(week01, "weekend", false, sunday), true);
  assert.equal(isPlayable(week02, "mon", false, sunday), false);
  assert.equal(isPlayable(week01, "mon", false, week2monday), true);

  const fresh = emptySave();
  assert.equal(computeStreak(fresh, sunday), 0);

  const onTime = emptySave();
  for (const id of WEEKDAY_IDS) {
    onTime.weeks.v1.days[id] = solvedDay(1, true);
  }
  assert.equal(computeStreak(onTime, sunday), 5);
  assert.equal(allOnTime(onTime.weeks.v1), true);
  assert.equal(allOnTimeFirstTry(onTime.weeks.v1), true);
  onTime.weeks.v1.weekend.solved = true;
  onTime.weeks.v1.weekend.attempts = 1;
  assert.equal(
    buildShare(onTime, week01, 5),
    [
      "🔎 VECKANS FALL · 2026-V51",
      "🟩🟩🟩🟩🟩 → ✅ Fallet uppklarat på 1 försök! · 🔥 5 i rad · ⭐ Bonusledtråd",
      "Knäckt på första försöket! Klarar du veckans mysterium?",
      "",
      "Veckansfall.se – för dig som gillar små klurigheter till vardagens kafferast eller ett mysterium till helgfrukosten!",
      "👉 https://veckansfall.se",
    ].join("\n"),
  );

  const mixed = emptySave();
  mixed.weeks.v1.days.mon = solvedDay(2, true);
  mixed.weeks.v1.days.tue = solvedDay(1, false);
  mixed.weeks.v1.weekend.attempts = 3;
  assert.equal(computeStreak(mixed, sunday), 0);
  assert.equal(allOnTime(mixed.weeks.v1), false);
  assert.equal(allOnTimeFirstTry(mixed.weeks.v1), false);

  const lateFirstTry = emptySave();
  for (const id of WEEKDAY_IDS) lateFirstTry.weeks.v1.days[id] = solvedDay(1, true);
  lateFirstTry.weeks.v1.days.fri = solvedDay(1, true);
  lateFirstTry.weeks.v1.days.mon = solvedDay(2, true);
  assert.equal(allOnTime(lateFirstTry.weeks.v1), true);
  assert.equal(allOnTimeFirstTry(lateFirstTry.weeks.v1), false);
  assert.equal(
    buildShare(mixed, week01, 0),
    [
      "🔎 VECKANS FALL · 2026-V51",
      "🟩🟨⬜⬜⬜ → 🔎 Jobbar på helgmysteriet (3 försök)",
      "Spåren tätnar – klarar du helgens mysterium?",
      "",
      "Veckansfall.se – för dig som gillar små klurigheter till vardagens kafferast eller ett mysterium till helgfrukosten!",
      "👉 https://veckansfall.se",
    ].join("\n"),
  );

  const restored = normalizeSave({
    testMode: true,
    days: { mon: { solved: true, attempts: 0, hintUsed: true } },
    weekend: { solved: true, attempts: 0 },
  });
  assert.equal("testMode" in restored, false);
  assert.equal(restored.weeks.v1.days.mon.attempts, 1);
  assert.equal(restored.weeks.v1.days.mon.hintUsed, true);
  assert.equal(restored.weeks.v1.days.mon.usedHint, true);
  assert.equal(restored.weeks.v1.days.mon.onTime, false);
  assert.equal(restored.weeks.v1.days.fri.solved, false);
  assert.equal(restored.weeks.v1.weekend.attempts, 1);
  assert.equal("testMode" in normalizeSave("trasigt"), false);
  assert.equal(normalizeSave("trasigt").selectedWeekId, "");
  assert.equal(normalizeSave({ testMode: true, selectedWeekId: "v4" }).selectedWeekId, "v4");
}

checkTuesdayWeek1();
checkThursdayWeek1();
checkAnagrams(week01, "mon", "sagan");
checkAnagrams(week03, "mon", "krans");
checkWeek1Answers();
checkLaterAnswers();
checkWeek1Solution();
for (const week of WEEKS) checkMystery(week);
checkAttemptsAndBonus();
checkCalendarAndShare();

for (const week of WEEKS) {
  console.log(`${week.label} ${week.title}:`, JSON.stringify(solutions(week)[0]));
}
console.log("Alla pusselkontroller gick igenom.");
