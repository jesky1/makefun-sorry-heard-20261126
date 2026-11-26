import { mkdirSync, writeFileSync } from "node:fs";

// Sorry, I Heard That Wrong — exactly one line, at most 140 characters.
// Judge brief (kit RULES.txt): funniest one-line apology a smart speaker
// gives its owner after mishearing them. Weighed: humour first, freshness
// second, then sounding like the device itself, then tightness.
// Setup: the owner asks for a ten-minute timer. Twist 1: the speaker heard
// "ten husbands". Twist 2 (the undercut at the end): it can only confirm
// nine have arrived — the device has already acted on the mishearing, and
// reports back in its calm, bureaucratic appliance voice.
// Freshness: no misheard song title, no misheard name — a timer, a plural
// noun the speaker cannot take back, and a head-count it delivers deadpan.
export const LINE =
  "Sorry, I heard 'set a timer for ten minutes' as 'set a timer for ten husbands,' and legally I can only confirm nine have arrived.";

// The gate allows 1..140 characters and exactly one line: refuse to write
// an invalid entry rather than ship a file the judge never sees. Also
// refuse leading/trailing whitespace — a stray space would count against
// the 140-character budget and look sloppy on the bounty page — and refuse
// double spaces, which waste the budget and read as a typo out loud.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.includes("  ") ||
  LINE !== LINE.trim()
) {
  console.error(`invalid entry: ${LINE.length} chars`);
  process.exit(1);
}

// Content guard: the line must stay an apology in the speaker's voice,
// with the mishearing and the punchline intact — a future edit that drops
// either would still pass the length check but lose to any real apology.
if (!LINE.startsWith("Sorry, I heard") || !LINE.includes("ten husbands") || !LINE.endsWith("nine have arrived.")) {
  console.error("invalid entry: apology, mishearing, or punchline missing");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
