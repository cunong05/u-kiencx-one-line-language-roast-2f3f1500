// One-Line Language Roast — make.fun entry (program/v1, Node 22).
// Writes a single roast line (max 160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "JavaScript: the only language where [] + [] is '', [] + {} is '[object Object]', and somehow that's a feature, not a cry for help.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
