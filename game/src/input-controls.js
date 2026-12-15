// Pointer and keyboard controls. One tap anywhere on either picture
// marks a find; buttons live in the footer and on overlay cards.
import {
  PANEL_POSITIONS, HINT_BUTTON, PAUSE_BUTTON, SOUND_BUTTON,
  OVERLAY_BUTTON, RETRY_BUTTON, pointInRect,
} from "./render-stage.js";
import { PANEL_W, PANEL_H } from "./paint-helpers.js";

export class InputControls {
  constructor(canvas, state, sound, clock) {
    this.canvas = canvas;
    this.state = state;
    this.sound = sound;
    this.clock = clock; // () => seconds, shared with the render loop
    this.reticle = { side: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
    canvas.addEventListener("pointerdown", (event) => this.onPointer(event));
    window.addEventListener("keydown", (event) => this.onKey(event));
  }

  toStageCoords(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * this.canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * this.canvas.height,
    };
  }

  onPointer(event) {
    event.preventDefault();
    this.sound.ensureContext();
    const { x, y } = this.toStageCoords(event);
    const state = this.state;
    const now = this.clock();

    if (pointInRect(x, y, SOUND_BUTTON)) {
      this.sound.toggleMute();
      return;
    }
    if (pointInRect(x, y, PAUSE_BUTTON)) {
      state.togglePause();
      this.sound.buttonClick();
      return;
    }
    if (state.mode === "complete" && pointInRect(x, y, OVERLAY_BUTTON)) {
      state.nextRound();
      this.sound.buttonClick();
      return;
    }
    if (state.mode === "campaign" && pointInRect(x, y, OVERLAY_BUTTON)) {
      state.restartCampaign();
      this.sound.buttonClick();
      return;
    }
    if (state.mode === "timeout" && pointInRect(x, y, RETRY_BUTTON)) {
      state.startRound(state.roundIndex);
      this.sound.buttonClick();
      return;
    }
    if (state.mode !== "playing") return;
    if (pointInRect(x, y, HINT_BUTTON)) {
      state.useHint(now);
      return;
    }
    for (let side = 0; side < 2; side++) {
      const pos = PANEL_POSITIONS[side];
      const px = x - pos.x;
      const py = y - pos.y;
      if (px >= 0 && px <= PANEL_W && py >= 0 && py <= PANEL_H) {
        this.reticle = { side, x: px, y: py, visible: false };
        state.tapPanel(side, px, py, now);
        return;
      }
    }
  }

  onKey(event) {
    const state = this.state;
    const now = this.clock();
    const key = event.key;
    const step = event.shiftKey ? 52 : 20;
    if (key.startsWith("Arrow")) {
      event.preventDefault();
      this.reticle.visible = true;
      if (key === "ArrowLeft") this.reticle.x -= step;
      if (key === "ArrowRight") this.reticle.x += step;
      if (key === "ArrowUp") this.reticle.y -= step;
      if (key === "ArrowDown") this.reticle.y += step;
      // Crossing the middle hops the reticle to the other twin.
      if (this.reticle.x > PANEL_W && this.reticle.side === 0) {
        this.reticle.side = 1;
        this.reticle.x = 24;
      }
      if (this.reticle.x < 0 && this.reticle.side === 1) {
        this.reticle.side = 0;
        this.reticle.x = PANEL_W - 24;
      }
      this.reticle.x = Math.max(8, Math.min(PANEL_W - 8, this.reticle.x));
      this.reticle.y = Math.max(8, Math.min(PANEL_H - 8, this.reticle.y));
      return;
    }
    if (key === "Tab") {
      event.preventDefault();
      this.reticle.visible = true;
      this.reticle.side = 1 - this.reticle.side;
      return;
    }
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      this.sound.ensureContext();
      if (state.mode === "complete") state.nextRound();
      else if (state.mode === "campaign") state.restartCampaign();
      else if (state.mode === "timeout") state.startRound(state.roundIndex);
      else if (state.mode === "playing") {
        this.reticle.visible = true;
        state.tapPanel(this.reticle.side, this.reticle.x, this.reticle.y, now);
      }
      return;
    }
    const lower = key.toLowerCase();
    if (lower === "h") state.useHint(now);
    else if (lower === "m") this.sound.toggleMute();
    else if (lower === "p") state.togglePause();
    else if (lower === "r" && state.mode !== "campaign") {
      state.startRound(state.roundIndex);
    }
  }
}
