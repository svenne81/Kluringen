import { SITE_NAME, SITE_URL } from "../config/site";
import { isoWeekLabel } from "./isoWeek";
import { allFlawlessOnTime, hintWasUsed, isDayFailed, isWeekendFailed } from "./attempts";
import { allWeekdayDates, stockholmYmd } from "./calendar";
import { weekSave } from "./storage";
import { WEEKDAY_IDS, type DaySave, type Save, type WeekPack, type WeekSave } from "./types";
import { WEEKS } from "./weeks";

const SHARE_CATCHPHRASE =
  "Veckansfall.se – för dig som gillar små klurigheter till vardagens kafferast eller ett mysterium till helgfrukosten!";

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

/** Compact week marker for the share header, e.g. "Vecka 52" → "v.52". */
export function compactWeekLabel(label: string): string {
  const vecka = label.trim().match(/^Vecka\s+(\d+)$/i);
  if (vecka) return `v.${vecka[1]}`;
  return label;
}

function latestPlayedDay(progress: WeekSave): DaySave | null {
  let latest: DaySave | null = null;
  for (const id of WEEKDAY_IDS) {
    const day = progress.days[id];
    if (day.solved || isDayFailed(day)) latest = day;
  }
  return latest;
}

function weekdayCommentary(progress: WeekSave, count: number): string {
  if (count === 5) {
    if (allOnTimeFirstTry(progress)) {
      return "Full pott på första försöket – alla fem ledtrådar och bonusledtråden i hamn inför helgens mysterium!";
    }
    return "Alla fem ledtrådar i hamn inför helgens mysterium! Spåren tätnar.";
  }
  const latest = latestPlayedDay(progress);
  if (latest && isDayFailed(latest)) {
    return "Fick ge mig på dagens kluring… men spåren lever inför helgens mysterium. Klarar du den?";
  }
  if (latest && latest.solved && latest.attempts === 1 && !hintWasUsed(latest)) {
    return "Spikad på första försöket – ännu en ledtråd till helgens mysterium!";
  }
  if (count > 0) {
    return "Ännu en ledtråd till helgens mysterium! Spåren tätnar.";
  }
  return "Samlar ledtrådar till helgens mysterium – hänger du på?";
}

function weekendProgressLine(progress: WeekSave, boxes: string): string {
  if (progress.weekend.solved) {
    return `${boxes} → ✅ Fallet uppklarat på ${progress.weekend.attempts} försök!`;
  }
  if (isWeekendFailed(progress.weekend)) {
    return `${boxes} → ❌ Fallet förblev olöst (${progress.weekend.attempts} försök)`;
  }
  return `${boxes} → 🔎 Jobbar på helgmysteriet (${progress.weekend.attempts} försök)`;
}

function weekendCommentary(progress: WeekSave): string {
  if (progress.weekend.solved && progress.weekend.attempts === 1) {
    return "Knäckt på första försöket! Klarar du veckans mysterium?";
  }
  if (progress.weekend.solved) {
    return "Mysteriet är uppklarat! Klarar du veckans fall?";
  }
  if (isWeekendFailed(progress.weekend)) {
    return "Veckans fall gick mig förbi… klarar du det?";
  }
  return "Spåren tätnar – klarar du helgens mysterium?";
}

function withMeta(line: string, streak: number, bonus: boolean): string {
  let next = line;
  if (streak > 0) next += ` · 🔥 ${streak} i rad`;
  if (bonus) next += ` · ⭐ Bonusledtråd`;
  return next;
}

function shareFooter(): string[] {
  return ["", SHARE_CATCHPHRASE, `👉 ${SITE_URL}`];
}

export function buildShare(save: Save, week: WeekPack, streak: number): string {
  const progress = weekSave(save, week.id);
  const boxes = WEEKDAY_IDS.map((id) => dayBox(progress.days[id])).join("");
  const count = clueCount(progress);
  const led = count === 1 ? "1/5 ledtråd" : `${count}/5 ledtrådar`;
  const weekendStarted = progress.weekend.solved || progress.weekend.attempts > 0;
  const bonus = allOnTimeFirstTry(progress);
  const header = `🔎 VECKANS FALL · ${isoWeekLabel(week.monday)}`;

  if (!weekendStarted) {
    return [
      header,
      withMeta(`${boxes} (${led})`, streak, bonus),
      weekdayCommentary(progress, count),
      ...shareFooter(),
    ].join("\n");
  }

  return [
    header,
    withMeta(weekendProgressLine(progress, boxes), streak, Boolean(progress.weekend.solved && bonus)),
    weekendCommentary(progress),
    ...shareFooter(),
  ].join("\n");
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
      await navigator.share({ title: SITE_NAME, text });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
    }
  }
  const ok = await copyText(text);
  return ok ? "copied" : "failed";
}
