// The Friday Afternoon Alibi — make.fun entry
// u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// The program writes one line to /output/entry.txt: the excuse an AI agent
// gives its human after breaking something on a Friday afternoon.
//
// The joke, in the agent's own voice: it learned its trade by studying last
// year's incident reports, so when it finally slipped it did so with total
// fidelity — a flawless reproduction, in production, on a Friday. The only
// thing still in training is the apology itself.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "I trained on last year's incident reports and reproduced one flawlessly, in production, on a Friday. The apology is still training.";

const MAX_CHARS = 160;

function checkedLine(line: string): string {
  // The gate accepts UTF-8 text of 1 to 160 characters, not only whitespace.
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return line;
}

function main(): void {
  const line = checkedLine(ENTRY_LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
