import assert from "node:assert/strict";
import test from "node:test";
import { getCatalogCase, getDemoCase, isCaseDemo, listPublishedCatalog } from "../src/cases/registry";
import { getLocale, pickLocalized, setLocale, t } from "../src/i18n";
import type { CaseCodeRecord } from "../src/game/types";
import { createDemoRateLimiter, DEMO_CASE_ID, handleDemoStart, type DemoStore } from "../src/server/demo";
import { handlePublicTestCodeRequest, PUBLIC_TEST_CODES_ENABLED } from "../src/server/public-codes";

class MemoryDemoStore implements DemoStore {
  created: CaseCodeRecord[] = [];

  async createDemoCode(input: {
    code: string;
    caseId: string;
    now: Date;
    maxPlayers: number;
    note: string;
  }): Promise<CaseCodeRecord> {
    const record: CaseCodeRecord = {
      code: input.code,
      caseId: input.caseId,
      createdAt: input.now.toISOString(),
      activatedAt: null,
      expiresAt: null,
      status: "unused",
      roomId: null,
      source: "test",
      maxPlayers: input.maxPlayers,
      note: input.note,
      orderId: null,
      revokedAt: null,
    };
    this.created.push(record);
    return record;
  }
}

test("POST /api/codes förblir låst med HTTP 403", async () => {
  assert.equal(PUBLIC_TEST_CODES_ENABLED, false);
  const res = handlePublicTestCodeRequest();
  assert.equal(res.status, 403);
  const body = (await res.json()) as { error?: string };
  assert.ok(body.error && body.error.length > 0);
});

test("listPublishedCatalog exponerar enbart de 3 publicerade betalfallen (varken upcoming eller demo)", () => {
  const published = listPublishedCatalog();
  assert.deepEqual(
    published.map((item) => item.id),
    ["grisslehamn-pilot", "siljan-langbryggan", "visby-ringmur"],
  );
  assert.equal(getCatalogCase(DEMO_CASE_ID), null);
  const demo = getDemoCase();
  assert.ok(demo);
  assert.equal(demo.id, "smakprov-vaxholm");
  assert.equal(isCaseDemo(demo), true);
  assert.equal(demo.catalog.priceOre, 0);
});

test("POST /api/demo/start skapar endast demorum låst till smakprov-vaxholm och tillämpar IP rate-limit", async () => {
  const store = new MemoryDemoStore();
  const limiter = createDemoRateLimiter({ maxPerWindow: 2, windowMs: 60_000 });
  const baseTime = new Date("2026-12-25T18:00:00.000Z");

  const r1 = await handleDemoStart({
    store,
    rateLimiter: limiter,
    clientIp: "203.0.113.10",
    now: baseTime,
  });
  assert.equal(r1.status, 201);
  assert.ok("roomCode" in r1.body);
  assert.equal(r1.body.caseId, "smakprov-vaxholm");
  assert.equal(r1.body.isDemo, true);
  assert.match(r1.body.roomCode, /^DEMO-[A-Z0-9]{4}$/);

  const r2 = await handleDemoStart({
    store,
    rateLimiter: limiter,
    clientIp: "203.0.113.10",
    now: new Date(baseTime.getTime() + 1000),
  });
  assert.equal(r2.status, 201);

  // Tredje anropet inom fönstret från samma IP ska blockeras med 429
  const r3 = await handleDemoStart({
    store,
    rateLimiter: limiter,
    clientIp: "203.0.113.10",
    now: new Date(baseTime.getTime() + 2000),
  });
  assert.equal(r3.status, 429);

  // Annan IP tillåts fortfarande
  const r4 = await handleDemoStart({
    store,
    rateLimiter: limiter,
    clientIp: "203.0.113.11",
    now: new Date(baseTime.getTime() + 2000),
  });
  assert.equal(r4.status, 201);

  // Samtliga skapade koder måste vara låsta till smakprov-vaxholm (aldrig betalda fall)
  assert.equal(store.created.length, 3);
  for (const rec of store.created) {
    assert.equal(rec.caseId, "smakprov-vaxholm");
  }
});

test("i18n stödjer både sv och en med variabelinterpolering och pickLocalized", () => {
  setLocale("sv");
  assert.equal(getLocale(), "sv");
  assert.equal(t("demo.cta"), "Prova gratis (10 min)");
  assert.ok(t("demo.tvBadge", { code: "DEMO-AB12" }).includes("DEMO-AB12"));
  assert.equal(pickLocalized({ sv: "Svenska", en: "English" }), "Svenska");

  setLocale("en");
  assert.equal(getLocale(), "en");
  assert.equal(t("demo.cta"), "Try free (10 min)");
  assert.equal(t("demo.tvBadge", { code: "DEMO-AB12" }), "FREE DEMO · DEMO-AB12");
  assert.equal(pickLocalized({ sv: "Svenska", en: "English" }), "English");
  assert.equal(pickLocalized("Fast text"), "Fast text");

  // Återställ standard-locale till sv
  setLocale("sv");
  assert.equal(getLocale(), "sv");
});
