// Entry for the "How to Make Madam Moiselle Perfume" competition on make.fun.
//
// Writes exactly one DIY perfume recipe text to entry.txt in the directory
// named by MAKEFUN_OUTPUT_DIR (falling back to ./output inside this repo).
// The program checks the competition gate itself before writing: the text
// must be 1-280 UTF-8 characters and not only whitespace. If it fails the
// gate, the program exits with an error and writes no file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const RECIPE =
  "30 ml jojoba + 12 drops top (orange, mandarin, bergamot, orange blossom), " +
  "8 drops heart (Turkish rose, jasmine, ylang ylang, mimosa), " +
  "6 drops base (patchouli, white musk, vanilla, vetiver, tonka, opoponax). " +
  "Rest 4 weeks, shake daily. " +
  "Patch-test; bergamot phototoxic, no sun 12 h.";

const charCount = [...RECIPE].length;
const byteCount = Buffer.byteLength(RECIPE, "utf8");

if (RECIPE.trim().length === 0) {
  console.error("error: recipe text is empty or only whitespace");
  process.exit(1);
}
if (charCount < 1 || charCount > 280) {
  console.error(
    `error: recipe text is ${charCount} characters, outside the 1-280 gate`,
  );
  process.exit(1);
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${charCount} characters, ${byteCount} bytes) to ${outDir}`);
