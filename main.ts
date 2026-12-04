import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line for The One-Line Laugh-Off.
// The joke: the therapist's advice to stop bottling feelings up is
// followed to the letter — by starting a podcast, i.e. oversharing
// to total strangers instead of dealing with anything.
const LINE =
  "My therapist said I should stop bottling things up, so I started a podcast.";

// The entry gate: UTF-8, 1–200 characters, a single line, not only whitespace.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error("entry line fails the gate: must be 1-200 chars, one line");
}

// Honour the harness output dir when set, defaulting to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
