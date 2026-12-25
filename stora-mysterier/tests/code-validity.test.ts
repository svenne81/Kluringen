import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  CODE_VALIDITY_DAYS,
  CODE_VALIDITY_MS,
  computeStartExpiresAt,
  formatExpiryDate,
  isStartExpired,
} from "../src/lib/code-validity";
import { validityLine } from "../src/lib/validity-text";
import { validateCodeAccess, dispatchOrderEmails, handleCheckoutStatus, type CheckoutStore } from "../src/server/checkout";
import { renderGiftEmail, renderGiftReceiptEmail, renderPurchaseEmail } from "../src/server/email";
import { buildGiftCardPath, parseGiftCardSearch } from "../src/lib/qr";
import type { CaseCodeRecord, EmailStatus, OrderRecord } from "../src/game/types";

const DAY = 24 * 60 * 60 * 1000;
const PAID_AT = "2027-01-02T10:00:00.000Z";

function read(path: string): string {
  return readFileSync(new URL(path, import.meta.url), "utf8");
}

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
  async markOrderPaidWithCode(): Promise<{ order: OrderRecord; alreadyPaid: boolean }> {
    throw new Error("unused");
  }
  async updateOrderEmailStatus(orderId: string, status: EmailStatus, error: string | null, sentAt: string | null) {
    const o = this.orders.get(orderId);
    if (o) { o.emailStatus = status; o.emailError = error; o.emailSentAt = sentAt; }
  }
  async createManagedCode(): Promise<CaseCodeRecord> { throw new Error("unused"); }
  async getCodeRecord(code: string) { const c = this.codes.get(code); return c ? { ...c } : null; }
  async setCodeRevoked() { return null; }
  async listCodes() { return [...this.codes.values()]; }
  async listOrders() { return [...this.orders.values()]; }
}

function paidOrder(overrides: Partial<OrderRecord> = {}): OrderRecord {
  return {
    id: "ord_1",
    stripeSessionId: "cs_test_1",
    caseId: "grisslehamn-pilot",
    email: "kopare@example.com",
    buyerName: "Anna",
    amountOre: 12900,
    currency: "sek",
    status: "paid",
    code: "FALL-AAAA-BBBB",
    isGift: false,
    giftRecipientEmail: null,
    giftMessage: null,
    emailStatus: "pending",
    emailError: null,
    emailSentAt: null,
    createdAt: PAID_AT,
    paidAt: PAID_AT,
    ...overrides,
  };
}

function codeRecord(overrides: Partial<CaseCodeRecord> = {}): CaseCodeRecord {
  return {
    code: "FALL-AAAA-BBBB",
    caseId: "grisslehamn-pilot",
    createdAt: PAID_AT,
    activatedAt: null,
    expiresAt: null,
    status: "unused",
    roomId: null,
    source: "stripe",
    maxPlayers: 4,
    note: null,
    orderId: "ord_1",
    revokedAt: null,
    startExpiresAt: computeStartExpiresAt(PAID_AT),
    ...overrides,
  };
}

test("CODE_VALIDITY_DAYS är 90", () => {
  assert.equal(CODE_VALIDITY_DAYS, 90);
  assert.equal(CODE_VALIDITY_MS, 90 * DAY);
});

test("D1: betalda koder (stripe/gift) får start_expires_at = köp + 90 dagar, admin/test ingen gräns", () => {
  const src = read("../src/worker/d1.ts");
  assert.match(src, /input\.source === "stripe" \|\| input\.source === "gift" \? computeStartExpiresAt\(input\.now\) : null/);
  assert.match(src, /start_expires_at\)/);
  const migration = read("../migrations/003_code_start_expiry.sql");
  assert.match(migration, /alter table case_codes add column start_expires_at text/);
  // Rummets 7-dagarsgräns skriver fortfarande bara expires_at, aldrig start_expires_at.
  const save = src.slice(src.indexOf("export async function saveCodeFromRoom"));
  assert.ok(!save.slice(0, 400).includes("start_expires_at"));
  assert.equal(computeStartExpiresAt(PAID_AT), new Date(new Date(PAID_AT).getTime() + 90 * DAY).toISOString());
});

test("Oanvänd kod efter 90 dagar nekas vid start med 410 och lokaliserat meddelande", () => {
  const rec = codeRecord();
  const after = new Date(new Date(PAID_AT).getTime() + 90 * DAY + 1000);
  const sv = validateCodeAccess(rec, { now: after, locale: "sv" });
  assert.equal(sv.ok, false);
  if (!sv.ok) {
    assert.equal(sv.status, 410);
    assert.equal(sv.error, "Spelkoden har gått ut (gällde i 90 dagar från köpdatum).");
  }
  const en = validateCodeAccess(rec, { now: after, locale: "en" });
  assert.equal(en.ok, false);
  if (!en.ok) assert.equal(en.error, "This game code has expired (valid for 90 days from purchase).");
});

test("Oanvänd kod inom 90 dagar fungerar, och äldre koder utan startgräns påverkas inte", () => {
  const before = new Date(new Date(PAID_AT).getTime() + 89 * DAY);
  assert.equal(validateCodeAccess(codeRecord(), { now: before }).ok, true);
  const farFuture = new Date("2030-01-01T00:00:00Z");
  assert.equal(validateCodeAccess(codeRecord({ startExpiresAt: null }), { now: farFuture }).ok, true);
});

test("Redan startat, löst eller upplöst spel låses inte ute efter 90 dagar", () => {
  const after = new Date(new Date(PAID_AT).getTime() + 120 * DAY);
  for (const status of ["lobby", "active", "solved", "revealed", "expired"] as const) {
    const rec = codeRecord({ status, roomId: "rum_1", activatedAt: PAID_AT });
    assert.equal(isStartExpired(rec, after), false, status);
    assert.equal(validateCodeAccess(rec, { now: after }).ok, true, status);
  }
});

test("Kvittosidan får exakt sista startdatum via /api/checkout/status", async () => {
  const store = new MemoryStore();
  store.orders.set("ord_1", paidOrder());
  store.codes.set("FALL-AAAA-BBBB", codeRecord());
  const res = await handleCheckoutStatus(store, "cs_test_1");
  assert.equal(res.status, 200);
  assert.equal(res.body.expiresAt, computeStartExpiresAt(PAID_AT));
  assert.equal(formatExpiryDate(String(res.body.expiresAt)), "2027-04-02");
});

test("Bekräftelsemejl (köp, presentkort, kvitto) anger 90 dagar och sista startdatum på sv + en", async () => {
  const expiresAt = computeStartExpiresAt(PAID_AT);
  const date = formatExpiryDate(expiresAt);
  const purchase = renderPurchaseEmail({ code: "FALL-AAAA-BBBB", caseTitle: "Grisslehamn", origin: "https://spela.veckansfall.se", expiresAt });
  const gift = renderGiftEmail({ code: "GAVA-AAAA-BBBB", caseTitle: "Grisslehamn", origin: "https://spela.veckansfall.se", expiresAt });
  const receipt = renderGiftReceiptEmail({ code: "GAVA-AAAA-BBBB", caseTitle: "Grisslehamn", recipientEmail: "x@example.com", amountOre: 12900, expiresAt });
  for (const mail of [purchase, gift, receipt]) {
    for (const body of [mail.html, mail.text]) {
      assert.ok(body.includes("Giltig i 90 dagar för spelstart"), body);
      assert.ok(body.includes("giltig t.o.m. " + date), body);
      assert.ok(body.includes("Valid for 90 days to start playing"), body);
      assert.ok(body.includes("valid until " + date), body);
    }
  }
  assert.ok(validityLine(expiresAt, "en").startsWith("Valid for 90 days"));
  const legacy = renderPurchaseEmail({ code: "FALL-AAAA-BBBB", caseTitle: "Grisslehamn", origin: "https://spela.veckansfall.se" });
  assert.ok(!legacy.text.includes("90 dagar"));

  // Utskick via dispatchOrderEmails läser startgiltigheten från kodposten.
  const store = new MemoryStore();
  store.codes.set("FALL-AAAA-BBBB", codeRecord());
  const sent: string[] = [];
  const fakeFetch = (async (_url: string, init?: RequestInit) => {
    sent.push(String(init?.body ?? ""));
    return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
  }) as typeof fetch;
  const result = await dispatchOrderEmails(store, paidOrder(), { resendApiKey: "re_test" }, "https://spela.veckansfall.se", new Date(PAID_AT), fakeFetch);
  assert.equal(result.status, "sent");
  assert.equal(sent.length, 1);
  assert.ok(sent[0].includes("giltig t.o.m. " + date));
});

test("Presentkortet visar Giltig t.o.m. när datum finns i länken", () => {
  const path = buildGiftCardPath({ kod: "FALL-AAAA-BBBB", fall: "grisslehamn-pilot", giltig: "2027-04-02" });
  assert.ok(path.includes("giltig=2027-04-02"), path);
  const parsed = parseGiftCardSearch(path.slice(path.indexOf("?")));
  assert.equal(parsed.giltig, "2027-04-02");
  assert.equal(parseGiftCardSearch("?kod=X&giltig=%3Cscript%3E").giltig, "");
  assert.ok(!buildGiftCardPath({ kod: "FALL-AAAA-BBBB" }).includes("giltig="));
  const page = read("../src/components/GiftCardPage.tsx");
  assert.ok(page.includes('data-testid="gift-valid-until"'));
  assert.ok(page.includes('"gift.validUntil"'));
});

test("Köpsidan, kassan och Stripe Checkout anger 90 dagars startgiltighet (sv + en)", () => {
  const panel = read("../src/components/PurchasePanel.tsx");
  assert.ok(panel.includes('data-testid="purchase-validity"'));
  assert.ok(panel.includes('data-testid="checkout-validity"'));
  assert.ok(read("../src/i18n/sv.ts").includes('"purchase.validity": "Giltig i 90 dagar för spelstart"'));
  assert.ok(read("../src/i18n/en.ts").includes('"purchase.validity": "Valid for 90 days to start playing"'));
  const stripe = read("../src/server/stripe.ts");
  assert.ok(stripe.includes("Giltig i 90 dagar för spelstart"));
  assert.ok(stripe.includes("Valid for 90 days to start playing"));
  const thanks = read("../src/components/ThankYouPage.tsx");
  assert.ok(thanks.includes('data-testid="receipt-validity"'));
});
