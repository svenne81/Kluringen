import assert from "node:assert/strict";
import { buildStatsShare, computeLongestStreak, computeStats, detectiveRank } from "./stats";
import { emptySave } from "./storage";

// 2026-12-24 is Thursday of week 2 (v1 fully unlocked, v2 mon-thu unlocked, v3..v16 future locked)
const dec24 = new Date("2026-12-24T12:00:00+01:00");

const blank = emptySave();
const blankStats = computeStats(blank, dec24, false);
assert.equal(blankStats.unlockedWeeks, 2, "Endast v1 och v2 ska vara upplåsta 2026-12-24");
assert.equal(blankStats.totalUnlockedWeekdays, 9, "5 dagar i v1 + 4 dagar (mån-tor) i v2");
assert.equal(blankStats.totalUnlockedWeekends, 1, "Endast v1:s helg ska vara upplåst torsdag v2");
assert.equal(blankStats.totalSolved, 0);
assert.equal(blankStats.currentStreak, 0);
assert.equal(blankStats.longestStreak, 0);
assert.equal(blankStats.accuracyPercent, null);
assert.equal(blankStats.rank.title, "Aspirant");
assert.equal(blankStats.rank.nextTitle, "Spanare");
assert.equal(blankStats.rank.remainingForNext, 3);

// Populate a mixed save with an older 3-day on-time streak in v1 + today's on-time solve in v2
const played = emptySave();
played.weeks.v1.days.mon = { solved: true, attempts: 1, hintUsed: false, usedHint: false, onTime: true, failed: false };
played.weeks.v1.days.tue = { solved: true, attempts: 1, hintUsed: false, usedHint: false, onTime: true, failed: false };
played.weeks.v1.days.wed = { solved: true, attempts: 2, hintUsed: false, usedHint: false, onTime: true, failed: false };
played.weeks.v1.days.thu = { solved: false, attempts: 3, hintUsed: false, usedHint: false, onTime: false, failed: true };
played.weeks.v1.weekend = { solved: true, attempts: 2, failed: false };
played.weeks.v2.days.thu = { solved: true, attempts: 1, hintUsed: false, usedHint: false, onTime: true, failed: false };

const stats = computeStats(played, dec24, false);
assert.equal(stats.currentStreak, 1);
assert.equal(stats.longestStreak, 3);
assert.equal(computeLongestStreak(played, dec24), 3);
assert.equal(stats.solvedWeekdays, 4);
assert.equal(stats.failedWeekdays, 1);
assert.equal(stats.firstTryWeekdays, 3);
assert.equal(stats.solvedWeekends, 1);
assert.equal(stats.totalSolved, 5);
assert.equal(stats.totalAttempted, 6);
assert.equal(stats.accuracyPercent, 83);
assert.equal(stats.rank.title, "Spanare");

assert.equal(detectiveRank(0).title, "Aspirant");
assert.equal(detectiveRank(9).title, "Utredare");
assert.equal(detectiveRank(18).title, "Kriminalinspektör");
assert.equal(detectiveRank(30).title, "Kommissarie");
assert.equal(detectiveRank(50).title, "Mästerdetektiv");
assert.equal(detectiveRank(50).nextTitle, null);

const share = buildStatsShare(stats);
assert.match(share, /Spanare/);
assert.match(share, /Svit: 1 \(längsta: 3\)/);
assert.match(share, /4\/9 lösta/);
assert.match(share, /1\/1 lösta/);
assert.match(share, /83 %/);

console.log("Alla statistikkontroller gick igenom.");
