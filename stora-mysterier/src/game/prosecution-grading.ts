import { getCombinedProsecutionKey } from "../cases/localize";
import { CASE_PROSECUTION_OPTIONS } from "../cases/prosecution-options";
import type { MysteryCase } from "../cases/types";
import type { Locale } from "../i18n";
import { fuzzyAnswerMatch } from "./normalize";
import type { ProsecutionPick } from "./types";

/**
 * Rättvisa men inte ledande bedömning av Åtalet: tidsfönster (intervall/överlapp med tolerans)
 * och motiv (bredare nyckelord och synonymer per fall, sv + en-US).
 */

export interface TimeWindowSpec {
  /** Godkänt intervall, minuter efter midnatt. */
  start: number;
  end: number;
  /** Tolerans i minuter utanför intervallet. */
  tolerance: number;
}

const hm = (h: number, m: number) => h * 60 + m;

/** Godkända tidsfönster per fall, hämtade ur fallens facit (obduktion/rättsläkare). */
export const CASE_TIME_WINDOWS: Record<string, TimeWindowSpec> = {
  "grisslehamn-pilot": { start: hm(21, 35), end: hm(21, 50), tolerance: 5 },
  "siljan-langbryggan": { start: hm(21, 35), end: hm(21, 45), tolerance: 5 },
  "visby-ringmur": { start: hm(21, 8), end: hm(21, 14), tolerance: 5 },
  "marstrand-fastning": { start: hm(21, 24), end: hm(21, 38), tolerance: 5 },
  "abisko-fjallstation": { start: hm(21, 13), end: hm(21, 20), tolerance: 5 },
  "kalmar-slottssund": { start: hm(21, 1), end: hm(21, 11), tolerance: 5 },
  "are-kabinbana": { start: hm(19, 9), end: hm(19, 18), tolerance: 5 },
  "ystad-sandskog": { start: hm(21, 41), end: hm(21, 51), tolerance: 5 },
  "hoga-kusten-bron": { start: hm(21, 33), end: hm(21, 49), tolerance: 5 },
  "orebro-slott": { start: hm(21, 15), end: hm(21, 40), tolerance: 5 },
  "karlskrona-orlogsstad": { start: hm(21, 5), end: hm(21, 35), tolerance: 5 },
  "sigtuna-malaren": { start: hm(22, 35), end: hm(23, 5), tolerance: 5 },
  "smakprov-vaxholm": { start: hm(19, 20), end: hm(19, 35), tolerance: 5 },
};

/** Extra motivord per fall (utöver facitlistorna), svenska och amerikansk engelska. */
export const CASE_MOTIVE_SYNONYMS: Record<string, string[]> = {
  "grisslehamn-pilot": ["mutor", "muta", "mutad", "bestickning", "avslojande", "avslöja", "granskning", "artikel", "publicera", "tysta", "hamnavgift", "bribery", "bribed", "expose", "exposure", "investigation", "article", "publish", "silence", "harbor fee", "harbour fee"],
  "siljan-langbryggan": ["forfalskad", "forfalskat", "falsk", "falsk malning", "utbytt", "utbyte", "bedrageri", "avslojande", "avslöja", "forged", "forgery", "swapped", "switch", "switched", "fraud", "expose"],
  "visby-ringmur": ["forskott", "förskottet", "skulder", "skuldsatt", "forfalskning", "falsk", "bedrageri", "aterbetalning", "debts", "indebted", "forgery", "forged", "fraud", "repay", "loan"],
  "marstrand-fastning": ["skulder", "konkursen", "ekonomisk", "auktion", "bedrageri", "debts", "bankrupt", "fraud", "insolvency"],
  "abisko-fjallstation": ["manipulerad", "manipulerat", "forfalskade", "forskningsfusk", "fusk", "arvordet", "manipulated", "falsified", "research fraud", "misconduct"],
  "kalmar-slottssund": ["skulder", "forfalskat", "forfalskning", "gavor", "bedrageri", "debts", "forged deed", "fraud", "inheritance"],
  "are-kabinbana": ["falska fakturor", "falsk faktura", "fakturorna", "förskingring", "forskingring", "bedrageri", "fake invoices", "false invoice", "embezzlement", "fraud"],
  "ystad-sandskog": ["förskingring", "forskingring", "förskingrat", "forfalskning", "forfalskad", "falsk", "bedrageri", "embezzled", "embezzling", "forged", "fake", "fraud"],
  "hoga-kusten-bron": ["bedrageriet", "forsakring", "försäkringen", "forfalskat", "forfalskning", "grans", "gränsen", "insurance", "fraudulent", "forged deed", "boundary"],
  "orebro-slott": ["utbytt", "utbyte", "forfalskning", "falsk", "bedrageriet", "skulder", "swapped", "switch", "forgery", "fake", "debts"],
  "karlskrona-orlogsstad": ["utbytt", "utbyte", "forfalskat", "forfalskning", "falsk", "skatteskuld", "skuld", "bedrageriet", "swapped", "forgery", "fake", "tax", "debts"],
  "sigtuna-malaren": ["förskingrat", "forskingrat", "förskingring", "forfalskning", "borgen", "skuld", "embezzled", "embezzling", "forgery", "guarantee", "debts"],
  "smakprov-vaxholm": ["skatteskulden", "skulder", "konkursen", "avtalet", "provisionen", "ekonomiska", "tax", "debts", "bankrupt", "agreement", "financial"],
};

function fold(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9:]+/g, " ")
    .trim();
}

/** Plockar ut klockslag ur fri text: 21:38, 21.38, 2138, kl 21, 9:38 pm, halv tio, kvart i tio, kvart över nio. */
export function extractClockTimes(raw: string): number[] {
  const text = raw.toLowerCase().replace(/\s+/g, " ");
  const out: number[] = [];
  const used: [number, number][] = [];
  const push = (h: number, m: number, pm: boolean, am: boolean) => {
    if (m > 59 || h > 23) return;
    let hour = h;
    if (pm && hour < 12) hour += 12;
    if (am && hour === 12) hour = 0;
    // Kvällsfall: "9:38" utan am/pm tolkas som 21:38 om 9-tiden inte passar men +12 gör det troligt.
    out.push(hour * 60 + m);
    if (!pm && !am && hour < 12) out.push((hour + 12) * 60 + m);
  };
  const re = /\b(\d{1,2})[:.](\d{2})\s*(pm|am|p\.m\.|a\.m\.)?/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const suffix = match[3] ?? "";
    push(Number(match[1]), Number(match[2]), suffix.startsWith("p"), suffix.startsWith("a"));
    used.push([match.index, match.index + match[0].length]);
  }
  const compact = /\b(\d{2})(\d{2})\b/g;
  while ((match = compact.exec(text))) {
    if (used.some(([a, b]) => match!.index >= a && match!.index < b)) continue;
    push(Number(match[1]), Number(match[2]), false, false);
  }
  const words: Record<string, number> = { ett: 1, tva: 2, tre: 3, fyra: 4, fem: 5, sex: 6, sju: 7, atta: 8, nio: 9, tio: 10, elva: 11, tolv: 12 };
  const hourWord = (w: string): number | null => (/^\d{1,2}$/.test(w) ? Number(w) : (words[fold(w)] ?? null));
  const half = /\bhalv\s+([a-zåäö]+|\d{1,2})/g;
  while ((match = half.exec(text))) {
    const h = hourWord(match[1]);
    if (h !== null) push((h + 23) % 24, 30, false, false);
  }
  const quarterTo = /\bkvart\s+i\s+([a-zåäö]+|\d{1,2})/g;
  while ((match = quarterTo.exec(text))) {
    const h = hourWord(match[1]);
    if (h !== null) push((h + 23) % 24, 45, false, false);
  }
  const quarterPast = /\bkvart\s+(over|över)\s+([a-zåäö]+|\d{1,2})/g;
  while ((match = quarterPast.exec(text))) {
    const h = hourWord(match[2]);
    if (h !== null) push(h, 15, false, false);
  }
  return out;
}

export function timeWindowMatches(caseId: string, raw: string): boolean | null {
  const spec = CASE_TIME_WINDOWS[caseId];
  if (!spec) return null;
  const times = extractClockTimes(raw);
  if (times.length === 0) return null;
  const lo = spec.start - spec.tolerance;
  const hi = spec.end + spec.tolerance;
  // Två eller fler tider tolkas som ett intervall: godkänt om det överlappar fönstret.
  const unique = [...new Set(times)];
  if (unique.length >= 2) {
    // Para ihop kandidater: prova alla par och godkänn om något intervall överlappar.
    for (let i = 0; i < unique.length; i++) {
      for (let j = i + 1; j < unique.length; j++) {
        const a = Math.min(unique[i], unique[j]);
        const b = Math.max(unique[i], unique[j]);
        if (a <= hi && b >= lo && b - a <= 90) return true;
      }
    }
  }
  return unique.some((t) => t >= lo && t <= hi);
}

export function motiveMatches(caseId: string, raw: string, accepted: string[]): boolean {
  const got = fold(raw);
  if (!got) return false;
  const extra = CASE_MOTIVE_SYNONYMS[caseId] ?? [];
  const keys = [...accepted, ...extra].map(fold).filter((k) => k.length >= 3 && !k.startsWith("motive "));
  const words = got.split(" ");
  return keys.some((key) => {
    if (key.includes(" ")) return got.includes(key);
    if (/^\d+$/.test(key)) return got.replace(/\s/g, "").includes(key);
    // Ordprefix: "förskingr" matchar "förskingring", och hela ord matchas från ordstart.
    return words.some((w) => w === key || (key.length >= 4 && w.startsWith(key)) || (w.length >= 5 && key.startsWith(w)));
  });
}

export type ProsecutionCheckId = "culprit" | "motive" | "weapon" | "scene" | "window" | "evidence";

export interface ProsecutionCheck {
  id: ProsecutionCheckId;
  label: string;
  mandatory: boolean;
  passed: boolean;
  detail: string;
}

export interface ProsecutionGrade {
  score: number;
  max: number;
  passed: boolean;
  mandatoryPassed: boolean;
  missingMandatory: ("culprit" | "weapon" | "scene")[];
  checks: ProsecutionCheck[];
  lines: string[];
}

function optionMatches(input: string, options: { id: string; sv: string; en: string; correct?: boolean }[]): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  const correctOpts = options.filter((o) => o.correct);
  return correctOpts.some((o) => trimmed === o.id || trimmed === o.sv || trimmed === o.en);
}

/**
 * EN gemensam bedömningsfunktion för Åtalet (används av både engine.ts prosecute() och resolution.ts evaluateProsecution()).
 * Regel: minst 5 av 6 rätt, OCH gärningsperson, vapen/metod samt brottsplats är obligatoriska.
 */
export function gradeProsecution(
  mystery: MysteryCase,
  pick: ProsecutionPick | null | undefined,
  locale: Locale = "sv",
): ProsecutionGrade {
  const en = locale === "en";
  if (!pick) {
    return {
      score: 0,
      max: 6,
      passed: false,
      mandatoryPassed: false,
      missingMandatory: ["culprit", "weapon", "scene"],
      checks: [],
      lines: [en ? "No prosecution was submitted." : "Inget åtal lämnades in."],
    };
  }

  const key = getCombinedProsecutionKey(mystery.id, mystery.solution.prosecution);
  const opts = CASE_PROSECUTION_OPTIONS[mystery.id];

  // 1. Culprit (mandatory)
  const culpritTrim = pick.culprit.trim();
  const matchedSuspectById = mystery.suspects.find((s) => s.id === culpritTrim);
  const culpritSuspect = opts ? mystery.suspects.find((s) => s.id === opts.culpritId) : null;
  const culpritAccepted = [
    ...key.culprit,
    ...(culpritSuspect ? [culpritSuspect.id, culpritSuspect.name] : []),
  ];
  const culpritOk = matchedSuspectById && opts
    ? matchedSuspectById.id === opts.culpritId
    : Boolean(opts && culpritTrim === opts.culpritId) || fuzzyAnswerMatch(pick.culprit, culpritAccepted);

  // 2. Motive
  const motiveTrim = pick.motive.trim();
  const allMotives = opts ? Object.values(opts.motivesBySuspect).flat() : [];
  const matchedMotiveOpt = allMotives.find((m) => m.id === motiveTrim || m.sv === motiveTrim || m.en === motiveTrim);
  const motiveOk = matchedMotiveOpt
    ? Boolean(matchedMotiveOpt.correct)
    : fuzzyAnswerMatch(pick.motive, key.motive) || motiveMatches(mystery.id, pick.motive, key.motive);

  // 3. Weapon / method (mandatory)
  const weaponTrim = pick.weapon.trim();
  const weaponOpts = opts?.weapons ?? [];
  const matchedWeaponOpt = weaponOpts.find((w) => w.id === weaponTrim || w.sv === weaponTrim || w.en === weaponTrim);
  const weaponAccepted = [
    ...key.weapon,
    ...weaponOpts.filter((w) => w.correct).flatMap((w) => [w.sv, w.en]),
  ];
  const weaponOk = matchedWeaponOpt
    ? Boolean(matchedWeaponOpt.correct)
    : fuzzyAnswerMatch(pick.weapon, weaponAccepted);

  // 4. Crime scene (mandatory)
  const sceneTrim = pick.scene.trim();
  const sceneOpts = opts?.scenes ?? [];
  const matchedSceneOpt = sceneOpts.find((sc) => sc.id === sceneTrim || sc.sv === sceneTrim || sc.en === sceneTrim);
  const sceneAccepted = [
    ...key.scene,
    ...sceneOpts.filter((sc) => sc.correct).flatMap((sc) => [sc.sv, sc.en]),
  ];
  const sceneOk = matchedSceneOpt
    ? Boolean(matchedSceneOpt.correct)
    : fuzzyAnswerMatch(pick.scene, sceneAccepted);

  // 5. Time window
  const windowOk = timeWindowMatches(mystery.id, pick.window) ?? fuzzyAnswerMatch(pick.window, key.window);

  // 6. Evidence (>= 2 key exhibits)
  const evidenceHits = (pick.evidenceIds ?? []).filter((id) => key.evidenceIds.includes(id)).length;
  const evidenceOk = evidenceHits >= 2;

  const checks: ProsecutionCheck[] = [
    {
      id: "culprit",
      label: en ? "Culprit" : "Gärningsperson",
      mandatory: true,
      passed: culpritOk,
      detail: culpritOk
        ? (en ? "Culprit: right" : "Gärningsperson: rätt")
        : (en ? "Culprit: missed" : "Gärningsperson: missad"),
    },
    {
      id: "motive",
      label: en ? "Motive" : "Motiv",
      mandatory: false,
      passed: motiveOk,
      detail: motiveOk
        ? (en ? "Motive: right" : "Motiv: rätt")
        : (en ? "Motive: missed" : "Motiv: missat"),
    },
    {
      id: "weapon",
      label: en ? "Weapon or method" : "Vapen / metod",
      mandatory: true,
      passed: weaponOk,
      detail: weaponOk
        ? (en ? "Weapon/method: right" : "Vapen/metod: rätt")
        : (en ? "Weapon/method: missed" : "Vapen/metod: missat"),
    },
    {
      id: "scene",
      label: en ? "Crime scene" : "Brottsplats",
      mandatory: true,
      passed: sceneOk,
      detail: sceneOk
        ? (en ? "Crime scene: right" : "Brottsplats: rätt")
        : (en ? "Crime scene: missed" : "Brottsplats: missad"),
    },
    {
      id: "window",
      label: en ? "Time window" : "Tidsfönster",
      mandatory: false,
      passed: windowOk,
      detail: windowOk
        ? (en ? "Time window: right" : "Tidsfönster: rätt")
        : (en ? "Time window: missed" : "Tidsfönster: missat"),
    },
    {
      id: "evidence",
      label: en ? "Key evidence (at least 2)" : "Avgörande bevis (minst 2)",
      mandatory: false,
      passed: evidenceOk,
      detail: en
        ? `Evidence: ${evidenceHits} of at least 2 key exhibits`
        : `Bevis: ${evidenceHits} av minst 2 avgörande`,
    },
  ];

  const score = checks.filter((c) => c.passed).length;
  const missingMandatory: ("culprit" | "weapon" | "scene")[] = [];
  if (!culpritOk) missingMandatory.push("culprit");
  if (!weaponOk) missingMandatory.push("weapon");
  if (!sceneOk) missingMandatory.push("scene");
  const mandatoryPassed = missingMandatory.length === 0;
  const passed = score >= 5 && mandatoryPassed;

  const lines = checks.map((c) =>
    c.mandatory
      ? `${c.detail} (${en ? "mandatory" : "obligatorisk"})`
      : c.detail,
  );

  return { score, max: 6, passed, mandatoryPassed, missingMandatory, checks, lines };
}
