import {
  TOP_LIMIT,
  calendarBounds,
  isAllowedOrigin,
  isEditToken,
  isUuidV4,
  validateNickname,
  validateRocket,
  validateStats,
  weekNumber,
  type StatsInput,
} from "./validate";

export interface Env {
  DB: D1Database;
}

type PlayerRow = {
  player_id: string;
  edit_token_hash: string;
  nickname: string;
  total_solved_days: number;
  current_day_streak: number;
  best_day_streak: number;
  current_week_streak: number;
  best_week_streak: number;
  first_try_no_hint_count: number;
  created_at: string;
  updated_at: string;
};

const LIMITS = {
  readIp: { limit: 120, windowSec: 60 },
  writeIp: { limit: 30, windowSec: 600 },
  writePlayer: { limit: 20, windowSec: 600 },
};

function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    Vary: "Origin",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
  if (isAllowedOrigin(origin)) headers["Access-Control-Allow-Origin"] = origin as string;
  return headers;
}

function json(data: unknown, status: number, origin: string | null, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...corsHeaders(origin),
      ...extra,
    },
  });
}

function fail(status: number, error: string, origin: string | null, code?: string): Response {
  return json({ ok: false, error, ...(code ? { code } : {}) }, status, origin);
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hitLimit(
  db: D1Database,
  bucket: string,
  rule: { limit: number; windowSec: number },
  nowMs: number,
): Promise<boolean> {
  const windowStart = Math.floor(nowMs / 1000 / rule.windowSec) * rule.windowSec;
  const row = await db
    .prepare(
      `INSERT INTO rate_limits (bucket, window_start, count) VALUES (?1, ?2, 1)
       ON CONFLICT(bucket) DO UPDATE SET
         count = CASE WHEN rate_limits.window_start = ?2 THEN rate_limits.count + 1 ELSE 1 END,
         window_start = ?2
       RETURNING count`,
    )
    .bind(bucket, windowStart)
    .first<{ count: number }>();
  // Städa gamla fönster då och då.
  if (Math.random() < 0.02) {
    await db.prepare("DELETE FROM rate_limits WHERE window_start < ?1").bind(windowStart - 86400).run();
  }
  return (row?.count ?? 1) > rule.limit;
}

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 4096) return null;
  try {
    const text = await request.text();
    if (text.length > 4096) return null;
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function publicPlayer(row: PlayerRow) {
  return {
    nickname: row.nickname,
    totalSolvedDays: row.total_solved_days,
    currentDayStreak: row.current_day_streak,
    bestDayStreak: row.best_day_streak,
    currentWeekStreak: row.current_week_streak,
    bestWeekStreak: row.best_week_streak,
    firstTryNoHintCount: row.first_try_no_hint_count,
  };
}

async function rocketBoard(db: D1Database, weekId: string) {
  const rows = await db
    .prepare(
      `SELECT r.player_id, r.weekend_ms, r.submitted_at, p.nickname
       FROM rocket_results r JOIN players p ON p.player_id = r.player_id
       WHERE r.week_id = ?1
       ORDER BY r.weekend_ms ASC, r.submitted_at ASC
       LIMIT ?2`,
    )
    .bind(weekId, TOP_LIMIT)
    .all<{ player_id: string; weekend_ms: number; submitted_at: string; nickname: string }>();
  return rows.results.map((r, i) => ({
    rank: i + 1,
    nickname: r.nickname,
    weekendMs: r.weekend_ms,
    weekId,
    playerId: r.player_id,
  }));
}

async function scoreboard(request: Request, env: Env, origin: string | null, now: Date): Promise<Response> {
  const url = new URL(request.url);
  const bounds = calendarBounds(now);
  const requested = url.searchParams.get("week");
  let weekId = bounds.activeWeekId;
  if (requested !== null) {
    const n = weekNumber(requested);
    if (n === null) return fail(400, "Okänd vecka.", origin);
    weekId = `v${n}`;
  }
  const playerIdParam = url.searchParams.get("playerId");
  const playerId = playerIdParam && isUuidV4(playerIdParam) ? playerIdParam.toLowerCase() : null;

  const db = env.DB;
  const countRow = await db.prepare("SELECT COUNT(*) AS n FROM players").first<{ n: number }>();

  let rocketWeek = weekId;
  let scope: "current" | "previous" | "empty" = "current";
  let entries = await rocketBoard(db, weekId);
  if (entries.length === 0) {
    const latest = await db
      .prepare(
        `SELECT week_id FROM rocket_results
         GROUP BY week_id
         ORDER BY CAST(SUBSTR(week_id, 2) AS INTEGER) DESC
         LIMIT 1`,
      )
      .first<{ week_id: string }>();
    if (latest) {
      rocketWeek = latest.week_id;
      scope = "previous";
      entries = await rocketBoard(db, rocketWeek);
    } else {
      scope = "empty";
    }
  }

  const streakRows = await db
    .prepare(
      `SELECT * FROM players
       ORDER BY best_day_streak DESC, current_day_streak DESC, best_week_streak DESC, updated_at ASC
       LIMIT ?1`,
    )
    .bind(TOP_LIMIT)
    .all<PlayerRow>();
  const sharpRows = await db
    .prepare(
      `SELECT * FROM players
       ORDER BY first_try_no_hint_count DESC, total_solved_days DESC, updated_at ASC
       LIMIT ?1`,
    )
    .bind(TOP_LIMIT)
    .all<PlayerRow>();

  let me: unknown = null;
  if (playerId) {
    const meRow = await db.prepare("SELECT * FROM players WHERE player_id = ?1").bind(playerId).first<PlayerRow>();
    if (meRow) {
      const streakRank = await db
        .prepare(
          `SELECT COUNT(*) + 1 AS r FROM players
           WHERE best_day_streak > ?1
              OR (best_day_streak = ?1 AND current_day_streak > ?2)
              OR (best_day_streak = ?1 AND current_day_streak = ?2 AND best_week_streak > ?3)
              OR (best_day_streak = ?1 AND current_day_streak = ?2 AND best_week_streak = ?3 AND updated_at < ?4)`,
        )
        .bind(meRow.best_day_streak, meRow.current_day_streak, meRow.best_week_streak, meRow.updated_at)
        .first<{ r: number }>();
      const sharpRank = await db
        .prepare(
          `SELECT COUNT(*) + 1 AS r FROM players
           WHERE first_try_no_hint_count > ?1
              OR (first_try_no_hint_count = ?1 AND total_solved_days > ?2)
              OR (first_try_no_hint_count = ?1 AND total_solved_days = ?2 AND updated_at < ?3)`,
        )
        .bind(meRow.first_try_no_hint_count, meRow.total_solved_days, meRow.updated_at)
        .first<{ r: number }>();
      const myRocket = await db
        .prepare("SELECT weekend_ms, submitted_at FROM rocket_results WHERE player_id = ?1 AND week_id = ?2")
        .bind(playerId, rocketWeek)
        .first<{ weekend_ms: number; submitted_at: string }>();
      let rocketRank: number | null = null;
      if (myRocket) {
        const rr = await db
          .prepare(
            `SELECT COUNT(*) + 1 AS r FROM rocket_results
             WHERE week_id = ?1 AND (weekend_ms < ?2 OR (weekend_ms = ?2 AND submitted_at < ?3))`,
          )
          .bind(rocketWeek, myRocket.weekend_ms, myRocket.submitted_at)
          .first<{ r: number }>();
        rocketRank = rr?.r ?? null;
      }
      me = {
        ...publicPlayer(meRow),
        ranks: {
          rocket: rocketRank,
          streak: streakRank?.r ?? null,
          sharpEye: sharpRank?.r ?? null,
        },
        rocket: myRocket ? { weekId: rocketWeek, weekendMs: myRocket.weekend_ms } : null,
      };
    }
  }

  const strip = (list: { playerId: string }[]) =>
    list.map(({ playerId: id, ...rest }) => ({ ...rest, isMe: playerId !== null && id === playerId }));

  return json(
    {
      ok: true,
      activeWeekId: bounds.activeWeekId,
      requestedWeekId: weekId,
      playerCount: countRow?.n ?? 0,
      rocket: {
        weekId: rocketWeek,
        scope,
        entries: strip(entries),
      },
      streak: {
        entries: streakRows.results.map((row, i) => ({
          rank: i + 1,
          ...publicPlayer(row),
          isMe: playerId !== null && row.player_id === playerId,
        })),
      },
      sharpEye: {
        entries: sharpRows.results.map((row, i) => ({
          rank: i + 1,
          ...publicPlayer(row),
          isMe: playerId !== null && row.player_id === playerId,
        })),
      },
      me,
      generatedAt: now.toISOString(),
    },
    200,
    origin,
  );
}

async function sync(request: Request, env: Env, origin: string | null, now: Date, ip: string): Promise<Response> {
  const db = env.DB;
  if (await hitLimit(db, `wip:${ip}`, LIMITS.writeIp, now.getTime())) {
    return fail(429, "För många försök. Vänta en stund och försök igen.", origin);
  }
  const body = await readJson(request);
  if (!body) return fail(400, "Ogiltig begäran.", origin);
  if (!isUuidV4(body.playerId)) return fail(400, "Ogiltigt spelar-ID.", origin);
  const playerId = (body.playerId as string).toLowerCase();
  if (!isEditToken(body.editToken)) return fail(400, "Ogiltig spelarnyckel.", origin);
  if (await hitLimit(db, `wpl:${playerId}`, LIMITS.writePlayer, now.getTime())) {
    return fail(429, "För många försök. Vänta en stund och försök igen.", origin);
  }

  const nick = validateNickname(body.nickname);
  if (!nick.ok) return fail(400, nick.error, origin, "nickname");

  const bounds = calendarBounds(now);
  const stats = validateStats(body.stats, bounds);
  if (!stats.ok) return fail(400, stats.error, origin, "stats");

  let rocket: { weekId: string; weekendMs: number } | null = null;
  if (body.rocket !== undefined && body.rocket !== null) {
    const r = validateRocket(body.rocket, bounds);
    if (!r.ok) return fail(400, r.error, origin, "rocket");
    rocket = { weekId: r.rocket.weekId, weekendMs: r.rocket.weekendMs };
  }

  const tokenHash = await sha256Hex(body.editToken as string);
  const existing = await db.prepare("SELECT * FROM players WHERE player_id = ?1").bind(playerId).first<PlayerRow>();
  const nowIso = now.toISOString();
  let registered = false;

  if (existing) {
    if (!safeEqual(existing.edit_token_hash, tokenHash)) {
      return fail(403, "Spelarnyckeln stämmer inte. Den här platsen på topplistan tillhör en annan webbläsare.", origin, "token");
    }
    const s: StatsInput = stats.stats;
    await db
      .prepare(
        `UPDATE players SET nickname = ?2, total_solved_days = ?3, current_day_streak = ?4, best_day_streak = ?5,
           current_week_streak = ?6, best_week_streak = ?7, first_try_no_hint_count = ?8, updated_at = ?9
         WHERE player_id = ?1`,
      )
      .bind(
        playerId,
        nick.nickname,
        s.totalSolvedDays,
        s.currentDayStreak,
        s.bestDayStreak,
        s.currentWeekStreak,
        s.bestWeekStreak,
        s.firstTryNoHintCount,
        nowIso,
      )
      .run();
  } else {
    const s = stats.stats;
    await db
      .prepare(
        `INSERT INTO players (player_id, edit_token_hash, nickname, total_solved_days, current_day_streak, best_day_streak,
           current_week_streak, best_week_streak, first_try_no_hint_count, created_at, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?10)`,
      )
      .bind(
        playerId,
        tokenHash,
        nick.nickname,
        s.totalSolvedDays,
        s.currentDayStreak,
        s.bestDayStreak,
        s.currentWeekStreak,
        s.bestWeekStreak,
        s.firstTryNoHintCount,
        nowIso,
      )
      .run();
    registered = true;
  }

  let rocketStatus: "none" | "saved" | "already_recorded" = "none";
  if (rocket) {
    const inserted = await db
      .prepare(
        `INSERT INTO rocket_results (player_id, week_id, weekend_ms, submitted_at) VALUES (?1, ?2, ?3, ?4)
         ON CONFLICT(player_id, week_id) DO NOTHING`,
      )
      .bind(playerId, rocket.weekId, rocket.weekendMs, nowIso)
      .run();
    rocketStatus = (inserted.meta?.changes ?? 0) > 0 ? "saved" : "already_recorded";
  }

  return json({ ok: true, registered, nickname: nick.nickname, rocket: rocketStatus }, registered ? 201 : 200, origin);
}

async function removeMe(request: Request, env: Env, origin: string | null, now: Date, ip: string): Promise<Response> {
  const db = env.DB;
  if (await hitLimit(db, `wip:${ip}`, LIMITS.writeIp, now.getTime())) {
    return fail(429, "För många försök. Vänta en stund och försök igen.", origin);
  }
  const url = new URL(request.url);
  let playerId: unknown = url.searchParams.get("playerId");
  let editToken: unknown = url.searchParams.get("editToken") ?? request.headers.get("x-edit-token");
  if (!playerId || !editToken) {
    const body = await readJson(request);
    if (body) {
      playerId = playerId ?? body.playerId;
      editToken = editToken ?? body.editToken;
    }
  }
  if (!isUuidV4(playerId)) return fail(400, "Ogiltigt spelar-ID.", origin);
  if (!isEditToken(editToken)) return fail(403, "Spelarnyckeln saknas eller är ogiltig.", origin, "token");
  const id = (playerId as string).toLowerCase();
  const existing = await db.prepare("SELECT edit_token_hash FROM players WHERE player_id = ?1").bind(id).first<{ edit_token_hash: string }>();
  if (!existing) return json({ ok: true, deleted: false }, 200, origin);
  const tokenHash = await sha256Hex(editToken as string);
  if (!safeEqual(existing.edit_token_hash, tokenHash)) {
    return fail(403, "Spelarnyckeln stämmer inte. Du kan bara ta bort din egen plats.", origin, "token");
  }
  await db.batch([
    db.prepare("DELETE FROM rocket_results WHERE player_id = ?1").bind(id),
    db.prepare("DELETE FROM players WHERE player_id = ?1").bind(id),
  ]);
  return json({ ok: true, deleted: true }, 200, origin);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const now = new Date();

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    try {
      if (request.method === "GET" && (path === "/api/health" || path === "/health")) {
        const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM players").first<{ n: number }>();
        return json({ ok: true, service: "veckansfall-scoreboard", players: row?.n ?? 0, time: now.toISOString() }, 200, origin);
      }
      if (request.method === "GET" && path === "/api/scoreboard") {
        if (await hitLimit(env.DB, `rip:${ip}`, LIMITS.readIp, now.getTime())) {
          return fail(429, "För många förfrågningar. Vänta en stund.", origin);
        }
        return await scoreboard(request, env, origin, now);
      }
      if (request.method === "POST" && path === "/api/scoreboard/sync") {
        return await sync(request, env, origin, now, ip);
      }
      if (request.method === "DELETE" && path === "/api/scoreboard/me") {
        return await removeMe(request, env, origin, now, ip);
      }
      if (path === "/" && request.method === "GET") {
        return json({ ok: true, service: "veckansfall-scoreboard", endpoints: ["/api/health", "/api/scoreboard"] }, 200, origin);
      }
      return fail(404, "Sidan finns inte.", origin);
    } catch (error) {
      console.error("scoreboard error", error);
      return fail(500, "Topplistan kunde inte nås just nu. Försök igen senare.", origin);
    }
  },
};
