import { getCase } from "../cases";
import type { MysteryCase } from "../cases/types";
import { fragmentIndexesForSlot } from "./split";
import type { GameError, PlayerSlot, RoomState, TvView } from "./types";

export const CODE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const MAX_PHONES = 4;
export const PRESENCE_MS = 20_000;
export const TV_PRESENCE_MS = 12_000;
export const FULL_LOBBY_MESSAGE =
  "Max 4 mobiler per utredning — hjälps åt vid en ansluten mobil!";

const TV_VIEWS: TvView[] = ["tavla", "misstankta", "tidslinje", "bevis", "forhor"];

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

export function normalizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, " ").slice(0, 24);
}

export function isExpired(activatedAt: string, now: Date): boolean {
  return now.getTime() - new Date(activatedAt).getTime() > CODE_TTL_MS;
}

export function createLobbyRoom(input: {
  id: string;
  code: string;
  caseId: string;
  now: Date;
}): RoomState {
  const mystery = getCase(input.caseId);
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
    timelineEventIds: timeline,
    lastInterrogation: null,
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
  };
}

export function refreshStatus(room: RoomState, now: Date): RoomState {
  if (room.status === "solved" || room.status === "revealed" || room.status === "expired") {
    return room;
  }
  if (isExpired(room.activatedAt, now)) {
    return bump({ ...room, status: "expired" });
  }
  return room;
}

export function connectedSlots(room: RoomState, now: Date): PlayerSlot[] {
  return room.slots.filter((slot) => now.getTime() - new Date(slot.lastSeenAt).getTime() <= PRESENCE_MS);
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
  input: { name: string; slot?: number; token?: string; now: Date },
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
    if (name && existing.name.toLowerCase() !== name.toLowerCase() && !input.token) {
      // Name tap is the reconnect path requested for a dead phone.
    }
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

  if (current.slots.length >= MAX_PHONES) {
    return { error: fail("full", FULL_LOBBY_MESSAGE) };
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
  | { type: "start" }
  | { type: "releaseFragments" }
  | { type: "interrogate"; suspectId: string; evidenceId: string }
  | { type: "solveStage"; stageId: string; answerId: string }
  | { type: "hint"; stageId: string }
  | { type: "reveal" }
  | { type: "setTvView"; view: TvView }
  | { type: "focusEvidence"; evidenceId: string }
  | { type: "audio"; clipId: string; playing: boolean; offsetMs: number }
  | { type: "pairTv"; pairingCode: string }
  | { type: "unpairTv" };

export function applyAction(
  room: RoomState,
  token: string,
  action: RoomAction,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  let current = refreshStatus(room, now);
  if (current.status === "expired") {
    return { error: fail("expired", "Koden har gått ut.") };
  }
  const playerOrError = requirePlayer(current, token, now);
  if (isError(playerOrError)) return { error: playerOrError };
  const player = playerOrError;
  current = touch(current, player.slot, now);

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
      action.type === "setTvView" ||
      action.type === "focusEvidence"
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

  if (action.type === "reveal") {
    if (current.status === "solved" || current.status === "revealed") {
      return { room: current, message: "Facit är redan öppnat." };
    }
    return {
      room: bump({
        ...current,
        status: "revealed",
        revealedAt: now.toISOString(),
        timelineEventIds: unique([...current.timelineEventIds, "t-losning"]),
      }),
      message: "Facit är visat. Koden är förbrukad.",
    };
  }

  if (current.status === "solved" || current.status === "revealed") {
    if (
      action.type === "setTvView" ||
      action.type === "focusEvidence" ||
      action.type === "audio" ||
      action.type === "pairTv" ||
      action.type === "unpairTv"
    ) {
      return applyShared(current, action, now, isHost);
    }
    return { error: fail("consumed", "Koden är förbrukad. Sammanfattningen går fortfarande att läsa.") };
  }

  if (action.type === "interrogate") {
    return interrogate(current, player, action.suspectId, action.evidenceId, now);
  }
  if (action.type === "solveStage") {
    return solveStage(current, action.stageId, action.answerId, now);
  }
  if (action.type === "hint") {
    return useHint(current, action.stageId);
  }
  if (
    action.type === "setTvView" ||
    action.type === "focusEvidence" ||
    action.type === "audio" ||
    action.type === "pairTv" ||
    action.type === "unpairTv"
  ) {
    return applyShared(current, action, now, isHost);
  }
  return { error: fail("action", "Okänd handling.") };
}

function applyShared(
  room: RoomState,
  action: Extract<RoomAction, { type: "setTvView" | "focusEvidence" | "audio" | "pairTv" | "unpairTv" }>,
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
    return { room: bump({ ...room, tv: { ...room.tv, view: action.view } }) };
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
  const clip = getCase(room.caseId).evidence.find((item) => item.id === action.clipId);
  if (!clip?.audioSrc) return { error: fail("audio", "Ljudklippet finns inte.") };
  if (!room.unlockedEvidenceIds.includes(clip.id) && room.status === "active") {
    return { error: fail("audio", "Ljudklippet är inte öppnat än.") };
  }
  return {
    room: bump({
      ...room,
      tv: {
        ...room.tv,
        view: action.playing ? "forhor" : room.tv.view,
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
  const evidence = getCase(room.caseId).evidence.find((item) => item.id === evidenceId);
  if (!evidence) return false;
  if (!evidence.fragments?.length) return true;
  if (room.fragmentsReleased || (room.playerCount ?? 1) <= 1) return true;
  return fragmentIndexesForSlot(evidence.fragments.length, room.playerCount ?? 1, player.slot).length > 0;
}

function interrogate(
  room: RoomState,
  player: PlayerSlot,
  suspectId: string,
  evidenceId: string,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = getCase(room.caseId);
  if (!mystery.suspects.some((suspect) => suspect.id === suspectId)) {
    return { error: fail("suspect", "Okänd misstänkt.") };
  }
  if (!playerCanUseEvidence(room, player, evidenceId)) {
    return { error: fail("evidence", "Du har inte tillgång till det beviset.") };
  }
  const rule = mystery.interrogations.find(
    (item) => item.suspectId === suspectId && item.evidenceId === evidenceId,
  );
  if (!rule) {
    const next = bump({
      ...room,
      lastInterrogation: {
        suspectId,
        evidenceId,
        ok: false,
        message: mystery.missFeedback,
        at: now.toISOString(),
      },
    });
    return { room: next, message: mystery.missFeedback };
  }
  const testimony = mystery.testimonies.find((item) => item.id === rule.testimonyId)!;
  const unlockedEvidence = unique([
    ...room.unlockedEvidenceIds,
    ...(rule.unlocksEvidenceIds ?? []),
  ]);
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
        evidenceId,
        ok: true,
        message: rule.success,
        at: now.toISOString(),
      },
    }),
    message: rule.success,
  };
}

function currentStage(mystery: MysteryCase, room: RoomState) {
  return mystery.stages.find((stage) => !room.completedStageIds.includes(stage.id)) ?? null;
}

function solveStage(
  room: RoomState,
  stageId: string,
  answerId: string,
  now: Date,
): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = getCase(room.caseId);
  const stage = currentStage(mystery, room);
  if (!stage || stage.id !== stageId) {
    return { error: fail("stage", "Den etappen är inte öppen.") };
  }
  const missing = stage.requiresTestimonyIds.filter((id) => !room.unlockedTestimonyIds.includes(id));
  if (missing.length > 0) {
    return {
      error: fail("locked", "Ni behöver låsa upp rätt förhör innan etappen kan lösas."),
    };
  }
  if (answerId !== stage.answerId) {
    return { error: fail("wrong", "Det stämmer inte. Läs bevisen en gång till eller ta en ledtråd.") };
  }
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
  const solved = stage.number === mystery.stages.length;
  return {
    room: bump({
      ...room,
      completedStageIds: completed,
      unlockedEvidenceIds: unlockedEvidence,
      timelineEventIds: timeline,
      status: solved ? "solved" : room.status,
      solvedAt: solved ? now.toISOString() : room.solvedAt,
    }),
    message: stage.success,
  };
}

function useHint(room: RoomState, stageId: string): { room: RoomState; message?: string } | { error: GameError } {
  const mystery = getCase(room.caseId);
  const stage = mystery.stages.find((item) => item.id === stageId);
  if (!stage) return { error: fail("stage", "Okänd etapp.") };
  const used = room.hintsUsed[stageId] ?? 0;
  if (used >= stage.hints.length) {
    return { room, message: stage.hints[stage.hints.length - 1] };
  }
  return {
    room: bump({
      ...room,
      hintsUsed: { ...room.hintsUsed, [stageId]: used + 1 },
    }),
    message: stage.hints[used],
  };
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

export function markTvAudio(room: RoomState, unlocked: boolean): RoomState {
  if (room.tv.audioUnlocked === unlocked) return room;
  return bump({ ...room, tv: { ...room.tv, audioUnlocked: unlocked } });
}

export function markTvSeen(room: RoomState, now: Date): RoomState {
  if (!room.tv.paired) return room;
  return { ...room, tv: { ...room.tv, lastSeenAt: now.toISOString() } };
}

export function tvIsConnected(room: RoomState, now: Date): boolean {
  if (!room.tv.paired || !room.tv.lastSeenAt) return false;
  return now.getTime() - new Date(room.tv.lastSeenAt).getTime() <= TV_PRESENCE_MS;
}
