import assert from "node:assert/strict";

type MemoryStore = {
  data: Map<string, string>;
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  clear(): void;
};

function memoryStorage(): MemoryStore {
  const data = new Map<string, string>();
  return {
    data,
    getItem(key) {
      return data.has(key) ? data.get(key)! : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
    clear() {
      data.clear();
    },
  };
}

const gtagCalls: unknown[][] = [];
const storage = memoryStorage();

function setSearch(search: string) {
  Object.defineProperty(globalThis, "location", {
    configurable: true,
    value: { search },
  });
}

function installBrowser(search = "") {
  storage.clear();
  gtagCalls.length = 0;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: storage,
  });
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: globalThis,
  });
  setSearch(search);
  (globalThis as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
    gtagCalls.push(args);
  };
}

installBrowser();

const {
  COOKIE_CONSENT_KEY,
  GA_MEASUREMENT_ID,
  getCookieConsent,
  restoreCookieConsent,
  setCookieConsent,
  trackEvent,
} = await import("./analytics");

assert.equal(GA_MEASUREMENT_ID, "G-6Y4V1PQ1X6");
assert.equal(COOKIE_CONSENT_KEY, "veckansfall_cookie_consent");

assert.equal(getCookieConsent(), null);

setCookieConsent("granted");
assert.equal(storage.getItem(COOKIE_CONSENT_KEY), "granted");
assert.equal(getCookieConsent(), "granted");
assert.deepEqual(gtagCalls.at(-1), [
  "consent",
  "update",
  {
    analytics_storage: "granted",
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
  },
]);

gtagCalls.length = 0;
setCookieConsent("denied");
assert.equal(getCookieConsent(), "denied");
assert.deepEqual(gtagCalls.at(-1), [
  "consent",
  "update",
  {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  },
]);

storage.setItem(COOKIE_CONSENT_KEY, "kanske");
assert.equal(getCookieConsent(), null);

storage.setItem(COOKIE_CONSENT_KEY, "granted");
gtagCalls.length = 0;
assert.equal(restoreCookieConsent(), "granted");
assert.deepEqual(gtagCalls.at(-1)?.[0], "consent");
assert.equal((gtagCalls.at(-1)?.[2] as { analytics_storage: string }).analytics_storage, "granted");

gtagCalls.length = 0;
trackEvent("puzzle_attempt", { week_id: "v1", day: "mon", attempt_number: 1, correct: false });
assert.deepEqual(gtagCalls, [
  ["event", "puzzle_attempt", { week_id: "v1", day: "mon", attempt_number: 1, correct: false }],
]);

gtagCalls.length = 0;
const gtagHolder = globalThis as unknown as { gtag?: (...args: unknown[]) => void };
delete gtagHolder.gtag;
trackEvent("puzzle_solved", { week_id: "v1", day: "mon", attempts_used: 1, used_hint: false, on_time: true });
assert.equal(gtagCalls.length, 0);

installBrowser("?test=1");
trackEvent("hint_used", { week_id: "v1", day: "tue" });
assert.equal(gtagCalls.length, 0);

installBrowser("?test=true");
trackEvent("share_clicked", { week_id: "v1", share_type: "week" });
assert.equal(gtagCalls.length, 0);

installBrowser("?test=1&foo=bar");
trackEvent("mystery_attempt", { week_id: "v2", attempt_number: 1, correct: true });
assert.equal(gtagCalls.length, 0);

installBrowser("");
trackEvent("bonus_clue_unlocked", { week_id: "v1" });
assert.deepEqual(gtagCalls, [["event", "bonus_clue_unlocked", { week_id: "v1" }]]);

console.log("Alla analyskontroller gick igenom.");
