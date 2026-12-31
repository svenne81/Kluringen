import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

function luminance(hex: string): number {
  let h = hex.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

test("UI-regel: inga hårdkodade ljusa textfärger på ljusa kort (.card, .personmapp, .dossier)", () => {
  const css = fs.readFileSync(path.join(process.cwd(), "src/app/globals.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const bad: string[] = [];
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1]!.trim();
    if (!/\.card|\.personmapp|\.dossier/.test(sel) || /\.tv\b/.test(sel)) continue;
    for (const c of m[2]!.matchAll(/(?<![-\w])color\s*:\s*(#[0-9a-fA-F]{3,6})\b/g)) {
      // Ljus text (relativ luminans > 0,5) på ljusa kort ger för låg kontrast.
      if (luminance(c[1]!) > 0.5) bad.push(`${sel} { color: ${c[1]} }`);
    }
  }
  assert.deepEqual(bad, [], "Använd temats tokens och mörk text på ljusa kort");
});

test("UI-regel: regel- och testfiler finns och README hänvisar till dem", () => {
  for (const f of ["UI-REGLER.md", "TESTREGLER.md"]) assert.ok(fs.existsSync(path.join(process.cwd(), f)), f);
  assert.match(fs.readFileSync(path.join(process.cwd(), "TESTREGLER.md"), "utf8"), /varje fixad bugg får ett regressionstest i samma commit/i);
  assert.match(fs.readFileSync(path.join(process.cwd(), "README.md"), "utf8"), /UI-REGLER\.md/);
});
