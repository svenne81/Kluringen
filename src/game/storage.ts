import { WEEKDAY_IDS, type DaySave, type Save, type WeekdayId } from "./types";

export const STORAGE_KEY = "kluringen.week1.v1";

function emptyDay(): DaySave {
  return { solved: false, attempts: 0, hintUsed: false };
}

export function emptySave(testMode = true): Save {
  return {
    testMode,
    days: {
      mon: emptyDay(),
      tue: emptyDay(),
      wed: emptyDay(),
      thu: emptyDay(),
      fri: emptyDay(),
    },
    weekend: { solved: false, attempts: 0 },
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
  return { solved, attempts, hintUsed: Boolean(day.hintUsed) };
}

export function normalizeSave(input: unknown): Save {
  const base = emptySave(true);
  if (!input || typeof input !== "object") return base;
  const raw = input as Partial<Save> & { days?: Partial<Record<WeekdayId, unknown>> };
  const days = { ...base.days };
  for (const id of WEEKDAY_IDS) days[id] = sanitizeDay(raw.days?.[id]);
  const weekend = (raw.weekend ?? {}) as Partial<Save["weekend"]>;
  const solved = Boolean(weekend.solved);
  let attempts = whole(weekend.attempts);
  if (solved && attempts < 1) attempts = 1;
  return {
    testMode: typeof raw.testMode === "boolean" ? raw.testMode : true,
    days,
    weekend: { solved, attempts },
  };
}

export function loadSave(): Save {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptySave(true);
    return normalizeSave(JSON.parse(raw));
  } catch {
    return emptySave(true);
  }
}

export function saveSave(save: Save): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    /* Private mode or a full quota should not crash the puzzle. */
  }
}
