#!/usr/bin/env node
// Fristående E2E-svit för Stora Mysterier (Playwright + lokal wrangler dev).
//
//   npm run test:e2e
//
// Startar själv en lokal wrangler dev på en ledig port med ADMIN_TOKEN=local-e2e-admin
// och en egen temporär lokal databas, bygger först om appen (hoppa över med --no-build),
// kör webbläsartesterna och stänger alltid ner servern i slutet.
//
// Miljövariabler:
//   CHROME_PATH        sökväg till Chrome/Chromium (annars auto-detekteras)
//   PLAYWRIGHT_MODULE  sökväg/paketnamn till Playwright (annars auto-detekteras)
//   E2E_SCREENSHOTS    katalog för skärmdumpar (standard: ingen)

import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, mkdirSync, rmSync, readdirSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ADMIN_TOKEN = "local-e2e-admin";
const args = process.argv.slice(2);
const doBuild = !args.includes("--no-build");
const shots = process.env.E2E_SCREENSHOTS || "";
if (shots) mkdirSync(shots, { recursive: true });

let passed = 0;
const failures = [];
function check(cond, msg) {
  if (cond) {
    passed++;
    console.log("  [OK]   " + msg);
  } else {
    failures.push(msg);
    console.log("  [FEL]  " + msg);
  }
}

function run(cmd, cmdArgs, opts = {}) {
  const r = spawnSync(cmd, cmdArgs, { cwd: ROOT, stdio: "inherit", ...opts });
  if (r.status !== 0) throw new Error(`${cmd} ${cmdArgs.join(" ")} misslyckades (kod ${r.status})`);
}

async function loadPlaywright() {
  const candidates = [];
  if (process.env.PLAYWRIGHT_MODULE) candidates.push(process.env.PLAYWRIGHT_MODULE);
  candidates.push("playwright", "playwright-core");
  // Globalt installerade Playwright-versioner (t.ex. via pnpm) som reserv.
  for (const base of ["/usr/local/lib/pnpm", "/usr/lib/node_modules", "/usr/local/lib/node_modules"]) {
    if (!existsSync(base)) continue;
    const stack = [base];
    let depth = 0;
    while (stack.length && depth < 400) {
      const dir = stack.pop();
      depth++;
      let entries = [];
      try { entries = readdirSync(dir, { withFileTypes: true }); } catch { continue; }
      for (const e of entries) {
        if (!e.isDirectory()) continue;
        const full = path.join(dir, e.name);
        if ((e.name === "playwright" || e.name === "playwright-core") && existsSync(path.join(full, "package.json"))) candidates.push(full);
        else if ([".pnpm", "node_modules"].includes(e.name) || e.name.startsWith("playwright") || /^\d+$/.test(e.name)) stack.push(full);
      }
    }
  }
  for (const c of candidates) {
    try {
      const spec = path.isAbsolute(c) ? pathToFileURL(c).href : c;
      const mod = await import(spec);
      const pw = mod.chromium ? mod : mod.default;
      if (pw?.chromium) return { pw, from: c };
    } catch {}
  }
  throw new Error("Hittade ingen Playwright-installation. Kör 'npm i -D playwright' eller sätt PLAYWRIGHT_MODULE.");
}

function findChrome(pw) {
  if (process.env.CHROME_PATH) {
    if (!existsSync(process.env.CHROME_PATH)) throw new Error("CHROME_PATH finns inte: " + process.env.CHROME_PATH);
    return process.env.CHROME_PATH;
  }
  const common = [
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  for (const p of common) if (existsSync(p)) return p;
  try {
    const p = pw.chromium.executablePath();
    if (p && existsSync(p)) return p;
  } catch {}
  return undefined; // låt Playwright välja själv
}

function freePort() {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(base, child, timeoutMs = 90000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (child.exitCode !== null) throw new Error("wrangler dev avslutades innan servern svarade");
    try {
      const res = await fetch(base + "/", { signal: AbortSignal.timeout(3000) });
      if (res.status === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("wrangler dev svarade inte inom " + timeoutMs / 1000 + " s");
}

function stopServer(child) {
  return new Promise((resolve) => {
    if (!child || child.exitCode !== null) return resolve();
    const kill = (sig) => { try { process.kill(-child.pid, sig); } catch { try { child.kill(sig); } catch {} } };
    const t = setTimeout(() => kill("SIGKILL"), 8000);
    child.once("exit", () => { clearTimeout(t); resolve(); });
    kill("SIGTERM");
  });
}

let server = null;
let browser = null;
let persistDir = null;
let stopping = false;
async function cleanup() {
  if (stopping) return;
  stopping = true;
  try { await browser?.close(); } catch {}
  await stopServer(server);
  if (persistDir) rmSync(persistDir, { recursive: true, force: true });
}
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, async () => { await cleanup(); process.exit(130); });
}

async function api(base, p, body, headers = {}) {
  const res = await fetch(base + p, {
    method: body === undefined ? "GET" : "POST",
    headers: { ...(body !== undefined ? { "content-type": "application/json" } : {}), ...headers },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, json, text };
}

try {
  if (doBuild) {
    console.log("Bygger appen (npm run build)…");
    run("npm", ["run", "build", "--silent"]);
  }

  persistDir = mkdtempSync(path.join(tmpdir(), "stora-e2e-"));
  console.log("Applicerar lokala D1-migreringar i temporär databas…");
  run("npx", ["wrangler", "d1", "migrations", "apply", "DB", "--local", "--persist-to", persistDir], {
    stdio: "ignore",
    env: { ...process.env, CI: "1" },
  });

  const port = await freePort();
  const BASE = `http://127.0.0.1:${port}`;
  console.log("Startar wrangler dev på " + BASE);
  let serverLog = "";
  server = spawn(
    "npx",
    ["wrangler", "dev", "--ip", "127.0.0.1", "--port", String(port), "--persist-to", persistDir, "--var", "ADMIN_TOKEN:" + ADMIN_TOKEN],
    { cwd: ROOT, detached: true, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, CI: "1", WRANGLER_SEND_METRICS: "false" } },
  );
  server.stdout.on("data", (d) => { serverLog += d; });
  server.stderr.on("data", (d) => { serverLog += d; });
  try {
    await waitForServer(BASE, server);
  } catch (err) {
    console.error(serverLog.slice(-3000));
    throw err;
  }
  check(true, "Lokal wrangler dev startad och svarar på " + BASE);

  // Röktest mot samma lokala server
  const smoke = spawnSync(process.execPath, [path.join(ROOT, "scripts", "smoke.mjs"), BASE], { cwd: ROOT, encoding: "utf8" });
  process.stdout.write(smoke.stdout.replace(/^/gm, "    "));
  check(smoke.status === 0, "Röktestet (scripts/smoke.mjs) godkände den lokala servern");

  const { pw, from } = await loadPlaywright();
  const chrome = findChrome(pw);
  console.log(`Playwright: ${from}  ·  Chrome: ${chrome ?? "(Playwrights standard)"}`);
  browser = await pw.chromium.launch({ executablePath: chrome, args: ["--autoplay-policy=no-user-gesture-required"] });

  const pageErrors = [];
  const newPage = async (opts, label) => {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.on("pageerror", (e) => pageErrors.push(label + ": " + e.message));
    return page;
  };
  const shot = async (page, name) => { if (shots) await page.screenshot({ path: path.join(shots, name + ".png") }); };

  // 1. Startsida + köppanel
  const home = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "startsida");
  await home.goto(BASE + "/");
  await home.getByRole("heading", { name: "Stora Mysterier" }).waitFor({ timeout: 15000 });
  check(await home.locator('input[placeholder="T.ex. GRISSLE-XXXX"]').isVisible(), "Startsidan visar formuläret för fallkod");
  await home.locator(".purchase-card").waitFor({ timeout: 15000 });
  const purchaseText = await home.locator(".purchase-card").innerText();
  check(/Grisslehamn/i.test(purchaseText), "Köppanelen på startsidan visar Grisslehamnsfallet");
  await shot(home, "01-startsida");

  // 2. Admin: logga in och skapa en testkod via gränssnittet
  const admin = await newPage({ viewport: { width: 1280, height: 900 } }, "admin");
  await admin.goto(BASE + "/admin");
  await admin.getByRole("heading", { name: "Admininloggning" }).waitFor({ timeout: 15000 });
  await admin.locator('input[type="password"]').fill(ADMIN_TOKEN);
  await admin.getByRole("button", { name: "Logga in" }).click();
  await admin.getByRole("heading", { name: /Admin · Koder/ }).waitFor({ timeout: 15000 });
  check(true, "Admininloggning med ADMIN_TOKEN fungerar");
  const createForm = admin.locator("form.admin-form-grid");
  await createForm.locator("select").first().selectOption("test");
  await createForm.locator('input[maxlength="160"]').fill("E2E automatiskt test");
  await createForm.locator('button[type="submit"]').click();
  await admin.locator(".created-codes-box code").first().waitFor({ timeout: 15000 });
  const code = (await admin.locator(".created-codes-box code").first().innerText()).trim();
  check(/^TEST-/.test(code), "Admin skapade en testkod via gränssnittet (" + code.replace(/[A-Z0-9]$/, "X") + "…)");
  await shot(admin, "02-admin");

  // 3. Rumsanslutning via startsidan
  await home.locator('input[placeholder="T.ex. GRISSLE-XXXX"]').fill(code);
  await home.locator('input[placeholder="Anna"]').fill("Sven");
  await home.getByRole("button", { name: "Anslut till rummet" }).click();
  const startBtn = home.getByRole("button", { name: "Starta fallet" });
  await startBtn.waitFor({ timeout: 15000 });
  check(true, "Spelaren gick med i rummet med den nya koden (lobby)");
  await startBtn.click();
  await home.waitForSelector(".tabs", { timeout: 15000 });
  check(true, "Utredningsledaren startade utredningen");
  await home.waitForTimeout(1500);
  for (const sel of ['[data-testid="case-intro-video-skip"]', '[data-testid="intro-skip-btn"]']) {
    const b = home.locator(sel).first();
    if (await b.count()) { await b.click().catch(() => {}); await home.waitForTimeout(500); }
  }


  // 4. TV-parkoppling via gränssnittet
  const tv = await newPage({ viewport: { width: 1280, height: 720 } }, "tv");
  await tv.goto(BASE + "/tv");
  await tv.getByRole("heading", { name: "Skanna eller ange koden på mobilen" }).waitFor({ timeout: 20000 });
  await tv.locator(".pair-code").waitFor({ timeout: 15000 });
  const pairingCode = (await tv.locator(".pair-code").innerText()).trim();
  check(/^TV-/.test(pairingCode), "TV-vyn visar en parkopplingskod");
  await home.getByPlaceholder("TV-4821").fill(pairingCode);
  await home.getByRole("button", { name: "Anslut / återanslut TV" }).click();
  await tv.waitForSelector(".corkboard", { timeout: 20000 });
  check(true, "TV:n parkopplades från mobilen och visar korktavlan (1280×720)");
  await shot(tv, "03-tv-korktavla");

  // Hämta spelarens token ur webbläsaren för API-genvägar längre fram
  const session = await home.evaluate(() => JSON.parse(localStorage.getItem("vf-stora-session") || "null"));
  check(Boolean(session?.token), "Mobilens session finns sparad lokalt");
  const token = session.token;

  // 5. 3-nivås ledtrådstrappa
  await home.getByRole("button", { name: "Kört fast? Få hjälp" }).click();
  await home.waitForSelector('[data-testid="hint-panel"]', { timeout: 10000 });
  const hintsCount = () => home.evaluate(() => document.querySelector('[data-testid="room-hints-count"]')?.textContent || "");
  await home.getByTestId("unlock-hint-1").click();
  await home.waitForFunction(() => document.querySelector('[data-testid="room-hints-count"]')?.textContent?.includes("1"));
  check((await hintsCount()).includes("1"), "Ledtrådsnivå 1 (Lätt knuff) upplåst");
  for (const lvl of [2, 3]) {
    await home.getByTestId("unlock-hint-" + lvl).click();
    await home.getByTestId("confirm-hint-" + lvl).click();
    await home.waitForFunction((n) => document.querySelector('[data-testid="room-hints-count"]')?.textContent?.includes(String(n)), lvl);
    check((await hintsCount()).includes(String(lvl)), `Ledtrådsnivå ${lvl} upplåst via bekräftelse`);
  }
  await shot(home, "04-ledtradstrappa");

  // 6. Lös etapp 1–4 och lämna in åtalet via API
  for (const [stageId, answer] of [["etapp-1", "21:42"], ["etapp-2", "B-14"], ["etapp-3", "18500"], ["etapp-4", "SE-Ö 418"]]) {
    const r = await api(BASE, "/api/action", { code, token, action: { type: "solveCheckpoint", stageId, answer } });
    check(r.status === 200, "Löste " + stageId);
  }
  const pros = await api(BASE, "/api/action", {
    code,
    token,
    action: {
      type: "prosecute",
      culprit: "Ingrid Holm",
      motive: "Dölja kajplats B-14 och 18500 kr",
      weapon: "Mässingskrok",
      scene: "Södra piren",
      window: "21:42",
      evidenceIds: ["telefonlista", "larmlogg", "obduktion"],
    },
  });
  check(pros.status === 200 && pros.json?.view?.status === "solved", "Åtalet godkändes (status solved)");

  // 7. Åtal -> 8-stegs TV-upplösning i 1280×720, styrd från mobilen
  await home.waitForSelector('[data-testid="resolution-remote"]', { timeout: 15000 });
  await tv.waitForSelector('[data-testid="tv-resolution"]', { timeout: 15000 });
  check(true, "Mobil och TV växlar synkat till den dramatiska upplösningen");
  const tvStep = () => tv.evaluate(() => document.querySelector('[data-testid="tv-resolution"]')?.textContent || "");
  check((await tvStep()).includes("Steg 1 av 9"), "TV visar Steg 1 av 9");
  for (let step = 2; step <= 8; step++) {
    await home.getByRole("button", { name: "Nästa steg →" }).click();
    await tv.waitForFunction((n) => document.querySelector('[data-testid="tv-resolution"]')?.textContent?.includes(`Steg ${n} av 9`), step, { timeout: 10000 });
    check((await tvStep()).includes(`Steg ${step} av 9`), `Mobilens "Nästa steg" synkade TV:n till Steg ${step} av 9`);
    if (step === 2) {
      const ov = await tv.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, sh: document.documentElement.scrollHeight, ch: document.documentElement.clientHeight }));
      check(ov.sw <= ov.cw + 1 && ov.sh <= ov.ch + 1, `TV 1280×720 utan overflow (${ov.sw}×${ov.sh})`);
      await shot(tv, "05-tv-upplosning-steg2");
    }
  }
  await shot(tv, "06-tv-upplosning-steg8");

  // 8. Upplösningsljud med Range
  const range = await fetch(BASE + "/audio/grisslehamn-upplosning.mp3", { headers: { Range: "bytes=0-1023" } });
  check(range.status === 206 && (await range.arrayBuffer()).byteLength === 1024, "Upplösningsljudet svarar 206 Partial Content på Range-förfrågan");

  // 9. Spoilerfritt utredarbetyg
  const diploma = home.getByTestId("investigator-diploma");
  await diploma.waitFor({ timeout: 15000 });
  await diploma.scrollIntoViewIfNeeded();
  const shareText = (await home.getByTestId("share-preview").textContent()) || "";
  check(shareText.trim().length > 0, "Utredarbetyget visar en delningstext");
  const lower = shareText.toLowerCase();
  const spoilers = ["ingrid", "holm", "18500", "mässingskrok", "b-14", "södra piren", "21:42"].filter((s) => lower.includes(s));
  check(spoilers.length === 0, "Delningstexten är spoilerfri" + (spoilers.length ? " (läckte: " + spoilers.join(", ") + ")" : ""));
  await home.getByTestId("copy-result-btn").click();
  await home.waitForFunction(() => document.querySelector('[data-testid="copy-result-btn"]')?.textContent?.includes("Kopierat!"));
  check(true, "Knappen 'Kopiera resultat' visade 'Kopierat!'");
  await shot(home, "07-utredarbetyg");

  check(pageErrors.length === 0, `Inga JS-fel i webbläsaren (${pageErrors.length})` + (pageErrors.length ? ": " + pageErrors.join(" | ") : ""));
} catch (err) {
  failures.push(String(err?.message ?? err));
  console.error("  [FEL]  " + (err?.stack ?? err));
} finally {
  await cleanup();
}

console.log(`\nE2E klart: ${passed} godkända, ${failures.length} misslyckade.`);
process.exit(failures.length ? 1 : 0);
