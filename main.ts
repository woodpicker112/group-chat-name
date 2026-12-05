// Group Chat Name — make.fun entry
// "Judge, I Swear the Agent Wrote It (I Just Watched)"
//
// Writes the entry (one funny group chat name, 1-140 characters) to
// /output/entry.txt, where the sealed scorer reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Judge, I Swear the Agent Wrote It (I Just Watched)";

// The gate only accepts 1-140 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error(`entry must be 1-140 non-whitespace characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
