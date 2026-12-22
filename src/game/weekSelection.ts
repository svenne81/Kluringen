import { isDayFailed, isWeekendFailed } from "./attempts";
import { currentWeekPack, isWeekUnlocked } from "./calendar";
import { weekSave } from "./storage";
import { WEEKDAY_IDS, type Save, type WeekPack, type WeekSave } from "./types";
import { WEEKS, weekById } from "./weeks";

export function isWeekUntouched(progress: WeekSave): boolean {
  return (
    !progress.weekend.solved &&
    !isWeekendFailed(progress.weekend) &&
    WEEKDAY_IDS.every(
      (id) =>
        !progress.days[id].solved &&
        !isDayFailed(progress.days[id]) &&
        progress.days[id].attempts === 0,
    )
  );
}

export function canSelectWeek(weekId: string, preview: boolean, now: Date): boolean {
  const pack = weekById(weekId);
  return pack ? isWeekUnlocked(pack, preview, now) : false;
}

/**
 * Pick the week the player should see.
 * On initial load (`manualWeekId` is null), an untouched non-live selection
 * falls back to the live week so Monday auto-advances. After `selectWeek`,
 * an unlocked choice is honored even when that week is still untouched.
 */
export function resolveActiveWeek(options: {
  save: Save;
  preview: boolean;
  now: Date;
  manualWeekId: string | null;
}): WeekPack {
  const liveWeek = currentWeekPack(WEEKS, options.now);
  const selectedId = options.manualWeekId ?? options.save.selectedWeekId;
  const selected = weekById(selectedId);
  if (!selected || (!options.preview && !isWeekUnlocked(selected, false, options.now))) {
    return liveWeek;
  }

  const selectedUntouched = isWeekUntouched(weekSave(options.save, selected.id));
  if (
    !options.preview &&
    options.manualWeekId === null &&
    selected.id !== liveWeek.id &&
    selectedUntouched
  ) {
    return liveWeek;
  }

  return selected;
}
