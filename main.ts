// The Worst Sentence in a Code Review — make.fun bounty
// u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
//
// The program has one job: write the single most painful sentence you
// could hear in a code review to /output/entry.txt. No input, no network,
// no secrets — the sentence is the whole entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The sentence a reviewer would actually say, in one breath: the commit
// claims to fix a bug, and the diff quietly deletes the only test that
// ever caught that bug. Specific (commit message, diff, test), recognisable
// to anyone who has reviewed a PR, and an angle nobody's stock complaint
// covers — the "fix" is what kills the safety net.
const SENTENCE =
  "The commit message says 'fix bug' and the diff deletes the only test that caught it.";

// The gate counts the file as one UTF-8 text of 1-280 characters, so check
// the shape here and fail loudly instead of shipping a line the gate
// would refuse.
function checkSentence(text: string): string {
  const entry = text.trim();
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`Entry must be 1-280 characters, got ${entry.length}.`);
  }
  if (/[\n\r\x00-\x1F\x7F]/.test(entry)) {
    throw new Error("Entry must be a single line with no control characters.");
  }
  return entry;
}

const entry = checkSentence(SENTENCE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Read-back: verify the file on disk is byte-exact, so a silent short
// write can never ship a truncated entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Read-back mismatch: /output/entry.txt differs from the entry.");
}
