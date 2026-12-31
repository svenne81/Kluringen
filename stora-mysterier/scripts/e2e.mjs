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
  await tv.getByTestId("tv-case-briefing").waitFor({ timeout: 20000 });
  check(true, "TV:n parkopplades från mobilen och visar fallbeskrivningen först");

  // Hämta spelarens token ur webbläsaren för API-genvägar längre fram
  const session = await home.evaluate(() => JSON.parse(localStorage.getItem("vf-stora-session") || "null"));
  check(Boolean(session?.token), "Mobilens session finns sparad lokalt");
  const token = session.token;

  // Bekräfta fallbeskrivningen och granska misstänkta så korktavlan låses upp
  await home.getByTestId("briefing-continue-btn").click();
  const s0 = (await api(BASE, "/api/state?code=" + encodeURIComponent(code) + "&token=" + encodeURIComponent(token))).json.view;
  await api(BASE, "/api/action", { code, token, action: { type: "markSeen", kind: "suspect", ids: s0.suspects.map((s) => s.id) } });
  await api(BASE, "/api/action", { code, token, action: { type: "setTvView", view: "tavla" } });
  await tv.waitForSelector(".corkboard", { timeout: 20000 });
  check(true, "TV:n visar korktavlan när personmapparna granskats (1280×720)");
  await shot(tv, "03-tv-korktavla");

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

  // 6. Lös etapp 1–4, verifiera förenklad konfrontation + nya Åtal-UI:t på mobil & TV
  for (const [stageId, answer] of [["etapp-1", "21:42"], ["etapp-2", "B-14"], ["etapp-3", "18500"], ["etapp-4", "SE-Ö 418"]]) {
    const st = await api(BASE, `/api/state?code=${code}&token=${token}`);
    await api(BASE, "/api/action", { code, token, action: { type: "markSeen", kind: "evidence", ids: (st.json?.view?.evidence ?? []).map((e) => e.id) } });
    const r = await api(BASE, "/api/action", { code, token, action: { type: "solveCheckpoint", stageId, answer } });
    check(r.status === 200, "Löste " + stageId);
  }
  // 6a. Förenklad konfrontation i mobil-UI (välj misstänkt + 1 bevis)
  await home.getByRole("button", { name: /Misstänkta/ }).click();
  await home.waitForSelector('[data-testid="confront-card"]', { timeout: 10000 });
  await home.getByTestId("confront-suspect").selectOption("ingrid");
  await home.getByTestId("confront-evidence").selectOption("telefonlista");
  await home.getByTestId("confront-submit").click();
  await home.waitForSelector('[data-testid="confront-result"]', { timeout: 10000 });
  const confOk = await home.getByTestId("confront-result").evaluate((el) => el.classList.contains("note"));
  check(confOk, "Förenklad 1-klicks konfrontation lyckades i UI (Ingrid Holm + telefonlista)");

  // 6b. Åtalets regelruta & val-listor på mobil och TV
  await home.getByRole("button", { name: /Etapper/ }).click();
  await home.waitForSelector('[data-testid="atal-rules"]', { timeout: 10000 });
  const rulesText = await home.getByTestId("atal-rules").innerText();
  check(rulesText.includes("5 av 6") && rulesText.includes("obligatoriska"), "Åtalsreglerna visas tydligt ovanför valen på mobilen");
  await tv.waitForSelector('[data-testid="tv-atal-rules"]', { timeout: 10000 });
  check(true, "Åtalsreglerna visas på TV:n när åtalet är öppet");
  check((await home.getByTestId("atal-culprit").count()) === 1, "Åtalet har rullista för gärningsperson");
  await home.getByTestId("atal-culprit").selectOption("ingrid");
  const motiveOpts = await home.getByTestId("atal-motive").locator("option").count();
  check(motiveOpts >= 5, "Motiv-rullistan fylls med alternativ för vald misstänkt (" + (motiveOpts - 1) + " val)");
  check((await home.getByTestId("atal-weapon").count()) === 1, "Åtalet har rullista för vapen/metod");
  check((await home.getByTestId("atal-scene").count()) === 1, "Åtalet har rullista för brottsplats");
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

  // 10. Visby: intro och upplösningsvideo styrs från mobilen och spelas på TV:n
  {
    const created = await api(BASE, "/api/admin/codes", { caseId: "visby-ringmur", source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
    check(created.status === 201, "Visby: lokal testkod skapades");
    const vcode = created.json.codes[0].code;
    const joined = await api(BASE, "/api/join", { code: vcode, name: "Sven" });
    check(joined.status === 200, "Visby: spelaren gick med");
    const vtoken = joined.json.token;
    const vact = (action) => api(BASE, "/api/action", { code: vcode, token: vtoken, action });

    const vtv = await newPage({ viewport: { width: 1280, height: 720 } }, "visby-tv");
    const vphone = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "visby-mobil");
    await vtv.addInitScript(() => {
      // Förläng de korta klippen så att testet hinner kontrollera uppspelningen.
      document.addEventListener("playing", (e) => { if (e.target instanceof HTMLVideoElement) e.target.playbackRate = 0.25; }, true);
    });
    await vtv.goto(BASE + "/tv");
    await vtv.locator(".pair-code").waitFor({ timeout: 15000 });
    const vpair = (await vtv.locator(".pair-code").innerText()).trim();
    const paired = await api(BASE, "/api/tv/pair", { code: vcode, token: vtoken, pairingCode: vpair });
    check(paired.status === 200, "Visby: TV:n parkopplades före start");
    await vtv.waitForSelector(".tv.board", { timeout: 15000 });
    await vact({ type: "start" });

    await vphone.addInitScript((s) => {
      localStorage.setItem("vf-stora-session", JSON.stringify(s));
      localStorage.setItem("vf-stora-intro-seen", "1");
    }, { code: vcode, token: vtoken, slot: joined.json.slot, name: "Sven" });
    await vphone.goto(BASE + "/?kod=" + encodeURIComponent(vcode));

    const waitTvVideo = async (src, muted) => {
      await vtv.waitForFunction(({ src, muted }) => {
        const videos = [...document.querySelectorAll("video")];
        const v = videos.find((el) => el.getAttribute("src") === src && !el.paused && el.currentTime > 0);
        return Boolean(v && v.muted === muted);
      }, { src, muted }, { timeout: 15000 });
    };
    const intro = "/video/intros/visby-intro.mp4";
    const resolution = "/video/resolutions/visby-resolution.mp4";

    await waitTvVideo(intro, true);
    await vphone.getByTestId("tv-video-remote-intro").waitFor({ timeout: 15000 });
    check(await vphone.locator("video").count() === 0, "Visby: automatiskt intro startar inte i mobilen när TV är kopplad");
    check(await vtv.getByTestId("tv-video-unmute").isVisible(), "Låst TV spelar introt utan ljud och visar en knapp för att slå på ljudet");
    await vphone.getByTestId("tv-video-stop").click();
    await vphone.getByTestId("tv-video-remote-intro").waitFor({ state: "detached", timeout: 15000 });
    await vtv.getByTestId("tv-video-el").waitFor({ state: "detached", timeout: 15000 });
    check(true, "Mobilen stoppade introt på TV:n");

    // Lås upp TV:n via dess egen knapp under en ny uppspelning.
    await vphone.getByTestId("replay-intro-video-btn").click();
    await waitTvVideo(intro, true);
    // Knappen pulserar; dispatchEvent klickar utan att vänta på att animationen stannar.
    await vtv.getByTestId("tv-video-unmute").focus();
    await vtv.keyboard.press("Enter");
    await waitTvVideo(intro, false);
    check(true, "TV:ns ljudknapp låste upp ljudet under videon");
    await vphone.getByTestId("tv-video-stop").click();
    await vtv.getByTestId("tv-video-el").waitFor({ state: "detached", timeout: 15000 });

    await vphone.getByTestId("replay-intro-video-btn").click();
    await waitTvVideo(intro, false);
    await vphone.getByTestId("tv-video-remote-intro").waitFor({ timeout: 15000 });
    check((await vphone.getByTestId("tv-video-remote-intro").innerText()).includes("Spelas på TV:n"), "Mobilen visar att introt spelas på TV:n");
    check(await vphone.locator("video").count() === 0, "Visby-introt spelas automatiskt med ljud på TV:n och inte i mobilen");
    await shot(vphone, "08-visby-intro-mobil");
    await shot(vtv, "09-visby-intro-tv");

    const stateV = async () => (await api(BASE, "/api/state?code=" + encodeURIComponent(vcode) + "&token=" + encodeURIComponent(vtoken))).json.view;
    const beforeReplay = (await stateV()).tv.video.id;
    await vphone.getByTestId("tv-video-play").click();
    await vphone.waitForTimeout(300);
    check((await stateV()).tv.video.id === beforeReplay + 1, "Spela igen startar om introt på TV:n");
    await waitTvVideo(intro, false);

    const unauthorized = await api(BASE, "/api/tv/video", { pairingCode: vpair, token: "fel", id: beforeReplay + 1 });
    check(unauthorized.status === 404, "Fel TV-token kan inte avsluta videon");

    await vtv.getByTestId("tv-video-el").evaluate((el) => { el.playbackRate = 1; el.currentTime = Math.max(0, el.duration - 0.2); });
    await vphone.getByTestId("tv-video-remote-intro").waitFor({ state: "detached", timeout: 15000 });
    check((await stateV()).tv.video.playing === false, "När videon slutar på TV:n försvinner fjärrkontrollen i mobilen");

    const spoiler = await vact({ type: "tvVideo", kind: "resolution", playing: true });
    check(spoiler.status === 400, "Upplösningsvideon kan inte spelas innan fallet är avslutat");
    await vact({ type: "reveal" });
    await vact({ type: "setResolutionStep", step: 7 });
    const debriefRemote = vphone.getByTestId("tv-video-remote-resolution");
    await debriefRemote.waitFor({ timeout: 15000 });
    await debriefRemote.getByTestId("tv-video-play").click();
    await waitTvVideo(resolution, false);
    check(await vphone.locator("video").count() === 0 && (await debriefRemote.innerText()).includes("Spelas på TV:n"), "Genomgångens upplösningsvideo spelas med ljud på TV:n");
    await debriefRemote.getByTestId("tv-video-stop").click();
    await vtv.getByTestId("tv-resolution-video").waitFor({ state: "detached", timeout: 15000 });
    check(true, "Mobilen stoppade upplösningsvideon på TV:n");

    // Utan TV: lokala spelare i mobilen.
    const unpaired = await api(BASE, "/api/tv/unpair", { code: vcode, token: vtoken });
    check(unpaired.status === 200, "Visby: TV:n kopplades från");
    await vphone.locator('[data-testid="resolution-video"] video').waitFor({ timeout: 15000 });
    check(await debriefRemote.count() === 0, "Utan TV visar Genomgången upplösningsvideon i mobilen");

    // Introt utan TV: öppna en separat mobil i ett nytt aktivt rum.
    const second = await api(BASE, "/api/admin/codes", { caseId: "visby-ringmur", source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
    const pcode = second.json.codes[0].code;
    const pjoin = await api(BASE, "/api/join", { code: pcode, name: "Anna" });
    await api(BASE, "/api/action", { code: pcode, token: pjoin.json.token, action: { type: "start" } });
    const solo = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "visby-utan-tv");
    await solo.addInitScript((s) => {
      localStorage.setItem("vf-stora-session", JSON.stringify(s));
      localStorage.setItem("vf-stora-intro-seen", "1");
    }, { code: pcode, token: pjoin.json.token, slot: pjoin.json.slot, name: "Anna" });
    await solo.goto(BASE + "/?kod=" + encodeURIComponent(pcode));
    await solo.getByTestId("case-intro-video-skip").click({ timeout: 15000 });
    await solo.getByTestId("case-intro-video").waitFor({ state: "detached", timeout: 15000 });
    await solo.getByTestId("replay-intro-video-btn").click();
    await solo.waitForFunction((src) => {
      const v = document.querySelector("video");
      return Boolean(v && v.getAttribute("src") === src && !v.paused && !v.muted);
    }, intro, { timeout: 15000 });
    check(true, "Utan TV spelas introt med ljud i mobilen");
    await Promise.all([vtv.context().close(), vphone.context().close(), solo.context().close()]);
  }

  // 11. Funna dolda ledtrådar synkas live till TV:n och finns kvar efter återanslutning
  {
    const created = await api(BASE, "/api/admin/codes", { caseId: "visby-ringmur", source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
    const code = created.json.codes[0].code;
    const joined = (await api(BASE, "/api/join", { code, name: "Sven" })).json;
    const act = (action) => api(BASE, "/api/action", { code, token: joined.token, action });
    await act({ type: "start" });
    await act({ type: "ackBriefing" });
    const initView = (await api(BASE, "/api/state?code=" + encodeURIComponent(code) + "&token=" + encodeURIComponent(joined.token))).json.view;
    await act({ type: "markSeen", kind: "suspect", ids: initView.suspects.map((s) => s.id) });
    await act({ type: "setTvView", view: "tavla" });

    const tv = await newPage({ viewport: { width: 1280, height: 720 } }, "ledtrad-tv");
    await tv.addInitScript((code) => localStorage.setItem("stora-mysterier-intro-seen-" + code, "1"), code);
    await tv.goto(BASE + "/tv");
    await tv.locator(".pair-code").waitFor({ timeout: 15000 });
    const pairingCode = (await tv.locator(".pair-code").innerText()).trim();
    await api(BASE, "/api/tv/pair", { code, token: joined.token, pairingCode });
    await tv.waitForSelector(".corkboard", { timeout: 15000 });

    const phone = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "ledtrad-mobil");
    await phone.addInitScript((s) => {
      localStorage.setItem("vf-stora-session", JSON.stringify(s));
      localStorage.setItem("stora-mysterier-intro-seen-" + s.code, "1");
      localStorage.setItem("vf-stora-intro-seen", "1");
    }, { code, token: joined.token, slot: joined.slot, name: "Sven" });
    await phone.goto(BASE + "/?kod=" + encodeURIComponent(code));
    await phone.waitForSelector(".tabs", { timeout: 15000 });

    const state = async () => (await api(BASE, "/api/state?code=" + encodeURIComponent(code) + "&token=" + encodeURIComponent(joined.token))).json.view;
    let photo = (await state()).evidence.find((e) => e.photo?.hiddenClues?.length >= 2 && e.exhibit !== "receipt");
    check(Boolean(photo), "Visby: ett foto med dolda ledtrådar finns tillgängligt");
    const clues = photo.photo.hiddenClues;
    await act({ type: "focusEvidence", evidenceId: photo.id });
    await tv.locator(".photo-inspector.is-following img").waitFor({ timeout: 15000 });
    check(await tv.getByTestId("tv-photo-clues").count() === 0, "TV:n visar inga dolda ledtrådar innan de hittats");

    // Öppna fliken Bevis och rätt fotokort i mobilen
    await phone.getByTestId("tab-bevis").click();
    const card = phone.locator(".collapsible-title").filter({ hasText: photo.title }).first();
    await card.waitFor({ timeout: 15000 });
    const stage = phone.locator(".photo-stage").filter({ has: phone.locator('img[src="' + photo.photo.src + '"]') }).first();
    if (!(await stage.isVisible().catch(() => false))) await card.click();
    await stage.waitFor({ timeout: 15000 });

    const findOnPhone = async (clue) => {
      await stage.scrollIntoViewIfNeeded();
      await stage.locator("img").evaluate((img) => img.complete ? undefined : new Promise((r) => img.addEventListener("load", r, { once: true })));
      const point = await stage.evaluate((el, clue) => {
        const r = el.getBoundingClientRect();
        const img = el.querySelector("img");
        return { x: r.left + clue.x / 100 * img.offsetWidth, y: r.top + clue.y / 100 * img.offsetHeight };
      }, clue);
      await phone.mouse.click(point.x, point.y);
    };

    const verifyTv = async (count, scope = tv.locator("body")) => {
      await tv.waitForFunction((count) => document.querySelectorAll('[data-testid="tv-photo-clue-marker"]').length === count, count, { timeout: 15000 });
      const summary = scope.getByTestId("tv-photo-clues");
      await summary.waitFor({ timeout: 15000 });
      const text = await summary.innerText();
      const expected = count === 1 ? "1 dold ledtråd funnen" : count + " dolda ledtrådar funna";
      return text.includes(expected) && clues.slice(0, count).every((c) => text.includes(c.label)) && clues.slice(count).every((c) => !text.includes(c.label));
    };
    const markersAligned = () => tv.evaluate(() => {
      const img = document.querySelector(".tv-photo-clue-markers").parentElement.querySelector("img");
      // Korten är lätt vridna. Räta till dem tillfälligt så att mätningen blir exakt.
      const saved = [];
      for (let node = img.parentElement; node; node = node.parentElement) {
        const transform = getComputedStyle(node).transform;
        if (!transform || transform === "none") continue;
        const m = new DOMMatrix(transform);
        if (Math.abs(m.b) < 0.00001 && Math.abs(m.c) < 0.00001) continue;
        saved.push([node, node.getAttribute("style")]);
        const scale = Math.hypot(m.a, m.b);
        node.style.setProperty("transition", "none", "important");
        node.style.setProperty("transform", "matrix(" + scale + ",0,0," + scale + "," + m.e + "," + m.f + ")", "important");
      }
      try {
        const r = img.getBoundingClientRect();
        return [...document.querySelectorAll('[data-testid="tv-photo-clue-marker"]')].every((m) => {
          const b = m.getBoundingClientRect();
          const x = r.left + parseFloat(m.style.left) / 100 * r.width;
          const y = r.top + parseFloat(m.style.top) / 100 * r.height;
          return Math.abs((b.left + b.right) / 2 - x) < 2 && Math.abs((b.top + b.bottom) / 2 - y) < 2;
        });
      } finally {
        for (const [node, style] of saved) {
          if (style === null) node.removeAttribute("style");
          else node.setAttribute("style", style);
        }
      }
    });

    await findOnPhone(clues[0]);
    check(await verifyTv(1), "TV:n visar direkt räknaren och texten för en ledtråd som hittats i mobilen");
    await findOnPhone(clues[1]);
    check(await verifyTv(2), "TV:n uppdaterar räknaren och visar båda funna ledtrådarna");
    await tv.waitForTimeout(400);
    check(await markersAligned(), "TV:ns markeringar ligger på de funna platserna i bilden");
    const visible = await tv.getByTestId("tv-photo-clues").evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= window.innerHeight && r.left >= 0 && r.right <= window.innerWidth;
    });
    check(visible, "De funna ledtrådarna syns på TV-skärmen utan att skrolla");
    await shot(tv, "10-tv-funna-ledtrader");

    await act({ type: "photoView", evidenceId: photo.id, scale: 1.5, x: 0, y: 0 });
    await tv.waitForFunction(() => document.querySelector(".photo-inspector.is-following img")?.style.transform.includes("scale(1.5)"), null, { timeout: 15000 });
    await tv.waitForTimeout(500);
    check(await markersAligned(), "Markeringarna följer bildens zoom på TV:n");
    await act({ type: "photoView", evidenceId: photo.id, scale: 1, x: 0, y: 0 });

    await tv.reload();
    check(await verifyTv(2), "TV:n visar samma funna ledtrådar efter omladdning");

    await act({ type: "focusBoardCard", cardId: photo.id });
    await tv.getByTestId("cork-found-clues").waitFor({ timeout: 15000 });
    check(await verifyTv(2, tv.getByTestId("cork-found-clues")), "Inzoomat kort på TV-tavlan visar räknare, ledtrådstext och markeringar");
    await tv.waitForTimeout(1200);
    check(await markersAligned(), "Markeringarna på tavlans inzoomade kort stämmer med bilden");
    await shot(tv, "11-tv-tavla-funna-ledtrader");

    await act({ type: "setTvView", view: "tavla" });
    await tv.locator(".tv-board-thumbnail").first().waitFor({ timeout: 15000 });
    const boardCard = tv.locator('.cork-stage [data-board-id="' + photo.id + '"]');
    const boardText = await boardCard.innerText();
    check(boardText.includes("2 dolda ledtrådar funna") && boardText.includes(clues[0].label), "Tavlans översikt visar funna ledtrådar på fotokortet");
    await Promise.all([tv.context().close(), phone.context().close()]);
  }


  // 12. Runda A: svarsfältet töms när nästa etapp öppnas, foton visas helt och TV-video spelas i helskärm
  {
    const created = await api(BASE, "/api/admin/codes", { caseId: "visby-ringmur", source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
    const rcode = created.json.codes[0].code;
    const joined = await api(BASE, "/api/join", { code: rcode, name: "Sven" });
    const rtoken = joined.json.token;
    const ract = (action) => api(BASE, "/api/action", { code: rcode, token: rtoken, action });
    const rtv = await newPage({ viewport: { width: 1920, height: 1080 } }, "runda-a-tv");
    const rphone = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "runda-a-mobil");
    await rtv.goto(BASE + "/tv");
    await rtv.locator(".pair-code").waitFor({ timeout: 15000 });
    const rpair = (await rtv.locator(".pair-code").innerText()).trim();
    await api(BASE, "/api/tv/pair", { code: rcode, token: rtoken, pairingCode: rpair });
    await ract({ type: "start" });
    await rphone.addInitScript((s) => {
      localStorage.setItem("vf-stora-session", JSON.stringify(s));
      localStorage.setItem("vf-stora-intro-seen", "1");
    }, { code: rcode, token: rtoken, slot: joined.json.slot, name: "Sven" });
    await rphone.goto(BASE + "/?kod=" + encodeURIComponent(rcode));
    await rphone.waitForSelector(".tabs", { timeout: 15000 });
    for (const sel of ['[data-testid="case-intro-video-skip"]', '[data-testid="intro-skip-btn"]']) {
      const b = rphone.locator(sel).first();
      if (await b.count()) { await b.click().catch(() => {}); }
    }
    // Runda B punkt 5 & 8: guidat flöde steg för steg på mobil och TV
    await rphone.getByTestId("case-briefing-card").waitFor({ timeout: 15000 });
    await rtv.getByTestId("tv-case-briefing").waitFor({ timeout: 15000 });
    check(await rphone.getByTestId("tab-bevis").isDisabled() && await rphone.getByTestId("tab-stages").isDisabled(), "Flikar är låsta medan fallbeskrivningen visas");
    await rphone.getByTestId("briefing-continue-btn").click();
    await rphone.getByTestId("onboarding-hint").waitFor({ timeout: 15000 });
    check(await rphone.getByTestId("tab-forhor").isEnabled() && await rphone.getByTestId("tab-bevis").isDisabled(), "Efter fallbeskrivningen är bara Misstänkta upplåst");
    // Öppna alla personmappar i mobilen
    const suspectBtns = rphone.locator(".personmapp-collapsed-toggle");
    while (await suspectBtns.count() > 0) {
      await suspectBtns.first().click();
      await rphone.waitForTimeout(150);
    }
    await rphone.waitForFunction(() => !document.querySelector('[data-testid="tab-bevis"]')?.hasAttribute("disabled"), null, { timeout: 15000 });
    check(await rphone.getByTestId("tab-bevis").isEnabled() && await rphone.getByTestId("tab-stages").isDisabled(), "När alla personmappar öppnats låses Bevis upp medan Etapper förblir låst");
    const hasGlow = await rphone.getByTestId("tab-bevis").evaluate((el) => el.classList.contains("btn-unlock-glow"));
    check(hasGlow, "Nyligen upplåst Bevis-flik glöder tills den klickas");
    await rphone.getByTestId("tab-bevis").click();
    // Granska alla bevis i etapp 1 via Visa alla
    await rphone.getByTestId("toggle-all-evidence-btn").click();
    await rphone.waitForFunction(() => !document.querySelector('[data-testid="tab-stages"]')?.hasAttribute("disabled"), null, { timeout: 15000 });
    check(await rphone.getByTestId("tab-stages").isEnabled(), "När etapp 1-bevisen granskats låses Etapper & Lösning upp");
    await rphone.getByTestId("tab-stages").click();
    const answer = rphone.getByTestId("checkpoint-answer");
    await answer.waitFor({ timeout: 15000 });
    await answer.fill("21:14");
    await rphone.getByRole("button", { name: "Lämna in" }).click();
    // I etapp 2 ska svarsfältet vara dolt tills etapp 2-bevisen granskats (punkt 8)
    await rphone.getByTestId("stage-evidence-gate").waitFor({ timeout: 15000 });
    check((await rphone.getByTestId("stage-evidence-progress").innerText()).includes("av"), "Etapp 2 visar framstegstext tills alla etapp 2-bevis granskats");
    const s2State = (await api(BASE, "/api/state?code=" + encodeURIComponent(rcode) + "&token=" + encodeURIComponent(rtoken))).json.view;
    await ract({ type: "markSeen", kind: "evidence", ids: s2State.evidence.filter((e) => e.stage === 2).map((e) => e.id) });
    await rphone.waitForFunction(() => {
      const input = document.querySelector('[data-testid="checkpoint-answer"]');
      return input && input.value === "";
    }, null, { timeout: 15000 });
    check(await answer.inputValue() === "", "Svarsfältet är tomt när etapp 2 öppnas efter granskning");

    const state = await api(BASE, "/api/state?code=" + encodeURIComponent(rcode) + "&token=" + encodeURIComponent(rtoken));
    const early = (state.json.view?.evidence ?? []).filter((e) => e.stage > 2 && e.stage < 9);
    check(early.length === 0, "Visby etapp 2 visar inga kort från senare etapper");

    await rphone.locator(".tabs button").filter({ hasText: "Bevis" }).first().click().catch(() => {});
    if (await rphone.locator(".photo-stage img").count() === 0) {
      const headers = rphone.locator(".collapsible-header-btn");
      const n = await headers.count();
      for (let i = 0; i < n; i++) {
        await headers.nth(i).click().catch(() => {});
        if (await rphone.locator(".photo-stage img").count()) break;
      }
    }
    if (await rphone.locator(".photo-stage img").count()) {
      const prompt = await rphone.getByTestId("photo-clue-callout").first().innerText().catch(() => "");
      check(prompt.includes("Granska bilden noga"), "Fotot visar den allmänna instruktionen");
      const tvBtn = rphone.locator(".photo-tools").getByRole("button", { name: /Visa på TV/ });
      check(await tvBtn.count() > 0, "Visa på TV:n ligger i verktygsraden ovanför fotot");
    } else {
      check(false, "Hittade inget brottsplatsfoto i Visby");
    }

    const photoId = (state.json.view?.evidence ?? []).find((e) => e.photo)?.id;
    if (photoId) await ract({ type: "focusEvidence", evidenceId: photoId });
    const measure = async (page) => page.evaluate(() => {
      const img = document.querySelector(".photo-stage img");
      if (!img) return null;
      const r = img.getBoundingClientRect();
      const natural = img.naturalWidth / img.naturalHeight;
      return { ratio: r.width / r.height, natural, fit: getComputedStyle(img).objectFit };
    });
    for (const vp of [{ width: 1920, height: 1080 }, { width: 3840, height: 2160 }]) {
      await rtv.setViewportSize(vp);
      await rtv.waitForTimeout(800);
      const tvM = await measure(rtv);
      const phM = await measure(rphone);
      const ok = tvM && phM && Math.abs(tvM.ratio - tvM.natural) < 0.03 && Math.abs(phM.ratio - phM.natural) < 0.03 && tvM.fit === "contain" && phM.fit === "contain";
      check(Boolean(ok), "Foto " + vp.width + "x" + vp.height + ": TV och mobil visar hela bilden i samma proportion " + JSON.stringify({ tvM, phM }));
      await shot(rtv, "runda-a-tv-" + vp.width);
    }

    await ract({ type: "tvVideo", kind: "intro", playing: true });
    const overlay = rtv.getByTestId("case-intro-video");
    await overlay.waitFor({ timeout: 15000 });
    const box = await overlay.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const v = el.querySelector("video");
      return { w: r.width, h: r.height, fit: v ? getComputedStyle(v).objectFit : "", pos: getComputedStyle(el).position, parent: el.parentElement?.tagName };
    });
    const vp = rtv.viewportSize();
    check(box.pos === "fixed" && box.parent === "BODY" && Math.abs(box.w - vp.width) < 2 && Math.abs(box.h - vp.height) < 2 && box.fit === "contain", "TV-introt spelas i helskärm " + JSON.stringify(box));
    await shot(rtv, "runda-a-tv-video");
    const stopped = await ract({ type: "tvVideo", kind: "intro", playing: false });
    await overlay.waitFor({ state: "detached", timeout: 15000 }).catch(() => {});
    check(await overlay.count() === 0, "Helskärmsöverlägget stängs när mobilen stoppar klippet (" + stopped.status + ")");
    await Promise.all([rtv.context().close(), rphone.context().close()]);
  }

  // 12. Runda B del 2: Lyckad förenklad konfrontation i alla publicerade fall + smakprovet mot körande Worker
  {
    const LIVE_CONFRONT_CASES = [
      { caseId: "grisslehamn-pilot", suspectId: "mats", evidenceId: "tidtabell", stages: [] },
      { caseId: "siljan-langbryggan", suspectId: "astrid", evidenceId: "passerlogg-bathus", stages: [["etapp-1", "21:38"]] },
      { caseId: "visby-ringmur", suspectId: "clara", evidenceId: "passerlogg-kallare", stages: [["etapp-1", "21:14"]] },
      { caseId: "smakprov-vaxholm", suspectId: "astrid", evidenceId: "ev-07", stages: [] },
    ];
    for (const tc of LIVE_CONFRONT_CASES) {
      let cCode;
      if (tc.caseId === "smakprov-vaxholm") {
        const d = await api(BASE, "/api/demo/start", {});
        cCode = d.json?.roomCode ?? d.json?.code;
      } else {
        const c = await api(BASE, "/api/admin/codes", { caseId: tc.caseId, source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
        cCode = c.json?.codes?.[0]?.code;
      }
      if (!cCode) { check(false, "Kunde skapa testkod för " + tc.caseId); continue; }
      const j = await api(BASE, "/api/join", { code: cCode, name: "KonfrontTest" });
      const cTok = j.json?.token;
      await api(BASE, "/api/action", { code: cCode, token: cTok, action: { type: "start" } });
      for (const [stageId, answer] of tc.stages) {
        const cst = await api(BASE, `/api/state?code=${cCode}&token=${cTok}`);
        await api(BASE, "/api/action", { code: cCode, token: cTok, action: { type: "markSeen", kind: "evidence", ids: (cst.json?.view?.evidence ?? []).map((e) => e.id) } });
        await api(BASE, "/api/action", { code: cCode, token: cTok, action: { type: "solveCheckpoint", stageId, answer } });
      }
      const r = await api(BASE, "/api/action", {
        code: cCode,
        token: cTok,
        action: { type: "confront", suspectId: tc.suspectId, evidenceIds: [tc.evidenceId] },
      });
      check(r.status === 200 && Boolean(r.json?.view?.lastInterrogation?.ok), "Konfrontation lyckades i " + tc.caseId + " (" + tc.suspectId + " + " + tc.evidenceId + ")");
    }
  }

  // Runda C del 2: fjärrstyrning av alla TV-vyer från mobilen
  {
    const created = await api(BASE, "/api/admin/codes", { caseId: "visby-ringmur", source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
    const rcode = created.json.codes[0].code;
    const joined = (await api(BASE, "/api/join", { code: rcode, name: "Sven" })).json;
    const rtoken = joined.token;
    const ract = (action) => api(BASE, "/api/action", { code: rcode, token: rtoken, action });
    const state = async () => (await api(BASE, "/api/state?code=" + encodeURIComponent(rcode) + "&token=" + encodeURIComponent(rtoken))).json.view;

    const rtv = await newPage({ viewport: { width: 1280, height: 720 } }, "runda-c-tv");
    const rphone = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "runda-c-mobil");
    await rtv.goto(BASE + "/tv");
    await rtv.locator(".pair-code").waitFor({ timeout: 15000 });
    const pair = (await rtv.locator(".pair-code").innerText()).trim();
    const paired = await api(BASE, "/api/tv/pair", { code: rcode, token: rtoken, pairingCode: pair });
    check(paired.status === 200, "Runda C: TV parkopplad");
    await ract({ type: "start" });

    await rphone.addInitScript((s) => {
      localStorage.setItem("vf-stora-session", JSON.stringify(s));
      localStorage.setItem("vf-stora-intro-seen", "1");
      localStorage.setItem("stora-mysterier-intro-seen-" + s.code, "1");
    }, { code: rcode, token: rtoken, slot: joined.slot, name: "Sven" });
    await rphone.goto(BASE + "/?kod=" + encodeURIComponent(rcode));

    // Fallbeskrivningen visas på TV:n direkt efter start.
    await rphone.waitForSelector('[data-testid="tv-remote-panel"][data-tv-mode="briefing"]', { timeout: 20000 });
    check(true, "Fallbeskrivningen ger mobilen en fjärrpanel");
    await rphone.getByTestId("tv-remote-scroll").locator("button").nth(2).click();
    await rphone.waitForTimeout(400);
    let v = await state();
    check((v.tv.remote?.scroll?.briefing ?? 0) > 0, "Fallbeskrivning: skroll från mobilen synkas (" + v.tv.remote?.scroll?.briefing + ")");

    await ract({ type: "ackBriefing" });
    // Öppna alla personmappar så att TV-vyerna låses upp.
    v = await state();
    for (const sp of v.suspects) await ract({ type: "markSeen", kind: "suspect", id: sp.id });
    for (const ev of v.evidence.filter((e) => e.stage === 1)) await ract({ type: "markSeen", kind: "evidence", id: ev.id });
    await ract({ type: "audio", clipId: "stage-intro:1", playing: false, offsetMs: 0 });
    await rphone.getByTestId("tv-view-btn-karta").click();
    await rphone.waitForTimeout(800);
    await rphone.waitForSelector('[data-testid="tv-remote-panel"][data-tv-mode="karta"]', { timeout: 15000 });
    check(true, "Områdeskartan ger mobilen en fjärrpanel");
    await rphone.getByTestId("tv-remote-map-zoom-in").click();
    await rtv.waitForSelector('[data-testid="tv-map-viewport"][data-scale="1.25"]', { timeout: 15000 });
    check(true, "Kartans zoom från mobilen syns på TV:n");
    await rphone.getByTestId("tv-remote-clock-zoom-in").click();
    await rtv.waitForSelector('[data-testid="tv-clock-viewport"][data-scale="1.25"]', { timeout: 15000 });
    check(true, "Klocklinjens zoom från mobilen syns på TV:n");
    const locPick = rphone.locator('[data-testid="tv-remote-pick-location"]').first();
    if (await locPick.count()) {
      await locPick.click();
      await rphone.waitForTimeout(500);
      v = await state();
      check(Boolean(v.tv.remote?.highlightLocationId), "Vald plats markeras på TV-kartan");
    }

    await rphone.getByTestId("tv-view-btn-misstankta").click();
    await rphone.waitForSelector('[data-testid="tv-remote-panel"][data-tv-mode="misstankta"]', { timeout: 15000 });
    await rphone.getByTestId("tv-remote-next-suspect").click();
    await rtv.waitForSelector('[data-highlighted="true"]', { timeout: 15000 });
    check(true, "Nästa misstänkt markeras på TV:n");

    await rphone.getByTestId("tv-view-btn-tidslinje").click();
    await rphone.waitForSelector('[data-testid="tv-remote-panel"][data-tv-mode="tidslinje"]', { timeout: 15000 });
    check(await rphone.getByTestId("tv-remote-scroll").count() === 1, "Tidslinjen har skrollreglage i fjärrpanelen");

    // Skrollreglaget för TV visas bara på kortet som faktiskt visas på TV:n.
    const unlocked = (await state()).evidence;
    if (unlocked.length > 0) {
      await ract({ type: "focusEvidence", evidenceId: unlocked[0].id });
      await rphone.waitForSelector('[data-testid="tv-remote-panel"][data-tv-mode="bevis"]', { timeout: 15000 });
      check(true, "Bevisvyn ger mobilen en fjärrpanel");
    }
    await rphone.getByRole("button", { name: /Aktmapp|Bevis/ }).first().click().catch(() => {});
    await rphone.waitForTimeout(600);
    const scrollControls = await rphone.locator('[data-testid="tv-scroll-controls"]').count();
    check(scrollControls <= 1, "TV-skrollreglaget visas bara på kortet som visas på TV:n (" + scrollControls + ")");

    await rphone.getByTestId("tv-remote-back").click();
    await rphone.waitForTimeout(500);
    v = await state();
    check(v.tv.view !== "bevis", "Tillbaka lämnar bevisvyn (" + v.tv.view + ")");

    await ract({ type: "playStageIntro", stageNumber: 1 });
    await rphone.waitForSelector('[data-testid="tv-remote-panel"][data-tv-mode="intro"]', { timeout: 15000 });
    check(true, "Etappintron ger mobilen en fjärrpanel");

    await Promise.all([rtv.context().close(), rphone.context().close()]);
  }

  check(pageErrors.length === 0, `Inga JS-fel i webbläsaren (${pageErrors.length})` + (pageErrors.length ? ": " + pageErrors.join(" | ") : ""));
} catch (err) {
  failures.push(String(err?.message ?? err));
  console.error("  [FEL]  " + (err?.stack ?? err));
} finally {
  await cleanup();
}

console.log(`\nE2E klart: ${passed} godkända, ${failures.length} misslyckade.`);
process.exit(failures.length ? 1 : 0);
