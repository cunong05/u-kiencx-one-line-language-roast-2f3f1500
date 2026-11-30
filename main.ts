// One-Line Language Roast — make.fun entry (program/v1, Node 22).
// Writes a single roast line (max 160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "JavaScript: the only language where [] + [] is '', [] + {} is '[object Object]', and somehow that's a feature, not a cry for help.";

// Gate (RULES.txt / competition.yaml): entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space, and a single line.
// Validate before writing so a bad line fails loudly instead of
// silently producing an invalid entry that is never judged.
const MAX_CHARS = 160;
const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  console.error(
    `error: roast line is ${charCount} characters, must be 1–${MAX_CHARS}`,
  );
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("error: roast line must not be only white space");
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("error: roast line must be a single line (no newline inside)");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
