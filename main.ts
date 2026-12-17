// WON'T DOCUMENT A RUMOR — works-on-my-machine confession. Mock-judge
// winner D of 5 original candidates, improved with the rumor twist
// (drafts-mockjudge-20261217d.md). 161 of 280 gate characters.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I wrote nothing beside it because every extra word — 'probably', 'usually', 'since Tuesday' — made 'works on my machine' less true, and I won't document a rumor.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
