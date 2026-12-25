import assert from "node:assert/strict";
import test from "node:test";
import { decideRestoredSessionPlacement, isFinishedCaseView } from "../src/lib/session-resume";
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
