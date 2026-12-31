import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { listCases, requireCase } from "../src/cases/registry";
import { resolutionVideoCandidates, introVideoCandidates } from "../src/game/resolution";

const root = process.cwd();
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
const phone = () => read("src/components/PhoneApp.tsx");
const tv = () => read("src/components/TvApp.tsx");
const css = () => read("src/app/globals.css");

test("regression: labbknapparna är borttagna och labbsvar märks SKICKAT TILL LABB", () => {
  assert.doesNotMatch(read("src/components/EvidenceDocument.tsx"), /evidence\.requestLab/);
  assert.match(read("src/i18n/sv.ts"), /"evidence\.labBadge": "SKICKAT TILL LABB"/);
  assert.match(phone(), /evidence\.labBadge/);
});

test("regression: falskt anslutningsfel visas först efter 3 misslyckade hämtningar eller offline", () => {
  assert.match(phone(), /failures >= 3 \|\| \(typeof navigator !== "undefined" && navigator\.onLine === false\)/);
});

test("regression: 'Visa på TV:n' finns på beviskorten", () => {
  assert.match(phone(), /evidence\.showOnTv/);
});

test("regression: genomgången visar 'Granskat material · N'", () => {
  assert.match(read("src/components/DebriefPanel.tsx"), /Granskat material"\} <small>· \{debrief\.found\.length\}/);
});

test("regression: upplösningsklipp och introklipp finns för alla 13 fall", () => {
  const ids = listCases().map((c) => c.id);
  assert.ok(ids.length >= 13);
  for (const id of ids) {
    const m = requireCase(id);
    assert.ok(resolutionVideoCandidates(m).some((u) => fs.existsSync(path.join(root, "public", u))), "upplösningsklipp saknas för " + id);
    assert.ok(introVideoCandidates(m).some((u) => fs.existsSync(path.join(root, "public", u))), "introklipp saknas för " + id);
  }
});

test("regression A: fallbeskrivningens uppläsningsknapp speglar verkligt läge och startar inte före intron", () => {
  const src = phone();
  assert.match(src, /if \(!showBriefing \|\| !view\?\.code \|\| introDecisionPending\) return;/);
  assert.match(src, /onPlay=\{\(\) => setBriefingLocalPlaying\(true\)\}/);
  assert.match(src, /onPause=\{\(\) => setBriefingLocalPlaying\(false\)\}/);
  assert.match(src, /if \(!showBriefing\) setBriefingLocalPlaying\(false\);/);
});

test("regression B: konfrontationen visas under personmapparna och först när alla mappar är granskade", () => {
  const src = phone();
  const confront = src.indexOf('data-testid="confront-card"');
  const dossier = src.indexOf("<SuspectDossier");
  assert.ok(dossier > 0 && confront > dossier, "konfrontationen ska ligga efter personmapparna");
  assert.match(src, /\{\(view\.onboarding\.allSuspectsSeen \|\| view\.onboarding\.legacyUnlocked\) \? <div className="card" data-testid="confront-card">/);
});

test("regression C: kort, personmappar och formulärfält kan inte bli bredare än skärmen", () => {
  const s = css();
  assert.match(s, /\.phone \.stack \{ grid-template-columns: minmax\(0, 1fr\); \}/);
  assert.match(s, /\.phone select \{ width: 100%; \}/);
  assert.match(s, /\.personmapp \{ grid-template-columns: 108px minmax\(0, 1fr\); \}/);
  assert.ok(fs.existsSync(path.join(root, "scripts/mobile-width-check.mjs")));
});

test("regression D: fel svar på etappfrågan ger synlig återkoppling vid svarsfältet på mobil och TV", () => {
  assert.match(phone(), /data-testid="checkpoint-feedback"/);
  assert.match(tv(), /data-testid="tv-checkpoint-feedback"/);
  assert.match(read("src/i18n/sv.ts"), /Inte rätt – granska bevisen igen/);
  assert.match(read("src/i18n/en.ts"), /Not quite – review the evidence again/);
});

test("regression E: åtalsregler och Obligatorisk-märken har mörk text på ljusa kort, låsta ledtrådar tonas inte ner", () => {
  const s = css();
  assert.match(s, /\.atal-rules-banner \{ color: var\(--ink\)/);
  assert.match(s, /\.mandatory-badge \{ color: #4a330c/);
  const locked = s.match(/\.hint-level-card\.locked \{([^}]*)\}/);
  assert.ok(locked);
  assert.doesNotMatch(locked![1]!.replace(/\/\*[\s\S]*?\*\//g, ""), /opacity/);
  assert.ok(fs.existsSync(path.join(root, "scripts/contrast-check.mjs")));
});

test("regression H: kartpunkt har 'Tillbaka till kartan' och bakåtknappen stänger detaljen", () => {
  const map = read("src/components/CaseMapTimeline.tsx");
  assert.match(map, /data-testid="map-back-btn"/);
  assert.match(map, /data-testid="clock-back-btn"/);
  assert.match(map, /popstate/);
  assert.match(map, /smMapDetail/);
  assert.match(read("src/components/TvRemotePanel.tsx"), /tv-remote-back-to-map/);
  assert.match(read("src/i18n/sv.ts"), /"map\.backToMap": "Tillbaka till kartan"/);
  assert.match(read("src/i18n/en.ts"), /"map\.backToMap": "Back to map"/);
});

test("regression J: resultatsidan börjar överst vid sammanfattningen efter åtalet", () => {
  const src = phone();
  assert.match(src, /data-testid="resolution-heading"/);
  assert.match(src, /window\.scrollTo\(\{ top: 0, left: 0, behavior: "auto" \}\)/);
  assert.match(src, /resolutionHeadingRef\.current\?\.focus\(\{ preventScroll: true \}\)/);
  const res = src.indexOf('className="phone resolution-phone"');
  const heading = src.indexOf('data-testid="resolution-heading"');
  const share = src.indexOf('data-testid="share-preview"', res);
  assert.ok(res > 0 && heading > res, "rubriken finns på resultatsidan");
  assert.ok(share > heading, "delningskortet ligger kvar efter sammanfattningen");
});

test("regression: vittnesrepliken spelas före kortets uppläsning, utan egen knapp, och ligger som separat fil", () => {
  const comp = read("src/components/TestimonyCardAudio.tsx");
  assert.match(comp, /TESTIMONY_VOICE_PAUSE_MS/);
  assert.match(comp, /FRAMTIDA VITTNESFILM/);
  assert.doesNotMatch(phone(), /Hör vittnet/);
  assert.match(phone(), /<TestimonyCardAudio/);
  const manifest = JSON.parse(read("src/cases/testimony-voice-manifest.json")) as Record<string, unknown>;
  assert.equal(Object.keys(manifest).length, 180);
  for (const [key, entry] of Object.entries(manifest)) {
    const url = typeof entry === "string" ? entry : (entry as { url?: string }).url;
    assert.ok(url && fs.existsSync(path.join(root, "public", url)), "replikfil saknas för " + key);
  }
});
