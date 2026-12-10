// Funniest Error Message for Real Life Wins
//
// Deterministic entry program for make.fun bounty
// u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.
//
// Writes a single one-sentence error message for an everyday human
// problem, complete with a realistic error code, to /output/entry.txt.
// No network calls, no system calls beyond writing the file. The text
// is fixed in this file, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Error 0x80070002: The charger you need is in the other room, in the other bag, in the other house.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });
