import type { MysteryCase } from "../cases/types";

export const RESOLUTION_CLIP_ID = "resolution:epilogue";

export function testimonyClipId(suspectId: string): string {
  return `testimony:${suspectId}`;
}

export function parseTestimonyClipId(clipId: string): string | null {
  return clipId.startsWith("testimony:") ? clipId.slice("testimony:".length) : null;
}

export function resolveClip(
  mystery: MysteryCase,
  clipId: string,
): { url: string; kind: "evidence" | "testimony" | "resolution"; transcript: string | null } | null {
  if (clipId === RESOLUTION_CLIP_ID) {
    const res = mystery.solution.resolution;
    if (!res?.audioUrl) return null;
    return {
      url: res.audioUrl,
      kind: "resolution",
      transcript: res.audioTranscript ?? res.epilogue,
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
