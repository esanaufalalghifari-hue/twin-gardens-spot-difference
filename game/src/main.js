// Twin Gardens boot: wire state, input, sound and the render loop.
// The game opens straight into round 1 — one tap and you are hunting.
import { GameState } from "./game-state.js";
import { SoundSynth } from "./sound-synth.js";
import { InputControls } from "./input-controls.js";
import { drawStage } from "./render-stage.js";
import { stageShot } from "./shot-staging.js";
import { seedFromQuery } from "./seeded-random.js";
import { ROUNDS } from "./scene-catalog.js";

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(window.location.search);
const seed = seedFromQuery(window.location.search);

const sound = new SoundSynth();
const state = new GameState(seed, sound);

let startStamp = performance.now();
function clockSeconds() {
  return (performance.now() - startStamp) / 1000;
}

const input = new InputControls(canvas, state, sound, clockSeconds);

const shotName = params.get("shot");
if (shotName) {
  // Stage at a fixed moment so pulses and confetti sit mid-animation.
  startStamp = performance.now() - 2400;
  stageShot(state, shotName, clockSeconds());
}

let lastFrame = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - lastFrame) / 1000);
  lastFrame = nowMs;
  const now = clockSeconds();
  state.update(dt, now);
  drawStage(ctx, state, {
    now,
    reticle: input.reticle,
    muted: sound.muted,
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Small test hook so automated checks can tap exact difference points
// on either panel and read the resulting state. Harmless in normal play.
window.TwinGardensTest = {
  state,
  rounds: ROUNDS,
  tapPanel(side, x, y) {
    return state.tapPanel(side, x, y, clockSeconds());
  },
  useHint() {
    const target = state.useHint(clockSeconds());
    return target ? target.id : null;
  },
  startRound(index) {
    state.startRound(index);
  },
  summary() {
    return {
      mode: state.mode,
      roundIndex: state.roundIndex,
      found: [...state.found],
      remaining: state.remaining,
      score: state.score,
      streak: state.streak,
      wrongTaps: state.wrongTaps,
      hintsLeft: state.hintsLeft,
      hintTarget: state.hintTarget ? state.hintTarget.id : null,
      timeLeft: state.timeLeft,
    };
  },
};
