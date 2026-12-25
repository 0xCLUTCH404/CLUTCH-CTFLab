export class ScoreTracker {
  constructor(total) {
    this.total = total;
    this.reset();
  }

  reset() {
    this.correctFirstTry = 0;
    this.answered = 0;
    this.attemptsOnCurrent = 0;
  }

  answer(isCorrect) {
    if (this.answered >= this.total) throw new Error("Quiz already complete");
    this.attemptsOnCurrent += 1;
    if (isCorrect) {
      if (this.attemptsOnCurrent === 1) this.correctFirstTry += 1;
      this.answered += 1;
      this.attemptsOnCurrent = 0;
    }
  }

  get percentage() {
    return Math.round((this.correctFirstTry / this.total) * 100);
  }
}
