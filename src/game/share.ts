import { WEEKDAY_IDS, type Save } from "./types";

export function clueCount(save: Save): number {
  return WEEKDAY_IDS.filter((id) => save.days[id].solved).length;
}

export function computeStreak(save: Save): number {
  let streak = 0;
  for (const id of WEEKDAY_IDS) {
    if (!save.days[id].solved) break;
    streak += 1;
  }
  if (streak === WEEKDAY_IDS.length && save.weekend.solved) streak += 1;
  return streak;
}

export function buildShare(save: Save, weekLabel: string): string {
  const boxes = WEEKDAY_IDS.map((id) => (save.days[id].solved ? "🟩" : "⬜")).join("");
  const count = clueCount(save);
  const led = count === 1 ? "1/5 ledtråd" : `${count}/5 ledtrådar`;
  let weekend: string;
  if (save.weekend.solved) {
    weekend = `Helgmysteriet: ✅ Löst på ${save.weekend.attempts} försök`;
  } else if (save.weekend.attempts > 0) {
    weekend = `Helgmysteriet: ❌ Inte löst (${save.weekend.attempts} försök)`;
  } else {
    weekend = "Helgmysteriet: ⬜ Olöst";
  }
  return `Kluringen ${weekLabel} 🔎\nVardagar: ${boxes} (${led})\n${weekend}`;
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
