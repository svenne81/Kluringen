import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { applyAction, createLobbyRoom, joinRoom, type RoomAction } from "../src/game/engine";
import { buildView } from "../src/game/view";
import { requireCase } from "../src/cases/registry";
import { localizeRoomView } from "../src/cases/localize";
import { EvidenceDocument } from "../src/components/EvidenceDocument";
import { CorkBoard } from "../src/components/CorkBoard";
import { TvPhotoClueMarkers } from "../src/components/TvPhotoClues";

test("TV evidence and corkboard show only found photo clues from persisted room state", () => {
  const now = new Date("2026-12-30T19:00:00Z");
  const joined = joinRoom(createLobbyRoom({ id: "r-clues", code: "TEST-CLUES", caseId: "visby-ringmur", now }), { name: "Sven", now });
  assert.ok(!("error" in joined));
  let room = joined.room;
  const act = (action: RoomAction) => {
    const result = applyAction(room, joined.slot.token, action, now);
    assert.ok(!("error" in result), JSON.stringify(result));
    room = result.room;
  };
  act({ type: "start" });
  act({ type: "pairTv", pairingCode: "TV-4821" });
  room = { ...room, unlockedEvidenceIds: requireCase(room.caseId).evidence.map((e) => e.id) };
  const evidence = requireCase(room.caseId).evidence.find((e) => e.id === "photo-valv")!;
  const clues = evidence.photo!.hiddenClues;
  act({ type: "focusEvidence", evidenceId: evidence.id });

  const tv = () => buildView(JSON.parse(JSON.stringify(room)), { kind: "tv", token: "tv" }, now);
  const renderEvidence = (locale: "sv" | "en" = "sv") => {
    const item = localizeRoomView(tv(), locale).evidence.find((e) => e.id === evidence.id)!;
    return renderToStaticMarkup(React.createElement(EvidenceDocument, { item, compact: true, photoFollow: null }));
  };

  assert.doesNotMatch(renderEvidence(), /tv-photo-clues/);
  const before = room.version;
  act({ type: "markHiddenClue", evidenceId: evidence.id, clueId: clues[1]!.id });
  assert.ok(room.version > before, "TV clients receive a new room version");
  let html = renderEvidence();
  assert.match(html, /1 dold ledtråd funnen/);
  assert.ok(html.includes(clues[1]!.label));
  assert.ok(!html.includes(clues[0]!.label));

  act({ type: "markHiddenClue", evidenceId: evidence.id, clueId: clues[0]!.id });
  html = renderEvidence();
  assert.match(html, /2 dolda ledtrådar funna/);
  assert.ok(html.includes(clues[0]!.label));
  assert.ok(!html.includes(clues[2]!.label));
  assert.doesNotMatch(html, /2 av \d/);
  assert.match(renderEvidence("en"), /The case lid stands open/);

  const item = tv().evidence.find((e) => e.id === evidence.id)!;
  const markers = renderToStaticMarkup(React.createElement(TvPhotoClueMarkers, {
    item, rect: { left: 0, top: 0, w: 800, h: 450 },
  }));
  assert.equal((markers.match(/data-testid="tv-photo-clue-marker"/g) ?? []).length, 2);
  assert.ok(markers.includes("left:" + clues[1]!.x + "%;top:" + clues[1]!.y + "%"));
  assert.ok(!markers.includes(clues[2]!.id));

  act({ type: "setTvView", view: "tavla" });
  const overview = renderToStaticMarkup(React.createElement(CorkBoard, { view: tv() }));
  assert.ok(overview.includes(clues[1]!.label));
  assert.ok(!overview.includes(clues[2]!.label));

  act({ type: "focusBoardCard", cardId: evidence.id });
  const focused = renderToStaticMarkup(React.createElement(CorkBoard, { view: tv() }));
  assert.match(focused, /data-testid="cork-found-clues"/);
  assert.ok(focused.includes(clues[0]!.label));
});
