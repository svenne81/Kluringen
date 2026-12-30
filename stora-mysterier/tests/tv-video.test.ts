import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { applyAction, createLobbyRoom, finishTvVideo, hydrateRoom, joinRoom, type RoomAction } from "../src/game/engine";
import type { RoomState } from "../src/game/types";
import { buildView } from "../src/game/view";
import { buildDebrief } from "../src/game/resolution";
import { requireCase } from "../src/cases/registry";
import { TvVideoOverlay, TvVideoRemote } from "../src/components/TvVideo";
import { DebriefPanel } from "../src/components/DebriefPanel";

function setup() {
  const now = new Date("2026-12-30T19:00:00Z");
  const room0 = createLobbyRoom({ id: "r-video", code: "TEST-VIDEO", caseId: "visby-ringmur", now });
  const joined = joinRoom(room0, { name: "Sven", now });
  assert.ok(!("error" in joined));
  let room: RoomState = joined.room;
  const token = joined.slot.token;
  const raw = (action: RoomAction, t = token) => {
    const result = applyAction(room, t, action, now);
    if (!("error" in result)) room = result.room;
    return result;
  };
  const act = (action: RoomAction) => {
    const result = raw(action);
    assert.ok(!("error" in result), JSON.stringify(result));
  };
  act({ type: "start" });
  return { now, raw, act, get room() { return room; }, set room(next: RoomState) { room = next; } };
}

test("intro is sent to the paired TV, replayed and stopped, also in older rooms", () => {
  const s = setup();
  assert.equal(s.room.tv.video, undefined);
  assert.ok("error" in s.raw({ type: "tvVideo", kind: "intro", playing: true }), "no TV paired");
  s.act({ type: "pairTv", pairingCode: "TV-4821" });
  assert.ok("error" in s.raw({ type: "tvVideo", kind: "intro", playing: true }, "wrong-token"));
  assert.ok("error" in s.raw({ type: "tvVideo", kind: "intro", playing: true, src: "https://example.com/x.mp4" }));

  s.act({ type: "tvVideo", kind: "intro", playing: true, src: "/video/intros/visby-intro.mp4" });
  const first = s.room.tv.video!;
  assert.equal(first.src, "/video/intros/visby-intro.mp4");
  assert.equal(first.playing, true);
  assert.deepEqual(buildView(s.room, { kind: "tv", token: "tv" }, s.now).tv.video, first);
  assert.deepEqual(hydrateRoom(JSON.parse(JSON.stringify(s.room))).tv.video, first);

  s.act({ type: "tvVideo", kind: "intro", playing: true });
  const second = s.room.tv.video!;
  assert.equal(second.id, first.id + 1);
  assert.equal(finishTvVideo(s.room, first.id), s.room, "late end from previous playback is ignored");
  s.act({ type: "tvVideo", kind: "intro", playing: false, id: first.id });
  assert.equal(s.room.tv.video?.playing, true);

  s.room = finishTvVideo(s.room, second.id);
  assert.equal(s.room.tv.video?.playing, false);
  s.act({ type: "tvVideo", kind: "intro", playing: true });
  s.act({ type: "unpairTv" });
  assert.equal(s.room.tv.video?.playing, false, "unpairing stops the video");
});

test("automatic intro starts only once for several phones", () => {
  const s = setup();
  s.act({ type: "pairTv", pairingCode: "TV-4821" });
  s.act({ type: "tvVideo", kind: "intro", playing: true, auto: true });
  const id = s.room.tv.video!.id;
  s.act({ type: "tvVideo", kind: "intro", playing: true, auto: true });
  assert.equal(s.room.tv.video!.id, id);
  s.room = finishTvVideo(s.room, id);
  s.act({ type: "tvVideo", kind: "intro", playing: true, auto: true });
  assert.equal(s.room.tv.video!.playing, false);
  s.act({ type: "tvVideo", kind: "intro", playing: true });
  assert.equal(s.room.tv.video!.playing, true, "manual replay still works");
});

test("resolution video is only available after the case ends and stops when leaving the debrief", () => {
  const s = setup();
  s.act({ type: "pairTv", pairingCode: "TV-4821" });
  assert.ok("error" in s.raw({ type: "tvVideo", kind: "resolution", playing: true }));
  assert.ok("error" in s.raw({ type: "tvVideo", kind: "intro", playing: true, src: "/video/resolutions/visby-resolution.mp4" }));
  s.act({ type: "tvVideo", kind: "intro", playing: true });
  s.act({ type: "reveal" });
  assert.equal(s.room.tv.video?.playing, false);
  s.act({ type: "tvVideo", kind: "resolution", playing: true, src: "/video/resolutions/visby-resolution.mp4" });
  assert.equal(s.room.tv.video?.kind, "resolution");
  assert.equal(s.room.tv.video?.playing, true);
  assert.equal(s.room.resolutionStep, 7);
  s.act({ type: "setResolutionStep", step: 8 });
  assert.equal(s.room.tv.video?.playing, false);
  s.act({ type: "tvVideo", kind: "resolution", playing: true });
  s.act({ type: "pairTv", pairingCode: "TV-1234" });
  assert.equal(s.room.tv.video?.playing, false);
});

test("TV video starts without sound until the TV is unlocked", () => {
  const render = (soundUnlocked: boolean) => renderToStaticMarkup(React.createElement(TvVideoOverlay, {
    src: "/video/intros/visby-intro.mp4",
    kind: "intro",
    locale: "sv",
    soundUnlocked,
    onUnlock: () => undefined,
    onClose: () => undefined,
  }));
  const locked = render(false);
  assert.match(locked, /tv-video-unmute/);
  const unlocked = render(true);
  assert.doesNotMatch(unlocked, /tv-video-unmute/);
  assert.match(unlocked, /autoplay/i);

  const remote = renderToStaticMarkup(React.createElement(TvVideoRemote, {
    kind: "intro", playing: true, locale: "sv", audioUnlocked: true, connected: true,
    onPlay: () => undefined, onStop: () => undefined,
  }));
  assert.match(remote, /Spelas på TV:n/);
  assert.match(remote, /tv-video-play/);
  assert.match(remote, /tv-video-stop/);

  const s = setup();
  s.act({ type: "reveal" });
  const html = renderToStaticMarkup(React.createElement(DebriefPanel, {
    debrief: buildDebrief(requireCase("visby-ringmur"), s.room), locale: "sv", variant: "phone", muted: true,
  }));
  assert.match(html, /debrief-panel/);
});
