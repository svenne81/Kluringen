import { getDefaultCaseId } from "../cases/registry";
import { normalizeCode } from "../game/engine";
import type {
  CaseCodeRecord,
  CodeSource,
  EmailStatus,
  OrderCodeEntry,
  OrderRecord,
  OrderStatus,
  RoomState,
} from "../game/types";
import { computeStartExpiresAt } from "../lib/code-validity";
import { newGameCode, newPairingCode, newTestCode, newToken } from "../lib/ids";
import type { CheckoutStore } from "../server/checkout";
import type { DemoStore } from "../server/demo";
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
  source?: CodeSource | null;
  max_players?: number | null;
  note?: string | null;
  order_id?: string | null;
  revoked_at?: string | null;
  start_expires_at?: string | null;
}

interface OrderRow {
  id: string;
  stripe_session_id: string | null;
  case_id: string;
  email: string;
  buyer_name: string | null;
  amount_ore: number;
  currency: string;
  status: OrderStatus;
  code: string | null;
  is_gift: number;
  gift_recipient_email: string | null;
  gift_message: string | null;
  email_status: EmailStatus;
  email_error: string | null;
  email_sent_at: string | null;
  created_at: string;
  paid_at: string | null;
  case_ids_json?: string | null;
  codes_json?: string | null;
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
    source: row.source ?? "test",
    maxPlayers: row.max_players ?? 4,
    note: row.note ?? null,
    orderId: row.order_id ?? null,
    revokedAt: row.revoked_at ?? null,
    startExpiresAt: row.start_expires_at ?? null,
  };
}

function parseJsonArray(value: string | null | undefined): unknown[] | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function parseCaseIds(value: string | null | undefined): string[] | null {
  const arr = parseJsonArray(value);
  if (!arr) return null;
  const ids = arr.filter((x): x is string => typeof x === 'string' && x.length > 0);
  return ids.length > 0 ? ids : null;
}

function parseOrderCodes(value: string | null | undefined): OrderCodeEntry[] | null {
  const arr = parseJsonArray(value);
  if (!arr) return null;
  const codes = arr.filter(
    (x): x is OrderCodeEntry =>
      Boolean(x) && typeof x === 'object' && typeof (x as OrderCodeEntry).caseId === 'string' && typeof (x as OrderCodeEntry).code === 'string',
  );
  return codes.length > 0 ? codes.map((c) => ({ caseId: c.caseId, code: c.code })) : null;
}

function mapOrder(row: OrderRow): OrderRecord {
  return {
    id: row.id,
    stripeSessionId: row.stripe_session_id,
    caseId: row.case_id,
    email: row.email,
    buyerName: row.buyer_name,
    amountOre: row.amount_ore,
    currency: row.currency,
    status: row.status,
    code: row.code,
    isGift: Boolean(row.is_gift),
    giftRecipientEmail: row.gift_recipient_email,
    giftMessage: row.gift_message,
    emailStatus: row.email_status,
    emailError: row.email_error,
    emailSentAt: row.email_sent_at,
    createdAt: row.created_at,
    paidAt: row.paid_at,
    caseIds: parseCaseIds(row.case_ids_json),
    codes: parseOrderCodes(row.codes_json),
  };
}

export async function ensureSeeded(env: Env, now = new Date()): Promise<void> {
  for (const code of SEED_CODES) {
    await env.DB.prepare(
      `insert or ignore into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id)
       values (?, ?, ?, null, null, 'unused', null)`,
    )
      .bind(code, getDefaultCaseId(), now.toISOString())
      .run();
  }
}

export async function getCode(env: Env, raw: string, now = new Date()): Promise<CaseCodeRecord | null> {
  await ensureSeeded(env, now);
  const row = await env.DB.prepare("select * from case_codes where code = ?")
    .bind(normalizeCode(raw))
    .first<CodeRow>();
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
      .bind(code, getDefaultCaseId(), now.toISOString())
      .run();
    return {
      code,
      caseId: getDefaultCaseId(),
      createdAt: now.toISOString(),
      activatedAt: null,
      expiresAt: null,
      status: "unused",
      roomId: null,
      source: "test",
      maxPlayers: 4,
      note: null,
      orderId: null,
      revokedAt: null,
    };
  }
  throw new Error("Kunde inte skapa testkod.");
}

async function insertUniqueCode(
  env: Env,
  input: {
    caseId: string;
    source: CodeSource;
    maxPlayers: number;
    note: string | null;
    orderId: string | null;
    now: Date;
    prefix?: string;
  },
): Promise<CaseCodeRecord> {
  const createdAt = input.now.toISOString();
  const maxPlayers = Math.min(4, Math.max(1, Math.floor(input.maxPlayers)));
  // Betalda koder (Stripe-köp och presentkort) får 90 dagars giltighet för spelstart.
  // Admin- och testkoder behåller ingen startgräns.
  const startExpiresAt =
    input.source === "stripe" || input.source === "gift" ? computeStartExpiresAt(input.now) : null;
  for (let attempt = 0; attempt < 16; attempt += 1) {
    const code = input.prefix === "TEST" ? newTestCode() : newGameCode(input.prefix ?? "FALL");
    const existing = await env.DB.prepare("select code from case_codes where code = ?").bind(code).first();
    if (existing) continue;
    await env.DB.prepare(
      `insert into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id, source, max_players, note, order_id, revoked_at, start_expires_at)
       values (?, ?, ?, null, null, 'unused', null, ?, ?, ?, ?, null, ?)`,
    )
      .bind(code, input.caseId, createdAt, input.source, maxPlayers, input.note, input.orderId, startExpiresAt)
      .run();
    return {
      code,
      caseId: input.caseId,
      createdAt,
      activatedAt: null,
      expiresAt: null,
      status: "unused",
      roomId: null,
      source: input.source,
      maxPlayers,
      note: input.note,
      orderId: input.orderId,
      revokedAt: null,
      startExpiresAt,
    };
  }
  throw new Error("Kunde inte generera en unik spelkod.");
}

export function createD1CheckoutStore(env: Env): CheckoutStore {
  return {
    async createOrder(order: OrderRecord): Promise<void> {
      await env.DB.prepare(
        `insert into orders (
          id, stripe_session_id, case_id, email, buyer_name, amount_ore, currency,
          status, code, is_gift, gift_recipient_email, gift_message,
          email_status, email_error, email_sent_at, created_at, paid_at,
          case_ids_json
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
        .bind(
          order.id,
          order.stripeSessionId,
          order.caseId,
          order.email,
          order.buyerName,
          order.amountOre,
          order.currency,
          order.status,
          order.code,
          order.isGift ? 1 : 0,
          order.giftRecipientEmail,
          order.giftMessage,
          order.emailStatus,
          order.emailError,
          order.emailSentAt,
          order.createdAt,
          order.paidAt,
          order.caseIds && order.caseIds.length > 1 ? JSON.stringify(order.caseIds) : null,
        )
        .run();
    },

    async getOrderById(id: string): Promise<OrderRecord | null> {
      const row = await env.DB.prepare("select * from orders where id = ?").bind(id).first<OrderRow>();
      return row ? mapOrder(row) : null;
    },

    async getOrderByStripeSessionId(sessionId: string): Promise<OrderRecord | null> {
      const row = await env.DB.prepare("select * from orders where stripe_session_id = ?")
        .bind(sessionId)
        .first<OrderRow>();
      return row ? mapOrder(row) : null;
    },

    async updateOrderStripeSession(orderId: string, stripeSessionId: string): Promise<void> {
      await env.DB.prepare("update orders set stripe_session_id = ? where id = ?")
        .bind(stripeSessionId, orderId)
        .run();
    },

    async markOrderPaidWithCode(input): Promise<{ order: OrderRecord; alreadyPaid: boolean }> {
      const existing = await env.DB.prepare('select * from orders where id = ?')
        .bind(input.orderId)
        .first<OrderRow>();
      if (!existing) throw new Error(`Order saknas: ${input.orderId}`);
      if (existing.status === 'paid' && existing.code) {
        return { order: mapOrder(existing), alreadyPaid: true };
      }

      // Spelpaket: en egen spelkod per fall. Enstaka köp: exakt en kod som tidigare.
      const bundleIds = parseCaseIds(existing.case_ids_json);
      const caseIds = bundleIds && bundleIds.length > 1 ? bundleIds : [input.caseId];
      const generatedCodes: CaseCodeRecord[] = [];
      const cleanup = async () => {
        for (const g of generatedCodes) {
          await env.DB.prepare("delete from case_codes where code = ? and status = 'unused'").bind(g.code).run();
        }
      };
      try {
        for (const caseId of caseIds) {
          generatedCodes.push(
            await insertUniqueCode(env, {
              caseId,
              source: input.source,
              maxPlayers: input.maxPlayers,
              note: input.note,
              orderId: input.orderId,
              now: new Date(input.paidAt),
              prefix: input.source === 'gift' ? 'GAVA' : 'FALL',
            }),
          );
        }
      } catch (err) {
        await cleanup();
        throw err;
      }
      const entries: OrderCodeEntry[] = generatedCodes.map((g) => ({ caseId: g.caseId, code: g.code }));
      const codesJson = caseIds.length > 1 ? JSON.stringify(entries) : null;

      const updateResult = await env.DB.prepare(
        "update orders set status = 'paid', code = ?, codes_json = ?, paid_at = ? where id = ? and status != 'paid'",
      )
        .bind(generatedCodes[0].code, codesJson, input.paidAt, input.orderId)
        .run();

      const changes = Number(updateResult.meta?.changes ?? 0);
      if (changes === 0) {
        // En annan samtida webhook vann racet: städa bort dubblettkoderna och returnera befintlig order.
        await cleanup();
        const winner = await env.DB.prepare('select * from orders where id = ?')
          .bind(input.orderId)
          .first<OrderRow>();
        if (!winner) throw new Error(`Order försvann: ${input.orderId}`);
        return { order: mapOrder(winner), alreadyPaid: true };
      }

      const updated = await env.DB.prepare('select * from orders where id = ?')
        .bind(input.orderId)
        .first<OrderRow>();
      if (!updated) throw new Error(`Kunde inte läsa uppdaterad order: ${input.orderId}`);
      return { order: mapOrder(updated), alreadyPaid: false };
    },

    async updateOrderEmailStatus(orderId, status, error, sentAt): Promise<void> {
      await env.DB.prepare(
        "update orders set email_status = ?, email_error = ?, email_sent_at = ? where id = ?",
      )
        .bind(status, error, sentAt, orderId)
        .run();
    },

    async createManagedCode(input): Promise<CaseCodeRecord> {
      await ensureSeeded(env, input.now);
      return insertUniqueCode(env, input);
    },

    async getCodeRecord(code: string): Promise<CaseCodeRecord | null> {
      return getCode(env, code);
    },

    async setCodeRevoked(code: string, revokedAt: string | null): Promise<CaseCodeRecord | null> {
      const normalized = normalizeCode(code);
      const existing = await env.DB.prepare("select * from case_codes where code = ?")
        .bind(normalized)
        .first<CodeRow>();
      if (!existing) return null;
      await env.DB.prepare("update case_codes set revoked_at = ? where code = ?")
        .bind(revokedAt, normalized)
        .run();
      const updated = await env.DB.prepare("select * from case_codes where code = ?")
        .bind(normalized)
        .first<CodeRow>();
      return updated ? mapCode(updated) : null;
    },

    async listCodes(limit = 200): Promise<CaseCodeRecord[]> {
      await ensureSeeded(env);
      const rows = await env.DB.prepare(
        "select * from case_codes order by created_at desc limit ?",
      )
        .bind(limit)
        .all<CodeRow>();
      return (rows.results ?? []).map(mapCode);
    },

    async listOrders(limit = 100): Promise<OrderRecord[]> {
      const rows = await env.DB.prepare(
        "select * from orders order by created_at desc limit ?",
      )
        .bind(limit)
        .all<OrderRow>();
      return (rows.results ?? []).map(mapOrder);
    },
  };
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

export function createD1DemoStore(env: Env): DemoStore {
  return {
    async createDemoCode(input): Promise<CaseCodeRecord> {
      const createdAt = input.now.toISOString();
      const maxPlayers = Math.min(4, Math.max(1, Math.floor(input.maxPlayers)));
      await env.DB.prepare(
        `insert into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id, source, max_players, note, order_id, revoked_at)
         values (?, ?, ?, null, null, 'unused', null, 'test', ?, ?, null, null)`,
      )
        .bind(input.code, input.caseId, createdAt, maxPlayers, input.note)
        .run();
      return {
        code: input.code,
        caseId: input.caseId,
        createdAt,
        activatedAt: null,
        expiresAt: null,
        status: "unused",
        roomId: null,
        source: "test",
        maxPlayers,
        note: input.note,
        orderId: null,
        revokedAt: null,
      };
    },
  };
}
