import type { EvidenceView } from "@/game/view";
import { t, type Locale } from "@/i18n";

export const INTRO_SEEN_KEY = "vf-stora-intro-seen";

export function hasSeenGameIntro(storage?: Pick<Storage, "getItem"> | null): boolean {
  const store = storage === undefined ? (typeof window !== "undefined" ? window.localStorage : null) : storage;
  if (!store) return false;
  try {
    return store.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function markGameIntroSeen(storage?: Pick<Storage, "setItem"> | null): void {
  const store = storage === undefined ? (typeof window !== "undefined" ? window.localStorage : null) : storage;
  if (!store) return;
  try {
    store.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function seenEvidenceStorageKey(roomCode: string): string {
  return `vf-stora-seen-ev-${roomCode.trim().toUpperCase()}`;
}

export function loadSeenEvidenceIds(roomCode: string, storage?: Pick<Storage, "getItem"> | null): string[] {
  const store = storage === undefined ? (typeof window !== "undefined" ? window.localStorage : null) : storage;
  if (!store || !roomCode.trim()) return [];
  try {
    const raw = store.getItem(seenEvidenceStorageKey(roomCode));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveSeenEvidenceIds(
  roomCode: string,
  ids: readonly string[],
  storage?: Pick<Storage, "setItem"> | null,
): void {
  const store = storage === undefined ? (typeof window !== "undefined" ? window.localStorage : null) : storage;
  if (!store || !roomCode.trim()) return;
  try {
    const unique = Array.from(new Set(ids));
    store.setItem(seenEvidenceStorageKey(roomCode), JSON.stringify(unique));
  } catch {
    // Ignore storage errors
  }
}

export function computeUnreadEvidence(
  evidence: readonly Pick<EvidenceView, "id" | "stage">[],
  seenIds: readonly string[],
): { unreadIds: string[]; unreadCount: number; latestStage: number | null } {
  const seen = new Set(seenIds);
  const unread = evidence.filter((item) => !seen.has(item.id));
  const latestStage = unread.reduce<number | null>(
    (max, item) => (max === null || item.stage > max ? item.stage : max),
    null,
  );
  return {
    unreadIds: unread.map((item) => item.id),
    unreadCount: unread.length,
    latestStage,
  };
}

export function computePhotoClueStats(
  item: Pick<EvidenceView, "photo" | "foundClueIds">,
): { total: number; found: number; allFound: boolean } | null {
  const clues = item.photo?.hiddenClues;
  if (!clues || clues.length === 0) return null;
  const foundSet = new Set(item.foundClueIds);
  const found = clues.filter((c) => foundSet.has(c.id)).length;
  return {
    total: clues.length,
    found,
    allFound: found >= clues.length,
  };
}

/**
 * Etikett på fotobevisets kort under pågående spel.
 * Visar bara antal FUNNA dolda ledtrådar — aldrig totalen, så spelarna
 * inte vet hur många som finns eller när alla är hittade.
 */
export function photoClueBadgeLabel(found: number, locale?: Locale): string {
  if (found <= 0) return t("photo.cluesBadgeNone", undefined, locale);
  if (found === 1) return t("photo.cluesBadgeOne", { found }, locale);
  return t("photo.cluesBadgeMany", { found }, locale);
}

/** Räknare i PhotoInspector under pågående spel: bara antal funna, aldrig totalen. */
export function photoClueFoundCountLabel(found: number, locale?: Locale): string {
  if (found <= 0) return t("photo.cluesFoundZero", undefined, locale);
  if (found === 1) return t("photo.cluesFoundOne", undefined, locale);
  return t("photo.cluesFoundMany", { found }, locale);
}

export interface TvAudioStateLike {
  clipId: string | null;
  playing: boolean;
  updatedAt: string;
}

export function tvAudioPlaybackKey(audio: TvAudioStateLike | null | undefined): string | null {
  if (!audio?.clipId) return null;
  return `${audio.clipId}|${audio.updatedAt}`;
}

export function isTvClipActive(
  audio: TvAudioStateLike | null | undefined,
  finishedPlaybackKey: string | null,
): boolean {
  if (!audio?.playing || !audio.clipId) return false;
  const key = tvAudioPlaybackKey(audio);
  return key !== null && finishedPlaybackKey !== key;
}

export function getVisibleTvStageIntro(
  audio: TvAudioStateLike | null | undefined,
  finishedPlaybackKey: string | null,
  parseStageIntro: (clipId: string) => number | null,
): number | null {
  if (!isTvClipActive(audio, finishedPlaybackKey) || !audio?.clipId) return null;
  return parseStageIntro(audio.clipId);
}

/* ==========================================================================
   Atmospheric case intro video (Nordic noir clip at the start of Etapp 1)
   ========================================================================== */

export const CASE_INTRO_VIDEO_SEEN_PREFIX = "stora-mysterier-intro-seen-";

export function caseIntroVideoSeenKey(roomCode: string): string {
  return `${CASE_INTRO_VIDEO_SEEN_PREFIX}${roomCode.trim().toUpperCase()}`;
}

type ReadableStorage = Pick<Storage, "getItem">;
type WritableStorage = Pick<Storage, "setItem">;

function browserStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function hasSeenCaseIntroVideo(roomCode: string, storage?: ReadableStorage | null): boolean {
  const store = storage === undefined ? browserStorage() : storage;
  if (!store || !roomCode.trim()) return false;
  try {
    return store.getItem(caseIntroVideoSeenKey(roomCode)) === "1";
  } catch {
    return false;
  }
}

export function markCaseIntroVideoSeen(roomCode: string, storage?: WritableStorage | null): void {
  const store = storage === undefined ? browserStorage() : storage;
  if (!store || !roomCode.trim()) return;
  try {
    store.setItem(caseIntroVideoSeenKey(roomCode), "1");
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export interface CaseIntroVideoView {
  code: string;
  status: string;
  introVideoUrl?: string | null;
  stages: { number: number; completed: boolean }[];
}

/** True while the investigation is in Etapp 1 (active and no stage completed yet). */
export function isAtFirstStage(view: Pick<CaseIntroVideoView, "status" | "stages">): boolean {
  if (view.status !== "active") return false;
  return !view.stages.some((stage) => stage.completed);
}

/**
 * The intro clip auto-plays once per room, only when the game is in active play
 * at Etapp 1 and this room has not shown it on this device before.
 */
export function shouldAutoPlayCaseIntroVideo(
  view: CaseIntroVideoView | null | undefined,
  storage?: ReadableStorage | null,
): boolean {
  if (!view || !view.introVideoUrl) return false;
  if (!isAtFirstStage(view)) return false;
  return !hasSeenCaseIntroVideo(view.code, storage);
}
