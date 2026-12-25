import assert from "node:assert/strict";
import test from "node:test";
import {
  buildGiftCardPath,
  buildGiftCardUrl,
  buildPlayUrl,
  GIFT_GREETING_MAX,
  parseGiftCardSearch,
  qrSvgMarkup,
  qrSvgString,
  sanitizeGiftCode,
} from "../src/lib/qr";

function cell(m: { size: number; cells: boolean[] }, x: number, y: number) {
  return m.cells[y * m.size + x];
}

test("qrSvgMarkup ger en giltig kvadratisk QR-matris med quiet zone", () => {
  const m = qrSvgMarkup("https://spela.veckansfall.se/?kod=TEST-1234");
  assert.ok(m.moduleCount >= 21, "minst version 1 (21x21)");
  assert.equal((m.moduleCount - 21) % 4, 0, "modulantal följer QR-standarden");
  assert.equal(m.quietZone, 4);
  assert.equal(m.size, m.moduleCount + 8);
  assert.equal(m.cells.length, m.size * m.size);
  const dark = m.cells.filter(Boolean).length;
  assert.ok(dark > 0 && dark < m.cells.length, "blandning av svarta och vita celler");
  // Quiet zone är helt vit.
  for (let i = 0; i < m.size; i++) {
    for (let q = 0; q < 4; q++) {
      assert.equal(cell(m, i, q), false);
      assert.equal(cell(m, q, i), false);
      assert.equal(cell(m, i, m.size - 1 - q), false);
      assert.equal(cell(m, m.size - 1 - q, i), false);
    }
  }
});

test("qrSvgMarkup har finder patterns i tre hörn", () => {
  const m = qrSvgMarkup("https://spela.veckansfall.se/?kod=FALL-JUL26-DEMO");
  const n = m.moduleCount;
  const qz = m.quietZone;
  const origins: Array<[number, number]> = [
    [qz, qz],
    [qz + n - 7, qz],
    [qz, qz + n - 7],
  ];
  for (const [ox, oy] of origins) {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const ring = x === 0 || x === 6 || y === 0 || y === 6;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        assert.equal(cell(m, ox + x, oy + y), ring || core, `finder (${ox},${oy}) modul (${x},${y})`);
      }
    }
  }
  // Timing patterns (rad/kolumn 6) växlar.
  for (let i = 8; i < n - 8; i++) {
    assert.equal(cell(m, qz + i, qz + 6), i % 2 === 0);
    assert.equal(cell(m, qz + 6, qz + i), i % 2 === 0);
  }
});

test("qrSvgMarkup är deterministisk och växer med längre URL:er", () => {
  const a = qrSvgMarkup("https://spela.veckansfall.se/?kod=TEST-1234");
  const b = qrSvgMarkup("https://spela.veckansfall.se/?kod=TEST-1234");
  assert.deepEqual(a.cells, b.cells);
  const long = qrSvgMarkup("https://spela.veckansfall.se/?kod=" + "A".repeat(300));
  assert.ok(long.moduleCount > a.moduleCount);
});

test("qrSvgString ger ren SVG med hög kontrast och crispEdges", () => {
  const svg = qrSvgString("https://spela.veckansfall.se/?kod=TEST-1234", 148, 'Skanna "spelet"');
  assert.match(svg, /^<svg /);
  assert.match(svg, /shape-rendering="crispEdges"/);
  assert.match(svg, /fill="#fffdf7"/);
  assert.match(svg, /fill="#161311"/);
  assert.match(svg, /Skanna &quot;spelet&quot;/);
  assert.doesNotMatch(svg, /https?:\/\/(?!www\.w3\.org)/);
});

test("buildPlayUrl pekar på spela.veckansfall.se och kodar specialtecken säkert", () => {
  assert.equal(buildPlayUrl("FALL-JUL26-DEMO"), "https://spela.veckansfall.se/?kod=FALL-JUL26-DEMO");
  assert.equal(buildPlayUrl("  fall-jul26-demo "), "https://spela.veckansfall.se/?kod=FALL-JUL26-DEMO");
  assert.equal(buildPlayUrl("A&B=C ÅÄÖ<x>", "https://spela.veckansfall.se"), "https://spela.veckansfall.se/?kod=ABCX");
  assert.equal(buildPlayUrl(""), "https://spela.veckansfall.se/");
  // Lokala adresser behåller sin origin vid localhost-test.
  assert.equal(buildPlayUrl("TEST-1", "http://127.0.0.1:43123"), "http://127.0.0.1:43123/?kod=TEST-1");
  assert.equal(buildPlayUrl("TEST-1", "http://localhost:5173"), "http://localhost:5173/?kod=TEST-1");
  // Andra publika origins skrivs om till standardadressen.
  assert.equal(buildPlayUrl("TEST-1", "https://stora-mysterier.svenjanson.workers.dev"), "https://spela.veckansfall.se/?kod=TEST-1");
});

test("buildGiftCardUrl kodar åäö och sanerar/trunkerar indata", () => {
  const url = buildGiftCardUrl({
    kod: "FALL-JUL26-DEMO",
    fall: "grisslehamn-pilot",
    till: "My & Tindra",
    fran: "Sven",
    halsning: "God jul! Samla gänget och lös mysteriet tillsammans.",
    origin: "https://spela.veckansfall.se",
  });
  assert.ok(url.startsWith("https://spela.veckansfall.se/presentkort?"));
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get("till"), "My & Tindra");
  assert.equal(parsed.searchParams.get("halsning"), "God jul! Samla gänget och lös mysteriet tillsammans.");
  assert.ok(url.includes("g%C3%A4nget"));
  assert.ok(url.includes("My+%26+Tindra"));

  const roundTrip = parseGiftCardSearch(parsed.search);
  assert.deepEqual(roundTrip, {
    kod: "FALL-JUL26-DEMO",
    fall: "grisslehamn-pilot",
    till: "My & Tindra",
    fran: "Sven",
    halsning: "God jul! Samla gänget och lös mysteriet tillsammans.",
    format: "a4",
    giltig: "",
  });

  const long = new URL(
    buildGiftCardUrl({ kod: "X".repeat(80), till: "T".repeat(200), halsning: "H".repeat(500), fall: "../Evil<script>" }),
  );
  assert.equal(long.searchParams.get("kod")!.length, 32);
  assert.equal(long.searchParams.get("till")!.length, 60);
  assert.equal(long.searchParams.get("halsning")!.length, GIFT_GREETING_MAX);
  assert.equal(long.searchParams.get("fall"), "evilscript");

  const dirty = new URL(buildGiftCardUrl({ till: "Anna\u0000\n\tBerg", halsning: "Hej\r\ndär" }));
  assert.equal(dirty.searchParams.get("till"), "Anna Berg");
  assert.equal(dirty.searchParams.get("halsning"), "Hej där");

  assert.equal(new URL(buildGiftCardUrl({ format: "a5" })).searchParams.get("format"), "a5");
  assert.equal(buildGiftCardPath({ kod: "abc-1", fall: "x" }), "/presentkort?kod=ABC-1&fall=x");
  assert.equal(sanitizeGiftCode(null), "");
});
