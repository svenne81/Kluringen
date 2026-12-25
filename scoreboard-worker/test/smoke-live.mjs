import { randomUUID, randomBytes } from "node:crypto";
const base = "https://api.veckansfall.se";
const playerId = randomUUID();
const editToken = randomBytes(32).toString("hex");
const wrongToken = randomBytes(32).toString("hex");
const stats = { totalSolvedDays: 3, currentDayStreak: 2, bestDayStreak: 3, currentWeekStreak: 0, bestWeekStreak: 0, firstTryNoHintCount: 2 };
async function req(method, path, body) {
  const r = await fetch(base + path, { method, headers: body ? { "Content-Type": "application/json", Origin: "https://veckansfall.se" } : { Origin: "https://veckansfall.se" }, body: body ? JSON.stringify(body) : undefined });
  let j = null; try { j = await r.json(); } catch {}
  return { status: r.status, body: j };
}
const log = (name, r) => console.log(name, "->", r.status, JSON.stringify(r.body));

log("1 profant smeknamn", await req("POST", "/api/scoreboard/sync", { playerId, editToken, nickname: "Jävla fitta", stats }));
log("2 omöjlig rakettid 100 ms", await req("POST", "/api/scoreboard/sync", { playerId, editToken, nickname: "Provdeckare", stats, rocket: { weekId: "v1", weekendMs: 100, noHints: true } }));
log("3 giltig spelare + rakettid", await req("POST", "/api/scoreboard/sync", { playerId, editToken, nickname: "Provdeckare", stats, rocket: { weekId: "v1", weekendMs: 754000, noHints: true } }));
const sb = await req("GET", "/api/scoreboard?playerId=" + playerId);
log("4 GET scoreboard", sb);
console.log("   syns testspelaren?", JSON.stringify({ rocket: sb.body.rocket, streak: sb.body.streak.entries.map(e => e.nickname), me: sb.body.me }));
log("5 andra inskick samma vecka (ska behålla första)", await req("POST", "/api/scoreboard/sync", { playerId, editToken, nickname: "Provdeckare", stats, rocket: { weekId: "v1", weekendMs: 20000, noHints: true } }));
const sb1b = await req("GET", "/api/scoreboard");
console.log("   rakettid efter andra försök:", sb1b.body.rocket.entries.map(e => e.weekendMs));
log("6 fel editToken vid sync", await req("POST", "/api/scoreboard/sync", { playerId, editToken: wrongToken, nickname: "Kapad", stats }));
log("7 fel editToken vid DELETE", await req("DELETE", "/api/scoreboard/me", { playerId, editToken: wrongToken }));
const sb2 = await req("GET", "/api/scoreboard");
console.log("   kvar efter fel token:", sb2.body.playerCount, sb2.body.streak.entries.map(e => e.nickname));
log("8 DELETE med rätt editToken", await req("DELETE", "/api/scoreboard/me", { playerId, editToken }));
const sb3 = await req("GET", "/api/scoreboard");
log("9 GET scoreboard efter städning", sb3);
const h = await req("GET", "/api/health");
log("10 health", h);
