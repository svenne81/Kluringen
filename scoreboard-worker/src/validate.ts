/**
 * Rena validerings- och modereringsfunktioner för topplistan.
 * Används av Workern och av enhetstesterna (inga Cloudflare-beroenden).
 */

export const SITE_START = "2026-12-14"; // måndag, vecka 1 (v1)
export const TOTAL_WEEKS = 34;
export const MIN_ROCKET_MS = 5000;
export const MAX_ROCKET_MS = 21600000;
export const TOP_LIMIT = 20;

const DAY_MS = 86400000;

export function stockholmYmd(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function ymdToUtc(ymd: string): number {
  const [y, m, d] = ymd.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}


export type CalendarBounds = {
  today: string;
  /** Antal upplåsta vardagskluringar (mån–fre) hittills. */
  unlockedWeekdays: number;
  /** Antal upplåsta helgmysterier hittills (öppnas lördag). */
  unlockedWeekends: number;
  unlockedDays: number;
  unlockedWeeks: number;
  /** Aktuell vecka, t.ex. "v2". */
  activeWeekId: string;
  /** Högsta veckonummer som har börjat. */
  maxStartedWeek: number;
};

export function calendarBounds(now: Date): CalendarBounds {
  const today = stockholmYmd(now);
  const start = ymdToUtc(SITE_START);
  const end = ymdToUtc(today);
  let weekdays = 0;
  let weekends = 0;
  if (end >= start) {
    for (let t = start; t <= end; t += DAY_MS) {
      const dow = new Date(t).getUTCDay(); // 0 = söndag
      if (dow >= 1 && dow <= 5) weekdays += 1;
      if (dow === 6) weekends += 1;
    }
  }
  const daysSinceStart = Math.floor((end - start) / DAY_MS);
  const started = daysSinceStart < 0 ? 1 : Math.floor(daysSinceStart / 7) + 1;
  const maxStartedWeek = Math.min(TOTAL_WEEKS, Math.max(1, started));
  return {
    today,
    unlockedWeekdays: weekdays,
    unlockedWeekends: weekends,
    unlockedDays: weekdays + weekends,
    unlockedWeeks: maxStartedWeek,
    activeWeekId: `v${maxStartedWeek}`,
    maxStartedWeek,
  };
}

export function weekNumber(weekId: unknown): number | null {
  if (typeof weekId !== "string") return null;
  const m = /^v([1-9][0-9]?)$/.exec(weekId);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1 && n <= TOTAL_WEEKS ? n : null;
}

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuidV4(value: unknown): value is string {
  return typeof value === "string" && UUID_V4.test(value);
}

export function isEditToken(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{32,128}$/.test(value);
}

export type NicknameResult =
  | { ok: true; nickname: string }
  | { ok: false; error: string };

/** Svenska och engelska svordomar/skällsord. Jämförs mot normaliserat smeknamn. */
const BLOCKED_WORDS = [
  // svenska
  "fitta", "fitt", "kuk", "kuken", "kuksug", "hora", "horunge", "horung", "knulla", "knull",
  "jävla", "javla", "jävlar", "javlar", "helvete", "helvetes", "skit", "skitstövel", "fan",
  "bög", "bog", "bögjävel", "mongo", "cp", "neger", "svartskalle", "blatte", "blattar",
  "hora", "slyna", "subba", "rövhål", "rovhal", "arsle", "arslet", "piss", "skitunge",
  "jävla", "fan", "förbannad", "kuksugare", "fitthuvud", "horunge", "äckel",
  // engelska
  "fuck", "fucker", "fucking", "shit", "bitch", "cunt", "dick", "cock", "pussy", "asshole",
  "bastard", "slut", "whore", "nigger", "nigga", "faggot", "fag", "retard", "twat", "wanker",
  "motherfucker", "dickhead", "bollocks", "prick",
];

/** Korta ord som bara blockeras när de står som eget ord (annars falska träffar). */
const BLOCKED_EXACT_TOKENS = new Set(["fan", "cp", "fag", "dick", "cock", "bog", "bög", "piss", "skit", "prick"]);

const LEET: Record<string, string> = {
  "0": "o",
  "1": "i",
  "3": "e",
  "4": "a",
  "5": "s",
  "7": "t",
  "@": "a",
  "$": "s",
  "!": "i",
};

function foldChar(ch: string): string {
  // Behåll å/ä/ö men vik andra diakriter (é → e).
  if ("åäö".includes(ch)) return ch;
  return ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function normalizeForModeration(nickname: string): { joined: string; tokens: string[] } {
  const lower = nickname.toLocaleLowerCase("sv-SE");
  const tokensRaw = lower.split(/[\s_-]+/).filter(Boolean);
  const clean = (s: string) =>
    Array.from(s)
      .map((ch) => LEET[ch] ?? ch)
      .map(foldChar)
      .join("")
      .replace(/(.)\1{2,}/g, "$1$1");
  const tokens = tokensRaw.map(clean);
  const joined = clean(lower.replace(/[\s_-]+/g, ""));
  return { joined, tokens };
}

export function containsProfanity(nickname: string): boolean {
  const { joined, tokens } = normalizeForModeration(nickname);
  const collapsed = joined.replace(/(.)\1+/g, "$1");
  for (const word of BLOCKED_WORDS) {
    if (BLOCKED_EXACT_TOKENS.has(word)) {
      if (tokens.includes(word)) return true;
      const w = word.replace(/(.)\1+/g, "$1");
      if (collapsed === w) return true;
      continue;
    }
    if (joined.includes(word)) return true;
    const w = word.replace(/(.)\1+/g, "$1");
    if (w.length >= 4 && collapsed.includes(w)) return true;
  }
  return false;
}

const NICKNAME_CHARS = /^[A-Za-zÅÄÖåäö0-9 _-]+$/;

export function validateNickname(input: unknown): NicknameResult {
  if (typeof input !== "string") return { ok: false, error: "Skriv ett smeknamn." };
  const nickname = input.replace(/\s+/g, " ").trim();
  const length = Array.from(nickname).length;
  if (length < 2) return { ok: false, error: "Smeknamnet måste vara minst 2 tecken." };
  if (length > 20) return { ok: false, error: "Smeknamnet får vara högst 20 tecken." };
  if (!NICKNAME_CHARS.test(nickname)) {
    return { ok: false, error: "Smeknamnet får bara innehålla bokstäver, siffror, mellanslag, bindestreck och understreck." };
  }
  if (!/[A-Za-zÅÄÖåäö0-9]/.test(nickname)) {
    return { ok: false, error: "Smeknamnet måste innehålla minst en bokstav eller siffra." };
  }
  if (containsProfanity(nickname)) {
    return { ok: false, error: "Smeknamnet innehåller ord som inte passar på topplistan. Välj ett annat smeknamn." };
  }
  return { ok: true, nickname };
}

export type StatsInput = {
  totalSolvedDays: number;
  currentDayStreak: number;
  bestDayStreak: number;
  currentWeekStreak: number;
  bestWeekStreak: number;
  firstTryNoHintCount: number;
};

export type StatsResult = { ok: true; stats: StatsInput } | { ok: false; error: string };

function intOrNull(value: unknown): number | null {
  if (value === undefined || value === null) return 0;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0) return null;
  return value;
}

export function validateStats(raw: unknown, bounds: CalendarBounds): StatsResult {
  const src = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const fields: (keyof StatsInput)[] = [
    "totalSolvedDays",
    "currentDayStreak",
    "bestDayStreak",
    "currentWeekStreak",
    "bestWeekStreak",
    "firstTryNoHintCount",
  ];
  const out = {} as StatsInput;
  for (const f of fields) {
    const v = intOrNull(src[f]);
    if (v === null) return { ok: false, error: "Ogiltig statistik." };
    out[f] = v;
  }
  // Liten marginal (+1) för dygnsgränser/klockskillnad.
  const dayCap = bounds.unlockedWeekdays + 1;
  const allCap = bounds.unlockedDays + 1;
  const weekCap = bounds.unlockedWeeks + 1;
  if (out.totalSolvedDays > allCap) return { ok: false, error: "Statistiken ser orimlig ut för antalet öppnade dagar." };
  if (out.currentDayStreak > dayCap || out.bestDayStreak > dayCap) {
    return { ok: false, error: "Sviten ser orimlig ut för antalet öppnade dagar." };
  }
  if (out.firstTryNoHintCount > dayCap) {
    return { ok: false, error: "Antalet kluringar på första försöket ser orimligt ut." };
  }
  if (out.currentWeekStreak > weekCap || out.bestWeekStreak > weekCap) {
    return { ok: false, error: "Veckosviten ser orimlig ut." };
  }
  if (out.currentDayStreak > out.bestDayStreak) out.bestDayStreak = out.currentDayStreak;
  if (out.currentWeekStreak > out.bestWeekStreak) out.bestWeekStreak = out.currentWeekStreak;
  if (out.firstTryNoHintCount > out.totalSolvedDays) {
    return { ok: false, error: "Statistiken ser orimlig ut." };
  }
  return { ok: true, stats: out };
}

export type RocketInput = { weekId: string; weekendMs: number; noHints: true };
export type RocketResult = { ok: true; rocket: RocketInput } | { ok: false; error: string };

export function validateRocket(raw: unknown, bounds: CalendarBounds): RocketResult {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Ogiltigt raketresultat." };
  const src = raw as Record<string, unknown>;
  const n = weekNumber(src.weekId);
  if (n === null) return { ok: false, error: "Okänd vecka." };
  if (n > bounds.maxStartedWeek) return { ok: false, error: "Veckan har inte börjat än." };
  const ms = src.weekendMs;
  if (typeof ms !== "number" || !Number.isFinite(ms) || !Number.isInteger(ms)) {
    return { ok: false, error: "Ogiltig tid." };
  }
  if (ms < MIN_ROCKET_MS || ms > MAX_ROCKET_MS) {
    return { ok: false, error: "Tiden ligger utanför det rimliga intervallet (5 sekunder till 6 timmar)." };
  }
  if (src.noHints !== true) {
    return { ok: false, error: "Bara helgmysterier lösta utan ledtråd räknas i Veckans raket." };
  }
  return { ok: true, rocket: { weekId: `v${n}`, weekendMs: ms, noHints: true } };
}

export function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (origin === "https://veckansfall.se" || origin === "https://www.veckansfall.se") return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/.test(origin);
}
