import assert from "node:assert/strict";
import test from "node:test";
import { createLobbyRoom, joinRoom, normalizeCode } from "../src/game/engine";
import type { CaseCodeRecord, EmailStatus, OrderRecord } from "../src/game/types";
import { newGameCode, newTestCode } from "../src/lib/ids";
import { handleAdminRequest } from "../src/server/admin";
import {
  handleCheckoutStatus,
  handleCreateCheckoutSession,
  handleStripeWebhook,
  validateCodeAccess,
  type CheckoutStore,
} from "../src/server/checkout";
import {
  renderGiftEmail,
  renderGiftReceiptEmail,
  renderPurchaseEmail,
} from "../src/server/email";
import { signStripePayload, verifyStripeSignature } from "../src/server/stripe";

class MemoryCheckoutStore implements CheckoutStore {
  orders = new Map<string, OrderRecord>();
  codes = new Map<string, CaseCodeRecord>();

  async createOrder(order: OrderRecord): Promise<void> {
    this.orders.set(order.id, { ...order });
  }

  async getOrderById(id: string): Promise<OrderRecord | null> {
    const found = this.orders.get(id);
    return found ? { ...found } : null;
  }

  async getOrderByStripeSessionId(sessionId: string): Promise<OrderRecord | null> {
    for (const order of this.orders.values()) {
      if (order.stripeSessionId === sessionId) return { ...order };
    }
    return null;
  }

  async updateOrderStripeSession(orderId: string, stripeSessionId: string): Promise<void> {
    const order = this.orders.get(orderId);
    if (order) order.stripeSessionId = stripeSessionId;
  }

  async markOrderPaidWithCode(input: {
    orderId: string;
    caseId: string;
    source: "stripe" | "gift" | "admin" | "test";
    maxPlayers: number;
    note: string | null;
    paidAt: string;
  }): Promise<{ order: OrderRecord; alreadyPaid: boolean }> {
    const order = this.orders.get(input.orderId);
    if (!order) throw new Error("Missing order");
    if (order.status === "paid" && order.code) {
      return { order: { ...order }, alreadyPaid: true };
    }
    const created = await this.createManagedCode({
      caseId: input.caseId,
      source: input.source,
      maxPlayers: input.maxPlayers,
      note: input.note,
      orderId: order.id,
      now: new Date(input.paidAt),
      prefix: input.source === "gift" ? "GAVA" : "FALL",
    });
    order.status = "paid";
    order.code = created.code;
    order.paidAt = input.paidAt;
    return { order: { ...order }, alreadyPaid: false };
  }

  async updateOrderEmailStatus(
    orderId: string,
    status: EmailStatus,
    error: string | null,
    sentAt: string | null,
  ): Promise<void> {
    const order = this.orders.get(orderId);
    if (order) {
      order.emailStatus = status;
      order.emailError = error;
      order.emailSentAt = sentAt;
    }
  }

  async createManagedCode(input: {
    caseId: string;
    source: "stripe" | "gift" | "admin" | "test";
    maxPlayers: number;
    note: string | null;
    orderId: string | null;
    now: Date;
    prefix?: string;
  }): Promise<CaseCodeRecord> {
    const code = input.prefix === "TEST" ? newTestCode() : newGameCode(input.prefix ?? "FALL");
    const rec: CaseCodeRecord = {
      code,
      caseId: input.caseId,
      createdAt: input.now.toISOString(),
      activatedAt: null,
      expiresAt: null,
      status: "unused",
      roomId: null,
      source: input.source,
      maxPlayers: input.maxPlayers,
      note: input.note,
      orderId: input.orderId,
      revokedAt: null,
    };
    this.codes.set(code, rec);
    return { ...rec };
  }

  async getCodeRecord(code: string): Promise<CaseCodeRecord | null> {
    const rec = this.codes.get(normalizeCode(code));
    return rec ? { ...rec } : null;
  }

  async setCodeRevoked(code: string, revokedAt: string | null): Promise<CaseCodeRecord | null> {
    const rec = this.codes.get(normalizeCode(code));
    if (!rec) return null;
    rec.revokedAt = revokedAt;
    return { ...rec };
  }

  async listCodes(limit = 200): Promise<CaseCodeRecord[]> {
    return [...this.codes.values()].slice(0, limit).map((c) => ({ ...c }));
  }

  async listOrders(limit = 100): Promise<OrderRecord[]> {
    return [...this.orders.values()].slice(0, limit).map((o) => ({ ...o }));
  }
}

test("Stripe signature verification: valid, invalid, missing, and expired timestamps", async () => {
  const secret = "whsec_test_1234567890";
  const payload = JSON.stringify({ id: "evt_1", type: "checkout.session.completed" });
  const nowMs = Date.parse("2026-12-24T12:00:00Z");
  const nowSec = Math.floor(nowMs / 1000);

  const validHeader = await signStripePayload(payload, secret, nowSec);
  const ok = await verifyStripeSignature(payload, validHeader, secret, nowMs);
  assert.equal(ok.ok, true);

  const badSig = await verifyStripeSignature(payload, `t=${nowSec},v1=deadbeef`, secret, nowMs);
  assert.equal(badSig.ok, false);

  const tampered = await verifyStripeSignature(payload + " ", validHeader, secret, nowMs);
  assert.equal(tampered.ok, false);

  const missing = await verifyStripeSignature(payload, null, secret, nowMs);
  assert.equal(missing.ok, false);

  // 6 minutes old -> outside 5-minute tolerance
  const expiredHeader = await signStripePayload(payload, secret, nowSec - 360);
  const expired = await verifyStripeSignature(payload, expiredHeader, secret, nowMs);
  assert.equal(expired.ok, false);
});

test("Stripe webhook is strictly idempotent: 1 order, 1 code, 1 email on duplicate delivery", async () => {
  const store = new MemoryCheckoutStore();
  const webhookSecret = "whsec_idempotency_test";
  const now = new Date("2026-12-24T14:00:00Z");
  const sentEmails: Array<{ to: string[]; subject: string }> = [];

  const mockFetch: typeof fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input.toString();
    assert.equal(url, "https://api.resend.com/emails");
    const parsed = JSON.parse(String(init?.body ?? "{}")) as { to: string[]; subject: string };
    sentEmails.push(parsed);
    return new Response(JSON.stringify({ id: "re_mock_1" }), { status: 200 });
  };

  const payload = JSON.stringify({
    id: "evt_dup_1",
    type: "checkout.session.completed",
    data: {
      object: {
        id: "cs_test_dup_001",
        amount_total: 12900,
        currency: "sek",
        customer_email: "kopare@example.se",
        metadata: {
          case_id: "grisslehamn-pilot",
          is_gift: "0",
          buyer_name: "Sven",
        },
      },
    },
  });
  const sig = await signStripePayload(payload, webhookSecret, Math.floor(now.getTime() / 1000));
  const config = {
    stripeWebhookSecret: webhookSecret,
    resendApiKey: "re_test_key",
  };

  const first = await handleStripeWebhook(store, payload, sig, config, "https://stora.veckansfall.se", now, mockFetch);
  assert.equal(first.status, 200);
  assert.equal(first.body.duplicate, false);
  assert.equal(typeof first.body.code, "string");
  assert.equal(first.body.emailStatus, "sent");

  // Second identical delivery
  const second = await handleStripeWebhook(store, payload, sig, config, "https://stora.veckansfall.se", now, mockFetch);
  assert.equal(second.status, 200);
  assert.equal(second.body.duplicate, true);
  assert.equal(second.body.code, first.body.code);

  assert.equal(store.orders.size, 1);
  assert.equal(store.codes.size, 1);
  assert.equal(sentEmails.length, 1);
  assert.deepEqual(sentEmails[0].to, ["kopare@example.se"]);

  // Checkout status endpoint returns the paid code cleanly
  const status = await handleCheckoutStatus(store, "cs_test_dup_001");
  assert.equal(status.status, 200);
  assert.equal(status.body.status, "paid");
  assert.equal(status.body.code, first.body.code);
});

test("Checkout without Stripe key returns 503 unless demo mode enabled; webhook skips email without Resend key", async () => {
  const store = new MemoryCheckoutStore();
  const res503 = await handleCreateCheckoutSession(
    store,
    { caseId: "grisslehamn-pilot", email: "test@example.se" },
    {},
    "https://stora.veckansfall.se",
  );
  assert.equal(res503.status, 503);

  const now = new Date("2026-12-24T14:10:00Z");
  const payload = JSON.stringify({
    id: "evt_no_resend",
    type: "checkout.session.completed",
    data: {
      object: {
        id: "cs_test_no_resend",
        amount_total: 12900,
        currency: "sek",
        customer_email: "givare@example.se",
        metadata: {
          case_id: "grisslehamn-pilot",
          is_gift: "1",
          buyer_name: "Anna",
          gift_recipient_email: "mottagare@example.se",
          gift_message: "God jul!",
        },
      },
    },
  });
  const secret = "whsec_no_resend";
  const sig = await signStripePayload(payload, secret, Math.floor(now.getTime() / 1000));
  const res = await handleStripeWebhook(
    store,
    payload,
    sig,
    { stripeWebhookSecret: secret },
    "https://stora.veckansfall.se",
    now,
  );
  assert.equal(res.status, 200);
  assert.equal(res.body.emailStatus, "skipped");
  assert.ok(String(res.body.code).startsWith("GAVA-"));
});

test("Email templates render Swedish purchase, gift, and gift receipt HTML and plain text", () => {
  const purchase = renderPurchaseEmail({
    code: "FALL-ABCD-EFGH",
    caseTitle: "Mysteriet vid Grisslehamns färjeläge",
    origin: "https://stora.veckansfall.se",
    amountOre: 12900,
    buyerName: "Sven",
  });
  assert.ok(purchase.subject.includes("FALL-ABCD-EFGH"));
  assert.ok(purchase.html.includes("FALL-ABCD-EFGH"));
  assert.ok(purchase.html.includes("https://stora.veckansfall.se/?kod=FALL-ABCD-EFGH"));
  assert.ok(purchase.text.includes("129 kr"));
  assert.ok(purchase.text.includes("1–4 mobiler"));

  const gift = renderGiftEmail({
    code: "GAVA-1234-5678",
    caseTitle: "Mysteriet vid Grisslehamns färjeläge",
    origin: "https://stora.veckansfall.se",
    buyerName: "Familjen Janson",
    giftMessage: "God jul och lycka till!",
  });
  assert.ok(gift.subject.includes("Presentkort"));
  assert.ok(gift.html.includes("Familjen Janson"));
  assert.ok(gift.html.includes("God jul och lycka till!"));
  assert.ok(gift.text.includes("GAVA-1234-5678"));

  const receipt = renderGiftReceiptEmail({
    code: "GAVA-1234-5678",
    caseTitle: "Mysteriet vid Grisslehamns färjeläge",
    recipientEmail: "mottagare@example.se",
    amountOre: 12900,
    buyerName: "Sven",
  });
  assert.ok(receipt.html.includes("mottagare@example.se"));
  assert.ok(receipt.text.includes("GAVA-1234-5678"));
});

test("Admin auth (503 without token, 401 wrong token), batch creation, revocation, and join rejection", async () => {
  const store = new MemoryCheckoutStore();
  const now = new Date("2026-12-24T15:00:00Z");

  // 1. 503 when ADMIN_TOKEN is missing
  const noSecretRes = await handleAdminRequest(new Request("https://local.test/api/admin/overview"), {
    store,
    adminToken: undefined,
    checkoutConfig: {},
    now,
  });
  assert.equal(noSecretRes.status, 503);

  const adminToken = "super-secret-admin-token-2026";

  // 2. 401 with missing or wrong token
  const unauthRes = await handleAdminRequest(new Request("https://local.test/api/admin/overview"), {
    store,
    adminToken,
    checkoutConfig: {},
    now,
  });
  assert.equal(unauthRes.status, 401);

  const wrongRes = await handleAdminRequest(
    new Request("https://local.test/api/admin/overview", {
      headers: { Authorization: "Bearer wrong-token" },
    }),
    { store, adminToken, checkoutConfig: {}, now },
  );
  assert.equal(wrongRes.status, 401);

  // 3. Login sets HttpOnly cookie and grants access
  const loginRes = await handleAdminRequest(
    new Request("https://local.test/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: adminToken }),
    }),
    { store, adminToken, checkoutConfig: {}, now },
  );
  assert.equal(loginRes.status, 200);
  const setCookie = loginRes.headers.get("Set-Cookie") ?? "";
  assert.ok(setCookie.includes("sm_admin_session="));
  assert.ok(setCookie.includes("HttpOnly"));
  const cookiePair = setCookie.split(";")[0];

  // 4. Batch create 3 gift codes with maxPlayers = 2
  const createRes = await handleAdminRequest(
    new Request("https://local.test/api/admin/codes", {
      method: "POST",
      headers: { "content-type": "application/json", Cookie: cookiePair },
      body: JSON.stringify({
        count: 3,
        source: "gift",
        caseId: "grisslehamn-pilot",
        maxPlayers: 2,
        note: "Julklappar",
      }),
    }),
    { store, adminToken, checkoutConfig: {}, now },
  );
  assert.equal(createRes.status, 201);
  const createdBody = (await createRes.json()) as { codes: CaseCodeRecord[] };
  assert.equal(createdBody.codes.length, 3);
  assert.equal(createdBody.codes[0].maxPlayers, 2);
  assert.equal(createdBody.codes[0].source, "gift");

  const targetCode = createdBody.codes[0].code;

  // Verify maxPlayers = 2 is respected by joinRoom
  const room0 = createLobbyRoom({ id: "rum_1", code: targetCode, caseId: "grisslehamn-pilot", now });
  const j1 = joinRoom(room0, { name: "Anna", now, maxPlayers: 2 });
  assert.ok(!("error" in j1));
  if ("error" in j1) return;
  const j2 = joinRoom(j1.room, { name: "Bo", now, maxPlayers: 2 });
  assert.ok(!("error" in j2));
  if ("error" in j2) return;
  const j3 = joinRoom(j2.room, { name: "Cia", now, maxPlayers: 2 });
  assert.ok("error" in j3);
  if ("error" in j3) assert.equal(j3.error.code, "full");

  // 5. Revoke code -> validateCodeAccess rejects with 403
  const revokeRes = await handleAdminRequest(
    new Request(`https://local.test/api/admin/codes/${encodeURIComponent(targetCode)}/revoke`, {
      method: "POST",
      headers: { Authorization: `Bearer ${adminToken}` },
    }),
    { store, adminToken, checkoutConfig: {}, now },
  );
  assert.equal(revokeRes.status, 200);

  const revokedRecord = await store.getCodeRecord(targetCode);
  assert.ok(revokedRecord?.revokedAt);
  const accessDenied = validateCodeAccess(revokedRecord);
  assert.equal(accessDenied.ok, false);
  if (!accessDenied.ok) {
    assert.equal(accessDenied.status, 403);
    assert.ok(accessDenied.error.includes("återkallad"));
  }

  // 6. Overview reflects counts cleanly
  const overviewRes = await handleAdminRequest(
    new Request("https://local.test/api/admin/overview", {
      headers: { Cookie: cookiePair },
    }),
    { store, adminToken, checkoutConfig: {}, now },
  );
  assert.equal(overviewRes.status, 200);
  const overview = (await overviewRes.json()) as {
    summary: { totalCodes: number; revokedCodes: number; bySource: Record<string, number> };
  };
  assert.equal(overview.summary.totalCodes, 3);
  assert.equal(overview.summary.revokedCodes, 1);
  assert.equal(overview.summary.bySource.gift, 3);
});

test("Public free test code creation is disabled (403) while /api/admin/codes with ADMIN_TOKEN still works", async () => {
  const { handlePublicTestCodeRequest, PUBLIC_TEST_CODES_ENABLED } = await import("../src/server/public-codes");
  const { readFileSync } = await import("node:fs");

  assert.equal(PUBLIC_TEST_CODES_ENABLED, false);
  for (const method of ["POST", "GET", "PUT"]) {
    const res = handlePublicTestCodeRequest();
    assert.equal(res.status, 403, method);
    const body = (await res.json()) as { error?: string; code?: string };
    assert.equal(body.error, "Testkoder kan bara skapas av administratör.");
    assert.equal(body.code, undefined);
  }

  // Worker routes every /api/codes request to the disabled handler and never calls createTestCode.
  const workerSrc = readFileSync(new URL("../src/worker/index.ts", import.meta.url), "utf8");
  assert.match(workerSrc, /url\.pathname === "\/api\/codes"\) \{\s*return handlePublicTestCodeRequest\(\);/);
  assert.ok(!workerSrc.includes("createTestCode"));

  // Startsidan har ingen publik testkodsknapp längre.
  const phoneSrc = readFileSync(new URL("../src/components/PhoneApp.tsx", import.meta.url), "utf8");
  assert.ok(!phoneSrc.includes("Skapa testkod"));
  assert.ok(!phoneSrc.includes("/api/codes"));

  // Admin kan fortfarande skapa testkoder med giltig ADMIN_TOKEN.
  const store = new MemoryCheckoutStore();
  const adminToken = "super-secret-admin-token-2026";
  const now = new Date("2026-12-24T22:00:00Z");
  const adminRes = await handleAdminRequest(
    new Request("https://local.test/api/admin/codes", {
      method: "POST",
      headers: { "content-type": "application/json", Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ count: 1, source: "test", caseId: "grisslehamn-pilot", maxPlayers: 4 }),
    }),
    { store, adminToken, checkoutConfig: {}, now },
  );
  assert.equal(adminRes.status, 201);
  const adminBody = (await adminRes.json()) as { codes: CaseCodeRecord[] };
  assert.equal(adminBody.codes.length, 1);
  assert.match(adminBody.codes[0].code, /^TEST-/);

  const unauth = await handleAdminRequest(
    new Request("https://local.test/api/admin/codes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ count: 1, source: "test" }),
    }),
    { store, adminToken, checkoutConfig: {}, now },
  );
  assert.equal(unauth.status, 401);
});
