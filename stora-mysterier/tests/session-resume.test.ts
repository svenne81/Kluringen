import assert from "node:assert/strict";
import test from "node:test";
import { decideRestoredSessionPlacement, isFinishedCaseView, shouldTvStartFreshOnLoad } from "../src/lib/session-resume";
import { en } from "../src/i18n/en";
import { sv } from "../src/i18n/sv";

test("finished cases are detected via consumed or solved/revealed status", () => {
  assert.equal(isFinishedCaseView({ status: "solved", consumed: true }), true);
  assert.equal(isFinishedCaseView({ status: "revealed", consumed: true }), true);
  assert.equal(isFinishedCaseView({ status: "solved" }), true);
  assert.equal(isFinishedCaseView({ status: "revealed" }), true);
  assert.equal(isFinishedCaseView({ status: "active", consumed: false }), false);
  assert.equal(isFinishedCaseView({ status: "lobby" }), false);
  assert.equal(isFinishedCaseView(null), false);
});

test("restored in-progress games auto-resume on reload", () => {
  for (const status of ["lobby", "active"]) {
    assert.equal(
      decideRestoredSessionPlacement({ restoredFromStorage: true, explicitCodeLink: false, view: { status, consumed: false } }),
      "resume",
      status,
    );
  }
});

test("restored finished case on / shows home with completed-case banner instead of resolution", () => {
  for (const view of [
    { status: "solved", consumed: true },
    { status: "revealed", consumed: true },
  ]) {
    assert.equal(
      decideRestoredSessionPlacement({ restoredFromStorage: true, explicitCodeLink: false, view }),
      "home-completed-banner",
    );
  }
});

test("explicit ?kod= link for the saved code may reopen the finished resolution", () => {
  assert.equal(
    decideRestoredSessionPlacement({ restoredFromStorage: true, explicitCodeLink: true, view: { status: "solved", consumed: true } }),
    "resume",
  );
});

test("a case finished during the current visit (not restored) keeps showing the resolution", () => {
  assert.equal(
    decideRestoredSessionPlacement({ restoredFromStorage: false, explicitCodeLink: false, view: { status: "solved", consumed: true } }),
    "resume",
  );
});

test("while the restored room is still loading, stay on home", () => {
  assert.equal(
    decideRestoredSessionPlacement({ restoredFromStorage: true, explicitCodeLink: false, view: null }),
    "home",
  );
});

test("completed-case banner and back-to-home texts exist in Swedish and English", () => {
  assert.equal(sv["common.backToCatalog"], "Tillbaka till startsidan");
  assert.equal(en["common.backToCatalog"], "Back to home");
  assert.match(sv["completed.banner"], /\{title\}/);
  assert.match(en["completed.banner"], /\{title\}/);
  assert.ok(sv["completed.showAgain"].length > 0 && en["completed.showAgain"].length > 0);
  assert.ok(sv["completed.dismiss"].length > 0 && en["completed.dismiss"].length > 0);
});

test("TV QR + active saved session asks whether to continue or start a new case", () => {
  for (const status of ["lobby", "active"]) {
    assert.equal(
      decideRestoredSessionPlacement({
        restoredFromStorage: true,
        explicitCodeLink: false,
        tvPairingLink: true,
        view: { status, consumed: false },
      }),
      "choose",
      status,
    );
  }
});

test("TV QR + finished saved session lands on home instead of the old case", () => {
  for (const view of [
    { status: "solved", consumed: true },
    { status: "revealed", consumed: true },
    { status: "solved" },
    { status: "revealed" },
  ]) {
    assert.equal(
      decideRestoredSessionPlacement({ restoredFromStorage: true, explicitCodeLink: false, tvPairingLink: true, view }),
      "home",
    );
  }
});

test("TV QR without a saved session lands on home with the TV code ready", () => {
  assert.equal(
    decideRestoredSessionPlacement({ restoredFromStorage: false, explicitCodeLink: false, tvPairingLink: true, view: null }),
    "home",
  );
});

test("TV QR + saved session still loading stays on home (never flashes the old case)", () => {
  assert.equal(
    decideRestoredSessionPlacement({ restoredFromStorage: true, explicitCodeLink: false, tvPairingLink: true, view: null }),
    "home",
  );
});

test("active saved session without TV QR param still auto-resumes", () => {
  for (const status of ["lobby", "active"]) {
    assert.equal(
      decideRestoredSessionPlacement({
        restoredFromStorage: true,
        explicitCodeLink: false,
        tvPairingLink: false,
        view: { status, consumed: false },
      }),
      "resume",
      status,
    );
  }
});

test("TV reloaded with a finished saved room starts fresh with a new TV code", () => {
  assert.equal(shouldTvStartFreshOnLoad({ view: { status: "solved", consumed: true } }), true);
  assert.equal(shouldTvStartFreshOnLoad({ view: { status: "revealed", consumed: true } }), true);
  assert.equal(shouldTvStartFreshOnLoad({ view: { status: "active", consumed: false } }), false);
  assert.equal(shouldTvStartFreshOnLoad({ view: { status: "lobby" } }), false);
  assert.equal(shouldTvStartFreshOnLoad({ view: null }), false);
  assert.equal(shouldTvStartFreshOnLoad(null), false);
});

test("TV QR choice texts exist in Swedish and English", () => {
  assert.equal(sv["tvQr.title"], "TV-skärm redo att kopplas");
  assert.equal(en["tvQr.title"], "TV screen ready to connect");
  assert.equal(sv["tvQr.continue"], "Fortsätt {title} (och koppla till TV)");
  assert.equal(en["tvQr.continue"], "Continue {title} (and connect to TV)");
  assert.equal(sv["tvQr.newCase"], "Starta ett nytt fall / byt spelkod");
  assert.equal(en["tvQr.newCase"], "Start a new case / enter a new code");
  assert.match(sv["tvQr.newCaseHint"], /\{code\}/);
  assert.match(en["tvQr.newCaseHint"], /\{code\}/);
});
