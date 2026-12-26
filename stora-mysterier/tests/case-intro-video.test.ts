import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getLocalizedCase } from "../src/cases/localize";
import { requireCase } from "../src/cases/registry";
import { CaseIntroVideoOverlay } from "../src/components/CaseIntroVideoOverlay";
import {
  caseIntroVideoSeenKey,
  hasSeenCaseIntroVideo,
  markCaseIntroVideoSeen,
  shouldAutoPlayCaseIntroVideo,
} from "../src/lib/playtest-ux";

const EXPECTED: Record<string, string> = {
  "smakprov-vaxholm": "/video/intros/vaxholm-intro.mp4",
  "grisslehamn-pilot": "/video/intros/grisslehamn-intro.mp4",
  "siljan-langbryggan": "/video/intros/siljan-intro.mp4",
  "visby-ringmur": "/video/intros/visby-intro.mp4",
};

function memoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

test("the four first cases define introVideoUrl pointing to existing non-empty MP4 files", () => {
  for (const [caseId, url] of Object.entries(EXPECTED)) {
    const mystery = requireCase(caseId);
    assert.equal(mystery.introVideoUrl, url, caseId);
    const file = join(process.cwd(), "public", url);
    assert.ok(existsSync(file), file + " exists");
    assert.ok(statSync(file).size > 10_000, file + " is non-empty");
    assert.equal(readFileSync(file).subarray(4, 8).toString("ascii"), "ftyp", file + " is an MP4");
  }
});

test("English localization preserves introVideoUrl", () => {
  for (const [caseId, url] of Object.entries(EXPECTED)) {
    assert.equal(getLocalizedCase(caseId, "sv").introVideoUrl, url, caseId + " sv");
    assert.equal(getLocalizedCase(caseId, "en").introVideoUrl, url, caseId + " en");
  }
});

test("intro clip auto-plays once per room, only in active play at Etapp 1", () => {
  const storage = memoryStorage();
  const base = {
    code: "abcd",
    status: "active",
    introVideoUrl: "/video/intros/grisslehamn-intro.mp4",
    stages: [
      { number: 1, completed: false },
      { number: 2, completed: false },
    ],
  };
  assert.equal(caseIntroVideoSeenKey(" abcd "), "stora-mysterier-intro-seen-ABCD");
  assert.equal(shouldAutoPlayCaseIntroVideo(base, storage), true);
  // Lobby: not yet.
  assert.equal(shouldAutoPlayCaseIntroVideo({ ...base, status: "lobby" }, storage), false);
  // Case without a clip.
  assert.equal(shouldAutoPlayCaseIntroVideo({ ...base, introVideoUrl: null }, storage), false);
  // Later stage: no auto-play (replay button still available).
  assert.equal(
    shouldAutoPlayCaseIntroVideo(
      { ...base, stages: [{ number: 1, completed: true }, { number: 2, completed: false }] },
      storage,
    ),
    false,
  );
  // Solved / revealed rooms never auto-play.
  assert.equal(shouldAutoPlayCaseIntroVideo({ ...base, status: "solved" }, storage), false);

  markCaseIntroVideoSeen(base.code, storage);
  assert.equal(hasSeenCaseIntroVideo("ABCD", storage), true);
  assert.equal(shouldAutoPlayCaseIntroVideo(base, storage), false, "reload does not replay");
  // Another room is independent.
  assert.equal(shouldAutoPlayCaseIntroVideo({ ...base, code: "WXYZ" }, storage), true);
});

test("intro overlay renders video, skip and sound controls (SV)", () => {
  const html = renderToStaticMarkup(
    React.createElement(CaseIntroVideoOverlay, {
      open: true,
      src: "/video/intros/vaxholm-intro.mp4",
      caseTitle: "Nyckeln vid Vaxholms kaj",
      onClose: () => undefined,
    }),
  );
  assert.match(html, /data-testid="case-intro-video"/);
  assert.match(html, /<video[^>]*src="\/video\/intros\/vaxholm-intro.mp4"/);
  assert.match(html, /playsinline/i);
  assert.match(html, /Hoppa över/);
  assert.match(html, /Ljud av/);
  const closed = renderToStaticMarkup(
    React.createElement(CaseIntroVideoOverlay, { open: false, src: "/video/intros/vaxholm-intro.mp4", onClose: () => undefined }),
  );
  assert.equal(closed, "");
});
