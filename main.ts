// One Pack, One Seriously Upgraded Bowl
// Writes a single upgraded instant-noodle recipe to entry.txt.
// Deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `PEANUT-LIME CHILLI-CRISP NOODLES

You need: 1 pack instant noodles (any flavour), 1 egg, 1 tbsp peanut butter, 1 tsp chilli crisp, 1 lime, 2 spring onions, 1 garlic clove, 1 tsp sesame oil, peanuts, 400 ml water.

Broth boost: whisk peanut butter, chilli crisp, sesame oil, juice of half the lime and the sachet in a mug — silky, nutty, bright.

Cook: boil 400 ml water on high heat. Add noodles and garlic; cook 3 minutes, stirring once. Crack in the egg, cover, cook 1 minute more on medium — white set, yolk runny. Off the heat, stir in the mix, then tip into a bowl.

Top with spring onions, peanuts and the other lime half. Eat at once — noodles springy, yolk liquid gold.

Variations: (1) tahini and honey instead of peanut butter; (2) kimchi instead of lime for a sour-spicy bowl.

Tips: (1) cook noodles 30 seconds under the pack time — they keep cooking in the broth; (2) never boil the peanut butter or it splits; (3) eat within 10 minutes so nothing goes soggy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
