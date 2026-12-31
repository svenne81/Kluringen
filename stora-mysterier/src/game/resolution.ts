import type { CaseStage, HintLevel, MysteryCase, StageHint } from "../cases/types";
import { CASE_PROSECUTION_OPTIONS } from "../cases/prosecution-options";
import { gradeProsecution } from "./prosecution-grading";
import type { RevealedHint, RoomState } from "./types";

export const RESOLUTION_STEP_COUNT = 9;

export const HINT_LEVEL_META: Record<HintLevel, { level: HintLevel; label: string; description: string }> = {
  1: {
    level: 1,
    label: "Lätt knuff",
    description: "Pekar er i rätt riktning utan att avslöja svaret.",
  },
  2: {
    level: 2,
    label: "Tydligare riktning",
    description: "Lyfter fram rätt bevis, vittne eller samband.",
  },
  3: {
    level: 3,
    label: "Konkret hjälp",
    description: "Ger tydlig hjälp så ni kommer vidare utan att köra fast.",
  },
};

export interface ProsecutionPartEvaluation {
  id: "culprit" | "motive" | "weapon" | "scene" | "window" | "evidence";
  label: string;
  mandatory?: boolean;
  hit: boolean;
  groupAnswer: string | null;
}

export interface ProsecutionEvaluation {
  score: number;
  max: number;
  parts: ProsecutionPartEvaluation[];
  lines: string[];
  foundClues: string[];
  missedClues: string[];
}

export type ResolutionStepId =
  | "intro"
  | "culprit"
  | "motive"
  | "weapon"
  | "scene"
  | "window"
  | "evidence"
  | "debrief"
  | "epilogue";

export interface ResolutionStepView {
  index: number;
  id: ResolutionStepId;
  kicker: string;
  title: string;
  groupAnswer: string | null;
  correctAnswer: string | null;
  hit: boolean | null;
  explanation: string;
  highlights: string[];
}

export type InvestigatorRank = "Kommissarie" | "Kriminalinspektör" | "Utredare" | "Aspirant";

export interface InvestigatorGrade {
  rank: InvestigatorRank;
  subtitle: string;
  score: number;
  maxScore: number;
  hits: (boolean | null)[];
  elapsedMinutes: number;
  elapsedLabel: string;
  totalHintsUsed: number;
  foundHiddenClues: number;
  totalHiddenClues: number;
  solvedByProsecution: boolean;
  shareText: string;
}


export interface DebriefClue {
  kind: "evidence" | "testimony" | "hidden";
  id: string;
  title: string;
}

export interface DebriefTimelineEntry {
  time: string | null;
  text: string;
}

export interface DebriefView {
  timeline: DebriefTimelineEntry[];
  found: DebriefClue[];
  missed: DebriefClue[];
  /** Kandidater för upplösningsvideo, i prioritetsordning. Klienten visar den första som finns. */
  videoCandidates: string[];
}

const VIDEO_SLUGS: Record<string, string> = {
  "grisslehamn-pilot": "grisslehamn",
  "siljan-langbryggan": "siljan",
  "visby-ringmur": "visby",
  "smakprov-vaxholm": "vaxholm",
  "marstrand-fastning": "marstrand",
  "abisko-fjallstation": "abisko",
  "kalmar-slottssund": "kalmar",
  "are-kabinbana": "are",
  "ystad-sandskog": "ystad",
  "hoga-kusten-bron": "hogakusten",
  "orebro-slott": "orebro",
  "karlskrona-orlogsstad": "karlskrona",
  "sigtuna-malaren": "sigtuna",
};

export function resolutionVideoCandidates(mystery: MysteryCase): string[] {
  const slug = VIDEO_SLUGS[mystery.id] ?? mystery.id;
  const list = [
    mystery.resolutionVideoUrl,
    "/video/resolutions/" + slug + "-resolution.mp4",
    "/video/resolutions/" + mystery.id + "-resolution.mp4",
    "/video/resolution-" + mystery.id + ".mp4",
  ].filter((item): item is string => Boolean(item));
  return [...new Set(list)];
}

export function introVideoCandidates(mystery: MysteryCase): string[] {
  const slug = VIDEO_SLUGS[mystery.id] ?? mystery.id;
  const list = [
    mystery.introVideoUrl,
    "/video/intros/" + slug + "-intro.mp4",
    "/video/intros/" + mystery.id + "-intro.mp4",
    "/video/intro-" + mystery.id + ".mp4",
  ].filter((item): item is string => Boolean(item));
  return [...new Set(list)];
}

function timelineTime(text: string): { time: string | null; minutes: number | null } {
  const range = text.match(/\b(\d{1,2})[:.](\d{2})\s*[–-]\s*(\d{1,2})[:.](\d{2})\b/);
  const single = text.match(/\b(\d{1,2})[:.](\d{2})\b/);
  const m = range ?? single;
  if (!m) return { time: null, minutes: null };
  const h = Number(m[1]);
  const min = Number(m[2]);
  // "Skifte 4:18" och liknande beteckningar är inte klockslag. Fallen utspelar sig på kvällen.
  if (h > 23 || min > 59 || (h >= 3 && h <= 16)) return { time: null, minutes: null };
  const time = range
    ? String(h).padStart(2, "0") + ":" + m[2] + "–" + String(Number(range[3])).padStart(2, "0") + ":" + range[4]
    : String(h).padStart(2, "0") + ":" + m[2];
  return { time, minutes: h * 60 + min };
}

export function buildDebriefTimeline(reveal: string[]): DebriefTimelineEntry[] {
  const rows = reveal.map((text, index) => ({ index, text, ...timelineTime(text) }));
  const timed = rows.filter((row) => row.minutes !== null).sort((a, b) => (a.minutes! - b.minutes!) || (a.index - b.index));
  const untimed = rows.filter((row) => row.minutes === null);
  // Rader utan klockslag är bakgrund och läggs först, i ursprunglig ordning.
  return [...untimed, ...timed].map((row) => ({ time: row.time, text: row.text }));
}

export function buildDebrief(mystery: MysteryCase, room: RoomState): DebriefView {
  const found: DebriefClue[] = [];
  const missed: DebriefClue[] = [];
  for (const item of mystery.evidence) {
    const clue = { kind: "evidence" as const, id: item.id, title: item.title };
    (room.unlockedEvidenceIds.includes(item.id) ? found : missed).push(clue);
  }
  for (const item of mystery.testimonies) {
    const clue = { kind: "testimony" as const, id: item.id, title: item.title };
    (room.unlockedTestimonyIds.includes(item.id) ? found : missed).push(clue);
  }
  for (const item of mystery.evidence) {
    for (const hidden of item.photo?.hiddenClues ?? []) {
      const clue = { kind: "hidden" as const, id: hidden.id, title: hidden.label };
      (room.foundHiddenClueIds.includes(hidden.id) ? found : missed).push(clue);
    }
  }
  return {
    timeline: buildDebriefTimeline(mystery.solution.reveal),
    found,
    missed,
    videoCandidates: resolutionVideoCandidates(mystery),
  };
}

export interface ResolutionView {
  currentStep: number;
  totalSteps: number;
  steps: ResolutionStepView[];
  grade: InvestigatorGrade;
  audioUrl: string | null;
  audioTranscript: string | null;
  debrief: DebriefView;
  introVideoCandidates: string[];
}

function hintMatchesMissing(hint: StageHint, room: RoomState): boolean {
  const hasCondition =
    Boolean(hint.whenMissingEvidenceIds?.length) ||
    Boolean(hint.whenMissingTestimonyIds?.length) ||
    Boolean(hint.whenMissingHiddenClueIds?.length);
  if (!hasCondition) return false;
  if (hint.whenMissingEvidenceIds?.some((id) => !room.unlockedEvidenceIds.includes(id))) {
    return true;
  }
  if (hint.whenMissingTestimonyIds?.some((id) => !room.unlockedTestimonyIds.includes(id))) {
    return true;
  }
  if (hint.whenMissingHiddenClueIds?.some((id) => !room.foundHiddenClueIds.includes(id))) {
    return true;
  }
  return false;
}

/**
 * Väljer den smartaste ledtråden för en etapp och nivå (1..3):
 * 1. Om stageHints har villkorsstyrda ledtrådar för nivån som matchar något gruppen ännu saknar väljs första träffen.
 * 2. Annars väljs första ovillkorliga stageHint för nivån.
 * 3. Annars första stageHint för nivån, eller fallback till stage.hints[level - 1].
 */
export function selectStageHint(stage: CaseStage, level: HintLevel, room: RoomState): RevealedHint {
  const candidates = (stage.stageHints ?? []).filter((item) => item.level === level);
  if (candidates.length > 0) {
    const conditional = candidates.find((item) => hintMatchesMissing(item, room));
    const fallback =
      candidates.find(
        (item) =>
          !item.whenMissingEvidenceIds?.length &&
          !item.whenMissingTestimonyIds?.length &&
          !item.whenMissingHiddenClueIds?.length,
      ) ?? candidates[0];
    const picked = conditional ?? fallback;
    return {
      level,
      text: picked.text,
      ...(picked.focusLabel ? { focusLabel: picked.focusLabel } : {}),
    };
  }
  const legacyText = stage.hints[level - 1] ?? stage.hints[stage.hints.length - 1] ?? "Granska era senaste bevis igen.";
  return { level, text: legacyText };
}

export function totalHintsUsed(room: RoomState): number {
  return Object.values(room.hintsUsed ?? {}).reduce((sum, count) => sum + Math.max(0, count), 0);
}

function resolveOptionDisplay(
  mystery: MysteryCase,
  field: "culprit" | "motive" | "weapon" | "scene",
  raw: string,
): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (field === "culprit") {
    const sp = mystery.suspects.find((s) => s.id === trimmed);
    if (sp) return sp.name;
  }
  const opts = CASE_PROSECUTION_OPTIONS[mystery.id];
  if (opts) {
    if (field === "motive") {
      for (const list of Object.values(opts.motivesBySuspect)) {
        const hit = list.find((o) => o.id === trimmed);
        if (hit) return hit.sv;
      }
    } else if (field === "weapon") {
      const hit = opts.weapons.find((o) => o.id === trimmed);
      if (hit) return hit.sv;
    } else if (field === "scene") {
      const hit = opts.scenes.find((o) => o.id === trimmed);
      if (hit) return hit.sv;
    }
  }
  return trimmed;
}

export function evaluateProsecution(mystery: MysteryCase, room: RoomState): ProsecutionEvaluation {
  const pick = room.lastProsecution;
  const allClues = mystery.evidence.flatMap((item) => item.photo?.hiddenClues ?? []);
  const foundClues = allClues.filter((clue) => room.foundHiddenClueIds.includes(clue.id)).map((clue) => clue.label);
  const missedClues = allClues.filter((clue) => !room.foundHiddenClueIds.includes(clue.id)).map((clue) => clue.label);

  if (!pick) {
    return {
      score: 0,
      max: 6,
      parts: [
        { id: "culprit", label: "Gärningsperson", mandatory: true, hit: false, groupAnswer: null },
        { id: "motive", label: "Motiv", mandatory: false, hit: false, groupAnswer: null },
        { id: "weapon", label: "Vapen eller tillvägagångssätt", mandatory: true, hit: false, groupAnswer: null },
        { id: "scene", label: "Brottsplats", mandatory: true, hit: false, groupAnswer: null },
        { id: "window", label: "Tidsfönster", mandatory: false, hit: false, groupAnswer: null },
        { id: "evidence", label: "Bärande bevis", mandatory: false, hit: false, groupAnswer: null },
      ],
      lines: ["Åtalet lades inte fram i sin helhet. Facit visar ändå vad som hade burit."],
      foundClues,
      missedClues,
    };
  }

  const grade = gradeProsecution(mystery, pick, "sv");
  const evidenceTitles = pick.evidenceIds
    .map((id) => mystery.evidence.find((item) => item.id === id)?.title ?? id)
    .filter(Boolean);

  const labelById: Record<ProsecutionPartEvaluation["id"], string> = {
    culprit: "Gärningsperson",
    motive: "Motiv",
    weapon: "Vapen eller tillvägagångssätt",
    scene: "Brottsplats",
    window: "Tidsfönster",
    evidence: "Bärande bevis",
  };
  const answerById: Record<ProsecutionPartEvaluation["id"], string | null> = {
    culprit: resolveOptionDisplay(mystery, "culprit", pick.culprit),
    motive: resolveOptionDisplay(mystery, "motive", pick.motive),
    weapon: resolveOptionDisplay(mystery, "weapon", pick.weapon),
    scene: resolveOptionDisplay(mystery, "scene", pick.scene),
    window: pick.window.trim() || null,
    evidence: evidenceTitles.length > 0 ? evidenceTitles.join(", ") : null,
  };

  const parts: ProsecutionPartEvaluation[] = grade.checks.map((check) => ({
    id: check.id,
    label: labelById[check.id],
    mandatory: check.mandatory,
    hit: check.passed,
    groupAnswer: answerById[check.id],
  }));

  return {
    score: grade.score,
    max: grade.max,
    parts,
    lines: parts.map((item) =>
      `${item.label}${item.mandatory ? " (obligatorisk)" : ""}: ${item.hit ? "håller" : "brister"}`,
    ),
    foundClues,
    missedClues,
  };
}

export function formatElapsedSwedish(minutes: number): string {
  const safe = Math.max(1, Math.round(minutes));
  if (safe < 60) return `${safe} min`;
  const hours = Math.floor(safe / 60);
  const rem = safe % 60;
  return rem === 0 ? `${hours} tim` : `${hours} tim ${rem} min`;
}

export function calculateInvestigatorGrade(
  mystery: MysteryCase,
  room: RoomState,
  evaluation: ProsecutionEvaluation,
  now: Date,
): InvestigatorGrade {
  const hintsCount = totalHintsUsed(room);
  const endIso = room.solvedAt ?? room.revealedAt ?? now.toISOString();
  const startMs = new Date(room.activatedAt).getTime();
  const endMs = new Date(endIso).getTime();
  const elapsedMinutes = Number.isFinite(startMs) && Number.isFinite(endMs)
    ? Math.max(1, Math.round(Math.max(0, endMs - startMs) / 60_000))
    : 1;
  const elapsedLabel = formatElapsedSwedish(elapsedMinutes);
  const solvedByProsecution = room.status === "solved";

  let rank: InvestigatorRank = "Aspirant";
  let subtitle = "Fallet avslutades via facit — bättre lycka i nästa aktmapp.";
  if (solvedByProsecution) {
    if (evaluation.score === 6 && hintsCount <= 2) {
      rank = "Kommissarie";
      subtitle = "Knivskarpt och metodiskt utredningsarbete hela vägen.";
    } else if ((evaluation.score === 6 && hintsCount <= 5) || (evaluation.score >= 5 && hintsCount <= 3)) {
      rank = "Kriminalinspektör";
      subtitle = "Stark och sammanhängande bevisföring som höll i rätten.";
    } else if (evaluation.score >= 5) {
      rank = "Utredare";
      subtitle = "Fallet är löst och åtalet bar hela vägen till dom.";
    } else {
      rank = "Aspirant";
      subtitle = "Ni tog er i mål men hade flera luckor i åtalet.";
    }
  }

  const hits = room.lastProsecution ? evaluation.parts.map((p) => p.hit) : evaluation.parts.map(() => null);
  const squares = hits.map((h) => (h === true ? "🟩" : h === false ? "🟥" : "⬜")).join("");
  const totalHiddenClues = evaluation.foundClues.length + evaluation.missedClues.length;

  const shareText = [
    `Stora Mysterier – ${mystery.title}`,
    `Utredargrad: ${rank}`,
    solvedByProsecution
      ? `Åtal: ${evaluation.score}/${evaluation.max} (${squares})`
      : `Avslutat via facit (${squares})`,
    `Tid: ${elapsedLabel} · Ledtrådar: ${hintsCount}`,
    "Spela på spela.veckansfall.se",
  ].join("\n");

  return {
    rank,
    subtitle,
    score: evaluation.score,
    maxScore: evaluation.max,
    hits,
    elapsedMinutes,
    elapsedLabel,
    totalHintsUsed: hintsCount,
    foundHiddenClues: evaluation.foundClues.length,
    totalHiddenClues,
    solvedByProsecution,
    shareText,
  };
}

export function buildResolutionView(mystery: MysteryCase, room: RoomState, now: Date): ResolutionView {
  const evaluation = evaluateProsecution(mystery, room);
  const grade = calculateInvestigatorGrade(mystery, room, evaluation, now);
  const sol = mystery.solution;
  const res = sol.resolution;

  const partById = new Map(evaluation.parts.map((part) => [part.id, part]));
  const keyEvidenceTitles = sol.prosecution.evidenceIds
    .map((id) => mystery.evidence.find((item) => item.id === id)?.title ?? id)
    .slice(0, 4)
    .join(", ");

  const culpritPart = partById.get("culprit")!;
  const motivePart = partById.get("motive")!;
  const weaponPart = partById.get("weapon")!;
  const scenePart = partById.get("scene")!;
  const windowPart = partById.get("window")!;
  const evidencePart = partById.get("evidence")!;

  const steps: ResolutionStepView[] = [
    {
      index: 0,
      id: "intro",
      kicker: "Steg 1 av 9 · Åtalet sammanfattat",
      title: grade.solvedByProsecution ? "Åtalet läggs fram" : "Utredningen sammanfattas",
      groupAnswer: room.lastProsecution
        ? `${evaluation.score} av ${evaluation.max} punkter höll i rätten`
        : "Inget åtal inlämnat före facit",
      correctAnswer: null,
      hit: null,
      explanation:
        res?.introText ??
        "Utredningen är avslutad. Nu går vi igenom åtalet punkt för punkt — från gärningsperson till nyckelbevis och slutbetyg.",
      highlights: [
        `Tid: ${grade.elapsedLabel}`,
        `Använda ledtrådar: ${grade.totalHintsUsed}`,
        `Dolda ledtrådar: ${grade.foundHiddenClues} av ${grade.totalHiddenClues}`,
      ],
    },
    {
      index: 1,
      id: "culprit",
      kicker: "Steg 2 av 9 · Gärningsman",
      title: "Vem stod bakom dådet?",
      groupAnswer: culpritPart.groupAnswer,
      correctAnswer: res?.culprit.correctLabel ?? sol.culpritName,
      hit: room.lastProsecution ? culpritPart.hit : null,
      explanation: res?.culprit.explanation ?? sol.brokenAlibi,
      highlights: [],
    },
    {
      index: 2,
      id: "motive",
      kicker: "Steg 3 av 9 · Motiv",
      title: "Varför måste offret tystas?",
      groupAnswer: motivePart.groupAnswer,
      correctAnswer: res?.motive.correctLabel ?? sol.motive,
      hit: room.lastProsecution ? motivePart.hit : null,
      explanation: res?.motive.explanation ?? sol.motive,
      highlights: [],
    },
    {
      index: 3,
      id: "weapon",
      kicker: "Steg 4 av 9 · Metod",
      title: "Hur genomfördes dådet?",
      groupAnswer: weaponPart.groupAnswer,
      correctAnswer: res?.weapon.correctLabel ?? sol.prosecution.weapon[0] ?? "Trubbigt våld",
      hit: room.lastProsecution ? weaponPart.hit : null,
      explanation: res?.weapon.explanation ?? sol.summary,
      highlights: [],
    },
    {
      index: 4,
      id: "scene",
      kicker: "Steg 5 av 9 · Brottsplats · Obligatorisk",
      title: "Var skedde överfallet?",
      groupAnswer: scenePart.groupAnswer,
      correctAnswer: res?.scene.correctLabel ?? sol.prosecution.scene[0] ?? mystery.location,
      hit: room.lastProsecution ? scenePart.hit : null,
      explanation: res?.scene.explanation ?? sol.decisive,
      highlights: [],
    },
    {
      index: 5,
      id: "window",
      kicker: "Steg 6 av 9 · Tidsfönster",
      title: "När slog klockan om?",
      groupAnswer: windowPart.groupAnswer,
      correctAnswer: res?.window.correctLabel ?? sol.prosecution.window[0] ?? "Rätt tidsfönster",
      hit: room.lastProsecution ? windowPart.hit : null,
      explanation: res?.window.explanation ?? sol.decisive,
      highlights: [],
    },
    {
      index: 6,
      id: "evidence",
      kicker: "Steg 7 av 9 · Nyckelbevis & kedjan",
      title: "Bevisen som låser fallet",
      groupAnswer: evidencePart.groupAnswer,
      correctAnswer: res?.evidence.correctLabel ?? keyEvidenceTitles,
      hit: room.lastProsecution ? evidencePart.hit : null,
      explanation: res?.evidence.explanation ?? sol.summary,
      highlights: sol.reveal,
    },
    {
      index: 7,
      id: "debrief",
      kicker: "Steg 8 av 9 · Genomgång",
      title: "Vad som faktiskt hände",
      groupAnswer: null,
      correctAnswer: null,
      hit: null,
      explanation: "Tidslinjen nedan bygger på utredningens facit. Listorna visar vilka bevis, vittnesmål och dolda spår laget hittade och vilka som blev kvar.",
      highlights: [],
    },
    {
      index: 8,
      id: "epilogue",
      kicker: "Steg 9 av 9 · Slutbetyg & epilog",
      title: `Utredargrad: ${grade.rank}`,
      groupAnswer: null,
      correctAnswer: null,
      hit: null,
      explanation: res?.epilogue ?? sol.summary,
      highlights: [
        `Åtal: ${grade.score} av ${grade.maxScore} rätt`,
        `Spelad tid: ${grade.elapsedLabel}`,
        `Använda ledtrådar: ${grade.totalHintsUsed}`,
      ],
    },
  ];

  const rawStep = typeof room.resolutionStep === "number" ? room.resolutionStep : 0;
  const currentStep = Math.min(RESOLUTION_STEP_COUNT - 1, Math.max(0, Math.trunc(rawStep)));

  return {
    currentStep,
    totalSteps: RESOLUTION_STEP_COUNT,
    steps,
    grade,
    audioUrl: res?.audioUrl ?? null,
    audioTranscript: res?.audioTranscript ?? null,
    debrief: buildDebrief(mystery, room),
    introVideoCandidates: introVideoCandidates(mystery),
  };
}
