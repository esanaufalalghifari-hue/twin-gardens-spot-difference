// Shared flat-illustration painters. Every scene is drawn from these
// small shapes so the six rounds share one cheerful storybook style.
import { hashUnit } from "./seeded-random.js";

export const PANEL_W = 600;
export const PANEL_H = 560;

export function roundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRound(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  roundedRect(ctx, x, y, w, h, r);
  ctx.fill();
}

export function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rot = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function polygon(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, colour, width, cap = "round") {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function skyGradient(ctx, top, middle, bottom) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, middle);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function sunWithRays(ctx, x, y, r, body, ray, withRays = true) {
  if (withRays) {
    ctx.strokeStyle = ray;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8));
      ctx.lineTo(x + Math.cos(a) * (r + 24), y + Math.sin(a) * (r + 24));
      ctx.stroke();
    }
  }
  disc(ctx, x, y, r, body);
  disc(ctx, x - r * 0.3, y - r * 0.25, r * 0.28, "rgba(255,255,255,0.35)");
}

export function cloud(ctx, x, y, scale, colour) {
  ellipse(ctx, x, y, 42 * scale, 18 * scale, colour);
  ellipse(ctx, x - 28 * scale, y + 5 * scale, 28 * scale, 14 * scale, colour);
  ellipse(ctx, x + 30 * scale, y + 5 * scale, 30 * scale, 15 * scale, colour);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 26 * scale, 17 * scale, colour);
}

export function bird(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}

export function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function scatterStars(ctx, count, seed, colour, maxY = 240) {
  for (let i = 0; i < count; i++) {
    const x = 14 + hashUnit(seed, i * 3 + 1) * (PANEL_W - 28);
    const y = 12 + hashUnit(seed, i * 3 + 2) * maxY;
    const r = 2 + hashUnit(seed, i * 3 + 3) * 3.4;
    star(ctx, x, y, r, colour);
  }
}

export function flower(ctx, x, y, petal, centre = "#ffd94d", scale = 1) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    disc(ctx, x + Math.cos(a) * 6 * scale, y + Math.sin(a) * 6 * scale, 5.2 * scale, petal);
  }
  disc(ctx, x, y, 4 * scale, centre);
}

export function flowerBed(ctx, x, y, w, seed, colours, count = 16) {
  for (let i = 0; i < count; i++) {
    const fx = x + hashUnit(seed, i * 2) * w;
    const fy = y + hashUnit(seed, i * 2 + 1) * 34;
    strokeLine(ctx, fx, fy + 12, fx, fy + 2, "#2e7d46", 2.4);
    flower(ctx, fx, fy, colours[i % colours.length], "#fff3b0", 0.85);
  }
}

export function leafyTree(ctx, x, y, scale, trunk, leaves, fruit = null) {
  polygon(ctx, [[x - 9 * scale, y], [x + 9 * scale, y], [x + 5 * scale, y - 78 * scale], [x - 5 * scale, y - 78 * scale]], trunk);
  strokeLine(ctx, x, y - 62 * scale, x - 34 * scale, y - 96 * scale, trunk, 8 * scale);
  strokeLine(ctx, x, y - 70 * scale, x + 36 * scale, y - 104 * scale, trunk, 8 * scale);
  disc(ctx, x, y - 128 * scale, 54 * scale, leaves[0]);
  disc(ctx, x - 44 * scale, y - 100 * scale, 38 * scale, leaves[1]);
  disc(ctx, x + 46 * scale, y - 102 * scale, 40 * scale, leaves[2]);
  disc(ctx, x + 4 * scale, y - 156 * scale, 36 * scale, leaves[1]);
  if (fruit) {
    for (let i = 0; i < fruit.length; i++) {
      disc(ctx, x + fruit[i][0] * scale, y + fruit[i][1] * scale, 7 * scale, fruit[i][2]);
      disc(ctx, x + fruit[i][0] * scale - 2, y + fruit[i][1] * scale - 2, 2, "rgba(255,255,255,0.6)");
    }
  }
}

export function pineTree(ctx, x, y, scale, dark, light) {
  fillRound(ctx, x - 5 * scale, y - 26 * scale, 10 * scale, 28 * scale, 3, "#6b4632");
  polygon(ctx, [[x - 42 * scale, y - 18 * scale], [x + 42 * scale, y - 18 * scale], [x, y - 96 * scale]], dark);
  polygon(ctx, [[x - 34 * scale, y - 62 * scale], [x + 34 * scale, y - 62 * scale], [x, y - 132 * scale]], light);
  polygon(ctx, [[x - 24 * scale, y - 104 * scale], [x + 24 * scale, y - 104 * scale], [x, y - 164 * scale]], dark);
}

export function windowPane(ctx, x, y, w, h, frame, glass, curtain = null) {
  fillRound(ctx, x - 4, y - 4, w + 8, h + 8, 6, frame);
  fillRound(ctx, x, y, w, h, 4, glass);
  if (curtain) {
    polygon(ctx, [[x, y], [x + w * 0.34, y], [x + w * 0.2, y + h], [x, y + h]], curtain);
    polygon(ctx, [[x + w, y], [x + w * 0.66, y], [x + w * 0.8, y + h], [x + w, y + h]], curtain);
  }
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frame, 4);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frame, 4);
  polygon(ctx, [[x + 6, y + h - 8], [x + w * 0.42, y + 8], [x + w * 0.6, y + 8], [x + 22, y + h - 8]], "rgba(255,255,255,0.28)");
}

export function lantern(ctx, x, y, colour, scale = 1, glow = true) {
  if (glow) disc(ctx, x, y, 30 * scale, "rgba(255,214,120,0.28)");
  ellipse(ctx, x, y, 15 * scale, 19 * scale, colour);
  ctx.strokeStyle = "rgba(90,40,20,0.45)";
  ctx.lineWidth = 1.6;
  for (const off of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.ellipse(x + off * scale, y, 5 * scale, 18 * scale, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRound(ctx, x - 8 * scale, y - 23 * scale, 16 * scale, 6 * scale, 2, "#7a4a21");
  fillRound(ctx, x - 8 * scale, y + 17 * scale, 16 * scale, 6 * scale, 2, "#7a4a21");
  strokeLine(ctx, x, y + 23 * scale, x, y + 34 * scale, "#e8b64c", 3);
}

export function crate(ctx, x, y, w, h, wood, edge) {
  fillRound(ctx, x, y, w, h, 4, wood);
  ctx.strokeStyle = edge;
  ctx.lineWidth = 4;
  roundedRect(ctx, x + 2, y + 2, w - 4, h - 4, 4);
  ctx.stroke();
  strokeLine(ctx, x + 3, y + 3, x + w - 3, y + h - 3, edge, 3);
  strokeLine(ctx, x + w - 3, y + 3, x + 3, y + h - 3, edge, 3);
}

export function barrel(ctx, x, y, w, h, wood, band) {
  ellipse(ctx, x + w / 2, y + h / 2, w / 2, h / 2, wood);
  fillRound(ctx, x + 3, y + h * 0.18, w - 6, 7, 3, band);
  fillRound(ctx, x + 3, y + h * 0.74, w - 6, 7, 3, band);
  ellipse(ctx, x + w / 2, y + 6, w / 2 - 4, 7, band);
}

export function bunting(ctx, x1, y1, x2, y2, sag, colours, flags = 9) {
  ctx.strokeStyle = "rgba(60,40,30,0.65)";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    polygon(ctx, [[px - 13, py], [px + 13, py], [px, py + 30]], colours[i % colours.length]);
  }
}

export function catSilhouette(ctx, x, y, scale, colour, tailFlip = false) {
  ellipse(ctx, x, y, 26 * scale, 16 * scale, colour);
  disc(ctx, x + 24 * scale, y - 14 * scale, 13 * scale, colour);
  polygon(ctx, [[x + 14 * scale, y - 24 * scale], [x + 20 * scale, y - 38 * scale], [x + 26 * scale, y - 25 * scale]], colour);
  polygon(ctx, [[x + 27 * scale, y - 25 * scale], [x + 35 * scale, y - 37 * scale], [x + 37 * scale, y - 22 * scale]], colour);
  const dir = tailFlip ? 1 : -1;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 7 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 24 * scale, y - 4 * scale);
  ctx.quadraticCurveTo(x - 44 * scale, y - 10 * scale, x - 40 * scale, y + dir * 22 * scale);
  ctx.stroke();
  disc(ctx, x + 28 * scale, y - 15 * scale, 2.2 * scale, "#20303a");
}

export function textLabel(ctx, text, x, y, size, colour, align = "center", weight = 800) {
  ctx.fillStyle = colour;
  ctx.font = weight + " " + size + "px 'Trebuchet MS', 'Segoe UI', sans-serif";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}
