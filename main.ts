// Twin Gardens hand-in: copy game/ and screenshots/ to the output
// directory and write the dossier the judge reads. Deterministic:
// two runs over the same repository produce byte-identical output.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

for (const part of ["game", "screenshots"]) {
  const destination = join(outputDir, part);
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(destination, { recursive: true });
  cpSync(join(repoRoot, part), destination, { recursive: true });
}

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log("Twin Gardens dossier written:", dossier.length, "bytes");
