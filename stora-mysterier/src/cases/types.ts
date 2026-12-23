export type EvidenceKind =
  | "rapport"
  | "kvitto"
  | "sms"
  | "karta"
  | "tidtabell"
  | "foto"
  | "ljud"
  | "anteckning";

export interface CaseFragment {
  id: string;
  label: string;
  body: string;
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
}

export interface CaseSuspect {
  id: string;
  name: string;
  role: string;
  monogram: string;
  accent: string;
  profile: string;
  claimedAlibi: string;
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
  evidenceId: string;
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

export interface CaseStage {
  id: string;
  number: number;
  title: string;
  prompt: string;
  choices: { id: string; label: string }[];
  answerId: string;
  requiresTestimonyIds: string[];
  hints: string[];
  success: string;
}

export interface CaseSolution {
  culpritId: string;
  culpritName: string;
  brokenAlibi: string;
  motive: string;
  summary: string;
  reveal: string[];
}

export interface MysteryCase {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  intro: string;
  victim: string;
  suspects: CaseSuspect[];
  evidence: CaseEvidence[];
  testimonies: CaseTestimony[];
  interrogations: CaseInterrogation[];
  timeline: CaseTimelineEvent[];
  stages: CaseStage[];
  solution: CaseSolution;
  missFeedback: string;
}
