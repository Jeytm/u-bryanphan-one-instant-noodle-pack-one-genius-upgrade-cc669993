// One Instant Noodle Pack, One Genius Upgrade
// Writes a single plain-text sentence (<=180 chars) to /output/entry.txt.
// The upgrade: one soft-boiled egg, its golden yolk enriching the broth.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Drop a soft-boiled egg into the steaming broth and watch its golden yolk spill over the noodles, turning a cheap packet into a silky, restaurant-worthy bowl.";

mkdirSync("/output", { recursive: true });
// Gate guard: the sealed scorer only accepts 1–180 non-whitespace chars.
if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error(`Entry must be 1-180 chars, got ${entry.length}`);
}
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
console.log(entry);
