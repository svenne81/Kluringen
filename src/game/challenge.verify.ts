import assert from "node:assert/strict";
import {
  compareChallenge,
  encodeChallengeUrl,
  parseChallengeSearch,
  resolvePlayableChallenge,
} from "./challenge";
import { formatDuration, formatShortDuration } from "./timer";
import { WEEKS } from "./weeks";

// 1. Timer formatting
assert.equal(formatDuration(0), "00:00");
assert.equal(formatDuration(42), "00:42");
assert.equal(formatDuration(125), "02:05");
assert.equal(formatShortDuration(42), "0:42");
assert.equal(formatShortDuration(125), "2:05");

// 2. Encoding & decoding round-trip (weekday + weekend, with/without time & name)
const url1 = encodeChallengeUrl({
  weekId: "v2",
  slot: "thu",
  attempts: 1,
  seconds: 42,
  name: "Sven",
});
assert.equal(url1, "https://veckansfall.se/?utmaning=v2-thu&f=1&t=42&n=Sven");
const parsed1 = parseChallengeSearch(new URL(url1).search);
assert.deepEqual(parsed1, {
  weekId: "v2",
  slot: "thu",
  attempts: 1,
  seconds: 42,
  name: "Sven",
});

const url2 = encodeChallengeUrl({ weekId: "v1", slot: "weekend", attempts: 3 });
assert.equal(url2, "https://veckansfall.se/?utmaning=v1-weekend&f=3");
assert.deepEqual(parseChallengeSearch(new URL(url2).search), {
  weekId: "v1",
  slot: "weekend",
  attempts: 3,
});

// 3. Spoiler-free guarantee: encoded URL never contains any answer or culprit from the week
const v1 = WEEKS[0];
const v1MonUrl = encodeChallengeUrl({ weekId: v1.id, slot: "mon", attempts: 1, seconds: 19, name: "Eva" });
const monAccept = v1.days[0].accept;
if (monAccept.kind === "one-of") {
  for (const ans of monAccept.values) {
    assert.ok(!v1MonUrl.toLowerCase().includes(ans.toLowerCase()), "Utmaningslänken får aldrig innehålla svaret");
  }
}
const v1EndUrl = encodeChallengeUrl({ weekId: v1.id, slot: "weekend", attempts: 2 });
assert.ok(!v1EndUrl.toLowerCase().includes(v1.weekend.culprit.toLowerCase()), "Helglänken får aldrig innehålla tjuven");

// 4. Invalid / malformed links safely return null
assert.equal(parseChallengeSearch(""), null);
assert.equal(parseChallengeSearch("?utmaning=v999-mon&f=1"), null);
assert.equal(parseChallengeSearch("?utmaning=v1-sat&f=1"), null);
assert.equal(parseChallengeSearch("?utmaning=v1-mon&f=0"), null);
assert.equal(parseChallengeSearch("?utmaning=v1-mon&f=4"), null); // weekday max is 3
assert.equal(parseChallengeSearch("?utmaning=v1-weekend&f=6"), null); // weekend max is 5
assert.equal(parseChallengeSearch("?utmaning=v1-mon&f=1&t=-5"), null);
assert.equal(parseChallengeSearch("?utmaning=v1-mon&f=1&t=abc"), null);

// 5. Future-date lock is strictly respected (on 2026-12-24 Thursday, v2-thu is playable, v2-fri and v17-mon are NOT)
const dec24 = new Date("2026-12-24T12:00:00+01:00");
assert.ok(resolvePlayableChallenge("?utmaning=v2-thu&f=1&t=42", false, dec24) !== null);
assert.equal(resolvePlayableChallenge("?utmaning=v2-fri&f=1", false, dec24), null);
assert.equal(resolvePlayableChallenge("?utmaning=v2-weekend&f=1", false, dec24), null);
assert.equal(resolvePlayableChallenge("?utmaning=v17-mon&f=1", false, dec24), null);
// In owner preview mode (?test=1), future weeks are allowed
assert.ok(resolvePlayableChallenge("?utmaning=v17-mon&f=1", true, dec24) !== null);

// 6. Challenge comparison logic
assert.equal(
  compareChallenge({ weekId: "v1", slot: "mon", attempts: 2, seconds: 50, name: "Sven" }, { attempts: 1, seconds: 60 }).outcome,
  "win",
);
assert.equal(
  compareChallenge({ weekId: "v1", slot: "mon", attempts: 1, seconds: 50, name: "Sven" }, { attempts: 2, seconds: 20 }).outcome,
  "loss",
);
assert.equal(
  compareChallenge({ weekId: "v1", slot: "mon", attempts: 1, seconds: 50, name: "Sven" }, { attempts: 1, seconds: 35 }).outcome,
  "win",
);
assert.equal(
  compareChallenge({ weekId: "v1", slot: "mon", attempts: 1, seconds: 35, name: "Sven" }, { attempts: 1, seconds: 50 }).outcome,
  "loss",
);
assert.equal(
  compareChallenge({ weekId: "v1", slot: "mon", attempts: 1, seconds: 35, name: "Sven" }, { attempts: 1, seconds: 35 }).outcome,
  "tie",
);
assert.equal(
  compareChallenge({ weekId: "v1", slot: "mon", attempts: 1, seconds: 35, name: "Sven" }, { attempts: 1 }).outcome,
  "tie",
);

console.log("Alla utmanings- och tidtagningskontroller gick igenom.");
