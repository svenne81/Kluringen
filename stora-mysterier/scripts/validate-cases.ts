import fs from "node:fs";
import path from "node:path";
import { listCases, resolveCasePublicationStatus } from "../src/cases/registry";
import { validateCase } from "../src/cases/validate-case";

const publicDir = path.resolve(import.meta.dirname, "..", "public");

function fileExists(publicPath: string): boolean {
  const rel = publicPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(publicDir, rel));
}

const allCases = listCases();
if (!allCases.length) {
  console.error("FEL: Inga fall är registrerade i src/cases/registry.ts.");
  process.exit(1);
}

let failed = 0;

for (const mystery of allCases) {
  const result = validateCase(mystery, { fileExists, runPlaythrough: true });
  const status = result.ok ? "OK" : "FEL";
  console.log(
    `[${status}] [${resolveCasePublicationStatus(mystery)}] ${result.caseId} — ${result.title} (${result.stats.suspects} misstänkta, ${result.stats.evidence} bevis, ${result.stats.stages} etapper, ${result.stats.hiddenClues} dolda ledtrådar, ${result.stats.checkedAssets} filer kontrollerade, genomspelning: ${result.stats.playthroughSolved ? "löst" : "ej löst"})`,
  );
  for (const warn of result.warnings) {
    console.warn(`  [VARNING] (${warn.code}) ${warn.message}`);
  }
  for (const err of result.errors) {
    console.error(`  [FEL] (${err.code}) ${err.message}`);
  }
  if (!result.ok) failed += 1;
}

if (failed > 0) {
  console.error(`\nValideringen misslyckades för ${failed} av ${allCases.length} fall.`);
  process.exit(1);
}

console.log(`\nAlla ${allCases.length} registrerade fall passerade validering och genomspelning utan fel.`);
