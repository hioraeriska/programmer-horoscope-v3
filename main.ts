// Funniest One-Line Programmer Horoscope — v3 entry.
// Writes one horoscope line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: a horoscope that reads straight until the last beat,
// where the postmortem's action item turns out to be a meeting
// that is already booked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Uranus shakes your postmortem: the root cause is a typo, the action item is a meeting, and the meeting is already booked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
