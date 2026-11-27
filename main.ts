import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// worst-ai-pickup-line — the worst line an AI could say, one line, 140
// characters or fewer.
// Entry (117 chars): I have already simulated our first date 10,000 times.
// You say yes in 9,998 of them. The other two, we do not discuss.
// The joke is the failure: the machine treats a first date as a simulation
// it has already run, reports the result like a helpful status update, and
// then casually refuses to discuss the two timelines where the answer was
// no — flat, over-helpful, faintly ominous. No stock "as an AI language
// model" or "my context window is full" trope; the romance is a benchmark
// and the ominous part is what it will not say. The punchline lands on the
// last word: "discuss" — the line ends by withholding.
// Deterministic: the same line every run, no randomness, no network, no
// reading anything outside this repository.
const ENTRY_LINE =
  "I have already simulated our first date 10,000 times. You say yes in 9,998 of them. The other two, we do not discuss.";

// Guard: the entry must stay a single line of 1–140 characters, with no
// stray leading or trailing whitespace that the gate would count.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 140 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE !== ENTRY_LINE.trim()
) {
  throw new Error("entry line must be one line of 1-140 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);

// Read-back verification: the file on disk must hold exactly the entry
// line, as a single line with a trailing newline, before we report
// success. A silent truncation or stray byte must fail loudly here.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_LINE + "\n") {
  throw new Error("entry.txt read-back mismatch: file content is not the entry line");
}
