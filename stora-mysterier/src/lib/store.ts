import { defaultCaseId } from "../cases";
import {
  applyAction,
  assignToken,
  createLobbyRoom,
  FULL_LOBBY_MESSAGE,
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
import { sql } from "./db";
import { publish } from "./hub";
import { newId, newPairingCode, newTestCode, newToken } from "./ids";

const SEED_CODES = ["ROSLAGEN-TEST", "GRISSLE-TEST", "BRYGGA-TEST"];

interface CodeRow {
  code: string;
  case_id: string;
  created_at: string | Date;
  activated_at: string | Date | null;
  expires_at: string | Date | null;
  status: CaseCodeRecord["status"];
  room_id: string | null;
}

interface RoomRow {
  id: string;
  code: string;
  version: number;
  state: RoomState | string;
}

interface TvRow {
  pairing_code: string;
  token: string;
  room_code: string | null;
  created_at: string | Date;
  audio_unlocked: boolean;
}

function iso(value: string | Date | null): string | null {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function parseRoom(row: RoomRow): RoomState {
  const room = typeof row.state === "string" ? (JSON.parse(row.state) as RoomState) : row.state;
  return {
    ...room,
    tv: {
      ...room.tv,
      lastSeenAt: room.tv.lastSeenAt ?? null,
    },
  };
}

export async function resetForTests(now = new Date()): Promise<void> {
  await sql("delete from rooms");
  await sql("delete from tv_sessions");
  await sql("delete from case_codes");
  await ensureSeeded(now);
}

export async function ensureSeeded(now = new Date()): Promise<void> {
  for (const code of SEED_CODES) {
    await sql(
      `insert into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id)
       values ($1, $2, $3, null, null, 'unused', null)
       on conflict (code) do nothing`,
      [code, defaultCaseId, now.toISOString()],
    );
  }
}

export async function createTestCode(now = new Date()): Promise<CaseCodeRecord> {
  await ensureSeeded(now);
  const open = await sql<{ count: string }>(
    "select count(*)::text as count from case_codes where status = 'unused' and code like 'TEST-%'",
  );
  if (Number(open[0]?.count ?? 0) >= 200) {
    throw new Error("För många oanvända testkoder. Använd en befintlig kod först.");
  }
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = newTestCode();
    const existing = await sql<CodeRow>("select code from case_codes where code = $1", [code]);
    if (existing.length > 0) continue;
    await sql(
      `insert into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id)
       values ($1, $2, $3, null, null, 'unused', null)`,
      [code, defaultCaseId, now.toISOString()],
    );
    return {
      code,
      caseId: defaultCaseId,
      createdAt: now.toISOString(),
      activatedAt: null,
      expiresAt: null,
      status: "unused",
      roomId: null,
    };
  }
  throw new Error("Kunde inte skapa testkod.");
}

export async function getCode(raw: string, now = new Date()): Promise<CaseCodeRecord | null> {
  await ensureSeeded(now);
  const code = normalizeCode(raw);
  const rows = await sql<CodeRow>("select * from case_codes where code = $1", [code]);
  if (rows.length === 0) return null;
  const record = mapCode(rows[0]);
  if (record.roomId && record.activatedAt && record.status !== "solved" && record.status !== "revealed") {
    const room = await loadRoom(record.code, now);
    if (room && room.status !== record.status) {
      return { ...record, status: room.status, expiresAt: room.expiresAt };
    }
  }
  return record;
}

function mapCode(row: CodeRow): CaseCodeRecord {
  return {
    code: row.code,
    caseId: row.case_id,
    createdAt: iso(row.created_at)!,
    activatedAt: iso(row.activated_at),
    expiresAt: iso(row.expires_at),
    status: row.status,
    roomId: row.room_id,
  };
}

async function loadRoom(code: string, now: Date): Promise<RoomState | null> {
  const rows = await sql<RoomRow>("select * from rooms where code = $1", [code]);
  if (rows.length === 0) return null;
  const room = refreshStatus(parseRoom(rows[0]), now);
  if (room.status === "expired" && parseRoom(rows[0]).status !== "expired") {
    await saveRoom(room);
    await sql("update case_codes set status = 'expired' where code = $1", [code]);
  }
  return room;
}

async function saveRoom(room: RoomState, announce = true): Promise<void> {
  await sql(
    `insert into rooms (id, code, version, state, updated_at)
     values ($1, $2, $3, $4::jsonb, $5)
     on conflict (id) do update set version = excluded.version, state = excluded.state, updated_at = excluded.updated_at`,
    [room.id, room.code, room.version, JSON.stringify(room), new Date().toISOString()],
  );
  await sql("update case_codes set status = $2, activated_at = $3, expires_at = $4, room_id = $5 where code = $1", [
    room.code,
    room.status,
    room.activatedAt,
    room.expiresAt,
    room.id,
  ]);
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
}): Promise<
  | { token: string; slot: number; view: RoomView }
  | { error: string; code?: string }
> {
  const now = input.now ?? new Date();
  await ensureSeeded(now);
  const code = normalizeCode(input.code);
  const rows = await sql<CodeRow>("select * from case_codes where code = $1", [code]);
  if (rows.length === 0) return { error: "Okänd fallkod. Skapa en testkod eller använd ROSLAGEN-TEST." };
  const record = mapCode(rows[0]);

  let room = record.roomId ? await loadRoom(code, now) : null;
  if (!room) {
    if (record.status !== "unused") return { error: "Koden kan inte startas." };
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
    const existing = await sql<TvRow>("select pairing_code from tv_sessions where pairing_code = $1", [pairingCode]);
    if (existing.length > 0) continue;
    const token = newToken();
    await sql(
      `insert into tv_sessions (pairing_code, token, room_code, created_at, audio_unlocked)
       values ($1, $2, null, $3, false)`,
      [pairingCode, token, now.toISOString()],
    );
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
  const sessions = await sql<TvRow>("select * from tv_sessions where pairing_code = $1", [pairingCode]);
  if (sessions.length === 0) return { error: "Ingen TV väntar på den koden." };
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
    await sql("update tv_sessions set room_code = null where pairing_code = $1", [previousCode]);
  }
  await sql("update tv_sessions set room_code = $2, last_seen_at = $3 where pairing_code = $1", [
    pairingCode,
    roomCode,
    now.toISOString(),
  ]);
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
    await sql("update tv_sessions set room_code = null where pairing_code = $1", [previousCode]);
  }
  return acted;
}

export async function tvView(pairingCodeRaw: string, token: string, now = new Date()) {
  const pairingCode = normalizeCode(pairingCodeRaw);
  const sessions = await sql<TvRow>("select * from tv_sessions where pairing_code = $1 and token = $2", [
    pairingCode,
    token,
  ]);
  if (sessions.length === 0) return { error: "TV-sessionen saknas." };
  const session = sessions[0];
  if (!session.room_code) {
    return { pairingCode, paired: false as const, view: null };
  }
  const room = await loadRoom(session.room_code, now);
  if (!room || !room.tv.paired || room.tv.pairingCode !== pairingCode) {
    if (session.room_code) {
      await sql("update tv_sessions set room_code = null where pairing_code = $1", [pairingCode]);
    }
    return { pairingCode, paired: false as const, view: null };
  }
  const seen = markTvSeen(room, now);
  await saveRoom(seen, false);
  await sql("update tv_sessions set last_seen_at = $2 where pairing_code = $1", [pairingCode, now.toISOString()]);
  return {
    pairingCode,
    paired: true as const,
    view: buildView(seen, { kind: "tv", token }, now),
  };
}

export async function unlockTvAudio(pairingCodeRaw: string, token: string, now = new Date()) {
  const pairingCode = normalizeCode(pairingCodeRaw);
  const sessions = await sql<TvRow>("select * from tv_sessions where pairing_code = $1 and token = $2", [
    pairingCode,
    token,
  ]);
  if (sessions.length === 0) return { error: "TV-sessionen saknas." };
  await sql("update tv_sessions set audio_unlocked = true where pairing_code = $1", [pairingCode]);
  const roomCode = sessions[0].room_code;
  if (roomCode) {
    const room = await loadRoom(roomCode, now);
    if (room) await saveRoom(markTvAudio(room, true));
  }
  return { ok: true };
}

export async function roomVersion(codeRaw: string, now = new Date()): Promise<number | null> {
  const room = await loadRoom(normalizeCode(codeRaw), now);
  return room?.version ?? null;
}

export { FULL_LOBBY_MESSAGE };
