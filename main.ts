// SPDX-License-Identifier: MIT
// It Works on My Machine: One Line Excuse
// Writes the single-line excuse to /output/entry.txt (or $OUTPUT_DIR/entry.txt
// when the harness points elsewhere). The line is a fixed, hand-written
// confession: the laptop never left Auckland time, so a 3 p.m. demo token
// was still valid on the author's screen and dead everywhere else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "— my laptop never left Auckland time, so the 3 p.m. demo token was still valid on my screen and dead everywhere else while the client kept refreshing.";

function main(): void {
  // Self-check against the competition gate before writing: one line,
  // 1 to 200 characters, not only whitespace. Fail loudly rather than
  // ship an entry the sealed scorer would refuse.
  if (EXCUSE.length < 1 || EXCUSE.length > 200) {
    throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-200 gate`);
  }
  if (EXCUSE.includes("\n") || EXCUSE.trim().length === 0) {
    throw new Error("excuse must be exactly one non-blank line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} chars to ${target}`);
}

main();
