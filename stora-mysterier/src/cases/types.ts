export type EvidenceKind =
  | "rapport"
  | "obduktion"
  | "rattslakare"
  | "brottsplats"
  | "kvitto"
  | "sms"
  | "karta"
  | "tidtabell"
  | "foto"
  | "cctv"
  | "ljud"
  | "anteckning"
  | "logg"
  | "bank"
  | "vittne"
  | "brev"
  | "register"
  | "lab"
  | "exhibit"
  | "urklipp";

export type ExhibitStyle = "receipt" | "note" | "document" | "object";

export interface CaseFragment {
  id: string;
  label: string;
  body: string;
  photo?: string;
}

export interface SmsMessage {
  sender: string;
  time: string;
  text: string;
  /** Valfri bubbelriktning i SMS-tråden ("out" = höger, "in" = vänster). Utelämnas för att automatiskt lägga första avsändaren till höger. */
  align?: "in" | "out";
}

export interface EvidenceTable {
  headers: string[];
  rows: string[][];
  meta?: string[];
}

export interface HiddenClue {
  id: string;
  label: string;
  x: number;
  y: number;
  radius: number;
}

export interface PhotoExhibit {
  src: string;
  alt: string;
  hiddenClues: HiddenClue[];
}

export interface LabSpec {
  pendingText: string;
  resultEvidenceId: string;
  unlockAfterClues: number;
  requestableFindingId?: string;
  coldTrail?: boolean;
}

export interface CaseEvidence {
  id: string;
  title: string;
  kind: EvidenceKind;
  stage: number;
  summary: string;
  body: string;
  fragments?: CaseFragment[];
  audioSrc?: string;
  audioCaption?: string;
  diagram?: string;
  smsThread?: SmsMessage[];
  table?: EvidenceTable;
  stamp?: string;
  source?: string;
  exhibit?: ExhibitStyle;
  photo?: PhotoExhibit;
  lab?: LabSpec;
  transcript?: string;
}

export interface AlibiClaim {
  id: string;
  label: string;
}

export interface TestimonyAudio {
  url: string;
  durationHint: string;
  transcript: string;
  voiceDirection: string;
}

export interface CaseSuspect {
  id: string;
  name: string;
  age: number;
  role: string;
  monogram: string;
  accent: string;
  portrait: string;
  profile: string;
  claimedAlibi: string;
  claims: AlibiClaim[];
  testimonyAudio: TestimonyAudio;
}

export interface CaseTestimony {
  id: string;
  suspectId: string;
  title: string;
  body: string;
  timelineEventId?: string;
}

export interface CaseInterrogation {
  id: string;
  suspectId: string;
  claimId: string;
  evidenceIds: string[];
  testimonyId: string;
  unlocksEvidenceIds?: string[];
  success: string;
}

export interface CaseTimelineEvent {
  id: string;
  time: string;
  title: string;
  detail: string;
  unlockedBy: { type: "evidence" | "testimony" | "stage"; id: string };
}

export interface RequirementPath {
  testimonyIds?: string[];
  evidenceIds?: string[];
  anyEvidenceIds?: string[];
  minUnlockedEvidence?: number;
}

export type HintLevel = 1 | 2 | 3;

export interface StageHint {
  level: HintLevel;
  text: string;
  /** Valfri villkorslogik: visas i första hand om gruppen ännu saknar något av dessa bevis/vittnesmål/dolda ledtrådar. */
  whenMissingEvidenceIds?: string[];
  whenMissingTestimonyIds?: string[];
  whenMissingHiddenClueIds?: string[];
  /** Kort etikett som visar vilken del av fallet ledtråden pekar mot (t.ex. "Obduktionen"). */
  focusLabel?: string;
}

export interface DeductionStage {
  id: string;
  number: number;
  kind: "deduction";
  title: string;
  prompt: string;
  placeholder: string;
  answers: string[];
  requiresTestimonyIds: string[];
  requiresEvidenceIds: string[];
  paths?: RequirementPath[];
  hints: string[];
  stageHints?: StageHint[];
  introAudioUrl?: string;
  introAudioTranscript?: string;
  success: string;
}

export interface AccusationStage {
  id: string;
  number: number;
  kind: "accusation";
  title: string;
  prompt: string;
  requiresTestimonyIds: string[];
  requiresEvidenceIds: string[];
  paths?: RequirementPath[];
  hints: string[];
  stageHints?: StageHint[];
  introAudioUrl?: string;
  introAudioTranscript?: string;
  success: string;
}

export type CaseStage = DeductionStage | AccusationStage;

export interface AccusationOption {
  id: string;
  label: string;
}

export interface ProsecutionKey {
  culprit: string[];
  motive: string[];
  weapon: string[];
  scene: string[];
  window: string[];
  evidenceIds: string[];
}

export interface ResolutionStepMeta {
  /** Kort, tydlig formulering av rätt svar för just denna punkt i åtalet. */
  correctLabel: string;
  /** Stämningsfull förklaring som visas på TV:n och i facit. */
  explanation: string;
}

export interface CaseResolution {
  /** Inledning på steg 1 ("Åtalet granskas"). */
  introText: string;
  culprit: ResolutionStepMeta;
  motive: ResolutionStepMeta;
  weapon: ResolutionStepMeta;
  scene: ResolutionStepMeta;
  window: ResolutionStepMeta;
  evidence: ResolutionStepMeta;
  /** Avslutande epilog på steg 8 (Slutbetyg & epilog). */
  epilogue: string;
  /** Valfri förgenererad uppläst sammanfattning (statisk MP3 i public/audio/). */
  audioUrl?: string;
  /** Transkription av den upplästa sammanfattningen. */
  audioTranscript?: string;
}

export interface CaseSolution {
  culpritId: string;
  culpritName: string;
  motiveId: string;
  decisiveId: string;
  brokenAlibi: string;
  motive: string;
  decisive: string;
  summary: string;
  reveal: string[];
  motives: AccusationOption[];
  decisiveOptions: AccusationOption[];
  prosecution: ProsecutionKey;
  resolution?: CaseResolution;
}

export type PublicationStatus = "published" | "upcoming" | "demo";
export type CaseStatus = "published" | "upcoming" | "draft" | "demo";

export interface CaseCatalogMeta {
  status: CaseStatus;
  publicationStatus?: PublicationStatus;
  locationLabel: string;
  durationLabel: string;
  playersLabel: string;
  priceOre: number;
  currency: "sek";
  teaser: string;
  highlights: string[];
  badge?: string;
  accentColor?: string;
  giftPlaceholder?: string;
}

export interface MysteryCase {
  id: string;
  isDemo?: boolean;
  publicationStatus?: PublicationStatus;
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  intro: string;
  victim: string;
  disclaimer: string;
  suspects: CaseSuspect[];
  evidence: CaseEvidence[];
  testimonies: CaseTestimony[];
  interrogations: CaseInterrogation[];
  timeline: CaseTimelineEvent[];
  stages: CaseStage[];
  solution: CaseSolution;
  missFeedback: string;
  cooldownFeedback: string;
  catalog: CaseCatalogMeta;
  map?: CaseMapSpec;
  /** Optional atmospheric Nordic noir intro clip (same file for sv and en), e.g. "/video/intros/grisslehamn-intro.mp4". */
  introVideoUrl?: string;
  /** Valfri upplösningsvideo. Om den saknas provas /video/resolutions/<kortnamn>-resolution.mp4 och /video/resolution-<caseId>.mp4. */
  resolutionVideoUrl?: string;
}

export type CaseMapLocationKind = "crime" | "camera" | "mast" | "ferry" | "landmark" | "hideout";
export type CaseMapRouteMode = "walk" | "car" | "ferry" | "train" | "cablecar";

export interface CaseMapLocation {
  id: string;
  label: string;
  sublabel?: string;
  kind: CaseMapLocationKind;
  /** Normalized SVG coordinates in 0..1000 x 0..560 */
  x: number;
  y: number;
  /** Evidence IDs that unlock this location on the map (hidden until unlocked for zero spoilers). */
  unlockEvidenceIds?: string[];
}

export interface CaseMapRoute {
  id: string;
  from: string;
  to: string;
  distanceLabel: string;
  timeLabel: string;
  mode: CaseMapRouteMode;
  /** Optional evidence IDs that unlock this route; also hidden if either endpoint is locked. */
  unlockEvidenceIds?: string[];
}

export interface CaseMapWaterLabel {
  text: string;
  x: number;
  y: number;
  rotate?: number;
}

export interface CaseMapSpec {
  regionLabel: string;
  /** Stylized editorial Nordic-noir water/coastline SVG path(s) in 0..1000 x 0..560 */
  waterPaths: string[];
  /** Optional decorative contour/road/ring-wall/bridge SVG paths */
  contourPaths?: string[];
  /** Optional water/sea/lake names rendered in cartographic italics */
  waterLabels?: CaseMapWaterLabel[];
  locations: CaseMapLocation[];
  routes: CaseMapRoute[];
}
