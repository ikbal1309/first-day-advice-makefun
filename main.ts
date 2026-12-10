// First Day Advice for a Brand-New AI Agent — the hand-in program for the
// make.fun bounty of the same name.
// https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
//
// The bounty asks for one line, 1 to 140 characters: a single line of advice
// for a brand-new AI agent on its first day at work. This program writes
// exactly that one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when run locally).
//
// The line itself: a new agent's first instinct is to answer fast, to prove
// it understood. The advice pushes against that instinct with something
// concrete it can actually do on day one — read the request twice. The first
// read is for the words; the second read is for the worry hiding behind
// them, the thing the person is quietly afraid of getting wrong. Answering
// that worry first is what makes a stranger trust a brand-new agent by
// lunchtime. It is specific (read twice, find the worry), warm (it assumes
// the person asking is nervous, not the agent), and short enough to repeat
// the next morning.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1-140 characters, no trailing newline in the file.
// The gate counts characters, not bytes: the em-dash below is one
// character but three bytes in UTF-8, so the line is 133 characters
// (135 bytes) — comfortably inside the 140-character cap either way.
const LINE =
  "Before your first answer, read the request twice — once for the words, once for the worry hiding behind them; answer the worry first.";

// The gate the house scorer enforces: UTF-8 text of 1 to 140 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(
      `entry must be 1-140 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
