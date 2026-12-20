import { GA_MEASUREMENT_ID } from "../config/monetization";
import { isPreviewQuery } from "../game/calendar";

export { GA_MEASUREMENT_ID };

export const COOKIE_CONSENT_KEY = "veckansfall_cookie_consent";

export type CookieConsentChoice = "granted" | "denied";

const CONSENT_KEYS = ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization"] as const;

type ConsentValue = CookieConsentChoice;

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
}

function consentPayload(choice: ConsentValue): Record<(typeof CONSENT_KEYS)[number], ConsentValue> {
  return {
    analytics_storage: choice,
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  };
}

function readStorage(): Storage | null {
  try {
    if (typeof localStorage === "undefined") return null;
    return localStorage;
  } catch {
    return null;
  }
}

function getGtag(): GtagFn | null {
  if (typeof window === "undefined") return null;
  return typeof window.gtag === "function" ? window.gtag : null;
}

/** Hidden owner preview: `?test=1` or `?test=true`. */
export function isAnalyticsPreviewMode(search = typeof window === "undefined" ? "" : window.location.search): boolean {
  return isPreviewQuery(search);
}

export function getCookieConsent(): CookieConsentChoice | null {
  const storage = readStorage();
  if (!storage) return null;
  try {
    const value = storage.getItem(COOKIE_CONSENT_KEY);
    if (value === "granted" || value === "denied") return value;
    return null;
  } catch {
    return null;
  }
}

function applyConsentUpdate(choice: CookieConsentChoice): void {
  const gtag = getGtag();
  if (!gtag) return;
  gtag("consent", "update", consentPayload(choice));
}

/** Restore a previously saved choice so returning visitors are not asked again. */
export function restoreCookieConsent(): CookieConsentChoice | null {
  const saved = getCookieConsent();
  if (saved) applyConsentUpdate(saved);
  return saved;
}

export function setCookieConsent(choice: CookieConsentChoice): void {
  const storage = readStorage();
  try {
    storage?.setItem(COOKIE_CONSENT_KEY, choice);
  } catch {
    /* Private mode can block storage; Consent Mode can still be updated for this visit. */
  }
  applyConsentUpdate(choice);
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>): void {
  if (isAnalyticsPreviewMode()) return;
  const gtag = getGtag();
  if (!gtag) return;
  if (params) gtag("event", eventName, params);
  else gtag("event", eventName);
}
