import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Iced Matcha Latte (1 glass)
4g ceremonial matcha, 50g water, 170g cold whole milk, 12g honey, 100g ice.
1. Sift matcha into a bowl; add the 50g water at 75°C.
2. Whisk in fast M/W strokes for 30 seconds, until smooth and foamy.
3. Stir in the honey. Fill a glass with ice and add the milk.
4. Pour the matcha slowly over the milk to layer it; stir before drinking.
Tip: 75°C, never boiling — hotter water turns ceremonial matcha bitter.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
