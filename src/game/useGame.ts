import { useEffect, useMemo, useRef, useState } from "react";
import { checkAnswer } from "./answers";
import {
  currentWeekPack,
  isOnTimeSolve,
  isPlayable,
  isPreviewQuery,
  isWeekUnlocked,
  modeStatus,
  stockholmWeekdayId,
} from "./calendar";
import { gradeWeekend } from "./mystery";
import { allOnTime, buildShare, clueCount, computeStreak } from "./share";
import { emptySave, emptyWeekSave, loadSave, saveSave, weekSave } from "./storage";
import { WEEKDAY_IDS, type Save, type Slot, type SubmitResult, type WeekdayId } from "./types";
import { WEEKS, weekById } from "./weeks";

function reduceDay(
  save: Save,
  weekId: string,
  id: WeekdayId,
  raw: string,
  now: Date,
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
  const puzzle = week?.days.find((item) => item.id === id);
  if (!week || !puzzle) {
    return { save, result: { ok: false, message: "Pusslet saknas.", attempts: day.attempts, newlySolved: false } };
  }
  const checked = checkAnswer(puzzle, raw);
  if (!raw.trim()) {
    return { save, result: { ok: false, message: "Skriv ett svar först.", attempts: day.attempts, newlySolved: false } };
  }
  const attempts = day.attempts + 1;
  const nextWeek = {
    ...progress,
    days: {
      ...progress.days,
      [id]: {
        ...day,
        attempts,
        solved: checked.ok,
        onTime: checked.ok ? isOnTimeSolve(week, id, now) : false,
      },
    },
  };
  return {
    save: { ...save, weeks: { ...save.weeks, [weekId]: nextWeek } },
    result: {
      ok: checked.ok,
      message: checked.ok ? "Rätt." : checked.message,
      attempts,
      newlySolved: checked.ok,
    },
  };
}

function reduceWeekend(save: Save, weekId: string, culprit: string, alibi: string): { save: Save; result: SubmitResult } {
  const week = weekById(weekId);
  const progress = weekSave(save, weekId);
  if (progress.weekend.solved) {
    return {
      save,
      result: { ok: true, message: "Redan löst.", attempts: progress.weekend.attempts, newlySolved: false },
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
  return {
    save: {
      ...save,
      weeks: { ...save.weeks, [weekId]: { ...progress, weekend: { solved: ok, attempts } } },
    },
    result: {
      ok,
      message: ok ? "Rätt." : "Den kombinationen stämmer inte.",
      attempts,
      newlySolved: ok,
    },
  };
}

function readPreviewMode(): boolean {
  if (typeof window === "undefined") return false;
  return isPreviewQuery(window.location.search);
}

export function useGame(now = new Date()) {
  const [save, setSave] = useState<Save>(() => loadSave());
  const preview = readPreviewMode();
  const ref = useRef(save);

  useEffect(() => {
    ref.current = save;
    saveSave(save);
  }, [save]);

  function commit(next: Save) {
    ref.current = next;
    setSave(next);
  }

  const liveWeek = currentWeekPack(WEEKS, now);
  const selected = weekById(save.selectedWeekId);
  const selectedProgress = selected ? weekSave(save, selected.id) : null;
  const selectedUntouched =
    selectedProgress !== null &&
    !selectedProgress.weekend.solved &&
    WEEKDAY_IDS.every((id) => !selectedProgress.days[id].solved && selectedProgress.days[id].attempts === 0);
  const week =
    !selected || (!preview && !isWeekUnlocked(selected, false, now))
      ? liveWeek
      : !preview && selected.id !== liveWeek.id && selectedUntouched
        ? liveWeek
        : selected;
  const progress = weekSave(save, week.id);

  const streak = useMemo(() => computeStreak(save, now), [save, now]);
  const clues = useMemo(() => clueCount(progress), [progress]);
  const share = useMemo(() => buildShare(save, week, streak), [save, week, streak]);
  const bonusUnlocked = allOnTime(progress);

  return {
    save,
    preview,
    week,
    weeks: WEEKS,
    liveWeek,
    progress,
    now,
    streak,
    clues,
    share,
    bonusUnlocked,
    weekdayId: stockholmWeekdayId(now),
    status: modeStatus(week, preview, now),
    weekUnlocked(weekId: string) {
      const pack = weekById(weekId);
      return pack ? isWeekUnlocked(pack, preview, now) : false;
    },
    canOpen(slot: Slot) {
      if (slot === "weekend") {
        if (progress.weekend.solved) return true;
        return isPlayable(week, slot, preview, now);
      }
      if (progress.days[slot].solved) return true;
      return isPlayable(week, slot, preview, now);
    },
    isLocked(slot: Slot) {
      if (slot === "weekend") return !progress.weekend.solved && !isPlayable(week, slot, preview, now);
      return !progress.days[slot].solved && !isPlayable(week, slot, preview, now);
    },
    selectWeek(weekId: string) {
      const pack = weekById(weekId);
      if (!pack) return;
      if (!isWeekUnlocked(pack, preview, now)) return;
      commit({ ...ref.current, selectedWeekId: weekId });
    },
    dismissIntro() {
      commit({ ...ref.current, introDismissed: true });
    },
    markHint(id: WeekdayId) {
      const current = ref.current;
      const currentWeek = weekSave(current, week.id);
      if (currentWeek.days[id].hintUsed) return;
      commit({
        ...current,
        weeks: {
          ...current.weeks,
          [week.id]: {
            ...currentWeek,
            days: { ...currentWeek.days, [id]: { ...currentWeek.days[id], hintUsed: true } },
          },
        },
      });
    },
    submitDay(id: WeekdayId, raw: string) {
      const reduced = reduceDay(ref.current, week.id, id, raw, now);
      commit(reduced.save);
      return reduced.result;
    },
    submitWeekend(culprit: string, alibi: string) {
      const reduced = reduceWeekend(ref.current, week.id, culprit, alibi);
      commit(reduced.save);
      return reduced.result;
    },
    reset() {
      const current = ref.current;
      commit({
        ...current,
        weeks: { ...current.weeks, [week.id]: emptyWeekSave() },
      });
    },
    resetAll() {
      commit(emptySave());
    },
  };
}

export type Game = ReturnType<typeof useGame>;
