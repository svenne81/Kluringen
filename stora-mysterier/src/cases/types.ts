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
  diagram?: "brygga";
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
}

export interface MysteryCase {
  id: string;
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
}
