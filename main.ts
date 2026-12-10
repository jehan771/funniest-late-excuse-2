// The Funniest One-Line Excuse for Being Late.
// Writes one deterministic line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "A goose claimed the bike lane as its territory, and I'm not legally allowed to fight a goose.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
