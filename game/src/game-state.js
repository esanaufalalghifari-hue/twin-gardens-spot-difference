// Round flow, scoring, timer and find/wrong/hint rules for Twin Gardens.
import { ROUNDS } from "./scene-catalog.js";
import { makeRng } from "./seeded-random.js";

export const HIT_RADIUS = 46;
export const HINTS_PER_ROUND = 3;
export const WRONG_TIME_COST = 3;

export class GameState {
  constructor(seed, sound) {
    this.seed = seed;
    this.rng = makeRng(seed);
    this.sound = sound;
    this.score = 0;
    this.totalFound = 0;
    this.mode = "playing"; // playing | complete | timeout | campaign | paused
    this.pausedFrom = "playing";
    this.frozen = false; // screenshot staging holds the clock still
    this.startRound(0);
  }

  get round() {
    return ROUNDS[this.roundIndex];
  }

  get remaining() {
    return this.round.differences.length - this.found.size;
  }

  get timeFraction() {
    return Math.max(0, this.timeLeft / this.round.seconds);
  }

  startRound(index) {
    this.roundIndex = index;
    this.found = new Set();
    this.streak = 0;
    this.bestStreak = 0;
    this.wrongTaps = 0;
    this.hintsLeft = HINTS_PER_ROUND;
    this.hintsUsed = 0;
    this.timeLeft = this.round.seconds;
    this.elapsed = 0;
    this.hintTarget = null;
    this.hintUntil = 0;
    this.wrongMark = null;
    this.wobbleUntil = 0;
    this.sparkles = [];
    this.floaters = [];
    this.confetti = [];
    this.lastFindAt = -10;
    this.mode = "playing";
    this.roundStars = 0;
    this.roundBonus = 0;
  }

  restartCampaign() {
    this.score = 0;
    this.totalFound = 0;
    this.startRound(0);
  }

  // A tap in panel coordinates on either picture. Returns what happened.
  tapPanel(side, x, y, now) {
    if (this.mode !== "playing") return "ignored";
    const hit = this.round.differences.find((d) => {
      if (this.found.has(d.id)) return false;
      const dx = d.x - x;
      const dy = d.y - y;
      return dx * dx + dy * dy <= HIT_RADIUS * HIT_RADIUS;
    });
    if (hit) return this.registerFind(hit, side, now);
    return this.registerWrong(side, x, y, now);
  }

  registerFind(difference, side, now) {
    this.found.add(difference.id);
    this.totalFound += 1;
    this.streak = now - this.lastFindAt < 14 ? this.streak + 1 : 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.lastFindAt = now;
    const multiplier = 1 + 0.5 * Math.min(this.streak - 1, 4);
    const points = Math.round(100 * multiplier);
    this.score += points;
    this.floaters.push({
      x: difference.x, y: difference.y - 44, side,
      text: "+" + points, born: now,
    });
    for (let i = 0; i < 16; i++) {
      const angle = this.rng() * Math.PI * 2;
      const speed = 40 + this.rng() * 110;
      this.sparkles.push({
        x: difference.x, y: difference.y, side,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 30,
        born: now, life: 0.65 + this.rng() * 0.4,
        colour: ["#ffd94d", "#7bd3a8", "#ef7aa0", "#ffffff"][i % 4],
      });
    }
    if (this.hintTarget && this.hintTarget.id === difference.id) {
      this.hintTarget = null;
    }
    this.sound.findChime(this.streak);
    if (this.remaining === 0) this.finishRound(now);
    return "found";
  }

  registerWrong(side, x, y, now) {
    this.wrongTaps += 1;
    this.streak = 0;
    this.timeLeft = Math.max(1, this.timeLeft - WRONG_TIME_COST);
    this.wrongMark = { side, x, y, born: now };
    this.wobbleUntil = now + 0.32;
    this.floaters.push({ x, y: y - 34, side, text: "-3s", born: now, soft: true });
    this.sound.wrongThud();
    return "wrong";
  }

  useHint(now) {
    if (this.mode !== "playing" || this.hintsLeft <= 0) return null;
    const unfound = this.round.differences.filter((d) => !this.found.has(d.id));
    if (unfound.length === 0) return null;
    const target = unfound[Math.floor(this.rng() * unfound.length)];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.hintTarget = target;
    this.hintUntil = now + 1.6;
    this.score = Math.max(0, this.score - 40);
    this.sound.hintShimmer();
    return target;
  }

  finishRound(now) {
    this.roundBonus = Math.round(this.timeLeft) * 5;
    this.score += this.roundBonus;
    let stars = 3;
    if (this.wrongTaps >= 3 || this.hintsUsed >= 2) stars = 2;
    if (this.wrongTaps >= 6 || this.hintsUsed >= 3) stars = 1;
    this.roundStars = stars;
    this.mode = this.roundIndex >= ROUNDS.length - 1 ? "campaign" : "complete";
    this.burstConfetti(now);
    if (this.mode === "campaign") this.sound.campaignFanfare();
    else this.sound.roundFanfare();
  }

  burstConfetti(now) {
    const colours = ["#ef476f", "#ffd166", "#2a9d8f", "#5b8def", "#c77dff", "#7bd3a8"];
    for (let i = 0; i < 130; i++) {
      this.confetti.push({
        x: this.rng() * 1280,
        y: -30 - this.rng() * 260,
        vx: (this.rng() - 0.5) * 70,
        vy: 130 + this.rng() * 170,
        size: 6 + this.rng() * 8,
        spin: this.rng() * Math.PI * 2,
        spinSpeed: (this.rng() - 0.5) * 9,
        colour: colours[i % colours.length],
        born: now,
      });
    }
  }

  nextRound() {
    if (this.roundIndex < ROUNDS.length - 1) {
      this.startRound(this.roundIndex + 1);
    }
  }

  togglePause() {
    if (this.mode === "playing") {
      this.pausedFrom = this.mode;
      this.mode = "paused";
    } else if (this.mode === "paused") {
      this.mode = this.pausedFrom;
    }
  }

  update(dt, now) {
    if (this.frozen) return;
    if (this.mode === "playing") {
      this.elapsed += dt;
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.mode = "timeout";
        this.sound.wrongThud();
      }
    }
    if (this.hintTarget && now > this.hintUntil) this.hintTarget = null;
    this.sparkles = this.sparkles.filter((s) => now - s.born < s.life);
    this.floaters = this.floaters.filter((f) => now - f.born < 1.15);
    for (const piece of this.confetti) {
      const age = now - piece.born;
      piece.currentX = piece.x + piece.vx * age;
      piece.currentY = piece.y + piece.vy * age;
      piece.currentSpin = piece.spin + piece.spinSpeed * age;
    }
    this.confetti = this.confetti.filter((p) => p.currentY < 850);
  }
}
