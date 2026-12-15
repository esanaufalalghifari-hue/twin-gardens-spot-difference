// Rounds 3-4: Lantern Street at night and the Corner Bakery interior.
import {
  PANEL_W, PANEL_H, disc, ellipse, polygon, fillRound, strokeLine,
  skyGradient, cloud, star, scatterStars, flower, windowPane, lantern,
  crate, catSilhouette, textLabel, roundedRect,
} from "./paint-helpers.js";

export function drawLanternStreet(ctx, alt) {
  skyGradient(ctx, "#141c3f", "#26315e", "#3b4470");
  scatterStars(ctx, 46, 7, "#ffe9a8", 210);
  if (alt) star(ctx, 150, 70, 11, "#fff3b0"); // difference: extra bright star

  // Crescent moon flips which way it faces in the twin.
  disc(ctx, 500, 78, 34, "#fdf0c0");
  disc(ctx, alt ? 482 : 518, 68, 30, "#1b2447"); // difference: moon flipped
  cloud(ctx, 392, 96, 0.6, "rgba(70,84,140,0.75)");
  cloud(ctx, 110, 130, 0.55, "rgba(70,84,140,0.7)");

  // Distant clock tower at the end of the street.
  fillRound(ctx, 272, 150, 56, 190, 6, "#2c3766");
  polygon(ctx, [[264, 156], [300, 104], [336, 156]], "#1d2749");
  disc(ctx, 300, 186, 17, "#fdf0c0");
  strokeLine(ctx, 300, 186, 300, 174, "#26315e", 3.4);
  strokeLine(ctx, 300, 186, 309, 191, "#26315e", 3.4);
  windowPane(ctx, 290, 228, 20, 34, "#1d2749", "#ffd166");

  drawNightBuilding(ctx, 0, "#4a3a63", "#ffd166", alt, true);
  drawNightBuilding(ctx, 392, "#3d4a6b", "#ffe9a8", alt, false);

  // Cobblestone street narrowing toward the tower.
  polygon(ctx, [[150, PANEL_H], [238, 356], [362, 356], [452, PANEL_H]], "#4c4f6e");
  for (let row = 0; row < 6; row++) {
    const y = 386 + row * 30;
    const spread = 62 + row * 16;
    for (let i = -2; i <= 2; i++) {
      ellipse(ctx, 300 + i * spread * 0.52, y, 26 + row * 3, 9, row % 2 ? "#585c7d" : "#43466a");
    }
  }
  ellipse(ctx, 300, 520, 92, 16, "rgba(255,209,102,0.28)"); // lamplight puddle
  ellipse(ctx, 236, 468, 44, 9, "rgba(155,190,255,0.3)");

  // Two strings of lanterns across the street.
  drawLanternString(ctx, 120, 150, 480, 138, alt, true);
  drawLanternString(ctx, 70, 238, 530, 226, alt, false);

  // Shop awnings and doorways at street level.
  drawShopFront(ctx, 6, "#ef476f", alt, true);
  drawShopFront(ctx, 404, "#2a9d8f", alt, false);

  // Hanging sign on the right: its arrow points the other way in the twin.
  strokeLine(ctx, 452, 286, 452, 306, "#151a33", 5);
  fillRound(ctx, 408, 306, 88, 40, 9, "#fdf0c0");
  const dir = alt ? -1 : 1; // difference: sign arrow flipped
  polygon(ctx, [
    [452 - 26 * dir, 318], [452 + 12 * dir, 318], [452 + 12 * dir, 310],
    [452 + 30 * dir, 326], [452 + 12 * dir, 342], [452 + 12 * dir, 334],
    [452 - 26 * dir, 334],
  ], "#c44e36");

  crate(ctx, 502, 472, 52, 44, "#8d6e4c", "#5d4037");
  crate(ctx, 516, 428, 44, 40, "#a9714b", "#5d4037");
  disc(ctx, 528, 424, 9, "#ef6f6c"); disc(ctx, 546, 422, 9, "#f49d4d");
  fillRound(ctx, 52, 486, 40, 34, 6, "#b5654d");
  ellipse(ctx, 72, 478, 30, 18, "#2e8b4f");
  flower(ctx, 60, 472, "#ef7aa0"); flower(ctx, 84, 480, "#ffd166");

  // Street cat sits by the puddle, unless the twin has chased it off.
  if (!alt) catSilhouette(ctx, 250, 504, 0.95, "#20263f", true); // difference: cat missing
}

function drawNightBuilding(ctx, x, wall, litGlass, alt, isLeft) {
  fillRound(ctx, x, 128, 208, 432, 4, wall);
  polygon(ctx, [[x - 4, 132], [x + 104, 84], [x + 212, 132]], "#232c52");
  fillRound(ctx, x + (isLeft ? 140 : 30), 84, 24, 44, 3, "#2c3766");
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const wx = x + 24 + col * 62;
      const wy = 156 + row * 72;
      const lit = (row * 3 + col + (isLeft ? 0 : 2)) % 3 !== 1;
      let glass = lit ? litGlass : "#2c3766";
      // One left-hand window goes dark in the twin.
      if (isLeft && row === 1 && col === 1) glass = alt ? "#2c3766" : "#ffd166";
      windowPane(ctx, wx, wy, 36, 46, "#1d2749", glass);
    }
  }
}

function drawLanternString(ctx, x1, y1, x2, y2, alt, isTop) {
  ctx.strokeStyle = "rgba(10,14,34,0.8)";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 44, x2, y2);
  ctx.stroke();
  const colours = ["#ef476f", "#ffd166", "#7bd3a8", "#ef7aa0", "#5b8def", "#f49d4d"];
  const count = isTop ? 6 : 7;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 44) + t * t * y2;
    let colour = colours[i % colours.length];
    // The middle lantern of the top string changes colour in the twin.
    if (isTop && i === 2) colour = alt ? "#2ec4b6" : "#ffd166";
    lantern(ctx, px, py + 26, colour, 0.78);
  }
}

function drawShopFront(ctx, x, awning, alt, isLeft) {
  fillRound(ctx, x, 392, 190, 168, 6, isLeft ? "#5a4878" : "#47587c");
  for (let i = 0; i < 6; i++) {
    polygon(ctx, [[x + i * 32, 424], [x + 32 + i * 32, 424], [x + 30 + i * 32, 398], [x + 2 + i * 32, 398]],
      i % 2 ? "#fff6e0" : awning);
  }
  windowPane(ctx, x + 16, 440, 74, 72, "#1d2749", "#ffd166");
  fillRound(ctx, x + 116, 436, 52, 124, 8, "#2c3766");
  disc(ctx, x + 158, 502, 4.5, "#ffd94d");
  if (isLeft && alt) {
    // difference: a wreath appears on the left shop door
    ctx.strokeStyle = "#3da35d";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(x + 142, 470, 16, 0, Math.PI * 2);
    ctx.stroke();
    flower(ctx, x + 130, 458, "#ef476f", "#fff", 0.65);
    flower(ctx, x + 154, 482, "#ffd166", "#fff", 0.65);
  }
  fillRound(ctx, x + 14, 366, 78, 28, 14, "rgba(15,42,53,0.88)");
  textLabel(ctx, isLeft ? "TEA" : "BOOKS", x + 53, 381, 17, "#fdf0c0");
}

export function drawCornerBakery(ctx, alt) {
  // Warm tiled wall and wooden floor.
  skyGradient(ctx, "#ffe9d2", "#ffdfc2", "#f7cf9f");
  ctx.strokeStyle = "rgba(214,160,110,0.35)";
  ctx.lineWidth = 2;
  for (let x = 0; x <= PANEL_W; x += 60) strokeLine(ctx, x, 0, x, 452, "rgba(214,160,110,0.35)", 2);
  for (let y = 40; y < 452; y += 52) strokeLine(ctx, 0, y, PANEL_W, y, "rgba(214,160,110,0.3)", 2);
  ctx.fillStyle = "#b07a45";
  ctx.fillRect(0, 452, PANEL_W, PANEL_H - 452);
  for (let i = 0; i < 9; i++) strokeLine(ctx, i * 74, 452, i * 74 - 24, PANEL_H, "rgba(90,55,25,0.45)", 3);

  // Window with a glimpse of the street and a hanging plant.
  windowPane(ctx, 34, 96, 118, 150, "#8d6e4c", "#bdeaf5", "#ef7aa0");
  disc(ctx, 66, 132, 15, "#ffd94d");
  ellipse(ctx, 118, 196, 42, 24, "#8fd07a");
  ellipse(ctx, 58, 214, 36, 20, "#79c267");
  strokeLine(ctx, 196, 0, 196, 52, "#8d6e4c", 3);
  ellipse(ctx, 196, 78, 34, 26, "#3da35d");
  ellipse(ctx, 172, 96, 22, 16, "#57b96e");
  ellipse(ctx, 220, 96, 22, 16, "#2e8b4f");
  fillRound(ctx, 178, 46, 36, 24, 6, "#c96f4a");
  if (!alt) flower(ctx, 196, 84, "#ef476f", "#fff3b0", 1.1); // difference: plant flower missing

  // Three pendant lamps; the middle shade changes colour in the twin.
  drawPendantLamp(ctx, 292, "#ef476f");
  drawPendantLamp(ctx, 392, alt ? "#2ec4b6" : "#ffd166"); // difference: lamp shade
  drawPendantLamp(ctx, 492, "#5b8def");

  // Wall clock: the hands tell a different time in the twin.
  disc(ctx, 540, 62, 34, "#fff6e0");
  ctx.strokeStyle = "#8d6e4c";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(540, 62, 34, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 540 + Math.cos(a) * 26, 62 + Math.sin(a) * 26, 2.4, "#8d6e4c");
  }
  if (alt) {
    strokeLine(ctx, 540, 62, 554, 76, "#5d4037", 5);
    strokeLine(ctx, 540, 62, 540, 38, "#5d4037", 4);
  } else {
    strokeLine(ctx, 540, 62, 526, 48, "#5d4037", 5);
    strokeLine(ctx, 540, 62, 558, 50, "#5d4037", 4);
  }
  disc(ctx, 540, 62, 4.5, "#c44e36");

  // Back shelves of bread and jars.
  drawBakeryShelf(ctx, 188, 196, alt, true);
  drawBakeryShelf(ctx, 188, 286, alt, false);

  // Menu board; the twin's special costs more.
  fillRound(ctx, 452, 158, 126, 150, 10, "#33566b");
  fillRound(ctx, 460, 166, 110, 134, 8, "#3f6a82");
  textLabel(ctx, "MENU", 515, 188, 24, "#fdf0c0");
  strokeLine(ctx, 476, 214, 554, 214, "#fdf0c0", 3);
  textLabel(ctx, "bun .... 3", 515, 238, 19, "#ffffff");
  textLabel(ctx, alt ? "tart .... 9" : "tart .... 5", 515, 268, 19, "#ffffff"); // difference: price
  star(ctx, 482, 292, 9, "#ffd94d");
  textLabel(ctx, "fresh daily", 526, 292, 16, "#ffe9a8");

  // Counter with cake stand, cupcake tray and till.
  fillRound(ctx, 24, 430, 552, 96, 10, "#8d5a2b");
  fillRound(ctx, 16, 414, 568, 26, 10, "#c98d54");
  for (let i = 0; i < 6; i++) fillRound(ctx, 52 + i * 92, 452, 62, 52, 8, "#a9714b");
  drawLayerCake(ctx, 118, 414, alt);
  drawCupcakeTray(ctx, 300, 414, alt);
  fillRound(ctx, 470, 356, 78, 58, 8, "#5b8def");
  fillRound(ctx, 482, 330, 54, 34, 6, "#dff6fb");
  textLabel(ctx, "12", 509, 348, 20, "#33566b");
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) disc(ctx, 488 + c * 20, 380 + r * 18, 6, "#fff6e0");
  }
  // Sleeping cat under the counter, same in both.
  catSilhouette(ctx, 520, 540, 0.8, "#8d6e4c", false);
  ellipse(ctx, 120, 540, 66, 12, "#ef7aa0");
  ellipse(ctx, 120, 536, 52, 9, "#f6a8c1");
}

function drawPendantLamp(ctx, x, shade) {
  strokeLine(ctx, x, 0, x, 74, "#5d4037", 3.4);
  disc(ctx, x, 112, 34, "rgba(255,214,120,0.3)");
  polygon(ctx, [[x - 30, 108], [x + 30, 108], [x + 14, 72], [x - 14, 72]], shade);
  disc(ctx, x, 112, 10, "#fff3b0");
}

function drawBakeryShelf(ctx, x, y, alt, isTop) {
  fillRound(ctx, x, y + 44, 240, 12, 5, "#8d5a2b");
  strokeLine(ctx, x + 18, y + 56, x + 18, y + 74, "#8d5a2b", 6);
  strokeLine(ctx, x + 222, y + 56, x + 222, y + 74, "#8d5a2b", 6);
  if (isTop) {
    // Jars: the first jar's jam changes colour in the twin.
    const jams = [alt ? "#7bd3a8" : "#c77dff", "#ef476f", "#ffd166", "#f49d4d"];
    for (let i = 0; i < 4; i++) {
      fillRound(ctx, x + 14 + i * 44, y - 2, 32, 46, 8, jams[i]);
      fillRound(ctx, x + 11 + i * 44, y - 12, 38, 12, 5, "#8d6e4c");
      ellipse(ctx, x + 30 + i * 44, y + 22, 10, 13, "rgba(255,255,255,0.75)");
    }
    // Bread loaves; the twin shelf holds one extra loaf.
    drawLoaf(ctx, x + 206, y + 30);
    if (alt) drawLoaf(ctx, x + 168, y + 30); // difference: extra loaf
  } else {
    for (let i = 0; i < 3; i++) drawLoaf(ctx, x + 42 + i * 62, y + 30);
    for (let i = 0; i < 3; i++) {
      ellipse(ctx, x + 196 + (i % 2) * 26, y + 34 - Math.floor(i / 2) * 20, 17, 11, "#e9c46a");
      strokeLine(ctx, x + 186 + (i % 2) * 26, y + 29 - Math.floor(i / 2) * 20,
        x + 206 + (i % 2) * 26, y + 29 - Math.floor(i / 2) * 20, "#c98d54", 3);
    }
  }
}

function drawLoaf(ctx, x, y) {
  ellipse(ctx, x, y, 26, 16, "#d99a4e");
  ellipse(ctx, x, y - 5, 22, 12, "#eab26a");
  for (const off of [-12, 0, 12]) {
    strokeLine(ctx, x + off - 5, y - 12, x + off + 5, y - 5, "#b07a45", 3);
  }
}

function drawLayerCake(ctx, x, counterY, alt) {
  // Glass dome cake stand; the middle layer changes flavour colour.
  strokeLine(ctx, x, counterY, x, counterY - 22, "#b08968", 7);
  ellipse(ctx, x, counterY - 24, 62, 10, "#e8dcc3");
  fillRound(ctx, x - 48, counterY - 58, 96, 26, 8, "#7a4a21");
  fillRound(ctx, x - 48, counterY - 84, 96, 26, 8, alt ? "#7bd3a8" : "#ef7aa0"); // difference: cake layer
  fillRound(ctx, x - 48, counterY - 110, 96, 26, 8, "#fff6e0");
  for (let i = 0; i < 5; i++) disc(ctx, x - 36 + i * 18, counterY - 114, 7, "#ef476f");
  ctx.strokeStyle = "rgba(190,225,240,0.85)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, counterY - 26, 66, Math.PI, 0);
  ctx.stroke();
  disc(ctx, x, counterY - 96, 7, "#b08968");
}

function drawCupcakeTray(ctx, x, counterY, alt) {
  fillRound(ctx, x - 96, counterY - 14, 192, 14, 7, "#b08968");
  const frostings = ["#ef7aa0", "#7bd3a8", "#ffd166", "#c77dff"];
  for (let i = 0; i < 4; i++) {
    const cx = x - 66 + i * 44;
    polygon(ctx, [[cx - 16, counterY - 14], [cx + 16, counterY - 14], [cx + 11, counterY - 44], [cx - 11, counterY - 44]], "#e9c46a");
    disc(ctx, cx - 9, counterY - 48, 11, frostings[i]);
    disc(ctx, cx + 9, counterY - 48, 11, frostings[i]);
    disc(ctx, cx, counterY - 58, 12, frostings[i]);
    // One cherry is missing in the twin.
    if (!(alt && i === 2)) disc(ctx, cx, counterY - 72, 6.5, "#d90429");
  }
}

export function roundedClip(ctx, x, y, w, h, r) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.clip();
}
