import assert from "node:assert/strict";
import test from "node:test";
import { distributeFragments, fragmentIndexesForSlot } from "../src/game/split";

test("split clues for 1, 2, 3 and 4 players", () => {
  assert.deepEqual(fragmentIndexesForSlot(4, 1, 1), [0, 1, 2, 3]);

  const two = distributeFragments(4, 2);
  assert.deepEqual(two[0], [0, 2]);
  assert.deepEqual(two[1], [1, 3]);

  const three = distributeFragments(4, 3);
  assert.deepEqual(three[0], [0, 3]);
  assert.deepEqual(three[1], [1]);
  assert.deepEqual(three[2], [2]);
  assert.deepEqual(new Set(three.flat()).size, 4);

  const four = distributeFragments(4, 4);
  assert.deepEqual(four, [[0], [1], [2], [3]]);
});
