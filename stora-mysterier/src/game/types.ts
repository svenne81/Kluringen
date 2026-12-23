export type RoomStatus = "lobby" | "active" | "solved" | "revealed" | "expired";
export type CodeStatus = "unused" | RoomStatus;
export type TvView = "tavla" | "misstankta" | "tidslinje" | "bevis" | "forhor";

export interface PlayerSlot {
  slot: 1 | 2 | 3 | 4;
  name: string;
  token: string;
  isHost: boolean;
  lastSeenAt: string;
}

export interface AudioState {
  clipId: string | null;
  playing: boolean;
  offsetMs: number;
  updatedAt: string;
}

export interface TvState {
  paired: boolean;
  pairingCode: string | null;
  view: TvView;
  focusEvidenceId: string | null;
  audioUnlocked: boolean;
  audio: AudioState;
  lastSeenAt: string | null;
}

export interface SuspectNote {
  text: string;
  updatedAt: string;
  updatedBy: string;
}

export interface AccusationPick {
  culpritId: string;
  motiveId: string;
  decisiveId: string;
}

export interface ProsecutionPick {
  culprit: string;
  motive: string;
  weapon: string;
  scene: string;
  window: string;
  evidenceIds: string[];
}

export interface LabRequest {
  findingId: string;
  requestedAtCount: number;
  ready: boolean;
}

export interface RoomState {
  id: string;
  code: string;
  caseId: string;
  status: RoomStatus;
  activatedAt: string;
  expiresAt: string;
  version: number;
  playerCount: number | null;
  hostSlot: number;
  slots: PlayerSlot[];
  fragmentsReleased: boolean;
  unlockedEvidenceIds: string[];
  unlockedTestimonyIds: string[];
  completedStageIds: string[];
  hintsUsed: Record<string, number>;
  timelineEventIds: string[];
  lastInterrogation: {
    suspectId: string;
    claimId?: string;
    evidenceIds?: string[];
    evidenceId?: string;
    ok: boolean;
    message: string;
    at: string;
  } | null;
  tv: TvState;
  solvedAt: string | null;
  revealedAt: string | null;
  credibility: number;
  suspectCooldowns: Record<string, string>;
  suspectNotes: Record<string, SuspectNote>;
  lastAccusation: AccusationPick | null;
  foundHiddenClueIds: string[];
  labRequests: LabRequest[];
  lastProsecution: ProsecutionPick | null;
}

export interface CaseCodeRecord {
  code: string;
  caseId: string;
  createdAt: string;
  activatedAt: string | null;
  expiresAt: string | null;
  status: CodeStatus;
  roomId: string | null;
}

export type Viewer =
  | { kind: "player"; slot: number; token: string }
  | { kind: "tv"; token: string }
  | { kind: "public" };

export interface GameError {
  code: string;
  message: string;
}
