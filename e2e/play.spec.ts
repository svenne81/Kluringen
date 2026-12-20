import { expect, test } from "@playwright/test";

const SHARE =
  "Veckans Fall v.1 🔎\nVardagar: 🟨🟨🟨🟨🟨 (5/5 ledtrådar)\nHelgmysteriet: ✅ Löst på 2 försök\nhttps://veckansfall.se";

async function noHorizontalScroll(page: import("@playwright/test").Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
}

async function openWeek1InTestMode(page: import("@playwright/test").Page) {
  await page.goto("/");
  const intro = page.getByTestId("dismiss-intro");
  if (await intro.isVisible()) await intro.click();
  await page.getByTestId("testmode-switch").click();
  await expect(page.getByTestId("mode-status")).toContainText("Testläge");
  await page.getByTestId("archive-v1").click();
}

test.beforeEach(async ({ context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
});

test("spelar hela veckan på mobil, delar och nollställer", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Veckans Fall", exact: true })).toBeVisible();
  await expect(page.getByTestId("intro-banner")).toBeVisible();
  await expect(page.getByTestId("how-it-works")).toContainText("dagens kluring");
  await expect(page.getByTestId("how-it-works")).toContainText("veckans deckarmysterium");
  await expect(page.getByTestId("ad-slot")).toBeVisible();
  await noHorizontalScroll(page);

  await openWeek1InTestMode(page);
  await expect(page.getByTestId("day-fri")).toBeEnabled();
  await expect(page.getByTestId("day-weekend")).toBeEnabled();

  await page.getByTestId("day-mon").click();
  await page.getByTestId("answer-input").fill("saga");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("feedback")).toContainText("fem");
  await page.getByTestId("answer-input").fill("Sagan");
  await page.getByTestId("submit-answer").click();
  await expect(page.getByTestId("unlocked-mon")).toContainText("gräddvit");
  await expect(page.getByText("Ledtråd 1 av 5")).toBeVisible();
  await expect(page.getByTestId("share-card")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Dela dina framsteg" })).toBeVisible();
  await expect(page.getByTestId("share-challenge")).toHaveText("Utmana en vän");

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
  await expect(page.getByTestId("clue-bonus")).toContainText("på rätt dag");
  await noHorizontalScroll(page);

  await page.getByRole("radio", { name: /Elin Vinter/ }).check();
  await page.getByRole("radio", { name: /musikrummet, men satt i biblioteket/ }).check();
  await page.getByTestId("weekend-submit").click();
  await expect(page.getByTestId("weekend-feedback")).toContainText("stämmer inte");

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

test("kalenderläge är standard, låser framtida dagar och ryms på smal skärm", async ({ page }) => {
  await page.goto("/");
  const intro = page.getByTestId("dismiss-intro");
  if (await intro.isVisible()) await intro.click();
  await expect(page.getByTestId("mode-status")).toContainText("Kalenderläge");
  await expect(page.getByTestId("testmode-switch")).toContainText("Kalenderläge");

  const today = await page.getByTestId("mode-status").getAttribute("data-day");
  const week = await page.getByTestId("mode-status").getAttribute("data-week");

  if (week === "v1" && today === "sun") {
    await expect(page.getByTestId("day-weekend")).toBeEnabled();
    await expect(page.getByTestId("day-mon")).toBeEnabled();
    await expect(page.getByTestId("archive-v2")).toBeDisabled();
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

  await page.getByTestId("privacy-link").click();
  await expect(page.getByTestId("privacy-view")).toContainText("localStorage");
  await expect(page.getByTestId("privacy-view")).toContainText("AdSense");
  await page.getByRole("button", { name: "Till spelet" }).click();

  await page.setViewportSize({ width: 320, height: 700 });
  await noHorizontalScroll(page);
  await page.getByTestId("testmode-switch").click();
  await page.getByTestId("archive-v1").click();
  await page.getByTestId("day-fri").click();
  await expect(page.getByText("20  17  15")).toBeVisible();
  await noHorizontalScroll(page);
});
