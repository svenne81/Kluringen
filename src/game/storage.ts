import { isDayFailed, isWeekendFailed, WEEKDAY_MAX_ATTEMPTS, WEEKEND_MAX_ATTEMPTS } from "./attempts";
import { WEEKDAY_IDS, type DaySave, type Save, type WeekendSave, type WeekSave, type WeekdayId } from "./types";
import { WEEKS } from "./weeks";

export const STORAGE_KEY = "veckansfall.v2";
export const LEGACY_STORAGE_KEY = "kluringen.week1.v1";

function emptyDay(): DaySave {
  return { solved: false, attempts: 0, hintUsed: false, usedHint: false, onTime: false, failed: false };
}

function emptyWeekend(): WeekendSave {
  return { solved: false, attempts: 0, failed: false };
}

export function emptyWeekSave(): WeekSave {
  return {
    days: {
      mon: emptyDay(),
      tue: emptyDay(),
      wed: emptyDay(),
      thu: emptyDay(),
      fri: emptyDay(),
    },
    weekend: emptyWeekend(),
  };
}

export function emptySave(): Save {
  const weeks: Record<string, WeekSave> = {};
  for (const week of WEEKS) weeks[week.id] = emptyWeekSave();
  return {
    introDismissed: false,
    selectedWeekId: "",
    timerEnabled: false,
    weeks,
  };
}

function whole(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function sanitizeDay(value: unknown): DaySave {
  const day = (value ?? {}) as Partial<DaySave>;
  const solved = Boolean(day.solved);
  let attempts = whole(day.attempts);
  if (solved && attempts < 1) attempts = 1;
  const usedHint = Boolean(day.usedHint || day.hintUsed);
  const solveSeconds = solved ? whole(day.solveSeconds) : 0;
  const next: DaySave = {
    solved,
    attempts,
    hintUsed: usedHint,
    usedHint,
    onTime: solved && Boolean(day.onTime),
    failed: false,
    ...(solveSeconds > 0 ? { solveSeconds } : {}),
  };
  next.failed = isDayFailed({ ...next, failed: Boolean(day.failed) || (!solved && attempts >= WEEKDAY_MAX_ATTEMPTS) });
  return next;
}

function sanitizeWeekend(value: unknown): WeekendSave {
  const weekend = (value ?? {}) as Partial<WeekendSave>;
  const solved = Boolean(weekend.solved);
  let attempts = whole(weekend.attempts);
  if (solved && attempts < 1) attempts = 1;
  const solveSeconds = solved ? whole(weekend.solveSeconds) : 0;
  const next: WeekendSave = {
    solved,
    attempts,
    failed: false,
    ...(solveSeconds > 0 ? { solveSeconds } : {}),
  };
  next.failed = isWeekendFailed({
    ...next,
    failed: Boolean(weekend.failed) || (!solved && attempts >= WEEKEND_MAX_ATTEMPTS),
  });
  return next;
}

function sanitizeWeek(value: unknown): WeekSave {
  const base = emptyWeekSave();
  if (!value || typeof value !== "object") return base;
  const raw = value as Partial<WeekSave> & { days?: Partial<Record<WeekdayId, unknown>> };
  const days = { ...base.days };
  for (const id of WEEKDAY_IDS) days[id] = sanitizeDay(raw.days?.[id]);
  return { days, weekend: sanitizeWeekend(raw.weekend) };
}

export function normalizeSave(input: unknown): Save {
  const base = emptySave();
  if (!input || typeof input !== "object") return base;
  const raw = input as Partial<Save> & {
    days?: Partial<Record<WeekdayId, unknown>>;
    weekend?: unknown;
    weeks?: Record<string, unknown>;
    testMode?: unknown;
  };

  const weeks = { ...base.weeks };
  if (raw.weeks && typeof raw.weeks === "object") {
    for (const week of WEEKS) weeks[week.id] = sanitizeWeek(raw.weeks[week.id]);
  } else if (raw.days || raw.weekend) {
    weeks[WEEKS[0].id] = sanitizeWeek({ days: raw.days, weekend: raw.weekend });
  }

  const selected =
    typeof raw.selectedWeekId === "string" && WEEKS.some((week) => week.id === raw.selectedWeekId)
      ? raw.selectedWeekId
      : "";

  return {
    introDismissed: Boolean(raw.introDismissed),
    selectedWeekId: selected,
    timerEnabled: Boolean(raw.timerEnabled),
    weeks,
  };
}

function migrateLegacy(raw: unknown): Save {
  return normalizeSave(raw);
}

export function loadSave(): Save {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeSave(JSON.parse(raw));
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) return migrateLegacy(JSON.parse(legacy));
    return emptySave();
  } catch {
    return emptySave();
  }
}

export function saveSave(save: Save): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    /* Private mode or a full quota should not crash the puzzle. */
  }
}

export function weekSave(save: Save, weekId: string): WeekSave {
  return save.weeks[weekId] ?? emptyWeekSave();
}
