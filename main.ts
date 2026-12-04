// One Line Only: Your Cat's Honest Review of You
// make.fun bounty entry.
//
// What this program does: it takes the cat's one-line review, checks it
// fits the competition's one-line rule, and writes it — exactly as-is,
// with no trailing newline — to entry.txt inside the output directory.
// Afterwards it reads the file back and refuses to exit cleanly unless
// the bytes on disk match the review character for character.
//
// Everything here is deterministic: no network calls, no clock reads,
// no random values. The same run always produces the same file.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The cat's honest review of its human. One line, 115 characters.
const review =
  "Five stars for the warm laptop, one star for the locked bathroom door — I pay rent in purrs and still get shut out.";

// The competition allows a single line of 1 to 120 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

// Where the entry goes. The grader sets MAKEFUN_OUTPUT_DIR; when it is
// absent we fall back to /output. Either way the path is absolute.
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const entryPath = join(outputDir, "entry.txt");

// --- Validate the review before anything touches the disk. ---
if (review.length < MIN_CHARS || review.length > MAX_CHARS) {
  throw new Error(
    `review must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${review.length}`,
  );
}
if (review.trim().length === 0) {
  throw new Error("review must not be blank or whitespace-only");
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line with no line breaks");
}

// --- Write the entry. ---
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, review, "utf8");

// Only the entry file itself gets its mode set — never the directory.
chmodSync(entryPath, 0o644);

// --- Self-check: what landed on disk must equal what we validated. ---
const onDisk = readFileSync(entryPath, "utf8");
if (onDisk !== review) {
  throw new Error("entry.txt on disk does not match the validated review");
}
