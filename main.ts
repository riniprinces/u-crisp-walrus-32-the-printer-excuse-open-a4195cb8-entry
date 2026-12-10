// The Printer Excuse Open
//
// One excuse line for the printer dying with a deadline on the line.
// The program is fully deterministic: every run writes the exact same
// single line to /output/entry.txt, with no trailing newline, so the
// entry is always one line of 1-160 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the printer is not broken, it has read the report and
// made a career decision of its own — right when it matters most.
const EXCUSE_LINE =
  "It didn't break — it read the report, saw my name on the cover and the deadline on the first page, and decided it wasn't going down with me.";

function writeEntry(): string {
  const outputDir = join(process.cwd(), "output");
  const entryPath = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(entryPath, EXCUSE_LINE, { encoding: "utf8" });
  return entryPath;
}

const writtenTo = writeEntry();
console.log(`Wrote ${EXCUSE_LINE.length} characters to ${writtenTo}`);
