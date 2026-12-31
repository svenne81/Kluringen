// Automatisk kontrastkontroll (WCAG AA): 4,5:1 för vanlig text, 3:1 för stor text
// (>= 24 px, eller >= 18,66 px fet) och för märken (.badge / [class*=badge]).
// Går igenom alla flikar på mobilen och TV-vyn, inklusive åtalseetappen med
// regelrutan, Obligatorisk-märken och inaktiverade select-fält.
// Körs mot lokal server: BASE=http://127.0.0.1:43277 node scripts/contrast-check.mjs
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
const BASE = process.env.BASE || "http://127.0.0.1:43277";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "local-e2e-admin";
const CASES = (process.env.ONLY_CASE ? [process.env.ONLY_CASE] : ["smakprov-vaxholm", "grisslehamn-pilot", "visby-ringmur"]);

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

const SCAN = () => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) return false;
      if (n.tagName === "DETAILS" && !n.open && !n.querySelector("summary")?.contains(el)) return false;
    }
    if (el.closest(".sr-only, [aria-hidden='true']")) return false;
    // Skymd av ett överlägg (t.ex. introfilmen)?
    const cx = Math.min(Math.max(r.left + r.width / 2, 0), innerWidth - 1);
    const cy = Math.min(Math.max(r.top + r.height / 2, 0), innerHeight - 1);
    if (r.bottom > 0 && r.top < innerHeight) {
      const top = document.elementFromPoint(cx, cy);
      if (top && top !== el && !el.contains(top) && !top.contains(el)) return false;
    }
    return true;
  };
  const out = [];
  let idx = 0;
  document.querySelectorAll("body *").forEach((el) => {
    if (el.tagName === "INPUT" && ["range", "checkbox", "radio", "color", "hidden"].includes(el.type)) return;
    if (!visible(el)) return;
    let text = "";
    let placeholder = false;
    if (el.tagName === "SELECT") text = el.selectedOptions[0]?.text || "";
    else if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") { text = el.value || el.placeholder || ""; placeholder = !el.value && Boolean(el.placeholder); }
    else if (el.namespaceURI === "http://www.w3.org/2000/svg") {
      if (el.tagName === "text" || el.tagName === "tspan") text = (el.textContent || "").trim();
    } else text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(" ").trim();
    if (!text) return;
    const cs = getComputedStyle(el);
    let fg = el.namespaceURI === "http://www.w3.org/2000/svg" ? parse(cs.fill) : parse(cs.color);
    if (!fg) return;
    if (placeholder) { const pc = parse(getComputedStyle(el, "::placeholder").color); if (pc) fg = pc; }
    let opacity = 1;
    for (let n = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
    const size = parseFloat(cs.fontSize);
    const bold = Number(cs.fontWeight) >= 700;
    const badge = Boolean(el.closest("[class*='badge'], [class*='stamp']"));
    const large = size >= 24 || (bold && size >= 18.66);
    const min = badge || large ? 3 : 4.5;
    // Provpunkt: i elementets vänstra innerkant (utfyllnad), där det normalt inte står text.
    const r = el.getBoundingClientRect();
    const padL = parseFloat(cs.paddingLeft) || 0;
    const bl = parseFloat(cs.borderLeftWidth) || 0;
    let px = r.left + bl + Math.max(1, Math.min(padL / 2, 4));
    let py = r.top + r.height / 2;
    if (el.namespaceURI === "http://www.w3.org/2000/svg") { px = r.left - 3; py = r.top + r.height / 2; }
    const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + r.width * 0.3, r.top + r.height / 2], [r.left + r.width * 0.7, r.top + r.height / 2]];
    const id = "cc" + (idx++);
    el.setAttribute("data-cc", id);
    out.push({ id, el: el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.split(" ").slice(0, 2).join(".") : (el.getAttribute("class") || "")), text: text.slice(0, 50), fg: [fg.r, fg.g, fg.b, fg.a * opacity], min, pts: pts.map(([x, y]) => [x + scrollX, y + scrollY]), disabled: Boolean(el.disabled) });
  });
  return out;
};

const failures = [];
let checks = 0;
const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
let shotNo = 0;
async function scan(page, label) {
  await page.waitForTimeout(250);
  const items = await page.evaluate(SCAN);
  if (!items.length) return;
  const style = await page.addStyleTag({ content: "[data-cc], [data-cc] * { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; fill: transparent !important; } [data-cc]::placeholder { color: transparent !important; }" });
  const file = `/tmp/vec57-cc-${process.pid}-${shotNo++}.png`;
  await page.screenshot({ path: file, fullPage: true });
  await style.evaluate((el) => el.remove());
  await page.evaluate(() => document.querySelectorAll("[data-cc]").forEach((e) => e.removeAttribute("data-cc")));
  const pts = items.flatMap((i) => i.pts.map(([x, y]) => [Math.round(x), Math.round(y)]));
  const py = spawnSync("python3", ["-c", "import sys,json\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert('RGB')\npts=json.loads(sys.argv[2])\nw,h=im.size\nprint(json.dumps([list(im.getpixel((min(max(x,0),w-1), min(max(y,0),h-1)))) for x,y in pts]))", file, JSON.stringify(pts)], { encoding: "utf8" });
  if (py.status !== 0) throw new Error("pixel sampling failed: " + py.stderr);
  const bgs = JSON.parse(py.stdout);
  checks++;
  const seen = new Set();
  let offset = 0;
  items.forEach((it, i) => {
    const mine = bgs.slice(offset, offset + it.pts.length);
    offset += it.pts.length;
    // Bakgrunden är den ljusaste/vanligaste provpunkten; välj den punkt som ger medianluminans.
    const sorted = [...mine].sort((a, b) => lum(a) - lum(b));
    const bg = sorted[Math.floor(sorted.length / 2)];
    const a = it.fg[3];
    const fg = [0, 1, 2].map((k) => it.fg[k] * a + bg[k] * (1 - a));
    const cr = ratio(fg, bg);
    if (cr < it.min - 0.05) {
      const k = it.el + "|" + it.text;
      if (seen.has(k)) return;
      seen.add(k);
      failures.push(`${label}: ${it.el} "${it.text}" ${Math.round(cr * 100) / 100}:1 < ${it.min}${it.disabled ? " (inaktiv)" : ""}`);
    }
  });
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

async function runCase(browser, caseId, locale) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const tvCtx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const tv = await tvCtx.newPage();
  const label = `${caseId} ${locale}`;
  try {
    let code;
    if (caseId === "smakprov-vaxholm") code = (await api("/api/demo/start", { locale })).json.roomCode;
    else {
      const c = await api("/api/admin/codes", { caseId, source: "test", count: 1 }, { Authorization: "Bearer " + ADMIN_TOKEN });
      code = c.json.codes?.[0]?.code;
    }
    const j = await api("/api/join", { code, name: "Sven", locale });
    const token = j.json.token;
    const act = (action) => api("/api/action", { code, token, action });
    await act({ type: "start" });
    await tv.goto(BASE + "/tv");
    await tv.waitForTimeout(1200);
    const pairingCode = (await tv.locator(".pair-code").innerText()).trim();
    await api("/api/tv/pair", { code, token, pairingCode });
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
    await scan(page, label + " mobil fallbeskrivning");
    await scan(tv, label + " tv start");
    const bc = page.getByTestId("briefing-continue-btn");
    if (await bc.count()) { await bc.click(); await page.waitForTimeout(700); }
    await skipOverlays(page);
    const state = async () => { const s = await fetch(`${BASE}/api/state?code=${code}&token=${token}`).then((r) => r.json()); return s.view ?? s; };
    let v = await state();
    await act({ type: "markSeen", kind: "suspect", ids: v.suspects.map((s) => s.id) });
    await act({ type: "markSeen", kind: "evidence", ids: v.evidence.map((e) => e.id) });
    await act({ type: "markSeen", kind: "testimony", ids: v.testimonies.map((e) => e.id) });
    await page.waitForTimeout(1200);
    const tabs = page.locator(".tabs button");
    const n = await tabs.count();
    for (let i = 0; i < n; i++) {
      const t = tabs.nth(i);
      if (await t.isDisabled().catch(() => false)) continue;
      await t.click().catch(() => {});
      await page.waitForTimeout(400);
      // fäll ut hopfällda kort
      const expand = page.getByRole("button", { name: /Fäll ut alla|Expand all/ });
      for (let k = 0; k < (await expand.count()); k++) await expand.nth(k).click().catch(() => {});
      await scan(page, `${label} mobil flik ${i} etapp 1`);
    }
    await scan(tv, label + " tv etapp 1");

    // Lös avdragsetapperna via API tills åtalseetappen är öppen.
    const { answersFor } = globalThis.__answers;
    for (let guard = 0; guard < 8; guard++) {
      v = await state();
      const open = v.stages.find((s) => s.open);
      if (!open || open.kind !== "deduction") break;
      await act({ type: "markSeen", kind: "evidence", ids: v.evidence.map((e) => e.id) });
      const ans = answersFor(caseId, open.id);
      const r = await act({ type: "solveCheckpoint", stageId: open.id, answer: ans });
      if (r.status !== 200) { failures.push(`${label}: kunde inte lösa ${open.id}: ${JSON.stringify(r.json)}`); break; }
      const after = await state();
      if (after.stages.find((s) => s.id === open.id)?.open) { failures.push(`${label}: svaret "${ans}" löste inte ${open.id}`); break; }
    }
    await page.waitForTimeout(1200);
    v = await state();
    await act({ type: "markSeen", kind: "evidence", ids: v.evidence.map((e) => e.id) });
    const etapp = tabs.filter({ hasText: /Etapp|Stage/ }).first();
    if (await etapp.count()) { await etapp.click(); await page.waitForTimeout(600); }
    const rules = await page.getByTestId("atal-rules").count();
    if (!rules) failures.push(`${label}: åtelseetappens regelruta hittades inte`);
    await scan(page, label + " mobil åtal");
    await scan(tv, label + " tv åtal");
    for (let i = 0; i < n; i++) {
      const t = tabs.nth(i);
      if (await t.isDisabled().catch(() => false)) continue;
      await t.click().catch(() => {});
      await page.waitForTimeout(400);
      await scan(page, `${label} mobil flik ${i} åtal`);
    }
  } catch (err) {
    failures.push(`${label}: ${err.message}`);
  } finally {
    await ctx.close();
    await tvCtx.close();
  }
}

// Rätta svar per etapp läses ur källfilerna.
import { readFileSync, readdirSync } from "node:fs";
const dir = new URL("../src/cases/", import.meta.url);
const src = readdirSync(dir).filter((f) => f.endsWith(".ts")).map((f) => readFileSync(new URL(f, dir), "utf8")).join("\n");
function answersFor(caseId, stageId) {
  const idIdx = src.indexOf(`id: "${caseId}"`);
  const re = new RegExp(`id: "${stageId}",\\s*\\n\\s*number:[\\s\\S]*?answers:\\s*\\[\\s*"([^"]+)"`);
  const m = src.slice(Math.max(0, idIdx)).match(re);
  return m ? m[1] : "";
}
globalThis.__answers = { answersFor };

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({ executablePath: chromePath() });
for (const c of CASES) for (const locale of ["sv", "en"]) { await runCase(browser, c, locale); process.stdout.write("."); }
await browser.close();
console.log(`\n${checks} vyer kontrollerade, ${failures.length} kontrastfel`);
for (const f of failures) console.log("FEL " + f);
process.exit(failures.length ? 1 : 0);
