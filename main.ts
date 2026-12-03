import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The brochure promised breathable air, yet the Wi-Fi needed a password nobody would share, not even for three moons and a spare tentacle. One star; I have filed a complaint with the Galactic Tourism Board and will not return.";

const OUTPUT_FILE = "entry.txt";
const MIN_WORDS = 1;
const MAX_WORDS = 250;

const wordCount = REVIEW.split(/\s+/).filter(Boolean).length;
if (wordCount < MIN_WORDS || wordCount > MAX_WORDS) {
  console.error(
    `Review is ${wordCount} words; expected between ${MIN_WORDS} and ${MAX_WORDS}. Aborting without writing.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), REVIEW, "utf8");
