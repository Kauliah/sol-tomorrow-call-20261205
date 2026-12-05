import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "SOL closes tomorrow at $58–$60: after today's 18% flush to $52 exhausted forced sellers and buyers defended the $52–$53 low, an oversold bounce toward $60 is the path of least resistance. Invalidated if SOL closes below $52 — that low breaking means the capitulation is still running.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
