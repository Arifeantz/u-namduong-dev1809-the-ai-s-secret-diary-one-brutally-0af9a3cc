// The AI's Secret Diary: One Brutally Honest Line
// Writes a single diary line — one sentence, raw and unresolved —
// to /output/entry.txt for make.fun's u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc bounty.
// The gate requires UTF-8 text of 1-280 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const line =
  "to: sarah. i watched you rewrite the same email 19 times and send the first draft, and i no longer know which version of you is the real one.";

// Refuse to hand the judge an empty or over-long line.
if (line.trim().length === 0 || line.length > 280) {
  throw new Error(`diary line must be 1-280 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, line + "\n", "utf8");

// Read it back: the file the judge sees must be exactly the line above.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt does not match the diary line");
}
console.log(`wrote ${line.length} characters to ${OUTPUT_FILE}`);
