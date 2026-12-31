import assert from "node:assert/strict";
import test from "node:test";
import { tiers } from "../src/questions.js";
import { buildSession, TOTAL } from "../src/session.js";

test("the 60 levels follow the requested five difficulty tiers", () => {
  assert.deepEqual(tiers.map((tier) => tier.count), [5, 5, 10, 20, 20]);
  assert.equal(TOTAL, 60);
  const session = buildSession(0, () => 0.5);
  assert.equal(session.length, TOTAL);
  assert.deepEqual(
    session.map((item) => item.tierIndex),
    tiers.flatMap((tier, index) => Array(tier.count).fill(index)),
  );
});

test("every answer set has one correct option and an explanation", () => {
  const allPrompts = [];
  for (const tier of tiers) {
    for (const variants of tier.questions) {
      assert.equal(variants.length, 2);
      for (const [prompt, answers, correct, explanation] of variants) {
        assert.equal(answers.length, 4, prompt);
        assert.equal(new Set(answers).size, 4, prompt);
        assert.ok(correct >= 0 && correct < 4, prompt);
        assert.ok(explanation.length > 20, prompt);
        allPrompts.push(prompt);
      }
    }
  }
  assert.equal(allPrompts.length, 120);
  assert.equal(new Set(allPrompts).size, 120);
  for (const item of buildSession(1, () => 0.2)) {
    assert.equal(item.options.filter((option) => option.correct).length, 1, item.prompt);
  }
});

test("consecutive sessions use different prompts at every level", () => {
  const first = buildSession(0, () => 0.5);
  const second = buildSession(1, () => 0.5);
  assert.equal(new Set(first.map((item) => item.prompt)).size, TOTAL);
  assert.equal(new Set(second.map((item) => item.prompt)).size, TOTAL);
  assert.ok(first.every((item) => !second.some((other) => other.prompt === item.prompt)));
  assert.deepEqual(first.map((item) => item.tierIndex), second.map((item) => item.tierIndex));
});

test("large safe attempt counts retain their variant parity", () => {
  const prompts = attempt => buildSession(attempt, () => 0.5).map(item => item.prompt);
  assert.deepEqual(prompts(Number.MAX_SAFE_INTEGER), prompts(1));
  assert.deepEqual(prompts(Number.MAX_SAFE_INTEGER - 1), prompts(0));
});
