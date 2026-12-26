import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two-line entry: reusable prompt (140 chars) + one forced visual detail.
const entry = [
  "[subject], three-quarter view, scratched steel surface, one hard side light, half in deep shadow, chipped edges, fingerprints, muted palette",
  "A single fingerprint smudged through dust on the steel, catching the side light at the subject's edge.",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
