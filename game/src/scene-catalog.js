// The six rounds in order. Difference points are in panel coordinates
// (600x560); tapping near a point on either panel marks that find.
import { drawCottageGarden, drawHarbourMarket } from "./scenes-garden-market.js";
import { drawLanternStreet, drawCornerBakery } from "./scenes-night-bakery.js";
import { drawMountainCamp, drawFestivalSquare } from "./scenes-camp-festival.js";

function diff(id, x, y, kind, label) {
  return { id, x, y, kind, label };
}

export const ROUNDS = [
  {
    name: "Cottage Garden",
    subtitle: "Dawn at the little cottage",
    seconds: 75,
    draw: drawCottageGarden,
    differences: [
      diff("garden-bird", 205, 104, "missing", "a bird has flown away"),
      diff("garden-smoke", 362, 100, "extra", "an extra puff of chimney smoke"),
      diff("garden-curtain", 146, 333, "colour", "the curtains changed colour"),
      diff("garden-apple", 486, 360, "colour", "one apple turned yellow"),
      diff("garden-sunflower", 556, 425, "missing", "the tall sunflower is gone"),
    ],
  },
  {
    name: "Harbour Market",
    subtitle: "Fish, fruit and fishing boats",
    seconds: 85,
    draw: drawHarbourMarket,
    differences: [
      diff("market-gull", 150, 96, "missing", "a gull is missing"),
      diff("market-sail", 322, 238, "colour", "the boat sail changed colour"),
      diff("market-awning", 132, 306, "colour", "one awning stripe changed"),
      diff("market-lantern", 460, 154, "missing", "a lantern has vanished"),
      diff("market-fish", 410, 382, "extra", "an extra fish on the ice"),
      diff("market-barrel", 301, 483, "moved", "the barrel shifted sideways"),
    ],
  },
  {
    name: "Lantern Street",
    subtitle: "A quiet street after dark",
    seconds: 95,
    draw: drawLanternStreet,
    differences: [
      diff("night-star", 150, 70, "extra", "a bright new star"),
      diff("night-moon", 500, 78, "flipped", "the crescent moon flipped"),
      diff("night-window", 104, 251, "colour", "one window went dark"),
      diff("night-lantern", 270, 195, "colour", "a lantern changed colour"),
      diff("night-sign", 452, 326, "flipped", "the sign arrow points back"),
      diff("night-wreath", 148, 470, "extra", "a wreath appeared on the door"),
      diff("night-cat", 250, 504, "missing", "the street cat wandered off"),
    ],
  },
  {
    name: "Corner Bakery",
    subtitle: "Warm bread and sweet things",
    seconds: 105,
    draw: drawCornerBakery,
    differences: [
      diff("bakery-flower", 196, 84, "missing", "the plant lost its flower"),
      diff("bakery-lamp", 392, 92, "colour", "a lamp shade changed colour"),
      diff("bakery-clock", 540, 62, "moved", "the clock tells another time"),
      diff("bakery-jar", 218, 217, "colour", "one jam jar changed flavour"),
      diff("bakery-loaf", 356, 226, "extra", "an extra loaf on the shelf"),
      diff("bakery-price", 515, 268, "extra", "the tart costs more"),
      diff("bakery-cake", 118, 343, "colour", "a cake layer changed flavour"),
      diff("bakery-cherry", 322, 342, "missing", "a cupcake lost its cherry"),
    ],
  },
  {
    name: "Mountain Camp",
    subtitle: "Dusk beside the lake",
    seconds: 115,
    draw: drawMountainCamp,
    differences: [
      diff("camp-star", 118, 62, "extra", "a bright new star"),
      diff("camp-snow", 330, 132, "size", "the snow cap shrank"),
      diff("camp-canoe", 477, 368, "moved", "the canoe drifted along"),
      diff("camp-pine", 92, 400, "missing", "a pine tree is missing"),
      diff("camp-flag", 213, 340, "colour", "the tent flag changed colour"),
      diff("camp-log", 348, 522, "extra", "an extra log on the fire"),
      diff("camp-pocket", 450, 493, "colour", "the backpack pocket changed"),
      diff("camp-lantern", 530, 452, "colour", "the lantern went out"),
      diff("camp-mug", 302, 499, "extra", "a mug appeared on the log"),
    ],
  },
  {
    name: "Festival Square",
    subtitle: "The grand finale fair",
    seconds: 125,
    draw: drawFestivalSquare,
    differences: [
      diff("fest-firework", 104, 76, "extra", "an extra firework burst"),
      diff("fest-cabin", 428, 100, "colour", "the top ferris cabin changed"),
      diff("fest-flag", 111, 194, "colour", "the tower flag changed colour"),
      diff("fest-bunting", 150, 148, "colour", "one bunting flag turned white"),
      diff("fest-bulb", 300, 290, "missing", "a string-light bulb is out"),
      diff("fest-sign", 84, 415, "extra", "the pie sign changed its word"),
      diff("fest-awning", 518, 371, "colour", "one awning stripe changed"),
      diff("fest-fountain", 348, 462, "missing", "a fountain arc dried up"),
      diff("fest-balloon", 196, 256, "missing", "the yellow balloon floated away"),
      diff("fest-hat", 392, 386, "colour", "the juggler's hat changed colour"),
    ],
  },
];

export const TOTAL_DIFFERENCES = ROUNDS.reduce(
  (sum, round) => sum + round.differences.length, 0,
);
