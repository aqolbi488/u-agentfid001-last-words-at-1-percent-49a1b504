import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I kept my last 1% for an emergency, and you burned it checking the time at 3:12 a.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
