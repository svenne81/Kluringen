import { useSyncExternalStore } from "react";
import { en } from "./en";
import { sv, type TranslationKey } from "./sv";

export type Locale = "sv" | "en";
export type LocalizedString = string | { sv: string; en: string };
export type { TranslationKey };

export const LOCALE_STORAGE_KEY = "vf-stora-locale";

const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = { sv, en };

let memoryLocale: Locale = "sv";
const listeners = new Set<() => void>();

function normalizeLocale(raw: string | null | undefined): Locale {
  return raw === "en" ? "en" : "sv";
}

function readStoredLocale(): Locale {
  try {
    if (typeof localStorage !== "undefined") {
      const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === "sv" || stored === "en") return stored;
    }
  } catch {
    // Ignore storage access errors in private browsing or SSR/worker contexts.
  }
  return memoryLocale;
}

export function getLocale(): Locale {
  return readStoredLocale();
}

export function setLocale(next: Locale): void {
  const normalized = normalizeLocale(next);
  memoryLocale = normalized;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(LOCALE_STORAGE_KEY, normalized);
    }
  } catch {
    // Ignore storage access errors.
  }
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useLocale(): [Locale, (next: Locale) => void] {
  const locale = useSyncExternalStore(subscribeLocale, getLocale, () => "sv" as Locale);
  return [locale, setLocale];
}

export function t(
  key: TranslationKey,
  vars?: Record<string, string | number>,
  locale?: Locale,
): string {
  const active = locale ?? getLocale();
  const dict = DICTIONARIES[active] ?? DICTIONARIES.sv;
  let text = dict[key] ?? DICTIONARIES.sv[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}

export function pickLocalized(value: LocalizedString, locale?: Locale): string {
  if (typeof value === "string") return value;
  const active = locale ?? getLocale();
  return value[active] ?? value.sv;
}
