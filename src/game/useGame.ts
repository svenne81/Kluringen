import { useEffect, useMemo, useRef, useState } from "react";
import { checkAnswer } from "./answers";
import { isPlayable, modeStatus, stockholmWeekdayId } from "./calendar";
import { buildShare, clueCount, computeStreak } from "./share";
import { emptySave, loadSave, saveSave } from "./storage";
import type { Save, Slot, SubmitResult, WeekdayId } from "./types";
import { currentWeek } from "./weeks";
import { gradeWeekend } from "./mystery";

function reduceDay(save: Save, id: WeekdayId, raw: string): { save: Save; result: SubmitResult } {
  const day = save.days[id];
  if (day.solved) {
    return {
      save,
      result: { ok: true, message: "Redan löst.", attempts: day.attempts, newlySolved: false },
    };
  }
  const puzzle = currentWeek.days.find((item) => item.id === id);
  if (!puzzle) {
    return { save, result: { ok: false, message: "Pusslet saknas.", attempts: day.attempts, newlySolved: false } };
  }
  const checked = checkAnswer(puzzle, raw);
  if (!raw.trim()) {
    return { save, result: { ok: false, message: "Skriv ett svar först.", attempts: day.attempts, newlySolved: false } };
  }
  const attempts = day.attempts + 1;
  const days = {
    ...save.days,
    [id]: { ...day, attempts, solved: checked.ok },
  };
  return {
    save: { ...save, days },
    result: {
      ok: checked.ok,
      message: checked.ok ? "Rätt." : checked.message,
      attempts,
      newlySolved: checked.ok,
    },
  };
}

function reduceWeekend(save: Save, culprit: string, alibi: string): { save: Save; result: SubmitResult } {
  if (save.weekend.solved) {
    return {
      save,
      result: { ok: true, message: "Redan löst.", attempts: save.weekend.attempts, newlySolved: false },
    };
  }
  if (!culprit || !alibi) {
    return {
      save,
      result: {
        ok: false,
        message: "Välj både gärningsperson och hur alibit spricker.",
        attempts: save.weekend.attempts,
        newlySolved: false,
      },
    };
  }
  const attempts = save.weekend.attempts + 1;
  const ok = gradeWeekend(culprit, alibi);
  return {
    save: { ...save, weekend: { solved: ok, attempts } },
    result: {
      ok,
      message: ok ? "Rätt." : "Den kombinationen stämmer inte.",
      attempts,
      newlySolved: ok,
    },
  };
}

export function useGame(now = new Date()) {
  const [save, setSave] = useState<Save>(() => loadSave());
  const ref = useRef(save);

  useEffect(() => {
    ref.current = save;
    saveSave(save);
  }, [save]);

  function commit(next: Save) {
    ref.current = next;
    setSave(next);
  }

  const streak = useMemo(() => computeStreak(save), [save]);
  const clues = useMemo(() => clueCount(save), [save]);
  const share = useMemo(() => buildShare(save, currentWeek.label), [save]);

  return {
    save,
    week: currentWeek,
    now,
    streak,
    clues,
    share,
    weekdayId: stockholmWeekdayId(now),
    status: modeStatus(save.testMode, now),
    canOpen(slot: Slot) {
      if (slot === "weekend") {
        if (save.weekend.solved) return true;
        return isPlayable(slot, save.testMode, now);
      }
      if (save.days[slot].solved) return true;
      return isPlayable(slot, save.testMode, now);
    },
    isLocked(slot: Slot) {
      if (slot === "weekend") return !save.weekend.solved && !isPlayable(slot, save.testMode, now);
      return !save.days[slot].solved && !isPlayable(slot, save.testMode, now);
    },
    setTestMode(testMode: boolean) {
      commit({ ...ref.current, testMode });
    },
    markHint(id: WeekdayId) {
      const current = ref.current;
      if (current.days[id].hintUsed) return;
      commit({
        ...current,
        days: { ...current.days, [id]: { ...current.days[id], hintUsed: true } },
      });
    },
    submitDay(id: WeekdayId, raw: string) {
      const reduced = reduceDay(ref.current, id, raw);
      commit(reduced.save);
      return reduced.result;
    },
    submitWeekend(culprit: string, alibi: string) {
      const reduced = reduceWeekend(ref.current, culprit, alibi);
      commit(reduced.save);
      return reduced.result;
    },
    reset() {
      commit(emptySave(ref.current.testMode));
    },
  };
}

export type Game = ReturnType<typeof useGame>;
