import assert from "node:assert/strict";
import test from "node:test";
import { ScoreTracker } from "../src/score.js";

test("the final score counts only first-try correct answers", () => {
  const score = new ScoreTracker(3);
  score.answer(true);
  score.answer(false);
  score.answer(true);
  score.answer(true);
  assert.equal(score.answered, 3);
  assert.equal(score.correctFirstTry, 2);
  assert.equal(score.percentage, 67);
  assert.throws(() => score.answer(true), /complete/);
});

test("a new session starts with a fresh score", () => {
  const score = new ScoreTracker(2);
  score.answer(false);
  score.answer(true);
  score.reset();
  assert.equal(score.answered, 0);
  assert.equal(score.correctFirstTry, 0);
  score.answer(true);
  assert.equal(score.correctFirstTry, 1);
});
