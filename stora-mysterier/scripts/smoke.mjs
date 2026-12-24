#!/usr/bin/env node
// Röktest för Stora Mysterier. Endast läsande GET-anrop – ändrar aldrig något.
//
//   npm run test:smoke -- http://127.0.0.1:43123
//   BASE_URL=https://stora-mysterier.svenjanson.workers.dev npm run test:smoke
//   npm run test:smoke -- <baseUrl> --check-site https://veckansfall.se/
//
// Avslutskod 0 = alla kontroller godkända, 1 = minst en misslyckades.

const args = process.argv.slice(2);
let baseUrl = process.env.BASE_URL || "";
let checkSite = "";
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--check-site") checkSite = args[++i] ?? "";
  else if (a.startsWith("--check-site=")) checkSite = a.slice("--check-site=".length);
  else if (!a.startsWith("--") && !baseUrl) baseUrl = a;
}
if (!baseUrl) baseUrl = "http://127.0.0.1:43123";
baseUrl = baseUrl.replace(/\/+$/, "");

let passed = 0;
let failed = 0;
function ok(cond, msg, detail = "") {
  if (cond) {
    passed++;
    console.log("  [OK]   " + msg);
  } else {
    failed++;
    console.log("  [FEL]  " + msg + (detail ? " -> " + detail : ""));
  }
}

async function get(url, headers = {}) {
  try {
    const res = await fetch(url, { headers, redirect: "follow", signal: AbortSignal.timeout(20000) });
    return res;
  } catch (err) {
    return { status: 0, headers: new Headers(), error: String(err?.message ?? err), text: async () => "", arrayBuffer: async () => new ArrayBuffer(0) };
  }
}
const ct = (res) => (res.headers.get("content-type") || "").toLowerCase();

console.log("Röktest mot " + baseUrl);

// Sidor
for (const path of ["/", "/tv", "/admin"]) {
  const res = await get(baseUrl + path);
  ok(res.status === 200 && ct(res).includes("text/html"), `GET ${path} -> 200 text/html`, `${res.status} ${ct(res)} ${res.error ?? ""}`);
}

// Publicerade fall som JSON
{
  const res = await get(baseUrl + "/api/cases");
  let json = null;
  try { json = JSON.parse(await res.text()); } catch {}
  const cases = Array.isArray(json?.cases) ? json.cases : [];
  const published = cases.filter((c) => c && typeof c.id === "string" && (c.status === undefined || c.status === "published"));
  ok(
    res.status === 200 && ct(res).includes("application/json") && published.length > 0,
    "GET /api/cases -> 200 JSON med publicerade fall",
    `${res.status} ${ct(res)} fall=${cases.length}`,
  );
  if (published.length) console.log("         Fall: " + published.map((c) => c.id).join(", "));
}

// Ljudfiler
const audioFiles = [
  "/audio/grisslehamn-upplosning.mp3",
  "/audio/reports/brottsplats.mp3",
  "/audio/reports/rattslakare.mp3",
  "/audio/testimonies/henrik.mp3",
  "/audio/rostbrevlada-bryggan.wav",
];
for (const path of audioFiles) {
  const res = await get(baseUrl + path);
  const size = (await res.arrayBuffer()).byteLength;
  ok(res.status === 200 && ct(res).startsWith("audio/") && size > 0, `GET ${path} -> 200 ${ct(res) || "?"} (${size} byte)`, `${res.status} ${ct(res)}`);
}
{
  const res = await get(baseUrl + "/audio/grisslehamn-upplosning.mp3", { Range: "bytes=0-1023" });
  const size = (await res.arrayBuffer()).byteLength;
  ok(
    res.status === 206 && size === 1024 && /^bytes 0-1023\//.test(res.headers.get("content-range") || ""),
    "GET /audio/grisslehamn-upplosning.mp3 med Range: bytes=0-1023 -> 206 Partial Content",
    `${res.status} ${size} byte content-range=${res.headers.get("content-range")}`,
  );
}

// JS/CSS som refereras i index.html och tv.html
const JS_TYPES = ["application/javascript", "text/javascript", "application/x-javascript"];
const refs = new Map();
for (const page of ["/", "/tv"]) {
  const res = await get(baseUrl + page);
  const html = await res.text();
  for (const m of html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)=["']([^"']+)["'][^>]*>/gi)) {
    const href = m[1];
    if (/\.(m?js|css)(\?|$)/i.test(href)) refs.set(new URL(href, baseUrl + page).href, /\.css(\?|$)/i.test(href) ? "css" : "js");
  }
}
ok(refs.size > 0, `Hittade ${refs.size} JS/CSS-referenser i index.html och tv.html`);
for (const [url, kind] of refs) {
  const res = await get(url);
  const type = ct(res);
  const good = res.status === 200 && (kind === "css" ? type.includes("text/css") : JS_TYPES.some((t) => type.includes(t)));
  ok(good, `GET ${new URL(url).pathname} -> 200 ${type || "?"}`, `${res.status} ${type}`);
}

// Valfri extra kontroll av en annan sajt (t.ex. veckansfall.se efter deploy)
if (checkSite) {
  const res = await get(checkSite);
  ok(res.status === 200 && ct(res).includes("text/html"), `Extra kontroll: GET ${checkSite} -> 200 text/html`, `${res.status} ${ct(res)} ${res.error ?? ""}`);
}

console.log(`\nRöktest klart: ${passed} godkända, ${failed} misslyckade.`);
process.exit(failed ? 1 : 0);
