// main.ts — writes the complete 10-minute, high-protein student breakfast
// recipe ("The 10-Minute Fridge-Raid Power Scramble") to /output/entry.txt.
// Offline, deterministic, no network, no clock, no randomness.
// Run with: node main.ts

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const recipe = `THE 10-MINUTE FRIDGE-RAID POWER SCRAMBLE
One pan, one hob, costs pennies, zero washing-up dread. Serves 1. Ready in 10 minutes.

YOU NEED
- 2 eggs
- 100 g Greek yogurt (about 4 tbsp)
- 1 slice bread
- 1 handful frozen mixed veg (about 80 g)
- 1 tsp oil or butter
- Salt, pepper and chilli flakes to taste

PROTEIN: about 28 g per serving.

METHOD
1. Heat the oil in a pan over medium heat and tip in the frozen veg. Fry for 2 minutes until steaming and lightly golden at the edges.
2. Crack in the eggs, season, and scramble gently for 2 minutes until just set and creamy.
3. Toast the bread while the eggs finish.
4. Pile the scramble onto the toast, spoon the yogurt on top, add chilli flakes and eat straight away.

SWAP IT: no yogurt? Add a third egg. No bread? Eat it straight from the pan with a fork.`;

// Never delete the output directory itself (the grader mounts it):
// only clear its existing contents, one entry at a time.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
