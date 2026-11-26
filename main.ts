// The Self-Checkout Is Judging You — entry program.
//
// Writes one funny remark in the voice of a smug, judgmental
// self-checkout machine to /output/entry.txt.
//
// Deterministic by design: no network, no randomness, no clock.
// The same input always produces the same single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The gate allows 1 to 200 characters; the line below is 100,
// so it passes with room to spare. Keep it a single line:
// the judge compares one remark at a time, and padding only
// dilutes the sting.
const LINE =
  "Beep. Twelve yoghurts. No spoon, no snacks, no shame — just a dairy aisle's worth of bad decisions.";

// The harness runs the program with /output mounted; allow an
// override so the same code can be exercised locally.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const text = LINE.trim();

  if (text.length === 0 || text.length > 200) {
    throw new Error(
      `entry must be between 1 and 200 characters, got ${text.length}`,
    );
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
