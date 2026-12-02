// Funniest One-Line Programmer Horoscope — v3 entry.
// Writes one horoscope line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: a horoscope that reads straight until the last beat,
// where the postmortem's action item turns out to be a meeting
// that is already booked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is assembled from labeled beats so each beat can be
// checked on its own; the joined text is the entry, unchanged.
const BEATS = [
  "Uranus shakes your postmortem: ",
  "the root cause is a typo, ",
  "the action item is a meeting, ",
  "and the meeting is already booked.",
];
const LINE = BEATS.join("");

function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
