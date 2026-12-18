import type { Slot, WeekdayId } from "./types";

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

/**
 * Testläge öppnar allt. Kalenderläge öppnar dagens och tidigare vardagar.
 * Lördag och söndag öppnar hela veckan, inklusive helgmysteriet.
 */
export function isPlayable(slot: Slot, testMode: boolean, now: Date): boolean {
  if (testMode) return true;
  const today = stockholmWeekdayIndex(now);
  if (today >= 5) return true;
  if (slot === "weekend") return false;
  return DAY_INDEX[slot] <= today;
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

export function modeStatus(testMode: boolean, now: Date): string {
  if (testMode) return "Alla dagar är öppna, så veckan kan spelas direkt.";
  const name = stockholmWeekdayName(now);
  const today = stockholmWeekdayIndex(now);
  if (today >= 5) return `Kalenderläge. I dag är det ${name}, och hela veckan är öppen.`;
  if (today === 4) return "Kalenderläge. I dag är det fredag. Helgen öppnas på lördag.";
  return `Kalenderläge. I dag är det ${name}. Senare vardagar och helgen är låsta.`;
}
