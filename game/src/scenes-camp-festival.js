// Rounds 5-6: Mountain Campsite at dusk and the Festival Square finale.
import {
  PANEL_W, PANEL_H, disc, ellipse, polygon, fillRound, strokeLine,
  skyGradient, cloud, star, scatterStars, flower, windowPane, lantern,
  pineTree, bunting, textLabel, crate, barrel,
} from "./paint-helpers.js";

export function drawMountainCamp(ctx, alt) {
  skyGradient(ctx, "#3b4470", "#b56576", "#f6bd8a");
  scatterStars(ctx, 34, 23, "#ffe9a8", 150);
  if (alt) star(ctx, 118, 62, 11, "#fff3b0"); // difference: extra bright star
  disc(ctx, 528, 66, 26, "#fdf0c0");
  disc(ctx, 540, 58, 22, "#454a78");
  cloud(ctx, 150, 108, 0.7, "rgba(246,189,138,0.55)");
  cloud(ctx, 420, 128, 0.6, "rgba(246,189,138,0.45)");

  // Mountain range; the main peak's snow cap shrinks in the twin.
  polygon(ctx, [[-20, 330], [130, 150], [280, 330]], "#5a5f8a");
  polygon(ctx, [[170, 330], [330, 104], [490, 330]], "#4a4f7d");
  polygon(ctx, [[400, 330], [520, 176], [620, 330]], "#5a5f8a");
  polygon(ctx, [[102, 188], [130, 150], [160, 190], [144, 180], [130, 196], [116, 180]], "#ffffff");
  if (alt) {
    polygon(ctx, [[312, 132], [330, 104], [350, 134], [338, 126], [330, 140], [320, 126]], "#ffffff");
  } else {
    polygon(ctx, [[288, 164], [330, 104], [374, 166], [352, 150], [330, 176], [308, 150]], "#ffffff");
  }
  polygon(ctx, [[494, 208], [520, 176], [548, 210], [532, 200], [520, 214], [506, 200]], "#ffffff");

  // Lake with mountain reflections and a canoe that drifts in the twin.
  ctx.fillStyle = "#3d7ea6";
  ctx.fillRect(0, 330, PANEL_W, 74);
  for (let i = 0; i < 20; i++) {
    const wx = 18 + ((i * 97) % 550);
    const wy = 342 + ((i * 29) % 52);
    strokeLine(ctx, wx, wy, wx + 26, wy, "rgba(255,233,168,0.55)", 3);
  }
  polygon(ctx, [[300, 404], [330, 348], [362, 404]], "rgba(255,255,255,0.18)");
  drawCanoe(ctx, alt ? 492 : 462, 368); // difference: canoe moved

  // Shore and meadow.
  ctx.fillStyle = "#4c7a52";
  ctx.fillRect(0, 404, PANEL_W, PANEL_H - 404);
  ellipse(ctx, 300, 420, 360, 30, "#5c8a5e");
  flower(ctx, 60, 528, "#ffd166"); flower(ctx, 96, 542, "#ef7aa0");
  flower(ctx, 540, 534, "#c77dff"); flower(ctx, 566, 518, "#ffd166");

  // Pine forest edges; one pine is missing in the twin.
  pineTree(ctx, 36, 452, 1.05, "#24513a", "#2e6b4a");
  if (!alt) pineTree(ctx, 92, 462, 0.85, "#24513a", "#2e6b4a"); // difference: pine missing
  pineTree(ctx, 566, 458, 1.0, "#24513a", "#2e6b4a");
  pineTree(ctx, 518, 440, 0.72, "#24513a", "#2e6b4a");

  drawTent(ctx, 196, 478, alt);
  drawCampfire(ctx, 348, 500, alt);

  // Backpack: its front pocket changes colour in the twin.
  fillRound(ctx, 424, 452, 52, 66, 16, "#e76f51");
  fillRound(ctx, 436, 436, 28, 24, 10, "#c44e36");
  fillRound(ctx, 434, 478, 32, 30, 9, alt ? "#ffd166" : "#2a9d8f"); // difference: pocket
  strokeLine(ctx, 424, 466, 408, 492, "#c44e36", 7);
  strokeLine(ctx, 476, 466, 490, 492, "#c44e36", 7);
  fillRound(ctx, 440, 462, 20, 8, 4, "#fff6e0");

  // Lantern on a stump: unlit in the twin.
  fillRound(ctx, 510, 486, 40, 34, 6, "#8d6e4c");
  ellipse(ctx, 530, 488, 20, 7, "#c9a876");
  lantern(ctx, 530, 452, alt ? "#9aa5b1" : "#ffd166", 0.95, !alt); // difference: lantern unlit

  // Mug on the sitting log appears only in the twin.
  fillRound(ctx, 252, 510, 104, 24, 11, "#8d6e4c");
  ellipse(ctx, 258, 522, 10, 12, "#c9a876");
  ellipse(ctx, 350, 522, 10, 12, "#c9a876");
  if (alt) {
    fillRound(ctx, 292, 488, 20, 22, 5, "#5b8def"); // difference: extra mug
    ctx.strokeStyle = "#5b8def";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(316, 499, 7, -1.2, 1.2);
    ctx.stroke();
  }
  // Guitar leaning on the log, same in both.
  ellipse(ctx, 150, 512, 24, 28, "#c98d54");
  disc(ctx, 150, 508, 9, "#5d4037");
  strokeLine(ctx, 162, 492, 190, 452, "#8d5a2b", 9);
  fillRound(ctx, 184, 440, 16, 20, 5, "#5d4037");
}

function drawCanoe(ctx, x, y) {
  polygon(ctx, [[x - 58, y], [x + 58, y], [x + 38, y + 20], [x - 38, y + 20]], "#c44e36");
  fillRound(ctx, x - 58, y - 6, 116, 9, 4, "#8d4a38");
  strokeLine(ctx, x + 8, y - 4, x + 34, y - 34, "#8d6e4c", 5);
  ellipse(ctx, x + 38, y - 40, 8, 14, "#e9c46a", 0.6);
  ellipse(ctx, x, y + 28, 52, 7, "rgba(255,255,255,0.3)");
}

function drawTent(ctx, x, baseY, alt) {
  polygon(ctx, [[x - 96, baseY], [x, baseY - 118], [x + 96, baseY]], "#f49d4d");
  polygon(ctx, [[x, baseY - 118], [x + 96, baseY], [x + 30, baseY]], "#e07f35");
  polygon(ctx, [[x - 34, baseY], [x, baseY - 76], [x + 34, baseY]], "#7a3b1e");
  polygon(ctx, [[x, baseY - 76], [x + 34, baseY], [x + 6, baseY]], "#5d2c14");
  strokeLine(ctx, x - 96, baseY, x - 122, baseY + 16, "#5d4037", 3);
  strokeLine(ctx, x + 96, baseY, x + 122, baseY + 16, "#5d4037", 3);
  // Flag on the tent peak changes colour in the twin.
  strokeLine(ctx, x, baseY - 118, x, baseY - 148, "#5d4037", 4);
  polygon(ctx, [[x, baseY - 148], [x + 34, baseY - 138], [x, baseY - 128]],
    alt ? "#2ec4b6" : "#ef476f"); // difference: tent flag
  // Sleeping roll beside the tent.
  fillRound(ctx, x - 118, baseY - 16, 54, 20, 10, "#5b8def");
  fillRound(ctx, x - 104, baseY - 16, 8, 20, 3, "#4361ee");
  fillRound(ctx, x - 82, baseY - 16, 8, 20, 3, "#4361ee");
}

function drawCampfire(ctx, x, y, alt) {
  ellipse(ctx, x, y + 18, 58, 14, "rgba(60,40,30,0.35)");
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 46, y + 12 + Math.sin(a) * 10, 13, 9, "#8d8fa3");
  }
  strokeLine(ctx, x - 34, y + 14, x + 30, y - 2, "#7a4a21", 11);
  strokeLine(ctx, x + 34, y + 14, x - 28, y - 4, "#8d5a2b", 11);
  // The twin's fire has one extra log across the front.
  if (alt) strokeLine(ctx, x - 38, y + 22, x + 38, y + 22, "#6b4632", 12); // difference: extra log
  polygon(ctx, [[x - 24, y + 8], [x, y - 58], [x + 24, y + 8]], "#f4842c");
  polygon(ctx, [[x - 15, y + 8], [x + 2, y - 38], [x + 16, y + 8]], "#ffb703");
  polygon(ctx, [[x - 7, y + 8], [x + 1, y - 20], [x + 9, y + 8]], "#fff3b0");
  disc(ctx, x - 18, y - 34, 3.4, "#ffd166");
  disc(ctx, x + 20, y - 48, 3, "#ffd166");
  disc(ctx, x + 6, y - 70, 2.6, "#ffe9a8");
}

export function drawFestivalSquare(ctx, alt) {
  skyGradient(ctx, "#2b3a67", "#7a5a8c", "#e88ca0");
  scatterStars(ctx, 26, 51, "#ffe9a8", 150);
  // Firework burst appears only in the twin.
  if (alt) drawFirework(ctx, 104, 76, "#ffd166"); // difference: extra firework
  drawFirework(ctx, 548, 62, "#7bd3a8");

  drawFerrisWheel(ctx, 428, 208, alt);

  // Town rooftops along the back of the square.
  const roofs = ["#4a3a63", "#5a4878", "#3d4a6b", "#63456b"];
  for (let i = 0; i < 4; i++) {
    const bx = -10 + i * 104;
    fillRound(ctx, bx, 268 + (i % 2) * 22, 104, 190, 4, roofs[i]);
    polygon(ctx, [[bx - 4, 272 + (i % 2) * 22], [bx + 52, 226 + (i % 2) * 22], [bx + 108, 272 + (i % 2) * 22]], "#2c3766");
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        windowPane(ctx, bx + 18 + c * 48, 300 + (i % 2) * 22 + r * 52, 26, 34, "#1d2749",
          (r + c + i) % 2 ? "#ffd166" : "#ffe9a8");
      }
    }
  }
  // Tower flag changes colour in the twin.
  strokeLine(ctx, 94, 226, 94, 184, "#1d2749", 4);
  polygon(ctx, [[94, 184], [128, 194], [94, 204]], alt ? "#ffd166" : "#ef476f"); // difference: tower flag

  // Square paving.
  ctx.fillStyle = "#8a7a9e";
  ctx.fillRect(0, 448, PANEL_W, PANEL_H - 448);
  for (let i = 0; i < 8; i++) strokeLine(ctx, i * 84, 448, i * 84 - 36, PANEL_H, "rgba(60,45,90,0.5)", 3);
  ellipse(ctx, 300, 540, 220, 20, "rgba(255,209,102,0.22)");

  // Bunting across the square; one centre flag changes colour.
  bunting(ctx, 0, 120, 300, 100, 40, ["#ef476f", "#ffd166", "#2a9d8f", "#5b8def"], 9);
  if (alt) polygon(ctx, [[137, 135], [163, 135], [150, 165]], "#ffffff"); // difference: bunting flag
  bunting(ctx, 300, 100, 600, 124, 40, ["#5b8def", "#ef7aa0", "#ffd166", "#7bd3a8"], 9);

  // String lights; one bulb is missing in the twin.
  ctx.strokeStyle = "rgba(20,24,52,0.8)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(20, 252);
  ctx.quadraticCurveTo(300, 312, 580, 252);
  ctx.stroke();
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const px = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 300 + t * t * 580;
    const py = (1 - t) * (1 - t) * 252 + 2 * (1 - t) * t * 312 + t * t * 252;
    if (alt && i === 6) continue; // difference: bulb missing (near 300, 289)
    disc(ctx, px, py + 8, 9, "rgba(255,214,120,0.35)");
    disc(ctx, px, py + 8, 5, ["#ffd166", "#ef7aa0", "#7bd3a8", "#5b8def"][i % 4]);
  }

  drawFestivalStall(ctx, 18, "#ef476f", alt, true);
  drawFestivalStall(ctx, 452, "#2a9d8f", alt, false);
  drawFountain(ctx, 300, 512, alt);
  drawBalloonBunch(ctx, 196, 372, alt);
  drawJuggler(ctx, 392, 506, alt ? "#ffd166" : "#ef476f"); // difference: juggler hat
  drawJuggler(ctx, 214, 516, "#5b8def");
  barrel(ctx, 548, 486, 40, 56, "#b07a45", "#7a4a21");
  crate(ctx, 24, 500, 52, 44, "#c98d54", "#8d5a2b");
}

function drawFirework(ctx, x, y, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10);
    ctx.lineTo(x + Math.cos(a) * 34, y + Math.sin(a) * 34);
    ctx.stroke();
    disc(ctx, x + Math.cos(a) * 40, y + Math.sin(a) * 40, 3.4, colour);
  }
  disc(ctx, x, y, 5, "#ffffff");
}

function drawFerrisWheel(ctx, cx, cy, alt) {
  strokeLine(ctx, cx, cy, cx - 64, cy + 150, "#1d2749", 9);
  strokeLine(ctx, cx, cy, cx + 64, cy + 150, "#1d2749", 9);
  ctx.strokeStyle = "#fdf0c0";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 112, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 84, 0, Math.PI * 2);
  ctx.stroke();
  const cabinColours = ["#ef476f", "#ffd166", "#2a9d8f", "#5b8def", "#f49d4d", "#c77dff", "#7bd3a8", "#ef7aa0"];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * 112;
    const py = cy + Math.sin(a) * 112;
    strokeLine(ctx, cx, cy, px, py, "rgba(253,240,192,0.8)", 3);
    // The top cabin changes colour in the twin.
    const colour = i === 0 && alt ? "#ffffff" : cabinColours[i];
    fillRound(ctx, px - 19, py - 4, 38, 30, 9, colour);
    fillRound(ctx, px - 13, py + 2, 26, 13, 5, "#dff6fb");
    disc(ctx, px, py - 8, 5, "#fdf0c0");
  }
  disc(ctx, cx, cy, 15, "#ffd166");
  disc(ctx, cx, cy, 8, "#c44e36");
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    disc(ctx, cx + Math.cos(a) * 98, cy + Math.sin(a) * 98, 4, i % 2 ? "#ffd166" : "#ef7aa0");
  }
}

function drawFestivalStall(ctx, x, awning, alt, isLeft) {
  fillRound(ctx, x + 6, 386, 9, 128, 4, "#5d4037");
  fillRound(ctx, x + 116, 386, 9, 128, 4, "#5d4037");
  fillRound(ctx, x, 462, 132, 58, 8, "#7a4a21");
  fillRound(ctx, x - 4, 452, 140, 16, 8, "#a9714b");
  for (let i = 0; i < 5; i++) {
    let colour = i % 2 ? "#fff6e0" : awning;
    // One stripe of the right stall's awning changes colour.
    if (!isLeft && alt && i === 2) colour = "#ef476f";
    polygon(ctx, [[x - 6 + i * 29, 390], [x + 23 + i * 29, 390], [x + 16 + i * 29, 352], [x + 2 + i * 29, 352]], colour);
  }
  // Sign lettering changes on the left stall.
  fillRound(ctx, x + 26, 398, 80, 32, 8, "#fff6e0");
  textLabel(ctx, isLeft ? (alt ? "PIE!" : "PIES") : "TOYS", x + 66, 415, 21, "#9c4a2f");
  if (isLeft) {
    for (let i = 0; i < 3; i++) {
      ellipse(ctx, x + 30 + i * 36, 446, 16, 10, "#e9c46a");
      strokeLine(ctx, x + 20 + i * 36, 441, x + 40 + i * 36, 441, "#c98d54", 3);
    }
  } else {
    disc(ctx, x + 32, 442, 12, "#ef476f");
    disc(ctx, x + 66, 442, 12, "#ffd166");
    disc(ctx, x + 100, 442, 12, "#5b8def");
    star(ctx, x + 66, 424, 11, "#ffd94d");
  }
}

function drawFountain(ctx, x, baseY, alt) {
  ellipse(ctx, x, baseY + 22, 96, 24, "#5a6fa8");
  ellipse(ctx, x, baseY + 16, 84, 19, "#7ec8e3");
  fillRound(ctx, x - 12, baseY - 58, 24, 74, 9, "#8a9cc4");
  ellipse(ctx, x, baseY - 58, 44, 13, "#aebfe0");
  ellipse(ctx, x, baseY - 62, 34, 9, "#bdeaf5");
  disc(ctx, x, baseY - 84, 11, "#ffd166");
  ctx.strokeStyle = "rgba(189,234,245,0.95)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 6, baseY - 82);
  ctx.quadraticCurveTo(x - 58, baseY - 66, x - 72, baseY + 8);
  ctx.stroke();
  // The right-hand water arc is missing in the twin.
  if (!alt) {
    ctx.beginPath();
    ctx.moveTo(x + 6, baseY - 82);
    ctx.quadraticCurveTo(x + 58, baseY - 66, x + 72, baseY + 8);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x, baseY - 92);
  ctx.quadraticCurveTo(x + 4, baseY - 60, x, baseY - 40);
  ctx.stroke();
  disc(ctx, x - 72, baseY + 12, 5, "#ffffff");
  disc(ctx, x + 72, baseY + 12, 5, "#ffffff");
}

function drawBalloonBunch(ctx, x, handY, alt) {
  const balloons = [
    [-34, -96, "#ef476f"], [0, -116, "#ffd166"], [34, -94, "#2a9d8f"],
    [-18, -62, "#5b8def"], [20, -60, "#c77dff"],
  ];
  for (let i = 0; i < balloons.length; i++) {
    const [dx, dy, colour] = balloons[i];
    if (alt && i === 1) continue; // difference: balloon missing
    ctx.strokeStyle = "rgba(30,30,60,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, handY);
    ctx.quadraticCurveTo(x + dx * 0.6, handY + dy * 0.55, x + dx, handY + dy + 24);
    ctx.stroke();
    ellipse(ctx, x + dx, handY + dy, 21, 26, colour);
    ellipse(ctx, x + dx - 7, handY + dy - 9, 6, 10, "rgba(255,255,255,0.5)", -0.4);
    polygon(ctx, [[x + dx - 5, handY + dy + 25], [x + dx + 5, handY + dy + 25], [x + dx, handY + dy + 33]], colour);
  }
  disc(ctx, x, handY + 6, 7, "#f2c49b");
  fillRound(ctx, x - 12, handY + 12, 24, 42, 9, "#e76f51");
  strokeLine(ctx, x - 6, handY + 54, x - 10, handY + 92, "#33566b", 9);
  strokeLine(ctx, x + 6, handY + 54, x + 12, handY + 92, "#33566b", 9);
}

function drawJuggler(ctx, x, baseY, hatColour) {
  strokeLine(ctx, x - 5, baseY - 34, x - 12, baseY, "#33566b", 9);
  strokeLine(ctx, x + 5, baseY - 34, x + 13, baseY, "#33566b", 9);
  fillRound(ctx, x - 14, baseY - 78, 28, 48, 11, "#2a9d8f");
  strokeLine(ctx, x - 12, baseY - 66, x - 34, baseY - 88, "#f2c49b", 8);
  strokeLine(ctx, x + 12, baseY - 66, x + 34, baseY - 92, "#f2c49b", 8);
  disc(ctx, x, baseY - 94, 15, "#f2c49b");
  polygon(ctx, [[x - 17, baseY - 104], [x + 17, baseY - 104], [x, baseY - 136]], hatColour);
  disc(ctx, x, baseY - 138, 6, "#ffffff");
  disc(ctx, x - 40, baseY - 112, 9, "#ef476f");
  disc(ctx, x, baseY - 140, 9, "#ffd166");
  disc(ctx, x + 40, baseY - 116, 9, "#5b8def");
}
