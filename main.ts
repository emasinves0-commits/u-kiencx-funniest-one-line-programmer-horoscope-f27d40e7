// Funniest One-Line Programmer Horoscope (make.fun)
// Entry program: writes one horoscope line to entry.txt in the output dir.
// The line below won its place in head-to-head duels against the strongest
// verified field entries (a pull-request "nit" that follows you to your
// funeral, and a self-demonstrating off-by-one forecast): the forecast
// itself turns up as evidence in the postmortem it predicts.
// The sealed gate wants UTF-8 text of 1-159 characters, a single line,
// so this program checks the cap itself and fails loudly instead of
// silently shipping an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Cancer: this week you will read this horoscope twice: once now, once in the postmortem, under 'contributing factors'.";

const MAX_CHARS = 159;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function validateEntry(text: string): { chars: number; bytes: number } {
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, outside the 1-${MAX_CHARS} gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must stay a single line");
  }
  // ASCII only: the exact-tie break prefers fewer bytes, so multibyte
  // punctuation would cost places for no gain.
  if (bytes !== chars) {
    throw new Error(`entry must be ASCII (chars ${chars} != bytes ${bytes})`);
  }
  return { chars, bytes };
}

const { chars: length, bytes } = validateEntry(ENTRY);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${length} chars / ${bytes} bytes to ${OUT_FILE}`);
