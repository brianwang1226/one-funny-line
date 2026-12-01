import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line, built as setup + reversal in a single sentence.
// Setup: I ask the dog a question, but the smart speaker answers it.
// Reversal: the speaker then quotes the dog back to me, and the quote is
// a demand — the 6 a.m. walk is non-negotiable. The absurdity stays
// countable (one walk, one fixed time), the kicker is a quote of 8 words,
// and nothing after it explains the joke. Shell borrowed from past
// winners: three short beats, then a quoted ending, paced to read as one
// breath out loud — the dog gets the last word, not the speaker. Entry
// text is 110 characters, inside the 1-200 gate.
const line =
  "My smart speaker answered a question I asked the dog, then added: 'He says the 6 a.m. walk is non-negotiable.'";

// The gate allows 1 to 200 characters (public rules); refuse to write anything outside it.
if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(`entry text is ${[...line].length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
