import assert from "node:assert/strict";
import test from "node:test";
import { listCases } from "../src/cases/registry";
import {
  applyAction,
  createLobbyRoom,
  hydrateRoom,
  joinRoom,
  MAX_BOARD_LINK_LABEL,
  MAX_BOARD_LINKS,
  MAX_BOARD_NOTE_TEXT,
  MAX_BOARD_NOTES,
} from "../src/game/engine";
import { buildView } from "../src/game/view";
import type { BoardFilterCategory, BoardNoteColor, RoomState } from "../src/game/types";

function startGenericRoom(now: Date) {
  const mystery = listCases()[0];
  assert.ok(mystery, "Minst ett fall måste vara registrerat");
  const room0 = createLobbyRoom({ id: "r-cb", code: "TEST-CORK", caseId: mystery.id, now });
  const joined = joinRoom(room0, { name: "Utredare A", now });
  assert.ok(!("error" in joined));
  const started = applyAction(joined.room, joined.slot.token, { type: "start" }, now);
  assert.ok(!("error" in started));
  return { mystery, room: started.room, token: joined.slot.token };
}

test("boardLinks: lägger till, hindrar självloop och A↔B/B↔A-dubbletter, trimmar etikett, respekterar maxgräns och synkas till buildView", () => {
  const now = new Date("2026-12-24T19:30:00Z");
  const { mystery, room: startRoom, token } = startGenericRoom(now);
  const evA = startRoom.unlockedEvidenceIds[0];
  const evB = startRoom.unlockedEvidenceIds[1];
  const suspectCard = "suspect:" + mystery.suspects[0].id;
  assert.ok(evA && evB);

  // Självloop nekas
  const selfLoop = applyAction(startRoom, token, { type: "addBoardLink", fromId: evA, toId: evA }, now);
  assert.ok("error" in selfLoop);

  // Låst/ogiltigt kort nekas
  const badCard = applyAction(startRoom, token, { type: "addBoardLink", fromId: evA, toId: "ej-existerande-kort" }, now);
  assert.ok("error" in badCard);

  // Lägg till giltig tråd med för lång etikett -> trimmas till MAX_BOARD_LINK_LABEL
  const longLabel = "   Alibi   spricker   helt   och   hållet   vid   bryggan   extra   text   ";
  const added1 = applyAction(
    startRoom,
    token,
    { type: "addBoardLink", fromId: evA, toId: suspectCard, label: longLabel },
    now,
  );
  assert.ok(!("error" in added1));
  assert.equal(added1.room.boardLinks?.length, 1);
  const link1 = added1.room.boardLinks![0];
  assert.ok(link1.id.startsWith("lnk-"));
  assert.equal(link1.createdBy, "Utredare A");
  assert.equal(link1.label?.length, MAX_BOARD_LINK_LABEL);
  assert.ok(!link1.label?.includes("  "));

  // Dubblett i samma riktning A->B nekas
  const dupSame = applyAction(added1.room, token, { type: "addBoardLink", fromId: evA, toId: suspectCard }, now);
  assert.ok("error" in dupSame);

  // Dubblett i omvänd riktning B->A nekas
  const dupReverse = applyAction(added1.room, token, { type: "addBoardLink", fromId: suspectCard, toId: evA }, now);
  assert.ok("error" in dupReverse);

  // Synkas till buildView
  const view = buildView(added1.room, { kind: "tv", token: "tv" }, now);
  assert.equal(view.boardLinks.length, 1);
  assert.equal(view.boardLinks[0].id, link1.id);

  // Maxgräns 30 trådar
  let cur: RoomState = {
    ...added1.room,
    boardLinks: Array.from({ length: MAX_BOARD_LINKS }, (_, i) => ({
      id: "lnk-seed-" + i,
      fromId: "rod-trad",
      toId: "seed-" + i,
      createdBy: "Utredare A",
      createdAt: now.toISOString(),
    })),
  };
  const overMax = applyAction(cur, token, { type: "addBoardLink", fromId: evA, toId: evB }, now);
  assert.ok("error" in overMax);

  // Ta bort tråd
  const removed = applyAction(added1.room, token, { type: "removeBoardLink", linkId: link1.id }, now);
  assert.ok(!("error" in removed));
  assert.equal(removed.room.boardLinks?.length, 0);

  // Ta bort saknad tråd nekas
  const removeMissing = applyAction(removed.room, token, { type: "removeBoardLink", linkId: link1.id }, now);
  assert.ok("error" in removeMissing);
});

test("boardNotes: färger, texttrimning, maxgräns, fokus, länkning och rensning vid borttagning", () => {
  const now = new Date("2026-12-24T19:35:00Z");
  const { room: startRoom, token } = startGenericRoom(now);
  const evA = startRoom.unlockedEvidenceIds[0];

  // Tom text nekas
  const empty = applyAction(startRoom, token, { type: "addBoardNote", text: "   " }, now);
  assert.ok("error" in empty);

  // Ogiltig färg nekas
  const badColor = applyAction(
    startRoom,
    token,
    { type: "addBoardNote", text: "Test", color: "purple" as BoardNoteColor },
    now,
  );
  assert.ok("error" in badColor);

  // Defaultfärg gul + trimmad 120-teckens text
  const overText = "  " + "A".repeat(150) + "  ";
  const n1 = applyAction(startRoom, token, { type: "addBoardNote", text: overText }, now);
  assert.ok(!("error" in n1));
  const note1 = n1.room.boardNotes![0];
  assert.ok(note1.id.startsWith("note-"));
  assert.equal(note1.color, "yellow");
  assert.equal(note1.text.length, MAX_BOARD_NOTE_TEXT);

  // Rosa och mint
  const n2 = applyAction(n1.room, token, { type: "addBoardNote", text: "Kolla tiderna", color: "pink" }, now);
  assert.ok(!("error" in n2));
  const n3 = applyAction(n2.room, token, { type: "addBoardNote", text: "Fråga vittnet", color: "mint" }, now);
  assert.ok(!("error" in n3));
  assert.deepEqual(
    n3.room.boardNotes?.map((n) => n.color),
    ["yellow", "pink", "mint"],
  );

  // Kan koppla röd tråd till en post-it och fokusera den på tavlan
  const linked = applyAction(
    n3.room,
    token,
    { type: "addBoardLink", fromId: evA, toId: note1.id, label: "Viktigt spår" },
    now,
  );
  assert.ok(!("error" in linked));
  const focused = applyAction(linked.room, token, { type: "focusBoardCard", cardId: note1.id }, now);
  assert.ok(!("error" in focused));
  assert.equal(focused.room.tv.boardFocusId, note1.id);

  // Tar man bort post-iten rensas även kopplad tråd och boardFocusId
  const removed = applyAction(focused.room, token, { type: "removeBoardNote", noteId: note1.id }, now);
  assert.ok(!("error" in removed));
  assert.equal(removed.room.boardNotes?.length, 2);
  assert.equal(removed.room.boardLinks?.length, 0);
  assert.equal(removed.room.tv.boardFocusId, null);

  // Maxgräns 12 notiser
  let cur: RoomState = removed.room;
  while ((cur.boardNotes?.length ?? 0) < MAX_BOARD_NOTES) {
    const res = applyAction(cur, token, { type: "addBoardNote", text: "Notis " + ((cur.boardNotes?.length ?? 0) + 1) }, now);
    assert.ok(!("error" in res));
    cur = res.room;
  }
  const overMax = applyAction(cur, token, { type: "addBoardNote", text: "För många" }, now);
  assert.ok("error" in overMax);
});

test("boardFilter & bakåtkompatibel hydrering av äldre rum", () => {
  const now = new Date("2026-12-24T19:40:00Z");
  const { mystery, room: startRoom, token } = startGenericRoom(now);

  // Äldre rum utan boardLinks, boardNotes, boardFilter hydreras säkert
  const legacy: RoomState = { ...startRoom };
  delete legacy.boardLinks;
  delete legacy.boardNotes;
  delete legacy.boardFilter;
  const hydrated = hydrateRoom(legacy);
  assert.deepEqual(hydrated.boardLinks, []);
  assert.deepEqual(hydrated.boardNotes, []);
  assert.deepEqual(hydrated.boardFilter, { kind: "all" });

  // Fokus på kort rensas när filter byts
  const zoomed = applyAction(startRoom, token, { type: "focusBoardCard", cardId: "rod-trad" }, now);
  assert.ok(!("error" in zoomed));
  assert.equal(zoomed.room.tv.boardFocusId, "rod-trad");

  // Alla giltiga kategorier fungerar
  const categories: BoardFilterCategory[] = ["suspects", "photos", "documents", "audio", "notes"];
  let cur = zoomed.room;
  for (const category of categories) {
    const res = applyAction(cur, token, { type: "setBoardFilter", filter: { kind: "category", category } }, now);
    assert.ok(!("error" in res));
    assert.deepEqual(res.room.boardFilter, { kind: "category", category });
    assert.equal(res.room.tv.boardFocusId, null);
    cur = res.room;
  }

  // Etappfilter för giltig etapp i fallet
  const firstStageNum = mystery.stages[0].number;
  const stageRes = applyAction(cur, token, { type: "setBoardFilter", filter: { kind: "stage", stage: firstStageNum } }, now);
  assert.ok(!("error" in stageRes));
  assert.deepEqual(stageRes.room.boardFilter, { kind: "stage", stage: firstStageNum });

  // Ogiltig etapp nekas
  const badStage = applyAction(stageRes.room, token, { type: "setBoardFilter", filter: { kind: "stage", stage: 999 } }, now);
  assert.ok("error" in badStage);

  // Återställ till Alla och verifiera buildView + EvidenceView.stage
  const allRes = applyAction(stageRes.room, token, { type: "setBoardFilter", filter: { kind: "all" } }, now);
  assert.ok(!("error" in allRes));
  const view = buildView(allRes.room, { kind: "tv", token: "tv" }, now);
  assert.deepEqual(view.boardFilter, { kind: "all" });
  assert.ok(view.evidence.every((item) => typeof item.stage === "number" && item.stage >= 1));
});
