// Rounds 1-2: Cottage Garden at dawn and the Harbour Market.
// `alt` is true for the right-hand twin, where each difference is applied.
import {
  PANEL_W, PANEL_H, disc, ellipse, polygon, fillRound, strokeLine,
  skyGradient, sunWithRays, cloud, bird, flower, flowerBed, leafyTree,
  windowPane, lantern, crate, barrel, bunting, catSilhouette, textLabel,
} from "./paint-helpers.js";

export function drawCottageGarden(ctx, alt) {
  skyGradient(ctx, "#8fd3f4", "#cdeffd", "#fff2c9");
  sunWithRays(ctx, 508, 78, 34, "#ffd94d", "#ffb703", true);
  cloud(ctx, 96, 62, 0.9, "rgba(255,255,255,0.92)");
  cloud(ctx, 372, 52, 0.7, "rgba(255,255,255,0.85)");
  cloud(ctx, 452, 138, 0.55, "rgba(255,255,255,0.8)");
  bird(ctx, 118, 82, 1, "#33566b");
  if (!alt) bird(ctx, 205, 104, 0.9, "#33566b"); // difference: bird missing
  bird(ctx, 302, 66, 0.8, "#33566b");
  bird(ctx, 420, 96, 0.65, "#33566b");

  // Rolling hills and meadow.
  ellipse(ctx, 90, 330, 260, 105, "#8fd07a");
  ellipse(ctx, 520, 340, 270, 115, "#79c267");
  ctx.fillStyle = "#69b957";
  ctx.fillRect(0, 392, PANEL_W, PANEL_H - 392);
  ellipse(ctx, 300, 410, 360, 42, "#7cc664");

  // Chimney smoke: the twin grows one extra puff.
  ellipse(ctx, 310, 150, 17, 12, "rgba(255,255,255,0.9)");
  ellipse(ctx, 334, 126, 21, 14, "rgba(255,255,255,0.85)");
  if (alt) ellipse(ctx, 362, 100, 24, 16, "rgba(255,255,255,0.9)"); // difference: extra puff

  // Cottage walls, roof and chimney.
  fillRound(ctx, 292, 178, 34, 66, 4, "#b5654d");
  fillRound(ctx, 288, 170, 42, 14, 4, "#8d4a38");
  fillRound(ctx, 96, 262, 244, 182, 10, "#fff3d6");
  polygon(ctx, [[72, 272], [218, 166], [364, 272]], "#d95d43");
  polygon(ctx, [[72, 272], [218, 166], [364, 272], [340, 272], [218, 190], [96, 272]], "#c44e36");
  for (let i = 0; i < 5; i++) {
    strokeLine(ctx, 118 + i * 10, 246 - i * 2, 318 - i * 10, 246 - i * 2, "rgba(120,40,25,0.35)", 3);
  }
  disc(ctx, 218, 226, 21, "#fff3d6");
  disc(ctx, 218, 226, 15, "#aee3f5");
  strokeLine(ctx, 218, 211, 218, 241, "#8d6e4c", 3);
  strokeLine(ctx, 203, 226, 233, 226, "#8d6e4c", 3);

  // Windows: left curtains change colour in the twin.
  windowPane(ctx, 120, 302, 54, 62, "#8d6e4c", "#bfe9f7", alt ? "#ffd94d" : "#5b8def");
  windowPane(ctx, 264, 302, 54, 62, "#8d6e4c", "#bfe9f7", "#ef7aa0");
  fillRound(ctx, 112, 368, 70, 14, 5, "#a9714b");
  fillRound(ctx, 256, 368, 70, 14, 5, "#a9714b");
  flower(ctx, 128, 366, "#ef476f"); flower(ctx, 148, 364, "#ffd166"); flower(ctx, 168, 366, "#f78c6b");
  flower(ctx, 272, 366, "#c77dff"); flower(ctx, 292, 364, "#ef476f"); flower(ctx, 312, 366, "#ffd166");

  // Arched door with a wreath and step.
  fillRound(ctx, 196, 334, 54, 110, 24, "#2a9d8f");
  fillRound(ctx, 204, 342, 38, 94, 18, "#21867a");
  disc(ctx, 223, 372, 13, "#2e7d46");
  disc(ctx, 223, 372, 8, "#3da35d");
  flower(ctx, 214, 364, "#ef476f", "#fff", 0.6);
  flower(ctx, 232, 380, "#ffd166", "#fff", 0.6);
  disc(ctx, 240, 396, 4.5, "#ffd94d");
  fillRound(ctx, 186, 442, 74, 12, 5, "#cbb9a0");

  // Apple tree: one apple turns yellow in the twin.
  leafyTree(ctx, 478, 458, 1.02, "#7a4a21", ["#3da35d", "#57b96e", "#2e8b4f"], [
    [-52, -104, "#ef476f"], [-18, -142, "#ef476f"], [26, -124, "#ef476f"],
    [52, -88, "#ef476f"], [-34, -76, "#ef476f"], [8, -96, alt ? "#ffd94d" : "#ef476f"],
  ]);
  // The changed apple sits at panel point (486, 360).

  // Bushes, fence and stepping-stone path.
  ellipse(ctx, 70, 438, 62, 34, "#3da35d");
  ellipse(ctx, 382, 444, 54, 30, "#2e8b4f");
  flower(ctx, 48, 428, "#ffd166"); flower(ctx, 84, 442, "#ef7aa0"); flower(ctx, 366, 434, "#c77dff");
  for (let x = 8; x < PANEL_W; x += 42) {
    if (x > 176 && x < 268) continue;
    fillRound(ctx, x, 468, 12, 52, 5, "#e8dcc3");
    polygon(ctx, [[x, 470], [x + 12, 470], [x + 6, 458]], "#e8dcc3");
  }
  fillRound(ctx, 0, 486, PANEL_W, 8, 3, "#d9c8a6");
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 223 + (i % 2 ? 16 : -14), 466 + i * 24, 34 - i * 3, 11, "#e6d7b8");
  }
  flowerBed(ctx, 16, 516, 170, 41, ["#ef476f", "#ffd166", "#c77dff", "#ffffff"], 15);
  flowerBed(ctx, 392, 520, 120, 97, ["#f78c6b", "#ef7aa0", "#ffd166"], 11);

  // Sunflowers on the right: the tallest is missing in the twin.
  drawSunflower(ctx, 520, 512, 0.85);
  if (!alt) drawSunflower(ctx, 556, 500, 1.05);
  drawSunflower(ctx, 584, 518, 0.75);

  // Watering can and the garden cat, identical in both.
  fillRound(ctx, 128, 462, 40, 30, 7, "#5b8def");
  polygon(ctx, [[168, 470], [192, 456], [196, 464], [170, 482]], "#5b8def");
  disc(ctx, 196, 460, 7, "#3f6fc4");
  catSilhouette(ctx, 344, 500, 0.9, "#f49d4d", false);
  ellipse(ctx, 344, 518, 34, 7, "rgba(40,80,40,0.25)");
}

function drawSunflower(ctx, x, baseY, scale) {
  strokeLine(ctx, x, baseY, x, baseY - 62 * scale, "#2e7d46", 5);
  ellipse(ctx, x - 14 * scale, baseY - 30 * scale, 15 * scale, 7 * scale, "#3da35d", -0.5);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 17 * scale, baseY - 72 * scale + Math.sin(a) * 17 * scale,
      11 * scale, 6 * scale, "#ffd94d", a);
  }
  disc(ctx, x, baseY - 72 * scale, 13 * scale, "#7a4a21");
  disc(ctx, x - 4 * scale, baseY - 76 * scale, 2.4, "#5d3717");
  disc(ctx, x + 5 * scale, baseY - 68 * scale, 2.4, "#5d3717");
}

export function drawHarbourMarket(ctx, alt) {
  skyGradient(ctx, "#7ec8e3", "#bdeaf5", "#fff0cf");
  sunWithRays(ctx, 64, 66, 28, "#ffd94d", "#ffb703", true);
  cloud(ctx, 210, 54, 0.8, "rgba(255,255,255,0.92)");
  cloud(ctx, 478, 66, 0.95, "rgba(255,255,255,0.9)");
  bird(ctx, 318, 70, 0.9, "#2c5d74");
  if (!alt) bird(ctx, 150, 96, 0.95, "#2c5d74"); // difference: gull missing
  bird(ctx, 402, 104, 0.7, "#2c5d74");

  // Far shore houses.
  const shore = ["#f4a261", "#e9c46a", "#f6e3c5", "#e76f51", "#a8dadc"];
  for (let i = 0; i < 5; i++) {
    const hx = 18 + i * 118;
    fillRound(ctx, hx, 150 + (i % 2) * 14, 76, 74, 4, shore[i]);
    polygon(ctx, [[hx - 6, 154 + (i % 2) * 14], [hx + 38, 118 + (i % 2) * 14], [hx + 82, 154 + (i % 2) * 14]], "#9c6644");
    windowPane(ctx, hx + 12, 176 + (i % 2) * 14, 18, 24, "#7a4a21", "#dff6fb");
    windowPane(ctx, hx + 44, 176 + (i % 2) * 14, 18, 24, "#7a4a21", "#dff6fb");
  }

  // Harbour water with sparkle strokes.
  ctx.fillStyle = "#2a9dbe";
  ctx.fillRect(0, 238, PANEL_W, 104);
  for (let i = 0; i < 26; i++) {
    const wx = 16 + ((i * 83) % 560);
    const wy = 252 + ((i * 37) % 76);
    strokeLine(ctx, wx, wy, wx + 22, wy, "rgba(255,255,255,0.5)", 3);
  }

  // Fishing boat in the gap: its sail changes colour in the twin.
  drawBoat(ctx, 300, 286, alt ? "#ef6f6c" : "#fff6e0", "#2a9d8f");
  drawBoat(ctx, 96, 300, "#ffe8a3", "#e76f51");
  drawBoat(ctx, 508, 296, "#ffffff", "#4361ee");

  // Stone quay.
  ctx.fillStyle = "#d9c8a6";
  ctx.fillRect(0, 342, PANEL_W, PANEL_H - 342);
  for (let i = 0; i < 8; i++) strokeLine(ctx, i * 82, 342, i * 82 - 30, PANEL_H, "rgba(150,125,90,0.5)", 3);
  strokeLine(ctx, 0, 420, PANEL_W, 420, "rgba(150,125,90,0.45)", 3);
  strokeLine(ctx, 0, 500, PANEL_W, 500, "rgba(150,125,90,0.45)", 3);

  // Lantern string over the stalls: one lantern vanishes in the twin.
  bunting(ctx, 10, 128, 300, 112, 34, ["#ef476f", "#ffd166", "#2a9d8f", "#5b8def"], 8);
  strokeLine(ctx, 300, 116, 592, 130, "rgba(60,40,30,0.6)", 2.6);
  lantern(ctx, 356, 146, "#ef7aa0", 0.8);
  lantern(ctx, 408, 154, "#ffd166", 0.8);
  if (!alt) lantern(ctx, 460, 154, "#7bd3a8", 0.8); // difference: lantern missing
  lantern(ctx, 514, 146, "#5b8def", 0.8);
  lantern(ctx, 562, 138, "#ef476f", 0.8);

  drawMarketStall(ctx, 28, alt, true);
  drawMarketStall(ctx, 332, alt, false);

  // Barrel between the stalls shifts sideways in the twin.
  barrel(ctx, alt ? 292 : 266, 452, 44, 62, "#b07a45", "#7a4a21"); // difference: barrel moved
  crate(ctx, 30, 478, 58, 48, "#c98d54", "#8d5a2b");
  crate(ctx, 508, 484, 60, 46, "#c98d54", "#8d5a2b");
  disc(ctx, 526, 480, 11, "#f49d4d"); disc(ctx, 548, 478, 11, "#ef6f6c"); disc(ctx, 537, 466, 11, "#ffd166");
}

function drawBoat(ctx, x, y, sail, hull) {
  strokeLine(ctx, x, y - 86, x, y + 4, "#7a4a21", 5);
  polygon(ctx, [[x + 4, y - 84], [x + 4, y - 12], [x + 48, y - 12]], sail);
  polygon(ctx, [[x - 4, y - 70], [x - 4, y - 12], [x - 36, y - 12]], "#ffffff");
  polygon(ctx, [[x - 52, y], [x + 56, y], [x + 38, y + 24], [x - 34, y + 24]], hull);
  fillRound(ctx, x - 52, y - 6, 108, 9, 4, "#7a4a21");
  disc(ctx, x + 10, y + 11, 5, "#ffffff");
  disc(ctx, x - 16, y + 11, 5, "#ffffff");
}

function drawMarketStall(ctx, x, alt, isLeft) {
  // Posts and counter.
  fillRound(ctx, x + 8, 330, 10, 168, 4, "#7a4a21");
  fillRound(ctx, x + 222, 330, 10, 168, 4, "#7a4a21");
  fillRound(ctx, x, 424, 240, 74, 8, "#a9714b");
  fillRound(ctx, x, 414, 240, 18, 8, "#c98d54");
  for (let i = 0; i < 5; i++) strokeLine(ctx, x + 24 + i * 48, 436, x + 24 + i * 48, 490, "rgba(90,55,25,0.4)", 3);

  // Striped awning; on the left stall one stripe changes colour.
  for (let i = 0; i < 8; i++) {
    let colour = i % 2 === 0 ? (isLeft ? "#ef476f" : "#2a9d8f") : "#fff6e0";
    if (isLeft && alt && i === 3) colour = "#2a9d8f"; // difference: awning stripe
    polygon(ctx, [[x - 8 + i * 32, 330], [x + 24 + i * 32, 330], [x + 20 + i * 32, 290], [x - 2 + i * 32, 290]], colour);
  }
  for (let i = 0; i < 8; i++) {
    const colour = i % 2 === 0 ? (isLeft ? "#ef476f" : "#2a9d8f") : "#fff6e0";
    ellipse(ctx, x + 8 + i * 32, 332, 16, 9, colour);
  }

  if (isLeft) {
    // Fruit pyramids and jars.
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 4 - row; i++) {
        disc(ctx, x + 42 + i * 26 + row * 13, 404 - row * 20, 12, row === 1 ? "#ef6f6c" : "#f49d4d");
      }
    }
    for (let i = 0; i < 3; i++) {
      fillRound(ctx, x + 158 + i * 28, 372, 20, 40, 6, ["#c77dff", "#ffd166", "#7bd3a8"][i]);
      fillRound(ctx, x + 156 + i * 28, 364, 24, 10, 4, "#7a4a21");
    }
    fillRound(ctx, x + 84, 344, 72, 30, 8, "#fff6e0");
    textLabel(ctx, "FRUIT", x + 120, 360, 19, "#9c4a2f");
  } else {
    // Fish on ice; the twin gains a third fish.
    fillRound(ctx, x + 18, 386, 128, 30, 10, "#dff6fb");
    drawFish(ctx, x + 52, 400, "#5b8def");
    drawFish(ctx, x + 102, 402, "#7bd3a8");
    if (alt) drawFish(ctx, x + 78, 382, "#ef7aa0"); // difference: extra fish
    for (let i = 0; i < 3; i++) {
      ellipse(ctx, x + 178 + (i % 2) * 30, 404 - Math.floor(i / 2) * 22, 20, 12, "#e9c46a");
      strokeLine(ctx, x + 166 + (i % 2) * 30, 398 - Math.floor(i / 2) * 22,
        x + 190 + (i % 2) * 30, 398 - Math.floor(i / 2) * 22, "#c98d54", 3);
    }
    fillRound(ctx, x + 84, 344, 72, 30, 8, "#fff6e0");
    textLabel(ctx, "FISH", x + 120, 360, 19, "#1d5d74");
  }
  // Hanging scale on both stalls.
  strokeLine(ctx, x + 206, 336, x + 206, 366, "#5d4037", 3);
  ellipse(ctx, x + 206, 372, 20, 7, "#b08968");
  disc(ctx, x + 206, 364, 8, "#ffd166");
}

function drawFish(ctx, x, y, colour) {
  ellipse(ctx, x, y, 24, 10, colour);
  polygon(ctx, [[x + 20, y], [x + 36, y - 11], [x + 36, y + 11]], colour);
  disc(ctx, x - 14, y - 2, 3, "#20303a");
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x - 2, y, 8, -1.1, 1.1);
  ctx.stroke();
}
