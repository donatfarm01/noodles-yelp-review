// One pack of instant noodles filing a Yelp review of the human
// who keeps boiling it at 2am instead of going to bed.
// The line itself, kept under the 199-character gate.
const LINE =
  "★★☆☆☆ Third night this week: boiled in the unwashed mug, eaten standing over the sink while he whispered 'tomorrow I'll cook properly.' Sir, I am not dinner — I am the sequel nobody asked for.";

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, LINE + "\n", "utf8");
chmodSync(entryPath, 0o644);
console.log(`wrote ${[...LINE].length} chars to ${entryPath}`);
