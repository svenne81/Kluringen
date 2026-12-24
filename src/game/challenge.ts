import { WEEKDAY_MAX_ATTEMPTS, WEEKEND_MAX_ATTEMPTS } from "./attempts";
import { isPlayable, isWeekUnlocked } from "./calendar";
import { formatShortDuration } from "./timer";
import { WEEKDAY_IDS, type Slot, type WeekPack, type WeekdayId } from "./types";
import { weekById } from "./weeks";

export type ChallengePayload = {
  weekId: string;
  slot: Slot;
  attempts: number;
  seconds?: number;
  name?: string;
};

export type ChallengeComparison = {
  outcome: "win" | "tie" | "loss";
  headline: string;
  detail: string;
};

export const CHALLENGE_PARAM = "utmaning";
const MAX_NAME_LEN = 24;
const MAX_SECONDS = 86_400;

export function sanitizeChallengerName(raw: string | undefined | null): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw
    .replace(/[\u0000-\u001f\u007f<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME_LEN);
  return cleaned || undefined;
}

function isValidSlot(value: string): value is Slot {
  return value === "weekend" || (WEEKDAY_IDS as readonly string[]).includes(value);
}

/**
 * Build a short, 100% spoiler-free challenge link.
 * Never includes any puzzle answer, clue text or solution.
 */
export function encodeChallengeUrl(
  payload: ChallengePayload,
  origin = "https://veckansfall.se",
): string {
  const maxAttempts = payload.slot === "weekend" ? WEEKEND_MAX_ATTEMPTS : WEEKDAY_MAX_ATTEMPTS;
  const attempts = Math.max(1, Math.min(maxAttempts, Math.floor(payload.attempts)));
  const params = new URLSearchParams();
  params.set(CHALLENGE_PARAM, `${payload.weekId}-${payload.slot}`);
  params.set("f", String(attempts));
  if (typeof payload.seconds === "number" && Number.isFinite(payload.seconds) && payload.seconds >= 1) {
    params.set("t", String(Math.min(MAX_SECONDS, Math.floor(payload.seconds))));
  }
  const cleanName = sanitizeChallengerName(payload.name);
  if (cleanName) {
    params.set("n", cleanName);
  }
  const base = origin.replace(/\/+$/, "");
  return `${base}/?${params.toString()}`;
}

/** Parse a challenge query string. Returns null for any invalid or incomplete input. */
export function parseChallengeSearch(search: string): ChallengePayload | null {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(raw);
  const token = params.get(CHALLENGE_PARAM);
  if (!token) return null;

  const dash = token.indexOf("-");
  if (dash <= 0 || dash >= token.length - 1) return null;
  const weekId = token.slice(0, dash).trim();
  const slot = token.slice(dash + 1).trim();
  if (!weekById(weekId) || !isValidSlot(slot)) return null;

  const rawAttempts = params.get("f");
  if (!rawAttempts || !/^\d+$/.test(rawAttempts)) return null;
  const attempts = Number(rawAttempts);
  const maxAttempts = slot === "weekend" ? WEEKEND_MAX_ATTEMPTS : WEEKDAY_MAX_ATTEMPTS;
  if (!Number.isInteger(attempts) || attempts < 1 || attempts > maxAttempts) return null;

  const rawSeconds = params.get("t");
  let seconds: number | undefined;
  if (rawSeconds !== null && rawSeconds !== "") {
    if (!/^\d+$/.test(rawSeconds)) return null;
    const parsed = Number(rawSeconds);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_SECONDS) return null;
    seconds = parsed;
  }

  const name = sanitizeChallengerName(params.get("n"));
  return { weekId, slot, attempts, ...(seconds ? { seconds } : {}), ...(name ? { name } : {}) };
}

/**
 * Resolve a challenge from URL search params while strictly enforcing the
 * future-date lock so unpublished weeks or days are never leaked or opened early.
 */
export function resolvePlayableChallenge(
  search: string,
  preview: boolean,
  now: Date,
): { challenge: ChallengePayload; week: WeekPack } | null {
  const challenge = parseChallengeSearch(search);
  if (!challenge) return null;
  const week = weekById(challenge.weekId);
  if (!week) return null;
  if (!isWeekUnlocked(week, preview, now)) return null;
  if (!isPlayable(week, challenge.slot, preview, now)) return null;
  return { challenge, week };
}

export function formatChallengeScore(attempts: number, seconds?: number): string {
  const base = `${attempts} försök`;
  return seconds && seconds > 0 ? `${base} (${formatShortDuration(seconds)})` : base;
}

export function compareChallenge(
  challenge: ChallengePayload,
  own: { attempts: number; seconds?: number },
): ChallengeComparison {
  const challenger = challenge.name ?? "Utmanaren";
  const theirScore = formatChallengeScore(challenge.attempts, challenge.seconds);
  const yourScore = formatChallengeScore(own.attempts, own.seconds);

  if (own.attempts < challenge.attempts) {
    return {
      outcome: "win",
      headline: "Du vann utmaningen!",
      detail: `Ditt resultat: ${yourScore} mot ${challenger}s ${theirScore}.`,
    };
  }
  if (own.attempts > challenge.attempts) {
    return {
      outcome: "loss",
      headline: "Utmanaren var snäppet vassare!",
      detail: `${challenger} klarade det på ${theirScore}, du behövde ${yourScore}.`,
    };
  }

  // Equal attempts — compare time when both recorded solveSeconds
  if (own.seconds && challenge.seconds) {
    if (own.seconds < challenge.seconds) {
      return {
        outcome: "win",
        headline: "Du vann utmaningen!",
        detail: `Samma antal försök (${own.attempts}), men du var snabbare: ${formatShortDuration(own.seconds)} mot ${formatShortDuration(challenge.seconds)}.`,
      };
    }
    if (own.seconds > challenge.seconds) {
      return {
        outcome: "loss",
        headline: "Utmanaren var snäppet snabbare!",
        detail: `Samma antal försök (${own.attempts}), men ${challenger} hade tiden ${formatShortDuration(challenge.seconds)} mot din ${formatShortDuration(own.seconds)}.`,
      };
    }
  }

  return {
    outcome: "tie",
    headline: "Oavgjort!",
    detail: `Både du och ${challenger} klarade pusslet på ${yourScore}.`,
  };
}

export function challengeSlotLabel(slot: Slot): string {
  if (slot === "weekend") return "helgmysteriet";
  const names: Record<WeekdayId, string> = {
    mon: "måndagens kluring",
    tue: "tisdagens kluring",
    wed: "onsdagens kluring",
    thu: "torsdagens kluring",
    fri: "fredagens kluring",
  };
  return names[slot];
}
