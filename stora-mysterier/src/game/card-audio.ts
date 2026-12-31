import manifestJson from "../cases/card-audio-manifest.json";
import type { Locale } from "../i18n";

export type CardAudioKind = "intro" | "stage" | "suspect" | "evidence" | "testimony";

export interface CardAudioManifestEntry {
  url: string;
  hash: string;
  voice: string;
}

const MANIFEST = manifestJson as Record<string, CardAudioManifestEntry>;

export function cardAudioKey(
  locale: Locale,
  caseId: string,
  kind: CardAudioKind,
  id: string,
): string {
  return `${locale}:${caseId}:${kind}:${id}`;
}

export function getCardAudioManifest(): Record<string, CardAudioManifestEntry> {
  return MANIFEST;
}

export function getCardAudioEntry(
  locale: Locale,
  caseId: string,
  kind: CardAudioKind,
  id: string,
): CardAudioManifestEntry | null {
  return MANIFEST[cardAudioKey(locale, caseId, kind, id)] ?? null;
}

export function getCardAudioUrl(
  locale: Locale,
  caseId: string,
  kind: CardAudioKind,
  id: string,
  explicitUrl?: string | null,
): string | null {
  if (explicitUrl) return explicitUrl;
  return getCardAudioEntry(locale, caseId, kind, id)?.url ?? null;
}

/** Normaliserar text för TTS och stabil innehållshashning. */
export function normalizeSpeechText(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, ". ")
    .replace(/\n/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .replace(/\.\s*\./g, ".")
    .trim();
}

export function buildEvidenceSpeechText(title: string, summary: string, body: string): string {
  const b = body.trim();
  const s = summary.trim();
  const t = title.trim();
  if (b && b.length > 0) {
    return normalizeSpeechText(`${t}. ${b}`);
  }
  return normalizeSpeechText(`${t}. ${s}`);
}

export function buildTestimonySpeechText(title: string, body: string): string {
  return normalizeSpeechText(`${title.trim()}. ${body.trim()}`);
}

export function buildSuspectDossierSpeechText(
  locale: Locale,
  suspect: { name: string; age: number; role: string; profile: string; claimedAlibi: string },
): string {
  const alibiPrefix = locale === "en" ? "Claimed alibi:" : "Uppgivet alibi:";
  return normalizeSpeechText(
    `${suspect.name}, ${suspect.age}. ${suspect.role}. ${suspect.profile} ${alibiPrefix} ${suspect.claimedAlibi}`,
  );
}

const FEMALE_FIRST_NAMES = new Set([
  "ingrid", "astrid", "malin", "signe", "clara", "klara", "linnea", "ylva",
  "maja", "birgitta", "petra", "sofia", "karin", "eva", "cecilia", "anna",
  "emma", "sara", "lisa", "maria", "helena", "elin", "hanna", "johanna",
  "lovisa", "ebba", "alma", "freja", "vera", "agnes", "alva", "nora",
  "britta", "gunilla", "kerstin", "kristina", "margareta", "monica", "susanne",
  "ulrika", "viktoria", "charlotta", "hedvig", "louise", "beatrice", "rebecka",
  "tove", "kajsa", "frida", "ida", "stina", "nina", "pia", "asa", "åsa",
]);

export function isLikelyFemaleName(name: string): boolean {
  const first = name.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  return FEMALE_FIRST_NAMES.has(first);
}

export function pickFreeVoice(
  locale: Locale,
  kind: CardAudioKind,
  hint?: { evidenceKind?: string; speakerName?: string },
): string {
  const en = locale === "en";
  if (kind === "evidence" && (hint?.evidenceKind === "rattslakare" || hint?.evidenceKind === "obduktion")) {
    return en ? "en-US-JennyNeural" : "sv-SE-SofieNeural";
  }
  if ((kind === "testimony" || kind === "suspect") && hint?.speakerName && isLikelyFemaleName(hint.speakerName)) {
    return en ? "en-US-JennyNeural" : "sv-SE-SofieNeural";
  }
  return en ? "en-US-GuyNeural" : "sv-SE-MattiasNeural";
}
