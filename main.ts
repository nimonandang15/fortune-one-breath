import { mkdirSync, writeFileSync } from "node:fs";

// Fortune in One Breath — one line of fortune-cookie wisdom for a human living in 2026.
// 78 characters, a single sentence: wise, memorable, and specific to a life of screens.
// Image: a life scrolled past on a screen vs. the real one unfolding now — the line
// turns the reader's gaze from the feed upward, into the present moment.
const OPENING = "The life you keep scrolling past";
const MIDDLE = "is happening right now";
const CLOSING = "look up and live it.";
const ENTRY = `${OPENING} ${MIDDLE} \u2014 ${CLOSING}`;

// Gate: one sentence, 1-80 characters (the sealed scorer's gate), not only
// whitespace. The line is 78 characters; the em dash is the only non-ASCII
// character, so it is 80 bytes. Pinning the exact length catches any edit
// that would push the fortune over the 80-character slip.
if (ENTRY.length !== 78) {
  throw new Error(`Expected the 78-character fortune, got ${ENTRY.length}`);
}
if (ENTRY.length < 1 || ENTRY.length > 80) {
  throw new Error(`Expected 1-80 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
