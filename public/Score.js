export default class Score {
  score = 0;
  highScore = 0;
  HIGH_SCORE_KEY = "highScore";

  constructor(ctx, scaleRatio) {
    this.ctx = ctx;
    this.canvas = ctx.canvas;
    this.scaleRatio = scaleRatio;

    // Show the local value immediately, then upgrade to the server's global high score.
    this.highScore = Number(localStorage.getItem(this.HIGH_SCORE_KEY)) || 0;
    this.loadHighScore();
  }

  async loadHighScore() {
    try {
      const res = await fetch("/api/scores/high");
      if (!res.ok) return;
      const { highScore } = await res.json();
      this.highScore = Math.max(this.highScore, Number(highScore) || 0);
    } catch {
      // offline or no DB: keep the localStorage value
    }
  }

  update(frameTimeDelta) {
    this.score += frameTimeDelta * 0.01;
  }

  reset() {
    this.score = 0;
  }

  // Called once per game over
  async setHighScore() {
    const final = Math.floor(this.score);
    if (final > this.highScore) {
      this.highScore = final;
      localStorage.setItem(this.HIGH_SCORE_KEY, final);
    }
    try {
      await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score: final }),
      });
    } catch {
      // offline: score stays local only
    }
  }

  draw() {
    const y = 20 * this.scaleRatio;
    const fontSize = 20 * this.scaleRatio;
    this.ctx.font = `${fontSize}px serif`;
    this.ctx.fillStyle = "#525250";
    const scoreX = this.canvas.width - 75 * this.scaleRatio;
    const highScoreX = scoreX - 125 * this.scaleRatio;

    const scorePadded = Math.floor(this.score).toString().padStart(6, 0);
    const highScorePadded = this.highScore.toString().padStart(6, 0);

    this.ctx.fillText(scorePadded, scoreX, y);
    this.ctx.fillText(`HI ${highScorePadded}`, highScoreX, y);
  }
}
