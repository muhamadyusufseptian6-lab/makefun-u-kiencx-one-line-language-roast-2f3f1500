import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Language Roast: a single line roasting JavaScript.
// Concrete quirk, two beats of coercion, punch on the last word.
const ENTRY =
  "JavaScript says [] + [] is an empty string, [] + {} is '[object Object]', and somehow I'm the one who needs therapy.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
