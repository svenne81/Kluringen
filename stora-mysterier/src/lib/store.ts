import { getCase, getDefaultCaseId } from "../cases/registry";
import {
  applyAction,
  assignToken,
  createLobbyRoom,
  FULL_LOBBY_MESSAGE,
  hydrateRoom,
  joinRoom,
  markTvAudio,
  markTvSeen,
  normalizeCode,
  normalizeName,
  refreshStatus,
  type RoomAction,
} from "../game/engine";
import type { CaseCodeRecord, RoomState } from "../game/types";
import { buildView, type RoomView } from "../game/view";
import { publish } from "./hub";
import { newId, newPairingCode, newTestCode, newToken } from "./ids";

const SEED_CODES = ["ROSLAGEN-TEST", "GRISSLE-TEST", "BRYGGA-TEST"];

interface TvSession {
  pairingCode: string;
  token: string;
  roomCode: string | null;
  createdAt: string;
  audioUnlocked: boolean;
  lastSeenAt: string | null;
}

interface MemoryDb {
  codes: Map<string, CaseCodeRecord>;
  rooms: Map<string, RoomState>;
  tv: Map<string, TvSession>;
}

const cache = globalThis as unknown as { vfMemory?: MemoryDb };

function db(): MemoryDb {
  cache.vfMemory ??= { codes: new Map(), rooms: new Map(), tv: new Map() };
  return cache.vfMemory;
}

function cloneRoom(room: RoomState): RoomState {
  return JSON.parse(JSON.stringify(room)) as RoomState;
}

export async function resetForTests(now = new Date()): Promise<void> {
  cache.vfMemory = { codes: new Map(), rooms: new Map(), tv: new Map() };
  await ensureSeeded(now);
}

export async function ensureSeeded(now = new Date()): Promise<void> {
  for (const code of SEED_CODES) {
    if (db().codes.has(code)) continue;
    db().codes.set(code, {
      code,
      caseId: getDefaultCaseId(),
      createdAt: now.toISOString(),
      activatedAt: null,
      expiresAt: null,
      status: "unused",
      roomId: null,
    });
  }
}

export async function createTestCode(now = new Date()): Promise<CaseCodeRecord> {
  await ensureSeeded(now);
  const open = [...db().codes.values()].filter((record) => record.status === "unused" && record.code.startsWith("TEST-"));
  if (open.length >= 200) {
    throw new Error("För många oanvända testkoder. Använd en befintlig kod först.");
  }
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = newTestCode();
    if (db().codes.has(code)) continue;
    const record: CaseCodeRecord = {
      code,
      caseId: getDefaultCaseId(),
      createdAt: now.toISOString(),
      activatedAt: null,
      expiresAt: null,
      status: "unused",
      roomId: null,
    };
    db().codes.set(code, record);
    return record;
  }
  throw new Error("Kunde inte skapa testkod.");
}

export async function getCode(raw: string, now = new Date()): Promise<CaseCodeRecord | null> {
  await ensureSeeded(now);
  const code = normalizeCode(raw);
  const record = db().codes.get(code);
  if (!record) return null;
  if (record.roomId && record.activatedAt && record.status !== "solved" && record.status !== "revealed") {
    const room = await loadRoom(record.code, now);
    if (room && room.status !== record.status) {
      return { ...record, status: room.status, expiresAt: room.expiresAt };
    }
  }
  return { ...record };
}

async function loadRoom(code: string, now: Date): Promise<RoomState | null> {
  const stored = db().rooms.get(code);
  if (!stored) return null;
  const room = refreshStatus(hydrateRoom(cloneRoom(stored)), now);
  if (room.status === "expired" && stored.status !== "expired") {
    await saveRoom(room);
    const record = db().codes.get(code);
    if (record) db().codes.set(code, { ...record, status: "expired" });
  }
  return room;
}

async function saveRoom(room: RoomState, announce = true): Promise<void> {
  db().rooms.set(room.code, cloneRoom(room));
  const record = db().codes.get(room.code);
  if (record) {
    db().codes.set(room.code, {
      ...record,
      status: room.status,
      activatedAt: room.activatedAt,
      expiresAt: room.expiresAt,
      roomId: room.id,
    });
  }
  if (announce) publish(room.code, room.version);
}

export async function previewCode(raw: string, now = new Date()) {
  const record = await getCode(raw, now);
  if (!record) return { error: "Okänd fallkod." };
  if (record.status === "unused") {
    return {
      code: record.code,
      status: record.status,
      players: [] as { slot: number; name: string; isHost: boolean }[],
    };
  }
  const room = await loadRoom(record.code, now);
  if (!room) return { error: "Rummet saknas." };
  return {
    code: room.code,
    status: room.status,
    players: room.slots.map((slot) => ({ slot: slot.slot, name: slot.name, isHost: slot.isHost })),
    consumed: room.status === "solved" || room.status === "revealed",
  };
}

export async function join(input: {
  code: string;
  name: string;
  slot?: number;
  token?: string;
  now?: Date;
}): Promise<{ token: string; slot: number; view: RoomView } | { error: string; code?: string }> {
  const now = input.now ?? new Date();
  await ensureSeeded(now);
  const code = normalizeCode(input.code);
  const record = db().codes.get(code);
  if (!record) return { error: "Okänd spelkod. Kontrollera koden på ditt mejl eller presentkort." };

  let room = record.roomId ? await loadRoom(code, now) : null;
  if (!room) {
    if (record.status !== "unused") return { error: "Koden kan inte startas." };
    if (!getCase(record.caseId)) {
      return { error: `Okänt fall: "${record.caseId}". Kontrollera spelkoden eller kontakta supporten.` };
    }
    room = createLobbyRoom({ id: newId("rum"), code, caseId: record.caseId, now });
  }

  const joined = joinRoom(room, {
    name: normalizeName(input.name),
    slot: input.slot,
    token: input.token,
    now,
  });
  if ("error" in joined) return { error: joined.error.message, code: joined.error.code };

  let next = joined.room;
  let token = joined.slot.token;
  if (!token) {
    token = newToken();
    next = assignToken(next, joined.slot.slot, token);
  } else if (input.token && input.token !== token) {
    token = joined.slot.token;
  }
  await saveRoom(next);
  return { token, slot: joined.slot.slot, view: buildView(next, { kind: "player", slot: joined.slot.slot, token }, now) };
}

export async function act(input: {
  code: string;
  token: string;
  action: RoomAction;
  now?: Date;
}): Promise<{ view: RoomView; message?: string } | { error: string }> {
  const now = input.now ?? new Date();
  const code = normalizeCode(input.code);
  const room = await loadRoom(code, now);
  if (!room) return { error: "Rummet saknas." };
  const result = applyAction(room, input.token, input.action, now);
  if ("error" in result) return { error: result.error.message };
  await saveRoom(result.room);
  const player = result.room.slots.find((slot) => slot.token === input.token);
  return {
    view: buildView(
      result.room,
      player ? { kind: "player", slot: player.slot, token: input.token } : { kind: "public" },
      now,
    ),
    message: result.message,
  };
}

export async function playerView(codeRaw: string, token: string, now = new Date()): Promise<RoomView | null> {
  const room = await loadRoom(normalizeCode(codeRaw), now);
  if (!room) return null;
  const player = room.slots.find((slot) => slot.token === token);
  if (!player) return null;
  return buildView(room, { kind: "player", slot: player.slot, token }, now);
}

export async function createTvSession(now = new Date()) {
  await ensureSeeded(now);
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const pairingCode = newPairingCode();
    if (db().tv.has(pairingCode)) continue;
    const token = newToken();
    db().tv.set(pairingCode, {
      pairingCode,
      token,
      roomCode: null,
      createdAt: now.toISOString(),
      audioUnlocked: false,
      lastSeenAt: null,
    });
    return { pairingCode, token };
  }
  throw new Error("Kunde inte skapa TV-kod.");
}

export async function pairTv(input: {
  roomCode: string;
  playerToken: string;
  pairingCode: string;
  now?: Date;
}): Promise<{ view: RoomView } | { error: string }> {
  const now = input.now ?? new Date();
  const pairingCode = normalizeCode(input.pairingCode);
  const roomCode = normalizeCode(input.roomCode);
  const session = db().tv.get(pairingCode);
  if (!session) return { error: "Ingen TV väntar på den koden." };
  const room = await loadRoom(roomCode, now);
  const previousCode = room?.tv.pairingCode ?? null;
  const acted = await act({
    code: roomCode,
    token: input.playerToken,
    action: { type: "pairTv", pairingCode },
    now,
  });
  if ("error" in acted) return acted;
  if (previousCode && previousCode !== pairingCode) {
    const previous = db().tv.get(previousCode);
    if (previous) db().tv.set(previousCode, { ...previous, roomCode: null });
  }
  db().tv.set(pairingCode, { ...session, roomCode, lastSeenAt: now.toISOString() });
  return { view: acted.view };
}

export async function unpairTv(input: {
  roomCode: string;
  playerToken: string;
  now?: Date;
}): Promise<{ view: RoomView; message?: string } | { error: string }> {
  const now = input.now ?? new Date();
  const roomCode = normalizeCode(input.roomCode);
  const room = await loadRoom(roomCode, now);
  const previousCode = room?.tv.pairingCode ?? null;
  const acted = await act({
    code: roomCode,
    token: input.playerToken,
    action: { type: "unpairTv" },
    now,
  });
  if ("error" in acted) return acted;
  if (previousCode) {
    const previous = db().tv.get(previousCode);
    if (previous) db().tv.set(previousCode, { ...previous, roomCode: null });
  }
  return acted;
}

export async function tvView(pairingCodeRaw: string, token: string, now = new Date()) {
  const pairingCode = normalizeCode(pairingCodeRaw);
  const session = db().tv.get(pairingCode);
  if (!session || session.token !== token) return { error: "TV-sessionen saknas." };
  if (!session.roomCode) {
    return { pairingCode, paired: false as const, view: null };
  }
  const room = await loadRoom(session.roomCode, now);
  if (!room || !room.tv.paired || room.tv.pairingCode !== pairingCode) {
    db().tv.set(pairingCode, { ...session, roomCode: null });
    return { pairingCode, paired: false as const, view: null };
  }
  const seen = markTvSeen(room, now);
  await saveRoom(seen, false);
  db().tv.set(pairingCode, { ...session, lastSeenAt: now.toISOString() });
  return {
    pairingCode,
    paired: true as const,
    view: buildView(seen, { kind: "tv", token }, now),
  };
}

export async function unlockTvAudio(pairingCodeRaw: string, token: string, now = new Date()) {
  const pairingCode = normalizeCode(pairingCodeRaw);
  const session = db().tv.get(pairingCode);
  if (!session || session.token !== token) return { error: "TV-sessionen saknas." };
  db().tv.set(pairingCode, { ...session, audioUnlocked: true });
  if (session.roomCode) {
    const room = await loadRoom(session.roomCode, now);
    if (room) await saveRoom(markTvAudio(room, true));
  }
  return { ok: true };
}

export async function roomVersion(codeRaw: string, now = new Date()): Promise<number | null> {
  const room = await loadRoom(normalizeCode(codeRaw), now);
  return room?.version ?? null;
}

export { FULL_LOBBY_MESSAGE };
