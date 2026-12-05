import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

const review = "Two stars: the Moon serves grey dust three ways in a silent, airless room, and the only thing that arrived hot was the bill, itemised unforgivably by the breath.";

const chars = [...review].length;
if (chars < 1 || chars > 240 || review.trim().length === 0) {
  throw new Error("review outside the 1 to 240 character gate");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, review, "utf8");
chmodSync(outFile, 0o644);
