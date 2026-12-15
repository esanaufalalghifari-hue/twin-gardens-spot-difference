// All on-canvas drawing: header, twin panels, markers, footer, overlays.
// Logical stage is 1280x800; CSS scales it to the window.
import { PANEL_W, PANEL_H, disc, ellipse, polygon, fillRound, strokeLine, roundedRect, star, textLabel } from "./paint-helpers.js";
import { ROUNDS, TOTAL_DIFFERENCES } from "./scene-catalog.js";

export const STAGE_W = 1280;
export const STAGE_H = 800;
export const PANEL_POSITIONS = [
  { x: 24, y: 132 },
  { x: 656, y: 132 },
];
export const HINT_BUTTON = { x: 848, y: 712, w: 196, h: 60 };
export const PAUSE_BUTTON = { x: 1058, y: 712, w: 88, h: 60 };
export const SOUND_BUTTON = { x: 1158, y: 712, w: 98, h: 60 };
export const OVERLAY_BUTTON = { x: 490, y: 552, w: 300, h: 66 };
export const RETRY_BUTTON = { x: 490, y: 700, w: 300, h: 66 };

const CREAM = "#fdf6df";
const INK = "#17323d";

export function drawStage(ctx, state, view) {
  drawBackdrop(ctx);
  drawHeader(ctx, state);
  drawTimerBar(ctx, state, view.now);
  for (let side = 0; side < 2; side++) drawPanel(ctx, state, view, side);
  drawFooter(ctx, state, view);
  if (state.mode === "complete" || state.mode === "campaign") {
    drawCompleteCard(ctx, state);
  }
  if (state.mode === "timeout") drawTimeoutBanner(ctx, state);
  if (state.mode === "paused") drawPausedCard(ctx);
  drawConfetti(ctx, state);
}

function drawBackdrop(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  grad.addColorStop(0, "#14424f");
  grad.addColorStop(0.6, "#0f3542");
  grad.addColorStop(1, "#0b2a35");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  ctx.fillStyle = "rgba(255,246,223,0.05)";
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 16; col++) {
      disc(ctx, 40 + col * 82 + (row % 2) * 40, 36 + row * 82, 3, "rgba(255,246,223,0.05)");
    }
  }
}

function drawHeader(ctx, state) {
  textLabel(ctx, "TWIN GARDENS", 28, 40, 37, CREAM, "left");
  textLabel(ctx, "Spot the difference", 30, 74, 20, "#a8d8c8", "left", 700);
  const round = state.round;
  textLabel(ctx, "Round " + (state.roundIndex + 1) + " of " + ROUNDS.length + "  ·  " + round.name,
    30, 102, 19, "#ffd166", "left", 800);

  // Big remaining counter in the middle: the number judges look for.
  fillRound(ctx, 478, 14, 324, 82, 24, "#fdf6df");
  fillRound(ctx, 478, 14, 324, 82, 24, "rgba(255,209,102,0.25)");
  const leftText = state.remaining === 1 ? "1 LEFT" : state.remaining + " LEFT";
  textLabel(ctx, leftText, 640, 46, 46, INK);
  drawProgressPips(ctx, state, 640, 80);

  textLabel(ctx, "SCORE", 1252, 30, 17, "#a8d8c8", "right", 800);
  textLabel(ctx, String(state.score), 1252, 62, 38, CREAM, "right");
  if (state.streak >= 2) {
    const mult = 1 + 0.5 * Math.min(state.streak - 1, 4);
    fillRound(ctx, 1086, 80, 166, 30, 15, "#ef476f");
    textLabel(ctx, "STREAK x" + mult.toFixed(1).replace(".0", ""), 1169, 96, 18, "#ffffff");
  } else {
    textLabel(ctx, state.totalFound + " of " + TOTAL_DIFFERENCES + " found overall",
      1252, 96, 16, "#a8d8c8", "right", 700);
  }
}

function drawProgressPips(ctx, state, centreX, y) {
  const total = state.round.differences.length;
  const gap = 26;
  const startX = centreX - ((total - 1) * gap) / 2;
  for (let i = 0; i < total; i++) {
    const found = i < state.found.size;
    disc(ctx, startX + i * gap, y, 8, found ? "#2a9d8f" : "#d8cfb4");
    if (found) {
      strokeLine(ctx, startX + i * gap - 4, y, startX + i * gap - 1, y + 3.4, "#ffffff", 2.6);
      strokeLine(ctx, startX + i * gap - 1, y + 3.4, startX + i * gap + 4.4, y - 3.6, "#ffffff", 2.6);
    }
  }
}

function drawTimerBar(ctx, state, now) {
  const x = 830;
  const y = 34;
  const w = 196;
  const fraction = state.timeFraction;
  fillRound(ctx, x, y, w, 26, 13, "rgba(255,246,223,0.18)");
  let colour = "#7bd3a8";
  if (fraction < 0.45) colour = "#ffd166";
  if (fraction < 0.22) colour = "#ef476f";
  if (fraction < 0.22 && Math.sin(now * 9) > 0.3) colour = "#ff7b9c";
  if (fraction > 0) fillRound(ctx, x + 3, y + 3, Math.max(20, (w - 6) * fraction), 20, 10, colour);
  const secs = Math.ceil(state.timeLeft);
  const clock = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
  textLabel(ctx, clock, x + w / 2, y + 44, 21, fraction < 0.22 ? "#ff9db4" : CREAM);
  textLabel(ctx, "TIME", x + w / 2, y - 14, 14, "#a8d8c8", "center", 800);
}

function drawPanel(ctx, state, view, side) {
  const pos = PANEL_POSITIONS[side];
  let wobble = 0;
  if (view.now < state.wobbleUntil && state.wrongMark && state.wrongMark.side === side) {
    wobble = Math.sin((state.wobbleUntil - view.now) * 46) * 4;
  }
  ctx.save();
  ctx.translate(pos.x + wobble, pos.y);
  // Frame shadow and border.
  fillRound(ctx, -5, -3, PANEL_W + 10, PANEL_H + 12, 22, "rgba(0,0,0,0.35)");
  roundedRect(ctx, 0, 0, PANEL_W, PANEL_H, 18);
  ctx.clip();
  state.round.draw(ctx, side === 1);
  drawPanelMarkers(ctx, state, view, side);
  ctx.restore();
  ctx.strokeStyle = side === 0 ? "#fdf6df" : "#ffd166";
  ctx.lineWidth = 5;
  roundedRect(ctx, pos.x + wobble, pos.y, PANEL_W, PANEL_H, 18);
  ctx.stroke();
  // Corner tag so the twins read as a pair at a glance.
  fillRound(ctx, pos.x + wobble + 14, pos.y + 12, 118, 32, 16, "rgba(15,42,53,0.78)");
  textLabel(ctx, side === 0 ? "PICTURE A" : "PICTURE B", pos.x + wobble + 73, pos.y + 29, 17, CREAM);
}

function drawPanelMarkers(ctx, state, view, side) {
  const now = view.now;
  for (const d of state.round.differences) {
    if (state.found.has(d.id)) drawFoundRing(ctx, d.x, d.y);
    else if (state.mode === "timeout") drawRevealRing(ctx, d.x, d.y, now);
  }
  if (state.hintTarget && state.mode === "playing") {
    const pulse = 52 + Math.sin(now * 7) * 12;
    ctx.strokeStyle = "#ffb703";
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(state.hintTarget.x, state.hintTarget.y, pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    disc(ctx, state.hintTarget.x, state.hintTarget.y - pulse - 14, 13, "#ffb703");
    textLabel(ctx, "?", state.hintTarget.x, state.hintTarget.y - pulse - 13, 19, INK);
  }
  if (state.wrongMark && state.wrongMark.side === side && now - state.wrongMark.born < 0.7) {
    const age = now - state.wrongMark.born;
    ctx.globalAlpha = 1 - age / 0.7;
    strokeLine(ctx, state.wrongMark.x - 16, state.wrongMark.y - 16,
      state.wrongMark.x + 16, state.wrongMark.y + 16, "#ef476f", 8);
    strokeLine(ctx, state.wrongMark.x + 16, state.wrongMark.y - 16,
      state.wrongMark.x - 16, state.wrongMark.y + 16, "#ef476f", 8);
    ctx.globalAlpha = 1;
  }
  for (const s of state.sparkles) {
    if (s.side !== side) continue;
    const age = now - s.born;
    const px = s.x + s.vx * age;
    const py = s.y + s.vy * age + 90 * age * age;
    ctx.globalAlpha = Math.max(0, 1 - age / s.life);
    star(ctx, px, py, 7, s.colour);
    ctx.globalAlpha = 1;
  }
  for (const f of state.floaters) {
    if (f.side !== side) continue;
    const age = now - f.born;
    ctx.globalAlpha = Math.max(0, 1 - age / 1.15);
    textLabel(ctx, f.text, f.x, f.y - age * 46, f.soft ? 24 : 30,
      f.soft ? "#ff9db4" : "#ffffff");
    ctx.globalAlpha = 1;
  }
  if (view.reticle.visible && view.reticle.side === side && state.mode === "playing") {
    const { x, y } = view.reticle;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#ef476f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.stroke();
    disc(ctx, x, y, 4, "#ef476f");
  }
}

function drawFoundRing(ctx, x, y) {
  ctx.strokeStyle = "rgba(20,60,40,0.55)";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.arc(x, y, 35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#8dff6a";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, 35, 0, Math.PI * 2);
  ctx.stroke();
  disc(ctx, x + 30, y - 30, 15, "#2a9d8f");
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 23, y - 30);
  ctx.lineTo(x + 28, y - 24);
  ctx.lineTo(x + 38, y - 37);
  ctx.stroke();
}

function drawRevealRing(ctx, x, y, now) {
  ctx.strokeStyle = "#ffb703";
  ctx.lineWidth = 6;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -now * 26;
  ctx.beginPath();
  ctx.arc(x, y, 38, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawFooter(ctx, state, view) {
  textLabel(ctx, "Tap a difference — either picture counts!",
    28, 732, 25, CREAM, "left");
  textLabel(ctx, "Arrows + Enter work too · H hint · P pause",
    28, 764, 17, "#a8d8c8", "left", 700);
  drawButton(ctx, HINT_BUTTON,
    state.hintsLeft > 0 ? "HINT  x" + state.hintsLeft : "NO HINTS",
    state.hintsLeft > 0 ? "#ffb703" : "#5a6a70", INK, 25);
  drawButton(ctx, PAUSE_BUTTON, state.mode === "paused" ? "PLAY" : "II", "#fdf6df", INK, 24);
  drawButton(ctx, SOUND_BUTTON, view.muted ? "MUTED" : "SOUND", "#fdf6df", INK, 19);
}

export function drawButton(ctx, rect, label, bg, fg, size) {
  fillRound(ctx, rect.x, rect.y + 5, rect.w, rect.h, 18, "rgba(0,0,0,0.35)");
  fillRound(ctx, rect.x, rect.y, rect.w, rect.h, 18, bg);
  textLabel(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, size, fg);
}

function drawCompleteCard(ctx, state) {
  ctx.fillStyle = "rgba(9,32,42,0.26)";
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  fillRound(ctx, 350, 196, 580, 448, 30, "#fdf6df");
  fillRound(ctx, 350, 196, 580, 448, 30, "rgba(255,209,102,0.18)");
  const campaign = state.mode === "campaign";
  textLabel(ctx, campaign ? "ALL GARDENS TWINNED!" : "ROUND COMPLETE!",
    640, 252, 42, INK);
  textLabel(ctx, campaign
    ? "You found every difference in all six scenes."
    : state.round.name + " — every difference found.",
    640, 292, 21, "#4a6a72", "center", 700);
  for (let i = 0; i < 3; i++) {
    const filled = i < state.roundStars;
    star(ctx, 560 + i * 80, 356, i === 1 ? 42 : 34, filled ? "#ffb703" : "#ddd3b8");
    if (filled) star(ctx, 560 + i * 80 - 8, 346, 12, "rgba(255,255,255,0.55)");
  }
  const stats = "Time bonus +" + state.roundBonus +
    "   ·   Wrong taps " + state.wrongTaps +
    "   ·   Hints " + state.hintsUsed;
  textLabel(ctx, stats, 640, 424, 21, "#33566b", "center", 700);
  textLabel(ctx, "Score  " + state.score, 640, 466, 34, INK);
  if (!campaign) {
    const next = ROUNDS[state.roundIndex + 1];
    textLabel(ctx, "Next: " + next.name + " — " + next.differences.length + " differences",
      640, 508, 20, "#9c6644", "center", 800);
  }
  drawButton(ctx, OVERLAY_BUTTON,
    campaign ? "PLAY AGAIN" : "NEXT ROUND  →", "#2a9d8f", "#ffffff", 27);
}

function drawTimeoutBanner(ctx, state) {
  fillRound(ctx, 340, 148, 600, 74, 24, "rgba(15,42,53,0.92)");
  textLabel(ctx, "TIME'S UP — dashed rings show the rest",
    640, 176, 26, "#ffd166");
  textLabel(ctx, state.remaining + " still hiding in " + state.round.name,
    640, 204, 19, CREAM, "center", 700);
  drawButton(ctx, RETRY_BUTTON, "TRY THIS ROUND AGAIN", "#ef476f", "#ffffff", 24);
}

function drawPausedCard(ctx) {
  ctx.fillStyle = "rgba(9,32,42,0.62)";
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  fillRound(ctx, 440, 300, 400, 200, 28, "#fdf6df");
  textLabel(ctx, "PAUSED", 640, 362, 44, INK);
  textLabel(ctx, "Tap PLAY or press P to keep hunting.", 640, 412, 20, "#4a6a72", "center", 700);
}

function drawConfetti(ctx, state) {
  for (const piece of state.confetti) {
    if (piece.currentY === undefined) continue;
    ctx.save();
    ctx.translate(piece.currentX, piece.currentY);
    ctx.rotate(piece.currentSpin || 0);
    ctx.fillStyle = piece.colour;
    ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
    ctx.restore();
  }
}

export function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}
