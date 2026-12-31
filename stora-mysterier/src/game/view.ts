import { buildVisibleCaseMap, getCaseMap, type VisibleCaseMap } from "../cases/maps";
import { getCaseProsecutionOptionsView } from "../cases/prosecution-options";
import { getCardAudioUrl } from "./card-audio";
import { localizeRoomView } from "../cases/localize";
import { isCaseDemo, requireCase } from "../cases/registry";
import type { Locale } from "../i18n";
import type { CaseEvidence, CaseStage, HintLevel, MysteryCase } from "../cases/types";
import { connectedSlots, DEFAULT_SOUNDSCAPE, evidenceVisibleAtStage, hydrateRoom, stageEvidenceReview, normalizeOnboarding, PRESENCE_MS, tvIsConnected } from "./engine";
import { fragmentIndexesForSlot } from "./split";
import {
  buildResolutionView,
  introVideoCandidates,
  evaluateProsecution,
  HINT_LEVEL_META,
  totalHintsUsed,
  type ResolutionView,
} from "./resolution";
import type { BoardFilter, BoardLink, BoardNote, RevealedHint, RoomState, SoundscapeState, Viewer } from "./types";

export interface EvidenceView {
  id: string;
  title: string;
  kind: CaseEvidence["kind"];
  stage: number;
  summary: string;
  body: string | null;
  split: boolean;
  fragmentBadge: string | null;
  fragments: { id: string; label: string; body: string; photo: string | null; index: number; total: number }[];
  audioSrc: string | null;
  audioCaption: string | null;
  diagram: CaseEvidence["diagram"] | null;
  assembled: boolean;
  smsThread: CaseEvidence["smsThread"] | null;
  table: CaseEvidence["table"] | null;
  stamp: string | null;
  source: string | null;
  exhibit: CaseEvidence["exhibit"] | null;
  photo: CaseEvidence["photo"] | null;
  labPending: string | null;
  /** Beviset är ett labbsvar som låsts upp via en labbegäran. */
  labResult: boolean;
  requestableFindingId: string | null;
  foundClueIds: string[];
}

export interface RoomView {
  code: string;
  caseId: string;
  isDemo: boolean;
  status: RoomState["status"];
  version: number;
  caseTitle: string;
  caseSubtitle: string;
  intro: string;
  introAudioUrl: string | null;
  location: string;
  victim: string;
  disclaimer: string;
  duration: string;
  /** Atmospheric intro clip for this case, if one exists. */
  introVideoUrl: string | null;
  introVideoCandidates: string[];
  playerCount: number | null;
  fragmentsReleased: boolean;
  credibility: number;
  you: null | { slot: number; name: string; isHost: boolean; actingHost: boolean };
  players: {
    slot: number;
    name: string;
    isHost: boolean;
    connected: boolean;
  }[];
  tv: RoomState["tv"] & { connectedHint: boolean; connected: boolean };
  boardLinks: BoardLink[];
  boardNotes: BoardNote[];
  boardFilter: BoardFilter;
  soundscape: SoundscapeState;
  /** Ljud spelas bara på TV:n (mobilerna tysta). */
  tvOnlyAudio: boolean;
  evidence: EvidenceView[];
  suspects: (MysteryCase["suspects"][number] & {
    note: { text: string; updatedAt: string; updatedBy: string } | null;
    cooldownUntil: string | null;
    dossierAudioUrl: string | null;
  })[];
  testimonies: { id: string; suspectId: string; title: string; body: string; audioSrc: string | null }[];
  map: VisibleCaseMap | null;
  timeline: {
    id: string;
    time: string;
    title: string;
    detail: string;
    unverified: boolean;
    sourceLabel: string | null;
    addedBy: string | null;
  }[];
  stages: {
    id: string;
    number: number;
    kind: CaseStage["kind"];
    title: string;
    prompt: string;
    placeholder: string | null;
    introAudioUrl: string | null;
    introAudioTranscript: string | null;
    completed: boolean;
    open: boolean;
    evidenceSeen: number;
    evidenceTotal: number;
    evidenceReady: boolean;
    hints: string[];
    hintsUsed: number;
    maxHints: number;
    nextHintLevel: HintLevel | null;
    revealedHints: RevealedHint[];
    hintLevels: {
      level: HintLevel;
      label: string;
      description: string;
      unlocked: boolean;
      locked: boolean;
      text: string | null;
      focusLabel: string | null;
    }[];
  }[];
  totalHintsUsed: number;
  lastInterrogation: RoomState["lastInterrogation"];
  lastCheckpoint: { stageId: string; ok: boolean; at: string } | null;
  lastAccusation: RoomState["lastAccusation"];
  lastProsecution: RoomState["lastProsecution"];
  foundHiddenClueIds: string[];
  labRequests: RoomState["labRequests"];
  prosecutionReport: null | {
    score: number;
    max: number;
    lines: string[];
    foundClues: string[];
    missedClues: string[];
  };
  prosecutionOptions: null | {
    motivesBySuspect: Record<string, { id: string; label: string }[]>;
    weapons: { id: string; label: string }[];
    scenes: { id: string; label: string }[];
  };
  accusation: null | {
    suspects: { id: string; label: string }[];
    motives: { id: string; label: string }[];
    decisiveOptions: { id: string; label: string }[];
  };
  solution: null | MysteryCase["solution"];
  resolution: ResolutionView | null;
  expiresAt: string;
  consumed: boolean;
  onboarding: {
    legacyUnlocked: boolean;
    briefingSeen: boolean;
    suspectsSeen: number;
    suspectsTotal: number;
    allSuspectsSeen: boolean;
    stage1EvidenceSeen: number;
    stage1EvidenceTotal: number;
    allStage1EvidenceSeen: boolean;
    unlockedTabs: {
      forhor: boolean;
      bevis: boolean;
      tidslinje: boolean;
      tavla: boolean;
      etapp: boolean;
      ledtrad: boolean;
    };
    unlockedTvViews: {
      misstankta: boolean;
      tavla: boolean;
      karta: boolean;
      tidslinje: boolean;
    };
    seenSuspectIds: string[];
    seenEvidenceIds: string[];
    seenTestimonyIds: string[];
    clickedGlowIds: string[];
  };
  missFeedback: string;
  cooldownFeedback: string;
}

/**
 * Klockslagslinjen ska visa tiderna när materialet är granskat. Händelser som bara
 * låses upp av ett vittnesmål (t.ex. alla tre i smakprov-vaxholm) visas därför också
 * när alla bevis som hör till det förhöret är granskade, inte bara efter konfrontationen.
 */
function reviewedUnlocksTimelineEvent(mystery: MysteryCase, room: RoomState, event: MysteryCase["timeline"][number]): boolean {
  if (event.unlockedBy.type !== "testimony") return false;
  const testimonyId = event.unlockedBy.id;
  const testimony = mystery.testimonies.find((t) => t.id === testimonyId);
  if (!testimony) return false;
  const ob = normalizeOnboarding(room.onboarding, room.status);
  if (room.unlockedTestimonyIds.includes(testimonyId) && ob.seenTestimonyIds.includes(testimonyId)) return true;
  const rules = mystery.interrogations.filter((rule) => rule.testimonyId === testimonyId);
  if (rules.length === 0) return false;
  return rules.some((rule) => {
    const ids = rule.evidenceIds.filter((id) => room.unlockedEvidenceIds.includes(id));
    return ids.length > 0 && ids.every((id) => ob.seenEvidenceIds.includes(id));
  });
}

export function buildView(roomInput: RoomState, viewer: Viewer, now: Date, locale: Locale = "sv"): RoomView {
  const room = hydrateRoom(roomInput);
  const mystery = requireCase(room.caseId);
  const player =
    viewer.kind === "player" ? room.slots.find((slot) => slot.token === viewer.token) ?? null : null;
  const playerCount = room.playerCount ?? Math.max(room.slots.length, 1);
  const showAllFragments =
    room.fragmentsReleased ||
    playerCount <= 1 ||
    room.status === "solved" ||
    room.status === "revealed";

  const evidence = mystery.evidence
    .filter((item) => evidenceVisibleAtStage(mystery, room, item.id))
    .map((item) => viewEvidence(item, room, player?.slot ?? null, playerCount, showAllFragments, viewer.kind));

  const openStage = mystery.stages.find((stage) => !room.completedStageIds.includes(stage.id));
  const consumed = room.status === "solved" || room.status === "revealed";
  const mapSpec = mystery.map ?? getCaseMap(mystery.id);
  const visibleMap = mapSpec
    ? buildVisibleCaseMap(
        mapSpec,
        room.unlockedEvidenceIds.filter((id) => evidenceVisibleAtStage(mystery, room, id)),
        consumed,
      )
    : null;
  const accusationOpen = openStage?.kind === "accusation" && room.status === "active";
  const ob = normalizeOnboarding(room.onboarding, room.status);
  const fullLegacy = Boolean(ob.legacyUnlocked || room.status === "solved" || room.status === "revealed");
  const onboardingComplete = Boolean(fullLegacy || room.completedStageIds.length > 0);
  const briefingSeen = onboardingComplete || ob.briefingSeen;
  const suspectsTotal = mystery.suspects.length;
  const suspectsSeen = mystery.suspects.filter((sp) => ob.seenSuspectIds.includes(sp.id)).length;
  const allSuspectsSeen = onboardingComplete || (briefingSeen && suspectsTotal > 0 && suspectsSeen >= suspectsTotal);
  const stage1Visible = mystery.evidence.filter((e) => e.stage === 1 && evidenceVisibleAtStage(mystery, room, e.id));
  const stage1EvidenceTotal = stage1Visible.length;
  const stage1EvidenceSeen = stage1Visible.filter((e) => ob.seenEvidenceIds.includes(e.id)).length;
  const allStage1EvidenceSeen =
    onboardingComplete || (allSuspectsSeen && (stage1EvidenceTotal === 0 || stage1EvidenceSeen >= stage1EvidenceTotal));
  const onboardingView = {
    legacyUnlocked: fullLegacy,
    briefingSeen,
    suspectsSeen,
    suspectsTotal,
    allSuspectsSeen,
    stage1EvidenceSeen,
    stage1EvidenceTotal,
    allStage1EvidenceSeen,
    unlockedTabs: {
      forhor: briefingSeen,
      bevis: allSuspectsSeen,
      tidslinje: allSuspectsSeen,
      tavla: allSuspectsSeen,
      etapp: allStage1EvidenceSeen,
      ledtrad: true,
    },
    unlockedTvViews: {
      misstankta: briefingSeen,
      tavla: allSuspectsSeen,
      karta: allSuspectsSeen,
      tidslinje: allSuspectsSeen,
    },
    seenSuspectIds: ob.seenSuspectIds,
    seenEvidenceIds: ob.seenEvidenceIds,
    seenTestimonyIds: ob.seenTestimonyIds,
    clickedGlowIds: ob.clickedGlowIds,
  };

  const result: RoomView = {
    code: room.code,
    caseId: mystery.id,
    isDemo: isCaseDemo(mystery),
    status: room.status,
    version: room.version,
    caseTitle: mystery.title,
    caseSubtitle: mystery.subtitle,
    intro: mystery.intro,
    introAudioUrl: getCardAudioUrl(locale, mystery.id, "intro", "briefing"),
    location: mystery.location,
    victim: mystery.victim,
    disclaimer: mystery.disclaimer,
    duration: mystery.duration,
    introVideoUrl: mystery.introVideoUrl ?? null,
    introVideoCandidates: introVideoCandidates(mystery),
    playerCount: room.playerCount,
    fragmentsReleased: room.fragmentsReleased,
    credibility: room.credibility,
    you: player
      ? {
          slot: player.slot,
          name: player.name,
          isHost: player.isHost,
          actingHost: player.slot === actingHostSlot(room, now),
        }
      : null,
    players: room.slots.map((slot) => ({
      slot: slot.slot,
      name: slot.name,
      isHost: slot.isHost,
      connected: now.getTime() - new Date(slot.lastSeenAt).getTime() <= PRESENCE_MS,
    })),
    tv: { ...room.tv, connectedHint: room.tv.paired, connected: tvIsConnected(room, now) },
    boardLinks: room.boardLinks ?? [],
    boardNotes: room.boardNotes ?? [],
    boardFilter: room.boardFilter ?? { kind: "all" },
    soundscape: room.soundscape ?? { ...DEFAULT_SOUNDSCAPE },
    tvOnlyAudio: room.tvOnlyAudio ?? true,
    evidence,
    suspects: mystery.suspects.map((suspect) => ({
      ...suspect,
      note: room.suspectNotes[suspect.id] ?? null,
      cooldownUntil: room.suspectCooldowns[suspect.id] ?? null,
      dossierAudioUrl: getCardAudioUrl(locale, mystery.id, "suspect", suspect.id),
    })),
    testimonies: mystery.testimonies
      .filter((item) => room.unlockedTestimonyIds.includes(item.id))
      .map((item) => ({ id: item.id, suspectId: item.suspectId, title: item.title, body: item.body, audioSrc: getCardAudioUrl(locale, mystery.id, "testimony", item.id) })),
    map: visibleMap,
    timeline: sortTimelineChronologically([
      ...mystery.timeline
        .filter((item) => room.timelineEventIds.includes(item.id) || reviewedUnlocksTimelineEvent(mystery, room, item))
        .map((item, index) => ({
          id: item.id,
          time: item.time,
          title: item.title,
          detail: item.detail,
          unverified: false,
          sourceLabel: null,
          addedBy: null,
          order: index,
        })),
      ...((room.playerTimeline ?? []).map((entry, index) => ({
        id: entry.id,
        time: entry.time,
        title: entry.note,
        detail: "",
        unverified: true,
        sourceLabel: entry.sourceTitle,
        addedBy: entry.createdBy,
        order: 1000 + index,
      }))),
    ]).map(({ order: _order, ...item }) => item),
    stages: mystery.stages.map((stage) => {
      const used = room.hintsUsed[stage.id] ?? 0;
      const maxHints = Math.min(3, Math.max(stage.hints.length, stage.stageHints?.length ? 3 : 0));
      const stored = room.revealedHints?.[stage.id] ?? [];
      const levels: HintLevel[] = ([1, 2, 3] as HintLevel[]).filter((lvl) => lvl <= maxHints);
      const hintLevels = levels.map((lvl) => {
        const unlocked = lvl <= used;
        const storedItem = stored.find((item) => item.level === lvl);
        const text = unlocked ? storedItem?.text ?? stage.hints[lvl - 1] ?? null : null;
        return {
          level: lvl,
          label: HINT_LEVEL_META[lvl].label,
          description: HINT_LEVEL_META[lvl].description,
          unlocked,
          locked: lvl > used + 1,
          text,
          focusLabel: unlocked ? storedItem?.focusLabel ?? null : null,
        };
      });
      const revealedHints: RevealedHint[] = hintLevels
        .filter((h) => h.unlocked && h.text)
        .map((h) => ({ level: h.level, text: h.text!, ...(h.focusLabel ? { focusLabel: h.focusLabel } : {}) }));
      const review = stageEvidenceReview(mystery, room, stage);
      const stageEvidenceTotal = review.total;
      const stageEvidenceSeen = review.seen;
      const stageCompleted = room.completedStageIds.includes(stage.id);
      // legacyUnlocked öppnar flikarna i äldre rum, men etappfrågan kräver ändå att
      // etappens bevis är granskade.
      const stageEvidenceReady = review.ready;
      return {
        id: stage.id,
        number: stage.number,
        kind: stage.kind,
        title: stage.title,
        prompt: stage.prompt,
        placeholder: stage.kind === "deduction" ? stage.placeholder : null,
        introAudioUrl: stage.introAudioUrl ?? null,
        introAudioTranscript: stage.introAudioTranscript ?? null,
        completed: stageCompleted,
        open: openStage?.id === stage.id && room.status === "active",
        evidenceSeen: stageEvidenceSeen,
        evidenceTotal: stageEvidenceTotal,
        evidenceReady: stageEvidenceReady,
        hints: revealedHints.map((h) => h.text),
        hintsUsed: used,
        maxHints,
        nextHintLevel: used < maxHints ? ((used + 1) as HintLevel) : null,
        revealedHints,
        hintLevels,
      };
    }),
    totalHintsUsed: totalHintsUsed(room),
    lastInterrogation: room.lastInterrogation,
    lastCheckpoint: room.lastCheckpoint ?? null,
    lastAccusation: room.lastAccusation,
    lastProsecution: room.lastProsecution,
    foundHiddenClueIds: room.foundHiddenClueIds,
    labRequests: room.labRequests,
    prosecutionReport: consumed ? buildProsecutionReport(mystery, room) : null,
    prosecutionOptions: getCaseProsecutionOptionsView(mystery.id, locale),
    accusation: accusationOpen
      ? {
          suspects: mystery.suspects.map((suspect) => ({ id: suspect.id, label: suspect.name })),
          motives: mystery.solution.motives,
          decisiveOptions: mystery.solution.decisiveOptions,
        }
      : consumed
        ? {
            suspects: mystery.suspects.map((suspect) => ({ id: suspect.id, label: suspect.name })),
            motives: mystery.solution.motives,
            decisiveOptions: mystery.solution.decisiveOptions,
          }
        : null,
    solution: consumed ? mystery.solution : null,
    resolution: consumed ? buildResolutionView(mystery, room, now) : null,
    expiresAt: room.expiresAt,
    consumed,
    onboarding: onboardingView,
    missFeedback: mystery.missFeedback,
    cooldownFeedback: mystery.cooldownFeedback,
  };
  return locale === "en" ? localizeRoomView(result, locale) : result;
}

function actingHostSlot(room: RoomState, now: Date): number {
  const connected = connectedSlots(room, now);
  const host = connected.find((slot) => slot.slot === room.hostSlot);
  if (host) return host.slot;
  return connected.sort((a, b) => a.slot - b.slot)[0]?.slot ?? room.hostSlot;
}

function viewEvidence(
  item: CaseEvidence,
  room: RoomState,
  slot: number | null,
  playerCount: number,
  showAllFragments: boolean,
  viewerKind: Viewer["kind"],
): EvidenceView {
  const fragments = item.fragments ?? [];
  const split = fragments.length > 0;
  let visible = fragments.map((fragment, index) => ({ fragment, index }));
  let assembled = true;
  let badge: string | null = null;

  if (split && !showAllFragments && viewerKind === "player" && slot) {
    const indexes = fragmentIndexesForSlot(fragments.length, playerCount, slot);
    visible = indexes.map((index) => ({ fragment: fragments[index], index }));
    assembled = false;
    const numbers = indexes.map((index) => index + 1);
    const labels = numbers.length <= 1 ? String(numbers[0] ?? "") : `${numbers.slice(0, -1).join(", ")} och ${numbers[numbers.length - 1]}`;
    badge = `Din del av beviset (Del ${labels} av ${fragments.length}) — prata ihop er eller lägg mobilerna bredvid varandra!`;
  } else if (split && viewerKind === "tv" && !showAllFragments) {
    const focused = room.tv.focusEvidenceId === item.id && room.tv.view === "bevis";
    if (!focused) {
      visible = [];
      assembled = false;
      badge = "Delat bevis — läs delarna på mobilerna, eller be gruppen visa alla delar.";
    }
  }

  const revealBody = !split || assembled || showAllFragments;
  return {
    id: item.id,
    title: item.title,
    kind: item.kind,
    stage: item.stage,
    summary: item.summary,
    body: revealBody ? item.body : null,
    split,
    fragmentBadge: badge,
    fragments: visible.map(({ fragment, index }) => ({
      id: fragment.id,
      label: fragment.label,
      body: fragment.body,
      photo: fragment.photo ?? null,
      index: index + 1,
      total: fragments.length,
    })),
    audioSrc: item.audioSrc ?? null,
    audioCaption: item.audioCaption ?? null,
    diagram: item.diagram ?? null,
    assembled: revealBody,
    smsThread: revealBody ? item.smsThread ?? null : null,
    table: revealBody ? item.table ?? null : null,
    stamp: item.stamp ?? null,
    source: item.source ?? null,
    exhibit: item.exhibit ?? null,
    photo: revealBody ? item.photo ?? null : null,
    labResult: isLabResult(room.caseId, item.id),
    labPending:
      item.lab && !evidenceVisibleAtStage(requireCase(room.caseId), room, item.lab.resultEvidenceId) ? item.lab.pendingText : null,
    // Labbet skickas automatiskt, så ingen knapp för att begära analys visas.
    requestableFindingId: null,
    foundClueIds: room.foundHiddenClueIds,
  };
}

function buildProsecutionReport(mystery: MysteryCase, room: RoomState) {
  const evaluation = evaluateProsecution(mystery, room);
  return {
    score: evaluation.score,
    max: evaluation.max,
    lines: evaluation.lines,
    foundClues: evaluation.foundClues,
    missedClues: evaluation.missedClues,
  };
}

const labResultCache = new Map<string, Set<string>>();
function isLabResult(caseId: string, evidenceId: string): boolean {
  let set = labResultCache.get(caseId);
  if (!set) {
    set = new Set<string>();
    const mystery = requireCase(caseId);
    for (const ev of mystery.evidence) if (ev.lab?.resultEvidenceId) set.add(ev.lab.resultEvidenceId);
    labResultCache.set(caseId, set);
  }
  return set.has(evidenceId);
}
/** Första klockslaget i en tidslinjetext, t.ex. "21:46–21:49" eller "21:36 & 21:41". */
export function timelineClockMinutes(time: string): number | null {
  const match = /(?:^|[^\d])(\d{1,2})[:.](\d{2})(?!\d)/.exec(time);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h > 23 || m > 59) return null;
  return h * 60 + m;
}

/**
 * Sorterar fasta och egna (overifierade) poster kronologiskt.
 * Poster utan klockslag (datum, månader) ligger först, i sin ursprungliga ordning.
 * Tider efter midnatt (före 05:00) hör till kvällen innan om fallet har kvällstider.
 */
export function sortTimelineChronologically<T extends { time: string; order: number }>(items: T[]): T[] {
  const clocks = items.map((item) => timelineClockMinutes(item.time));
  const hasEvening = clocks.some((mins) => mins !== null && mins >= 18 * 60);
  const key = (mins: number | null) => {
    if (mins === null) return -1;
    return hasEvening && mins < 5 * 60 ? mins + 1440 : mins;
  };
  return items
    .map((item, index) => ({ item, index, key: key(clocks[index]!) }))
    .sort((a, b) => a.key - b.key || a.item.order - b.item.order || a.index - b.index)
    .map((entry) => entry.item);
}
