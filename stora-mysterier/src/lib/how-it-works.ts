import type { TranslationKey } from "../i18n/sv";

export type AppRoute = "admin" | "tack" | "presentkort" | "how-it-works" | "phone";

export const HOW_IT_WORKS_PATHS = ["/sa-funkar-det", "/how-it-works"] as const;

export function normalizeRoutePath(pathname: string): string {
  const clean = pathname.split("?")[0]?.split("#")[0] ?? "/";
  return clean.replace(/\/+$/, "") || "/";
}

export function isHowItWorksPath(pathname: string): boolean {
  const normalized = normalizeRoutePath(pathname);
  return (HOW_IT_WORKS_PATHS as readonly string[]).includes(normalized);
}

export function resolveAppRoute(pathname: string): AppRoute {
  const normalized = normalizeRoutePath(pathname);
  if (normalized === "/admin") return "admin";
  if (normalized === "/tack") return "tack";
  if (normalized === "/presentkort") return "presentkort";
  if (isHowItWorksPath(normalized)) return "how-it-works";
  return "phone";
}

export interface AudioSampleSpec {
  id: string;
  caseBadgeKey: TranslationKey;
  titleKey: TranslationKey;
  captionKey: TranslationKey;
  audioSrc: string;
  /** English clip used when the visitor has chosen EN. Falls back to audioSrc. */
  audioSrcEn?: string;
  photoSrc: string;
}

export const AUDIO_SAMPLES: readonly AudioSampleSpec[] = [
  {
    id: "grisslehamn-intro",
    caseBadgeKey: "how.sample1Badge",
    titleKey: "how.sample1Title",
    captionKey: "how.sample1Caption",
    audioSrc: "/audio/intros/grisslehamn-etapp-1.mp3",
    audioSrcEn: "/audio/en/grisslehamn/grisslehamn-etapp-1.mp3",
    photoSrc: "/photos/sodra-piren.jpg",
  },
  {
    id: "siljan-intro",
    caseBadgeKey: "how.sample2Badge",
    titleKey: "how.sample2Title",
    captionKey: "how.sample2Caption",
    audioSrc: "/audio/siljan/intro-etapp-1.mp3",
    audioSrcEn: "/audio/en/siljan/intro-etapp-1.mp3",
    photoSrc: "/cases/siljan/photo-bryggan.jpg",
  },
] as const;

export function audioSampleSrc(sample: AudioSampleSpec, locale: "sv" | "en"): string {
  return locale === "en" && sample.audioSrcEn ? sample.audioSrcEn : sample.audioSrc;
}
