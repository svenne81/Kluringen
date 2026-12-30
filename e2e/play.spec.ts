import { expect, test } from "@playwright/test";

const SHARE = [
  "🔎 VECKANS FALL · 2026-V51",
  "🟨🟨🟨🟨🟨 → ✅ Fallet uppklarat på 2 försök!",
  "Mysteriet är uppklarat! Klarar du veckans fall?",
  "",
  "Veckansfall.se – för dig som gillar små klurigheter till vardagens kafferast eller ett mysterium till helgfrukosten!",
  "👉 https://veckansfall.se",
].join("\n");

const STORAGE_KEY = "veckansfall.v2";

async function noHorizontalScroll(page: import("@playwright/test").Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
}

async function dismissIntro(page: import("@playwright/test").Page) {
  const intro = page.getByTestId("dismiss-intro");
  if (await intro.isVisible()) await intro.click();
}

async function openWeek1InPreview(page: import("@playwright/test").Page, query = "test=1") {
  await page.goto(`/?${query}`);
  await dismissIntro(page);
  await expect(page.getByTestId("preview-note")).toBeVisible();
  await expect(page.getByTestId("mode-status")).toContainText("Förhandsvisning");
  await page.getByTestId("archive-v1").click();
}

async function expectNoPublicModeControls(page: import("@playwright/test").Page) {
  await expect(page.getByTestId("testmode-switch")).toHaveCount(0);
  await expect(page.getByText("Testläge")).toHaveCount(0);
  await expect(page.getByText("Kalenderläge")).toHaveCount(0);
  await expect(page.getByText("testläge")).toHaveCount(0);
  await expect(page.getByText("kalenderläget")).toHaveCount(0);
}

test.beforeEach(async ({ context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await context.addInitScript(() => {
    if (sessionStorage.getItem("e2e-keep-cookie-banner") === "1") return;
    if (localStorage.getItem("veckansfall_cookie_consent")) return;
    localStorage.setItem("veckansfall_cookie_consent", "denied");
  });
});

test("spelar hela veckan på mobil, delar och nollställer", async ({ page }) => {
  await page.goto("/?test=1");
  await expect(page.getByRole("heading", { name: "Veckans Fall", exact: true })).toBeVisible();
  await expect(page.getByTestId("intro-banner")).toBeVisible();
  await expect(page.getByTestId("how-it-works")).toContainText("dagens kluring");
  await expect(page.getByTestId("how-it-works")).toContainText("veckans deckarmysterium");
  await expect(page.getByTestId("how-it-works")).toContainText("utan hjälpledtråd");
  await expect(page.getByTestId("ad-slot")).toBeVisible();
  await noHorizontalScroll(page);

  await openWeek1InPreview(page);
  await expect(page.getByTestId("day-fri")).toBeEnabled();
  await expect(page.getByTestId("day-weekend")).toBeEnabled();

  await page.getByTestId("day-mon").click();
  await expect(page.getByTestId("attempt-meter")).toContainText("3 försök kvar av 3");
  await page.getByTestId("answer-input").fill("saga");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("feedback")).toContainText("fem");
  await expect(page.getByTestId("attempt-meter")).toContainText("2 försök kvar av 3");
  await page.getByTestId("answer-input").fill("Sagan");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-mon")).toContainText("gräddvit");
  await expect(page.getByTestId("solve-bonus-note")).toContainText("första försöket");
  await expect(page.getByText("Ledtråd 1 av 5")).toBeVisible();
  await expect(page.getByTestId("share-card")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Dela dina framsteg" })).toBeVisible();
  await expect(page.getByTestId("share-challenge")).toHaveText("Utmana en vän");
  await expect(page.getByTestId("share-text")).toContainText("🔎 VECKANS FALL · 2026-V51");
  await expect(page.getByTestId("share-text")).toContainText("Ännu en ledtråd till helgens mysterium! Spåren tätnar.");
  await expect(page.getByTestId("share-text")).not.toContainText("Helgmysteriet:");
  await expect(page.getByTestId("share-text")).not.toContainText("Olöst");

  await page.getByRole("button", { name: "Fortsätt till tisdag" }).click();
  await page.getByTestId("answer-input").fill("Det var Gustaf.");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-tue")).toContainText("marinblå");
  await expect(page.getByTestId("share-challenge")).toBeVisible();

  await page.getByRole("button", { name: "Fortsätt till onsdag" }).click();
  await page.getByTestId("answer-input").fill("skogen");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-wed")).toContainText("svart");

  await page.getByRole("button", { name: "Fortsätt till torsdag" }).click();
  await page.getByTestId("answer-input").fill("Disa, Agnes, Carl, Berit och Einar.");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-thu")).toContainText("Maja");

  await page.getByRole("button", { name: "Fortsätt till fredag" }).click();
  await page.getByTestId("answer-input").fill("hemlig");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-fri")).toContainText("rostbrun");

  await page.getByRole("button", { name: "Fortsätt till helgmysteriet" }).click();
  await expect(page.getByRole("heading", { name: "Bevistavla" })).toBeVisible();
  for (const id of ["mon", "tue", "wed", "thu", "fri"]) {
    await expect(page.getByTestId(`clue-${id}`)).not.toContainText("Låses upp");
  }
  await expect(page.getByText("Alla fem ledtrådarna är upplåsta")).toBeVisible();
  await expect(page.getByTestId("clue-bonus")).toContainText("första försöket");
  await expect(page.getByTestId("bonus-status")).toContainText("går inte längre att låsa upp");
  await expect(page.getByTestId("attempt-meter")).toContainText("5 försök kvar av 5");
  await noHorizontalScroll(page);

  await page.getByRole("radio", { name: /Elin Vinter/ }).check();
  await page.getByRole("radio", { name: /musikrummet, men satt i biblioteket/ }).check();
  await page.getByTestId("weekend-submit").click();
  await expect(page.getByTestId("weekend-feedback")).toContainText("stämmer inte");
  await expect(page.getByTestId("attempt-meter")).toContainText("4 försök kvar av 5");

  await page.getByRole("radio", { name: /Nils Berg/ }).check();
  await page.getByRole("radio", { name: /matsalen, men satt i biblioteket/ }).check();
  await page.getByTestId("weekend-submit").click();
  await expect(page.getByTestId("weekend-solved")).toContainText("Fallet är löst");
  await expect(page.getByText("Nils Berg", { exact: false }).first()).toBeVisible();
  await expect(page.getByTestId("share-text")).toHaveText(SHARE);
  await expect(page.getByTestId("share-challenge")).toBeVisible();
  await expect(page.getByTestId("affiliate-card")).toHaveCount(0);

  await page.getByTestId("copy-result").click();
  await expect(page.getByRole("status").filter({ hasText: "Kopierat" })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(SHARE);

  await page.reload();
  await expect(page.getByRole("heading", { name: "Veckans Fall", exact: true })).toBeVisible();
  await page.getByTestId("archive-v1").click();
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("weekend-solved")).toBeVisible();
  await expect(page.getByTestId("clue-fri")).toContainText("Nils inte bar");

  await page.getByTestId("reset-week").click();
  await page.getByTestId("confirm-reset").click();
  await expect(page.getByRole("status").filter({ hasText: "nollställd" })).toBeVisible();
  await expect(page.getByTestId("day-mon")).toContainText("Öppen");
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("clue-mon")).toContainText("Låses upp när måndagens");
});

test("vanligt besök visar ingen lägesväxlare och följer kalendern", async ({ page }) => {
  await page.goto("/");
  await dismissIntro(page);
  await expectNoPublicModeControls(page);
  await expect(page.getByTestId("preview-note")).toHaveCount(0);
  await expect(page.getByTestId("reset-week")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Nollställ veckan" })).toHaveCount(0);
  await expect(page.getByTestId("mode-status")).not.toContainText("Förhandsvisning");

  const today = await page.getByTestId("mode-status").getAttribute("data-day");
  const week = await page.getByTestId("mode-status").getAttribute("data-week");

  if (week === "v1" && today === "sun") {
    await expect(page.getByTestId("day-weekend")).toBeEnabled();
    await expect(page.getByTestId("day-mon")).toBeEnabled();
    await expect(page.getByTestId("archive-v2")).toHaveCount(0);
  } else if (today === "fri") {
    await expect(page.getByTestId("day-mon")).toBeEnabled();
    await expect(page.getByTestId("day-fri")).toBeEnabled();
    await expect(page.getByTestId("day-weekend")).toBeDisabled();
    await expect(page.getByTestId("day-weekend")).toContainText("Öppnas på lördag");
  } else if (today === "sat" || today === "sun") {
    await expect(page.getByTestId("day-weekend")).toBeEnabled();
    await expect(page.getByTestId("day-mon")).toBeEnabled();
  } else if (today === "mon") {
    await expect(page.getByTestId("day-mon")).toBeEnabled();
    await expect(page.getByTestId("day-tue")).toBeDisabled();
    await expect(page.getByTestId("day-weekend")).toBeDisabled();
  }

  await expect(page.getByTestId("archive")).not.toContainText("Testläge");
  await expect(page.getByTestId("archive")).toContainText("Kommande veckor öppnas på måndagen");

  await expect(page.getByTestId("nav-about")).toBeVisible();
  await expect(page.getByTestId("nav-contact")).toBeVisible();
  await expect(page.getByTestId("about-link")).toBeVisible();
  await expect(page.getByTestId("contact-link")).toBeVisible();
  await expect(page.getByTestId("archive")).toBeVisible();

  await expect(page.getByTestId("privacy-link")).toHaveAttribute("href", "/integritetspolicy/");
  await page.getByTestId("cookie-settings").click();
  await page.getByTestId("cookie-privacy-link").click();
  await expect(page.getByTestId("privacy-view")).toContainText("localStorage");
  await expect(page.getByTestId("privacy-view")).toContainText("AdSense");
  await expect(page.getByTestId("privacy-view")).toContainText("Google Analytics 4");
  await expect(page.getByTestId("privacy-view")).toContainText("Cookieinställningar");
  await expect(page.getByTestId("privacy-view")).toContainText("info@veckansfall.se");
  await page.getByRole("button", { name: "Till spelet" }).click();

  await page.setViewportSize({ width: 320, height: 700 });
  await noHorizontalScroll(page);
});

test("sparat testläge i localStorage lämnar inte besökaren i förhandsvisning", async ({ page }) => {
  await page.addInitScript((key) => {
    localStorage.setItem(
      key,
      JSON.stringify({
        testMode: true,
        introDismissed: true,
        selectedWeekId: "v4",
        weeks: {},
      }),
    );
  }, STORAGE_KEY);

  await page.goto("/");
  await expectNoPublicModeControls(page);
  await expect(page.getByTestId("preview-note")).toHaveCount(0);
  await expect(page.getByTestId("reset-week")).toHaveCount(0);
  await expect(page.getByTestId("mode-status")).not.toContainText("Förhandsvisning");

  const week = await page.getByTestId("mode-status").getAttribute("data-week");
  const order = ["v1", "v2", "v3", "v4"];
  const liveIndex = order.indexOf(week ?? "");
  expect(liveIndex).toBeGreaterThanOrEqual(0);
  for (const future of order.slice(liveIndex + 1)) {
    await expect(page.getByTestId(`archive-${future}`)).toHaveCount(0);
  }
});

test("?test=1 och ?test=true öppnar förhandsvisning utan publik växlare", async ({ page }) => {
  await openWeek1InPreview(page, "test=1");
  await expectNoPublicModeControls(page);
  await expect(page.getByTestId("reset-week")).toBeVisible();
  await expect(page.getByRole("button", { name: "Nollställ veckan" })).toBeVisible();
  await expect(page.getByTestId("archive-v4")).toBeEnabled();
  await expect(page.getByTestId("day-fri")).toBeEnabled();
  await expect(page.getByTestId("day-weekend")).toBeEnabled();
  await page.getByTestId("day-fri").click();
  await expect(page.getByText("20  17  15")).toBeVisible();

  await page.goto("/?test=true");
  await dismissIntro(page);
  await expect(page.getByTestId("preview-note")).toBeVisible();
  await expect(page.getByTestId("reset-week")).toBeVisible();
  await expect(page.getByTestId("archive-v2")).toBeEnabled();
  await page.getByTestId("archive-v2").click();
  await expect(page.getByTestId("mode-status")).toHaveAttribute("data-week", "v2");
  await expect(page.getByTestId("day-mon")).toBeEnabled();
});

test("vardag låses efter tre fel och visar röd ruta i delningen", async ({ page }) => {
  await openWeek1InPreview(page);
  await page.getByTestId("day-mon").click();
  await expect(page.getByTestId("attempt-meter")).toContainText("3 försök kvar av 3");

  for (const guess of ["saga", "felord", "ocksåfel"]) {
    await page.getByTestId("answer-input").fill(guess);
    await page.getByTestId("submit-answer").click();
  }

  await expect(page.getByTestId("day-failed")).toContainText("Alla 3 försöken är använda");
  await expect(page.getByTestId("answer-input")).toHaveCount(0);
  await expect(page.getByTestId("submit-answer")).toHaveCount(0);
  await expect(page.getByTestId("unlocked-mon")).toHaveCount(0);
  await expect(page.getByTestId("share-card")).toBeVisible();
  await expect(page.getByTestId("share-card")).not.toContainText("Nyss löst");
  await expect(page.getByTestId("share-text")).toContainText("🟥");
  await expect(page.getByTestId("share-text")).toContainText("Fick ge mig på dagens kluring");
  await expect(page.getByTestId("share-text")).not.toContainText("Helgmysteriet:");
  await expect(page.getByTestId("share-text")).not.toContainText("Olöst");
  await expect(page.getByTestId("share-text")).toContainText("https://veckansfall.se");
  await expect(page.getByTestId("paid-reset")).toHaveCount(0);
  await expect(page.getByText("kommer snart")).toHaveCount(0);
  await expect(page.getByTestId("paid-reset-hook")).toHaveAttribute("data-paid-reset", "off");

  await page.getByRole("button", { name: "Översikt", exact: true }).click();
  await expect(page.getByTestId("day-mon")).toContainText("Alla 3 försök använda");
  await expect(page.getByTestId("home-bonus-status")).toContainText("går inte längre att låsa upp");
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("clue-mon")).toContainText("Ingen ledtråd");
});

test("lösning på andra försöket ger ledtråd men stänger bonusledtråden", async ({ page }) => {
  await openWeek1InPreview(page);
  await page.getByTestId("day-mon").click();
  await page.getByTestId("answer-input").fill("saga");
  await page.getByTestId("submit-answer").click();
  await page.getByTestId("answer-input").fill("Sagan");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-mon")).toContainText("gräddvit");
  await expect(page.getByTestId("solve-bonus-note")).toContainText("går inte längre att låsa upp");

  await page.getByRole("button", { name: "Översikt", exact: true }).click();
  await expect(page.getByTestId("home-bonus-status")).toContainText("0/5");
  await expect(page.getByTestId("home-bonus-status")).toContainText("går inte längre att låsa upp");
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("clue-mon")).toContainText("gräddvit");
  await expect(page.getByTestId("bonus-status")).toContainText("går inte längre att låsa upp");
  await expect(page.getByTestId("clue-bonus")).not.toContainText("Husföreståndaren");
});

test("5/5 på rätt dag och första försöket låser upp bonusledtråden", async ({ page }) => {
  await page.addInitScript((key) => {
    const day = { solved: true, attempts: 1, hintUsed: false, usedHint: false, onTime: true, failed: false };
    localStorage.setItem(
      key,
      JSON.stringify({
        introDismissed: true,
        selectedWeekId: "v1",
        weeks: {
          v1: {
            days: { mon: day, tue: day, wed: day, thu: day, fri: day },
            weekend: { solved: false, attempts: 0, failed: false },
          },
        },
      }),
    );
  }, STORAGE_KEY);

  await page.goto("/?test=1");
  await page.getByTestId("archive-v1").click();
  await expect(page.getByTestId("home-bonus-status")).toContainText("5/5");
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("clue-bonus")).toContainText("Husföreståndaren");
  await expect(page.getByTestId("clue-bonus")).toContainText("5/5");
});

test("5/5 på rätt dag och första försöket med hjälpledtråd låser inte upp bonusledtråden", async ({ page }) => {
  await page.addInitScript((key) => {
    const clean = { solved: true, attempts: 1, hintUsed: false, usedHint: false, onTime: true, failed: false };
    const hinted = { solved: true, attempts: 1, hintUsed: true, usedHint: true, onTime: true, failed: false };
    localStorage.setItem(
      key,
      JSON.stringify({
        introDismissed: true,
        selectedWeekId: "v1",
        weeks: {
          v1: {
            days: { mon: clean, tue: clean, wed: hinted, thu: clean, fri: clean },
            weekend: { solved: false, attempts: 0, failed: false },
          },
        },
      }),
    );
  }, STORAGE_KEY);

  await page.goto("/?test=1");
  await page.getByTestId("archive-v1").click();
  await expect(page.getByTestId("home-bonus-status")).toContainText("går inte längre att låsa upp");
  await page.getByTestId("day-weekend").click();
  for (const id of ["mon", "tue", "wed", "thu", "fri"]) {
    await expect(page.getByTestId(`clue-${id}`)).not.toContainText("Låses upp");
  }
  await expect(page.getByTestId("clue-mon")).toContainText("gräddvit");
  await expect(page.getByTestId("bonus-status")).toContainText("utan hjälpledtråd");
  await expect(page.getByTestId("clue-bonus")).not.toContainText("Husföreståndaren");
});

test("att visa hjälpledtråd tar bort bonus även vid första försöket", async ({ page }) => {
  await openWeek1InPreview(page);
  await page.getByTestId("day-mon").click();
  await expect(page.getByTestId("hint-bonus-warning")).toContainText(
    "Att visa ledtråd tar bort chansen på veckans 6:e bonusledtråd",
  );
  await page.getByTestId("hint-button").click();
  await expect(page.getByText("Tredje bokstaven är bokstav nummer tre")).toBeVisible();
  await page.getByTestId("answer-input").fill("Sagan");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-mon")).toContainText("gräddvit");
  await expect(page.getByTestId("solve-bonus-note")).toContainText("går inte längre att låsa upp");

  await page.getByRole("button", { name: "Översikt", exact: true }).click();
  await expect(page.getByTestId("home-bonus-status")).toContainText("går inte längre att låsa upp");
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("clue-mon")).toContainText("gräddvit");
  await expect(page.getByTestId("bonus-status")).toContainText("går inte längre att låsa upp");
  await expect(page.getByTestId("clue-bonus")).not.toContainText("Husföreståndaren");
});

test("helgmysteriet låses efter fem fel och visar olöst utfall", async ({ page }) => {
  await openWeek1InPreview(page);
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("attempt-meter")).toContainText("5 försök kvar av 5");

  for (let i = 0; i < 5; i += 1) {
    await page.getByRole("radio", { name: /Elin Vinter/ }).check();
    await page.getByRole("radio", { name: /musikrummet, men satt i biblioteket/ }).check();
    await page.getByTestId("weekend-submit").click();
  }

  await expect(page.getByTestId("weekend-failed")).toContainText("Fallet förblev olöst");
  await expect(page.getByTestId("weekend-submit")).toHaveCount(0);
  await expect(page.getByTestId("share-card")).toBeVisible();
  await expect(page.getByTestId("share-text")).toContainText("Fallet förblev olöst");
  await expect(page.getByTestId("share-text")).toContainText("Veckans fall gick mig förbi");
  await expect(page.getByTestId("paid-reset")).toHaveCount(0);
  await expect(page.getByText("kommer snart")).toHaveCount(0);

  await page.reload();
  await page.getByTestId("archive-v1").click();
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("weekend-failed")).toBeVisible();
  await expect(page.getByTestId("weekend-submit")).toHaveCount(0);
});

test("äldre localStorage utan failed-fält behåller framsteg och låser överförbrukade försök", async ({ page }) => {
  await page.addInitScript((key) => {
    localStorage.setItem(
      key,
      JSON.stringify({
        introDismissed: true,
        selectedWeekId: "v1",
        weeks: {
          v1: {
            days: {
              mon: { solved: true, attempts: 2, hintUsed: true, onTime: false },
              tue: { solved: false, attempts: 4, hintUsed: false, onTime: false },
              wed: { solved: false, attempts: 1, hintUsed: false, onTime: false },
            },
            weekend: { solved: false, attempts: 2 },
          },
        },
      }),
    );
  }, STORAGE_KEY);

  await page.goto("/?test=1");
  await page.getByTestId("archive-v1").click();
  await expect(page.getByTestId("day-mon")).toContainText("Löst i efterhand · 2 försök");
  await expect(page.getByTestId("day-tue")).toContainText("Alla 3 försök använda");
  await expect(page.getByTestId("day-wed")).toContainText("2 försök kvar av 3");
  await page.getByTestId("day-mon").click();
  await expect(page.getByTestId("unlocked-mon")).toContainText("gräddvit");
  await page.getByRole("button", { name: "Översikt", exact: true }).click();
  await page.getByTestId("day-tue").click();
  await expect(page.getByTestId("day-failed")).toContainText("Alla 3 försöken är använda");
  await expect(page.getByTestId("answer-input")).toHaveCount(0);
  await page.getByRole("button", { name: "Översikt", exact: true }).click();
  await page.getByTestId("day-weekend").click();
  await expect(page.getByTestId("clue-mon")).toContainText("gräddvit");
  await expect(page.getByTestId("attempt-meter")).toContainText("3 försök kvar av 5");
});

test("cookie-bannern visas första besöket, går att välja och öppnas igen från sidfoten", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("e2e-keep-cookie-banner", "1");
    if (!sessionStorage.getItem("e2e-cookie-choice-made")) {
      localStorage.removeItem("veckansfall_cookie_consent");
    }
  });

  await page.goto("/");
  const banner = page.getByTestId("cookie-banner");
  await expect(banner).toBeVisible();
  await expect(banner).toContainText("Vi använder cookies för att mäta statistik");
  await expect(banner).toContainText("Dina spelresultat sparas alltid lokalt");
  await expect(page.getByTestId("cookie-accept")).toHaveText("Godkänn");
  await expect(page.getByTestId("cookie-necessary")).toHaveText("Endast nödvändiga");
  await expect(page.getByTestId("cookie-privacy-link")).toHaveText("Integritetspolicy");
  await noHorizontalScroll(page);

  await page.getByTestId("cookie-privacy-link").click();
  await expect(page.getByTestId("privacy-view")).toBeVisible();
  await expect(banner).toBeVisible();
  await page.getByRole("button", { name: "Till spelet" }).click();

  await page.getByTestId("cookie-accept").click();
  await page.evaluate(() => sessionStorage.setItem("e2e-cookie-choice-made", "1"));
  await expect(banner).toHaveCount(0);
  assertConsent(await page.evaluate(() => localStorage.getItem("veckansfall_cookie_consent")), "granted");

  await page.reload();
  await expect(page.getByTestId("cookie-banner")).toHaveCount(0);

  await page.getByTestId("cookie-settings").click();
  await expect(page.getByTestId("cookie-banner")).toBeVisible();
  await page.getByTestId("cookie-necessary").click();
  await expect(page.getByTestId("cookie-banner")).toHaveCount(0);
  assertConsent(await page.evaluate(() => localStorage.getItem("veckansfall_cookie_consent")), "denied");

  await page.reload();
  await expect(page.getByTestId("cookie-banner")).toHaveCount(0);
  await page.getByTestId("cookie-settings").click();
  await expect(page.getByTestId("cookie-banner")).toBeVisible();
  await page.setViewportSize({ width: 320, height: 700 });
  await noHorizontalScroll(page);
});

test("om och kontakt syns från startsidan och gamla adresser skickar vidare", async ({ page, browser, baseURL }) => {
  await page.goto("/");
  await dismissIntro(page);
  await expect(page.getByRole("navigation", { name: "Webbplats" })).toBeVisible();
  await expect(page.locator("footer").getByRole("navigation", { name: "Information om Veckans Fall" }).locator("a")).toHaveCount(8);
  await page.getByTestId("nav-about").click();
  await expect(page).toHaveURL(/\/om\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Om Veckans Fall" })).toBeVisible();
  await expect(page.locator("main")).toContainText("oberoende svenskt");
  await expect(page.locator("main")).toContainText("bonusledtråd");
  await noHorizontalScroll(page);

  await page.locator('main a[href="/kontakt/"]').click();
  await expect(page).toHaveURL(/\/kontakt\/$/);
  await expect(page.locator("main")).toContainText("samarbete");
  await expect(page.locator("main").getByRole("link", { name: "info@veckansfall.se" })).toHaveAttribute("href", "mailto:info@veckansfall.se");
  await noHorizontalScroll(page);

  await page.locator("header a.brand").click();
  await expect(page).toHaveURL(/\/(\?.*)?$/);
  await dismissIntro(page);
  await expect(page.getByTestId("archive")).toBeVisible();

  await page.goto("/om-oss/");
  await expect(page).toHaveURL(/\/om\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Om Veckans Fall" })).toBeVisible();

  await page.goto("/kontakta-oss/");
  await expect(page).toHaveURL(/\/kontakt\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Kontakt" })).toBeVisible();

  await page.goto("/");
  await dismissIntro(page);
  await page.getByTestId("contact-link").click();
  await expect(page).toHaveURL(/\/kontakt\/$/);

  await page.goto("/");
  await page.getByTestId("privacy-link").click();
  await expect(page).toHaveURL(/\/integritetspolicy\/$/);

  const noJs = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const fallback = await noJs.newPage();
  await fallback.goto("/om-oss/");
  await expect(fallback).toHaveURL(/\/om\/$/);
  await fallback.goto("/kontakta-oss/");
  await expect(fallback).toHaveURL(/\/kontakt\/$/);
  await noJs.close();

  await page.setViewportSize({ width: 320, height: 700 });
  await noHorizontalScroll(page);
});

function assertConsent(value: string | null, expected: "granted" | "denied") {
  expect(value).toBe(expected);
}

test("arkivet visar ISO-veckor och söker på nya och gamla veckonamn", async ({ page }) => {
  await page.goto("/?test=1");
  await dismissIntro(page);
  await expect(page.getByTestId("archive-v1")).toContainText("2026-V51");
  await expect(page.getByTestId("archive-v3")).toContainText("2026-V53");
  await expect(page.getByTestId("archive-v4")).toContainText("2027-V1");

  const search = page.getByTestId("archive-search");
  await search.fill("2027-V1");
  await expect(page.getByTestId("archive-v4")).toBeVisible();
  await expect(page.getByTestId("archive-v1")).toHaveCount(0);
  await expect(page.getByTestId("archive-v13")).toHaveCount(0);

  await search.fill("v1");
  await expect(page.getByTestId("archive-v1")).toBeVisible();
  await expect(page.getByTestId("archive-v4")).toBeVisible();
  await expect(page.getByTestId("archive-v2")).toHaveCount(0);

  await page.getByTestId("archive-v4").click();
  await expect(page.getByTestId("mode-status")).toHaveAttribute("data-week", "v4");
  await expect(page.getByRole("banner")).toContainText("2027-V1 · Observatoriet på Kvarnberget");
});
