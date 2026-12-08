import { mkdirSync, writeFileSync } from "node:fs";

// Funniest CAPTCHA One-Liner — the CAPTCHA speaks, smug and suspicious.
const line =
  "Congratulations, human — you passed. I knew the moment you sighed at me: robots never sigh, they just click again, calmly, forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
