import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SuspectDossier } from "../src/components/SuspectDossier";
import type { RoomView } from "../src/game/view";
import { en } from "../src/i18n/en";
import { sv } from "../src/i18n/sv";

type Suspect = RoomView["suspects"][number];

function suspect(note: string | null): Suspect {
  return {
    id: "henrik",
    name: "Henrik Solberg",
    age: 44,
    role: "Antikvariatsvärderare",
    profile: "",
    claimedAlibi: "",
    portrait: "/portrait.jpg",
    testimonyAudio: { url: "/t.mp3", transcript: "" },
    note: note === null ? null : { text: note, updatedAt: "2026-12-26T00:00:00.000Z", updatedBy: "Sven" },
    cooldownUntil: null,
  } as Suspect;
}

test("minimized personmapp shows the player's note on the right when one exists", () => {
  const html = renderToStaticMarkup(
    React.createElement(SuspectDossier, {
      suspect: suspect("Såg båten vid B-14\nLjuger om tiden"),
      collapsible: true,
      collapsed: true,
    }),
  );
  assert.match(html, /personmapp-collapsed-note/);
  assert.match(html, /ANTECKNINGAR|Anteckningar/);
  assert.match(html, /Såg båten vid B-14/);
  assert.match(html, /Ljuger om tiden/);
  assert.match(html, /personmapp-collapsed-toggle/);
  assert.match(html, /▸/);
});

test("minimized personmapp stays clean when the note is empty", () => {
  for (const note of [null, "", "   \n  "]) {
    const html = renderToStaticMarkup(
      React.createElement(SuspectDossier, {
        suspect: suspect(note),
        collapsible: true,
        collapsed: true,
      }),
    );
    assert.doesNotMatch(html, /personmapp-collapsed-note/);
  }
});

test("expanded personmapp does not duplicate the collapsed note preview", () => {
  const html = renderToStaticMarkup(
    React.createElement(SuspectDossier, {
      suspect: suspect("Hemlig anteckning"),
      collapsible: true,
      collapsed: false,
      editable: true,
    }),
  );
  assert.doesNotMatch(html, /personmapp-collapsed-note/);
  assert.match(html, /Hemlig anteckning/);
});

test("collapsed note label reuses the localized notes label", () => {
  const source = readFileSync(new URL("../src/components/SuspectDossier.tsx", import.meta.url), "utf8");
  assert.match(source, /personmapp-collapsed-note[\s\S]*suspect\.notesLabel/);
  assert.equal(sv["suspect.notesLabel"], "Anteckningar");
  assert.equal(en["suspect.notesLabel"], "Notes");
});
