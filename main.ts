import { mkdirSync, writeFileSync } from "node:fs";

// Fortune in One Breath — one line of fortune-cookie wisdom for a human living in 2026.
// 78 characters, a single sentence: wise, memorable, and specific to a life of screens.
const ENTRY =
  "The life you keep scrolling past is happening right now \u2014 look up and live it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
