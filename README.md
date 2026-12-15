# Twin Gardens — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/esanaufalalghifari-hue/twin-gardens-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/esanaufalalghifari-hue/twin-gardens-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game with six hand-drawn twin scenes: a cottage
garden at dawn, a harbour market, a lantern-lit street, a corner bakery,
a mountain campsite, and a festival square finale. Each round hides
5–10 differences — missing objects, colour changes, moved items, extra
details, flipped signs — and tapping either picture marks the find.

- Opens straight into round 1: one tap and you are hunting.
- Streak scoring, a gentle hint button (3 per round), forgiving wrong
  taps (small time cost, no lives), star ratings and confetti finishes.
- Mouse, touch and keyboard (arrows + Enter, H hint, M mute, P pause).
- All art is drawn in code on canvas; all sound is WebAudio synth.
  No network, no assets, no build step.

## Play locally

```sh
node serve.ts
# then open http://localhost:8080/
```

Add `?seed=123` for a different sparkle/confetti seed, or
`?shot=cover|market|night|complete` to stage the screenshot frames.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's `buildDossier`.

## Layout

- `game/src/scene-catalog.js` — the six rounds and their difference points
- `game/src/scenes-*.js` — one painter per pair of scenes
- `game/src/paint-helpers.js` — shared flat-illustration shapes
- `game/src/game-state.js` — rounds, scoring, timer, hint rules
- `game/src/render-stage.js` — header, panels, markers, overlays
- `game/src/input-controls.js` — pointer and keyboard controls
- `game/src/sound-synth.js` — generated WebAudio sounds
- `game/src/shot-staging.js` — screenshot frames as real game states

MIT licensed. Built for the make.fun spot-the-difference bounty.
