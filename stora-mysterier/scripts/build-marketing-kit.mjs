#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import QRCode from "qrcode";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_ROOT = path.join(ROOT, "marketing-kit");
const TARGET_URL = "https://spela.veckansfall.se/";

const FONTS = {
  fraunces: path.join(ROOT, "node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2"),
  frauncesExt: path.join(ROOT, "node_modules/@fontsource-variable/fraunces/files/fraunces-latin-ext-wght-normal.woff2"),
  sans: path.join(ROOT, "node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2"),
  sansExt: path.join(ROOT, "node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-ext-wght-normal.woff2"),
  caveat: path.join(ROOT, "node_modules/@fontsource/caveat/files/caveat-latin-700-normal.woff2"),
  caveatExt: path.join(ROOT, "node_modules/@fontsource/caveat/files/caveat-latin-ext-700-normal.woff2"),
};

const CASES = [
  {
    slug: "aktmapp-01-grisslehamn",
    badge: "AKTMAPP 01 · ROSLAGEN",
    title: "Mysteriet vid Grisslehamns färjeläge",
    shortTitle: "Grisslehamns färjeläge",
    tagline: "En grävande journalist hittas vid södra piren. Fem misstänkta har alibin som nästan håller.",
    handNote: "”Kolla färjan 21:45 — hamnens liggare stämmer inte!”",
    heroPhoto: path.join(ROOT, "public/photos/sodra-piren.jpg"),
    accentPhoto1: path.join(ROOT, "public/photos/hamnkontor.jpg"),
    accentPhoto2: path.join(ROOT, "public/photos/anteckningsbok.jpg"),
    accentLabel1: "Hamnkontoret 21:24",
    accentLabel2: "Sista anteckningen",
    accentColor: "#d4ae62",
  },
  {
    slug: "aktmapp-02-rattvik-siljan",
    badge: "AKTMAPP 02 · DALARNA / SILJAN",
    title: "Mysteriet vid Långbryggan i Rättvik",
    shortTitle: "Långbryggan i Rättvik",
    tagline: "628 meter ut i höstdimman över Siljan. Fem misstänkta — men vägarna runt sjön ljuger inte.",
    handNote: "”Rättvik → Tällberg → Leksand: vem hinner fram?”",
    heroPhoto: path.join(ROOT, "public/cases/siljan/photo-bryggan.jpg"),
    accentPhoto1: path.join(ROOT, "public/cases/siljan/photo-bathus.jpg"),
    accentPhoto2: path.join(ROOT, "public/cases/siljan/exhibit-anteckning.jpg"),
    accentLabel1: "Stiftelsens båthus",
    accentLabel2: "Spår i arkivet",
    accentColor: "#d4ae62",
  },
];

function toDataUri(filePath, mime = "image/jpeg") {
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function fontCss() {
  const rules = [];
  if (fs.existsSync(FONTS.fraunces)) {
    rules.push(`@font-face { font-family: 'FrauncesVar'; src: url('file://${FONTS.fraunces}') format('woff2'); font-weight: 100 900; font-display: block; }`);
  }
  if (fs.existsSync(FONTS.frauncesExt)) {
    rules.push(`@font-face { font-family: 'FrauncesVar'; src: url('file://${FONTS.frauncesExt}') format('woff2'); font-weight: 100 900; font-display: block; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF; }`);
  }
  if (fs.existsSync(FONTS.sans)) {
    rules.push(`@font-face { font-family: 'SourceSansVar'; src: url('file://${FONTS.sans}') format('woff2'); font-weight: 200 900; font-display: block; }`);
  }
  if (fs.existsSync(FONTS.sansExt)) {
    rules.push(`@font-face { font-family: 'SourceSansVar'; src: url('file://${FONTS.sansExt}') format('woff2'); font-weight: 200 900; font-display: block; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF; }`);
  }
  if (fs.existsSync(FONTS.caveat)) {
    rules.push(`@font-face { font-family: 'CaveatHand'; src: url('file://${FONTS.caveat}') format('woff2'); font-weight: 700; font-display: block; }`);
  }
  if (fs.existsSync(FONTS.caveatExt)) {
    rules.push(`@font-face { font-family: 'CaveatHand'; src: url('file://${FONTS.caveatExt}') format('woff2'); font-weight: 700; font-display: block; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF; }`);
  }
  return rules.join("\n");
}

const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --night: #0b1117;
    --slate: #131c25;
    --cream: #f6efe2;
    --paper: #efe2c4;
    --ink: #1a1612;
    --muted: #cec2ab;
    --brass: #d4ae62;
    --brass-deep: #a67c32;
    --danger: #c45b4a;
    --serif: 'FrauncesVar', Georgia, serif;
    --sans: 'SourceSansVar', 'DejaVu Sans', sans-serif;
    --hand: 'CaveatHand', cursive;
  }
  body {
    background: var(--night);
    color: var(--cream);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
    overflow: hidden;
  }
`;

function buildStoryHtml(c, qrUri) {
  const hero = toDataUri(c.heroPhoto);
  const p1 = toDataUri(c.accentPhoto1);
  const p2 = toDataUri(c.accentPhoto2);
  return `<!doctype html>
<html lang="sv"><head><meta charset="utf-8"><style>
${fontCss()}
${BASE_CSS}
body { width: 1080px; height: 1920px; position: relative; }
.hero-bg {
  position: absolute; inset: 0 0 640px 0;
  background: url('${hero}') center/cover no-repeat;
}
.hero-bg::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(11,17,23,0.45) 0%, rgba(11,17,23,0.25) 35%, rgba(11,17,23,0.92) 78%, #0b1117 100%);
}
.frame {
  position: relative; z-index: 2; width: 100%; height: 100%;
  padding: 84px 72px 76px;
  display: flex; flex-direction: column; justify-content: space-between;
}
.top-brand {
  display: flex; justify-content: space-between; align-items: center;
  border-bottom: 2px solid rgba(212,174,98,0.45); padding-bottom: 22px;
}
.brand-name { font-size: 26px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); font-weight: 700; }
.brand-pill {
  font-size: 22px; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 700;
  background: rgba(11,17,23,0.75); border: 1.5px solid rgba(212,174,98,0.65);
  color: var(--cream); padding: 10px 22px; border-radius: 999px;
}
.polaroid-row {
  display: flex; gap: 28px; justify-content: flex-end; margin-top: 260px;
}
.polaroid {
  width: 280px; background: var(--paper); color: var(--ink);
  padding: 14px 14px 20px; border-radius: 6px;
  box-shadow: 0 22px 45px rgba(0,0,0,0.65);
  position: relative;
}
.polaroid.left { transform: rotate(-3.2deg); }
.polaroid.right { transform: rotate(2.6deg) translateY(18px); }
.polaroid::before {
  content: ""; position: absolute; top: -10px; left: 50%; transform: translateX(-50%);
  width: 20px; height: 20px; border-radius: 50%; background: var(--danger); border: 3px solid #fff3e6;
}
.polaroid img { width: 100%; height: 175px; object-fit: cover; display: block; border-radius: 3px; }
.polaroid span { display: block; margin-top: 10px; font-family: var(--hand); font-size: 28px; text-align: center; }

.main-copy { margin-top: 40px; }
.kicker { font-size: 26px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); font-weight: 700; margin-bottom: 18px; }
h1 { font-family: var(--serif); font-size: 84px; line-height: 1.04; letter-spacing: -0.025em; font-weight: 600; margin-bottom: 24px; }
.tagline { font-size: 34px; line-height: 1.35; color: var(--muted); max-width: 900px; margin-bottom: 26px; }
.note-strip {
  display: inline-block; font-family: var(--hand); font-size: 38px;
  background: #f5df8c; color: #241d11; padding: 10px 24px; border-radius: 4px;
  transform: rotate(-1.2deg); box-shadow: 0 10px 24px rgba(0,0,0,0.45);
  margin-bottom: 36px;
}
.facts {
  display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 38px;
}
.fact {
  font-size: 25px; font-weight: 650; padding: 14px 24px; border-radius: 14px;
  background: rgba(255,255,255,0.06); border: 1.5px solid rgba(212,174,98,0.38); color: var(--cream);
}
.fact.price { background: rgba(212,174,98,0.18); border-color: var(--brass); color: var(--brass); }

.footer-card {
  display: flex; align-items: center; justify-content: space-between; gap: 28px;
  background: linear-gradient(135deg, #16222d, #0f171f);
  border: 2px solid rgba(212,174,98,0.55); border-radius: 22px;
  padding: 28px 34px;
}
.footer-text h2 { font-family: var(--serif); font-size: 38px; margin-bottom: 8px; color: var(--cream); }
.footer-text p { font-size: 26px; color: var(--muted); line-height: 1.3; }
.footer-url { font-size: 30px; color: var(--brass); font-weight: 700; margin-top: 10px; }
.qr-box {
  background: var(--cream); padding: 14px; border-radius: 14px; flex-shrink: 0;
}
.qr-box img { width: 170px; height: 170px; display: block; }
</style></head><body>
  <div class="hero-bg"></div>
  <div class="frame">
    <div class="top-brand">
      <span class="brand-name">Veckans Fall · Stora Mysterier</span>
      <span class="brand-pill">Kvällsspel hemma</span>
    </div>

    <div class="polaroid-row">
      <div class="polaroid left"><img src="${p1}"><span>${c.accentLabel1}</span></div>
      <div class="polaroid right"><img src="${p2}"><span>${c.accentLabel2}</span></div>
    </div>

    <div class="main-copy">
      <div class="kicker">${c.badge}</div>
      <h1>${c.title}</h1>
      <p class="tagline">${c.tagline}</p>
      <div class="note-strip">${c.handNote}</div>
      <div class="facts">
        <span class="fact">1–4 mobiler + valfri TV</span>
        <span class="fact">90–150 min</span>
        <span class="fact price">129 kr · engångsköp</span>
      </div>
    </div>

    <div class="footer-card">
      <div class="footer-text">
        <h2>Prova 10 min gratis!</h2>
        <p>Inget abonnemang. Skanna eller surfa in direkt:</p>
        <div class="footer-url">spela.veckansfall.se</div>
      </div>
      <div class="qr-box"><img src="${qrUri}" alt="QR"></div>
    </div>
  </div>
</body></html>`;
}

function buildSquareHtml(c, qrUri) {
  const hero = toDataUri(c.heroPhoto);
  const p1 = toDataUri(c.accentPhoto1);
  return `<!doctype html>
<html lang="sv"><head><meta charset="utf-8"><style>
${fontCss()}
${BASE_CSS}
body { width: 1080px; height: 1080px; position: relative; }
.bg {
  position: absolute; inset: 0;
  background: url('${hero}') center/cover no-repeat;
}
.bg::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(11,17,23,0.68) 0%, rgba(11,17,23,0.38) 32%, rgba(11,17,23,0.92) 68%, #0b1117 100%);
}
.wrap {
  position: relative; z-index: 2; width: 100%; height: 100%;
  padding: 58px 64px; display: flex; flex-direction: column; justify-content: space-between;
}
.top {
  display: flex; justify-content: space-between; align-items: flex-start;
}
.brand { font-size: 22px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); font-weight: 700; }
.subbrand { font-size: 18px; color: var(--muted); margin-top: 4px; }
.mini-polaroid {
  width: 210px; background: var(--paper); color: var(--ink);
  padding: 10px 10px 14px; border-radius: 5px; transform: rotate(3.2deg);
  box-shadow: 0 18px 36px rgba(0,0,0,0.65); position: relative;
}
.mini-polaroid::before {
  content: ""; position: absolute; top: -8px; left: 50%; transform: translateX(-50%);
  width: 16px; height: 16px; border-radius: 50%; background: var(--danger); border: 2px solid #fff3e6;
}
.mini-polaroid img { width: 100%; height: 120px; object-fit: cover; display: block; border-radius: 2px; }
.mini-polaroid span { display: block; font-family: var(--hand); font-size: 22px; text-align: center; margin-top: 6px; }

.center { margin-top: auto; margin-bottom: 30px; }
.kicker { font-size: 22px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); font-weight: 700; margin-bottom: 12px; }
h1 { font-family: var(--serif); font-size: 66px; line-height: 1.06; letter-spacing: -0.025em; margin-bottom: 18px; }
.tagline { font-size: 27px; line-height: 1.35; color: var(--muted); max-width: 820px; margin-bottom: 24px; }
.pills { display: flex; flex-wrap: wrap; gap: 12px; }
.pill {
  font-size: 21px; font-weight: 650; padding: 10px 18px; border-radius: 12px;
  background: rgba(255,255,255,0.08); border: 1.5px solid rgba(212,174,98,0.4);
}
.pill.gold { background: rgba(212,174,98,0.2); border-color: var(--brass); color: var(--brass); }

.bottom {
  display: flex; align-items: center; justify-content: space-between;
  border-top: 1.5px solid rgba(212,174,98,0.38); padding-top: 24px;
}
.cta-url { font-family: var(--serif); font-size: 34px; color: var(--brass); font-weight: 600; }
.cta-sub { font-size: 21px; color: var(--muted); margin-top: 4px; }
.qr { background: var(--cream); padding: 10px; border-radius: 10px; }
.qr img { width: 112px; height: 112px; display: block; }
</style></head><body>
  <div class="bg"></div>
  <div class="wrap">
    <div class="top">
      <div>
        <div class="brand">Veckans Fall · Stora Mysterier</div>
        <div class="subbrand">Svenskt deckarmysterium hemma i soffan</div>
      </div>
      <div class="mini-polaroid">
        <img src="${p1}">
        <span>${c.accentLabel1}</span>
      </div>
    </div>

    <div class="center">
      <div class="kicker">${c.badge}</div>
      <h1>${c.title}</h1>
      <p class="tagline">${c.tagline}</p>
      <div class="pills">
        <span class="pill">1–4 mobiler + valfri TV</span>
        <span class="pill">90–150 min</span>
        <span class="pill gold">129 kr · engångsköp</span>
      </div>
    </div>

    <div class="bottom">
      <div>
        <div class="cta-url">spela.veckansfall.se</div>
        <div class="cta-sub">Gratis 10-min smakprov · Inget abonnemang</div>
      </div>
      <div class="qr"><img src="${qrUri}" alt="QR"></div>
    </div>
  </div>
</body></html>`;
}

function buildOgHtml(c, qrUri) {
  const hero = toDataUri(c.heroPhoto);
  const p2 = toDataUri(c.accentPhoto2);
  return `<!doctype html>
<html lang="sv"><head><meta charset="utf-8"><style>
${fontCss()}
${BASE_CSS}
body {
  width: 1200px; height: 630px;
  background: radial-gradient(750px 520px at 20% 0%, rgba(212,174,98,0.14), transparent 60%), linear-gradient(135deg, #0f1720 0%, #0a0f14 100%);
  display: grid; grid-template-columns: 1.15fr 0.85fr;
}
.left {
  padding: 50px 44px 46px 56px;
  display: flex; flex-direction: column; justify-content: space-between;
}
.brand { font-size: 18px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); font-weight: 700; }
.kicker { font-size: 17px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); font-weight: 700; margin-top: 18px; margin-bottom: 10px; }
h1 { font-family: var(--serif); font-size: 50px; line-height: 1.06; letter-spacing: -0.02em; margin-bottom: 14px; }
.tagline { font-size: 21px; line-height: 1.38; color: var(--muted); margin-bottom: 20px; }
.pills { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
.pill {
  font-size: 17px; font-weight: 650; padding: 8px 14px; border-radius: 10px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(212,174,98,0.38);
}
.pill.gold { background: rgba(212,174,98,0.2); border-color: var(--brass); color: var(--brass); }
.foot {
  display: flex; align-items: center; gap: 18px;
  border-top: 1px solid rgba(212,174,98,0.32); padding-top: 16px;
}
.foot-url { font-family: var(--serif); font-size: 26px; color: var(--brass); font-weight: 600; }
.foot-demo { font-size: 16px; color: var(--muted); }

.right {
  position: relative; padding: 34px 36px 34px 10px; display: flex; align-items: center; justify-content: center;
}
.photo-card {
  width: 100%; height: 100%; border-radius: 18px; overflow: hidden;
  border: 2px solid rgba(212,174,98,0.48); position: relative;
  box-shadow: 0 24px 48px rgba(0,0,0,0.6);
}
.photo-card img.main { width: 100%; height: 100%; object-fit: cover; display: block; }
.photo-card::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgba(11,17,23,0.85) 100%);
}
.qr-float {
  position: absolute; bottom: 20px; right: 20px; z-index: 3;
  background: var(--cream); padding: 9px; border-radius: 10px;
  box-shadow: 0 12px 26px rgba(0,0,0,0.55);
}
.qr-float img { width: 92px; height: 92px; display: block; }
.stamp-note {
  position: absolute; top: 20px; left: 20px; z-index: 3;
  background: var(--paper); color: var(--ink); padding: 8px 12px; border-radius: 5px;
  font-family: var(--hand); font-size: 24px; transform: rotate(-2deg);
  box-shadow: 0 10px 20px rgba(0,0,0,0.5);
  display: flex; align-items: center; gap: 10px;
}
.stamp-note img { width: 46px; height: 46px; object-fit: cover; border-radius: 3px; }
</style></head><body>
  <div class="left">
    <div>
      <div class="brand">Veckans Fall · Stora Mysterier</div>
      <div class="kicker">${c.badge}</div>
      <h1>${c.title}</h1>
      <p class="tagline">${c.tagline}</p>
      <div class="pills">
        <span class="pill">1–4 mobiler + TV</span>
        <span class="pill">90–150 min</span>
        <span class="pill gold">129 kr engångsköp</span>
      </div>
    </div>
    <div class="foot">
      <div>
        <div class="foot-url">spela.veckansfall.se</div>
        <div class="foot-demo">Gratis 10-min smakprov · Inget abonnemang</div>
      </div>
    </div>
  </div>
  <div class="right">
    <div class="photo-card">
      <img class="main" src="${hero}">
      <div class="stamp-note"><img src="${p2}"><span>${c.accentLabel2}</span></div>
      <div class="qr-float"><img src="${qrUri}" alt="QR"></div>
    </div>
  </div>
</body></html>`;
}

function buildPosterA4Html(c, qrUri) {
  const hero = toDataUri(c.heroPhoto);
  const p1 = toDataUri(c.accentPhoto1);
  const p2 = toDataUri(c.accentPhoto2);
  return `<!doctype html>
<html lang="sv"><head><meta charset="utf-8"><style>
${fontCss()}
@page { size: A4 portrait; margin: 0; }
${BASE_CSS}
html, body {
  width: 210mm; height: 297mm; margin: 0; padding: 0;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
  background: #0b1117;
}
.poster {
  width: 210mm; height: 297mm; position: relative;
  display: flex; flex-direction: column; justify-content: space-between;
  padding: 15mm 15mm 14mm;
  background:
    radial-gradient(140mm 90mm at 50% 0%, rgba(212,174,98,0.14), transparent 65%),
    linear-gradient(180deg, #0f1720 0%, #0b1117 100%);
}
.header {
  display: flex; justify-content: space-between; align-items: center;
  border-bottom: 0.5mm solid rgba(212,174,98,0.45); padding-bottom: 4mm;
}
.brand { font-size: 11pt; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); font-weight: 700; }
.badge { font-size: 9.5pt; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); font-weight: 700; }

.hero-frame {
  position: relative; height: 98mm; margin-top: 6mm; border-radius: 4mm; overflow: hidden;
  border: 0.6mm solid rgba(212,174,98,0.5);
}
.hero-frame img.main { width: 100%; height: 100%; object-fit: cover; display: block; }
.hero-frame::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(11,17,23,0.15) 0%, rgba(11,17,23,0.85) 100%);
}
.hero-overlay {
  position: absolute; bottom: 5mm; left: 6mm; right: 6mm; z-index: 2;
  display: flex; justify-content: space-between; align-items: flex-end; gap: 6mm;
}
.hero-note {
  background: #f5df8c; color: #241d11; padding: 2.5mm 5mm; border-radius: 1.5mm;
  font-family: var(--hand); font-size: 15pt; transform: rotate(-1.5deg);
}
.thumbs { display: flex; gap: 3mm; }
.thumb {
  width: 24mm; background: var(--paper); padding: 1.4mm 1.4mm 2.5mm; border-radius: 1.2mm;
  box-shadow: 0 3mm 6mm rgba(0,0,0,0.55);
}
.thumb img { width: 100%; height: 14mm; object-fit: cover; display: block; }

.title-block { margin-top: 6mm; }
.kicker { font-size: 10.5pt; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); font-weight: 700; margin-bottom: 2.5mm; }
h1 { font-family: var(--serif); font-size: 32pt; line-height: 1.06; letter-spacing: -0.02em; margin-bottom: 3.5mm; }
.tagline { font-size: 13pt; line-height: 1.4; color: var(--muted); }

.steps {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; margin-top: 6mm;
}
.step {
  background: rgba(255,255,255,0.045); border: 0.4mm solid rgba(212,174,98,0.3);
  border-radius: 3mm; padding: 4mm;
}
.step-num { font-family: var(--serif); font-size: 14pt; color: var(--brass); font-weight: 700; margin-bottom: 1.5mm; }
.step h3 { font-size: 10.5pt; margin-bottom: 1.5mm; color: var(--cream); }
.step p { font-size: 9pt; line-height: 1.35; color: var(--muted); }

.facts-bar {
  display: flex; justify-content: space-between; gap: 3mm; margin-top: 5mm;
  padding: 3.5mm 5mm; border-radius: 3mm;
  background: rgba(212,174,98,0.12); border: 0.45mm solid rgba(212,174,98,0.5);
  font-size: 10pt; font-weight: 700; color: var(--cream);
}
.facts-bar span.gold { color: var(--brass); }

.footer {
  display: flex; align-items: center; justify-content: space-between; gap: 6mm;
  margin-top: 5mm; padding: 5mm 6mm; border-radius: 4mm;
  background: #141e28; border: 0.5mm solid rgba(212,174,98,0.55);
}
.footer h2 { font-family: var(--serif); font-size: 18pt; margin-bottom: 1.5mm; }
.footer p { font-size: 10.5pt; color: var(--muted); line-height: 1.35; }
.footer .url { font-size: 14pt; color: var(--brass); font-weight: 700; margin-top: 2mm; }
.qr { background: var(--cream); padding: 2.5mm; border-radius: 2.5mm; flex-shrink: 0; }
.qr img { width: 32mm; height: 32mm; display: block; }
</style></head><body>
  <div class="poster">
    <div>
      <div class="header">
        <span class="brand">Veckans Fall · Stora Mysterier</span>
        <span class="badge">Svenskt deckarmysterium för spelkvällen</span>
      </div>

      <div class="hero-frame">
        <img class="main" src="${hero}">
        <div class="hero-overlay">
          <div class="hero-note">${c.handNote}</div>
          <div class="thumbs">
            <div class="thumb"><img src="${p1}"></div>
            <div class="thumb"><img src="${p2}"></div>
          </div>
        </div>
      </div>

      <div class="title-block">
        <div class="kicker">${c.badge}</div>
        <h1>${c.title}</h1>
        <p class="tagline">${c.tagline}</p>
      </div>

      <div class="steps">
        <div class="step">
          <div class="step-num">01</div>
          <h3>Koppla in TV:n</h3>
          <p>Öppna spela.veckansfall.se/tv och skanna QR-koden. TV:n blir er gemensamma anslagstavla.</p>
        </div>
        <div class="step">
          <div class="step-num">02</div>
          <h3>Granska bevis & förhör</h3>
          <p>1–4 mobiler får egna bevis, kvitton, kartor och upplästa vittnesförhör att pussla ihop.</p>
        </div>
        <div class="step">
          <div class="step-num">03</div>
          <h3>Rösta & lös fallet</h3>
          <p>Enas om gärningsperson och motiv — och upplev den 8-stegs upplästa TV-upplösningen.</p>
        </div>
      </div>

      <div class="facts-bar">
        <span>1–4 mobiler (större sällskap delar mobil)</span>
        <span>90–150 min</span>
        <span class="gold">129 kr · engångsköp utan abonnemang</span>
      </div>
    </div>

    <div class="footer">
      <div>
        <h2>Skanna & börja med 10 min gratis smakprov</h2>
        <p>Ingen app att ladda ner. Fungerar direkt i mobilen — och extra mäktigt ihop med TV:n i vardagsrummet.</p>
        <div class="url">https://spela.veckansfall.se</div>
      </div>
      <div class="qr"><img src="${qrUri}" alt="QR"></div>
    </div>
  </div>
</body></html>`;
}

function renderPng(htmlPath, outPath, width, height) {
  execFileSync(
    "google-chrome",
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${width},${height}`,
      `--screenshot=${outPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "pipe" },
  );
}

function renderPdf(htmlPath, outPath) {
  execFileSync(
    "google-chrome",
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--no-pdf-header-footer",
      `--print-to-pdf=${outPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "pipe" },
  );
}

async function main() {
  const qrUri = await QRCode.toDataURL(TARGET_URL, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 360,
    color: { dark: "#10161c", light: "#f6efe2" },
  });

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "vf-marketing-"));
  try {
    for (const c of CASES) {
      const caseOut = path.join(OUT_ROOT, c.slug);
      fs.mkdirSync(caseOut, { recursive: true });

      const jobs = [
        { name: "story-1080x1920.png", html: buildStoryHtml(c, qrUri), w: 1080, h: 1920 },
        { name: "square-1080x1080.png", html: buildSquareHtml(c, qrUri), w: 1080, h: 1080 },
        { name: "og-1200x630.png", html: buildOgHtml(c, qrUri), w: 1200, h: 630 },
      ];

      for (const job of jobs) {
        const htmlFile = path.join(tmpDir, `${c.slug}-${job.name}.html`);
        const outFile = path.join(caseOut, job.name);
        fs.writeFileSync(htmlFile, job.html, "utf8");
        renderPng(htmlFile, outFile, job.w, job.h);
        const sizeKb = (fs.statSync(outFile).size / 1024).toFixed(1);
        console.log(`Generated ${path.relative(ROOT, outFile)} (${sizeKb} KB)`);
      }

      const pdfHtml = path.join(tmpDir, `${c.slug}-poster-a4.html`);
      const pdfOut = path.join(caseOut, "poster-a4.pdf");
      fs.writeFileSync(pdfHtml, buildPosterA4Html(c, qrUri), "utf8");
      renderPdf(pdfHtml, pdfOut);
      const pdfKb = (fs.statSync(pdfOut).size / 1024).toFixed(1);
      console.log(`Generated ${path.relative(ROOT, pdfOut)} (${pdfKb} KB)`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
