import type { Slot, WeekdayId, WeekPack } from "./types";
import { WEEKDAY_IDS } from "./types";

const WEEKDAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const WEEKDAY_SV = ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"] as const;
const DAY_INDEX: Record<WeekdayId, number> = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4 };

/** Monday = 0 … Sunday = 6, in Europe/Stockholm. */
export function stockholmWeekdayIndex(now: Date): number {
  const short = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Stockholm",
    weekday: "short",
  }).format(now);
  const index = WEEKDAY_SHORT.indexOf(short as (typeof WEEKDAY_SHORT)[number]);
  if (index < 0) throw new Error(`Okänd veckodag: ${short}`);
  return index;
}

export function stockholmWeekdayName(now: Date): string {
  return WEEKDAY_SV[stockholmWeekdayIndex(now)];
}

export function stockholmWeekdayId(now: Date): string {
  return ["mon", "tue", "wed", "thu", "fri", "sat", "sun"][stockholmWeekdayIndex(now)];
}

/** Calendar date in Europe/Stockholm as YYYY-MM-DD. */
export function stockholmYmd(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDays(ymd: string, days: number): string {
  const [year, month, day] = ymd.split("-").map(Number);
  const utc = Date.UTC(year, month - 1, day + days);
  return new Date(utc).toISOString().slice(0, 10);
}

export function weekSunday(week: WeekPack): string {
  return addDays(week.monday, 6);
}

export function weekdayDate(week: WeekPack, id: WeekdayId): string {
  return addDays(week.monday, DAY_INDEX[id]);
}

export function isOnTimeSolve(week: WeekPack, id: WeekdayId, now: Date): boolean {
  return stockholmYmd(now) === weekdayDate(week, id);
}

export function weekContains(week: WeekPack, ymd: string): boolean {
  return ymd >= week.monday && ymd <= weekSunday(week);
}

/** Hidden owner preview: `?test=1` or `?test=true`. */
export function isPreviewQuery(search: string): boolean {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  const value = new URLSearchParams(raw).get("test");
  if (value === null) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "1" || normalized === "true";
}

/** Free week reset is owner-only, and only while preview mode is active. */
export function canResetWeek(preview: boolean): boolean {
  return preview;
}

export function isWeekUnlocked(week: WeekPack, preview: boolean, now: Date): boolean {
  if (preview) return true;
  return stockholmYmd(now) >= week.monday;
}

export function isPastWeek(week: WeekPack, now: Date): boolean {
  return stockholmYmd(now) > weekSunday(week);
}

export function currentWeekPack(weeks: WeekPack[], now: Date): WeekPack {
  const today = stockholmYmd(now);
  const live = weeks.find((week) => weekContains(week, today));
  if (live) return live;
  if (today < weeks[0].monday) return weeks[0];
  return weeks[weeks.length - 1];
}

/**
 * Preview opens every day and week. Otherwise the calendar opens today's
 * and earlier weekdays. Saturday and Sunday open the whole current week,
 * including the weekend mystery. Past weeks stay playable as catch-up.
 */
export function isPlayable(week: WeekPack, slot: Slot, preview: boolean, now: Date): boolean {
  if (preview) return true;
  const today = stockholmYmd(now);
  if (today < week.monday) return false;
  if (today > weekSunday(week)) return true;
  const weekday = stockholmWeekdayIndex(now);
  if (weekday >= 5) return true;
  if (slot === "weekend") return false;
  return DAY_INDEX[slot] <= weekday;
}

export function opensLabel(slot: Slot): string {
  if (slot === "weekend") return "Öppnas på lördag";
  const names: Record<WeekdayId, string> = {
    mon: "måndag",
    tue: "tisdag",
    wed: "onsdag",
    thu: "torsdag",
    fri: "fredag",
  };
  return `Öppnas på ${names[slot]}`;
}

export function modeStatus(week: WeekPack, preview: boolean, now: Date): string {
  if (preview) return "Förhandsvisning. Alla dagar och veckor är öppna.";
  const today = stockholmYmd(now);
  if (today < week.monday) return `${week.season} öppnas ${formatSvDate(week.monday)}.`;
  if (isPastWeek(week, now)) {
    return `Arkiv. ${week.season} kan spelas i efterhand. Missade dagar är öppna.`;
  }
  const name = stockholmWeekdayName(now);
  const weekday = stockholmWeekdayIndex(now);
  if (weekday >= 5) return `I dag är det ${name}, och hela veckan är öppen.`;
  if (weekday === 4) return "I dag är det fredag. Helgen öppnas på lördag.";
  return `I dag är det ${name}. Senare vardagar och helgen är låsta. Missade dagar går att ta igen.`;
}

export function formatSvDate(ymd: string): string {
  const [year, month, day] = ymd.split("-").map(Number);
  return new Intl.DateTimeFormat("sv-SE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function weekRangeLabel(week: WeekPack): string {
  return `${formatSvDate(week.monday)} – ${formatSvDate(weekSunday(week))}`;
}

export function allWeekdayDates(weeks: WeekPack[]): { week: WeekPack; id: WeekdayId; date: string }[] {
  const out: { week: WeekPack; id: WeekdayId; date: string }[] = [];
  for (const week of weeks) {
    for (const id of WEEKDAY_IDS) out.push({ week, id, date: weekdayDate(week, id) });
  }
  return out;
}
