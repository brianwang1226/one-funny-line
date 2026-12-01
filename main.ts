import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line: the smart speaker answers a question I asked the dog,
// then speaks for the dog. Setup (speaker answers the dog's question) +
// reversal (the quote: the dog's demand, delivered by the speaker).
// Countable absurdity: the 6 a.m. walk. Kicker is a quote, 8 words,
// explains nothing. Shell copied from winners: three beats + quote ending,
// and the line reads as one breath out loud. Revised once for the comment.
const line =
  "My smart speaker answered a question I asked the dog, then added: 'He says the 6 a.m. walk is non-negotiable.'";

// The gate allows 1 to 200 characters (public rules); refuse to write anything outside it.
if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(`entry text is ${[...line].length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
