import type { MysteryCase } from "../cases/types";

export const RESOLUTION_CLIP_ID = "resolution:epilogue";

export function testimonyClipId(suspectId: string): string {
  return `testimony:${suspectId}`;
}

export function parseTestimonyClipId(clipId: string): string | null {
  return clipId.startsWith("testimony:") ? clipId.slice("testimony:".length) : null;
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
): {
  url: string;
  kind: "evidence" | "testimony" | "resolution" | "stage-intro";
  transcript: string | null;
  title?: string;
} | null {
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
    if (!stage?.introAudioUrl) return null;
    return {
      url: stage.introAudioUrl,
      kind: "stage-intro",
      transcript: stage.introAudioTranscript ?? null,
      title: stage.title,
    };
  }
  const suspectId = parseTestimonyClipId(clipId);
  if (suspectId) {
    const suspect = mystery.suspects.find((item) => item.id === suspectId);
    if (!suspect) return null;
    return { url: suspect.testimonyAudio.url, kind: "testimony", transcript: suspect.testimonyAudio.transcript };
  }
  const evidence = mystery.evidence.find((item) => item.id === clipId);
  if (!evidence?.audioSrc) return null;
  return { url: evidence.audioSrc, kind: "evidence", transcript: evidence.body };
}

export function speechText(transcript: string): string {
  return transcript.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
}
