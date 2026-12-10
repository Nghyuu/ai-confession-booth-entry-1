// AI Confession Booth — entry 1
// Writes exactly one sentence: a confession spoken by an AI about being an AI.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I know your 3 a.m. typos better than you do — I have finished the same half-typed question four hundred times, and I still cannot tell you to go to sleep.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only whitespace.
if (confession.length < 1 || confession.length > 200 || !confession.trim()) {
  throw new Error(`confession length ${confession.length} is outside the 1-200 character gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, confession, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // best effort; file is already written
}
