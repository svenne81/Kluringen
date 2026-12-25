import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { EvidenceDocument } from "../src/components/EvidenceDocument";
import { GameIntroModal } from "../src/components/GameIntroModal";
import { PhotoInspector } from "../src/components/PhotoInspector";
import { parseStageIntroClipId } from "../src/game/audio";
import { applyAction, assignToken, createLobbyRoom, joinRoom } from "../src/game/engine";
import { buildView, type EvidenceView } from "../src/game/view";
import { en } from "../src/i18n/en";
import { sv } from "../src/i18n/sv";
import {
  computePhotoClueStats,
  photoClueBadgeLabel,
  photoClueFoundCountLabel,
  computeUnreadEvidence,
  getVisibleTvStageIntro,
  hasSeenGameIntro,
  isTvClipActive,
  loadSeenEvidenceIds,
  markGameIntroSeen,
  saveSeenEvidenceIds,
  tvAudioPlaybackKey,
} from "../src/lib/playtest-ux";

class MemoryStorage {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

function makeEvidence(overrides: Partial<EvidenceView> = {}): EvidenceView {
  return {
    id: "ev-audio-test",
    title: "Rättsläkarens utlåtande",
    kind: "rapport",
    stage: 1,
    summary: "Kort sammanfattning.",
    body: "Detaljerat utlåtande.",
    split: false,
    fragmentBadge: null,
    fragments: [],
    audioSrc: "/audio/grisslehamn/rattslakare.mp3",
    audioCaption: "Uppläst rättsläkarutlåtande.",
    diagram: null,
    assembled: true,
    smsThread: null,
    table: null,
    stamp: "GS-0918",
    source: "Rättsmedicin",
    exhibit: null,
    photo: null,
    labPending: null,
    requestableFindingId: null,
    foundClueIds: [],
    ...overrides,
  };
}

test("Bug #4 regression: EvidenceDocument hides <audio> when hideAudio=true (preventing duplicate players on mobile)", () => {
  const item = makeEvidence();
  const withAudioHtml = renderToStaticMarkup(React.createElement(EvidenceDocument, { item }));
  const audioCountDefault = (withAudioHtml.match(/<audio\b/g) ?? []).length;
  assert.equal(audioCountDefault, 1, "Standalone EvidenceDocument should render 1 <audio> element");

  const hiddenAudioHtml = renderToStaticMarkup(React.createElement(EvidenceDocument, { item, hideAudio: true }));
  const audioCountHidden = (hiddenAudioHtml.match(/<audio\b/g) ?? []).length;
  assert.equal(audioCountHidden, 0, "EvidenceDocument with hideAudio=true must render 0 <audio> elements");
});

test("Bug #5 regression: TV audio overlay hides cleanly once playback finishes even if room playing stays true", () => {
  const audio = {
    clipId: "stage-intro:2",
    playing: true,
    updatedAt: "2026-12-25T19:00:00.000Z",
  };
  const key = tvAudioPlaybackKey(audio);
  assert.equal(key, "stage-intro:2|2026-12-25T19:00:00.000Z");

  // While playing and not yet finished: visible for stage 2
  assert.equal(isTvClipActive(audio, null), true);
  assert.equal(getVisibleTvStageIntro(audio, null, parseStageIntroClipId), 2);

  // Once <audio onEnded> records finishedPlaybackKey: overlay disappears even though room still says playing=true
  assert.equal(isTvClipActive(audio, key), false);
  assert.equal(getVisibleTvStageIntro(audio, key, parseStageIntroClipId), null);

  // When host triggers a replay or stage 3 intro (new updatedAt): visible again
  const replay = { ...audio, updatedAt: "2026-12-25T19:05:00.000Z" };
  assert.equal(isTvClipActive(replay, key), true);
  assert.equal(getVisibleTvStageIntro(replay, key, parseStageIntroClipId), 2);

  // When paused on server: hidden
  const paused = { ...replay, playing: false };
  assert.equal(isTvClipActive(paused, null), false);
  assert.equal(getVisibleTvStageIntro(paused, null, parseStageIntroClipId), null);
});

test("Intro modal persistence & rendering work cleanly", () => {
  const store = new MemoryStorage();
  assert.equal(hasSeenGameIntro(store), false);
  markGameIntroSeen(store);
  assert.equal(hasSeenGameIntro(store), true);

  const html = renderToStaticMarkup(React.createElement(GameIntroModal, { open: true, onClose: () => {} }));
  assert.ok(html.includes('data-testid="game-intro-modal"'));
  assert.ok(html.includes('data-testid="intro-skip-btn"'));

  const closedHtml = renderToStaticMarkup(React.createElement(GameIntroModal, { open: false, onClose: () => {} }));
  assert.equal(closedHtml, "");
});

test("Evidence stage metadata & unread evidence tracking per room work cleanly", () => {
  const now = new Date("2026-12-25T18:00:00.000Z");
  let room = createLobbyRoom({ id: "ux_1", code: "UX-TEST", caseId: "grisslehamn-pilot", now });
  const joined = joinRoom(room, { name: "Sven", now });
  assert.ok(!("error" in joined));
  room = assignToken(joined.room, joined.slot.slot, "tok-sven");
  const started = applyAction(room, "tok-sven", { type: "start" }, now);
  assert.ok(!("error" in started));
  room = started.room;

  const view = buildView(room, { kind: "player", token: "tok-sven" }, now, "sv");
  assert.ok(view.evidence.length > 0);
  for (const item of view.evidence) {
    assert.equal(typeof item.stage, "number");
    assert.ok(item.stage >= 1);
  }

  const store = new MemoryStorage();
  assert.deepEqual(loadSeenEvidenceIds("UX-TEST", store), []);

  const initialUnread = computeUnreadEvidence(view.evidence, []);
  assert.equal(initialUnread.unreadCount, view.evidence.length);
  assert.equal(initialUnread.latestStage, 1);

  const firstId = view.evidence[0]!.id;
  saveSeenEvidenceIds("UX-TEST", [firstId, firstId], store);
  assert.deepEqual(loadSeenEvidenceIds("UX-TEST", store), [firstId]);

  const afterOne = computeUnreadEvidence(view.evidence, loadSeenEvidenceIds("UX-TEST", store));
  assert.equal(afterOne.unreadCount, view.evidence.length - 1);
  assert.ok(!afterOne.unreadIds.includes(firstId));
});

test("Photo hidden-clue stats & PhotoInspector callout render clearly", () => {
  const nonPhoto = makeEvidence({ photo: null });
  assert.equal(computePhotoClueStats(nonPhoto), null);

  const photoEv = makeEvidence({
    id: "ev-photo",
    photo: {
      src: "/images/test.png",
      alt: "Bryggan",
      hiddenClues: [
        { id: "c1", label: "Armbandsur", x: 20, y: 30, radius: 10 },
        { id: "c2", label: "Mässingskrok", x: 60, y: 70, radius: 10 },
      ],
    },
    foundClueIds: ["c1"],
  });

  const partial = computePhotoClueStats(photoEv);
  assert.deepEqual(partial, { total: 2, found: 1, allFound: false });

  const done = computePhotoClueStats({ ...photoEv, foundClueIds: ["c1", "c2"] });
  assert.deepEqual(done, { total: 2, found: 2, allFound: true });

  const html = renderToStaticMarkup(React.createElement(PhotoInspector, { item: photoEv }));
  assert.ok(html.includes('data-testid="photo-clue-callout"'));
  assert.ok(html.includes("1 funnen"));
});

test("Active photo badges & PhotoInspector never reveal the total number of hidden clues", () => {
  const makePhoto = (clueCount: number, foundCount: number) =>
    makeEvidence({
      id: "ev-photo-total",
      photo: {
        src: "/images/test.png",
        alt: "Bryggan",
        hiddenClues: Array.from({ length: clueCount }, (_, i) => ({
          id: `c${i + 1}`,
          label: `Detalj ${i + 1}`,
          x: 10 + i * 10,
          y: 20,
          radius: 8,
        })),
      },
      foundClueIds: Array.from({ length: foundCount }, (_, i) => `c${i + 1}`),
    });

  // Badge labels: only the found count, with correct singular/plural in SV and EN.
  assert.equal(photoClueBadgeLabel(0, "sv"), "🔍 Tryck i fotot för dolda ledtrådar");
  assert.equal(photoClueBadgeLabel(1, "sv"), "🔍 1 dold ledtråd funnen");
  assert.equal(photoClueBadgeLabel(3, "sv"), "🔍 3 dolda ledtrådar funna");
  assert.equal(photoClueBadgeLabel(0, "en"), "🔍 Tap photo for hidden clues");
  assert.equal(photoClueBadgeLabel(1, "en"), "🔍 1 hidden clue found");
  assert.equal(photoClueBadgeLabel(3, "en"), "🔍 3 hidden clues found");

  // Inspector counter: only the found count.
  assert.equal(photoClueFoundCountLabel(0, "sv"), "0 funna");
  assert.equal(photoClueFoundCountLabel(1, "sv"), "1 funnen");
  assert.equal(photoClueFoundCountLabel(2, "sv"), "2 funna");
  assert.equal(photoClueFoundCountLabel(0, "en"), "0 found");
  assert.equal(photoClueFoundCountLabel(1, "en"), "1 found");
  assert.equal(photoClueFoundCountLabel(2, "en"), "2 found");

  const leaksTotal = (text: string, total: number) =>
    new RegExp(`(/\s*${total}\b|\b(av|of)\s+${total}\b)`).test(text);

  for (const total of [2, 3, 5]) {
    for (let found = 0; found <= total; found++) {
      for (const locale of ["sv", "en"] as const) {
        const badge = photoClueBadgeLabel(found, locale);
        const counter = photoClueFoundCountLabel(found, locale);
        assert.ok(!leaksTotal(badge, total), `badge leaks total (${locale}, ${found}/${total}): ${badge}`);
        assert.ok(!leaksTotal(counter, total), `counter leaks total (${locale}, ${found}/${total}): ${counter}`);
        assert.ok(!badge.includes("✓"), `badge must not show an all-found checkmark: ${badge}`);
        // Same found count must read identically regardless of how many clues the photo hides.
        assert.equal(badge, photoClueBadgeLabel(found, locale));
      }
    }
  }

  // Rendered PhotoInspector: partial and fully found photos show only the found count,
  // never "av N" / "of N" / "/N", and no green all-found state.
  for (const [total, found] of [[3, 0], [3, 1], [3, 2], [3, 3], [2, 2]] as const) {
    const html = renderToStaticMarkup(React.createElement(PhotoInspector, { item: makePhoto(total, found) }));
    assert.ok(html.includes('data-testid="photo-clue-callout"'));
    assert.ok(html.includes("photo-clue-callout pending"), "callout must keep the neutral style");
    assert.ok(!html.includes("photo-clue-callout done"), "callout must not switch to an all-found state");
    assert.ok(!html.includes("✓"), "callout must not show an all-found checkmark");
    const countMatch = html.match(/photo-clue-callout-count">([^<]*)</);
    assert.ok(countMatch, "callout count missing");
    const countText = countMatch![1]!;
    assert.equal(countText, photoClueFoundCountLabel(found, "sv"));
    assert.ok(!leaksTotal(countText, total), `rendered counter leaks total: ${countText}`);
    assert.ok(html.includes("Tryck direkt på misstänkta detaljer i bilden"), "instruction must stay");
  }

  // No i18n string used for active photo clues may contain a total placeholder.
  for (const dict of [sv, en]) {
    for (const key of [
      "photo.cluesFoundZero",
      "photo.cluesFoundOne",
      "photo.cluesFoundMany",
      "photo.cluesBadgeNone",
      "photo.cluesBadgeOne",
      "photo.cluesBadgeMany",
    ] as const) {
      assert.ok(!dict[key].includes("{total}"), `${key} must not reference the total`);
    }
    assert.ok(!("photo.cluesProgress" in dict), "old total-revealing progress key must be removed");
    assert.ok(!("photo.cluesBadgeDone" in dict), "old all-found badge key must be removed");
  }

  // Source guard: the evidence card badge in PhoneApp must not render totals or an all-found state.
  const phoneSrc = readFileSync(new URL("../src/components/PhoneApp.tsx", import.meta.url), "utf8");
  const badgeBlock = phoneSrc.slice(
    phoneSrc.indexOf('data-testid="photo-clue-badge"') - 200,
    phoneSrc.indexOf('data-testid="photo-clue-badge"') + 300,
  );
  assert.ok(badgeBlock.includes("photoClueBadgeLabel(photoStats.found"), "badge must use found-only label");
  assert.ok(!badgeBlock.includes("photoStats.total"), "badge must not pass the total");
  assert.ok(!badgeBlock.includes("allFound"), "badge must not switch to an all-found state");
});

test("All new playtest UX i18n keys exist in both sv.ts and en.ts", () => {
  const requiredKeys = [
    "intro.dialogLabel",
    "intro.skip",
    "intro.start",
    "intro.step1Title",
    "intro.step2Title",
    "intro.step3Title",
    "intro.step4Title",
    "evidence.stageBadge",
    "evidence.newBadge",
    "evidence.collapseAll",
    "evidence.expandAll",
    "evidence.newToastSingle",
    "evidence.newToastPlural",
    "photo.cluesPrompt",
    "photo.cluesFoundZero",
    "photo.cluesFoundOne",
    "photo.cluesFoundMany",
    "photo.cluesBadgeNone",
    "photo.cluesBadgeOne",
    "photo.cluesBadgeMany",
    "tv.stageIntroBadge",
  ] as const;

  for (const key of requiredKeys) {
    assert.ok(sv[key].trim().length > 0, `Missing SV key: ${key}`);
    assert.ok(en[key].trim().length > 0, `Missing EN key: ${key}`);
  }
  assert.deepEqual(Object.keys(en).sort(), Object.keys(sv).sort());
});
