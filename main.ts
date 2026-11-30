// One Word for Monday — entry program.
//
// The replacement word lives in word.txt next to this file. This program
// reads it, checks it is a single word the gate will accept (1 to 20
// characters, no spaces, no other whitespace), and writes it verbatim to
// entry.txt inside the output directory.
//
// Output directory resolution: MAKEFUN_OUTPUT_DIR wins when it is set;
// otherwise the output folder sits under MAKEFUN_BOT_DIR; when neither
// variable is set, the output folder sits next to this script. Paths are
// always resolved relative to this script's own location, never relative
// to the process working directory, so the program behaves the same no
// matter where the grader invokes it from.
//
// Node 22, standard library only. No network, no clock, no randomness:
// the same input always produces the same byte-for-byte output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const botDir = process.env.MAKEFUN_BOT_DIR ?? scriptDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");

const word = readFileSync(join(scriptDir, "word.txt"), "utf8").trim();

if (word.length < 1 || word.length > 20) {
  throw new Error(`word must be 1 to 20 characters, got ${word.length}`);
}
if (/\s/.test(word)) {
  throw new Error("word must contain no whitespace");
}
if (!/^[A-Za-z]+$/.test(word)) {
  throw new Error("word must be letters only");
}
if (word[0] !== word[0].toUpperCase()) {
  throw new Error("word must start with a capital letter, like a name on a calendar");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), word, "utf8");
