import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Iced matcha latte in exact grams, layered green over white.
const entry = [
  "4-60-160 Iced Matcha Latte",
  "4g ceremonial matcha, 60g water at 75°C, 160g cold milk, 10g sugar, 110g ice.",
  "1. Sift matcha and sugar into a bowl; add 75°C water (1:15 matcha:water).",
  "2. Whisk fast in a W, 20 seconds, until glossy, frothy, clump-free; warm water dissolves sugar.",
  "3. Glass: 110g ice, then 160g cold milk.",
  "4. Pour matcha slowly over ice to layer green over white; stir once to drink.",
  "Tip: 75°C, never boiling, keeps it sweet not bitter; 4g:160g milk (1:40) stays vivid as ice melts.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
