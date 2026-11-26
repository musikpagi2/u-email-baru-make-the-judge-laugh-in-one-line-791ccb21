// Make the Judge Laugh in One Line
// Builds a single one-line joke about a phone's screen-time report and
// writes it to /output/entry.txt. The joke is assembled from parts so the
// setup, the escalation and the punchline each stay editable on their own
// line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS: string[] = [
  "My phone's weekly screen-time report shamed me so hard",
  "I apologized out loud — to a rectangle",
  "that's watched me eat cereal at 3 a.m.",
];

const ENTRY: string = PARTS.join(" ");

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
