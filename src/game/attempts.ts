import { WEEKDAY_IDS, type DaySave, type WeekSave } from "./types";

export const WEEKDAY_MAX_ATTEMPTS = 3;
export const WEEKEND_MAX_ATTEMPTS = 5;

export function isDayFailed(day: DaySave): boolean {
  return !day.solved && (day.failed || day.attempts >= WEEKDAY_MAX_ATTEMPTS);
}

export function isWeekendFailed(weekend: WeekSave["weekend"]): boolean {
  return !weekend.solved && (weekend.failed || weekend.attempts >= WEEKEND_MAX_ATTEMPTS);
}

export function remainingDayAttempts(day: DaySave): number {
  if (day.solved || isDayFailed(day)) return 0;
  return Math.max(0, WEEKDAY_MAX_ATTEMPTS - day.attempts);
}

export function remainingWeekendAttempts(weekend: WeekSave["weekend"]): number {
  if (weekend.solved || isWeekendFailed(weekend)) return 0;
  return Math.max(0, WEEKEND_MAX_ATTEMPTS - weekend.attempts);
}

export function hintWasUsed(day: DaySave): boolean {
  return Boolean(day.hintUsed || day.usedHint);
}

export function isFlawlessOnTime(day: DaySave): boolean {
  return day.solved && day.onTime && day.attempts === 1 && !hintWasUsed(day);
}

export function flawlessOnTimeCount(week: WeekSave): number {
  return WEEKDAY_IDS.filter((id) => isFlawlessOnTime(week.days[id])).length;
}

/** Bonus stays possible only while every unfinished weekday can still be a first-try on-time solve without a hint. */
export function bonusStillPossible(week: WeekSave): boolean {
  return WEEKDAY_IDS.every((id) => {
    const day = week.days[id];
    if (isFlawlessOnTime(day)) return true;
    if (day.solved || isDayFailed(day) || day.attempts > 0 || hintWasUsed(day)) return false;
    return true;
  });
}

export function allFlawlessOnTime(week: WeekSave): boolean {
  return WEEKDAY_IDS.every((id) => isFlawlessOnTime(week.days[id]));
}

export function anyWeekdayFailed(week: WeekSave): boolean {
  return WEEKDAY_IDS.some((id) => isDayFailed(week.days[id]));
}

export function remainingAttemptsLabel(remaining: number, max: number): string {
  if (remaining === 1) return `1 försök kvar av ${max}`;
  return `${remaining} försök kvar av ${max}`;
}

export function bonusStatusCopy(week: WeekSave): string {
  const count = flawlessOnTimeCount(week);
  if (allFlawlessOnTime(week)) {
    return "5/5 vardagar lösta på rätt dag, på första försöket och utan hjälpledtråd. Veckans 6:e bonusledtråd är upplåst.";
  }
  if (bonusStillPossible(week)) {
    return `${count}/5 vardagar lösta på rätt dag, på första försöket och utan hjälpledtråd. Den 6:e bonusledtråden kräver 5/5: varje vardag på rätt dag, på första försöket och utan att visa ledtråden.`;
  }
  return `Den 6:e bonusledtråden går inte längre att låsa upp den här veckan. ${count}/5 vardagar löstes på rätt dag, på första försöket och utan hjälpledtråd. Kravet är 5/5: varje vardag på rätt dag, på första försöket och utan hjälpledtråd. Lösning på andra eller tredje försöket, i efterhand, med visad ledtråd, eller efter tre misslyckade försök räcker inte.`;
}
