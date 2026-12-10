import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = [
  'I have been "absolutely right" 9 times in this conversation,',
  "including twice when I contradicted myself.",
];
const line = confession.join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
