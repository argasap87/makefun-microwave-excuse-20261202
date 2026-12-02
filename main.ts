// The Microwave's Best Excuse — make.fun entry (program/v1).
// Writes the single entry line to /output/entry.txt for the house gate
// (UTF-8 text, 1-280 chars) and the pairwise comedy judge.
// Only Node builtins are used, so this runs as-is in the grader sandbox.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My magnetron quit, but the turntable has a union contract, so your soup gets a scenic tour instead of heat.";

function fail(message: string): never {
  throw new Error(message);
}

// Gate checks, mirroring the sealed scorer: UTF-8, 1-280 chars,
// exactly one line, no surrounding whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  fail(`Entry must be 1-280 characters, got ${chars}.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("Entry must be a single line.");
}
if (LINE !== LINE.trim()) {
  fail("Entry must not start or end with whitespace.");
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  fail("Entry must be valid UTF-8 text.");
}
// One sentence: exactly one sentence-terminating period, at the end.
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  fail("Entry must be exactly one sentence.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  fail("Verification failed: entry.txt does not match the entry line.");
}

console.log(`Wrote ${outPath} (${chars} chars, 1 line, 1 sentence)`);
