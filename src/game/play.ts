import { checkAnswer } from "./answers";
import {
  isDayFailed,
  isWeekendFailed,
  WEEKDAY_MAX_ATTEMPTS,
  WEEKEND_MAX_ATTEMPTS,
} from "./attempts";
import { isOnTimeSolve } from "./calendar";
import { gradeWeekend } from "./mystery";
import { weekSave } from "./storage";
import type { Save, SubmitResult, WeekdayId } from "./types";
import { weekById } from "./weeks";

export function applyDayGuess(
  save: Save,
  weekId: string,
  id: WeekdayId,
  raw: string,
  now: Date,
  solveSeconds?: number,
): { save: Save; result: SubmitResult } {
  const week = weekById(weekId);
  const progress = weekSave(save, weekId);
  const day = progress.days[id];
  if (day.solved) {
    return {
      save,
      result: { ok: true, message: "Redan löst.", attempts: day.attempts, newlySolved: false },
    };
  }
  if (isDayFailed(day)) {
    return {
      save,
      result: {
        ok: false,
        message: "Alla 3 försöken är använda. Dagens kluring är låst.",
        attempts: day.attempts,
        newlySolved: false,
      },
    };
  }
  const puzzle = week?.days.find((item) => item.id === id);
  if (!week || !puzzle) {
    return { save, result: { ok: false, message: "Pusslet saknas.", attempts: day.attempts, newlySolved: false } };
  }
  if (!raw.trim()) {
    return { save, result: { ok: false, message: "Skriv ett svar först.", attempts: day.attempts, newlySolved: false } };
  }
  const checked = checkAnswer(puzzle, raw);
  const attempts = day.attempts + 1;
  const failed = !checked.ok && attempts >= WEEKDAY_MAX_ATTEMPTS;
  const nextWeek = {
    ...progress,
    days: {
      ...progress.days,
      [id]: {
        ...day,
        attempts,
        solved: checked.ok,
        onTime: checked.ok ? isOnTimeSolve(week, id, now) : false,
        failed,
        ...(checked.ok && typeof solveSeconds === "number" && solveSeconds > 0
          ? { solveSeconds: Math.floor(solveSeconds) }
          : {}),
      },
    },
  };
  return {
    save: { ...save, weeks: { ...save.weeks, [weekId]: nextWeek } },
    result: {
      ok: checked.ok,
      message: checked.ok
        ? "Rätt."
        : failed
          ? "Alla 3 försöken är använda. Dagens kluring är låst och ingen ledtråd låses upp."
          : checked.message,
      attempts,
      newlySolved: checked.ok,
    },
  };
}

export function applyWeekendGuess(
  save: Save,
  weekId: string,
  culprit: string,
  alibi: string,
  solveSeconds?: number,
): { save: Save; result: SubmitResult } {
  const week = weekById(weekId);
  const progress = weekSave(save, weekId);
  if (progress.weekend.solved) {
    return {
      save,
      result: { ok: true, message: "Redan löst.", attempts: progress.weekend.attempts, newlySolved: false },
    };
  }
  if (isWeekendFailed(progress.weekend)) {
    return {
      save,
      result: {
        ok: false,
        message: "Alla 5 försöken är använda. Fallet förblev olöst.",
        attempts: progress.weekend.attempts,
        newlySolved: false,
      },
    };
  }
  if (!culprit || !alibi) {
    return {
      save,
      result: {
        ok: false,
        message: "Välj både gärningsperson och hur alibit spricker.",
        attempts: progress.weekend.attempts,
        newlySolved: false,
      },
    };
  }
  const attempts = progress.weekend.attempts + 1;
  const ok = week ? gradeWeekend(week, culprit, alibi) : false;
  const failed = !ok && attempts >= WEEKEND_MAX_ATTEMPTS;
  return {
    save: {
      ...save,
      weeks: {
        ...save.weeks,
        [weekId]: {
          ...progress,
          weekend: {
            solved: ok,
            attempts,
            failed,
            ...(ok && typeof solveSeconds === "number" && solveSeconds > 0
              ? { solveSeconds: Math.floor(solveSeconds) }
              : {}),
          },
        },
      },
    },
    result: {
      ok,
      message: ok
        ? "Rätt."
        : failed
          ? "Alla 5 försöken är använda. Fallet förblev olöst."
          : "Den kombinationen stämmer inte.",
      attempts,
      newlySolved: ok,
    },
  };
}
