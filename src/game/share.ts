import { SITE_NAME, SITE_URL } from "../config/site";
import { allFlawlessOnTime, isDayFailed, isWeekendFailed } from "./attempts";
import { allWeekdayDates, stockholmYmd } from "./calendar";
import { weekSave } from "./storage";
import { WEEKDAY_IDS, type Save, type WeekPack, type WeekSave } from "./types";
import { WEEKS } from "./weeks";

export function clueCount(week: WeekSave): number {
  return WEEKDAY_IDS.filter((id) => week.days[id].solved).length;
}

export function allOnTime(week: WeekSave): boolean {
  return WEEKDAY_IDS.every((id) => week.days[id].solved && week.days[id].onTime);
}

export function allOnTimeFirstTry(week: WeekSave): boolean {
  return allFlawlessOnTime(week);
}

export function anyCatchUp(week: WeekSave): boolean {
  return WEEKDAY_IDS.some((id) => week.days[id].solved && !week.days[id].onTime);
}

/**
 * Daglig svit: sammanhängande vardagskluringar lösta på rätt Stockholmsdag.
 * Helgen räknas inte. Om dagens vardag ännu inte är löst lever sviten vidare
 * från föregående vardag.
 */
export function computeStreak(save: Save, now: Date, weeks: WeekPack[] = WEEKS): number {
  const today = stockholmYmd(now);
  const days = allWeekdayDates(weeks).filter((item) => item.date <= today);
  if (days.length === 0) return 0;

  let index = days.length - 1;
  const latest = days[index];
  const latestSave = weekSave(save, latest.week.id).days[latest.id];
  if (latest.date === today && !latestSave.solved) index -= 1;

  let streak = 0;
  for (let i = index; i >= 0; i -= 1) {
    const item = days[i];
    const day = weekSave(save, item.week.id).days[item.id];
    if (!day.solved || !day.onTime) break;
    streak += 1;
  }
  return streak;
}

function dayBox(day: WeekSave["days"][keyof WeekSave["days"]]): string {
  if (isDayFailed(day)) return "🟥";
  if (!day.solved) return "⬜";
  return day.onTime ? "🟩" : "🟨";
}

export function buildShare(save: Save, week: WeekPack, streak: number): string {
  const progress = weekSave(save, week.id);
  const boxes = WEEKDAY_IDS.map((id) => dayBox(progress.days[id])).join("");
  const count = clueCount(progress);
  const led = count === 1 ? "1/5 ledtråd" : `${count}/5 ledtrådar`;
  let weekend: string;
  if (progress.weekend.solved) {
    weekend = `Helgmysteriet: ✅ Löst på ${progress.weekend.attempts} försök`;
  } else if (isWeekendFailed(progress.weekend)) {
    weekend = `Helgmysteriet: ❌ Fallet förblev olöst (${progress.weekend.attempts} försök)`;
  } else if (progress.weekend.attempts > 0) {
    weekend = `Helgmysteriet: ❌ Inte löst (${progress.weekend.attempts} försök)`;
  } else {
    weekend = "Helgmysteriet: ⬜ Olöst";
  }
  const lines = [`${SITE_NAME} ${week.label} 🔎`, `Vardagar: ${boxes} (${led})`];
  if (streak > 0) lines.push(`Svit: ${streak}`);
  lines.push(weekend, SITE_URL);
  return lines.join("\n");
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Fall through to the manual selection path. */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export async function shareProgress(text: string): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: SITE_NAME, text, url: SITE_URL });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
    }
  }
  const ok = await copyText(text);
  return ok ? "copied" : "failed";
}
