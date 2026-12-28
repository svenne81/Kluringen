import { defaultCaseId } from "../cases";
import { normalizeCode } from "../game/engine";
import type { CaseCodeRecord, RoomState } from "../game/types";
import { newPairingCode, newTestCode, newToken } from "../lib/ids";
import type { Env } from "./env";

const SEED_CODES = ["ROSLAGEN-TEST", "GRISSLE-TEST", "BRYGGA-TEST"];

interface CodeRow {
  code: string;
  case_id: string;
  created_at: string;
  activated_at: string | null;
  expires_at: string | null;
  status: CaseCodeRecord["status"];
  room_id: string | null;
}

export interface TvSessionRow {
  pairing_code: string;
  token: string;
  room_code: string | null;
  created_at: string;
  audio_unlocked: number;
  last_seen_at: string | null;
}

function mapCode(row: CodeRow): CaseCodeRecord {
  return {
    code: row.code,
    caseId: row.case_id,
    createdAt: row.created_at,
    activatedAt: row.activated_at,
    expiresAt: row.expires_at,
    status: row.status,
    roomId: row.room_id,
  };
}

export async function ensureSeeded(env: Env, now = new Date()): Promise<void> {
  for (const code of SEED_CODES) {
    await env.DB.prepare(
      `insert or ignore into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id)
       values (?, ?, ?, null, null, 'unused', null)`,
    )
      .bind(code, defaultCaseId, now.toISOString())
      .run();
  }
}

export async function getCode(env: Env, raw: string, now = new Date()): Promise<CaseCodeRecord | null> {
  await ensureSeeded(env, now);
  const row = await env.DB.prepare("select * from case_codes where code = ?").bind(normalizeCode(raw)).first<CodeRow>();
  return row ? mapCode(row) : null;
}

export async function saveCodeFromRoom(env: Env, room: RoomState): Promise<void> {
  await env.DB.prepare(
    "update case_codes set status = ?, activated_at = ?, expires_at = ?, room_id = ? where code = ?",
  )
    .bind(room.status, room.activatedAt, room.expiresAt, room.id, room.code)
    .run();
}

export async function createTestCode(env: Env, now = new Date()): Promise<CaseCodeRecord> {
  await ensureSeeded(env, now);
  const open = await env.DB.prepare(
    "select count(*) as count from case_codes where status = 'unused' and code like 'TEST-%'",
  ).first<{ count: number }>();
  if (Number(open?.count ?? 0) >= 200) {
    throw new Error("För många oanvända testkoder. Använd en befintlig kod först.");
  }
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = newTestCode();
    const existing = await env.DB.prepare("select code from case_codes where code = ?").bind(code).first();
    if (existing) continue;
    await env.DB.prepare(
      `insert into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id)
       values (?, ?, ?, null, null, 'unused', null)`,
    )
      .bind(code, defaultCaseId, now.toISOString())
      .run();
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

export async function createTvSession(env: Env, now = new Date()) {
  await ensureSeeded(env, now);
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const pairingCode = newPairingCode();
    const existing = await env.DB.prepare("select pairing_code from tv_sessions where pairing_code = ?")
      .bind(pairingCode)
      .first();
    if (existing) continue;
    const token = newToken();
    await env.DB.prepare(
      `insert into tv_sessions (pairing_code, token, room_code, created_at, audio_unlocked, last_seen_at)
       values (?, ?, null, ?, 0, null)`,
    )
      .bind(pairingCode, token, now.toISOString())
      .run();
    return { pairingCode, token };
  }
  throw new Error("Kunde inte skapa TV-kod.");
}

export async function getTvSession(env: Env, pairingCode: string, token?: string): Promise<TvSessionRow | null> {
  if (token) {
    return env.DB.prepare("select * from tv_sessions where pairing_code = ? and token = ?")
      .bind(normalizeCode(pairingCode), token)
      .first<TvSessionRow>();
  }
  return env.DB.prepare("select * from tv_sessions where pairing_code = ?")
    .bind(normalizeCode(pairingCode))
    .first<TvSessionRow>();
}

export async function setTvRoom(env: Env, pairingCode: string, roomCode: string | null, lastSeenAt?: string | null) {
  if (lastSeenAt !== undefined) {
    await env.DB.prepare("update tv_sessions set room_code = ?, last_seen_at = ? where pairing_code = ?")
      .bind(roomCode, lastSeenAt, normalizeCode(pairingCode))
      .run();
    return;
  }
  await env.DB.prepare("update tv_sessions set room_code = ? where pairing_code = ?")
    .bind(roomCode, normalizeCode(pairingCode))
    .run();
}

export async function unlockTvSessionAudio(env: Env, pairingCode: string) {
  await env.DB.prepare("update tv_sessions set audio_unlocked = 1 where pairing_code = ?")
    .bind(normalizeCode(pairingCode))
    .run();
}
