// Kontrollerar på mobilbredd (360 och 412 px) att inget kort, ingen mapp och inget
// formulärfält är bredare än skärmen, i alla flikar och alla 13 fall (sv + en).
// Kontrollerar också att Konfrontation inte visas förrän alla personmappar är
// granskade och att den då ligger under mapparna, samt att fel etappsvar ger
// synlig återkoppling intill svarsfältet.
// Körs mot en lokal server: BASE=http://127.0.0.1:43199 node scripts/mobile-width-check.mjs
import { existsSync } from "node:fs";

const BASE = process.env.BASE || "http://127.0.0.1:43199";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "local-e2e-admin";
const WIDTHS = [360, 412];
const CASES = [
  "grisslehamn-pilot", "siljan-langbryggan", "visby-ringmur", "marstrand-fastning", "abisko-fjallstation",
  "kalmar-slottssund", "karlskrona-orlogsstad", "hoga-kusten-bron", "sigtuna-malaren", "are-kabinbana",
  "ystad-sandskog", "orebro-slott", "smakprov-vaxholm",
];

async function loadPlaywright() {
  for (const c of [process.env.PLAYWRIGHT_MODULE, "playwright", "/workspace/kluringen-nr4/node_modules/playwright/index.mjs"].filter(Boolean)) {
    try { return await import(c); } catch { /* nästa */ }
  }
  throw new Error("Playwright saknas");
}
function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const p = (process.env.HOME || "") + "/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome";
  return existsSync(p) ? p : undefined;
}
async function api(path, body, headers = {}) {
  const res = await fetch(BASE + path, body ? { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) } : { headers });
  return { status: res.status, json: await res.json().catch(() => ({})) };
}
// Kommande (ej publicerade) fall kan inte få adminkoder. Lokalt läggs då en testkod
// direkt i den lokala D1-databasen (LOCAL_D1=<sökväg till .sqlite>).
async function localCode(caseId) {
  const db = process.env.LOCAL_D1;
  if (!db) return null;
  const code = "TEST-L" + Math.random().toString(36).slice(2, 7).toUpperCase();
  const { execFileSync } = await import("node:child_process");
  execFileSync("python3", [new URL("./local-test-code.py", import.meta.url).pathname, db, code, caseId]);
  return code;
}

async function makeRoom(caseId, locale) {
  if (caseId === "smakprov-vaxholm") {
    const d = await api("/api/demo/start", { locale });
    return d.json.roomCode;
  }
  const c = await api("/api/admin/codes", { caseId, source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
  if (c.status !== 201) {
    const local = c.status === 400 ? await localCode(caseId) : null;
    if (local) return local;
    throw new Error("kod " + caseId + " " + c.status + " " + JSON.stringify(c.json));
  }
  return c.json.codes[0].code;
}

const failures = [];
let checks = 0;

async function measure(page, label) {
  const res = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const bad = [];
    const sel = ".phone .card, .phone .dossier, .phone .slot, .phone select, .phone input, .phone textarea, .phone .onboarding-hint-bar, .phone button";
    document.querySelectorAll(sel).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (el.closest(".sr-only")) return;
      if (r.right > vw + 0.5 || r.left < -0.5) {
        bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 2).join(".")} left=${Math.round(r.left)} right=${Math.round(r.right)}`);
      }
    });
    return { vw, bad, scroll: document.documentElement.scrollWidth };
  });
  checks++;
  if (res.bad.length || res.scroll > res.vw + 0.5) failures.push(`${label}: vw=${res.vw} scroll=${res.scroll} ${res.bad.slice(0, 5).join("; ")}`);
}

async function skipOverlays(page) {
  for (let i = 0; i < 6; i++) {
    let clicked = false;
    for (const s of ['[data-testid="case-intro-video-skip"]', '[data-testid="intro-skip-btn"]']) {
      const b = page.locator(s).first();
      if ((await b.count()) && (await b.isVisible())) { await b.click().catch(() => {}); clicked = true; await page.waitForTimeout(600); }
    }
    if (!clicked) break;
  }
}

async function run(browser, caseId, locale, width) {
  const label0 = `${caseId} ${locale} ${width}px`;
  const ctx = await browser.newContext({ viewport: { width, height: 820 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  try {
    const code = await makeRoom(caseId, locale);
    const j = await api("/api/join", { code, name: "Sven", locale });
    const token = j.json.token;
    if (!token) throw new Error("join misslyckades " + JSON.stringify(j.json));
    const act = (action) => api("/api/action", { code, token, action });
    await act({ type: "start" });
    await page.goto(BASE + "/");
    await page.evaluate(([s, loc]) => {
      localStorage.setItem("vf-stora-session", JSON.stringify(s));
      localStorage.setItem("vf-stora-intro-seen", "1");
      localStorage.setItem("stora-mysterier-intro-seen-" + s.code, "1");
      localStorage.setItem("vf-stora-locale", loc);
    }, [{ code, token, slot: j.json.slot, name: "Sven" }, locale]);
    await page.goto(BASE + "/");
    await page.waitForTimeout(2200);
    await skipOverlays(page);
    await measure(page, label0 + " fallbeskrivning");
    const bc = page.getByTestId("briefing-continue-btn");
    if (await bc.count()) { await bc.click(); await page.waitForTimeout(700); }
    await skipOverlays(page);

    const state = async () => { const s = await fetch(`${BASE}/api/state?code=${code}&token=${token}`).then((r) => r.json()); return s.view ?? s; };
    const tabs = page.locator(".tabs button");
    const tabCount = await tabs.count();
    const visitTabs = async (phase) => {
      for (let i = 0; i < tabCount; i++) {
        const t = tabs.nth(i);
        if (await t.isDisabled().catch(() => false)) continue;
        await t.click().catch(() => {});
        await page.waitForTimeout(450);
        await measure(page, `${label0} ${phase} flik ${i}`);
      }
    };
    await visitTabs("start");

    // Konfrontation ska inte synas innan alla personmappar är granskade.
    const forhor = tabs.filter({ hasText: /Misstänkta|Suspects/ }).first();
    if (await forhor.count()) { await forhor.click(); await page.waitForTimeout(400); }
    let v = await state();
    if (!v.onboarding.allSuspectsSeen && !v.onboarding.legacyUnlocked) {
      const n = await page.getByTestId("confront-card").count();
      if (n) failures.push(`${label0}: Konfrontation visas innan personmapparna är granskade`);
      checks++;
    }

    v = await state();
    await act({ type: "markSeen", kind: "suspect", ids: v.suspects.map((s) => s.id) });
    await act({ type: "markSeen", kind: "evidence", ids: v.evidence.map((e) => e.id) });
    await act({ type: "markSeen", kind: "testimony", ids: v.testimonies.map((e) => e.id) });
    await page.waitForTimeout(1500);
    await visitTabs("efter granskning");

    if (await forhor.count()) { await forhor.click(); await page.waitForTimeout(500); }
    const order = await page.evaluate(() => {
      const c = document.querySelector('[data-testid="confront-card"]');
      const d = [...document.querySelectorAll(".dossier")].filter((x) => x.closest("section.stack"));
      if (!c) return { present: false };
      const last = d[d.length - 1];
      return { present: true, below: !last || Boolean(last.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING) };
    });
    checks++;
    if (!order.present) failures.push(`${label0}: Konfrontation saknas efter att personmapparna granskats`);
    else if (!order.below) failures.push(`${label0}: Konfrontation ligger ovanför personmapparna`);

    // Fel svar på öppen etappfråga.
    const etapp = tabs.filter({ hasText: /Etapp|Stage/ }).first();
    if (await etapp.count()) { await etapp.click(); await page.waitForTimeout(500); }
    const inp = page.getByTestId("checkpoint-answer");
    if (await inp.count()) {
      await inp.fill("fel svar xyz");
      const btn = inp.locator("xpath=ancestor::article[1]//button[contains(@class,'primary')]").first();
      await btn.click();
      await page.waitForTimeout(1200);
      checks++;
      const fb = page.getByTestId("checkpoint-feedback");
      const visible = (await fb.count()) && (await fb.isVisible());
      const val = await inp.inputValue();
      if (!visible) failures.push(`${label0}: ingen återkoppling vid fel etappsvar`);
      if (val !== "fel svar xyz") failures.push(`${label0}: svarsfältet ändrades vid fel svar (${val})`);
      await measure(page, label0 + " fel svar");
    }
  } catch (err) {
    failures.push(`${label0}: ${err.message}`);
  } finally {
    await ctx.close();
  }
}

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({ executablePath: chromePath() });
const only = process.env.ONLY_CASE;
for (const width of WIDTHS) {
  for (const caseId of CASES.filter((c) => !only || c === only)) {
    for (const locale of ["sv", "en"]) {
      await run(browser, caseId, locale, width);
      process.stdout.write(".");
    }
  }
}
await browser.close();
console.log(`\n${checks} kontroller, ${failures.length} fel`);
for (const f of failures) console.log("FEL " + f);
process.exit(failures.length ? 1 : 0);
