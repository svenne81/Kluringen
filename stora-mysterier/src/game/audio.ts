import type { MysteryCase } from "../cases/types";
import type { Locale } from "../i18n";
import { getCardAudioUrl } from "./card-audio";

export const RESOLUTION_CLIP_ID = "resolution:epilogue";
export const BRIEFING_CLIP_ID = "intro:briefing";

export function testimonyClipId(suspectId: string): string {
  return `testimony:${suspectId}`;
}

export function parseTestimonyClipId(clipId: string): string | null {
  return clipId.startsWith("testimony:") ? clipId.slice("testimony:".length) : null;
}

export function suspectDossierClipId(suspectId: string): string {
  return `suspect-dossier:${suspectId}`;
}

export function testimonyCardClipId(testimonyId: string): string {
  return `testimony-card:${testimonyId}`;
}

export function stageIntroClipId(stageNumber: number): string {
  return `stage-intro:${stageNumber}`;
}

export function parseStageIntroClipId(clipId: string): number | null {
  if (!clipId.startsWith("stage-intro:")) return null;
  const num = Number(clipId.slice("stage-intro:".length));
  return Number.isInteger(num) && num >= 1 ? num : null;
}

export function resolveClip(
  mystery: MysteryCase,
  clipId: string,
  locale: Locale = "sv",
): {
  url: string;
  kind: "evidence" | "testimony" | "resolution" | "stage-intro";
  transcript: string | null;
  title?: string;
} | null {
  if (clipId === BRIEFING_CLIP_ID) {
    const url = getCardAudioUrl(locale, mystery.id, "intro", "briefing") ?? mystery.stages[0]?.introAudioUrl ?? null;
    if (!url) return null;
    return { url, kind: "stage-intro", transcript: mystery.intro, title: mystery.title };
  }
  if (clipId === RESOLUTION_CLIP_ID) {
    const res = mystery.solution.resolution;
    if (!res?.audioUrl) return null;
    return {
      url: res.audioUrl,
      kind: "resolution",
      transcript: res.audioTranscript ?? res.epilogue,
    };
  }
  const stageNumber = parseStageIntroClipId(clipId);
  if (stageNumber !== null) {
    const stage = mystery.stages.find((item) => item.number === stageNumber);
    const url = getCardAudioUrl(locale, mystery.id, "stage", String(stageNumber), stage?.introAudioUrl);
    if (!stage || !url) return null;
    return {
      url,
      kind: "stage-intro",
      transcript: stage.introAudioTranscript ?? null,
      title: stage.title,
    };
  }
  if (clipId.startsWith("suspect-dossier:")) {
    const sid = clipId.slice("suspect-dossier:".length);
    const suspect = mystery.suspects.find((item) => item.id === sid);
    const url = getCardAudioUrl(locale, mystery.id, "suspect", sid);
    if (!suspect || !url) return null;
    return { url, kind: "testimony", transcript: suspect.profile, title: suspect.name };
  }
  if (clipId.startsWith("testimony-card:")) {
    const tid = clipId.slice("testimony-card:".length);
    const test = mystery.testimonies.find((item) => item.id === tid);
    const url = getCardAudioUrl(locale, mystery.id, "testimony", tid);
    if (!test || !url) return null;
    return { url, kind: "testimony", transcript: test.body, title: test.title };
  }
  const suspectId = parseTestimonyClipId(clipId);
  if (suspectId) {
    const suspect = mystery.suspects.find((item) => item.id === suspectId);
    if (!suspect) return null;
    return { url: suspect.testimonyAudio.url, kind: "testimony", transcript: suspect.testimonyAudio.transcript };
  }
  const evidence = mystery.evidence.find((item) => item.id === clipId);
  if (!evidence) return null;
  const evUrl = getCardAudioUrl(locale, mystery.id, "evidence", evidence.id, evidence.audioSrc);
  if (!evUrl) return null;
  return { url: evUrl, kind: "evidence", transcript: evidence.body, title: evidence.title };
}

export function speechText(transcript: string): string {
  return transcript.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
}
