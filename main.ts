import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I jammed. I slept all day, then you woke me five minutes before your deadline and expected a miracle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
