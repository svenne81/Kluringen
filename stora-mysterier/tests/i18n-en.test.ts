import assert from "node:assert/strict";
import test from "node:test";
import {
  getLocalizedCase,
  getLocalizedCaseMap,
  getLocalizedCatalog,
  hasEnglishTranslation,
  localizeRoomView,
} from "../src/cases/localize";
import { listCases, listPublishedCatalog, registerCase, requireCase } from "../src/cases/registry";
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
  setEnglishCurrency("eur");
  assert.equal(formatCasePrice(9900, "en"), "€9");
  assert.equal(formatCasePrice(0, "en"), "Free");
  assert.equal(initLocaleFromUrl("?lang=sv"), "sv");
  assert.equal(formatCasePrice(9900, "sv"), "99 kr");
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

for (const caseId of ["smakprov-vaxholm", "grisslehamn-pilot", "siljan-langbryggan", "visby-ringmur", "marstrand-fastning", "abisko-fjallstation", "kalmar-slottssund", "are-kabinbana", "ystad-sandskog", "hoga-kusten-bron", "orebro-slott", "karlskrona-orlogsstad", "sigtuna-malaren"]) {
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
  const seen1 = applyAction(room, "tok-1", { type: "markSeen", kind: "evidence", ids: [...room.unlockedEvidenceIds] }, now);
  if (!("error" in seen1)) room = seen1.room;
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
  assert.ok(enView.resolution.steps[0].kicker.includes("Step 1 of 9"));
  assert.ok(enView.resolution.grade.shareText.includes("Investigator rank:"));

  const svView = buildView(pros.room, { kind: "player", slot: 1, token: "tok-1" }, now, "sv");
  const toggledEn = localizeRoomView(svView, "en");
  assert.equal(toggledEn.caseTitle, "The Key at Vaxholm Quay");
});

test("All 13 registered cases have EN translations; upcoming stay hidden in catalog; untranslated custom case falls back to Swedish", () => {
  const allCases = listCases();
  assert.equal(allCases.length, 13);
  for (const c of allCases) {
    assert.ok(hasEnglishTranslation(c.id), `Expected EN translation for registered case ${c.id}`);
  }

  const svCatalog = listPublishedCatalog();
  const enCatalog = getLocalizedCatalog("en");
  assert.equal(enCatalog.length, svCatalog.length);
  assert.equal(enCatalog.length, 3);
  assert.equal(enCatalog[0].title, "The Mystery at Grisslehamn Ferry Terminal");
  assert.equal(enCatalog[1].title, "The Mystery at Rättvik's Long Pier");
  assert.deepEqual(enCatalog.map((c) => c.id), ["grisslehamn-pilot", "siljan-langbryggan", "visby-ringmur"]);

  // Custom case without EN overlay falls back gracefully to Swedish
  const baseCase = requireCase("karlskrona-orlogsstad");
  const unregister = registerCase({ ...baseCase, id: "test-untranslated-custom-case" });
  try {
    assert.equal(hasEnglishTranslation("test-untranslated-custom-case"), false);
    const fallback = getLocalizedCase("test-untranslated-custom-case", "en");
    assert.equal(fallback.id, "test-untranslated-custom-case");
    assert.equal(fallback.title, baseCase.title);
  } finally {
    unregister();
  }
});

test("POST /api/checkout supports locale='en' with EUR 900 cents and defaults to SEK 9900", async () => {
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
  assert.equal(enParams.get("line_items[0][price_data][unit_amount]"), "900");
  assert.equal(
    enParams.get("line_items[0][price_data][product_data][name]"),
    "The Mystery at Grisslehamn Ferry Terminal",
  );

  // Swedish default stays SEK 9900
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
  assert.equal(svParams.get("line_items[0][price_data][unit_amount]"), "9900");

  // Stripe API 2026-09-30 (endive) rejects payment_method_types on Checkout Sessions;
  // omit it so the account's Dashboard default payment methods are used.
  for (const params of [enParams, svParams]) {
    assert.equal([...params.keys()].some((k) => k.startsWith("payment_method_types")), false);
  }
});

// --- English neural audio (en-US) for the Vaxholm taster, Grisslehamn and Siljan ---
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveClip, stageIntroClipId, testimonyClipId, RESOLUTION_CLIP_ID } from "../src/game/audio";
import { AUDIO_SAMPLES, audioSampleSrc } from "../src/lib/how-it-works";

const PUBLIC_DIR_EN = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");

function assertEnglishAudioOnDisk(url: string, label: string) {
  assert.ok(url.startsWith("/audio/en/"), `${label}: expected English audio URL, got ${url}`);
  const abs = path.join(PUBLIC_DIR_EN, url.replace(/^\//, ""));
  assert.ok(fs.existsSync(abs), `${label}: missing English audio on disk: ${url}`);
  assert.ok(fs.statSync(abs).size > 5 * 1024, `${label}: English audio too small: ${url}`);
}

const EXPECTED_EN_AUDIO: Record<string, { dir: string; count: number }> = {
  "smakprov-vaxholm": { dir: "/audio/en/vaxholm/", count: 7 },
  "grisslehamn-pilot": { dir: "/audio/en/grisslehamn/", count: 14 },
  "siljan-langbryggan": { dir: "/audio/en/siljan/", count: 14 },
  "visby-ringmur": { dir: "/audio/en/visby/", count: 13 },
  "marstrand-fastning": { dir: "/audio/en/marstrand/", count: 13 },
  "abisko-fjallstation": { dir: "/audio/en/abisko/", count: 13 },
  "kalmar-slottssund": { dir: "/audio/en/kalmar/", count: 13 },
  "are-kabinbana": { dir: "/audio/en/are/", count: 13 },
  "ystad-sandskog": { dir: "/audio/en/ystad/", count: 13 },
  "hoga-kusten-bron": { dir: "/audio/en/hogakusten/", count: 13 },
  "orebro-slott": { dir: "/audio/en/orebro/", count: 13 },
  "karlskrona-orlogsstad": { dir: "/audio/en/karlskrona/", count: 13 },
  "sigtuna-malaren": { dir: "/audio/en/sigtuna/", count: 13 },
};

for (const [caseId, expected] of Object.entries(EXPECTED_EN_AUDIO)) {
  test(`English audio URLs for ${caseId} point to /audio/en and exist on disk (> 5 KB)`, () => {
    const svCase = getLocalizedCase(caseId, "sv");
    const enCase = getLocalizedCase(caseId, "en");
    const urls: string[] = [];

    for (const suspect of enCase.suspects) {
      const sv = svCase.suspects.find((s) => s.id === suspect.id)!;
      assert.ok(!sv.testimonyAudio.url.startsWith("/audio/en/"), `sv testimony changed for ${suspect.id}`);
      assertEnglishAudioOnDisk(suspect.testimonyAudio.url, `${caseId} testimony ${suspect.id}`);
      urls.push(suspect.testimonyAudio.url);
      const clip = resolveClip(enCase, testimonyClipId(suspect.id));
      assert.equal(clip?.url, suspect.testimonyAudio.url);
    }
    for (const stage of enCase.stages) {
      if (!stage.introAudioUrl) continue;
      const sv = svCase.stages.find((s) => s.id === stage.id)!;
      assert.ok(!sv.introAudioUrl?.startsWith("/audio/en/"), `sv intro changed for ${stage.id}`);
      assertEnglishAudioOnDisk(stage.introAudioUrl, `${caseId} intro ${stage.id}`);
      urls.push(stage.introAudioUrl);
      assert.equal(resolveClip(enCase, stageIntroClipId(stage.number))?.url, stage.introAudioUrl);
    }
    for (const ev of enCase.evidence) {
      if (!ev.audioSrc || ev.audioSrc.endsWith(".wav")) continue; // Morse/tone voicemail is language-neutral
      const sv = svCase.evidence.find((e) => e.id === ev.id)!;
      assert.ok(!sv.audioSrc?.startsWith("/audio/en/"), `sv evidence audio changed for ${ev.id}`);
      assertEnglishAudioOnDisk(ev.audioSrc, `${caseId} evidence ${ev.id}`);
      urls.push(ev.audioSrc);
    }
    const enRes = enCase.solution.resolution;
    if (enRes?.audioUrl) {
      assert.ok(!svCase.solution.resolution?.audioUrl?.startsWith("/audio/en/"));
      assertEnglishAudioOnDisk(enRes.audioUrl, `${caseId} resolution`);
      urls.push(enRes.audioUrl);
      assert.equal(resolveClip(enCase, RESOLUTION_CLIP_ID)?.url, enRes.audioUrl);
    }

    assert.equal(urls.length, expected.count, `${caseId}: unexpected English audio clip count`);
    for (const url of urls) assert.ok(url.startsWith(expected.dir), `${url} not in ${expected.dir}`);
    assert.equal(new Set(urls).size, urls.length, `${caseId}: duplicate English audio URLs`);
  });

  test(`Localized room view for ${caseId} serves English audio only when locale is en`, () => {
    const now = new Date("2026-12-25T18:00:00.000Z");
    let room = createLobbyRoom({ id: `audio_${caseId}`, code: "AUDIO-EN", caseId, now });
    const joined = joinRoom(room, { name: "Listener", now });
    assert.ok(!("error" in joined));
    room = assignToken(joined.room, joined.slot.slot, "tok-a");
    const started = applyAction(room, "tok-a", { type: "start" }, now);
    assert.ok(!("error" in started));
    room = started.room;

    const svView = buildView(room, { kind: "player", slot: joined.slot.slot, token: "tok-a" }, now, "sv");
    const enView = localizeRoomView(svView, "en");

    for (const s of enView.suspects) {
      assertEnglishAudioOnDisk(s.testimonyAudio.url, `${caseId} view testimony ${s.id}`);
    }
    for (const s of svView.suspects) {
      assert.ok(!s.testimonyAudio.url.startsWith("/audio/en/"));
    }
    const enIntros = enView.stages.filter((s) => s.introAudioUrl);
    assert.ok(enIntros.length > 0);
    for (const st of enIntros) assertEnglishAudioOnDisk(st.introAudioUrl!, `${caseId} view intro ${st.id}`);
    for (const st of svView.stages) {
      if (st.introAudioUrl) assert.ok(!st.introAudioUrl.startsWith("/audio/en/"));
    }
    const svAgain = localizeRoomView(svView, "sv");
    assert.deepEqual(
      svAgain.suspects.map((s) => s.testimonyAudio.url),
      svView.suspects.map((s) => s.testimonyAudio.url),
    );
  });
}

test("How-it-works Grisslehamn stage-1 sample plays the English MP3 when locale is en", () => {
  const sample = AUDIO_SAMPLES.find((s) => s.id === "grisslehamn-intro")!;
  assert.ok(sample);
  assert.equal(audioSampleSrc(sample, "sv"), "/audio/intros/grisslehamn-etapp-1.mp3");
  assert.equal(audioSampleSrc(sample, "en"), "/audio/en/grisslehamn/grisslehamn-etapp-1.mp3");
  assertEnglishAudioOnDisk(audioSampleSrc(sample, "en"), "how-it-works grisslehamn sample");
});

test("How-it-works Siljan stage-1 sample plays the English MP3 when locale is en", () => {
  const sample = AUDIO_SAMPLES.find((s) => s.id === "siljan-intro")!;
  assert.ok(sample);
  assert.equal(audioSampleSrc(sample, "sv"), "/audio/siljan/intro-etapp-1.mp3");
  assert.equal(audioSampleSrc(sample, "en"), "/audio/en/siljan/intro-etapp-1.mp3");
  assertEnglishAudioOnDisk(audioSampleSrc(sample, "en"), "how-it-works siljan sample");
});

test("All 14 English Siljan MP3s exist on disk (> 5 KB)", () => {
  const files = [
    "testimony-astrid", "testimony-klas", "testimony-malin", "testimony-torsten", "testimony-signe",
    "report-brottsplats", "report-rattslakare", "report-obduktion",
    "intro-etapp-1", "intro-etapp-2", "intro-etapp-3", "intro-etapp-4", "intro-etapp-5",
    "siljan-upplosning",
  ];
  assert.equal(files.length, 14);
  for (const f of files) assertEnglishAudioOnDisk(`/audio/en/siljan/${f}.mp3`, `siljan ${f}`);
  const onDisk = fs.readdirSync(path.join(PUBLIC_DIR_EN, "audio/en/siljan")).filter((f) => f.endsWith(".mp3"));
  assert.equal(onDisk.length, 14, `unexpected files in /audio/en/siljan: ${onDisk.join(", ")}`);
});

// --- American English (en-US) + USD ($10) alongside EUR (€9) ---
import {execFileSync, spawnSync } from "node:child_process";
import {
  getEnglishCurrency,
  setEnglishCurrency,
  CURRENCY_STORAGE_KEY,
} from "../src/i18n/index";
import { CHECKOUT_AMOUNTS } from "../src/lib/currency";

test("Speech synthesis fallback uses American English (en-US), never en-GB", () => {
  const root = path.join(PUBLIC_DIR_EN, "..");
  for (const file of ["src/components/TvApp.tsx", "src/components/TestimonyPlayer.tsx"]) {
    const src = fs.readFileSync(path.join(root, file), "utf8");
    assert.ok(src.includes('locale === "en" ? "en-US" : "sv-SE"'), file + ": expected en-US fallback");
    assert.ok(!src.includes("en-GB"), file + ": still references en-GB");
  }
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (/\.(ts|tsx)$/.test(entry.name) && fs.readFileSync(abs, "utf8").includes("en-GB")) offenders.push(abs);
    }
  };
  walk(path.join(root, "src"));
  assert.deepEqual(offenders, [], "en-GB still referenced in src");
});

test("English UI and case translations use American spellings", () => {
  const root = path.join(PUBLIC_DIR_EN, "..");
  const british =
    /\b\w*(harbour|colour|favour(?!ite\b)|neighbour|centre|metre|kilometre|licence|defence|jewell|grey|cancell|travell|catalogue|programme(?!d\b|rs?\b)|storey|torch)\w*\b|\bmobiles?\b(?!Toggle)/i;
  for (const file of [
    "src/i18n/en.ts",
    "src/cases/translations/vaxholm-demo.en.ts",
    "src/cases/translations/grisslehamn.en.ts",
    "src/cases/translations/siljan.en.ts",
    "src/cases/translations/abisko.en.ts",
    "src/cases/translations/kalmar.en.ts",
    "src/cases/translations/are.en.ts",
    "src/cases/translations/ystad.en.ts",
    "src/cases/translations/hogakusten.en.ts",
    "src/cases/translations/orebro.en.ts",
    "src/cases/translations/karlskrona.en.ts",
    "src/cases/translations/sigtuna.en.ts",
    "marketing-kit/COPY.md",
  ]) {
    const lines = fs.readFileSync(path.join(root, file), "utf8").split("\n");
    lines.forEach((line, i) => {
      if (file.endsWith("en.ts") && line.trim().startsWith("//")) return; // code comments
      if (file.endsWith("COPY.md") && i < 68) return; // Swedish section
      const m = line.match(british);
      assert.equal(m, null, file + ":" + (i + 1) + " British spelling: " + (m?.[0] ?? ""));
    });
  }
});

test("British and American spellings are both accepted as answers", () => {
  assert.ok(answersMatch("grey station wagon", ["gray station wagon"]));
  assert.ok(answersMatch("gray station wagon", ["grey station wagon"]));
  assert.ok(answersMatch("the harbour office", ["harbor office"]));
  assert.ok(answersMatch("cancelled deal", ["canceled deal"]));
});

test("English currency defaults to USD and persists under vf-stora-currency", () => {
  assert.equal(CURRENCY_STORAGE_KEY, "vf-stora-currency");
  setEnglishCurrency("usd"); // reset state left by earlier tests
  assert.equal(getEnglishCurrency(), "usd");
  assert.equal(formatCasePrice(9900, "en"), "$10");
  assert.equal(formatCasePrice(9900, "en", "usd"), "$10");
  assert.equal(formatCasePrice(9900, "en", "eur"), "€9");
  setEnglishCurrency("eur");
  assert.equal(formatCasePrice(9900, "en"), "€9");
  assert.equal(formatCasePrice(9900, "sv"), "99 kr", "SV stays 99 kr regardless of EN currency");
  setEnglishCurrency("usd");
  assert.equal(formatCasePrice(9900, "en"), "$10");
  assert.equal(formatCasePrice(9900, "sv"), "99 kr");
  assert.deepEqual(CHECKOUT_AMOUNTS, { sek: 9900, eur: 900, usd: 1000 });
});

test("POST /api/checkout/session supports sek, eur and usd and rejects invalid currencies", async () => {
  const store = new MiniCheckoutStore();
  let capturedBody = "";
  const mockFetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    capturedBody = String(init?.body ?? "");
    return new Response(JSON.stringify({ id: "cs_test_cur", url: "https://checkout.stripe.com/cur" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  const cfg = { stripeSecretKey: "sk_test_123" };
  const origin = "https://spela.veckansfall.se";
  const now = new Date("2026-12-25T18:00:00.000Z");

  const cases: Array<{ locale?: "sv" | "en"; currency?: string; want: string; amount: string }> = [
    { locale: "en", currency: "usd", want: "usd", amount: "1000" },
    { locale: "en", currency: "eur", want: "eur", amount: "900" },
    { locale: "en", currency: "USD", want: "usd", amount: "1000" },
    { locale: "en", want: "eur", amount: "900" },
    { locale: "sv", currency: "sek", want: "sek", amount: "9900" },
    { want: "sek", amount: "9900" },
  ];
  for (const c of cases) {
    const res = await handleCreateCheckoutSession(
      store,
      { caseId: "grisslehamn-pilot", email: "player@example.com", locale: c.locale, currency: c.currency },
      cfg,
      origin,
      now,
      mockFetch,
    );
    assert.equal(res.status, 200, JSON.stringify(c));
    const params = new URLSearchParams(capturedBody);
    assert.equal(params.get("line_items[0][price_data][currency]"), c.want, JSON.stringify(c));
    assert.equal(params.get("line_items[0][price_data][unit_amount]"), c.amount, JSON.stringify(c));
    const order = Array.from(store.orders.values()).at(-1)!;
    assert.equal(order.currency, c.want);
    assert.equal(order.amountOre, Number(c.amount));
  }

  const before = store.orders.size;
  for (const bad of ["gbp", "nok", "BTC", "dollars", 42 as unknown as string]) {
    const res = await handleCreateCheckoutSession(
      store,
      { caseId: "grisslehamn-pilot", email: "player@example.com", locale: "en", currency: bad },
      cfg,
      origin,
      now,
      mockFetch,
    );
    assert.equal(res.status, 400, "expected 400 for currency " + String(bad));
  }
  assert.equal(store.orders.size, before, "invalid currency must not create orders");
});

test("All English MP3s are valid MP3 files > 5 KB (plus ffprobe/ffmpeg decode check when available)", () => {
  const dirs: Array<[string, number]> = [
    ["audio/en/vaxholm", 7],
    ["audio/en/grisslehamn", 14],
    ["audio/en/siljan", 14],
    ["audio/en/visby", 13],
    ["audio/en/marstrand", 13],
    ["audio/en/abisko", 13],
    ["audio/en/kalmar", 13],
    ["audio/en/are", 13],
    ["audio/en/ystad", 13],
    ["audio/en/hogakusten", 13],
    ["audio/en/orebro", 13],
    ["audio/en/karlskrona", 13],
    ["audio/en/sigtuna", 13],
  ];
  const hasFfprobe = spawnSync("ffprobe", ["-version"], { stdio: "ignore" }).status === 0;
  const hasFfmpeg = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).status === 0;
  let total = 0;
  for (const [dir, count] of dirs) {
    const abs = path.join(PUBLIC_DIR_EN, dir);
    const files = fs.readdirSync(abs).filter((f) => f.endsWith(".mp3"));
    assert.equal(files.length, count, dir + ": " + files.join(", "));
    for (const f of files) {
      const file = path.join(abs, f);
      const stat = fs.statSync(file);
      assert.ok(stat.size > 5 * 1024, file + " too small");
      const fd = fs.openSync(file, "r");
      const hdr = Buffer.alloc(4);
      fs.readSync(fd, hdr, 0, 4, 0);
      fs.closeSync(fd);
      const isId3 = hdr[0] === 0x49 && hdr[1] === 0x44 && hdr[2] === 0x33;
      const isMpegSync = hdr[0] === 0xff && (hdr[1] & 0xe0) === 0xe0;
      assert.ok(isId3 || isMpegSync, file + " missing valid ID3 or MPEG sync header");
      if (hasFfprobe) {
        const probe = execFileSync(
          "ffprobe",
          ["-v", "error", "-select_streams", "a:0", "-show_entries", "stream=codec_name,channels:format=duration", "-of", "json", file],
          { encoding: "utf8" },
        );
        const info = JSON.parse(probe) as { streams: Array<{ codec_name: string; channels: number }>; format: { duration: string } };
        assert.equal(info.streams[0]?.codec_name, "mp3", file);
        assert.equal(info.streams[0]?.channels, 1, file + " not mono");
        assert.ok(Number(info.format.duration) > 3, file + " too short");
      }
      if (hasFfmpeg) {
        execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "null", "-"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
      }
      total++;
    }
  }
  assert.equal(total, 165);
});
