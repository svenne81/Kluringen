import { normalizeCode } from "../game/engine";
import type { RoomAction } from "../game/engine";
import { handleAdminRequest } from "../server/admin";
import { createDemoRateLimiter, handleDemoStart } from "../server/demo";
import { handlePublicTestCodeRequest } from "../server/public-codes";
import {
  getCatalogResponse,
  handleCheckoutStatus,
  handleCreateCheckoutSession,
  handleStripeWebhook,
  validateCodeAccess,
  type CheckoutEnvConfig,
  type CreateCheckoutInput,
} from "../server/checkout";
import { CaseRoom } from "./case-room";
import {
  createD1CheckoutStore,
  createD1DemoStore,
  createTvSession,
  getCode,
  getTvSession,
  saveCodeFromRoom,
  setTvRoom,
  unlockTvSessionAudio,
} from "./d1";
import type { Env } from "./env";

export { CaseRoom };

const demoRateLimiter = createDemoRateLimiter({ maxPerWindow: 10, windowMs: 15 * 60_000 });

function json(data: unknown, status = 200): Response {
  return Response.json(data, { status });
}

function roomStub(env: Env, code: string) {
  return env.CASE_ROOM.get(env.CASE_ROOM.idFromName(normalizeCode(code)));
}

async function readJson<T>(request: Request): Promise<T | null> {
  return (await request.json().catch(() => null)) as T | null;
}

function checkoutConfig(env: Env): CheckoutEnvConfig {
  return {
    stripeSecretKey: env.STRIPE_SECRET_KEY,
    stripeWebhookSecret: env.STRIPE_WEBHOOK_SECRET,
    resendApiKey: env.RESEND_API_KEY,
    emailFrom: env.EMAIL_FROM,
    allowDemoCheckout: env.ALLOW_DEMO_CHECKOUT === "true",
    publicAppUrl: env.PUBLIC_APP_URL,
  };
}

const AUDIO_TYPES: Record<string, string> = {
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
};

function parseByteRange(header: string, size: number): { start: number; end: number } | null | "ignore" {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return "ignore";
  const [, startText, endText] = match;
  if (startText === "" && endText === "") return "ignore";
  if (startText === "") {
    const suffix = Number(endText);
    if (!Number.isFinite(suffix) || suffix <= 0) return null;
    return { start: Math.max(0, size - suffix), end: size - 1 };
  }
  const start = Number(startText);
  let end = endText === "" ? size - 1 : Number(endText);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return "ignore";
  if (start >= size || end < start) return null;
  end = Math.min(end, size - 1);
  return { start, end };
}

// Static assets ignore Range and answer 200 with the whole file, which makes
// browsers treat audio as non-seekable. Serve /audio/* with byte ranges here.
async function serveAudio(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") return env.ASSETS.fetch(request);
  const assetHeaders = new Headers(request.headers);
  assetHeaders.delete("range");
  assetHeaders.delete("if-range");
  const asset = await env.ASSETS.fetch(
    new Request(url.toString(), { method: "GET", headers: assetHeaders }),
  );
  if (asset.status !== 200) return asset;

  const ext = url.pathname.slice(url.pathname.lastIndexOf(".")).toLowerCase();
  const contentType = AUDIO_TYPES[ext] ?? asset.headers.get("content-type") ?? "application/octet-stream";
  const bytes = new Uint8Array(await asset.arrayBuffer());
  const size = bytes.byteLength;

  const headers = new Headers(asset.headers);
  headers.set("Content-Type", contentType);
  headers.set("Accept-Ranges", "bytes");
  headers.delete("Content-Encoding");

  const rangeHeader = request.headers.get("Range");
  const ifRange = request.headers.get("If-Range");
  const etag = asset.headers.get("ETag");
  const rangeAllowed = !ifRange || (etag !== null && ifRange === etag);

  if (rangeHeader && rangeAllowed && size > 0) {
    const range = parseByteRange(rangeHeader, size);
    if (range === null) {
      headers.set("Content-Range", `bytes */${size}`);
      headers.set("Content-Length", "0");
      return new Response(null, { status: 416, headers });
    }
    if (range !== "ignore") {
      const slice = bytes.subarray(range.start, range.end + 1);
      headers.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
      headers.set("Content-Length", String(slice.byteLength));
      return new Response(request.method === "HEAD" ? null : slice, { status: 206, headers });
    }
  }

  headers.set("Content-Length", String(size));
  headers.delete("Content-Range");
  return new Response(request.method === "HEAD" ? null : bytes, { status: 200, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/ws") {
      const code = normalizeCode(url.searchParams.get("code") ?? "");
      if (!code) return json({ error: "Fallkod saknas." }, 400);
      return roomStub(env, code).fetch(request);
    }

    // Catalog, Checkout, Stripe Webhook & Admin
    if (url.pathname === "/api/catalog" && request.method === "GET") {
      return json(getCatalogResponse(checkoutConfig(env)));
    }

    // Publik lista över publicerade fall (samma data som /api/catalog, utan köpstatus).
    if (url.pathname === "/api/cases" && request.method === "GET") {
      return json({ cases: getCatalogResponse(checkoutConfig(env)).cases });
    }

    if (url.pathname === "/api/checkout/session" && request.method === "POST") {
      const body = await readJson<CreateCheckoutInput>(request);
      const store = createD1CheckoutStore(env);
      const res = await handleCreateCheckoutSession(store, body, checkoutConfig(env), url.origin);
      return json(res.body, res.status);
    }

    if (url.pathname === "/api/checkout/status" && request.method === "GET") {
      const store = createD1CheckoutStore(env);
      const res = await handleCheckoutStatus(store, url.searchParams.get("session_id"));
      return json(res.body, res.status);
    }

    if (url.pathname === "/api/webhooks/stripe" && request.method === "POST") {
      const rawBody = await request.text();
      const store = createD1CheckoutStore(env);
      const res = await handleStripeWebhook(
        store,
        rawBody,
        request.headers.get("Stripe-Signature"),
        checkoutConfig(env),
        url.origin,
      );
      return json(res.body, res.status);
    }

    if (url.pathname.startsWith("/api/admin/")) {
      const store = createD1CheckoutStore(env);
      return handleAdminRequest(request, {
        store,
        adminToken: env.ADMIN_TOKEN,
        checkoutConfig: checkoutConfig(env),
        publicAppUrl: env.PUBLIC_APP_URL,
      });
    }

    // Publik skapning av gratis testkoder är avstängd. Koder skapas endast via /api/admin/codes (ADMIN_TOKEN).
    if (url.pathname === "/api/codes") {
      return handlePublicTestCodeRequest();
    }

    // Dedikerad endpoint för kostnadsfritt 10-minuters smakprov — strikt låst till smakprov-vaxholm, kan aldrig starta betalda fall.
    if (url.pathname === "/api/demo/start" && request.method === "POST") {
      const clientIp =
        request.headers.get("CF-Connecting-IP") ??
        request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ??
        "unknown";
      const res = await handleDemoStart({
        store: createD1DemoStore(env),
        rateLimiter: demoRateLimiter,
        clientIp,
        now: new Date(),
      });
      return json(res.body, res.status);
    }

    if (url.pathname === "/api/preview" && request.method === "GET") {
      const record = await getCode(env, url.searchParams.get("code") ?? "");
      if (!record) return json({ error: "Okänd fallkod." }, 404);
      if (record.revokedAt) {
        return json({ error: "Den här fallkoden är återkallad och kan inte längre användas." }, 403);
      }
      if (record.status === "unused" || !record.roomId) {
        return json({ code: record.code, status: record.status, players: [] });
      }
      const preview = await roomStub(env, record.code).fetch("https://case-room/preview");
      const data = (await preview.json()) as {
        error?: string;
        code?: string;
        status?: string;
        players?: unknown;
        consumed?: boolean;
        room?: never;
      };
      if (data.error) return json({ error: data.error }, 404);
      if (data.room) await saveCodeFromRoom(env, data.room);
      return json({ code: data.code, status: data.status, players: data.players, consumed: data.consumed });
    }

    if (url.pathname === "/api/join" && request.method === "POST") {
      const body = await readJson<{ code?: string; name?: string; slot?: number; token?: string; locale?: string }>(request);
      if (!body?.code) return json({ error: "Fallkod saknas." }, 400);
      const record = await getCode(env, body.code);
      const access = validateCodeAccess(record, { locale: body.locale === "en" ? "en" : "sv" });
      if (!access.ok) return json({ error: access.error }, access.status);
      const response = await roomStub(env, access.record.code).fetch("https://case-room/join", {
        method: "POST",
        body: JSON.stringify({
          code: access.record.code,
          caseId: access.record.caseId,
          name: body.name ?? "",
          slot: body.slot,
          token: body.token,
          maxPlayers: access.record.maxPlayers ?? 4,
          now: new Date().toISOString(),
        }),
      });
      const result = (await response.json()) as {
        error?: string;
        code?: string;
        token?: string;
        slot?: number;
        view?: unknown;
        room?: never;
      };
      if (result.error) return json(result, result.code === "full" ? 409 : 400);
      if (result.room) await saveCodeFromRoom(env, result.room);
      return json({ token: result.token, slot: result.slot, view: result.view });
    }

    if (url.pathname === "/api/state" && request.method === "GET") {
      const code = url.searchParams.get("code") ?? "";
      const token = url.searchParams.get("token") ?? "";
      return roomStub(env, code).fetch(
        `https://case-room/player?token=${encodeURIComponent(token)}&now=${encodeURIComponent(new Date().toISOString())}`,
      );
    }

    if (url.pathname === "/api/action" && request.method === "POST") {
      const body = await readJson<{ code?: string; token?: string; action?: RoomAction }>(request);
      if (!body?.code || !body.token || !body.action) return json({ error: "Ofullständig begäran." }, 400);
      const response = await roomStub(env, body.code).fetch("https://case-room/act", {
        method: "POST",
        body: JSON.stringify({ token: body.token, action: body.action, now: new Date().toISOString() }),
      });
      const result = (await response.json()) as { error?: string; view?: unknown; message?: string; room?: never };
      if (result.error) return json(result, 400);
      if (result.room) await saveCodeFromRoom(env, result.room);
      return json({ view: result.view, message: result.message });
    }

    if (url.pathname === "/api/tv/session" && request.method === "POST") {
      return json(await createTvSession(env));
    }

    if (url.pathname === "/api/tv/pair" && request.method === "POST") {
      const body = await readJson<{ code?: string; token?: string; pairingCode?: string }>(request);
      if (!body?.code || !body.token || !body.pairingCode) return json({ error: "Ofullständig parkoppling." }, 400);
      const session = await getTvSession(env, body.pairingCode);
      if (!session) return json({ error: "Ingen TV väntar på den koden." }, 400);
      const current = await roomStub(env, body.code).fetch("https://case-room/room");
      const currentRoom = ((await current.json()) as { room: { tv?: { pairingCode?: string | null } } | null }).room;
      const previousCode = currentRoom?.tv?.pairingCode ?? null;
      const response = await roomStub(env, body.code).fetch("https://case-room/act", {
        method: "POST",
        body: JSON.stringify({
          token: body.token,
          action: { type: "pairTv", pairingCode: body.pairingCode },
          now: new Date().toISOString(),
        }),
      });
      const result = (await response.json()) as { error?: string; view?: unknown; room?: never };
      if (result.error) return json(result, 400);
      if (previousCode && previousCode !== normalizeCode(body.pairingCode)) {
        await setTvRoom(env, previousCode, null);
      }
      await setTvRoom(env, body.pairingCode, normalizeCode(body.code), new Date().toISOString());
      if (result.room) await saveCodeFromRoom(env, result.room);
      return json({ view: result.view });
    }

    if (url.pathname === "/api/tv/unpair" && request.method === "POST") {
      const body = await readJson<{ code?: string; token?: string }>(request);
      if (!body?.code || !body.token) return json({ error: "Ofullständig frånkoppling." }, 400);
      const current = await roomStub(env, body.code).fetch("https://case-room/room");
      const currentRoom = ((await current.json()) as { room: { tv?: { pairingCode?: string | null } } | null }).room;
      const previousCode = currentRoom?.tv?.pairingCode ?? null;
      const response = await roomStub(env, body.code).fetch("https://case-room/act", {
        method: "POST",
        body: JSON.stringify({
          token: body.token,
          action: { type: "unpairTv" },
          now: new Date().toISOString(),
        }),
      });
      const result = (await response.json()) as { error?: string; view?: unknown; message?: string; room?: never };
      if (result.error) return json(result, 400);
      if (previousCode) await setTvRoom(env, previousCode, null);
      if (result.room) await saveCodeFromRoom(env, result.room);
      return json({ view: result.view, message: result.message });
    }

    if (url.pathname === "/api/tv/state" && request.method === "GET") {
      const pairingCode = normalizeCode(url.searchParams.get("pairingCode") ?? "");
      const token = url.searchParams.get("token") ?? "";
      const session = await getTvSession(env, pairingCode, token);
      if (!session) return json({ error: "TV-sessionen saknas." }, 404);
      if (!session.room_code) return json({ pairingCode, paired: false, view: null });
      const response = await roomStub(env, session.room_code).fetch(
        `https://case-room/tv?pairingCode=${encodeURIComponent(pairingCode)}&token=${encodeURIComponent(token)}&now=${encodeURIComponent(new Date().toISOString())}`,
      );
      const state = (await response.json()) as { paired: boolean; view: unknown; room?: never };
      if (!state.paired) {
        await setTvRoom(env, pairingCode, null);
        return json({ pairingCode, paired: false, view: null });
      }
      await setTvRoom(env, pairingCode, session.room_code, new Date().toISOString());
      if (state.room) await saveCodeFromRoom(env, state.room);
      return json({ pairingCode, paired: true, view: state.view, audioUnlocked: Boolean(session.audio_unlocked) });
    }

    if (url.pathname === "/api/tv/audio" && request.method === "POST") {
      const body = await readJson<{ pairingCode?: string; token?: string }>(request);
      if (!body?.pairingCode || !body.token) return json({ error: "TV-session saknas." }, 400);
      const session = await getTvSession(env, body.pairingCode, body.token);
      if (!session) return json({ error: "TV-session saknas." }, 404);
      await unlockTvSessionAudio(env, body.pairingCode);
      if (session.room_code) {
        await roomStub(env, session.room_code).fetch("https://case-room/tv-audio", { method: "POST" });
      }
      return json({ ok: true });
    }

    if (url.pathname === "/api/tv/video" && request.method === "POST") {
      const body = await readJson<{ pairingCode?: string; token?: string; id?: number }>(request);
      if (!body?.pairingCode || !body.token || typeof body.id !== "number") return json({ error: "TV-session saknas." }, 400);
      const session = await getTvSession(env, body.pairingCode, body.token);
      if (!session) return json({ error: "TV-session saknas." }, 404);
      if (!session.room_code) return json({ ok: false }, 400);
      const response = await roomStub(env, session.room_code).fetch("https://case-room/tv-video", {
        method: "POST",
        body: JSON.stringify({ pairingCode: normalizeCode(body.pairingCode), id: body.id }),
      });
      return json(await response.json(), response.status);
    }

    if (url.pathname === "/api/tv/soundscape" && request.method === "POST") {
      const body = await readJson<{
        pairingCode?: string;
        token?: string;
        ambientEnabled?: boolean;
        cuesEnabled?: boolean;
        ambientVolume?: number;
      }>(request);
      if (!body?.pairingCode || !body.token) return json({ error: "TV-session saknas." }, 400);
      const session = await getTvSession(env, body.pairingCode, body.token);
      if (!session) return json({ error: "TV-session saknas." }, 404);
      if (session.room_code) {
        await roomStub(env, session.room_code).fetch("https://case-room/tv-soundscape", {
          method: "POST",
          body: JSON.stringify({
            ambientEnabled: body.ambientEnabled,
            cuesEnabled: body.cuesEnabled,
            ambientVolume: body.ambientVolume,
          }),
        });
      }
      return json({ ok: true });
    }

    if ((url.pathname === "/api/tv/disconnect" || url.pathname === "/api/tv/setting") && request.method === "POST") {
      const body = await readJson<{ pairingCode?: string; token?: string; tvOnlyAudio?: boolean }>(request);
      if (!body?.pairingCode || !body.token) return json({ error: "TV-session saknas." }, 400);
      const session = await getTvSession(env, body.pairingCode, body.token);
      if (!session) return json({ error: "TV-session saknas." }, 404);
      const pairingCode = normalizeCode(body.pairingCode);
      if (url.pathname === "/api/tv/disconnect") {
        if (session.room_code) {
          await roomStub(env, session.room_code).fetch("https://case-room/tv-disconnect", {
            method: "POST",
            body: JSON.stringify({ pairingCode }),
          });
        }
        await setTvRoom(env, pairingCode, null);
        return json({ ok: true, paired: false });
      }
      if (!session.room_code) return json({ ok: false }, 400);
      const response = await roomStub(env, session.room_code).fetch("https://case-room/tv-setting", {
        method: "POST",
        body: JSON.stringify({ pairingCode, tvOnlyAudio: Boolean(body.tvOnlyAudio) }),
      });
      return json(await response.json());
    }

    if (url.pathname === "/api/events" && request.method === "GET") {
      const code = normalizeCode(url.searchParams.get("code") ?? "");
      if (!code) return json({ error: "Fallkod saknas." }, 400);
      const encoder = new TextEncoder();
      let lastVersion = -1;
      const stream = new ReadableStream({
        async start(controller) {
          const send = async () => {
            const response = await roomStub(env, code).fetch("https://case-room/version");
            const data = (await response.json()) as { version: number | null };
            if (data.version == null || data.version === lastVersion) return;
            lastVersion = data.version;
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ version: data.version })}\n\n`));
          };
          await send();
          const started = Date.now();
          while (Date.now() - started < 25_000 && !request.signal.aborted) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            if (request.signal.aborted) break;
            await send();
          }
          controller.close();
        },
      });
      return new Response(stream, {
        headers: {
          "content-type": "text/event-stream",
          "cache-control": "no-cache, no-transform",
        },
      });
    }

    if (url.pathname.startsWith("/audio/")) {
      return serveAudio(request, env, url);
    }

    if (url.pathname.startsWith("/video/resolutions/") || url.pathname.startsWith("/video/resolution-")) {
      const asset = await env.ASSETS.fetch(request);
      const type = asset.headers.get("content-type") ?? "";
      if (asset.status === 404 || type.toLowerCase().startsWith("text/html")) {
        await asset.body?.cancel();
        return new Response(request.method === "HEAD" ? null : "Not found", {
          status: 404,
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
        });
      }
      return asset;
    }

    return env.ASSETS.fetch(request);
  },
};
