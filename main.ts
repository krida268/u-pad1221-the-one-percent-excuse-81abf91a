// The One Percent Excuse — a laptop's dying excuse at 1% battery.
// Deterministic: writes one fixed line to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final pick: the laptop confesses it staged its decline from 20% purely
// to hear its own eulogy — grandiose, specific, punchline on the last word.
const entry = "I've been faking death since 20% just to hear my eulogy.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
