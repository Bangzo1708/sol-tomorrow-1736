import { mkdirSync, writeFileSync } from "node:fs";

// Three candidate one-line calls, judged on brief fit, originality,
// first-glance impact, and how concrete the selling mechanism is.
//
// Variant A: paired rejection numbers, trapped reclaim longs, and a stop
// cascade into thin bids. Most concrete and memorable at a glance.
// Variant B: losing the low forces liquidations into an empty bid book.
// Clear, but "empty" is vaguer than naming the clustered stops.
// Variant C: market makers fade bounces and hunt stops below the low.
// Original angle, but the forced seller is less direct than in A.
//
// Variant A wins: it gives tomorrow, an exact level, the before-and-after
// rejection, who must sell, and why that selling accelerates.
const ENTRY: string =
  "Tomorrow SOL/USD closes at $57.40: the $63.27→$59.52 rejection traps reclaim longs, and their stops below $59.52 cascade into thin bids.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validateEntry(text: string): void {
  const trimmed = text.trim();

  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS}-${MAX_CHARS} characters; got ${trimmed.length}.`,
    );
  }

  if (trimmed !== text) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }

  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must stay on one line.");
  }

  if (!text.endsWith(".")) {
    throw new Error("Entry must end as one complete sentence.");
  }

  if (!text.includes("Tomorrow") || !text.includes("$57.40")) {
    throw new Error("Entry must name tomorrow and its exact price call.");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
}

main();
