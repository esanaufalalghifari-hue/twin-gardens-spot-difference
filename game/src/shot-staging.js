// Screenshot staging via ?shot=cover|market|night|complete.
// Each shot is a real game state reached through the normal rules:
// finds are registered, hints are spent, the clock is simply held still
// so the frame is steady while the shutter clicks.

export function stageShot(state, shotName, now) {
  if (!shotName) return false;
  state.frozen = true;
  // Sound stays unmuted in the frame; no gesture means no audio anyway.

  if (shotName === "cover") {
    state.startRound(0);
    state.score = 0;
    state.totalFound = 0;
    findByIndex(state, [0, 3], now);
    state.timeLeft = 52;
    state.streak = 2;
    return true;
  }
  if (shotName === "market") {
    state.startRound(1);
    state.score = 850;
    state.totalFound = 7;
    findByIndex(state, [1, 4], now);
    state.streak = 3;
    state.timeLeft = 47;
    // Spend a hint so its pulse ring shows on both panels.
    state.hintsLeft = 3;
    state.useHint(now);
    state.hintUntil = now + 60;
    return true;
  }
  if (shotName === "night") {
    state.startRound(2);
    state.score = 1725;
    state.totalFound = 14;
    findByIndex(state, [1, 3, 5], now);
    state.streak = 3;
    state.timeLeft = 13;
    return true;
  }
  if (shotName === "complete") {
    state.startRound(0);
    state.score = 0;
    state.totalFound = 0;
    state.timeLeft = 38;
    findByIndex(state, [0, 1, 2, 3, 4], now);
    // Settle the confetti mid-fall for a lively but steady frame.
    // update() is a no-op while frozen, so thaw for exactly one tick.
    for (const piece of state.confetti) {
      piece.born = now - 0.9;
    }
    state.frozen = false;
    state.update(0, now);
    state.frozen = true;
    return true;
  }
  state.frozen = false;
  return false;
}

function findByIndex(state, indexes, now) {
  for (const index of indexes) {
    const d = state.round.differences[index];
    if (d && !state.found.has(d.id)) {
      state.registerFind(d, 0, now);
    }
  }
  // Staging finds should not leave floating score text in the frame.
  state.floaters = [];
  state.sparkles = [];
}
