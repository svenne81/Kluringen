import { getCase } from "../cases";
import type { CaseEvidence, MysteryCase } from "../cases/types";
import { connectedSlots, PRESENCE_MS, tvIsConnected } from "./engine";
import { fragmentIndexesForSlot } from "./split";
import type { RoomState, Viewer } from "./types";

export interface EvidenceView {
  id: string;
  title: string;
  kind: CaseEvidence["kind"];
  summary: string;
  body: string | null;
  split: boolean;
  fragmentBadge: string | null;
  fragments: { id: string; label: string; body: string; index: number; total: number }[];
  audioSrc: string | null;
  audioCaption: string | null;
  diagram: CaseEvidence["diagram"] | null;
  assembled: boolean;
}

export interface RoomView {
  code: string;
  status: RoomState["status"];
  version: number;
  caseTitle: string;
  caseSubtitle: string;
  intro: string;
  location: string;
  victim: string;
  playerCount: number | null;
  fragmentsReleased: boolean;
  you: null | { slot: number; name: string; isHost: boolean; actingHost: boolean };
  players: {
    slot: number;
    name: string;
    isHost: boolean;
    connected: boolean;
  }[];
  tv: RoomState["tv"] & { connectedHint: boolean; connected: boolean };
  evidence: EvidenceView[];
  suspects: MysteryCase["suspects"];
  testimonies: { id: string; suspectId: string; title: string; body: string }[];
  timeline: { id: string; time: string; title: string; detail: string }[];
  stages: {
    id: string;
    number: number;
    title: string;
    prompt: string;
    choices: { id: string; label: string }[];
    completed: boolean;
    open: boolean;
    hints: string[];
    hintsUsed: number;
  }[];
  lastInterrogation: RoomState["lastInterrogation"];
  solution: null | MysteryCase["solution"];
  expiresAt: string;
  consumed: boolean;
}

export function buildView(room: RoomState, viewer: Viewer, now: Date): RoomView {
  const mystery = getCase(room.caseId);
  const player =
    viewer.kind === "player" ? room.slots.find((slot) => slot.token === viewer.token) ?? null : null;
  const playerCount = room.playerCount ?? Math.max(room.slots.length, 1);
  const showAllFragments =
    room.fragmentsReleased ||
    playerCount <= 1 ||
    room.status === "solved" ||
    room.status === "revealed";

  const evidence = mystery.evidence
    .filter((item) => room.unlockedEvidenceIds.includes(item.id))
    .map((item) => viewEvidence(item, room, player?.slot ?? null, playerCount, showAllFragments, viewer.kind));

  const openStage = mystery.stages.find((stage) => !room.completedStageIds.includes(stage.id));
  const consumed = room.status === "solved" || room.status === "revealed";

  return {
    code: room.code,
    status: room.status,
    version: room.version,
    caseTitle: mystery.title,
    caseSubtitle: mystery.subtitle,
    intro: mystery.intro,
    location: mystery.location,
    victim: mystery.victim,
    playerCount: room.playerCount,
    fragmentsReleased: room.fragmentsReleased,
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
    evidence,
    suspects: mystery.suspects,
    testimonies: mystery.testimonies
      .filter((item) => room.unlockedTestimonyIds.includes(item.id))
      .map((item) => ({ id: item.id, suspectId: item.suspectId, title: item.title, body: item.body })),
    timeline: mystery.timeline
      .filter((item) => room.timelineEventIds.includes(item.id))
      .sort((a, b) => a.time.localeCompare(b.time))
      .map((item) => ({ id: item.id, time: item.time, title: item.title, detail: item.detail })),
    stages: mystery.stages.map((stage) => ({
      id: stage.id,
      number: stage.number,
      title: stage.title,
      prompt: stage.prompt,
      choices: stage.choices,
      completed: room.completedStageIds.includes(stage.id),
      open: openStage?.id === stage.id && room.status === "active",
      hints: stage.hints.slice(0, room.hintsUsed[stage.id] ?? 0),
      hintsUsed: room.hintsUsed[stage.id] ?? 0,
    })),
    lastInterrogation: room.lastInterrogation,
    solution: consumed ? mystery.solution : null,
    expiresAt: room.expiresAt,
    consumed,
  };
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
    summary: item.summary,
    body: revealBody ? item.body : null,
    split,
    fragmentBadge: badge,
    fragments: visible.map(({ fragment, index }) => ({
      id: fragment.id,
      label: fragment.label,
      body: fragment.body,
      index: index + 1,
      total: fragments.length,
    })),
    audioSrc: item.audioSrc ?? null,
    audioCaption: item.audioCaption ?? null,
    diagram: item.diagram ?? null,
    assembled: revealBody,
  };
}
