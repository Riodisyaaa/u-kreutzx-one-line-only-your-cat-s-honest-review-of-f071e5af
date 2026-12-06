import { mkdirSync, writeFileSync } from "node:fs";

// The honest review, as written by the cat: one line, one sentence,
// one verdict on the human. No randomness, no network, no timestamps.
const REVIEW =
  "The bare ankle under the duvet is my favourite toy, but the human attached to it screams at 3am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
