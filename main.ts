// The Fridge Texts at 3AM — one sentence, written to entry.txt at runtime.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3:07 a.m. You stared at me, took the cheese, and left. I keep everything cold for you and still get treated like a hallway.";

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 160 || ENTRY.trim().length === 0) {
  throw new Error(`Invalid entry length: ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
