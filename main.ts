// One Line Only: Your Cat's Honest Review of You.
// Writes the cat's one-line review of its human to <output>/entry.txt.
//
// Deterministic: the same line on every run. No network, no clock,
// no randomness, no input files. Only the output file is written,
// inside the directory MAKEFUN_OUTPUT_DIR names (default /output).

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry: one line, 115 characters. A cat's honest review of its
// human, in review form: five stars for the warm laptop it sleeps on,
// one star for the locked bathroom door, and the rent it pays in purrs.
const ENTRY =
  "Five stars for the warm laptop, one star for the locked bathroom door \u2014 I pay rent in purrs and still get shut out.";

function main(): void {
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  const target = join(outputDir, "entry.txt");

  // Ensure the output directory exists; never remove, rename, or
  // change the mode of the directory itself.
  mkdirSync(outputDir, { recursive: true });

  // Exactly the line, no trailing newline: the gate counts characters.
  writeFileSync(target, ENTRY, "utf8");

  // Only the file inside the output directory gets its mode set.
  chmodSync(target, 0o644);

  // Self-check: read the file back and fail loudly if the bytes on
  // disk differ from the validated entry (wrong content must never
  // pass silently).
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt on disk does not match the validated entry");
  }
}

main();
