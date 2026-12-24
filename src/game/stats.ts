import { SITE_URL } from "../config/site";
import { hintWasUsed, isDayFailed, isWeekendFailed } from "./attempts";
import { allWeekdayDates, isPlayable, isWeekUnlocked, stockholmYmd } from "./calendar";
import { computeStreak } from "./share";
import { weekSave } from "./storage";
import { WEEKDAY_IDS, type Save, type WeekPack } from "./types";
import { WEEKS } from "./weeks";

export type DetectiveRank = {
  title: string;
  minSolved: number;
  nextTitle: string | null;
  remainingForNext: number;
};

export type DetectiveStats = {
  currentStreak: number;
  longestStreak: number;
  unlockedWeeks: number;
  solvedWeekdays: number;
  totalUnlockedWeekdays: number;
  failedWeekdays: number;
  firstTryWeekdays: number;
  solvedWeekends: number;
  totalUnlockedWeekends: number;
  failedWeekends: number;
  totalSolved: number;
  totalUnlocked: number;
  totalAttempted: number;
  accuracyPercent: number | null;
  perfectWeeks: number;
  rank: DetectiveRank;
};

const RANKS: { title: string; minSolved: number }[] = [
  { title: "Aspirant", minSolved: 0 },
  { title: "Spanare", minSolved: 3 },
  { title: "Utredare", minSolved: 9 },
  { title: "Kriminalinspektör", minSolved: 18 },
  { title: "Kommissarie", minSolved: 30 },
  { title: "Mästerdetektiv", minSolved: 50 },
];

export function detectiveRank(totalSolved: number): DetectiveRank {
  let currentIndex = 0;
  for (let i = 0; i < RANKS.length; i += 1) {
    if (totalSolved >= RANKS[i].minSolved) currentIndex = i;
  }
  const current = RANKS[currentIndex];
  const next = RANKS[currentIndex + 1] ?? null;
  return {
    title: current.title,
    minSolved: current.minSolved,
    nextTitle: next ? next.title : null,
    remainingForNext: next ? Math.max(0, next.minSolved - totalSolved) : 0,
  };
}

/**
 * Längsta sammanhängande svit av vardagskluringar lösta på rätt Stockholmsdag.
 */
export function computeLongestStreak(save: Save, now: Date, weeks: WeekPack[] = WEEKS): number {
  const today = stockholmYmd(now);
  const days = allWeekdayDates(weeks).filter((item) => item.date <= today);
  let longest = 0;
  let running = 0;
  for (const item of days) {
    const day = weekSave(save, item.week.id).days[item.id];
    if (day.solved && day.onTime) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  return longest;
}

export function computeStats(
  save: Save,
  now: Date,
  preview: boolean,
  weeks: WeekPack[] = WEEKS,
): DetectiveStats {
  const currentStreak = computeStreak(save, now, weeks);
  const longestStreak = Math.max(currentStreak, computeLongestStreak(save, now, weeks));

  let unlockedWeeks = 0;
  let solvedWeekdays = 0;
  let totalUnlockedWeekdays = 0;
  let failedWeekdays = 0;
  let firstTryWeekdays = 0;
  let solvedWeekends = 0;
  let totalUnlockedWeekends = 0;
  let failedWeekends = 0;
  let perfectWeeks = 0;

  for (const week of weeks) {
    const weekOpen = isWeekUnlocked(week, preview, now);
    if (!weekOpen) continue;
    unlockedWeeks += 1;

    const progress = weekSave(save, week.id);
    let weekSolvedDays = 0;

    for (const id of WEEKDAY_IDS) {
      const day = progress.days[id];
      const playable = isPlayable(week, id, preview, now);
      if (playable) totalUnlockedWeekdays += 1;
      if (day.solved) {
        solvedWeekdays += 1;
        weekSolvedDays += 1;
        if (day.attempts === 1 && !hintWasUsed(day)) firstTryWeekdays += 1;
      } else if (isDayFailed(day)) {
        failedWeekdays += 1;
      }
    }

    const weekendPlayable = isPlayable(week, "weekend", preview, now);
    if (weekendPlayable) totalUnlockedWeekends += 1;
    if (progress.weekend.solved) {
      solvedWeekends += 1;
    } else if (isWeekendFailed(progress.weekend)) {
      failedWeekends += 1;
    }

    if (weekSolvedDays === WEEKDAY_IDS.length && progress.weekend.solved) {
      perfectWeeks += 1;
    }
  }

  const totalSolved = solvedWeekdays + solvedWeekends;
  const totalUnlocked = totalUnlockedWeekdays + totalUnlockedWeekends;
  const totalAttempted = totalSolved + failedWeekdays + failedWeekends;
  const accuracyPercent = totalAttempted > 0 ? Math.round((totalSolved / totalAttempted) * 100) : null;

  return {
    currentStreak,
    longestStreak,
    unlockedWeeks,
    solvedWeekdays,
    totalUnlockedWeekdays,
    failedWeekdays,
    firstTryWeekdays,
    solvedWeekends,
    totalUnlockedWeekends,
    failedWeekends,
    totalSolved,
    totalUnlocked,
    totalAttempted,
    accuracyPercent,
    perfectWeeks,
    rank: detectiveRank(totalSolved),
  };
}

export function buildStatsShare(stats: DetectiveStats): string {
  const accuracy = stats.accuracyPercent === null ? "–" : `${stats.accuracyPercent} %`;
  return [
    "🔎 VECKANS FALL · Deckarstatistik",
    `🏅 Grad: ${stats.rank.title}`,
    `🔥 Svit: ${stats.currentStreak} (längsta: ${stats.longestStreak})`,
    `🧩 Vardagspussel: ${stats.solvedWeekdays}/${stats.totalUnlockedWeekdays} lösta`,
    `🕵️ Helgmysterier: ${stats.solvedWeekends}/${stats.totalUnlockedWeekends} lösta`,
    `🎯 Träffsäkerhet: ${accuracy}`,
    "",
    "Veckansfall.se – vardagskluringar & helgmysterier",
    `👉 ${SITE_URL}`,
  ].join("\n");
}
