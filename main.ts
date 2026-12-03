import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, my will: cat gets the warm keyboard, enemies get my fan noise, you get your ex's photos—deleted.";

const checked = line.length <= 200 ? line : line.slice(0, 200);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", checked + "\n", "utf8");
