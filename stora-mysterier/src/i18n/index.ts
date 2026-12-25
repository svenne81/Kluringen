import { useSyncExternalStore } from "react";
import { en } from "./en";
import { sv, type TranslationKey } from "./sv";

export type Locale = "sv" | "en";
export type LocalizedString = string | { sv: string; en: string };
export type { TranslationKey };

export const LOCALE_STORAGE_KEY = "vf-stora-locale";

const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = { sv, en };

interface BrowserGlobals {
  document?: { documentElement?: { lang: string } };
  window?: { location?: { search?: string } };
  localStorage?: {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
  };
}

const env = globalThis as unknown as BrowserGlobals;

let memoryLocale: Locale = "sv";
let urlInitialized = false;
const listeners = new Set<() => void>();

function normalizeLocale(raw: string | null | undefined): Locale {
  return raw?.toLowerCase() === "en" ? "en" : "sv";
}

function syncDocumentLang(locale: Locale): void {
  try {
    if (env.document?.documentElement) {
      env.document.documentElement.lang = locale;
    }
  } catch {
    // Ignore DOM errors in worker/SSR contexts.
  }
}

export function initLocaleFromUrl(search?: string): Locale {
  try {
    const query = typeof search === "string" ? search : env.window?.location?.search ?? "";
    if (query) {
      const params = new URLSearchParams(query);
      const param = params.get("lang")?.toLowerCase();
      if (param === "en" || param === "sv") {
        memoryLocale = param;
        try {
          env.localStorage?.setItem(LOCALE_STORAGE_KEY, param);
        } catch {
          // Ignore storage errors.
        }
        syncDocumentLang(param);
        return param;
      }
    }
  } catch {
    // Ignore URL parsing errors.
  }
  const current = readStoredLocale();
  syncDocumentLang(current);
  return current;
}

function readStoredLocale(): Locale {
  if (!urlInitialized && env.window?.location?.search) {
    urlInitialized = true;
    try {
      const params = new URLSearchParams(env.window.location.search);
      const param = params.get("lang")?.toLowerCase();
      if (param === "en" || param === "sv") {
        memoryLocale = param;
        try {
          env.localStorage?.setItem(LOCALE_STORAGE_KEY, param);
        } catch {
          // Ignore storage errors.
        }
        syncDocumentLang(param);
        return param;
      }
    } catch {
      // Ignore URL errors.
    }
  }
  try {
    const stored = env.localStorage?.getItem(LOCALE_STORAGE_KEY);
    if (stored === "sv" || stored === "en") {
      syncDocumentLang(stored);
      return stored;
    }
  } catch {
    // Ignore storage access errors in private browsing or SSR/worker contexts.
  }
  syncDocumentLang(memoryLocale);
  return memoryLocale;
}

export function getLocale(): Locale {
  return readStoredLocale();
}

export function setLocale(next: Locale): void {
  const normalized = normalizeLocale(next);
  memoryLocale = normalized;
  urlInitialized = true;
  try {
    env.localStorage?.setItem(LOCALE_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage access errors.
  }
  syncDocumentLang(normalized);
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

export function formatCasePrice(priceOre: number, locale?: Locale): string {
  const active = locale ?? getLocale();
  if (priceOre <= 0) return active === "en" ? "Free" : "Gratis";
  if (active === "en") return "€12";
  return `${Math.round(priceOre / 100)} kr`;
}
