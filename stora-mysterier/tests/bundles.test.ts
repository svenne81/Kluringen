import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import type { CaseCodeRecord, EmailStatus, OrderRecord } from "../src/game/types";
import { newGameCode } from "../src/lib/ids";
import { computeStartExpiresAt } from "../src/lib/code-validity";
import { BUNDLE_AMOUNTS, listBundleOffers } from "../src/lib/bundles";
import { registerCase, requireCase, listPublishedCatalog } from "../src/cases/registry";
import {
  dispatchOrderEmails,
  getCatalogResponse,
  handleCheckoutStatus,
  handleCreateCheckoutSession,
  handleStripeWebhook,
  validateBundleSelection,
  type CheckoutStore,
} from "../src/server/checkout";
import { createStripeCheckoutSession, signStripePayload } from "../src/server/stripe";
import { renderBundleEmail } from "../src/server/email";

const G = "grisslehamn-pilot";
const R = "siljan-langbryggan";
const THIRD = "bundle-test-third-case";

class MemoryStore implements CheckoutStore {
  orders = new Map<string, OrderRecord>();
  codes = new Map<string, CaseCodeRecord>();
  async createOrder(order: OrderRecord) { this.orders.set(order.id, { ...order }); }
  async getOrderById(id: string) { const o = this.orders.get(id); return o ? { ...o } : null; }
  async getOrderByStripeSessionId(sid: string) {
    const o = [...this.orders.values()].find((x) => x.stripeSessionId === sid);
    return o ? { ...o } : null;
  }
  async updateOrderStripeSession(orderId: string, sid: string) {
    const o = this.orders.get(orderId);
    if (o) o.stripeSessionId = sid;
  }
  async markOrderPaidWithCode(input: { orderId: string; caseId: string; source: "stripe" | "gift" | "admin" | "test"; maxPlayers: number; note: string | null; paidAt: string }) {
    const order = this.orders.get(input.orderId);
    if (!order) throw new Error("missing");
    if (order.status === "paid" && order.code) return { order: { ...order }, alreadyPaid: true };
    const ids = order.caseIds && order.caseIds.length > 1 ? order.caseIds : [input.caseId];
    const entries = [];
    for (const caseId of ids) {
      const rec = await this.createManagedCode({ caseId, source: input.source, maxPlayers: input.maxPlayers, note: input.note, orderId: order.id, now: new Date(input.paidAt), prefix: input.source === "gift" ? "GAVA" : "FALL" });
      entries.push({ caseId, code: rec.code });
    }
    order.status = "paid";
    order.code = entries[0].code;
    order.codes = ids.length > 1 ? entries : null;
    order.paidAt = input.paidAt;
    return { order: { ...order }, alreadyPaid: false };
  }
  async updateOrderEmailStatus(orderId: string, status: EmailStatus, error: string | null, sentAt: string | null) {
    const o = this.orders.get(orderId);
    if (o) { o.emailStatus = status; o.emailError = error; o.emailSentAt = sentAt; }
  }
  async createManagedCode(input: { caseId: string; source: "stripe" | "gift" | "admin" | "test"; maxPlayers: number; note: string | null; orderId: string | null; now: Date; prefix?: string }): Promise<CaseCodeRecord> {
    let code = newGameCode(input.prefix ?? "FALL");
    while (this.codes.has(code)) code = newGameCode(input.prefix ?? "FALL");
    const rec: CaseCodeRecord = {
      code, caseId: input.caseId, createdAt: input.now.toISOString(), activatedAt: null, expiresAt: null,
      status: "unused", roomId: null, source: input.source, maxPlayers: input.maxPlayers, note: input.note,
      orderId: input.orderId, revokedAt: null,
      startExpiresAt: input.source === "stripe" || input.source === "gift" ? computeStartExpiresAt(input.now) : null,
    };
    this.codes.set(code, rec);
    return { ...rec };
  }
  async getCodeRecord(code: string) { const c = this.codes.get(code); return c ? { ...c } : null; }
  async setCodeRevoked() { return null; }
  async listCodes() { return [...this.codes.values()]; }
  async listOrders() { return [...this.orders.values()]; }
}

function stripeCapture() {
  const bodies: string[] = [];
  let n = 0;
  const fetchImpl = (async (_url: string | URL | Request, init?: RequestInit) => {
    bodies.push(String(init?.body ?? ""));
    n += 1;
    return new Response(JSON.stringify({ id: "cs_bundle_" + n, url: "https://checkout.stripe.com/c/pay/cs_bundle_" + n }), { status: 200 });
  }) as typeof fetch;
  return { bodies, fetchImpl };
}

const config = { stripeSecretKey: "sk_test_x", stripeWebhookSecret: "whsec_test" };
const NOW = new Date("2027-01-05T12:00:00.000Z");

async function createBundle(store: MemoryStore, body: Record<string, unknown>) {
  const cap = stripeCapture();
  const res = await handleCreateCheckoutSession(store, body as never, config, "https://spela.veckansfall.se", NOW, cap.fetchImpl);
  return { res, params: new URLSearchParams(cap.bodies[0] ?? "") };
}

async function payWebhook(store: MemoryStore, sessionId: string, orderId: string) {
  const payload = JSON.stringify({ id: "evt_" + sessionId, type: "checkout.session.completed", data: { object: { id: sessionId, client_reference_id: orderId, metadata: { order_id: orderId } } } });
  const sig = await signStripePayload(payload, "whsec_test", Math.floor(NOW.getTime() / 1000));
  return handleStripeWebhook(store, payload, sig, config, "https://spela.veckansfall.se", NOW, (async () => new Response("{}", { status: 200 })) as typeof fetch);
}

test("Stripe Checkout-sessionen skickar allow_promotion_codes=true", async () => {
  const cap = stripeCapture();
  await createStripeCheckoutSession({
    secretKey: "sk_test_x", orderId: "ord_1", caseId: G, caseTitle: "Grisslehamn", amountOre: 12900, currency: "sek",
    email: "a@example.com", isGift: false, origin: "https://spela.veckansfall.se", fetchImpl: cap.fetchImpl,
  });
  assert.equal(new URLSearchParams(cap.bodies[0]).get("allow_promotion_codes"), "true");
});

test("katalogsvaret innehåller paketpriser och checkoutEnabled=false utan Stripe-nyckel", () => {
  const cat = getCatalogResponse({});
  assert.equal(cat.checkoutEnabled, false);
  assert.deepEqual(cat.bundles, listBundleOffers(listPublishedCatalog().length));
  assert.deepEqual(BUNDLE_AMOUNTS[2], { sek: 24000, eur: 2200, usd: 2400 });
  assert.deepEqual(BUNDLE_AMOUNTS[3], { sek: 30000, eur: 2800, usd: 3000 });
  const two = cat.bundles.find((b) => b.size === 2)!;
  const three = cat.bundles.find((b) => b.size === 3)!;
  assert.equal(two.available, listPublishedCatalog().length >= 2);
  assert.equal(three.available, listPublishedCatalog().length >= 3);
});

for (const [currency, locale, expected] of [["sek", "sv", 24000], ["eur", "en", 2200], ["usd", "en", 2400]] as const) {
  test(`2-pack kostar ${expected} i ${currency} och priset sätts på servern`, async () => {
    const store = new MemoryStore();
    const { res, params } = await createBundle(store, { caseIds: [G, R], email: "kopare@example.com", locale, currency, amountOre: 1 });
    assert.equal(res.status, 200);
    assert.equal(params.get("line_items[0][price_data][unit_amount]"), String(expected));
    assert.equal(params.get("line_items[0][price_data][currency]"), currency);
    assert.equal(params.get("allow_promotion_codes"), "true");
    const order = [...store.orders.values()][0];
    assert.equal(order.amountOre, expected);
    assert.deepEqual(order.caseIds, [G, R]);
    assert.equal(order.caseId, G);
  });
}

test("enstaka köp med caseId är oförändrat (129 kr) och lagrar inget paket", async () => {
  const store = new MemoryStore();
  const { res, params } = await createBundle(store, { caseId: G, email: "kopare@example.com", locale: "sv" });
  assert.equal(res.status, 200);
  assert.equal(params.get("line_items[0][price_data][unit_amount]"), "12900");
  assert.equal(params.get("metadata[case_ids]"), null);
  const order = [...store.orders.values()][0];
  assert.equal(order.caseIds ?? null, null);
});

test("paketvalidering nekar dubbletter, opublicerade, demo, okända och fel antal", async () => {
  assert.equal(validateBundleSelection([G, R]).ok, true);
  for (const bad of [[G, G], [G, "karlskrona-orlogsstad"], [G, "smakprov-vaxholm"], [G, "finns-inte"], [G], [G, R, G], "x", [G, 5], []]) {
    const store = new MemoryStore();
    const { res } = await createBundle(store, { caseIds: bad, email: "kopare@example.com" });
    assert.equal(res.status, 400, JSON.stringify(bad));
    assert.equal(store.orders.size, 0);
  }
  const en = await createBundle(new MemoryStore(), { caseIds: [G, G], email: "a@example.com", locale: "en" });
  assert.match(String(en.res.body.error), /different cases/);
});

test("3-pack stöds i backend för SEK/EUR/USD när tre fall är publicerade", async () => {
  const base = requireCase("karlskrona-orlogsstad");
  const unregister = registerCase({
    ...base,
    id: THIRD,
    publicationStatus: "published",
    catalog: { ...base.catalog, status: "published", publicationStatus: "published" },
  });
  try {
    assert.ok(listPublishedCatalog().length >= 3);
    assert.equal(getCatalogResponse({}).bundles.find((b) => b.size === 3)!.available, true);
    for (const [currency, expected] of [["sek", 30000], ["eur", 2800], ["usd", 3000]] as const) {
      const store = new MemoryStore();
      const { res, params } = await createBundle(store, { caseIds: [G, R, THIRD], email: "kopare@example.com", locale: currency === "sek" ? "sv" : "en", currency });
      assert.equal(res.status, 200, currency);
      assert.equal(params.get("line_items[0][price_data][unit_amount]"), String(expected));
      assert.equal(params.get("metadata[case_ids]"), [G, R, THIRD].join(","));
    }
    const store = new MemoryStore();
    const { res } = await createBundle(store, { caseIds: [G, R, THIRD], email: "kopare@example.com" });
    const orderId = String(res.body.orderId);
    const sessionId = String(res.body.sessionId);
    const first = await payWebhook(store, sessionId, orderId);
    assert.equal(first.status, 200);
    assert.equal(first.body.duplicate, false);
    const order = store.orders.get(orderId)!;
    assert.equal(order.codes?.length, 3);
    assert.equal(new Set(order.codes!.map((c) => c.code)).size, 3);
    assert.deepEqual(order.codes!.map((c) => c.caseId), [G, R, THIRD]);
    assert.equal(order.code, order.codes![0].code);
    for (const entry of order.codes!) {
      const rec = store.codes.get(entry.code)!;
      assert.equal(rec.caseId, entry.caseId);
      assert.equal(rec.startExpiresAt, computeStartExpiresAt(NOW));
    }
    const again = await payWebhook(store, sessionId, orderId);
    assert.equal(again.body.duplicate, true);
    assert.equal(store.codes.size, 3);
    const status = await handleCheckoutStatus(store, sessionId);
    const codes = status.body.codes as Array<{ caseId: string; code: string; startExpiresAt: string | null; caseTitle: string }>;
    assert.equal(codes.length, 3);
    assert.equal(status.body.isBundle, true);
    assert.ok(codes.every((c) => c.startExpiresAt === computeStartExpiresAt(NOW) && c.caseTitle));
  } finally {
    unregister();
  }
});

test("webhook för 2-pack skapar två olika koder med 90 dagars startgiltighet och är idempotent", async () => {
  const store = new MemoryStore();
  const { res } = await createBundle(store, { caseIds: [R, G], email: "kopare@example.com", isGift: true, recipientEmail: "van@example.com" });
  assert.equal(res.status, 200);
  const orderId = String(res.body.orderId);
  const sessionId = String(res.body.sessionId);
  const paid = await payWebhook(store, sessionId, orderId);
  assert.equal(paid.body.duplicate, false);
  const order = store.orders.get(orderId)!;
  assert.equal(order.codes?.length, 2);
  assert.notEqual(order.codes![0].code, order.codes![1].code);
  assert.deepEqual(order.codes!.map((c) => c.caseId), [R, G]);
  assert.ok(order.codes!.every((c) => c.code.startsWith("GAVA-")));
  const dup = await payWebhook(store, sessionId, orderId);
  assert.equal(dup.body.duplicate, true);
  assert.equal(store.codes.size, 2);
  const status = await handleCheckoutStatus(store, sessionId);
  const codes = status.body.codes as Array<{ caseId: string; code: string; startExpiresAt: string | null }>;
  assert.equal(codes.length, 2);
  assert.deepEqual(codes.map((c) => c.caseId), [R, G]);
  assert.ok(codes.every((c) => c.startExpiresAt === computeStartExpiresAt(NOW)));
  assert.equal(status.body.code, codes[0].code);
});

test("enstaka köp ger fortfarande exakt en kod och status listar den", async () => {
  const store = new MemoryStore();
  const { res } = await createBundle(store, { caseId: R, email: "kopare@example.com" });
  const orderId = String(res.body.orderId);
  const sessionId = String(res.body.sessionId);
  await payWebhook(store, sessionId, orderId);
  assert.equal(store.codes.size, 1);
  const status = await handleCheckoutStatus(store, sessionId);
  assert.equal(status.body.isBundle, false);
  assert.equal((status.body.codes as unknown[]).length, 1);
  assert.equal(status.body.code, store.orders.get(orderId)!.code);
});

test("paketmejlet listar varje fall med egen kod, giltighetsdatum och spellänk", () => {
  const expires = computeStartExpiresAt(NOW);
  const mail = renderBundleEmail({
    items: [
      { caseTitle: "Grisslehamn", code: "FALL-AAAA-1111", startExpiresAt: expires },
      { caseTitle: "Rättvik", code: "FALL-BBBB-2222", startExpiresAt: expires },
    ],
    origin: "https://spela.veckansfall.se",
    amountOre: 24000,
    currency: "sek",
    buyerName: "Anna",
    locale: "sv",
  });
  for (const needle of ["FALL-AAAA-1111", "FALL-BBBB-2222", "Grisslehamn", "Rättvik", "giltig t.o.m. 2027-04-05", "kod=FALL-BBBB-2222", "240 kr"]) {
    assert.ok(mail.html.includes(needle) || mail.text.includes(needle), needle);
  }
  const en = renderBundleEmail({
    items: [
      { caseTitle: "A", code: "FALL-AAAA-1111", startExpiresAt: expires },
      { caseTitle: "B", code: "FALL-BBBB-2222", startExpiresAt: expires },
      { caseTitle: "C", code: "FALL-CCCC-3333", startExpiresAt: expires },
    ],
    origin: "https://spela.veckansfall.se",
    amountOre: 3000,
    currency: "usd",
    locale: "en",
  });
  assert.ok(en.text.includes("FALL-CCCC-3333"));
  assert.ok(en.text.includes("$30"));
  assert.match(en.subject, /3 game codes/);
});

test("dispatchOrderEmails skickar ETT paketmejl med alla koder", async () => {
  const store = new MemoryStore();
  const { res } = await createBundle(store, { caseIds: [G, R], email: "kopare@example.com" });
  const orderId = String(res.body.orderId);
  await payWebhook(store, String(res.body.sessionId), orderId);
  const order = store.orders.get(orderId)!;
  const sent: Array<{ to: string[]; subject: string; text: string }> = [];
  const fetchImpl = (async (_u: unknown, init?: RequestInit) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
  }) as typeof fetch;
  const result = await dispatchOrderEmails(store, order, { resendApiKey: "re_x" }, "https://spela.veckansfall.se", NOW, fetchImpl);
  assert.equal(result.status, "sent");
  assert.equal(sent.length, 1);
  for (const entry of order.codes!) assert.ok(sent[0].text.includes(entry.code));
  assert.ok(sent[0].text.includes("giltig t.o.m."));
});

test("köpsidan, kvittot och D1-migreringen innehåller paketstödet", () => {
  const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
  assert.match(read("../src/components/BundleSection.tsx"), /bundle-section/);
  assert.match(read("../src/components/PurchasePanel.tsx"), /<BundleSection/);
  assert.match(read("../src/components/ThankYouPage.tsx"), /bundle-receipt-code/);
  assert.match(read("../src/i18n/sv.ts"), /2 fall för/);
  assert.match(read("../src/i18n/en.ts"), /Case Bundles/);
  assert.match(read("../migrations/004_order_bundles.sql"), /case_ids_json/);
  assert.match(read("../src/server/stripe.ts"), /allow_promotion_codes/);
});
