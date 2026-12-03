// Entry for "The Worst Excuse for Replying k to a Three-Paragraph Message"
// (u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707).
// Writes exactly one line to /output/entry.txt: 1-280 chars, single line,
// not only whitespace, no trailing newline. No network, deterministic.
// Verified: 79 chars / 79 bytes / 14 words, byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My attention span filed for divorce after paragraph one, so \"k\" is the alimony.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside 1-280`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
