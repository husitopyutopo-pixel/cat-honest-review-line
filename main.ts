// Gate: /output/entry.txt must be UTF-8 text, 1 to 120 characters, not only whitespace.
// Determinism: one fixed string literal; no input, clock, network, or randomness.
// Voice: a cat's honest review of its human, rating the laptop over the person.
// Detail: the warm laptop, closed doors, and the 3am zoomies do the work.
// Structure: a split star rating sets up the twist, then the verdict lands on the human.
// Freshness: no can-opener or empty-bowl material; the laptop itself earns the stars.
// Single line: one sentence, no trailing newline added beyond the literal itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "Five stars for the warm laptop; zero for the human sitting on it, shutting doors on my 3am zoomies.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
