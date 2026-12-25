import { addDays, isWeekUnlocked, stockholmYmd, weekSunday } from "./calendar";
import { computeStats } from "./stats";
import { weekSave } from "./storage";
import type { Save, WeekPack } from "./types";
import { WEEKS } from "./weeks";

export const SCOREBOARD_STORAGE_KEY = "veckansfall.scoreboard.v1";
export const SCOREBOARD_ROCKETS_KEY = "veckansfall.scoreboard.rockets.v1";

const DEFAULT_API = "https://api.veckansfall.se";

export function scoreboardApiBase(): string {
  const fromEnv = (import.meta.env?.VITE_SCOREBOARD_API_URL as string | undefined)?.trim();
  return (fromEnv || DEFAULT_API).replace(/\/+$/, "");
}

export type ScoreboardIdentity = {
  playerId: string;
  editToken: string;
  nickname: string;
  joined: boolean;
};

export type ScoreboardEntry = {
  rank: number;
  nickname: string;
  isMe?: boolean;
  weekendMs?: number;
  weekId?: string;
  totalSolvedDays?: number;
  currentDayStreak?: number;
  bestDayStreak?: number;
  currentWeekStreak?: number;
  bestWeekStreak?: number;
  firstTryNoHintCount?: number;
};

export type RocketScope = "current" | "previous" | "empty";

export type ScoreboardData = {
  activeWeekId: string;
  requestedWeekId: string;
  playerCount: number;
  rocket: { weekId: string; scope: RocketScope; entries: ScoreboardEntry[] };
  streak: { entries: ScoreboardEntry[] };
  sharpEye: { entries: ScoreboardEntry[] };
  me: null | {
    nickname: string;
    ranks: { rocket: number | null; streak: number | null; sharpEye: number | null };
    rocket: { weekId: string; weekendMs: number } | null;
  };
};

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; error: string; code?: string };

const OFFLINE_MESSAGE = "Topplistan går inte att nå just nu. Ditt spel påverkas inte – försök igen om en stund.";

function randomToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function newUuid(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function loadIdentity(): ScoreboardIdentity | null {
  try {
    const raw = localStorage.getItem(SCOREBOARD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ScoreboardIdentity>;
    if (typeof parsed.playerId !== "string" || typeof parsed.editToken !== "string") return null;
    return {
      playerId: parsed.playerId,
      editToken: parsed.editToken,
      nickname: typeof parsed.nickname === "string" ? parsed.nickname : "",
      joined: Boolean(parsed.joined),
    };
  } catch {
    return null;
  }
}

export function saveIdentity(identity: ScoreboardIdentity | null): void {
  try {
    if (identity) localStorage.setItem(SCOREBOARD_STORAGE_KEY, JSON.stringify(identity));
    else localStorage.removeItem(SCOREBOARD_STORAGE_KEY);
  } catch {
    /* Privat läge eller full lagring ska inte krascha spelet. */
  }
}

/** Skapar (eller återanvänder) ett anonymt spelar-ID och en spelarnyckel i webbläsaren. */
export function ensureIdentity(): ScoreboardIdentity {
  const existing = loadIdentity();
  if (existing) return existing;
  const fresh: ScoreboardIdentity = { playerId: newUuid(), editToken: randomToken(), nickname: "", joined: false };
  saveIdentity(fresh);
  return fresh;
}

function loadSyncedRockets(): Record<string, number> {
  try {
    const raw = localStorage.getItem(SCOREBOARD_ROCKETS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function markRocketSynced(weekId: string, ms: number): void {
  try {
    const all = loadSyncedRockets();
    all[weekId] = ms;
    localStorage.setItem(SCOREBOARD_ROCKETS_KEY, JSON.stringify(all));
  } catch {
    /* ignorera */
  }
}

function clearSyncedRockets(): void {
  try {
    localStorage.removeItem(SCOREBOARD_ROCKETS_KEY);
  } catch {
    /* ignorera */
  }
}

async function call<T>(path: string, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);
    const response = await fetch(`${scoreboardApiBase()}${path}`, { ...init, signal: controller.signal });
    window.clearTimeout(timer);
    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }
    if (!response.ok) {
      const err = body as { error?: string; code?: string } | null;
      return {
        ok: false,
        status: response.status,
        error: err?.error ?? (response.status === 429 ? "För många försök. Vänta en stund." : OFFLINE_MESSAGE),
        code: err?.code,
      };
    }
    return { ok: true, data: body as T };
  } catch {
    return { ok: false, status: 0, error: OFFLINE_MESSAGE };
  }
}

export function fetchScoreboard(weekId?: string, playerId?: string): Promise<ApiResult<ScoreboardData>> {
  const params = new URLSearchParams();
  if (weekId) params.set("week", weekId);
  if (playerId) params.set("playerId", playerId);
  const query = params.toString();
  return call<ScoreboardData>(`/api/scoreboard${query ? `?${query}` : ""}`);
}

export type WeekStreaks = { currentWeekStreak: number; bestWeekStreak: number };

/**
 * Veckor i rad: sammanhängande veckor där helgmysteriet är löst.
 * Den pågående veckan bryter inte sviten förrän den är över.
 */
export function computeWeekStreaks(save: Save, now: Date, preview: boolean, weeks: WeekPack[] = WEEKS): WeekStreaks {
  const today = stockholmYmd(now);
  const unlocked = weeks.filter((week) => isWeekUnlocked(week, preview, now));
  const solved = unlocked.map((week) => weekSave(save, week.id).weekend.solved);
  let best = 0;
  let run = 0;
  for (const s of solved) {
    run = s ? run + 1 : 0;
    if (run > best) best = run;
  }
  let index = solved.length - 1;
  if (index >= 0) {
    const last = unlocked[index];
    const weekendStillOpen = today <= weekSunday(last) && today >= addDays(last.monday, 5);
    const weekendNotYetOpen = today < addDays(last.monday, 5);
    if (!solved[index] && (weekendStillOpen || weekendNotYetOpen)) index -= 1;
  }
  let current = 0;
  for (let i = index; i >= 0; i -= 1) {
    if (!solved[i]) break;
    current += 1;
  }
  return { currentWeekStreak: current, bestWeekStreak: Math.max(best, current) };
}

export type PlayerStatsPayload = {
  totalSolvedDays: number;
  currentDayStreak: number;
  bestDayStreak: number;
  currentWeekStreak: number;
  bestWeekStreak: number;
  firstTryNoHintCount: number;
};

export function buildPlayerStats(save: Save, now: Date, preview: boolean, weeks: WeekPack[] = WEEKS): PlayerStatsPayload {
  const stats = computeStats(save, now, preview, weeks);
  const weekStreaks = computeWeekStreaks(save, now, preview, weeks);
  return {
    totalSolvedDays: stats.totalSolved,
    currentDayStreak: stats.currentStreak,
    bestDayStreak: stats.longestStreak,
    currentWeekStreak: weekStreaks.currentWeekStreak,
    bestWeekStreak: weekStreaks.bestWeekStreak,
    firstTryNoHintCount: stats.firstTryWeekdays,
  };
}

export type RocketPayload = { weekId: string; weekendMs: number; noHints: true };

/**
 * Helgmysterier lösta med tidtagning på (solveSeconds sparas bara då).
 * Helgmysteriet har ingen egen ledtrådsknapp, så en tidtagen lösning räknas som utan ledtråd.
 */
export function collectRockets(save: Save, weeks: WeekPack[] = WEEKS): RocketPayload[] {
  const out: RocketPayload[] = [];
  for (const week of weeks) {
    const weekend = weekSave(save, week.id).weekend;
    const ms = (weekend.solveSeconds ?? 0) * 1000;
    if (weekend.solved && ms >= 5000 && ms <= 21600000) {
      out.push({ weekId: week.id, weekendMs: ms, noHints: true });
    }
  }
  return out;
}

type SyncResponse = { ok: true; registered: boolean; nickname: string; rocket: string };

async function postSync(identity: ScoreboardIdentity, nickname: string, stats: PlayerStatsPayload, rocket: RocketPayload | null) {
  return call<SyncResponse>("/api/scoreboard/sync", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      playerId: identity.playerId,
      editToken: identity.editToken,
      nickname,
      stats,
      ...(rocket ? { rocket } : {}),
    }),
  });
}

/** Går med på topplistan (eller byter smeknamn) och skickar aktuell statistik. */
export async function joinScoreboard(
  nickname: string,
  save: Save,
  now: Date,
  preview: boolean,
): Promise<ApiResult<{ nickname: string }>> {
  const identity = ensureIdentity();
  const stats = buildPlayerStats(save, now, preview);
  const rockets = collectRockets(save);
  const first = await postSync(identity, nickname, stats, rockets[0] ?? null);
  if (!first.ok) return first;
  if (rockets[0]) markRocketSynced(rockets[0].weekId, rockets[0].weekendMs);
  for (const rocket of rockets.slice(1)) {
    const res = await postSync(identity, first.data.nickname, stats, rocket);
    if (res.ok) markRocketSynced(rocket.weekId, rocket.weekendMs);
  }
  saveIdentity({ ...identity, nickname: first.data.nickname, joined: true });
  return { ok: true, data: { nickname: first.data.nickname } };
}

let syncInFlight: Promise<void> | null = null;

/** Synkar i bakgrunden om spelaren har gått med. Fel sväljs så att spelet aldrig påverkas. */
export function autoSyncScoreboard(save: Save, now: Date, preview: boolean): Promise<void> {
  const identity = loadIdentity();
  if (!identity || !identity.joined) return Promise.resolve();
  if (syncInFlight) return syncInFlight;
  syncInFlight = (async () => {
    try {
      const stats = buildPlayerStats(save, now, preview);
      const synced = loadSyncedRockets();
      const pending = collectRockets(save).filter((rocket) => synced[rocket.weekId] === undefined);
      const first = await postSync(identity, identity.nickname, stats, pending[0] ?? null);
      if (!first.ok) {
        // 403 = nyckeln gäller inte längre (t.ex. borttagen från annan flik). Låt spelaren gå med igen.
        return;
      }
      if (pending[0] && first.data.rocket !== undefined) markRocketSynced(pending[0].weekId, pending[0].weekendMs);
      for (const rocket of pending.slice(1)) {
        const res = await postSync(identity, identity.nickname, stats, rocket);
        if (res.ok) markRocketSynced(rocket.weekId, rocket.weekendMs);
      }
    } catch {
      /* tyst */
    } finally {
      syncInFlight = null;
    }
  })();
  return syncInFlight;
}

export async function leaveScoreboard(): Promise<ApiResult<{ deleted: boolean }>> {
  const identity = loadIdentity();
  if (!identity) return { ok: true, data: { deleted: false } };
  const result = await call<{ deleted: boolean }>("/api/scoreboard/me", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ playerId: identity.playerId, editToken: identity.editToken }),
  });
  if (result.ok || result.status === 403) {
    // Vid 403 finns ingen giltig plats kvar för den här nyckeln; rensa lokalt ändå.
    saveIdentity(null);
    clearSyncedRockets();
    if (!result.ok && result.status === 403) return { ok: true, data: { deleted: false } };
  }
  return result;
}

export function formatMs(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const hours = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hours > 0) return `${hours} h ${String(mins).padStart(2, "0")} min`;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function weekLabel(weekId: string, weeks: WeekPack[] = WEEKS): string {
  const week = weeks.find((item) => item.id === weekId);
  return week ? week.season : weekId;
}
