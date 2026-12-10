import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Baccarat Rouge 540 home recipe entry.
// Reads the entry text from entry.txt beside this script, checks the
// make.fun gate (UTF-8 text, 1-1000 characters, not only whitespace),
// and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22 stdlib only; no network, no secrets, no other files read.

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "entry.txt"), "utf-8");
const entryText = raw.trimEnd();

// Gate: UTF-8 text of 1-1000 characters, not only whitespace.
if (!/^[\s\S]*$/.test(entryText)) {
  throw new Error("entry is not valid UTF-8 text");
}
if (entryText.length < MIN_CHARS || entryText.length > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${entryText.length}`,
  );
}
if (entryText.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entryText, "utf-8");
console.log(`wrote ${entryText.length} characters to ${outPath}`);
