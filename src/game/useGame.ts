import { useEffect, useMemo, useRef, useState } from "react";
import {
  allFlawlessOnTime,
  hintWasUsed,
  isDayFailed,
  isWeekendFailed,
} from "./attempts";
import {
  currentWeekPack,
  isPlayable,
  isPreviewQuery,
  isWeekUnlocked,
  modeStatus,
  stockholmWeekdayId,
} from "./calendar";
import { applyDayGuess, applyWeekendGuess } from "./play";
import { buildShare, clueCount, computeStreak } from "./share";
import { emptySave, emptyWeekSave, loadSave, saveSave, weekSave } from "./storage";
import { WEEKDAY_IDS, type Save, type Slot, type WeekdayId } from "./types";
import { WEEKS, weekById } from "./weeks";
import { trackEvent } from "../lib/analytics";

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
    !isWeekendFailed(selectedProgress.weekend) &&
    WEEKDAY_IDS.every(
      (id) =>
        !selectedProgress.days[id].solved &&
        !isDayFailed(selectedProgress.days[id]) &&
        selectedProgress.days[id].attempts === 0,
    );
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
  const bonusUnlocked = allFlawlessOnTime(progress);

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
        if (progress.weekend.solved || isWeekendFailed(progress.weekend)) return true;
        return isPlayable(week, slot, preview, now);
      }
      if (progress.days[slot].solved || isDayFailed(progress.days[slot])) return true;
      return isPlayable(week, slot, preview, now);
    },
    isLocked(slot: Slot) {
      if (slot === "weekend") {
        return !progress.weekend.solved && !isWeekendFailed(progress.weekend) && !isPlayable(week, slot, preview, now);
      }
      return !progress.days[slot].solved && !isDayFailed(progress.days[slot]) && !isPlayable(week, slot, preview, now);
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
      if (currentWeek.days[id].hintUsed || currentWeek.days[id].usedHint) return;
      trackEvent("hint_used", { week_id: week.id, day: id });
      commit({
        ...current,
        weeks: {
          ...current.weeks,
          [week.id]: {
            ...currentWeek,
            days: {
              ...currentWeek.days,
              [id]: { ...currentWeek.days[id], hintUsed: true, usedHint: true },
            },
          },
        },
      });
    },
    submitDay(id: WeekdayId, raw: string) {
      const before = weekSave(ref.current, week.id);
      const reduced = applyDayGuess(ref.current, week.id, id, raw, now);
      commit(reduced.save);
      const after = weekSave(reduced.save, week.id).days[id];
      if (after.attempts > before.days[id].attempts) {
        trackEvent("puzzle_attempt", {
          week_id: week.id,
          day: id,
          attempt_number: after.attempts,
          correct: reduced.result.ok,
        });
        if (reduced.result.ok) {
          trackEvent("puzzle_solved", {
            week_id: week.id,
            day: id,
            attempts_used: after.attempts,
            used_hint: hintWasUsed(after),
            on_time: after.onTime,
          });
          if (!allFlawlessOnTime(before) && allFlawlessOnTime(weekSave(reduced.save, week.id))) {
            trackEvent("bonus_clue_unlocked", { week_id: week.id });
          }
        } else if (isDayFailed(after)) {
          trackEvent("puzzle_failed", {
            week_id: week.id,
            day: id,
            attempts_used: after.attempts,
            used_hint: hintWasUsed(after),
          });
        }
      }
      return reduced.result;
    },
    submitWeekend(culprit: string, alibi: string) {
      const before = weekSave(ref.current, week.id);
      const reduced = applyWeekendGuess(ref.current, week.id, culprit, alibi);
      commit(reduced.save);
      const afterWeek = weekSave(reduced.save, week.id);
      const after = afterWeek.weekend;
      if (after.attempts > before.weekend.attempts) {
        trackEvent("mystery_attempt", {
          week_id: week.id,
          attempt_number: after.attempts,
          correct: reduced.result.ok,
        });
        const hadBonus = allFlawlessOnTime(afterWeek);
        if (reduced.result.ok) {
          trackEvent("mystery_solved", {
            week_id: week.id,
            attempts_used: after.attempts,
            had_bonus_clue: hadBonus,
          });
        } else if (isWeekendFailed(after)) {
          trackEvent("mystery_failed", {
            week_id: week.id,
            attempts_used: after.attempts,
            had_bonus_clue: hadBonus,
          });
        }
      }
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
