import linesJson from "../cases/testimony-voice-lines.json";
import manifestJson from "../cases/testimony-voice-manifest.json";
import type { Locale } from "../i18n";

/**
 * Förstapersonsrepliker (ElevenLabs) för vittnesmål.
 * Repliken spelas först med personens egen röst, därefter kortets vanliga
 * uppläsning med gratisrösten. Själva korttexten ändras inte.
 */

export interface TestimonyVoiceLine {
  speaker: string;
  text: string;
  voiceId: string;
  voiceName: string;
  model: string;
  chars: number;
  url: string;
  hash: string;
}

export interface TestimonyVoiceManifestEntry {
  url: string;
  hash: string;
  voiceId: string;
  model: string;
}

const LINES = (linesJson as { lines: Record<string, TestimonyVoiceLine> }).lines;
const MANIFEST = manifestJson as Record<string, TestimonyVoiceManifestEntry>;

export function testimonyVoiceKey(locale: Locale, caseId: string, testimonyId: string): string {
  return `${locale}:${caseId}:testimony:${testimonyId}`;
}

export function getTestimonyVoiceLines(): Record<string, TestimonyVoiceLine> {
  return LINES;
}

export function getTestimonyVoiceLine(locale: Locale, caseId: string, testimonyId: string): TestimonyVoiceLine | null {
  return LINES[testimonyVoiceKey(locale, caseId, testimonyId)] ?? null;
}

/**
 * URL till den genererade repliken, men bara om den finns och är aktuell
 * (manifestets hash matchar text + röst + modell). Annars null, och kortet
 * spelas upp precis som tidigare.
 */
export function getTestimonyVoiceUrl(locale: Locale, caseId: string, testimonyId: string): string | null {
  const key = testimonyVoiceKey(locale, caseId, testimonyId);
  const line = LINES[key];
  const entry = MANIFEST[key];
  if (!line || !entry) return null;
  if (entry.hash !== line.hash) return null;
  return entry.url;
}

/** Spelordningen för ett vittnesmål: repliken först (om den finns), sedan kortets uppläsning. */
export function testimonyPlaybackQueue(
  voiceUrl: string | null | undefined,
  narrationUrl: string | null | undefined,
): string[] {
  return [voiceUrl, narrationUrl].filter((url): url is string => Boolean(url));
}
