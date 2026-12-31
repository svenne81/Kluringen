import { getCombinedStageAnswers } from "../cases/localize";
import { getCase, requireCase } from "../cases/registry";
import type { CaseStage, HintLevel, MysteryCase } from "../cases/types";
import { parseStageIntroClipId, parseTestimonyClipId, resolveClip, stageIntroClipId } from "./audio";
import { RESOLUTION_STEP_COUNT, introVideoCandidates, resolutionVideoCandidates, selectStageHint } from "./resolution";
import { answersMatch, normalizeNote, sameEvidenceSet } from "./normalize";
import { gradeProsecution } from "./prosecution-grading";
import { fragmentIndexesForSlot } from "./split";
import type { BoardFilter, BoardFilterCategory, BoardLink, BoardNote, BoardNoteColor, GameError, OnboardingState, PlayerSlot, RoomState, SoundscapeState, SuspectNote, TvState, TvVideoKind, TvView } from "./types";

export const CODE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const MAX_PHONES = 4;
export const PRESENCE_MS = 20_000;
export const TV_PRESENCE_MS = 12_000;
export const COOLDOWN_MS = 40_000;
export const START_CREDIBILITY = 100;
export const DEFAULT_SOUNDSCAPE: SoundscapeState = {
  ambientEnabled: true,
  cuesEnabled: true,
  ambientVolume: 0.2,
};

export function normalizeSoundscape(input?: Partial<SoundscapeState> | null): SoundscapeState {
  const rawVol = typeof input?.ambientVolume === "number" && Number.isFinite(input.ambientVolume)
    ? input.ambientVolume
    : DEFAULT_SOUNDSCAPE.ambientVolume;
  const ambientVolume = Math.round(Math.max(0, Math.min(1, rawVol)) * 100) / 100;
  return {
    ambientEnabled: typeof input?.ambientEnabled === "boolean" ? input.ambientEnabled : DEFAULT_SOUNDSCAPE.ambientEnabled,
    cuesEnabled: typeof input?.cuesEnabled === "boolean" ? input.cuesEnabled : DEFAULT_SOUNDSCAPE.cuesEnabled,
    ambientVolume,
  };
}

export function applySoundscapePatch(
  roomInput: RoomState,
  patch: { ambientEnabled?: boolean; cuesEnabled?: boolean; ambientVolume?: number },
): RoomState {
  const room = hydrateRoom(roomInput);
  const current = normalizeSoundscape(room.soundscape);
  const next = normalizeSoundscape({
    ambientEnabled: patch.ambientEnabled ?? current.ambientEnabled,
    cuesEnabled: patch.cuesEnabled ?? current.cuesEnabled,
    ambientVolume: patch.ambientVolume ?? current.ambientVolume,
  });
  if (
    next.ambientEnabled === current.ambientEnabled &&
    next.cuesEnabled === current.cuesEnabled &&
    next.ambientVolume === current.ambientVolume
  ) {
    return room;
  }
  return bump({ ...room, soundscape: next });
}
export const FULL_LOBBY_MESSAGE =
  "Max 4 mobiler per utredning — hjälps åt vid en ansluten mobil!";

const TV_VIEWS: TvView[] = ["tavla", "karta", "misstankta", "tidslinje", "bevis", "forhor"];
export const MAX_BOARD_LINKS = 30;
export const MAX_BOARD_LINK_LABEL = 40;
export const MAX_BOARD_NOTES = 12;
export const MAX_BOARD_NOTE_TEXT = 120;
export const BOARD_NOTE_COLORS: BoardNoteColor[] = ["yellow", "pink", "mint"];
export const BOARD_FILTER_CATEGORIES: BoardFilterCategory[] = ["suspects", "photos", "documents", "audio", "notes"];

export function normalizeBoardFilter(raw: unknown): BoardFilter {
  if (!raw || typeof raw !== "object") return { kind: "all" };
  const candidate = raw as { kind?: unknown; stage?: unknown; category?: unknown };
  if (candidate.kind === "stage" && typeof candidate.stage === "number" && Number.isFinite(candidate.stage)) {
    const stage = Math.trunc(candidate.stage);
    if (stage >= 1) return { kind: "stage", stage };
  }
  if (
    candidate.kind === "category" &&
    typeof candidate.category === "string" &&
    BOARD_FILTER_CATEGORIES.includes(candidate.category as BoardFilterCategory)
  ) {
    return { kind: "category", category: candidate.category as BoardFilterCategory };
  }
  return { kind: "all" };
}

function isValidBoardCardId(room: RoomState, cardId: string): boolean {
  if (cardId === "rod-trad" || cardId === "senaste-tidslinjen") return true;
  if (room.unlockedEvidenceIds.includes(cardId)) return true;
  if (cardId.startsWith("suspect:")) {
    const suspectId = cardId.slice("suspect:".length);
    return requireCase(room.caseId).suspects.some((suspect) => suspect.id === suspectId);
  }
  return (room.boardNotes ?? []).some((note) => note.id === cardId);
}

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

export function normalizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, " ").slice(0, 24);
}

export function isExpired(activatedAt: string, now: Date): boolean {
  return now.getTime() - new Date(activatedAt).getTime() > CODE_TTL_MS;
}

export function normalizeOnboarding(raw: Partial<OnboardingState> | undefined, status: RoomState["status"]): OnboardingState {
  if (!raw) {
    const legacy = status !== "lobby";
    return {
      legacyUnlocked: legacy,
      briefingSeen: legacy,
      seenSuspectIds: [],
      seenEvidenceIds: [],
      seenTestimonyIds: [],
      clickedGlowIds: [],
    };
  }
  return {
    legacyUnlocked: Boolean(raw.legacyUnlocked),
    briefingSeen: Boolean(raw.briefingSeen || raw.legacyUnlocked),
    seenSuspectIds: Array.isArray(raw.seenSuspectIds) ? unique(raw.seenSuspectIds.filter((x): x is string => typeof x === "string")) : [],
    seenEvidenceIds: Array.isArray(raw.seenEvidenceIds) ? unique(raw.seenEvidenceIds.filter((x): x is string => typeof x === "string")) : [],
    seenTestimonyIds: Array.isArray(raw.seenTestimonyIds) ? unique(raw.seenTestimonyIds.filter((x): x is string => typeof x === "string")) : [],
    clickedGlowIds: Array.isArray(raw.clickedGlowIds) ? unique(raw.clickedGlowIds.filter((x): x is string => typeof x === "string")) : [],
  };
}


const DEFAULT_VIEWPORT = { scale: 1, x: 0, y: 0 };

export function normalizeTvRemote(raw: TvState["remote"] | undefined): NonNullable<TvState["remote"]> {
  const vp = (v: { scale?: number; x?: number; y?: number } | undefined) => {
    const num = (value: unknown, fallback: number) => (typeof value === "number" && Number.isFinite(value) ? value : fallback);
    const scale = Math.round(clamp(num(v?.scale, 1), 1, 3) * 100) / 100;
    const round4 = (value: number) => Math.round(value * 10000) / 10000;
    if (scale <= 1) return { ...DEFAULT_VIEWPORT };
    return { scale, x: round4(clamp(num(v?.x, 0), -1, 1)), y: round4(clamp(num(v?.y, 0), -1, 1)) };
  };
  const scrollIn = raw?.scroll ?? {};
  const scroll: NonNullable<TvState["remote"]>["scroll"] = {};
  for (const key of ["misstankta", "tidslinje", "forhor", "briefing", "intro"] as const) {
    const value = scrollIn[key];
    if (typeof value === "number" && Number.isFinite(value)) scroll[key] = Math.round(clamp(value, 0, 1) * 100) / 100;
  }
  const id = (value: unknown) => (typeof value === "string" && value.length > 0 && value.length < 120 ? value : null);
  const history = Array.isArray(raw?.history)
    ? raw.history.filter((v): v is TvView => typeof v === "string" && (TV_VIEWS as readonly string[]).includes(v)).slice(-12)
    : [];
  return {
    map: vp(raw?.map),
    clock: vp(raw?.clock),
    scroll,
    highlightLocationId: id(raw?.highlightLocationId),
    highlightPointId: id(raw?.highlightPointId),
    highlightSuspectId: id(raw?.highlightSuspectId),
    highlightTimelineId: id(raw?.highlightTimelineId),
    highlightTestimonyId: id(raw?.highlightTestimonyId),
    history,
  };
}

function applyTvRemote(
  room: RoomState,
  action: Extract<RoomAction, { type: "tvRemote" }>,
): { room: RoomState; message?: string } | { error: GameError } {
  const remote = normalizeTvRemote(room.tv.remote);
  const num = (value: unknown, fallback: number) => (typeof value === "number" && Number.isFinite(value) ? value : fallback);
  if (action.target === "map" || action.target === "clock") {
    const prev = remote[action.target];
    const scale = Math.round(clamp(num(action.scale, prev.scale), 1, 3) * 100) / 100;
    const round4 = (value: number) => Math.round(value * 10000) / 10000;
    const next =
      scale <= 1
        ? { scale: 1, x: 0, y: 0 }
        : { scale, x: round4(clamp(num(action.x, prev.x), -1, 1)), y: round4(clamp(num(action.y, prev.y), -1, 1)) };
    return { room: bump({ ...room, tv: { ...room.tv, remote: { ...remote, [action.target]: next } } }) };
  }
  if (action.target === "scroll") {
    const surface = action.surface;
    if (!surface || !["misstankta", "tidslinje", "forhor", "briefing", "intro"].includes(surface)) {
      return { error: fail("tv", "Okänd TV-yta.") };
    }
    const position = Math.round(clamp(num(action.position, 0), 0, 1) * 100) / 100;
    return {
      room: bump({
        ...room,
        tv: { ...room.tv, remote: { ...remote, scroll: { ...remote.scroll, [surface]: position } } },
      }),
    };
  }
  if (action.target === "highlight") {
    const id = action.id === null || action.id === undefined || action.id === "" ? null : String(action.id).slice(0, 120);
    const kind = action.kind;
    const patch = { ...remote };
    if (kind === "location") patch.highlightLocationId = id;
    else if (kind === "point") patch.highlightPointId = id;
    else if (kind === "suspect") patch.highlightSuspectId = id;
    else if (kind === "timeline") patch.highlightTimelineId = id;
    else if (kind === "testimony") patch.highlightTestimonyId = id;
    else return { error: fail("tv", "Okänd markering.") };
    return { room: bump({ ...room, tv: { ...room.tv, remote: patch } }) };
  }
  if (action.target === "back") {
    const cleared = {
      ...remote,
      map: { scale: 1, x: 0, y: 0 },
      clock: { scale: 1, x: 0, y: 0 },
      highlightLocationId: null,
      highlightPointId: null,
      highlightSuspectId: null,
      highlightTimelineId: null,
      highlightTestimonyId: null,
    };
    const zoomed =
      remote.map.scale > 1 ||
      remote.clock.scale > 1 ||
      Boolean(remote.highlightLocationId || remote.highlightPointId || remote.highlightSuspectId || remote.highlightTimelineId || remote.highlightTestimonyId) ||
      Boolean(room.tv.boardFocusId) ||
      room.tv.view === "bevis";
    if (zoomed && remote.history.length === 0 && room.tv.view === "tavla") {
      return { room: bump({ ...room, tv: { ...room.tv, boardFocusId: null, remote: cleared } }) };
    }
    if (room.tv.boardFocusId || room.tv.view === "bevis") {
      const prev = remote.history.length > 0 ? remote.history[remote.history.length - 1] : "tavla";
      const history = remote.history.slice(0, -1);
      return {
        room: bump({
          ...room,
          tv: { ...room.tv, view: room.tv.view === "bevis" ? prev : "tavla", boardFocusId: null, remote: { ...cleared, history } },
        }),
      };
    }
    if (remote.history.length > 0) {
      const prev = remote.history[remote.history.length - 1];
      return {
        room: bump({
          ...room,
          tv: { ...room.tv, view: prev, boardFocusId: null, remote: { ...cleared, history: remote.history.slice(0, -1) } },
        }),
      };
    }
    return { room: bump({ ...room, tv: { ...room.tv, view: "tavla", boardFocusId: null, remote: cleared } }) };
  }
  return { error: fail("tv", "Okänd fjärrstyrning.") };
}

export function hydrateRoom(room: RoomState): RoomState {
  return {
    ...room,
    credibility: room.credibility ?? START_CREDIBILITY,
    suspectCooldowns: room.suspectCooldowns ?? {},
    suspectNotes: room.suspectNotes ?? {},
    lastAccusation: room.lastAccusation ?? null,
    foundHiddenClueIds: room.foundHiddenClueIds ?? [],
    labRequests: room.labRequests ?? [],
    lastProsecution: room.lastProsecution ?? null,
    playerTimeline: room.playerTimeline ?? [],
    revealedHints: room.revealedHints ?? {},
    resolutionStep: room.resolutionStep ?? 0,
    boardLinks: Array.isArray(room.boardLinks) ? room.boardLinks : [],
    boardNotes: Array.isArray(room.boardNotes) ? room.boardNotes : [],
    boardFilter: normalizeBoardFilter(room.boardFilter),
    soundscape: normalizeSoundscape(room.soundscape),
    onboarding: normalizeOnboarding(room.onboarding, room.status),
    tv: { ...room.tv, lastSeenAt: room.tv.lastSeenAt ?? null, boardFocusId: room.tv.boardFocusId ?? null, photoViews: room.tv.photoViews ?? {}, cardScroll: room.tv.cardScroll ?? {}, remote: normalizeTvRemote(room.tv.remote) },
  };
}

export function createLobbyRoom(input: {
  id: string;
  code: string;
  caseId: string;
  now: Date;
}): RoomState {
  const mystery = requireCase(input.caseId);
  const stageOne = mystery.evidence.filter((item) => item.stage === 1).map((item) => item.id);
  const timeline = mystery.timeline
    .filter((event) => event.unlockedBy.type === "evidence" && stageOne.includes(event.unlockedBy.id))
    .map((event) => event.id);
  return {
    id: input.id,
    code: input.code,
    caseId: input.caseId,
    status: "lobby",
    activatedAt: input.now.toISOString(),
    expiresAt: new Date(input.now.getTime() + CODE_TTL_MS).toISOString(),
    version: 1,
    playerCount: null,
    hostSlot: 1,
    slots: [],
    fragmentsReleased: false,
    unlockedEvidenceIds: stageOne,
    unlockedTestimonyIds: [],
    completedStageIds: [],
    hintsUsed: {},
    revealedHints: {},
    timelineEventIds: timeline,
    lastInterrogation: null,
    lastCheckpoint: null,
    tv: {
      paired: false,
      pairingCode: null,
      view: "tavla",
      focusEvidenceId: null,
      audioUnlocked: false,
      audio: { clipId: null, playing: false, offsetMs: 0, updatedAt: input.now.toISOString() },
      lastSeenAt: null,
    },
    solvedAt: null,
    revealedAt: null,
    credibility: START_CREDIBILITY,
    suspectCooldowns: {},
    suspectNotes: {},
    lastAccusation: null,
    foundHiddenClueIds: [],
    labRequests: [],
    lastProsecution: null,
    playerTimeline: [],
    resolutionStep: 0,
    boardLinks: [],
    boardNotes: [],
    boardFilter: { kind: "all" },
    onboarding: normalizeOnboarding(undefined, "lobby"),
  };
}

export function refreshStatus(room: RoomState, now: Date): RoomState {
  const current = hydrateRoom(room);
  if (current.status === "solved" || current.status === "revealed" || current.status === "expired") {
    return current;
  }
  if (isExpired(current.activatedAt, now)) {
    return bump({ ...current, status: "expired" });
  }
  return current;
}

export function connectedSlots(room: RoomState, now: Date): PlayerSlot[] {
  return room.slots.filter((slot) => now.getTime() - new Date(slot.lastSeenAt).getTime() <= PRESENCE_MS);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function bump(room: RoomState): RoomState {
  return { ...room, version: room.version + 1 };
}

function fail(code: string, message: string): GameError {
  return { code, message };
}

function touch(room: RoomState, slotNumber: number, now: Date): RoomState {
  return {
    ...room,
    slots: room.slots.map((slot) =>
      slot.slot === slotNumber ? { ...slot, lastSeenAt: now.toISOString() } : slot,
    ),
  };
}

export function joinRoom(
  room: RoomState,
  input: { name: string; slot?: number; token?: string; now: Date; maxPlayers?: number },
): { room: RoomState; slot: PlayerSlot } | { error: GameError } {
  const current = refreshStatus(room, input.now);
  if (current.status === "expired") {
    return { error: fail("expired", "Koden har gått ut. En fallkod gäller i sju dagar från aktivering.") };
  }

  const name = normalizeName(input.name);
  if (input.token) {
    const existing = current.slots.find((slot) => slot.token === input.token);
    if (existing) {
      const next = bump(touch(current, existing.slot, input.now));
      return { room: next, slot: next.slots.find((slot) => slot.slot === existing.slot)! };
    }
  }

  if (input.slot) {
    const existing = current.slots.find((slot) => slot.slot === input.slot);
    if (!existing) return { error: fail("slot", "Den platsen är ledig. Gå med som ny spelare.") };
    if (!name || existing.name.toLowerCase() === name.toLowerCase() || input.token === existing.token) {
      const next = bump(touch(current, existing.slot, input.now));
      return { room: next, slot: next.slots.find((slot) => slot.slot === existing.slot)! };
    }
    return { error: fail("slot-taken", "Platsen är upptagen. Återanslut med samma namn.") };
  }

  if (current.status !== "lobby") {
    const byName = current.slots.find((slot) => slot.name.toLowerCase() === name.toLowerCase());
    if (byName) {
      const next = bump(touch(current, byName.slot, input.now));
      return { room: next, slot: next.slots.find((slot) => slot.slot === byName.slot)! };
    }
    if (current.status === "solved" || current.status === "revealed") {
      return { error: fail("consumed", "Koden är förbrukad. Öppna sammanfattningen med en tidigare spelares plats.") };
    }
    return { error: fail("started", "Utredningen har redan startat. Återanslut till din plats.") };
  }

  if (!name) return { error: fail("name", "Skriv ett kort namn.") };

  const sameName = current.slots.find((slot) => slot.name.toLowerCase() === name.toLowerCase());
  if (sameName) {
    const next = bump(touch(current, sameName.slot, input.now));
    return { room: next, slot: next.slots.find((slot) => slot.slot === sameName.slot)! };
  }

  const maxPhones = clamp(Math.floor(input.maxPlayers ?? MAX_PHONES), 1, MAX_PHONES);
  if (current.slots.length >= maxPhones) {
    return {
      error: fail(
        "full",
        maxPhones >= MAX_PHONES
          ? FULL_LOBBY_MESSAGE
          : `Max ${maxPhones} mobiler för den här koden — hjälps åt vid en ansluten mobil!`,
      ),
    };
  }

  const used = new Set(current.slots.map((slot) => slot.slot));
  const slotNumber = ([1, 2, 3, 4] as const).find((slot) => !used.has(slot))!;
  const player: PlayerSlot = {
    slot: slotNumber,
    name,
    token: "",
    isHost: current.slots.length === 0,
    lastSeenAt: input.now.toISOString(),
  };
  const next = bump({
    ...current,
    hostSlot: current.slots.length === 0 ? slotNumber : current.hostSlot,
    slots: [...current.slots, player].sort((a, b) => a.slot - b.slot),
  });
  return { room: next, slot: player };
}

export function assignToken(room: RoomState, slotNumber: number, token: string): RoomState {
  return {
    ...room,
    slots: room.slots.map((slot) => (slot.slot === slotNumber ? { ...slot, token } : slot)),
  };
}

function actor(room: RoomState, token: string): PlayerSlot | undefined {
  return room.slots.find((slot) => slot.token === token);
}

function actingHost(room: RoomState, now: Date): number {
  const host = room.slots.find((slot) => slot.slot === room.hostSlot);
  if (host && now.getTime() - new Date(host.lastSeenAt).getTime() <= PRESENCE_MS) return host.slot;
  const connected = connectedSlots(room, now).sort((a, b) => a.slot - b.slot);
  return connected[0]?.slot ?? room.hostSlot;
}

function requirePlayer(room: RoomState, token: string, now: Date): PlayerSlot | GameError {
  const player = actor(room, token);
  if (!player) return fail("auth", "Du är inte med i den här utredningen.");
  return player;
}

function isError(value: PlayerSlot | GameError): value is GameError {
  return "code" in value && "message" in value && !("slot" in value);
}

export type RoomAction =
  | { type: "heartbeat" }
  | { type: "ackBriefing" }
  | { type: "markSeen"; kind: "suspect" | "evidence" | "testimony"; id?: string; ids?: string[] }
  | { type: "ackGlow"; key: string }
  | { type: "start" }
  | { type: "releaseFragments" }
  | { type: "confront"; suspectId: string; claimId?: string; evidenceIds: string[] }
  | { type: "solveCheckpoint"; stageId: string; answer: string }
  | { type: "accuse"; culpritId: string; motiveId: string; decisiveId: string }
  | { type: "prosecute"; culprit: string; motive: string; weapon: string; scene: string; window: string; evidenceIds: string[] }
  | { type: "markHiddenClue"; evidenceId: string; clueId: string }
  | { type: "requestLab"; findingId: string }
  | { type: "hint"; stageId: string; level?: HintLevel }
  | { type: "setResolutionStep"; step: number }
  | { type: "note"; suspectId: string; text: string }
  | { type: "addTimelineEntry"; time: string; note: string; sourceKind: "evidence" | "testimony"; sourceId: string }
  | { type: "removeTimelineEntry"; entryId: string }
  | { type: "reveal" }
  | { type: "setTvView"; view: TvView }
  | { type: "focusEvidence"; evidenceId: string }
  | { type: "focusBoardCard"; cardId: string | null }
  | { type: "addBoardLink"; fromId: string; toId: string; label?: string }
  | { type: "removeBoardLink"; linkId: string }
  | { type: "addBoardNote"; text: string; color?: BoardNoteColor }
  | { type: "removeBoardNote"; noteId: string }
  | { type: "setBoardFilter"; filter: BoardFilter }
  | { type: "photoView"; evidenceId: string; scale: number; x: number; y: number }
  | { type: "audio"; clipId: string; playing: boolean; offsetMs: number }
  | { type: "setSoundscape"; ambientEnabled?: boolean; cuesEnabled?: boolean; ambientVolume?: number }
  | { type: "playStageIntro"; stageNumber: number }
  | { type: "pairTv"; pairingCode: string }
  | { type: "unpairTv" }
  | { type: "setTvOnlyAudio"; enabled: boolean }
  | { type: "scrollTvCard"; cardId: string; position: number }
  | {
      type: "tvRemote";
      target: "map" | "clock" | "scroll" | "highlight" | "back";
      surface?: "misstankta" | "tidslinje" | "forhor" | "briefing" | "intro";
      scale?: number;
      x?: number;
      y?: number;
      position?: number;
      id?: string | null;
      kind?: "location" | "point" | "suspect" | "timeline" | "testimony";
    }
  | { type: "tvVideo"; kind: TvVideoKind; playing: boolean; src?: string; auto?: boolean; id?: number };

export function stopTvVideo(tv: TvState): TvState {
  if (!tv.video?.playing) return tv;
  return { ...tv, video: { ...tv.video, playing: false } };
}

export function finishTvVideo(room: RoomState, id: number): RoomState {
  if (!room.tv.video?.playing || room.tv.video.id !== id) return room;
  return bump({ ...room, tv: stopTvVideo(room.tv) });
}

function controlTvVideo(
  room: RoomState,
  action: Extract<RoomAction, { type: "tvVideo" }>,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  if (action.kind !== "intro" && action.kind !== "resolution") {
    return { error: fail("video", "Videoklippet finns inte.") };
  }
  if (typeof action.playing !== "boolean") return { error: fail("video", "Ogiltig videostyrning.") };
  if (!action.playing) {
    const current = room.tv.video;
    if (!current?.playing || current.kind !== action.kind) return { room };
    if (action.id !== undefined && action.id !== current.id) return { room };
    return { room: finishTvVideo(room, current.id) };
  }
  if (!room.tv.paired) return { error: fail("tv", "Ingen TV är kopplad.") };
  if (room.status === "lobby") return { error: fail("lobby", "Starta utredningen först.") };
  const consumed = room.status === "solved" || room.status === "revealed";
  if (action.kind === "resolution" && !consumed) {
    return { error: fail("video", "Upplösningen är inte öppnad än.") };
  }
  if (action.auto) {
    if (action.kind !== "intro" || room.status !== "active") return { room };
    // Flera mobiler startar introt automatiskt; bara den första styr TV:n.
    if (room.tv.video) return { room };
  }
  const mystery = requireCase(room.caseId);
  const candidates = action.kind === "intro" ? introVideoCandidates(mystery) : resolutionVideoCandidates(mystery);
  const src = action.src ?? candidates[0];
  if (typeof src !== "string" || !candidates.includes(src)) {
    return { error: fail("video", "Videoklippet finns inte.") };
  }
  return {
    room: bump({
      ...room,
      ...(action.kind === "resolution" ? { resolutionStep: RESOLUTION_STEP_COUNT - 2 } : {}),
      tv: {
        ...room.tv,
        audio: room.tv.audio.playing ? { ...room.tv.audio, playing: false } : room.tv.audio,
        video: {
          id: (room.tv.video?.id ?? 0) + 1,
          kind: action.kind,
          src,
          playing: true,
          ...(action.auto ? { auto: true } : {}),
          updatedAt: now.toISOString(),
        },
      },
    }),
  };
}

function applyImplicitOnboarding(room: RoomState, action: RoomAction): RoomState {
  if (room.status === "lobby") return room;
  const ob = normalizeOnboarding(room.onboarding, room.status);
  let seenSuspectIds = ob.seenSuspectIds;
  let seenEvidenceIds = ob.seenEvidenceIds;
  let clickedGlowIds = ob.clickedGlowIds;
  const mystery = requireCase(room.caseId);

  if (action.type === "focusEvidence" && mystery.evidence.some((e) => e.id === action.evidenceId)) {
    seenEvidenceIds = unique([...seenEvidenceIds, action.evidenceId]);
  } else if (action.type === "focusBoardCard" && action.cardId) {
    if (mystery.evidence.some((e) => e.id === action.cardId)) {
      seenEvidenceIds = unique([...seenEvidenceIds, action.cardId]);
    } else if (mystery.suspects.some((sp) => sp.id === action.cardId)) {
      seenSuspectIds = unique([...seenSuspectIds, action.cardId]);
    }
  } else if (action.type === "markHiddenClue" && mystery.evidence.some((e) => e.id === action.evidenceId)) {
    seenEvidenceIds = unique([...seenEvidenceIds, action.evidenceId]);
  } else if (action.type === "setTvView") {
    clickedGlowIds = unique([...clickedGlowIds, "tv:" + action.view]);
  } else if (action.type === "audio" && action.playing && action.clipId) {
    const suspectId = parseTestimonyClipId(action.clipId);
    if (suspectId && mystery.suspects.some((sp) => sp.id === suspectId)) {
      seenSuspectIds = unique([...seenSuspectIds, suspectId]);
    } else if (mystery.evidence.some((e) => e.id === action.clipId)) {
      seenEvidenceIds = unique([...seenEvidenceIds, action.clipId]);
    }
  }

  if (
    seenSuspectIds.length === ob.seenSuspectIds.length &&
    seenEvidenceIds.length === ob.seenEvidenceIds.length &&
    clickedGlowIds.length === ob.clickedGlowIds.length
  ) {
    return room;
  }
  return bump({
    ...room,
    onboarding: { ...ob, seenSuspectIds, seenEvidenceIds, clickedGlowIds },
  });
}

export function applyAction(
  room: RoomState,
  token: string,
  action: RoomAction,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const applied = applyRoomAction(room, token, action, now);
  let result = applied;
  if (!("error" in applied) && applied.room.status !== "lobby") {
    const withSeen = applyImplicitOnboarding(applied.room, action);
    if (withSeen !== applied.room) result = { ...applied, room: withSeen };
    const advanced = maybeAdvanceLabs(withSeen);
    if (
      advanced.unlockedEvidenceIds.length !== withSeen.unlockedEvidenceIds.length ||
      advanced.labRequests.length !== withSeen.labRequests.length
    ) {
      result = { ...result, room: bump(advanced) };
    }
  }
  if ("error" in result || !result.room.tv.video?.playing) return result;
  const next = result.room;
  const video = next.tv.video!;
  const tvRemoved = !next.tv.paired || (action.type === "pairTv" && room.tv.pairingCode !== next.tv.pairingCode);
  const ended =
    video.kind === "intro" && room.status === "active" && (next.status === "solved" || next.status === "revealed");
  const leftDebrief = video.kind === "resolution" && action.type === "setResolutionStep" && next.resolutionStep !== RESOLUTION_STEP_COUNT - 2;
  const startedAudio =
    (action.type === "audio" && action.playing) || action.type === "playStageIntro";
  if (tvRemoved || ended || leftDebrief || startedAudio) {
    const stopped = { ...next, tv: stopTvVideo(next.tv) };
    return { ...result, room: next.version === room.version ? bump(stopped) : stopped };
  }
  return result;
}

function applyRoomAction(
  room: RoomState,
  token: string,
  action: RoomAction,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  if (!getCase(room.caseId)) {
    return { error: fail("unknown_case", `Okänt fall: "${room.caseId}". Fallet finns inte i systemet.`) };
  }
  let current = refreshStatus(room, now);
  if (current.status === "expired") {
    return { error: fail("expired", "Koden har gått ut.") };
  }
  const playerOrError = requirePlayer(current, token, now);
  if (isError(playerOrError)) return { error: playerOrError };
  const player = playerOrError;
  current = touch(current, player.slot, now);

  if (action.type === "tvVideo") {
    return controlTvVideo(current, action, now);
  }

  if (action.type === "heartbeat") {
    const before = connectedSlots(room, now)
      .map((slot) => slot.slot)
      .join(",");
    const after = connectedSlots(current, now)
      .map((slot) => slot.slot)
      .join(",");
    return { room: before === after ? current : bump(current) };
  }

  const hostSlot = actingHost(current, now);
  const isHost = player.slot === hostSlot || player.isHost;

  if (action.type === "start") {
    if (current.status !== "lobby") return { error: fail("status", "Utredningen är redan igång.") };
    if (!isHost) return { error: fail("host", "Bara utredningsledaren kan starta.") };
    if (current.slots.length < 1) return { error: fail("empty", "Minst en mobil måste vara med.") };
    return {
      room: bump({
        ...current,
        status: "active",
        playerCount: current.slots.length,
      }),
      message: "Utredningen är igång.",
    };
  }
  if (current.status === "lobby") {
    if (
      action.type === "pairTv" ||
      action.type === "unpairTv" ||
      action.type === "setTvOnlyAudio" ||
      action.type === "scrollTvCard" ||
      action.type === "tvRemote" ||
      action.type === "setTvView" ||
      action.type === "focusEvidence" ||
      action.type === "focusBoardCard" ||
      action.type === "photoView" ||
      action.type === "setSoundscape" ||
      action.type === "playStageIntro"
    ) {
      return applyShared(current, action, now, isHost);
    }
    return { error: fail("lobby", "Starta utredningen först.") };
  }

  if (action.type === "releaseFragments") {
    if (!isHost) return { error: fail("host", "Bara utredningsledaren kan visa alla delar.") };
    return {
      room: bump({ ...current, fragmentsReleased: true }),
      message: "Alla delar visas nu för gruppen.",
    };
  }

  if (action.type === "ackBriefing") {
    const ob = normalizeOnboarding(current.onboarding, current.status);
    if (ob.briefingSeen) return { room: current };
    const nextTv =
      current.tv.paired && current.tv.view === "tavla" && !ob.legacyUnlocked
        ? { ...current.tv, view: "misstankta" as TvView }
        : current.tv;
    return {
      room: bump({
        ...current,
        tv: nextTv,
        onboarding: { ...ob, briefingSeen: true },
      }),
    };
  }

  if (action.type === "markSeen") {
    const mystery = requireCase(current.caseId);
    const ob = normalizeOnboarding(current.onboarding, current.status);
    const rawIds = [...(action.id ? [action.id] : []), ...(Array.isArray(action.ids) ? action.ids : [])];
    if (rawIds.length === 0) return { room: current };
    if (action.kind === "suspect") {
      const valid = rawIds.filter((id) => mystery.suspects.some((item) => item.id === id));
      const next = unique([...ob.seenSuspectIds, ...valid]);
      if (next.length === ob.seenSuspectIds.length) return { room: current };
      return { room: bump({ ...current, onboarding: { ...ob, seenSuspectIds: next } }) };
    }
    if (action.kind === "evidence") {
      const valid = rawIds.filter((id) => mystery.evidence.some((item) => item.id === id));
      const next = unique([...ob.seenEvidenceIds, ...valid]);
      if (next.length === ob.seenEvidenceIds.length) return { room: current };
      return { room: bump({ ...current, onboarding: { ...ob, seenEvidenceIds: next } }) };
    }
    if (action.kind === "testimony") {
      const valid = rawIds.filter((id) => mystery.testimonies.some((item) => item.id === id));
      const next = unique([...ob.seenTestimonyIds, ...valid]);
      if (next.length === ob.seenTestimonyIds.length) return { room: current };
      return { room: bump({ ...current, onboarding: { ...ob, seenTestimonyIds: next } }) };
    }
    return { room: current };
  }

  if (action.type === "ackGlow") {
    const key = String(action.key ?? "").trim().slice(0, 40);
    if (!key) return { room: current };
    const ob = normalizeOnboarding(current.onboarding, current.status);
    if (ob.clickedGlowIds.includes(key)) return { room: current };
    return { room: bump({ ...current, onboarding: { ...ob, clickedGlowIds: [...ob.clickedGlowIds, key] } }) };
  }

  if (action.type === "note") {
    return writeNote(current, player, action.suspectId, action.text, now);
  }

  if (action.type === "addTimelineEntry") {
    return addTimelineEntry(current, player, action, now);
  }

  if (action.type === "removeTimelineEntry") {
    return removeTimelineEntry(current, action.entryId);
  }

  if (action.type === "addBoardLink") {
    return addBoardLink(current, player, action, now);
  }

  if (action.type === "removeBoardLink") {
    return removeBoardLink(current, action.linkId);
  }

  if (action.type === "addBoardNote") {
    return addBoardNote(current, player, action, now);
  }

  if (action.type === "removeBoardNote") {
    return removeBoardNote(current, action.noteId);
  }

  if (action.type === "setBoardFilter") {
    return setBoardFilter(current, action.filter);
  }

  if (action.type === "reveal") {
    if (current.status === "solved" || current.status === "revealed") {
      return { room: current, message: "Facit är redan öppnat." };
    }
    return {
      room: bump({
        ...current,
        status: "revealed",
        revealedAt: now.toISOString(),
        resolutionStep: 0,
        timelineEventIds: requireCase(current.caseId).timeline.some((e) => e.id === "t-losning")
          ? unique([...current.timelineEventIds, "t-losning"])
          : current.timelineEventIds,
      }),
      message: "Facit är visat. Koden är förbrukad.",
    };
  }

  if (current.status === "solved" || current.status === "revealed") {
    if (action.type === "setResolutionStep") {
      return setResolutionStep(current, action.step);
    }
    if (
      action.type === "setTvView" ||
      action.type === "focusEvidence" ||
      action.type === "focusBoardCard" ||
      action.type === "photoView" ||
      action.type === "audio" ||
      action.type === "setSoundscape" ||
      action.type === "playStageIntro" ||
      action.type === "pairTv" ||
      action.type === "unpairTv" ||
      action.type === "setTvOnlyAudio" ||
      action.type === "scrollTvCard" ||
      action.type === "tvRemote"
    ) {
      return applyShared(current, action, now, isHost);
    }
    return { error: fail("consumed", "Koden är förbrukad. Sammanfattningen går fortfarande att läsa.") };
  }

  if (action.type === "confront") {
    return confront(current, player, action.suspectId, action.claimId, action.evidenceIds, now);
  }
  if (action.type === "solveCheckpoint") {
    return solveCheckpoint(current, action.stageId, action.answer, now);
  }
  if (action.type === "accuse") {
    return accuse(current, action.culpritId, action.motiveId, action.decisiveId, now);
  }
  if (action.type === "prosecute") {
    return prosecute(current, action, now);
  }
  if (action.type === "markHiddenClue") {
    return markHiddenClue(current, action.evidenceId, action.clueId);
  }
  if (action.type === "requestLab") {
    return requestLab(current, action.findingId);
  }
  if (action.type === "hint") {
    return useHint(current, action.stageId, action.level);
  }
  if (
    action.type === "setTvView" ||
    action.type === "focusEvidence" ||
    action.type === "focusBoardCard" ||
      action.type === "photoView" ||
    action.type === "audio" ||
    action.type === "setSoundscape" ||
    action.type === "playStageIntro" ||
    action.type === "pairTv" ||
    action.type === "unpairTv" ||
      action.type === "setTvOnlyAudio" ||
      action.type === "scrollTvCard" ||
      action.type === "tvRemote"
  ) {
    return applyShared(current, action, now, isHost);
  }
  return { error: fail("action", "Okänd handling.") };
}

function applyShared(
  room: RoomState,
  action: Extract<RoomAction, { type: "setTvView" | "focusEvidence" | "focusBoardCard" | "photoView" | "audio" | "setSoundscape" | "playStageIntro" | "pairTv" | "unpairTv" | "setTvOnlyAudio" | "scrollTvCard" | "tvRemote" }>,
  now: Date,
  isHost: boolean,
): { room: RoomState; message?: string } | { error: GameError } {
  if (action.type === "pairTv") {
    if (!isHost) return { error: fail("host", "Bara utredningsledaren kan ansluta TV:n.") };
    const pairingCode = normalizeCode(action.pairingCode);
    if (!/^TV-\d{4}$/.test(pairingCode)) {
      return { error: fail("tv", "TV-koden ska se ut som TV-4821.") };
    }
    const replacing = Boolean(room.tv.paired && room.tv.pairingCode && room.tv.pairingCode !== pairingCode);
    return {
      room: bump({
        ...room,
        tv: { ...room.tv, paired: true, pairingCode, lastSeenAt: now.toISOString() },
      }),
      message: replacing ? "TV:n är utbytt. Utredningen fortsätter på den nya skärmen." : "TV:n är kopplad.",
    };
  }
  if (action.type === "unpairTv") {
    if (!isHost) return { error: fail("host", "Bara utredningsledaren kan koppla från TV:n.") };
    if (!room.tv.paired) return { room, message: "Ingen TV är kopplad." };
    return {
      room: bump({
        ...room,
        tv: { ...room.tv, paired: false, pairingCode: null, lastSeenAt: null },
      }),
      message: "TV:n är frånkopplad. Utredningen fortsätter på mobilerna.",
    };
  }
  if (action.type === "setTvView") {
    if (!TV_VIEWS.includes(action.view)) return { error: fail("view", "Okänd TV-vy.") };
    // "TV: tavla" visar alltid hela tavlan utzoomad.
    const boardFocusId = action.view === "tavla" ? null : room.tv.boardFocusId ?? null;
    const remote = normalizeTvRemote(room.tv.remote);
    const history = room.tv.view !== action.view ? [...remote.history, room.tv.view].slice(-12) : remote.history;
    return { room: bump({ ...room, tv: { ...room.tv, view: action.view, boardFocusId, remote: { ...remote, history } } }) };
  }
  if (action.type === "tvRemote") {
    return applyTvRemote(room, action);
  }
  if (action.type === "focusBoardCard") {
    const cardId = action.cardId === null || action.cardId === undefined ? null : String(action.cardId);
    if (cardId !== null && !isValidBoardCardId(room, cardId)) {
      return { error: fail("board", "Kortet finns inte på tavlan.") };
    }
    return { room: bump({ ...room, tv: { ...room.tv, view: "tavla", boardFocusId: cardId } }) };
  }
  if (action.type === "photoView") {
    const evidenceId = String(action.evidenceId ?? "");
    if (!room.unlockedEvidenceIds.includes(evidenceId)) {
      return { error: fail("evidence", "Beviset är inte öppnat än.") };
    }
    const evidence = requireCase(room.caseId).evidence.find((item) => item.id === evidenceId);
    if (!evidence?.photo || evidence.exhibit === "receipt") {
      return { error: fail("evidence", "Beviset är inget foto.") };
    }
    const num = (value: unknown, fallback: number) => (typeof value === "number" && Number.isFinite(value) ? value : fallback);
    const scale = Math.round(clamp(num(action.scale, 1), 1, 3) * 100) / 100;
    const round4 = (value: number) => Math.round(value * 10000) / 10000;
    const view =
      scale <= 1
        ? { scale: 1, x: 0, y: 0 }
        : { scale, x: round4(clamp(num(action.x, 0), -3, 3)), y: round4(clamp(num(action.y, 0), -3, 3)) };
    const views = { ...(room.tv.photoViews ?? {}) };
    const prev = views[evidenceId];
    if (view.scale === 1) {
      if (!prev || prev.scale === 1) return { room };
      delete views[evidenceId];
    } else {
      if (prev && prev.scale === view.scale && prev.x === view.x && prev.y === view.y) return { room };
      views[evidenceId] = view;
    }
    // Byter inte TV-vy: utsnittet visas när TV:n visar just det fotot.
    return { room: bump({ ...room, tv: { ...room.tv, photoViews: views } }) };
  }
  if (action.type === "focusEvidence") {
    if (!room.unlockedEvidenceIds.includes(action.evidenceId)) {
      return { error: fail("evidence", "Beviset är inte öppnat än.") };
    }
    return {
      room: bump({
        ...room,
        tv: { ...room.tv, view: "bevis", focusEvidenceId: action.evidenceId },
      }),
    };
  }
  if (action.type === "setSoundscape") {
    return { room: applySoundscapePatch(room, action) };
  }
  if (action.type === "scrollTvCard") {
    const cardId = String(action.cardId ?? "");
    if (!room.unlockedEvidenceIds.includes(cardId)) {
      return { error: fail("evidence", "Beviset är inte öppnat än.") };
    }
    const raw = typeof action.position === "number" && Number.isFinite(action.position) ? action.position : 0;
    const position = Math.round(Math.max(0, Math.min(1, raw)) * 1000) / 1000;
    const scrolls = { ...(room.tv.cardScroll ?? {}) };
    if ((scrolls[cardId] ?? 0) === position) return { room };
    if (position === 0) delete scrolls[cardId];
    else scrolls[cardId] = position;
    return { room: bump({ ...room, tv: { ...room.tv, cardScroll: scrolls } }) };
  }
  if (action.type === "setTvOnlyAudio") {
    const enabled = Boolean(action.enabled);
    if ((room.tvOnlyAudio ?? true) === enabled) return { room };
    return { room: bump({ ...room, tvOnlyAudio: enabled }) };
  }
  const mystery = requireCase(room.caseId);
  const isStageUnlocked = (stageNumber: number): boolean => {
    if (room.status === "solved" || room.status === "revealed") return true;
    if (stageNumber <= 1) return true;
    const stageIdx = mystery.stages.findIndex((item) => item.number === stageNumber);
    if (stageIdx < 0) return false;
    const prevStage = mystery.stages[stageIdx - 1];
    return Boolean(prevStage && room.completedStageIds.includes(prevStage.id));
  };
  if (action.type === "playStageIntro") {
    const stage = mystery.stages.find((item) => item.number === action.stageNumber);
    if (!stage || !stage.introAudioUrl) {
      return { error: fail("stage_intro", "Etappen saknar kapitel-intro.") };
    }
    if (!isStageUnlocked(stage.number)) {
      return { error: fail("stage_locked", "Etappen är inte öppnad än.") };
    }
    return {
      room: bump({
        ...room,
        tv: {
          ...room.tv,
          audio: {
            clipId: stageIntroClipId(stage.number),
            playing: true,
            offsetMs: 0,
            updatedAt: now.toISOString(),
          },
        },
      }),
      message: `Spelar kapitel-intro för ${stage.title}.`,
    };
  }
  const clip = resolveClip(mystery, action.clipId);
  if (!clip) return { error: fail("audio", "Ljudklippet finns inte.") };
  if (clip.kind === "evidence" && !room.unlockedEvidenceIds.includes(action.clipId) && room.status === "active") {
    return { error: fail("audio", "Ljudklippet är inte öppnat än.") };
  }
  if (clip.kind === "stage-intro" && action.playing) {
    const stageNum = parseStageIntroClipId(action.clipId);
    if (stageNum === null || !isStageUnlocked(stageNum)) {
      return { error: fail("stage_locked", "Etappen är inte öppnad än.") };
    }
  }
  const nextTvView =
    action.playing && clip.kind === "testimony"
      ? "misstankta"
      : action.playing && clip.kind === "evidence"
        ? "forhor"
        : room.tv.view;
  return {
    room: bump({
      ...room,
      tv: {
        ...room.tv,
        view: nextTvView,
        audio: {
          clipId: action.clipId,
          playing: action.playing,
          offsetMs: Math.max(0, action.offsetMs),
          updatedAt: now.toISOString(),
        },
      },
    }),
  };
}

function playerCanUseEvidence(room: RoomState, player: PlayerSlot, evidenceId: string): boolean {
  if (!room.unlockedEvidenceIds.includes(evidenceId)) return false;
  const evidence = requireCase(room.caseId).evidence.find((item) => item.id === evidenceId);
  if (!evidence) return false;
  if (!evidence.fragments?.length) return true;
  if (room.fragmentsReleased || (room.playerCount ?? 1) <= 1) return true;
  return fragmentIndexesForSlot(evidence.fragments.length, room.playerCount ?? 1, player.slot).length > 0;
}

function cooldownActive(room: RoomState, suspectId: string, now: Date): boolean {
  const until = room.suspectCooldowns[suspectId];
  return Boolean(until && new Date(until).getTime() > now.getTime());
}

function dropCredibility(room: RoomState, amount: number): number {
  return Math.max(0, room.credibility - amount);
}

function confront(
  room: RoomState,
  player: PlayerSlot,
  suspectId: string,
  claimId: string | undefined,
  evidenceIds: string[],
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const suspect = mystery.suspects.find((item) => item.id === suspectId);
  if (!suspect) return { error: fail("suspect", "Okänd misstänkt.") };
  if (claimId && !suspect.claims.some((claim) => claim.id === claimId)) {
    return { error: fail("claim", "Välj vilket påstående ni utmanar.") };
  }
  const uniqueEvidence = unique(evidenceIds.filter(Boolean));
  if (uniqueEvidence.length < 1) {
    return { error: fail("evidence", "Välj ett bevis eller vittnesmål att konfrontera med.") };
  }
  if (cooldownActive(room, suspectId, now)) {
    return { error: fail("cooldown", mystery.cooldownFeedback) };
  }
  for (const id of uniqueEvidence) {
    const isUnlockedTestimony = room.unlockedTestimonyIds.includes(id);
    if (!isUnlockedTestimony && !playerCanUseEvidence(room, player, id)) {
      return { error: fail("evidence", "Du har inte tillgång till det beviset.") };
    }
  }

  let rule = claimId
    ? mystery.interrogations.find(
        (item) =>
          item.suspectId === suspectId &&
          item.claimId === claimId &&
          sameEvidenceSet(uniqueEvidence, item.evidenceIds),
      )
    : undefined;

  if (!rule) {
    const candidates = mystery.interrogations.filter((item) => {
      if (item.suspectId !== suspectId) return false;
      if (claimId && item.claimId !== claimId) return false;
      const allAvailable = item.evidenceIds.every(
        (evId) => room.unlockedEvidenceIds.includes(evId) && evidenceVisibleAtStage(mystery, room, evId),
      );
      if (!allAvailable) return false;
      return uniqueEvidence.some((picked) => item.evidenceIds.includes(picked));
    });
    rule = candidates.find((item) => !room.unlockedTestimonyIds.includes(item.testimonyId)) ?? candidates[0];
  }

  if (!rule) {
    const until = new Date(now.getTime() + COOLDOWN_MS).toISOString();
    const missMsg = "Hen viftar bort det – det motsäger inget hen sagt.";
    const next = bump({
      ...room,
      credibility: dropCredibility(room, 10),
      suspectCooldowns: { ...room.suspectCooldowns, [suspectId]: until },
      lastInterrogation: {
        suspectId,
        claimId,
        evidenceIds: uniqueEvidence,
        ok: false,
        message: missMsg,
        at: now.toISOString(),
      },
    });
    return { room: next, message: missMsg };
  }

  const testimony = mystery.testimonies.find((item) => item.id === rule.testimonyId)!;
  const unlockedEvidence = unique([...room.unlockedEvidenceIds, ...(rule.unlocksEvidenceIds ?? [])]);
  const unlockedTestimony = unique([...room.unlockedTestimonyIds, testimony.id]);
  const timeline = unique([
    ...room.timelineEventIds,
    ...(testimony.timelineEventId ? [testimony.timelineEventId] : []),
    ...mystery.timeline
      .filter(
        (event) =>
          event.unlockedBy.type === "evidence" && unlockedEvidence.includes(event.unlockedBy.id),
      )
      .map((event) => event.id),
  ]);
  return {
    room: bump({
      ...room,
      unlockedEvidenceIds: unlockedEvidence,
      unlockedTestimonyIds: unlockedTestimony,
      timelineEventIds: timeline,
      lastInterrogation: {
        suspectId,
        claimId: rule.claimId,
        evidenceIds: uniqueEvidence,
        ok: true,
        message: rule.success,
        at: now.toISOString(),
      },
    }),
    message: rule.success,
  };
}

function currentStage(mystery: MysteryCase, room: RoomState): CaseStage | null {
  return mystery.stages.find((stage) => !room.completedStageIds.includes(stage.id)) ?? null;
}

function pathSatisfied(room: RoomState, path: { testimonyIds?: string[]; evidenceIds?: string[]; anyEvidenceIds?: string[]; minUnlockedEvidence?: number }): boolean {
  if ((path.testimonyIds ?? []).some((id) => !room.unlockedTestimonyIds.includes(id))) return false;
  if ((path.evidenceIds ?? []).some((id) => !room.unlockedEvidenceIds.includes(id))) return false;
  if (path.anyEvidenceIds?.length && !path.anyEvidenceIds.some((id) => room.unlockedEvidenceIds.includes(id))) return false;
  if ((path.minUnlockedEvidence ?? 0) > room.unlockedEvidenceIds.length) return false;
  return true;
}

function missingRequirements(room: RoomState, stage: CaseStage): boolean {
  if (stage.paths?.length) return !stage.paths.some((path) => pathSatisfied(room, path));
  const missingTestimony = stage.requiresTestimonyIds.filter((id) => !room.unlockedTestimonyIds.includes(id));
  const missingEvidence = stage.requiresEvidenceIds.filter((id) => !room.unlockedEvidenceIds.includes(id));
  return missingTestimony.length > 0 || missingEvidence.length > 0;
}

/** Etappnumret som är öppet nu. När fallet är löst räknas alla etapper som öppna. */
export function openStageNumber(mystery: MysteryCase, room: RoomState): number {
  if (room.status === "solved" || room.status === "revealed") return 99;
  const open = mystery.stages.find((stage) => !room.completedStageIds.includes(stage.id));
  return open?.number ?? 99;
}

/**
 * Ett kort syns först när dess etapp är öppen. Etapp 9 är märkningen för labbsvar
 * som kommer efter ett visst antal fynd och styrs inte av etapperna.
 */
/**
 * Bevis som hör till en etapp och syns nu. Etappfrågan får bara besvaras när alla
 * dessa är granskade (gäller även äldre rum med legacyUnlocked).
 */
export function stageEvidenceReview(mystery: MysteryCase, room: RoomState, stage: CaseStage): { seen: number; total: number; ready: boolean } {
  const ob = normalizeOnboarding(room.onboarding, room.status);
  const items = mystery.evidence.filter((item) => item.stage === stage.number && evidenceVisibleAtStage(mystery, room, item.id));
  const seen = items.filter((item) => ob.seenEvidenceIds.includes(item.id)).length;
  const completed = room.completedStageIds.includes(stage.id);
  const ready = completed || stage.kind === "accusation" || items.length === 0 || seen >= items.length;
  return { seen, total: items.length, ready };
}

export function evidenceVisibleAtStage(mystery: MysteryCase, room: RoomState, evidenceId: string): boolean {
  const item = mystery.evidence.find((entry) => entry.id === evidenceId);
  if (!item) return false;
  if (!room.unlockedEvidenceIds.includes(evidenceId)) return false;
  if (item.stage >= 9) return true;
  return item.stage <= openStageNumber(mystery, room);
}

function labKey(item: { id: string; lab?: { requestableFindingId?: string } }): string {
  return item.lab?.requestableFindingId ?? item.id;
}

function maybeAdvanceLabs(room: RoomState): RoomState {
  const mystery = requireCase(room.caseId);
  if (room.status === "lobby") return room;
  const count = room.unlockedEvidenceIds.length + room.foundHiddenClueIds.length;
  const open = openStageNumber(mystery, room);
  const reached = (stage: number) => stage >= 9 || stage <= open;
  let unlocked = [...room.unlockedEvidenceIds];
  let requests = [...(room.labRequests ?? [])];

  // Spelet skickar själv in labbfynden när kortet har blivit synligt. Väntetiden räknas därifrån.
  for (const item of mystery.evidence) {
    if (!item.lab || !unlocked.includes(item.id) || !reached(item.stage)) continue;
    const key = labKey(item);
    if (requests.some((request) => request.findingId === key)) continue;
    requests.push({ findingId: key, requestedAtCount: count, ready: false });
  }

  requests = requests.map((request) => {
    const source = mystery.evidence.find((item) => item.lab && labKey(item) === request.findingId);
    const spec = source?.lab;
    if (!source || !spec) return request;
    const result = mystery.evidence.find((item) => item.id === spec.resultEvidenceId);
    let ready = request.ready;
    if (!ready) {
      if (spec.requestableFindingId) {
        ready = count >= request.requestedAtCount + 3;
      } else if (source.stage <= 1) {
        // Tidiga väntande analyser räknas från utredningens början, men svaret kommer först efter att utredningen gått vidare.
        ready = count >= Math.max(spec.unlockAfterClues, request.requestedAtCount + 1);
      } else {
        ready = count >= request.requestedAtCount + Math.max(1, spec.unlockAfterClues);
      }
    }
    if (ready && result && reached(result.stage)) unlocked = unique([...unlocked, result.id]);
    return { ...request, ready };
  });
  return { ...room, unlockedEvidenceIds: unlocked, labRequests: requests };
}

function unlockAfterStage(room: RoomState, mystery: MysteryCase, stage: CaseStage, now: Date): RoomState {
  const completed = [...room.completedStageIds, stage.id];
  const nextStageNumber = stage.number + 1;
  const unlockedEvidence = unique([
    ...room.unlockedEvidenceIds,
    ...mystery.evidence.filter((item) => item.stage === nextStageNumber).map((item) => item.id),
  ]);
  const timeline = unique([
    ...room.timelineEventIds,
    ...mystery.timeline
      .filter(
        (event) =>
          (event.unlockedBy.type === "stage" && event.unlockedBy.id === stage.id) ||
          (event.unlockedBy.type === "evidence" && unlockedEvidence.includes(event.unlockedBy.id)),
      )
      .map((event) => event.id),
  ]);
  const solved = stage.kind === "accusation";
  return maybeAdvanceLabs(bump({
    ...room,
    completedStageIds: completed,
    unlockedEvidenceIds: unlockedEvidence,
    timelineEventIds:
      solved && mystery.timeline.some((event) => event.id === "t-losning")
        ? unique([...timeline, "t-losning"])
        : timeline,
    status: solved ? "solved" : room.status,
    solvedAt: solved ? now.toISOString() : room.solvedAt,
  }));
}

function solveCheckpoint(
  room: RoomState,
  stageId: string,
  answer: string,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const stage = currentStage(mystery, room);
  if (!stage || stage.id !== stageId || stage.kind !== "deduction") {
    return { error: fail("stage", "Den etappen är inte öppen.") };
  }
  if (missingRequirements(room, stage)) {
    return { error: fail("locked", "Ni behöver läsa bevisen och hålla rätt förhör innan etappen kan lösas.") };
  }
  if (!stageEvidenceReview(mystery, room, stage).ready) {
    return { error: fail("locked", "Granska alla bevis i den här etappen innan ni svarar.") };
  }
  const combinedAnswers = getCombinedStageAnswers(mystery.id, stage.id, stage.answers);
  if (!answersMatch(answer, combinedAnswers)) {
    return {
      room: bump({ ...room, credibility: dropCredibility(room, 5), lastCheckpoint: { stageId: stage.id, ok: false, at: now.toISOString() } }),
      message: "Det stämmer inte. Läs bevisen en gång till eller ta en ledtråd.",
    };
  }
  return { room: { ...maybeAdvanceLabs(unlockAfterStage(room, mystery, stage, now)), lastCheckpoint: { stageId: stage.id, ok: true, at: now.toISOString() } }, message: stage.success };
}

function markHiddenClue(
  room: RoomState,
  evidenceId: string,
  clueId: string,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const evidence = mystery.evidence.find((item) => item.id === evidenceId);
  const clue = evidence?.photo?.hiddenClues.find((item) => item.id === clueId);
  if (!evidence || !clue || !room.unlockedEvidenceIds.includes(evidenceId)) {
    return { error: fail("clue", "Det fyndet syns inte i materialet.") };
  }
  if (room.foundHiddenClueIds.includes(clueId)) {
    return { room, message: "Ni har redan noterat det fyndet." };
  }
  return {
    room: maybeAdvanceLabs(bump({ ...room, foundHiddenClueIds: [...room.foundHiddenClueIds, clueId] })),
    message: `Antecknat: ${clue.label}`,
  };
}

function requestLab(
  room: RoomState,
  findingId: string,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const item = mystery.evidence.find((entry) => entry.lab?.requestableFindingId === findingId);
  if (!item?.lab) return { error: fail("lab", "Det fyndet går inte att skicka till labbet.") };
  if (room.labRequests.some((request) => request.findingId === findingId)) {
    return { room, message: "Labbet har redan fått den begäran." };
  }
  const next = maybeAdvanceLabs(
    bump({
      ...room,
      labRequests: [
        ...room.labRequests,
        {
          findingId,
          requestedAtCount: room.unlockedEvidenceIds.length + room.foundHiddenClueIds.length,
          ready: false,
        },
      ],
    }),
  );
  return { room: next, message: "Labbet har tagit emot fyndet. Svaret kommer när utredningen gått vidare." };
}

function prosecute(
  room: RoomState,
  pick: { culprit: string; motive: string; weapon: string; scene: string; window: string; evidenceIds: string[] },
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const stage = currentStage(mystery, room);
  if (!stage || stage.kind !== "accusation") {
    return { error: fail("stage", "Åtalet är inte öppet än.") };
  }
  if (missingRequirements(room, stage)) {
    return { error: fail("locked", "Ni behöver mer av materialet innan åtalet kan läggas fram.") };
  }
  const cleanPick = {
    culprit: pick.culprit,
    motive: pick.motive,
    weapon: pick.weapon,
    scene: pick.scene,
    window: pick.window,
    evidenceIds: unique(pick.evidenceIds),
  };
  const grade = gradeProsecution(mystery, cleanPick, "sv");
  const withPick: RoomState = {
    ...room,
    lastProsecution: cleanPick,
  };
  if (grade.passed) {
    return {
      room: unlockAfterStage(withPick, mystery, stage, now),
      message: `Åtalet håller (${grade.score}/${grade.max}). Fallet är löst.`,
    };
  }
  const missingNames = grade.missingMandatory.map((id) =>
    id === "culprit" ? "gärningsperson" : id === "weapon" ? "vapen/metod" : "brottsplats",
  );
  const reason =
    !grade.mandatoryPassed
      ? `Obligatoriska punkter saknas: ${missingNames.join(", ")}.`
      : "Minst 5 av 6 punkter krävs.";
  return {
    room: bump({ ...withPick, credibility: dropCredibility(room, 15) }),
    message: `Åtalet håller inte ännu (${grade.score}/${grade.max}). ${reason}`,
  };
}

function accuse(
  room: RoomState,
  culpritId: string,
  motiveId: string,
  decisiveId: string,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const stage = currentStage(mystery, room);
  if (!stage || stage.kind !== "accusation") {
    return { error: fail("stage", "Anklagelsen är inte öppen än.") };
  }
  if (missingRequirements(room, stage)) {
    return { error: fail("locked", "Ni behöver de sista förhören och bevisen innan ni kan peka ut någon.") };
  }
  const solution = mystery.solution;
  const ok =
    culpritId === solution.culpritId && motiveId === solution.motiveId && decisiveId === solution.decisiveId;
  if (!ok) {
    return {
      room: bump({
        ...room,
        credibility: dropCredibility(room, 12),
        lastAccusation: { culpritId, motiveId, decisiveId },
      }),
      message: "Anklagelsen håller inte. Gå tillbaka till tidslinjen och de spruckna alibina.",
    };
  }
  return {
    room: {
      ...unlockAfterStage(room, mystery, stage, now),
      lastAccusation: { culpritId, motiveId, decisiveId },
      resolutionStep: 0,
    },
    message: stage.success,
  };
}

function writeNote(
  room: RoomState,
  player: PlayerSlot,
  suspectId: string,
  text: string,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  if (!mystery.suspects.some((suspect) => suspect.id === suspectId)) {
    return { error: fail("suspect", "Okänd misstänkt.") };
  }
  const note: SuspectNote = {
    text: normalizeNote(text),
    updatedAt: now.toISOString(),
    updatedBy: player.name,
  };
  return {
    room: bump({
      ...room,
      suspectNotes: { ...room.suspectNotes, [suspectId]: note },
    }),
    message: note.text ? "Anteckningen är sparad." : "Anteckningen är raderad.",
  };
}

export const TIMELINE_NOTE_MAX = 120;
export const PLAYER_TIMELINE_MAX = 60;

export function parseClockTime(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let s = raw.trim().toLowerCase().replace(/^kl(ockan)?\.?\s*/, "").replace(/\s+/g, "");
  s = s.replace(/[.,]/g, ":");
  let h: number;
  let m: number;
  const match = /^(\d{1,2}):(\d{2})$/.exec(s);
  if (match) {
    h = Number(match[1]);
    m = Number(match[2]);
  } else if (/^\d{3,4}$/.test(s)) {
    const padded = s.padStart(4, "0");
    h = Number(padded.slice(0, 2));
    m = Number(padded.slice(2));
  } else {
    return null;
  }
  if (h > 23 || m > 59) return null;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function newEntryId(prefix = "pt"): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return prefix + "-" + [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function addTimelineEntry(
  room: RoomState,
  player: PlayerSlot,
  action: { time: string; note: string; sourceKind: "evidence" | "testimony"; sourceId: string },
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const time = parseClockTime(action.time);
  if (!time) return { error: fail("time", "Skriv klockslaget som TT:MM, till exempel 21:42.") };
  const note = typeof action.note === "string" ? action.note.replace(/\s+/g, " ").trim() : "";
  if (!note) return { error: fail("note", "Skriv en kort notering.") };
  if (note.length > TIMELINE_NOTE_MAX) {
    return { error: fail("note", `Noteringen får vara högst ${TIMELINE_NOTE_MAX} tecken.`) };
  }
  let sourceTitle: string | null = null;
  if (action.sourceKind === "testimony") {
    const testimony = mystery.testimonies.find((item) => item.id === action.sourceId);
    if (testimony && room.unlockedTestimonyIds.includes(testimony.id)) sourceTitle = testimony.title;
  } else if (action.sourceKind === "evidence") {
    const evidence = mystery.evidence.find((item) => item.id === action.sourceId);
    if (evidence && room.unlockedEvidenceIds.includes(evidence.id)) sourceTitle = evidence.title;
  }
  if (!sourceTitle) return { error: fail("source", "Källan finns inte bland det ni har öppnat.") };
  const entries = room.playerTimeline ?? [];
  if (entries.length >= PLAYER_TIMELINE_MAX) {
    return { error: fail("limit", `Tidslinjen rymmer högst ${PLAYER_TIMELINE_MAX} egna poster. Ta bort någon först.`) };
  }
  const entry = {
    id: newEntryId(),
    time,
    note,
    sourceKind: action.sourceKind,
    sourceId: action.sourceId,
    sourceTitle,
    createdAt: now.toISOString(),
    createdBy: player.name,
  };
  return {
    room: bump({ ...room, playerTimeline: [...entries, entry] }),
    message: `${time} är inlagt i tidslinjen som overifierat.`,
  };
}

function removeTimelineEntry(
  room: RoomState,
  entryId: string,
): { room: RoomState; message?: string } | { error: GameError } {
  const entries = room.playerTimeline ?? [];
  if (typeof entryId !== "string" || !entries.some((entry) => entry.id === entryId)) {
    return { error: fail("entry", "Bara egna, overifierade poster kan tas bort.") };
  }
  return {
    room: bump({ ...room, playerTimeline: entries.filter((entry) => entry.id !== entryId) }),
    message: "Posten är borttagen ur tidslinjen.",
  };
}

function addBoardLink(
  room: RoomState,
  player: PlayerSlot,
  action: { fromId: string; toId: string; label?: string },
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const fromId = typeof action.fromId === "string" ? action.fromId.trim() : "";
  const toId = typeof action.toId === "string" ? action.toId.trim() : "";
  if (!fromId || !toId || !isValidBoardCardId(room, fromId) || !isValidBoardCardId(room, toId)) {
    return { error: fail("board_link", "Välj två kort som finns på tavlan.") };
  }
  if (fromId === toId) {
    return { error: fail("board_link", "Välj två olika kort för att dra en röd tråd.") };
  }
  const links = room.boardLinks ?? [];
  const duplicate = links.some(
    (link) =>
      (link.fromId === fromId && link.toId === toId) ||
      (link.fromId === toId && link.toId === fromId),
  );
  if (duplicate) {
    return { error: fail("board_link", "De korten är redan ihopkopplade med en röd tråd.") };
  }
  if (links.length >= MAX_BOARD_LINKS) {
    return { error: fail("limit", `Tavlan rymmer högst ${MAX_BOARD_LINKS} röda trådar. Ta bort någon först.`) };
  }
  const cleanLabel =
    typeof action.label === "string"
      ? action.label.replace(/\s+/g, " ").trim().slice(0, MAX_BOARD_LINK_LABEL)
      : "";
  const link: BoardLink = {
    id: newEntryId("lnk"),
    fromId,
    toId,
    ...(cleanLabel ? { label: cleanLabel } : {}),
    createdBy: player.name,
    createdAt: now.toISOString(),
  };
  return {
    room: bump({ ...room, boardLinks: [...links, link] }),
    message: "Röd tråd uppsatt på tavlan.",
  };
}

function removeBoardLink(
  room: RoomState,
  linkId: string,
): { room: RoomState; message?: string } | { error: GameError } {
  const links = room.boardLinks ?? [];
  if (typeof linkId !== "string" || !links.some((link) => link.id === linkId)) {
    return { error: fail("board_link", "Tråden hittades inte.") };
  }
  return {
    room: bump({ ...room, boardLinks: links.filter((link) => link.id !== linkId) }),
    message: "Röd tråd borttagen.",
  };
}

function addBoardNote(
  room: RoomState,
  player: PlayerSlot,
  action: { text: string; color?: BoardNoteColor },
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const text =
    typeof action.text === "string"
      ? action.text.replace(/\s+/g, " ").trim().slice(0, MAX_BOARD_NOTE_TEXT)
      : "";
  if (!text) {
    return { error: fail("board_note", "Skriv en kort text på notislappen.") };
  }
  const color: BoardNoteColor = action.color ?? "yellow";
  if (!BOARD_NOTE_COLORS.includes(color)) {
    return { error: fail("board_note", "Ogiltig färg på notislappen.") };
  }
  const notes = room.boardNotes ?? [];
  if (notes.length >= MAX_BOARD_NOTES) {
    return { error: fail("limit", `Tavlan rymmer högst ${MAX_BOARD_NOTES} egna notislappar. Ta bort någon först.`) };
  }
  const note: BoardNote = {
    id: newEntryId("note"),
    text,
    color,
    createdBy: player.name,
    createdAt: now.toISOString(),
  };
  return {
    room: bump({ ...room, boardNotes: [...notes, note] }),
    message: "Notislappen är uppsatt på TV-tavlan.",
  };
}

function removeBoardNote(
  room: RoomState,
  noteId: string,
): { room: RoomState; message?: string } | { error: GameError } {
  const notes = room.boardNotes ?? [];
  if (typeof noteId !== "string" || !notes.some((note) => note.id === noteId)) {
    return { error: fail("board_note", "Notislappen hittades inte.") };
  }
  const nextNotes = notes.filter((note) => note.id !== noteId);
  const nextLinks = (room.boardLinks ?? []).filter(
    (link) => link.fromId !== noteId && link.toId !== noteId,
  );
  const nextFocus = room.tv.boardFocusId === noteId ? null : room.tv.boardFocusId ?? null;
  return {
    room: bump({
      ...room,
      boardNotes: nextNotes,
      boardLinks: nextLinks,
      tv: { ...room.tv, boardFocusId: nextFocus },
    }),
    message: "Notislappen är borttagen från tavlan.",
  };
}

function setBoardFilter(
  room: RoomState,
  rawFilter: BoardFilter,
): { room: RoomState; message?: string } | { error: GameError } {
  if (!rawFilter || typeof rawFilter !== "object") {
    return { error: fail("board_filter", "Ogiltigt tavelfilter.") };
  }
  let nextFilter: BoardFilter;
  if (rawFilter.kind === "all") {
    nextFilter = { kind: "all" };
  } else if (rawFilter.kind === "stage") {
    const stageNum = typeof rawFilter.stage === "number" && Number.isFinite(rawFilter.stage) ? Math.trunc(rawFilter.stage) : -1;
    const exists = requireCase(room.caseId).stages.some((stage) => stage.number === stageNum);
    if (!exists) {
      return { error: fail("board_filter", "Etappen finns inte i det här fallet.") };
    }
    nextFilter = { kind: "stage", stage: stageNum };
  } else if (rawFilter.kind === "category") {
    if (!BOARD_FILTER_CATEGORIES.includes(rawFilter.category)) {
      return { error: fail("board_filter", "Okänd filterkategori.") };
    }
    nextFilter = { kind: "category", category: rawFilter.category };
  } else {
    return { error: fail("board_filter", "Ogiltigt tavelfilter.") };
  }
  return {
    room: bump({
      ...room,
      boardFilter: nextFilter,
      tv: { ...room.tv, view: "tavla", boardFocusId: null },
    }),
  };
}

function setResolutionStep(room: RoomState, step: number): { room: RoomState; message?: string } | { error: GameError } {
  if (typeof step !== "number" || !Number.isFinite(step)) {
    return { error: fail("step", "Ogiltigt steg i upplösningen.") };
  }
  const clamped = clamp(Math.trunc(step), 0, RESOLUTION_STEP_COUNT - 1);
  if ((room.resolutionStep ?? 0) === clamped) {
    return { room };
  }
  return {
    room: bump({
      ...room,
      resolutionStep: clamped,
    }),
  };
}

function useHint(
  room: RoomState,
  stageId: string,
  requestedLevel?: HintLevel,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = requireCase(room.caseId);
  const stage = mystery.stages.find((item) => item.id === stageId);
  if (!stage) return { error: fail("stage", "Okänd etapp.") };
  const maxLevels = Math.min(3, Math.max(stage.hints.length, stage.stageHints?.length ? 3 : 0));
  if (maxLevels === 0) {
    return { error: fail("hint", "Det finns inga ledtrådar för den här etappen.") };
  }
  const used = room.hintsUsed[stageId] ?? 0;
  const existingRevealed = room.revealedHints?.[stageId] ?? [];

  if (requestedLevel !== undefined) {
    if (requestedLevel < 1 || requestedLevel > maxLevels) {
      return { error: fail("hint_level", "Ogiltig ledtrådsnivå.") };
    }
    if (requestedLevel <= used) {
      const existing = existingRevealed.find((h) => h.level === requestedLevel);
      const fallback = existing?.text ?? stage.hints[requestedLevel - 1] ?? "";
      return { room, message: fallback };
    }
    if (requestedLevel > used + 1) {
      return { error: fail("hint_order", `Lås upp nivå ${used + 1} innan nivå ${requestedLevel}.`) };
    }
  }

  if (used >= maxLevels) {
    const lastRevealed = existingRevealed[existingRevealed.length - 1];
    return { room, message: lastRevealed?.text ?? stage.hints[stage.hints.length - 1] };
  }

  const nextLevel = (used + 1) as HintLevel;
  const picked = selectStageHint(stage, nextLevel, room);
  const nextRevealed = [...existingRevealed.filter((h) => h.level !== nextLevel), picked].sort(
    (a, b) => a.level - b.level,
  );
  return {
    room: bump({
      ...room,
      hintsUsed: { ...room.hintsUsed, [stageId]: nextLevel },
      revealedHints: { ...(room.revealedHints ?? {}), [stageId]: nextRevealed },
    }),
    message: picked.text,
  };
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

export function markTvAudio(room: RoomState, unlocked: boolean): RoomState {
  if (room.tv.audioUnlocked === unlocked) return room;
  return bump({ ...hydrateRoom(room), tv: { ...room.tv, audioUnlocked: unlocked } });
}

export function markTvSeen(room: RoomState, now: Date): RoomState {
  if (!room.tv.paired) return hydrateRoom(room);
  return { ...hydrateRoom(room), tv: { ...room.tv, lastSeenAt: now.toISOString() } };
}

export function tvIsConnected(room: RoomState, now: Date): boolean {
  if (!room.tv.paired || !room.tv.lastSeenAt) return false;
  return now.getTime() - new Date(room.tv.lastSeenAt).getTime() <= TV_PRESENCE_MS;
}

export function mergeNotes(room: RoomState, notes: Record<string, SuspectNote>): RoomState {
  return { ...hydrateRoom(room), suspectNotes: { ...room.suspectNotes, ...notes } };
}
