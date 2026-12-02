import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I dimmed to 10% to save us and you spent it lighting your pocket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
