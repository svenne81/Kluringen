import type { MysteryCase } from "./types";

/**
 * Svårighetsgrad och beräknad speltid för Stora Mysterier.
 * Värdena är uppskattningar utifrån fallens innehåll, inte uppmätta speltester.
 *
 * SVÅRIGHET (poäng)
 *   2    per etapp
 *   0,25 per bevis
 *   2    per misstänkt
 *   0,5  per vittnesmål
 *   1    per konfrontation
 *   1    per obligatorisk åtalspunkt (gärningsperson, vapen/metod, brottsplats)
 *   + för varje unikt avgörande bevis i solution.prosecution.evidenceIds:
 *       0 om det syns från etapp 1
 *       1 om det syns från etapp 2–3
 *       2 om det syns först från etapp 4 eller senare (inklusive senare labbsvar)
 *       +1 om beviset dessutom kommer via en konfrontation eller ett labbsvar
 *     Summan för dessa avgörande bevis multipliceras med 3.
 *
 *   under 50 poäng: Lätt
 *   50 till under 80: Medel
 *   80 eller mer: Svår
 *
 * Dolda ledtrådar på foton är frivilliga bonusfynd och räknas därför inte.
 * Alla nuvarande fall har samma åtalsregel: minst 5 av 6 rätt, varav de tre
 * obligatoriska punkterna ovan måste vara rätt.
 *
 * SPELTID (minuter)
 *   A = sammanlagd uppläsningstid för alla kort i card-audio-manifest.json.
 *   Den kortare av svenska och engelska används för nedre gränsen och den
 *   längre för övre gränsen.
 *   R = antal bevis × (antal etapper + 1) / 2
 *       Ungefärligt antal bevis som finns tillgängliga, summerat över etapperna,
 *       eftersom bevisen kommer successivt och gruppen återkommer till tidigare spår.
 *
 *   Nedre gräns (gruppen läser själv och fördelar korten):
 *     0,5 × kortaste A
 *     + 0,4 × R
 *     + 0,75 × antal misstänkta × antal etapper
 *     + 0,5 × (vittnesmål + konfrontationer)
 *
 *   Övre gräns (gruppen lyssnar på allt och diskuterar längre):
 *     1,0 × längsta A
 *     + 0,5 × R
 *     + 1,0 × antal misstänkta × antal etapper
 *     + 1,0 × (vittnesmål + konfrontationer)
 *
 *   Nedre gränsen avrundas nedåt och övre gränsen uppåt till hela 5 minuter.
 *
 * Uppdatera lagrade värden efter ändringar i fall eller ljud med:
 *   npx tsx scripts/generate-case-metrics.ts
 */

export type CaseDifficulty = "easy" | "medium" | "hard";

export interface CaseMetrics {
  difficulty: CaseDifficulty;
  difficultyScore: number;
  playTimeMin: number;
  playTimeMax: number;
}

export interface StoredCaseMetrics extends CaseMetrics {
  audioSeconds: { sv: number; en: number };
  audioFingerprint: string;
  mandatoryProsecutionItems: number;
}

export function calculateCaseMetrics(
  c: MysteryCase,
  audioSeconds: { sv: number; en: number },
  mandatoryProsecutionItems: number,
): CaseMetrics {
  const evidence = new Map(c.evidence.map((e) => [e.id, e]));
  const indirect = new Set<string>();
  for (const i of c.interrogations) for (const id of i.unlocksEvidenceIds ?? []) indirect.add(id);
  for (const e of c.evidence) if (e.lab) indirect.add(e.lab.resultEvidenceId);

  let concealment = 0;
  for (const id of new Set(c.solution.prosecution.evidenceIds)) {
    const e = evidence.get(id);
    if (!e) continue;
    concealment += e.stage <= 1 ? 0 : e.stage <= 3 ? 1 : 2;
    if (indirect.has(id)) concealment += 1;
  }

  const stages = c.stages.length;
  const suspects = c.suspects.length;
  const dialog = c.testimonies.length + c.interrogations.length;
  const score =
    2 * stages +
    0.25 * c.evidence.length +
    2 * suspects +
    0.5 * c.testimonies.length +
    c.interrogations.length +
    mandatoryProsecutionItems +
    3 * concealment;

  const reviews = (c.evidence.length * (stages + 1)) / 2;
  const shortest = Math.min(audioSeconds.sv, audioSeconds.en) / 60;
  const longest = Math.max(audioSeconds.sv, audioSeconds.en) / 60;
  const low = 0.5 * shortest + 0.4 * reviews + 0.75 * suspects * stages + 0.5 * dialog;
  const high = longest + 0.5 * reviews + suspects * stages + dialog;

  return {
    difficulty: score < 50 ? "easy" : score < 80 ? "medium" : "hard",
    difficultyScore: score,
    playTimeMin: Math.max(5, Math.floor(low / 5) * 5),
    playTimeMax: Math.ceil(high / 5) * 5,
  };
}

export function formatPlayTime(m: Pick<CaseMetrics, "playTimeMin" | "playTimeMax">, locale: "sv" | "en"): string {
  return `${locale === "en" ? "approx." : "ca"} ${m.playTimeMin}–${m.playTimeMax} min`;
}

export function formatDifficulty(d: CaseDifficulty, locale: "sv" | "en"): string {
  const labels = {
    sv: { easy: "Lätt", medium: "Medel", hard: "Svår" },
    en: { easy: "Easy", medium: "Medium", hard: "Hard" },
  };
  return labels[locale][d];
}

/** Stabil kontrollsumma över ett falls ljudposter, så att testet upptäcker inaktuella ljudmätningar. */
export function caseAudioFingerprint(
  caseId: string,
  manifest: Record<string, { url: string; hash: string }>,
): string {
  const text = Object.keys(manifest)
    .filter((k) => k.split(":")[1] === caseId)
    .sort()
    .map((k) => `${k}|${manifest[k].url}|${manifest[k].hash}`)
    .join("\n");
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}
