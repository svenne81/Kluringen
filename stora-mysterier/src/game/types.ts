export type RoomStatus = "lobby" | "active" | "solved" | "revealed" | "expired";
export type CodeStatus = "unused" | RoomStatus;
export type TvView = "tavla" | "karta" | "misstankta" | "tidslinje" | "bevis" | "forhor";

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

/** Utsnitt av ett foto: skala, och panorering som andel av bildens bredd/höjd. */
export interface PhotoView {
  scale: number;
  x: number;
  y: number;
}

export type TvVideoKind = "intro" | "resolution";

export interface TvVideoState {
  id: number;
  kind: TvVideoKind;
  src: string;
  playing: boolean;
  /** Automatisk start av introt vid spelets början. */
  auto?: boolean;
  updatedAt: string;
}

export interface TvViewport {
  scale: number;
  /** Panorering som andel av ytans bredd/höjd (-1..1). */
  x: number;
  y: number;
}

/** Fjärrstyrning av TV-vyerna från mobilerna. Saknas i äldre rum. */
export interface TvRemoteState {
  map: TvViewport;
  clock: TvViewport;
  /** Skrolläge 0..1 för listvyer (misstänkta, tidslinje, förhör, fallbeskrivning, etappintro). */
  scroll: Partial<Record<"misstankta" | "tidslinje" | "forhor" | "briefing" | "intro", number>>;
  highlightLocationId: string | null;
  highlightPointId: string | null;
  highlightSuspectId: string | null;
  highlightTimelineId: string | null;
  highlightTestimonyId: string | null;
  /** Tidigare TV-vyer för "Tillbaka". */
  history: TvView[];
}

export interface TvState {
  remote?: TvRemoteState;
  /** Video som mobilerna styr på TV:n. Saknas i äldre rum. */
  video?: TvVideoState | null;
  paired: boolean;
  pairingCode: string | null;
  view: TvView;
  focusEvidenceId: string | null;
  audioUnlocked: boolean;
  /** Kort på tavlan som TV:n är inzoomad på (null = hela tavlan). Saknas i äldre rum. */
  boardFocusId?: string | null;
  /** Senaste zoom/panorering per foto (bevis-id) från mobilerna. Saknas i äldre rum. */
  photoViews?: Record<string, PhotoView>;
  /** Skrolläge 0..1 per kort (bevis-id) som mobilerna styr på TV:n. Saknas i äldre rum. */
  cardScroll?: Record<string, number>;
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

export interface RevealedHint {
  level: 1 | 2 | 3;
  text: string;
  focusLabel?: string;
}

export type BoardNoteColor = "yellow" | "pink" | "mint";
export type BoardFilterCategory = "suspects" | "photos" | "documents" | "audio" | "notes";

export interface BoardLink {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  createdBy: string;
  createdAt: string;
}

export interface BoardNote {
  id: string;
  text: string;
  color: BoardNoteColor;
  createdBy: string;
  createdAt: string;
}

export interface SoundscapeState {
  ambientEnabled: boolean;
  cuesEnabled: boolean;
  ambientVolume: number;
}

export type BoardFilter =
  | { kind: "all" }
  | { kind: "stage"; stage: number }
  | { kind: "category"; category: BoardFilterCategory };

export interface PlayerTimelineEntry {
  id: string;
  time: string;
  note: string;
  sourceKind: "evidence" | "testimony";
  sourceId: string;
  sourceTitle: string;
  createdAt: string;
  createdBy: string;
}

export interface OnboardingState {
  /** Äldre live-rum som startades före det guidade flödet behandlas som helt upplåsta. */
  legacyUnlocked?: boolean;
  /** Fallbeskrivningen har visats och bekräftats. */
  briefingSeen: boolean;
  /** Personmappar som öppnats eller lyssnats på. */
  seenSuspectIds: string[];
  /** Beviskort som öppnats, visats på TV eller lyssnats på. */
  seenEvidenceIds: string[];
  /** Vittnesmål som öppnats. */
  seenTestimonyIds: string[];
  /** Nyligen upplåsta knappar som redan klickats (slutar glöda). */
  clickedGlowIds: string[];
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
  /** Synkade, avslöjade ledtrådstexter per etapp och nivå. Saknas i äldre rum. */
  revealedHints?: Record<string, RevealedHint[]>;
  timelineEventIds: string[];
  /** Senaste inlämnade etappsvaret, så att fel svar kan visas på mobil och TV. Saknas i äldre rum. */
  lastCheckpoint?: { stageId: string; ok: boolean; at: string } | null;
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
  playerTimeline?: PlayerTimelineEntry[];
  /** Aktivt steg (0..7) i den dramatiska TV-upplösningen efter åtal/facit. Saknas i äldre rum. */
  resolutionStep?: number;
  /** Synkade röda trådar mellan kort på TV-korktavlan. Saknas i äldre rum. */
  boardLinks?: BoardLink[];
  /** Synkade egna post-it-lappar på TV-korktavlan. Saknas i äldre rum. */
  boardNotes?: BoardNote[];
  /** Synkat etapp-/kategorifilter på TV-korktavlan. Saknas i äldre rum. */
  boardFilter?: BoardFilter;
  /** Synkade inställningar för TV-ljudlandskap (bakgrundsatmosfär & ljudsignaler). Saknas i äldre rum. */
  soundscape?: SoundscapeState;
  /** Ljud (förhör, intro, upplösning, uppläsning) spelas bara på TV:n; mobilerna är tysta. Saknas = på (standard när en TV är kopplad). */
  tvOnlyAudio?: boolean;
  /** Guidat flöde och läst-spårning, synkat över mobiler och TV. Saknas i äldre rum. */
  onboarding?: OnboardingState;
}

export type CodeSource = "stripe" | "gift" | "admin" | "test";
export type OrderStatus = "pending" | "paid" | "refunded" | "failed";
export type EmailStatus = "pending" | "sent" | "skipped" | "error";

export interface CaseCodeRecord {
  code: string;
  caseId: string;
  createdAt: string;
  activatedAt: string | null;
  expiresAt: string | null;
  status: CodeStatus;
  roomId: string | null;
  source?: CodeSource;
  maxPlayers?: number;
  note?: string | null;
  orderId?: string | null;
  revokedAt?: string | null;
  /** Sista tidpunkt då koden får användas för att STARTA spelet (betalda koder: köp + 90 dagar). NULL/saknas = ingen gräns. */
  startExpiresAt?: string | null;
}

export interface OrderRecord {
  id: string;
  stripeSessionId: string | null;
  caseId: string;
  email: string;
  buyerName: string | null;
  amountOre: number;
  currency: string;
  status: OrderStatus;
  code: string | null;
  isGift: boolean;
  giftRecipientEmail: string | null;
  giftMessage: string | null;
  emailStatus: EmailStatus;
  emailError: string | null;
  emailSentAt: string | null;
  createdAt: string;
  paidAt: string | null;
  /** Spelpaket: alla fall i ordern (2 eller 3). NULL/saknas = enstaka köp (orders.case_id). */
  caseIds?: string[] | null;
  /** Spelpaket: alla genererade koder, en per fall. NULL/saknas = enstaka köp (orders.code). */
  codes?: OrderCodeEntry[] | null;
}

export interface OrderCodeEntry {
  caseId: string;
  code: string;
}

export type Viewer =
  | { kind: "player"; slot: number; token: string }
  | { kind: "tv"; token: string }
  | { kind: "public" };

export interface GameError {
  code: string;
  message: string;
}
