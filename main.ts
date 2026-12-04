// The One Percent Excuse — a laptop's dying excuse at 1% battery.
// Deterministic: writes one fixed line to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final pick: at 1% the laptop drops the act and confesses the user's
// 47 open tabs were never research — a fresh angle off the cable/save
// gags, laptop-voiced, punchline on the last word.
const entry = "At one percent I finally tell the truth: your 47 tabs were never research.";

// Gate guard: the sealed scorer takes 1–200 characters of UTF-8 text.
// Count code points (not bytes) so a multibyte character cannot slip
// the line past the character cap, and refuse to write anything else.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
