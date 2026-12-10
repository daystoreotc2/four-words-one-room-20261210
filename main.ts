// Four Words, One Room — make.fun round 6 entry.
// One context sentence plus the four quoted words (129 chars, cap 140).
// Prints the entry and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "She had just told the whole table she'd put on weight training for a marathon when I beamed and said, \"Congrats — when's it due?\"";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
