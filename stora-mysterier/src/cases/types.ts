export type EvidenceKind =
  | "rapport"
  | "obduktion"
  | "kvitto"
  | "sms"
  | "karta"
  | "tidtabell"
  | "foto"
  | "ljud"
  | "anteckning"
  | "logg"
  | "bank"
  | "vittne"
  | "brev"
  | "register";

export interface CaseFragment {
  id: string;
  label: string;
  body: string;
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
  hints: string[];
  success: string;
}

export type CaseStage = DeductionStage | AccusationStage;

export interface AccusationOption {
  id: string;
  label: string;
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
