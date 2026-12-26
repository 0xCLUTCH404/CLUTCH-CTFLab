import { tiers } from "./questions.js";

export const TOTAL = tiers.reduce((sum, tier) => sum + tier.count, 0);

export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function buildSession(attempt, random = Math.random) {
  if (!Number.isSafeInteger(attempt) || attempt < 0) {
    throw new TypeError("attempt must be a nonnegative safe integer");
  }
  const parity = attempt % 2;
  const session = [];
  tiers.forEach((tier, tierIndex) => {
    if (tier.questions.length !== tier.count) {
      throw new Error(`Invalid question count in ${tier.name}`);
    }
    const selected = tier.questions.map((variants, levelIndex) => {
      if (variants.length !== 2) throw new Error(`Missing variant in ${tier.name}`);
      const variant = variants[(parity + levelIndex) % 2];
      const [prompt, answers, correct, explanation] = variant;
      if (answers.length !== 4 || correct < 0 || correct > 3 || !explanation) {
        throw new Error(`Invalid answer in ${tier.name}`);
      }
      const options = shuffle(answers.map((text, index) => ({ text, correct: index === correct })), random);
      return { prompt, options, explanation, tierIndex, levelIndex };
    });
    session.push(...shuffle(selected, random));
  });
  return session;
}
