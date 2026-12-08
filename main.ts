// The Office One-Liner Open — make.fun bounty entry.
//
// Writes one short joke about office life to entry.txt in the output
// directory ($MAKEFUN_OUTPUT_DIR, default /output). The sealed gate
// requires UTF-8 text of 1 to 280 characters, not only white space, so
// the program validates its own line before writing and exits non-zero
// if the gate would fail.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our printer only jams when the deadline is an hour away — it's the only smoke alarm this office has ever passed.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
    throw new Error(`entry fails the 1-280 char gate: ${chars} chars`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  chmodSync(outPath, 0o644);

  // Read-back verification: the file on disk must be exactly the line.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`wrote ${chars} chars to ${outPath}`);
}

main();
