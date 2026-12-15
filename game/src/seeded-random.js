// Deterministic pseudo-random helpers. Decorative detail must land in
// exactly the same place on both panels, so nothing here uses Math.random
// for scene layout; a hash of the element index decides its jitter.

export function hashUnit(seed, index) {
  let h = (seed * 2654435761 + index * 40503 + 12345) >>> 0;
  h ^= h << 13;
  h ^= h >>> 17;
  h ^= h << 5;
  return ((h >>> 0) % 10000) / 10000;
}

export function makeRng(seed) {
  let state = (seed >>> 0) || 987654321;
  return function nextRandom() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function seedFromQuery(search) {
  const params = new URLSearchParams(search || "");
  const raw = Number(params.get("seed"));
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 20261215;
}
