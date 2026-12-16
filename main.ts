// One-Liner Laughs entry: a single funny excuse, kept short enough to land fast.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised for economy: cut every word before the laugh so the hostage
// negotiation twist lands in one breath, and guard the 1-200 character gate.
const line =
  "Sorry I'm late; my bed took me hostage and negotiated five more minutes.";

if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error(`one-liner must be 1-200 characters, got ${[...line].length}`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
console.log(line);
