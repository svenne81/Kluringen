import assert from "node:assert/strict";
import test from "node:test";
import {
  getLocalizedCase,
  getLocalizedCaseMap,
  getLocalizedCatalog,
  hasEnglishTranslation,
  localizeRoomView,
} from "../src/cases/localize";
import { listPublishedCatalog } from "../src/cases/registry";
import { validateCase } from "../src/cases/validate-case";
import { applyAction, assignToken, createLobbyRoom, joinRoom } from "../src/game/engine";
import { answersMatch, normalizeAnswer } from "../src/game/normalize";
import { buildView } from "../src/game/view";
import { en } from "../src/i18n/en";
import { formatCasePrice, initLocaleFromUrl, setLocale } from "../src/i18n/index";
import { sv } from "../src/i18n/sv";
import { handleCreateCheckoutSession, type CheckoutStore } from "../src/server/checkout";
import type { CaseCodeRecord, EmailStatus, OrderRecord } from "../src/game/types";

class MiniCheckoutStore implements CheckoutStore {
  orders = new Map<string, OrderRecord>();
  codes = new Map<string, CaseCodeRecord>();
  async createOrder(order: OrderRecord) { this.orders.set(order.id, { ...order }); }
  async getOrderById(id: string) { return this.orders.get(id) ?? null; }
  async getOrderByStripeSessionId(sid: string) {
    for (const o of this.orders.values()) if (o.stripeSessionId === sid) return o;
    return null;
  }
  async updateOrderStripeSession(id: string, sid: string) {
    const o = this.orders.get(id);
    if (o) o.stripeSessionId = sid;
  }
  async markOrderPaidWithCode(input: {
    orderId: string; caseId: string; source: "stripe" | "gift" | "manual" | "test";
    maxPlayers: number; note: string | null; paidAt: string;
  }) {
    const o = this.orders.get(input.orderId)!;
    o.status = "paid";
    o.code = "EN-TEST-1234";
    o.paidAt = input.paidAt;
    return { order: o, alreadyPaid: false };
  }
  async updateOrderEmailStatus(_id: string, _s: EmailStatus, _e: string | null, _sent: string | null) {}
  async createManagedCode() { throw new Error("unused"); }
  async getCodeRecord() { return null; }
  async setCodeRevoked() { return null; }
  async listCodes() { return []; }
  async listOrders() { return Array.from(this.orders.values()); }
}

test("100% key parity between sv.ts and en.ts", () => {
  const svKeys = Object.keys(sv).sort();
  const enKeys = Object.keys(en).sort();
  assert.deepEqual(enKeys, svKeys, "sv and en dictionaries must have identical keys");
  for (const key of enKeys) {
    const val = en[key as keyof typeof en];
    assert.equal(typeof val, "string");
    assert.ok(val.trim().length > 0, `Empty EN translation for key ${key}`);
  }
});

test("URL param ?lang=en|sv and formatCasePrice work cleanly", () => {
  assert.equal(initLocaleFromUrl("?lang=en"), "en");
  assert.equal(formatCasePrice(12900, "en"), "€12");
  assert.equal(formatCasePrice(0, "en"), "Free");
  assert.equal(initLocaleFromUrl("?lang=sv"), "sv");
  assert.equal(formatCasePrice(12900, "sv"), "129 kr");
  assert.equal(formatCasePrice(0, "sv"), "Gratis");
  setLocale("sv");
});

test("normalizeAnswer strips English and Swedish filler words cleanly", () => {
  assert.equal(normalizeAnswer("the brass boat hook"), "brassboathook");
  assert.equal(normalizeAnswer("a cast-iron lantern"), "castironlantern");
  assert.equal(normalizeAnswer("18,500 SEK"), "18500");
  assert.equal(normalizeAnswer("64 000 kr"), "64000");
  assert.equal(normalizeAnswer("7:40 pm"), "740");
  assert.equal(normalizeAnswer("klockan 21:42"), "2142");
  assert.ok(answersMatch("The South Pier", ["south pier"]));
  assert.ok(answersMatch("kl. 19:40", ["19:40"]));
});

for (const caseId of ["smakprov-vaxholm", "grisslehamn-pilot", "siljan-langbryggan"]) {
  test(`English full automated playthrough passes for ${caseId}`, () => {
    assert.ok(hasEnglishTranslation(caseId), `Expected EN translation for ${caseId}`);
    const enCase = getLocalizedCase(caseId, "en");
    assert.notEqual(enCase.title, getLocalizedCase(caseId, "sv").title);

    const result = validateCase(enCase, { runPlaythrough: true });
    assert.equal(
      result.ok,
      true,
      `Validation failed for ${caseId} (EN): ${result.errors.map((e) => e.message).join("; ")}`,
    );
    assert.equal(result.stats.playthroughSolved, true);

    const enMap = getLocalizedCaseMap(caseId, "en");
    assert.ok(enMap, `Expected localized map for ${caseId}`);
    assert.ok(enMap.locations.length >= 4);
  });
}

test("Dual-language answer acceptance works in engine.ts (English answer on Swedish room)", () => {
  const now = new Date("2026-12-25T18:00:00.000Z");
  let room = createLobbyRoom({ id: "dual_1", code: "DUAL-EN", caseId: "smakprov-vaxholm", now });
  const joined = joinRoom(room, { name: "Detective", now });
  assert.ok(!("error" in joined));
  room = assignToken(joined.room, joined.slot.slot, "tok-1");
  const started = applyAction(room, "tok-1", { type: "start" }, now);
  assert.ok(!("error" in started));
  room = started.room;

  // Confront Henrik first to unlock stage-1 requirements
  const conf = applyAction(
    room,
    "tok-1",
    { type: "confront", suspectId: "henrik", claimId: "henrik-farja", evidenceIds: ["ev-03", "ev-05"] },
    now,
  );
  assert.ok(!("error" in conf));
  room = conf.room;

  // Submit English answer ("the 19:40 car ferry") on default Swedish engine room!
  const solved1 = applyAction(
    room,
    "tok-1",
    { type: "solveCheckpoint", stageId: "stage-1", answer: "the 19:40 car ferry" },
    now,
  );
  assert.ok(!("error" in solved1));
  assert.ok(solved1.room.completedStageIds.includes("stage-1"));
  room = solved1.room;

  // Submit English prosecution ("Henrik Solberg", "tax debt", "brass paperweight", "Kajmagasin 4", "19:20-19:35")
  const pros = applyAction(
    room,
    "tok-1",
    {
      type: "prosecute",
      culprit: "Henrik Solberg",
      motive: "tax debt and cancelled brokerage deal",
      weapon: "a brass paperweight",
      scene: "Kajmagasin 4",
      window: "19:20-19:35",
      evidenceIds: ["ev-03", "ev-05", "ev-08"],
    },
    now,
  );
  assert.ok(!("error" in pros));
  assert.equal(pros.room.status, "solved");

  // Verify buildView(..., "en") and localizeRoomView both translate the live view
  const enView = buildView(pros.room, { kind: "player", slot: 1, token: "tok-1" }, now, "en");
  assert.equal(enView.caseTitle, "The Key at Vaxholm Quay");
  assert.ok(enView.resolution);
  assert.ok(enView.resolution.steps[0].kicker.includes("Step 1 of 8"));
  assert.ok(enView.resolution.grade.shareText.includes("Investigator rank:"));

  const svView = buildView(pros.room, { kind: "player", slot: 1, token: "tok-1" }, now, "sv");
  const toggledEn = localizeRoomView(svView, "en");
  assert.equal(toggledEn.caseTitle, "The Key at Vaxholm Quay");
});

test("Upcoming cases stay hidden in localized catalog and fall back gracefully to Swedish", () => {
  const svCatalog = listPublishedCatalog();
  const enCatalog = getLocalizedCatalog("en");
  assert.equal(enCatalog.length, svCatalog.length);
  assert.equal(enCatalog.length, 2);
  assert.equal(enCatalog[0].title, "The Mystery at Grisslehamn Ferry Terminal");
  assert.equal(enCatalog[1].title, "The Mystery at Rättvik's Long Pier");

  // Upcoming case without EN overlay falls back gracefully to Swedish
  const visbyFallback = getLocalizedCase("visby-ringmur", "en");
  assert.equal(visbyFallback.id, "visby-ringmur");
  assert.ok(visbyFallback.title.length > 0);
});

test("POST /api/checkout supports locale='en' with EUR 1200 cents and defaults to SEK 12900", async () => {
  const store = new MiniCheckoutStore();
  let capturedBody = "";
  const mockFetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    capturedBody = String(init?.body ?? "");
    return new Response(JSON.stringify({ id: "cs_test_en", url: "https://checkout.stripe.com/en" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;

  const enRes = await handleCreateCheckoutSession(
    store,
    { caseId: "grisslehamn-pilot", email: "player@example.com", locale: "en" },
    { stripeSecretKey: "sk_test_123" },
    "https://spela.veckansfall.se",
    new Date("2026-12-25T18:00:00.000Z"),
    mockFetch,
  );
  assert.equal(enRes.status, 200);
  const enParams = new URLSearchParams(capturedBody);
  assert.equal(enParams.get("locale"), "en");
  assert.equal(enParams.get("line_items[0][price_data][currency]"), "eur");
  assert.equal(enParams.get("line_items[0][price_data][unit_amount]"), "1200");
  assert.equal(
    enParams.get("line_items[0][price_data][product_data][name]"),
    "The Mystery at Grisslehamn Ferry Terminal",
  );

  // Swedish default stays SEK 12900
  const svRes = await handleCreateCheckoutSession(
    store,
    { caseId: "grisslehamn-pilot", email: "spelare@example.se" },
    { stripeSecretKey: "sk_test_123" },
    "https://spela.veckansfall.se",
    new Date("2026-12-25T18:00:00.000Z"),
    mockFetch,
  );
  assert.equal(svRes.status, 200);
  const svParams = new URLSearchParams(capturedBody);
  assert.equal(svParams.get("locale"), "sv");
  assert.equal(svParams.get("line_items[0][price_data][currency]"), "sek");
  assert.equal(svParams.get("line_items[0][price_data][unit_amount]"), "12900");
});
