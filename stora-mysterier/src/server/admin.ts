import { getCatalogCase, getDefaultCaseId, listPublishedCatalog } from "../cases/registry";
import { normalizeCode } from "../game/engine";
import type { CaseCodeRecord, CodeSource } from "../game/types";
import { dispatchOrderEmails, isValidEmail, type CheckoutEnvConfig, type CheckoutStore } from "./checkout";
import { renderGiftEmail, renderPurchaseEmail, sendEmailViaResend, type ResendResult } from "./email";
import { resolvePublicAppOrigin } from "./public-url";
import { hmacSha256Hex, timingSafeEqualText } from "./stripe";

export const ADMIN_COOKIE_NAME = "sm_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 timmar

function parseCookies(header: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  }
  return out;
}

export async function createAdminCookieValue(adminToken: string, nowMs = Date.now()): Promise<string> {
  const exp = Math.floor(nowMs / 1000) + SESSION_TTL_SECONDS;
  const sig = await hmacSha256Hex(adminToken, `admin-session:${exp}`);
  return `${exp}.${sig}`;
}

export async function verifyAdminCookieValue(
  cookieValue: string | undefined,
  adminToken: string,
  nowMs = Date.now(),
): Promise<boolean> {
  if (!cookieValue) return false;
  const dot = cookieValue.indexOf(".");
  if (dot <= 0) return false;
  const exp = Number(cookieValue.slice(0, dot));
  const sig = cookieValue.slice(dot + 1);
  if (!Number.isInteger(exp) || exp < Math.floor(nowMs / 1000)) return false;
  const expected = await hmacSha256Hex(adminToken, `admin-session:${exp}`);
  return timingSafeEqualText(sig, expected);
}

export async function verifyAdminAuth(
  request: Request,
  adminToken: string | undefined,
  nowMs = Date.now(),
): Promise<{ ok: true } | { ok: false; status: 503 | 401; error: string }> {
  const secret = adminToken?.trim();
  if (!secret) {
    return {
      ok: false,
      status: 503,
      error: "Admin-gränssnittet är avstängt (ADMIN_TOKEN är inte konfigurerad).",
    };
  }

  const authHeader = request.headers.get("Authorization")?.trim() ?? "";
  if (authHeader.toLowerCase().startsWith("bearer ")) {
    const bearer = authHeader.slice(7).trim();
    if (bearer && timingSafeEqualText(bearer, secret)) {
      return { ok: true };
    }
    return { ok: false, status: 401, error: "Ogiltig admin-token." };
  }

  const cookies = parseCookies(request.headers.get("Cookie"));
  const cookieValid = await verifyAdminCookieValue(cookies[ADMIN_COOKIE_NAME], secret, nowMs);
  if (cookieValid) return { ok: true };

  return { ok: false, status: 401, error: "Inloggning krävs." };
}

function buildSetCookieHeader(value: string, requestUrl: string, maxAge: number): string {
  const secure = requestUrl.startsWith("https://") ? "; Secure" : "";
  return `${ADMIN_COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export interface AdminRequestOptions {
  store: CheckoutStore;
  adminToken?: string;
  checkoutConfig: CheckoutEnvConfig;
  now?: Date;
  fetchImpl?: typeof fetch;
  publicAppUrl?: string;
}

export async function handleAdminRequest(
  request: Request,
  options: AdminRequestOptions,
): Promise<Response> {
  const url = new URL(request.url);
  const now = options.now ?? new Date();
  const fetchImpl = options.fetchImpl ?? fetch;

  // Login endpoint
  if (url.pathname === "/api/admin/login" && request.method === "POST") {
    const secret = options.adminToken?.trim();
    if (!secret) {
      return Response.json(
        { error: "Admin-gränssnittet är avstängt (ADMIN_TOKEN är inte konfigurerad)." },
        { status: 503 },
      );
    }
    const body = (await request.json().catch(() => null)) as { token?: string } | null;
    const provided = body?.token?.trim() ?? "";
    if (!provided || !timingSafeEqualText(provided, secret)) {
      return Response.json({ error: "Fel admin-token." }, { status: 401 });
    }
    const cookieVal = await createAdminCookieValue(secret, now.getTime());
    return Response.json(
      { ok: true },
      {
        status: 200,
        headers: {
          "Set-Cookie": buildSetCookieHeader(cookieVal, request.url, SESSION_TTL_SECONDS),
        },
      },
    );
  }

  // Logout endpoint
  if (url.pathname === "/api/admin/logout" && request.method === "POST") {
    return Response.json(
      { ok: true },
      {
        status: 200,
        headers: {
          "Set-Cookie": buildSetCookieHeader("", request.url, 0),
        },
      },
    );
  }

  // All other /api/admin/* endpoints require auth
  const auth = await verifyAdminAuth(request, options.adminToken, now.getTime());
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  // GET /api/admin/overview
  if (url.pathname === "/api/admin/overview" && request.method === "GET") {
    const [codes, orders] = await Promise.all([
      options.store.listCodes(200),
      options.store.listOrders(100),
    ]);

    const byStatus: Record<string, number> = {};
    const bySource: Record<string, number> = {};
    let revokedCount = 0;

    for (const code of codes) {
      byStatus[code.status] = (byStatus[code.status] ?? 0) + 1;
      const src = code.source ?? "test";
      bySource[src] = (bySource[src] ?? 0) + 1;
      if (code.revokedAt) revokedCount += 1;
    }

    let paidOrdersCount = 0;
    let totalRevenueOre = 0;
    for (const order of orders) {
      if (order.status === "paid") {
        paidOrdersCount += 1;
        totalRevenueOre += order.amountOre;
      }
    }

    return Response.json({
      summary: {
        totalCodes: codes.length,
        revokedCodes: revokedCount,
        byStatus,
        bySource,
        totalOrders: orders.length,
        paidOrders: paidOrdersCount,
        totalRevenueOre,
        totalRevenueSek: Math.round(totalRevenueOre / 100),
        stripeConfigured: Boolean(options.checkoutConfig.stripeSecretKey?.trim()),
        webhookConfigured: Boolean(options.checkoutConfig.stripeWebhookSecret?.trim()),
        resendConfigured: Boolean(options.checkoutConfig.resendApiKey?.trim()),
      },
      cases: listPublishedCatalog().map((item) => ({ id: item.id, title: item.title })),
      codes,
      orders,
    });
  }

  // POST /api/admin/codes
  if (url.pathname === "/api/admin/codes" && request.method === "POST") {
    const body = (await request.json().catch(() => null)) as {
      count?: number;
      source?: CodeSource;
      caseId?: string;
      maxPlayers?: number;
      note?: string;
      sendToEmail?: string;
      buyerName?: string;
      giftMessage?: string;
    } | null;

    const count = Math.floor(Number(body?.count ?? 1));
    if (!Number.isFinite(count) || count < 1 || count > 20) {
      return Response.json({ error: "Antal koder måste vara mellan 1 och 20." }, { status: 400 });
    }

    const allowedSources: CodeSource[] = ["test", "gift", "admin"];
    const source: CodeSource = allowedSources.includes(body?.source as CodeSource)
      ? (body!.source as CodeSource)
      : "admin";

    const caseItem = getCatalogCase(body?.caseId ?? getDefaultCaseId());
    if (!caseItem) {
      return Response.json({ error: "Okänt fall." }, { status: 400 });
    }

    const maxPlayers = Math.min(4, Math.max(1, Math.floor(Number(body?.maxPlayers ?? 4))));
    const note = body?.note?.trim().slice(0, 160) || null;
    const sendToEmail = body?.sendToEmail?.trim() || "";

    if (sendToEmail && !isValidEmail(sendToEmail)) {
      return Response.json({ error: "Ogiltig e-postadress för direktutskick." }, { status: 400 });
    }
    if (sendToEmail && count > 1) {
      return Response.json(
        { error: "Direktutskick via e-post stöds bara när du skapar 1 kod åt gången." },
        { status: 400 },
      );
    }

    const prefix = source === "test" ? "TEST" : source === "gift" ? "GAVA" : "FALL";
    const created: CaseCodeRecord[] = [];
    for (let i = 0; i < count; i += 1) {
      const record = await options.store.createManagedCode({
        caseId: caseItem.id,
        source,
        maxPlayers,
        note,
        orderId: null,
        now,
        prefix,
      });
      created.push(record);
    }

    let emailResult: ResendResult | null = null;
    if (sendToEmail && created.length === 1) {
      const code = created[0].code;
      const rendered =
        source === "gift"
          ? renderGiftEmail({
              code,
              caseTitle: caseItem.title,
              origin: resolvePublicAppOrigin(url.origin, options.publicAppUrl),
              buyerName: body?.buyerName ?? null,
              giftMessage: body?.giftMessage ?? note,
              maxPlayers,
            })
          : renderPurchaseEmail({
              code,
              caseTitle: caseItem.title,
              origin: resolvePublicAppOrigin(url.origin, options.publicAppUrl),
              buyerName: body?.buyerName ?? null,
              maxPlayers,
            });
      emailResult = await sendEmailViaResend(
        { apiKey: options.checkoutConfig.resendApiKey, from: options.checkoutConfig.emailFrom },
        { to: sendToEmail, ...rendered },
        fetchImpl,
      );
    }

    return Response.json({ codes: created, emailResult }, { status: 201 });
  }

  // POST /api/admin/codes/:code/revoke
  const revokeMatch = /^\/api\/admin\/codes\/([^/]+)\/revoke$/.exec(url.pathname);
  if (revokeMatch && request.method === "POST") {
    const rawCode = decodeURIComponent(revokeMatch[1]);
    const code = normalizeCode(rawCode);
    const body = (await request.json().catch(() => null)) as { unrevoke?: boolean } | null;
    const revokedAt = body?.unrevoke ? null : now.toISOString();
    const updated = await options.store.setCodeRevoked(code, revokedAt);
    if (!updated) {
      return Response.json({ error: "Fallkoden hittades inte." }, { status: 404 });
    }
    return Response.json({ code: updated });
  }

  // POST /api/admin/orders/:id/resend
  const resendMatch = /^\/api\/admin\/orders\/([^/]+)\/resend$/.exec(url.pathname);
  if (resendMatch && request.method === "POST") {
    const orderId = decodeURIComponent(resendMatch[1]);
    const order = await options.store.getOrderById(orderId);
    if (!order) {
      return Response.json({ error: "Ordern hittades inte." }, { status: 404 });
    }
    if (order.status !== "paid" || !order.code) {
      return Response.json({ error: "Endast betalda ordrar med spelkod kan skickas om." }, { status: 400 });
    }
    const result = await dispatchOrderEmails(
      options.store,
      order,
      options.checkoutConfig,
      resolvePublicAppOrigin(url.origin, options.publicAppUrl),
      now,
      fetchImpl,
    );
    const refreshed = await options.store.getOrderById(orderId);
    return Response.json({ emailResult: result, order: refreshed });
  }

  return Response.json({ error: "Okänd admin-endpoint." }, { status: 404 });
}
